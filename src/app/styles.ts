"use client"
import { AnySoaRecord } from "dns";
import Image from "next/image";
import YouTube from "react-youtube";
import styled, { keyframes } from "styled-components";

interface Props {
    $Background?: string | any,

}

export const Container = styled.div`
    height: 100vh;
    background-color: red;
    overflow-y: scroll;
    scroll-behavior: smooth;
    position: relative;

    @media (prefers-reduced-motion: reduce) {
        scroll-behavior: auto;
    }
`;




export const WrapperDeathImage = styled.div`
    position: relative;
    width: 400px;
    display: flex;
    justify-content: center;
    align-items: center;
`;

export const DeathImage = styled(Image)`
    position: absolute;
    z-index: 90;
`;

const slideIn = keyframes`
  0% {
    transform: rotate(0deg);
  }
  50% {
    transform: rotate(20deg);
  }
  100% {
    transform: rotate(0deg);
  }
`;

export const FoiceImageStyle = styled(Image)`
    position: absolute;
    width: 200px;
    height: 650px;
    right: -50px;
    z-index: 80;
    animation: ${slideIn} 2500ms var(--ease-in-out) infinite;

    @media (prefers-reduced-motion: reduce) {
        animation: none;
    }

`;

export const WrapperImage = styled.div`
    position: absolute;
    width: 350px;
    background: var(--setlist-bg, #DBC5AE);
    right: 200px;
    top: 100px;
    transform: rotate(40deg);
`;

export const ContentImage = styled.div`
    position: relative;
    width: 100%;
`;

export const WidthPath = styled.div`
    position: absolute;
    right: -2px;
    width: 20px;
    height: 100%;
    background-color: var(--setlist-bg, #DBC5AE);

`;

export const ButtonItem = styled.button`
    background-color: transparent;
    border: none;
    outline: none;
    font-family: 'Adler';
    transition: transform 140ms var(--ease-out);

    &:active {
        transform: scale(0.97);
    }

    li {
        color: var(--setlist-text, #000);
    }

`;

export const WrapperVideoYoutube = styled.div`
    margin-top: 100px;
    scale: 0.7;
    position: relative;
    cursor: pointer;

    div {
        height: 30%;
        width: 100%;
        background-color: transparent;
        position: absolute;
    }

    iframe {
        width: 2048px;
        height: 1080px;
        border: none;

        @media only screen and (min-width: 200px) and (max-width: 520px) {
            width: 480px;
            height: 380px;
        }
        @media only screen and (min-width: 521px) and (max-width: 700px) {
            width: 680px;
            height: 480px;
        }
        @media only screen and (min-width: 701px) and (max-width: 820px) {
            width: 780px;
            height: 580px;
        }
        @media only screen and (min-width: 821px) and (max-width: 1000px) {
            width: 1080px;
            height: 880px;
        }
        @media only screen and (min-width: 1001px) and (max-width: 1280px) {
            width: 1280px;
            height: 880px;
        }
        @media only screen and (min-width: 1281px) and (max-width: 1500px) {
            width: 1380px;
            height: 880px;
        }
        @media only screen and (min-width: 1501px) and (max-width: 1800px) {
            width: 1880px;
            height: 980px;
        }

        /* Em tela cheia o iframe ocupa a tela inteira na resolução nativa
           (o player é redesenhado, não é um bitmap ampliado) */
        /* Regras separadas: se um navegador não conhece um dos seletores,
           uma lista com vírgula seria descartada inteira */
        &:fullscreen {
            width: 100vw !important;
            height: 100vh !important;
            background-color: #000;
        }
        &:-webkit-full-screen {
            width: 100vw !important;
            height: 100vh !important;
            background-color: #000;
        }
    }
`;

export const WrapperVideoYoutubeCustom = styled.div`
    position: absolute;
    height: 100%;
    width: 100%;
    z-index: 9999;

`;

export const YoutubePlayer = styled(YouTube)`
    width: 100%;
    height: 100%;
    z-index: 9998;

`;

