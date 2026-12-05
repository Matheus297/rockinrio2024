'use client'

import { KeyboardEvent, PointerEvent, useRef, useState } from "react";
import { StaticImageData } from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

import {
    About, ArrowButton, Controls, Counter, Cover, DiscCol, Dot, Dots, Hole,
    Label, Root, Sheen, Stage, TextBody, TextCol, Title, VinylDisc, VinylWrap,
} from "./styles";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

interface Album {
    title: string;
    about: string;
    image: StaticImageData;
}

interface Props {
    albums: Album[];
}

const SWIPE_THRESHOLD = 50; // px de arrasto lateral para trocar de álbum
const VINYL_OUT = 48;       // quanto o vinil sai de trás da capa (% da largura dele)

/**
 * Carrossel de álbuns: a cada troca o vinil volta para dentro da capa,
 * capa e texto saem para o lado, o próximo entra pelo lado oposto e o
 * vinil desliza para fora girando.
 */
const AlbumCarousel = ({ albums }: Props) => {
    const root = useRef<HTMLDivElement>(null);
    const [index, setIndex] = useState(0);
    const direction = useRef<1 | -1>(1);
    const busy = useRef(false);
    const firstRun = useRef(true);
    const dragStartX = useRef<number | null>(null);

    const total = albums.length;
    const album = albums[index];
    const slideKey = `${index}-${album?.title}`; // remonta o slide (e o SplitText) a cada troca/idioma

    // Entrada do álbum atual — refeita a cada troca
    useGSAP(() => {
        busy.current = false;
        if (!root.current || !album) return;

        const q = gsap.utils.selector(root);
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        if (reduce) {
            gsap.set(q('[data-c="vinyl"]'), { xPercent: VINYL_OUT });
            return;
        }

        const dir = direction.current;
        const title = SplitText.create(q('[data-c="title"]'), { type: "chars", mask: "chars" });

        const spin = gsap.to(q('[data-c="disc"]'), {
            rotation: 360,
            duration: 2.4,
            ease: "none",
            repeat: -1,
            paused: true,
        });

        const intro = gsap
            .timeline({ paused: true, defaults: { ease: "expo.out" } })
            .from(q('[data-c="cover"]'), { x: dir * 160, rotation: dir * 8, autoAlpha: 0, duration: 0.8 })
            .from(title.chars, { yPercent: 110, duration: 0.6, stagger: 0.025 }, "<0.1")
            .from(q('[data-c="counter"], [data-c="about"]'), { y: 20, autoAlpha: 0, duration: 0.6, stagger: 0.08 }, "<0.15")
            .fromTo(q('[data-c="vinyl"]'), { xPercent: 0 }, { xPercent: VINYL_OUT, duration: 1 }, "-=0.35")
            .add(() => { spin.play(); }, "<");

        if (firstRun.current) {
            // Primeiro álbum: espera a seção aparecer na tela
            firstRun.current = false;
            intro.progress(0); // aplica o estado inicial já (evita flash)
            ScrollTrigger.create({
                trigger: root.current,
                scroller: root.current.closest<HTMLElement>("[data-scroller]") ?? undefined,
                start: "top 60%",
                once: true,
                onEnter: () => { intro.play(); },
            });
        } else {
            intro.play();
        }
    }, { scope: root, dependencies: [slideKey], revertOnUpdate: true });

    // Saída + troca — contextSafe para ser limpo se o componente desmontar
    const { contextSafe } = useGSAP({ scope: root });

    const goTo = contextSafe((target: number, dir: 1 | -1) => {
        if (busy.current || target === index) return;
        busy.current = true;
        direction.current = dir;

        const q = gsap.utils.selector(root);
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (reduce) {
            setIndex(target);
            return;
        }

        gsap
            .timeline({ onComplete: () => setIndex(target) })
            // vinil volta para dentro da capa
            .to(q('[data-c="vinyl"]'), { xPercent: 0, duration: 0.35, ease: "power2.inOut" })
            // texto e capa saem para o lado contrário
            .to(q('[data-c="text"]'), { x: -dir * 60, autoAlpha: 0, duration: 0.3, ease: "power2.out" }, "<0.1")
            .to(q('[data-c="cover"], [data-c="vinyl"]'), { x: -dir * 140, rotation: -dir * 6, autoAlpha: 0, duration: 0.35, ease: "power2.out" }, "<");
    });

    const next = () => goTo((index + 1) % total, 1);
    const prev = () => goTo((index - 1 + total) % total, -1);

    // Arrastar para o lado (mouse ou dedo)
    const onPointerDown = (e: PointerEvent) => { dragStartX.current = e.clientX; };
    const onPointerUp = (e: PointerEvent) => {
        if (dragStartX.current === null) return;
        const dx = e.clientX - dragStartX.current;
        dragStartX.current = null;
        if (Math.abs(dx) < SWIPE_THRESHOLD) return;
        if (dx < 0) next(); else prev();
    };

    const onKeyDown = (e: KeyboardEvent) => {
        if (e.key === "ArrowRight") next();
        if (e.key === "ArrowLeft") prev();
    };

    if (!album) return null;

    return (
        <Root
            ref={root}
            tabIndex={0}
            role="region"
            aria-roledescription="carousel"
            aria-label="Albums"
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            onPointerCancel={() => { dragStartX.current = null; }}
            onKeyDown={onKeyDown}
        >
            <Stage>
                <TextCol>
                    <TextBody key={slideKey} data-c="text" aria-live="polite">
                        <Counter data-c="counter">
                            <strong>{String(index + 1).padStart(2, '0')}</strong>/ {String(total).padStart(2, '0')}
                        </Counter>
                        <Title data-c="title">{album.title}</Title>
                        <About data-c="about">{album.about}</About>
                    </TextBody>

                    <Controls onPointerDown={(e) => e.stopPropagation()} onPointerUp={(e) => e.stopPropagation()}>
                        <ArrowButton type="button" aria-label="Previous album" onClick={prev}>←</ArrowButton>
                        <Dots>
                            {albums.map((a, i) => (
                                <Dot
                                    key={i}
                                    type="button"
                                    $active={i === index}
                                    aria-label={a.title}
                                    aria-current={i === index}
                                    onClick={() => goTo(i, i > index ? 1 : -1)}
                                />
                            ))}
                        </Dots>
                        <ArrowButton type="button" aria-label="Next album" onClick={next}>→</ArrowButton>
                    </Controls>
                </TextCol>

                <DiscCol key={slideKey}>
                    <VinylWrap data-c="vinyl">
                        <VinylDisc data-c="disc">
                            <Label src={album.image} alt="" draggable={false} />
                            <Hole />
                        </VinylDisc>
                        <Sheen />
                    </VinylWrap>
                    <Cover data-c="cover" src={album.image} alt={album.title} draggable={false} priority={index === 0} />
                </DiscCol>
            </Stage>
        </Root>
    );
};

export default AlbumCarousel;
