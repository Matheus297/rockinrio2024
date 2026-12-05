'use client'

import { RefObject, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { scenarios } from "@/data/scenarios";

gsap.registerPlugin(useGSAP);

/**
 * Troca de cenário (show) com transição de cortina:
 * cortina sobe cobrindo a tela → mostra o próximo show → troca o conteúdo
 * por baixo → cortina continua subindo e revela o cenário novo.
 */
export function useScenarioTransition(curtainRef: RefObject<HTMLDivElement>) {
    const [index, setIndex] = useState(0);
    const [pendingIndex, setPendingIndex] = useState(0); // o que a cortina anuncia
    const busy = useRef(false);

    const { contextSafe } = useGSAP({ scope: curtainRef });

    const goTo = contextSafe((target: number) => {
        if (busy.current || target === index) return;

        const curtain = curtainRef.current;
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        setPendingIndex(target);

        if (!curtain || reduce) {
            setIndex(target);
            return;
        }

        busy.current = true;
        const lines = gsap.utils.selector(curtain)('[data-curtain="line"]');

        gsap
            .timeline({ onComplete: () => { busy.current = false; } })
            .set(curtain, { autoAlpha: 1, yPercent: 100 })
            .to(curtain, { yPercent: 0, duration: 0.8, ease: "expo.inOut" })
            .fromTo(
                lines,
                { yPercent: 100, autoAlpha: 0 },
                { yPercent: 0, autoAlpha: 1, duration: 0.6, stagger: 0.08, ease: "expo.out" },
                "-=0.25"
            )
            // conteúdo troca enquanto a tela está coberta
            .add(() => setIndex(target))
            .to(curtain, { yPercent: -100, duration: 0.9, ease: "expo.inOut" }, "+=0.6")
            .set(curtain, { autoAlpha: 0 });
    });

    const total = scenarios.length;

    return {
        scenario: scenarios[index],
        announced: scenarios[pendingIndex],
        index,
        total,
        goTo,
        next: () => goTo((index + 1) % total),
        prev: () => goTo((index - 1 + total) % total),
    };
}