// Foto do The Rev: posicionada pelo invólucro (a <img> só define o tamanho)
export const RevPhotoFrame = styled.span`
    position: absolute;
    left: 0;
    top: 20px;
    line-height: 0;
`;

// Componente estilizado que aplica a animação


const RotateLeft = keyframes`
  0% {
    opacity: 0;
    transform: translateX(0px) rotate(0deg); 
  }
  100% {
    opacity: 1;
    transform: translateX(210px) rotate(720deg); 
  }
`;

// Animação da direita para a esquerda
const RotateRight = keyframes`
  0% {
    opacity: 0;
    transform: translateX(0px) rotate(0deg); 
  }
  100% {
    opacity: 1;
    transform: translateX(-210px) rotate(-720deg); 
  }
`;


export const WrapperContentAlbum = styled.div`
    width: 1200px;
    position: relative;
`;

export const GridContainer = styled.div`
    display: grid;
    grid-template-columns: 1fr;
    gap: 25px; 
    padding: 20px; 
    align-items: center; 
    justify-items: center; 
    justify-content: center; /* Centraliza o grid dentro do container */
`;

export const WrapperAlbum = styled.div`
    width: 100%;
    display: flex;
    padding: 20px 5px;
    box-shadow: 0 4px 8px    rgba(0, 0, 0, 0.1);
`;

export const WrapperAlbumImage = styled(Image)`
    width: 100px;
    height: 100px;
    border: 1px solid #fff;
    object-fit: cover;
`;


export const AlbumContainer = styled.div`
    height: 180px;
    padding: 10px 20px;
    
    color: #fff;
    cursor: pointer;


    h1 {
        font-size: .8rem;
    }

    div {
        margin-top: 10px;
        font-size: .9rem;
        line-height: 1.4rem;
        
    }
`;


export const TheRevContent = styled.div`
    width: 100%;
    height: 100%;
    color: #000;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
`;


export const WrapperTheRevImage = styled(Image)`
    width: 600px;
    height: 600px;
`;


export const TheRevHistory = styled.div`
    width: 800px;
    font-size: 1.2rem;
    line-height: 2rem;
    margin-top: 20px;
`;


export const AboutMe = styled.div`
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
`;

export const WrapperProfile = styled.div`
    width: 350px;
    height: 350px;
    border-radius: 100%;
    left: 50px;
    top: 200px;
    overflow: hidden;
    border: 5px solid #fff;
`

export const ProfileImage = styled(Image)`
    width: 100%;
    height: 100%;
    object-fit: cover;
    

`;

export const AboutMeText = styled.div`
    width: 800px;
    font-size: 1.2rem;
    line-height: 2rem;
    margin-top: 40px;
    color: #fff;
`;

/* ---------- Hero: abertura animada (GSAP em src/hooks/useHomeAnimations.ts) ---------- */

// Cortina preta com o título, cobre o vídeo e sobe na abertura
export const HeroIntro = styled.div`
    position: absolute;
    inset: 0;
    z-index: 50;
    background-color: #000;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 24px;
    pointer-events: none;
    color: #fff;
    text-align: center;

    /* Quem pede menos movimento vai direto para o vídeo */
    @media (prefers-reduced-motion: reduce) {
        display: none;
    }
`;

export const HeroTitle = styled.h1`
    font-family: 'Adler';
    font-size: clamp(2.5rem, 8vw, 7rem);
    line-height: 1;
    letter-spacing: 0.04em;
    /* Escondido até o GSAP montar as letras, evita flash do texto parado */
    visibility: hidden;
`;

export const HeroSubtitle = styled.p`
    font-family: 'Adler';
    font-size: clamp(0.9rem, 2vw, 1.4rem);
    letter-spacing: 0.5em;
    color: var(--accent, #e10600);
    visibility: hidden;
`;

