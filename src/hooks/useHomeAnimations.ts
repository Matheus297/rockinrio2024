'use client'

import { RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

// Animações só rodam para quem não pediu menos movimento no sistema.
const MOTION_OK = "(prefers-reduced-motion: no-preference)";

/**
 * Animações da Home. Os alvos são marcados com data-anim="..." no JSX.
 * O scroll acontece dentro do <Container> (não na janela), por isso todo
 * ScrollTrigger recebe `scroller`.
 */
export function useHomeAnimations(
  containerRef: RefObject<HTMLDivElement>,
  typeLanguage: unknown,
  scenarioId: string
) {
  // 1. Hero: abertura em sequência, roda uma vez ao carregar (não depende do idioma)
  useGSAP(
    () => {
      const scroller = containerRef.current;
      if (!scroller) return;

      gsap.matchMedia().add(MOTION_OK, () => {
        const title = SplitText.create('[data-anim="hero-title"]', { type: "chars" });

        // O wrapper do vídeo tem `scale: 0.7` no CSS e o GSAP incorpora isso no
        // transform dele. Animamos relativo a essa escala para não perdê-la.
        const heroScale = Number(gsap.getProperty('[data-anim="hero"]', "scale")) || 1;

        // Ponto vermelho do "LIVE" pulsa depois que a abertura termina
        const pulse = gsap.to('[data-anim="hero-live-dot"]', {
          opacity: 0.2,
          duration: 0.8,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
          paused: true,
        });

        gsap
          .timeline({ defaults: { ease: "expo.out" }, delay: 0.2 })
          .set('[data-anim="hero-title"], [data-anim="hero-subtitle"]', { autoAlpha: 1 })

          // Letras caem de lugares e ângulos aleatórios e se encaixam
          .from(title.chars, {
            yPercent: () => gsap.utils.random(-250, 250),
            rotation: () => gsap.utils.random(-90, 90),
            scale: 1.8,
            autoAlpha: 0,
            duration: 0.9,
            stagger: { each: 0.035, from: "random" },
          })
          // Subtítulo fecha o espaçamento entre as letras
          .from(
            '[data-anim="hero-subtitle"]',
            { autoAlpha: 0, y: 20, letterSpacing: "1.4em", duration: 1 },
            "-=0.5"
          )

          // Cortina sobe e o vídeo abre do centro ao mesmo tempo
          .to(
            '[data-anim="hero-intro"]',
            { yPercent: -100, duration: 1.1, ease: "expo.inOut" },
            "+=0.4"
          )
          .fromTo(
            '[data-anim="hero"]',
            { clipPath: "inset(50% 0% 50% 0%)", scale: heroScale * 1.2 },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              scale: heroScale,
              duration: 1.3,
              ease: "expo.inOut",
              clearProps: "clipPath",
            },
            "<"
          )

          // Moldura e selo entram por último
          .from(
            '[data-anim="hero-corner"]',
            { scale: 0.4, autoAlpha: 0, duration: 0.6, stagger: 0.08, ease: "back.out(2)" },
            "-=0.35"
          )
          .from('[data-anim="hero-live"]', { x: 40, autoAlpha: 0, duration: 0.6 }, "<0.2")
          .from('[data-anim="hero-fullscreen"]', { y: 30, autoAlpha: 0, duration: 0.6 }, "<0.1")
          .from('[data-anim="hero-nav"]', { scale: 0.6, autoAlpha: 0, duration: 0.6, ease: "back.out(2)" }, "<")
          .set('[data-anim="hero-intro"]', { display: "none" })
          .add(() => {
            pulse.play();
          });

        // Ao rolar para fora do hero, o vídeo desce e escurece junto com o scroll
        gsap.to('[data-anim="hero"]', {
          y: 220,
          autoAlpha: 0.15,
          ease: "none",
          scrollTrigger: {
            trigger: "#live",
            scroller,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    },
    { scope: containerRef }
  );

  // 2. Seções controladas pelo scroll: refeitas quando o idioma (e o texto) muda
  useGSAP(
    () => {
      const scroller = containerRef.current;
      if (!scroller || !typeLanguage) return;

      const trigger = (el: Element | string, extra: ScrollTrigger.Vars = {}) => ({
        trigger: el,
        scroller,
        start: "top 80%",
        toggleActions: "play none none reverse",
        ...extra,
      });

      gsap.matchMedia().add(MOTION_OK, () => {
        // --- Setlist: músicas entram em cascata, deathbat aparece com impacto
        const setlist = gsap.timeline({
          scrollTrigger: trigger('[data-anim="setlist"]', { start: "top 60%" }),
          defaults: { ease: "expo.out" },
        });

        setlist
          .from('[data-anim="setlist-item"]', {
            x: -100,
            autoAlpha: 0,
            duration: 0.8,
            stagger: 0.05,
          })
          .from(
            '[data-anim="deathbat"]',
            { scale: 0.5, autoAlpha: 0, duration: 1.1, ease: "back.out(1.7)" },
            "<0.15"
          )
          .from(
            '[data-anim="libad"]',
            { y: 120, autoAlpha: 0, duration: 1 },
            "<"
          );

        // Parallax leve do deathbat enquanto a seção passa
        gsap.to('[data-anim="deathbat"]', {
          y: -120,
          ease: "none",
          scrollTrigger: {
            trigger: '[data-anim="setlist"]',
            scroller,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        });

        // --- Letreiros gigantes: atravessam o fundo de cada seção junto com o scroll
        gsap.utils.toArray<HTMLElement>('[data-anim="marquee"]').forEach((marquee, i) => {
          const toLeft = i % 2 === 0; // alterna o sentido entre seções
          gsap.fromTo(
            marquee,
            { xPercent: toLeft ? 0 : -40 },
            {
              xPercent: toLeft ? -40 : 0,
              ease: "none",
              scrollTrigger: {
                trigger: marquee.parentElement,
                scroller,
                start: "top bottom",
                end: "bottom top",
                scrub: 1,
              },
            }
          );
        });

        // --- Álbuns: carrossel com animações próprias em src/components/AlbumCarousel

        // --- The Rev: foto ganha cor conforme a seção entra; texto acende palavra a palavra
        gsap.fromTo(
          '[data-anim="rev-photo"]',
          { filter: "grayscale(1) blur(10px)", opacity: 0.3 },
          {
            filter: "grayscale(0) blur(0px)",
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: "#forever",
              scroller,
              start: "top bottom",
              end: "top 20%",
              scrub: true,
            },
          }
        );

        litWords('[data-anim="rev-text"]', scroller);

        // --- Sobre: foto gira e "salta" para o lugar, anel de texto gira em volta
        gsap.from('[data-anim="profile"]', {
          scale: 0.4,
          rotation: -25,
          autoAlpha: 0,
          duration: 1.2,
          ease: "back.out(1.6)",
          scrollTrigger: trigger('[data-anim="profile"]', { start: "top 85%" }),
        });

        gsap.from('[data-anim="profile-ring"]', {
          scale: 0.7,
          autoAlpha: 0,
          duration: 1.2,
          delay: 0.3,
          ease: "expo.out",
          scrollTrigger: trigger('[data-anim="profile"]', { start: "top 85%" }),
        });

        gsap.to('[data-anim="profile-ring"]', {
          rotation: 360,
          duration: 24,
          ease: "none",
          repeat: -1,
        });

        litWords('[data-anim="about-text"]', scroller);

        // --- Sobre: aspas gigantes giram e "caem" no lugar
        gsap.from('[data-anim="big-quote"]', {
          scale: 0.3,
          rotation: -45,
          autoAlpha: 0,
          duration: 1.1,
          ease: "back.out(1.8)",
          scrollTrigger: trigger('[data-anim="about-text"]', { start: "top 90%" }),
        });

        // --- Sobre: faíscas subindo + equalizador. São loops infinitos, então
        // só rodam enquanto a seção está na tela.
        const about = scroller.querySelector<HTMLElement>("#sobre");
        if (about) {
          const loops: gsap.core.Animation[] = [];

          gsap.utils.toArray<HTMLElement>('[data-anim="ember"]').forEach((ember) => {
            gsap.set(ember, {
              left: `${gsap.utils.random(0, 100)}%`,
              scale: gsap.utils.random(0.5, 1.8),
            });
            loops.push(
              gsap.to(ember, {
                keyframes: {
                  y: [0, -(about.offsetHeight + 40)],
                  x: [0, gsap.utils.random(-30, 30), gsap.utils.random(-80, 80)],
                  opacity: [0, 1, 0.8, 0],
                  easeEach: "none",
                },
                duration: gsap.utils.random(4, 9),
                delay: gsap.utils.random(0, 6),
                ease: "none",
                repeat: -1,
              })
            );
          });

          gsap.utils.toArray<HTMLElement>('[data-anim="eq-bar"]').forEach((bar) => {
            loops.push(
              gsap.to(bar, {
                scaleY: () => gsap.utils.random(0.08, 1),
                duration: () => gsap.utils.random(0.18, 0.45),
                ease: "power1.inOut",
                repeat: -1,
                repeatRefresh: true, // sorteia nova altura a cada batida
              })
            );
          });

          loops.forEach((loop) => loop.pause());
          ScrollTrigger.create({
            trigger: about,
            scroller,
            start: "top bottom",
            end: "bottom top",
            onToggle: (self) => loops.forEach((loop) => (self.isActive ? loop.resume() : loop.pause())),
          });
        }
      });

      // --- Sobre: holofote segue o mouse e a foto inclina em 3D.
      // Só com mouse de verdade (touch não tem hover) e sem "reduzir movimento".
      gsap
        .matchMedia()
        .add(`${MOTION_OK} and (hover: hover) and (pointer: fine)`, (context) => {
          const about = scroller.querySelector<HTMLElement>("#sobre");
          const spot = about?.querySelector('[data-anim="spotlight"]');
          const stage = about?.querySelector('[data-anim="profile-stage"]');
          if (!about || !spot || !stage) return;

          gsap.set(spot, { xPercent: -50, yPercent: -50 });
          gsap.set(stage, { transformPerspective: 900 });

          const spotX = gsap.quickTo(spot, "x", { duration: 0.6, ease: "power3" });
          const spotY = gsap.quickTo(spot, "y", { duration: 0.6, ease: "power3" });
          const tiltX = gsap.quickTo(stage, "rotationX", { duration: 0.8, ease: "power3" });
          const tiltY = gsap.quickTo(stage, "rotationY", { duration: 0.8, ease: "power3" });

          const onMove = (e: MouseEvent) => {
            const r = about.getBoundingClientRect();
            const x = e.clientX - r.left;
            const y = e.clientY - r.top;
            spotX(x);
            spotY(y);
            tiltY((x / r.width - 0.5) * 24);
            tiltX(-(y / r.height - 0.5) * 24);
          };
          // context.add("nome", fn) devolve fn "embrulhada": tweens criados depois
          // (dentro dos eventos) também entram no contexto e são limpos
          const onEnter = context.add("aboutEnter", () => {
            gsap.to(spot, { opacity: 1, duration: 0.4 });
          }) as () => void;
          const onLeave = context.add("aboutLeave", () => {
            gsap.to(spot, { opacity: 0, duration: 0.4 });
            tiltX(0);
            tiltY(0);
          }) as () => void;

          about.addEventListener("mousemove", onMove);
          about.addEventListener("mouseenter", onEnter);
          about.addEventListener("mouseleave", onLeave);
          return () => {
            about.removeEventListener("mousemove", onMove);
            about.removeEventListener("mouseenter", onEnter);
            about.removeEventListener("mouseleave", onLeave);
          };
        });
    },
    // Refeito quando muda o idioma ou o cenário (show): setlist e textos são outros
    { scope: containerRef, dependencies: [typeLanguage, scenarioId], revertOnUpdate: true }
  );
}

// Texto começa apagado e cada palavra "acende" conforme você rola por ele.
// clamp() no end garante que tudo acenda mesmo no fim da página.
function litWords(selector: string, scroller: HTMLElement) {
  SplitText.create(selector, {
    type: "words",
    autoSplit: true,
    onSplit: (self) =>
      gsap.fromTo(
        self.words,
        { opacity: 0.12 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.1,
          scrollTrigger: {
            trigger: selector,
            scroller,
            start: "top 80%",
            end: "clamp(bottom 65%)",
            scrub: true,
          },
        }
      ),
  });
}
