"use client"

import Image from "next/image";
import styles from "./page.module.css";

import DeathBatImage from '../assets/deathbat.gif'
import FoiceImage from '../assets/foice.png'
import LibadImage from '../assets/libad-image.png'


import {
  AboutMe,
  AboutMeText,
  ButtonItem,
  Container,
  ContentImage,
  DeathImage,
  FoiceImageStyle,
  RevPhotoFrame,
  AboutFxLayer,
  BigQuote,
  Ember,
  EqBar,
  Equalizer,
  QuoteWrap,
  Spotlight,
  ProfileRing,
  ProfileStage,
  SectionMarquee,
  HeroCorner,
  HeroFullscreenButton,
  HeroIntro,
  HeroNavButton,
  ScenarioCurtain,
  SetlistEmpty,
  HeroLiveBadge,
  HeroSubtitle,
  HeroTitle,
  ProfileImage,
  Section,
  TheRevContent,
  TheRevHistory,
  WidthPath,
  WrapperDeathImage,
  WrapperImage,
  WrapperProfile,
  WrapperTheRevImage,
  WrapperVideoYoutube,
  WrapperVideoYoutubeCustom,
  YoutubePlayer

} from './styles'
import { CSSProperties, useContext, useEffect, useRef, useState } from "react";
import Navbar from "@/components/Navbar";
import AlbumCarousel from "@/components/AlbumCarousel";
import SetlistMagic from "@/components/SetlistMagic";
import { useHomeAnimations } from "@/hooks/useHomeAnimations";
import { useScenarioTransition } from "@/hooks/useScenarioTransition";
import { driveEmbedUrl } from "@/data/scenarios";
import YouTube, { YouTubeEvent, YouTubePlayer } from "react-youtube";
import { MainContext } from "@/context/context";



import TheRevPhoto from '../assets/rev.jpeg'
import Profile from '../assets/profile.jpg'


// Seção "Sobre": quantidade de faíscas e barras do equalizador
const EMBER_COUNT = 28;
const EQ_BARS = 48;

// Repete o nome da seção para o letreiro nunca "acabar" enquanto desliza
const marqueeText = (name?: string) =>
  name ? Array(4).fill(name).join(' — ') + ' — ' : '';