// Cantoneiras vermelhas em volta do vídeo.
// São <span> porque WrapperVideoYoutube estiliza todo <div> filho.
export const HeroCorner = styled.span<{ $pos: 'tl' | 'tr' | 'bl' | 'br' }>`
    position: absolute;
    z-index: 2;
    width: 90px;
    height: 90px;
    pointer-events: none;
    visibility: hidden;
    border-color: var(--accent, #e10600);
    border-style: solid;
    border-width: 0;
    ${({ $pos }) => ({
        tl: 'top: -24px; left: -24px; border-top-width: 6px; border-left-width: 6px; transform-origin: top left;',
        tr: 'top: -24px; right: -24px; border-top-width: 6px; border-right-width: 6px; transform-origin: top right;',
        bl: 'bottom: -24px; left: -24px; border-bottom-width: 6px; border-left-width: 6px; transform-origin: bottom left;',
        br: 'bottom: -24px; right: -24px; border-bottom-width: 6px; border-right-width: 6px; transform-origin: bottom right;',
    }[$pos])}

    @media (prefers-reduced-motion: reduce) {
        visibility: visible;
    }
`;

export const HeroLiveBadge = styled.span`
    position: absolute;
    z-index: 2;
    top: 28px;
    right: 120px;
    padding: 10px 22px;
    border-radius: 999px;
    background-color: rgba(0, 0, 0, 0.6);
    display: flex;
    align-items: center;
    gap: 14px;
    font-family: 'Adler';
    font-size: 1.6rem;
    letter-spacing: 0.2em;
    white-space: nowrap;
    color: #fff;
    pointer-events: none;
    visibility: hidden;

    @media (prefers-reduced-motion: reduce) {
        visibility: visible;
    }

    i {
        flex-shrink: 0;
        width: 18px;
        height: 18px;
        border-radius: 50%;
        background-color: var(--accent, #e10600);
        box-shadow: 0 0 18px var(--accent, #e10600);
    }
`;

/* ---------- Carrossel de cenários (shows) ---------- */

// Setas nas laterais do hero para trocar de show
export const HeroNavButton = styled.button<{ $side: 'left' | 'right' }>`
    position: absolute;
    top: 50%;
    ${props => props.$side}: 24px;
    z-index: 40; /* abaixo da cortina de abertura (50) */
    width: 64px;
    height: 64px;
    margin-top: -32px;
    border-radius: 50%;
    border: 2px solid rgba(255, 255, 255, 0.4);
    background-color: rgba(0, 0, 0, 0.5);
    color: #fff;
    font-size: 1.6rem;
    cursor: pointer;
    visibility: hidden; /* o GSAP mostra no fim da abertura */
    transition:
        transform 140ms var(--ease-out),
        background-color 200ms ease,
        border-color 200ms ease;

    &:active {
        transform: scale(0.94);
    }

    &:focus-visible {
        outline: 3px solid var(--accent, #e10600);
        outline-offset: 4px;
    }

    @media (hover: hover) and (pointer: fine) {
        &:hover {
            background-color: var(--accent, #e10600);
            border-color: var(--accent, #e10600);
        }
    }

    @media (prefers-reduced-motion: reduce) {
        visibility: visible;
    }

    @media (max-width: 720px) {
        width: 48px;
        height: 48px;
        margin-top: -24px;
        ${props => props.$side}: 8px;
    }
`;

// Cortina da troca de cenário: cobre a tela e anuncia o próximo show
export const ScenarioCurtain = styled.div`
    position: fixed;
    inset: 0;
    z-index: 9000; /* abaixo da navbar (9999) */
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 8px;
    background-color: #000;
    border-top: 10px solid var(--curtain-accent, #e10600);
    border-bottom: 10px solid var(--curtain-accent, #e10600);
    color: #fff;
    font-family: 'Adler';
    text-align: center;
    overflow: hidden;
    visibility: hidden;
    pointer-events: none;

    span {
        font-size: clamp(1.2rem, 3vw, 2.4rem);
        letter-spacing: 0.5em;
    }

    strong {
        font-size: clamp(6rem, 22vw, 18rem);
        line-height: 1;
        color: var(--curtain-accent, #e10600);
    }
`;

