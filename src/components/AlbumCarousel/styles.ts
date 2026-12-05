import Image from "next/image";
import styled from "styled-components";

const RED = 'var(--accent, #e10600)';

export const Root = styled.div`
    position: relative;
    width: 100%;
    max-width: 1200px;
    min-height: 100vh;
    margin: 0 auto;
    padding: 140px 20px 60px;
    display: flex;
    align-items: center;
    outline: none;
    touch-action: pan-y; /* deixa o scroll vertical livre e captura o arrasto lateral */
    user-select: none;
    cursor: grab;

    &:active {
        cursor: grabbing;
    }
`;

export const Stage = styled.div`
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 60px;

    @media (max-width: 900px) {
        flex-direction: column-reverse;
        gap: 40px;
    }
`;

export const TextCol = styled.div`
    flex: 1;
    max-width: 520px;
    color: #fff;
    font-family: 'Adler';
`;

// Altura reservada para o maior texto: as setas não pulam de lugar entre álbuns
export const TextBody = styled.div`
    min-height: 400px;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;

    @media (max-width: 900px) {
        min-height: 340px;
        justify-content: flex-start;
    }
`;

export const Counter = styled.p`
    font-size: 1.1rem;
    letter-spacing: 0.3em;
    color: ${RED};

    strong {
        font-size: 3rem;
        letter-spacing: 0;
        margin-right: 6px;
    }
`;

export const Title = styled.h2`
    margin-top: 16px;
    font-size: clamp(2rem, 4.5vw, 3.6rem);
    line-height: 1.05;
    text-transform: uppercase;
`;

export const About = styled.p`
    margin-top: 20px;
    font-size: 1rem;
    line-height: 1.7rem;
    color: rgba(255, 255, 255, 0.8);
`;

export const Controls = styled.div`
    margin-top: 40px;
    display: flex;
    align-items: center;
    gap: 20px;
`;

export const ArrowButton = styled.button`
    width: 56px;
    height: 56px;
    border-radius: 50%;
    border: 2px solid rgba(255, 255, 255, 0.35);
    background: transparent;
    color: #fff;
    font-size: 1.4rem;
    cursor: pointer;
    transition:
        transform 140ms var(--ease-out),
        border-color 200ms ease,
        background-color 200ms ease;

    &:active {
        transform: scale(0.94);
    }

    @media (hover: hover) and (pointer: fine) {
        &:hover {
            border-color: ${RED};
            background-color: ${RED};
        }
    }
`;

export const Dots = styled.div`
    display: flex;
    gap: 10px;
`;

export const Dot = styled.button<{ $active: boolean }>`
    width: 10px;
    height: 10px;
    border-radius: 50%;
    border: none;
    padding: 0;
    cursor: pointer;
    background-color: ${props => props.$active ? RED : 'rgba(255, 255, 255, 0.3)'};
    transform: scale(${props => props.$active ? 1.5 : 1});
    transition:
        transform 300ms var(--ease-out),
        background-color 300ms ease;
`;

/* ---------- Disco ---------- */

// Espaço à direita para o vinil que sai de trás da capa
export const DiscCol = styled.div`
    position: relative;
    width: 360px;
    height: 360px;
    margin-right: 170px;
    flex-shrink: 0;

    @media (max-width: 900px) {
        width: 220px;
        height: 220px;
        margin-right: 100px;
    }
`;

export const Cover = styled(Image)`
    position: absolute;
    inset: 0;
    z-index: 2;
    width: 100%;
    height: 100%;
    object-fit: cover;
    box-shadow: 0 30px 60px rgba(0, 0, 0, 0.7), 0 0 0 1px rgba(255, 255, 255, 0.15);
    pointer-events: none;
`;

// Desliza para fora (x) — não gira
export const VinylWrap = styled.div`
    position: absolute;
    top: 4%;
    left: 4%;
    z-index: 1;
    width: 92%;
    height: 92%;
`;

// Gira — sulcos com gradiente radial repetido
export const VinylDisc = styled.div`
    position: absolute;
    inset: 0;
    border-radius: 50%;
    background:
        radial-gradient(circle, transparent 0 17%, #050505 17% 19%, transparent 19%),
        repeating-radial-gradient(circle, #111 0 2px, #1c1c1c 2px 3px);
    box-shadow:
        0 20px 50px rgba(0, 0, 0, 0.8),
        0 0 0 1px rgba(255, 255, 255, 0.12);
    display: flex;
    align-items: center;
    justify-content: center;
`;

// Selo central com a própria capa
export const Label = styled(Image)`
    width: 34%;
    height: 34%;
    border-radius: 50%;
    object-fit: cover;
    pointer-events: none;
`;

export const Hole = styled.span`
    position: absolute;
    width: 4%;
    height: 4%;
    border-radius: 50%;
    background-color: #000;
`;

// Reflexo de luz: fica parado enquanto o disco gira, como num vinil de verdade
export const Sheen = styled.span`
    position: absolute;
    inset: 0;
    border-radius: 50%;
    background: conic-gradient(
        from 30deg,
        transparent 0deg,
        rgba(255, 255, 255, 0.12) 30deg,
        transparent 70deg,
        transparent 180deg,
        rgba(255, 255, 255, 0.08) 210deg,
        transparent 250deg
    );
    pointer-events: none;
`;
