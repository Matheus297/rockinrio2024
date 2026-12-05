'use client'

import { ReactNode, useEffect, useRef, useState } from "react";
import styled from "styled-components";

const RevealBox = styled.div<{ $visible: boolean; $delay: number }>`
    opacity: ${props => props.$visible ? 1 : 0};
    transform: ${props => props.$visible ? 'translateY(0)' : 'translateY(24px)'};
    transition:
        opacity 700ms var(--ease-out) ${props => props.$delay}ms,
        transform 700ms var(--ease-out) ${props => props.$delay}ms;

    @media (prefers-reduced-motion: reduce) {
        transform: none;
        transition: opacity 400ms ease ${props => props.$delay}ms;
    }
`;

interface RevealProps {
    children: ReactNode;
    delay?: number;
    style?: React.CSSProperties;
}

// Faz o conteúdo aparecer uma única vez quando entra na tela
const Reveal = ({ children, delay = 0, style }: RevealProps) => {
    const ref = useRef<HTMLDivElement>(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const element = ref.current;
        if (!element) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.15 }
        );

        observer.observe(element);
        return () => observer.disconnect();
    }, []);

    return (
        <RevealBox ref={ref} $visible={visible} $delay={delay} style={style}>
            {children}
        </RevealBox>
    );
};

export default Reveal;