// Largura limitada para não invadir a arte do ceifador ao lado
export const SetlistEmpty = styled.p`
    max-width: 380px;
    font-family: 'Adler';
    font-size: clamp(1.8rem, 4vw, 3rem);
    line-height: 1.2;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--setlist-text, #000);
`;

// Botão de tela cheia: canto inferior direito do vídeo.
// Tamanhos maiores que o normal porque o wrapper do vídeo tem scale 0.7.
export const HeroFullscreenButton = styled.button`
    position: absolute;
    z-index: 3;
    right: 28px;
    bottom: 28px;
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 16px 28px;
    border: 2px solid rgba(255, 255, 255, 0.5);
    border-radius: 999px;
    background-color: rgba(0, 0, 0, 0.65);
    color: #fff;
    font-family: 'Adler';
    font-size: 1.6rem;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    cursor: pointer;
    visibility: hidden; /* o GSAP mostra no fim da abertura */
    transition:
        transform 140ms var(--ease-out),
        background-color 200ms ease,
        border-color 200ms ease;

    svg {
        width: 28px;
        height: 28px;
    }

    &:active {
        transform: scale(0.96);
    }

    &:focus-visible {
        outline: 3px solid var(--accent, #e10600);
        outline-offset: 4px;
    }

    @media (hover: hover) and (pointer: fine) {
        &:hover {
            background-color: var(--accent, #e10600);
            border-color: var(--accent, #e10600);
        }
    }

    @media (prefers-reduced-motion: reduce) {
        visibility: visible;
    }

    /* Em telas pequenas só o ícone, maior para o dedo */
    @media (max-width: 720px) {
        padding: 18px;
        span {
            display: none;
        }
        svg {
            width: 40px;
            height: 40px;
        }
    }
`;

/* ---------- Seções 3–5: letreiro, numeração, linha de progresso, anel ---------- */

// Texto gigante em contorno que atravessa o fundo da seção com o scroll.
// z-index -1 + isolation na Section = fica atrás do conteúdo, acima do fundo.
export const SectionMarquee = styled.div<{ $stroke: string }>`
    position: absolute;
    top: 50%;
    left: 0;
    z-index: -1;
    margin-top: -0.5em; /* centraliza sem usar transform, que o GSAP controla */
    white-space: nowrap;
    font-family: 'Adler';
    font-size: clamp(6rem, 22vw, 22rem);
    line-height: 1;
    text-transform: uppercase;
    color: transparent;
    -webkit-text-stroke: 2px ${props => props.$stroke};
    pointer-events: none;
    user-select: none;
`;

/* ---------- Sobre: faíscas, holofote, equalizador, aspas ---------- */

// Camadas decorativas ficam em z-index -1 (atrás do conteúdo, acima do fundo)
export const AboutFxLayer = styled.div`
    position: absolute;
    inset: 0;
    z-index: -1;
    pointer-events: none;
    overflow: hidden;
`;

export const Ember = styled.span`
    position: absolute;
    bottom: -20px;
    width: 4px;
    height: 4px;
    border-radius: 50%;
    background-color: #ff6a00;
    box-shadow: 0 0 8px 2px rgba(255, 60, 0, 0.8);
    opacity: 0;
`;

// Holofote: posicionado pelo GSAP (x/y) seguindo o mouse
export const Spotlight = styled.span`
    position: absolute;
    top: 0;
    left: 0;
    width: 700px;
    height: 700px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(255, 255, 255, 0.09) 0%, rgba(225, 6, 0, 0.06) 35%, transparent 70%);
    opacity: 0;
`;

export const Equalizer = styled.div`
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 140px;
    display: flex;
    align-items: flex-end;
    gap: 4px;
    padding: 0 4px;
    opacity: 0.35;
`;

export const EqBar = styled.span`
    flex: 1;
    height: 100%;
    background: linear-gradient(to top, #e10600, rgba(225, 6, 0, 0));
    transform-origin: bottom;
    transform: scaleY(0.2);
`;

export const QuoteWrap = styled.div`
    position: relative;
`;