export default function Home() {
  const [scrollTop, setScrollTop] = useState(0);
  // iframe do Drive (reserva) e player do YouTube (API: seekTo + playVideo)
  const playerRef = useRef<HTMLIFrameElement | null>(null)
  const ytPlayerRef = useRef<YouTubePlayer | null>(null)
  const pendingSeekRef = useRef<number | null>(null)
  const sectionRef = useRef<any>(null);

  const MainContextProvider = useContext(MainContext);

  if (!MainContextProvider) {
    throw new Error('MainContext deve ser usado dentro de um MainProvider');
  }

  const {
    setShowNavbar,
    setTypeLanguage,
    typeLanguage,
    verifyTypeLanguage
  } = MainContextProvider;

  // Cenário atual (show) — ver src/data/scenarios.ts
  const curtainRef = useRef<HTMLDivElement>(null);
  const { scenario, announced, total: scenarioCount, next: nextScenario, prev: prevScenario } =
    useScenarioTransition(curtainRef);

  // Animações GSAP (ScrollTrigger + SplitText) — ver src/hooks/useHomeAnimations.ts
  const containerRef = useRef<HTMLDivElement>(null);
  useHomeAnimations(containerRef, typeLanguage, scenario.id);

  // Cores do cenário viram variáveis CSS para todas as seções (exceto "Sobre")
  const themeVars = {
    '--accent': scenario.theme.accent,
    '--setlist-bg': scenario.theme.setlistBg,
    '--setlist-text': scenario.theme.setlistText,
  } as CSSProperties;

  // Álbuns do carrossel: extras do cenário (ex.: Magic em 2026) + álbuns normais
  const albums = [
    ...(scenario.extraAlbums ?? [])
      .map((key) => typeLanguage?.albumsExtra?.[key])
      .filter(Boolean),
    ...((scenario.albums ?? typeLanguage?.albums ?? []) as unknown[]),
  ] as any[];

  const handleScroll = (event?: any) => {
    setScrollTop(event.currentTarget.scrollTop);
    if (scrollTop > 560) {
      setShowNavbar(false)
    } else {
      setShowNavbar(true)
    }
  };



  // iframe do vídeo atual, seja do YouTube ou do Drive (usado na tela cheia)
  const getVideoFrame = (): HTMLIFrameElement | null => {
    if (scenario.youtubeId) {
      const frame = ytPlayerRef.current?.getIframe?.() as HTMLIFrameElement | undefined;
      return frame?.isConnected ? frame : null;
    }
    return playerRef.current;
  };

  // Função para ir para um tempo específico no vídeo (em segundos)
  // Sem tempo marcado (null): não troca o vídeo, só leva até ele
  const goToTime = (seconds: number | null) => {
    if (scenario.youtubeId) {
      // YouTube: pula e já toca. Chamado direto no clique, que é o "gesto do
      // usuário" que o navegador exige para liberar o play com som.
      const player = ytPlayerRef.current;
      if (seconds !== null) {
        if (player) {
          player.seekTo(seconds, true);
          player.playVideo();
        } else {
          pendingSeekRef.current = seconds; // player ainda carregando: toca no onReady
        }
      }
    } else if (scenario.driveFileId && playerRef.current && seconds !== null) {
      // Drive: só dá para recarregar no tempo certo; o play fica com o visitante
      playerRef.current.src = driveEmbedUrl(scenario.driveFileId, seconds);
    }

    if (sectionRef.current) {
      sectionRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Tela cheia no próprio iframe: o player é redesenhado na resolução da tela
  // (sem ampliar bitmap). No celular, tenta girar para paisagem.
  const openFullscreen = async () => {
    const frame = getVideoFrame() as (HTMLIFrameElement & {
      webkitRequestFullscreen?: () => void;
    }) | null;
    if (!frame) return;

    try {
      if (frame.requestFullscreen) {
        await frame.requestFullscreen({ navigationUI: 'hide' });
      } else if (frame.webkitRequestFullscreen) {
        frame.webkitRequestFullscreen(); // Safari (iPad / macOS)
      } else {
        // iPhone não permite tela cheia em iframe: abre o player do Drive direto
        window.open(frame.src, '_blank', 'noopener');
        return;
      }
      const orientation = screen.orientation as ScreenOrientation & {
        lock?: (o: string) => Promise<void>;
      };
      await orientation?.lock?.('landscape').catch(() => {});
    } catch {
      window.open(frame.src, '_blank', 'noopener');
    }
  };

  // Troca de show desmonta o player: esquece a instância antiga do YouTube
  useEffect(() => () => {
    ytPlayerRef.current = null;
    pendingSeekRef.current = null;
  }, [scenario.id]);

  // Ao sair da tela cheia, libera a rotação da tela
  useEffect(() => {
    const onChange = () => {
      if (!document.fullscreenElement) screen.orientation?.unlock?.();
    };
    document.addEventListener('fullscreenchange', onChange);
    return () => document.removeEventListener('fullscreenchange', onChange);
  }, []);




  return (
    <>
      <Navbar />
      <Container ref={containerRef} data-scroller onScroll={handleScroll} style={themeVars}>
        <Section ref={sectionRef} id="live" style={{ display: 'flex',height: '100%', justifyContent: 'center', alignItems: 'center' }} $Background={'#000'}>
          <HeroIntro data-anim="hero-intro">
            <HeroTitle data-anim="hero-title">AVENGED SEVENFOLD</HeroTitle>
            <HeroSubtitle data-anim="hero-subtitle">{scenario.event} · {scenario.year}</HeroSubtitle>
          </HeroIntro>
          {scenarioCount > 1 && (
            <>
              <HeroNavButton type="button" $side="left" data-anim="hero-nav" onClick={prevScenario} aria-label="Previous show">←</HeroNavButton>
              <HeroNavButton type="button" $side="right" data-anim="hero-nav" onClick={nextScenario} aria-label="Next show">→</HeroNavButton>
            </>
          )}
          <WrapperVideoYoutube data-anim="hero">
          <div></div>
          <HeroCorner data-anim="hero-corner" $pos="tl" />
          <HeroCorner data-anim="hero-corner" $pos="tr" />
          <HeroCorner data-anim="hero-corner" $pos="bl" />
          <HeroCorner data-anim="hero-corner" $pos="br" />
          <HeroLiveBadge data-anim="hero-live">
            <i data-anim="hero-live-dot" />{scenario.event} {scenario.year}
          </HeroLiveBadge>
          {/* Sempre montado (o GSAP revela na abertura); só some quando o show não tem vídeo */}
          <HeroFullscreenButton
            type="button"
            data-anim="hero-fullscreen"
            onClick={openFullscreen}
            aria-label={typeLanguage?.fullscreen ?? 'Full screen'}
            style={{ display: scenario.youtubeId || scenario.driveFileId ? undefined : 'none' }}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
            </svg>
            <span>{typeLanguage?.fullscreen ?? 'Full screen'}</span>
          </HeroFullscreenButton>
          {scenario.youtubeId ? (
            // Wrapper sem "position" para não pegar a regra `div {}` do WrapperVideoYoutube
            <YouTube
              key={scenario.id}
              videoId={scenario.youtubeId}
              title={`${scenario.event} ${scenario.year}`}
              style={{ position: 'static', width: 'auto', height: 'auto' }}
              opts={{
                playerVars: {
                  start: scenario.startAt,
                  rel: 0,            // sugestões só do próprio canal no fim
                  playsinline: 1,    // iPhone: toca na página, sem abrir o player nativo
                  iv_load_policy: 3, // sem anotações por cima do show
                },
              }}
              onReady={(event: YouTubeEvent) => {
                ytPlayerRef.current = event.target;
                // Clicou numa música antes do player carregar: aplica agora
                if (pendingSeekRef.current !== null) {
                  event.target.seekTo(pendingSeekRef.current, true);
                  event.target.playVideo();
                  pendingSeekRef.current = null;
                }
              }}
            />
          ) : scenario.driveFileId ? (
            <>
              <iframe
                key={scenario.id}
                ref={playerRef}
                src={driveEmbedUrl(scenario.driveFileId, scenario.startAt)}
                width="2560"
                height="1080"
                allow="autoplay; fullscreen"
                allowFullScreen
                title={`${scenario.event} ${scenario.year}`}
              ></iframe>
            </>
          ) : (
            // Vídeo ainda não disponível: um iframe com página "em breve"
            // (iframe para herdar exatamente o tamanho responsivo do player)
            <iframe
              key={scenario.id}
              title={`${scenario.event} ${scenario.year}`}
              srcDoc={comingSoonDoc(scenario.event, scenario.year, typeLanguage?.comingSoon ?? 'Coming soon', scenario.theme.accent)}
            ></iframe>
          )}
            
          </WrapperVideoYoutube>
        </Section>
        <Section
          id="setlist"
          data-anim="setlist"
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            // Layout Magic cresce com o conteúdo (no mobile a lista + o quadro passam de uma tela)
            ...(scenario.setlistLayout === 'magic' ? { minHeight: '100%' } : { height: '100%' }),
          }}
          $Background={scenario.theme.setlistBg}
        >
          {scenario.setlistLayout === 'magic' ? (
            <SetlistMagic
              key={scenario.id}
              scenario={scenario}
              onSelectSong={goToTime}
              encoreLabel={typeLanguage?.encore ?? 'ENCORE'}
            />
          ) : (<>
          {scenario.setlist.length > 0 ? (
            <ul key={scenario.id}>
              {scenario.setlist.map((song, index) => (
                <ButtonItem key={`${scenario.id}-${index}`} onClick={() => goToTime(song.time)}>
                  <li data-anim="setlist-item">{index + 1}.{' '}{song.name}</li>
                </ButtonItem>
              ))}
            </ul>
          ) : (
            <SetlistEmpty data-anim="setlist-item">{typeLanguage?.comingSoon ?? 'Coming soon'}</SetlistEmpty>
          )}
          <WrapperDeathImage data-anim="libad">
            <DeathImage src={LibadImage} alt='deathbat' />
            <FoiceImageStyle src={FoiceImage} alt='deathbat' />
          </WrapperDeathImage>
          <WrapperImage data-anim="deathbat">
            <ContentImage>
              <WidthPath></WidthPath>
              <Image style={{ width: '100%', height: '100%' }} src={DeathBatImage} alt='deathbat' />
            </ContentImage>
          </WrapperImage>
          </>)}
        </Section>
        <Section style={{ display: 'flex', justifyContent: 'center' }} id="albums" $Background={'#000'}>
          <SectionMarquee data-anim="marquee" $stroke="rgba(255, 255, 255, 0.14)">
            {marqueeText(typeLanguage?.list?.[2]?.name)}
          </SectionMarquee>
          {albums.length > 0 && (
            <AlbumCarousel key={scenario.id} albums={albums} />
          )}
        </Section>
        <Section style={{ display: 'flex', justifyContent: 'center' }} id="forever" $Background={'#fff'}>
          <SectionMarquee data-anim="marquee" $stroke="rgba(0, 0, 0, 0.08)">
            {marqueeText(typeLanguage?.list?.[3]?.name)}
          </SectionMarquee>
          <TheRevContent>
            <RevPhotoFrame>
              <WrapperTheRevImage data-anim="rev-photo" src={TheRevPhoto} alt={'therev'} />
            </RevPhotoFrame>
            <TheRevHistory data-anim="rev-text" dangerouslySetInnerHTML={{ __html: scenario.therev ?? typeLanguage?.therev }} />
          </TheRevContent>
        </Section>
        <Section style={{ display: 'flex', justifyContent: 'center' }} id="sobre" $Background={'#302f2f'}>
          <SectionMarquee data-anim="marquee" $stroke="rgba(255, 255, 255, 0.1)">
            {marqueeText(typeLanguage?.list?.[4]?.name)}
          </SectionMarquee>
          <AboutFxLayer aria-hidden="true">
            <Spotlight data-anim="spotlight" />
            {Array.from({ length: EMBER_COUNT }, (_, i) => <Ember key={i} data-anim="ember" />)}
            <Equalizer>
              {Array.from({ length: EQ_BARS }, (_, i) => <EqBar key={i} data-anim="eq-bar" />)}
            </Equalizer>
          </AboutFxLayer>
          <AboutMe>
            <ProfileStage data-anim="profile-stage">
              <ProfileRing data-anim="profile-ring" viewBox="0 0 200 200" aria-hidden="true">
                <defs>
                  <path id="profile-ring-path" d="M 100,100 m -88,0 a 88,88 0 1,1 176,0 a 88,88 0 1,1 -176,0" />
                </defs>
                <text textLength="550" lengthAdjust="spacing">
                  <textPath href="#profile-ring-path">
                    AVENGED SEVENFOLD ✦ ROCK IN RIO 2024 ✦ A7X FOREVER ✦
                  </textPath>
                </text>
              </ProfileRing>
              <WrapperProfile data-anim="profile">
                <ProfileImage src={Profile} alt={'me'} />
              </WrapperProfile>
            </ProfileStage>
            <QuoteWrap>
              <BigQuote data-anim="big-quote" aria-hidden="true">“</BigQuote>
              <AboutMeText
                data-anim="about-text"
                dangerouslySetInnerHTML={{ __html: typeLanguage?.about }} />
            </QuoteWrap>
          </AboutMe>
        </Section>
      </Container>

      {/* Cortina da troca de cenário — anuncia o próximo show */}
      <ScenarioCurtain
        ref={curtainRef}
        aria-hidden="true"
        style={{ '--curtain-accent': announced.theme.accent } as CSSProperties}
      >
        <span data-curtain="line">{announced.event}</span>
        <strong data-curtain="line">{announced.year}</strong>
      </ScenarioCurtain>
    </>
  );
}

// Página "em breve" exibida dentro do quadro do vídeo quando o show ainda não tem vídeo
function comingSoonDoc(event: string, year: string, label: string, accent: string) {
  const esc = (s: string) => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
  return `<!doctype html><html><head><meta charset="utf-8"><style>
    @font-face { font-family: 'Adler'; src: url('/fonts/adler.ttf') format('truetype'); }
    html, body { margin: 0; height: 100%; background: #0b0b0b; color: #fff; font-family: 'Adler', serif; }
    body { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2vh; text-align: center;
      background: radial-gradient(circle at center, #1c1c1c 0%, #050505 70%); }
    small { letter-spacing: .5em; font-size: 4vh; }
    strong { font-size: 22vh; line-height: 1; color: ${esc(accent)}; }
    em { font-style: normal; letter-spacing: .4em; font-size: 4vh; opacity: .7; text-transform: uppercase; }
  </style></head><body>
    <small>${esc(event)}</small><strong>${esc(year)}</strong><em>${esc(label)}</em>
  </body></html>`;
}