export const BigQuote = styled.span`
    position: absolute;
    top: -90px;
    left: -70px;
    z-index: -1;
    font-family: Georgia, serif;
    font-size: 14rem;
    line-height: 1;
    color: #e10600;
    opacity: 0.85;
    pointer-events: none;

    @media (max-width: 720px) {
        font-size: 7rem;
        top: -45px;
        left: -20px;
    }
`;

// Margem vertical abre espaço para o anel (que passa 18% para fora da foto)
export const ProfileStage = styled.div`
    position: relative;
    width: fit-content;
    margin: 80px 0 40px;

    @media (max-width: 1200px) {
        margin: 50px 0 20px;
    }
`;

// Anel de texto em volta da foto do "Sobre"
export const ProfileRing = styled.svg`
    position: absolute;
    inset: -18%;
    width: 136%;
    height: 136%;
    pointer-events: none;
    overflow: visible;

    text {
        font-family: 'Adler';
        font-size: 11px;
        letter-spacing: 3px;
        fill: #fff;
    }
`;

export const Section = styled.section<Props>`
    font-family: 'Adler';
    padding: 10px 20px;
    scroll-snap-align: start;
    background-color: ${props => props.$Background ? props.$Background : 'red'};
    position: relative;
    overflow: hidden;
    isolation: isolate;

    & ul {
        list-style: none;
        display: flex;
        flex-direction: column;
        justify-content: flex-start;
        align-items: flex-start;

        li {
            font-size: 1.5rem;
            margin-top: 10px;
            cursor: pointer;
        }
    }

    @media only screen and (min-width: 200px) and (max-width: 520px) {
        ul {
            align-items: start;
            li {
                font-size: 1rem;
            }
        }
        

   

        ${AlbumContainer} {
            display: none;
            width: 300px;
        }
        
        ${WrapperDeathImage} {
            display: none;
        }
        ${WrapperImage} {
            width: 120px;
            right: 0;
            top: 20px;
        }

        ${WrapperTheRevImage} {
            display: none;
        }

        ${TheRevHistory} {
            font-size: 1rem;
            width: 300px;
            margin-top: 40px;
            margin-bottom: 40px;
        }

        ${WrapperProfile} {
            width: 120px;
            height: 120px;
        }

        ${AboutMeText} {
            font-size: .9rem;
            width: 250px;
        }

        ${WrapperContentAlbum} {
            justify-content: center;
            align-items: center;
            overflow: scroll;
            min-height: calc(100% - 100px);
        }

        ${WrapperAlbum} {
            justify-content: center;
            align-items: center;
        }

        ${WrapperAlbumImage} {
            width: 200px;
            height: 200px;
        }


    }

    @media only screen and (min-width: 521px) and (max-width: 720px) {
        ul {
            align-items: start;
            li {
                font-size: 1.2rem;
            }
        }
        
        
        ${WrapperDeathImage} {
            display: none;
        }
        ${WrapperImage} {
            width: 220px;
            right: 0;
            top: 20px;
        }

        ${WrapperTheRevImage} {
            display: none;
        }

        ${TheRevHistory} {
            font-size: 1rem;
            width: 500px;
            margin-top: 40px;
            margin-bottom: 40px;
        }

        ${WrapperProfile} {
            width: 180px;
            height: 180px;
        }

        ${AboutMeText} {
            font-size: .9rem;
            width: 450px;
        }
        ${WrapperContentAlbum} {
            justify-content: center;
            align-items: center;
            overflow: scroll;
            min-height: calc(100% - 100px);
        }

        ${WrapperAlbum} {
            justify-content: center;
            align-items: center;
        }

        ${WrapperAlbumImage} {
            width: 200px;
            height: 200px;
        }


    }
    @media only screen and (min-width: 721px) and (max-width: 1200px) {
        ul {
            align-items: start;
            li {
                font-size: 1.4rem;
            }
        }
        
        
        ${WrapperDeathImage} {
            display: none;
        }
        ${WrapperImage} {
            width: 220px;
            right: 0;
            top: 20px;
        }

        ${WrapperTheRevImage} {
            display: none;
        }

        ${TheRevHistory} {
            font-size: 1rem;
            width: 500px;
            margin-top: 40px;
            margin-bottom: 40px;
        }

        ${WrapperProfile} {
            width: 220px;
            height: 220px;
        }

        ${AboutMeText} {
            font-size: 1rem;
            width: 650px;
        }

        ${WrapperContentAlbum} {
            justify-content: center;
            align-items: center;
            overflow: scroll;
            min-height: calc(100% - 100px);
        }

        ${WrapperAlbum} {
            justify-content: center;
            align-items: center;
        }

        ${WrapperAlbumImage} {
            width: 200px;
            height: 200px;
        }

        ${AlbumContainer} {
            width: 400px;
        }

    }
    @media only screen and (min-width: 1201px) and (max-width: 1400px) {
        ul {
            align-items: start;
            li {
                font-size: 1.4rem;
            }
        }

        ${WrapperTheRevImage} {
            width: 350px;
            height: 350px;
        }

        ${TheRevHistory} {
            font-size: 1rem;
            width: 500px;
            margin-top: 40px;
            margin-bottom: 40px;
        }

        ${WrapperProfile} {
            width: 220px;
            height: 220px;
        }

        ${AboutMeText} {
            font-size: 1rem;
            width: 650px;
        }

        ${WrapperContentAlbum} {
            justify-content: center;
            align-items: center;
            overflow: scroll;
            min-height: calc(100% - 100px);
        }

        ${WrapperAlbum} {
            justify-content: center;
            align-items: center;
        }

        ${WrapperAlbumImage} {
            width: 200px;
            height: 200px;
        }
        
        ${AlbumContainer} {
            width: 600px;
        }


    }

    @media only screen and (min-width: 1401px) and (max-width: 1800px) {
        ul {
            align-items: start;
            li {
                font-size: 1.4rem;
            }
        }

        ${WrapperTheRevImage} {
            width: 350px;
            height: 350px;
        }

        ${TheRevHistory} {
            font-size: 1.2rem;
            width: 800px;
            margin-top: 40px;
            margin-bottom: 40px;
        }

        ${WrapperContentAlbum} {
            justify-content: center;
            align-items: center;
            overflow: scroll;
            min-height: calc(100% - 100px);
        }

        ${WrapperAlbum} {
            justify-content: center;
            align-items: center;
        }

        ${WrapperAlbumImage} {
            width: 200px;
            height: 200px;
        }
        
        ${AlbumContainer} {
            width: 800px;
        }


    }

    @media only screen and (min-width: 1802px) and (max-width: 2000px) {
        ul {
            align-items: start;
            li {
                font-size: 1.4rem;
            }
        }

        ${WrapperTheRevImage} {
            width: 300px;
            height: 300px;
        }

        ${TheRevHistory} {
            font-size: 1.2rem;
            width: 800px;
            margin-top: 40px;
            margin-bottom: 40px;
        }

        ${WrapperContentAlbum} {
            justify-content: center;
            align-items: center;
            overflow: scroll;
            min-height: calc(100% - 100px);
        }

        ${WrapperAlbum} {
            justify-content: center;
            align-items: center;
        }

        ${WrapperAlbumImage} {
            width: 200px;
            height: 200px;
        }
        
        ${AlbumContainer} {
            width: 800px;
        }



    }

    @media only screen and (min-width: 2001px) and (max-width: 4000px) {
        ul {
            align-items: start;
            li {
                font-size: 1.4rem;
            }
        }

       
        ${TheRevHistory} {
            font-size: 1.2rem;
            width: 800px;
            margin-top: 40px;
            margin-bottom: 40px;
        }

        ${WrapperContentAlbum} {
            justify-content: center;
            align-items: center;
            overflow: scroll;
            min-height: calc(100% - 100px);
        }

        ${WrapperAlbum} {
            justify-content: center;
            align-items: center;
        }

        ${WrapperTheRevImage} {
            width: 450px;
            height: 450px;
        }

        
        ${AlbumContainer} {
            width: 500px;
        }


    }
    
`;