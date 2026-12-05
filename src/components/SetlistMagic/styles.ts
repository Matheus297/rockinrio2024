import Image from "next/image";
import styled from "styled-components";

// Paleta tirada da pintura do single "Magic" (Wes Lang)
export const MAGIC = {
    paper: '#F4F0E6',
    ink: '#141414',
    sky: '#22A6E3',
    red: '#D7261E',
    yellow: '#F2C230',
    purple: '#8E7CC3',
    green: '#3A9D4A',
    orange: '#E8742A',
};

export const Stage = styled.div`
    position: relative;
    width: 100%;
    max-width: 1300px;
    min-height: 100vh;
    margin: 0 auto;
    padding: 140px 40px 140px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 60px;
    color: ${MAGIC.ink};

    @media (max-width: 1000px) {
        flex-direction: column;
        min-height: 0;
        padding: 100px 20px 200px;
        gap: 110px; /* folga para o parallax do quadro (sobe até 120px) */
    }
`;

export const ListCol = styled.div`
    position: relative;
    z-index: 1;
    flex: 1;
    max-width: 560px;
`;

export const Kicker = styled.p`
    font-family: 'Adler';
    font-size: 0.95rem;
    letter-spacing: 0.4em;
    color: ${MAGIC.red};
`;

// Título no traço "giz de cera" da capa
export const Title = styled.h2`
    margin-top: 6px;
    font-size: clamp(3rem, 7vw, 5.5rem);
    line-height: 1;
    font-weight: 400;
`;

export const Songs = styled.ol`
    margin-top: 28px;
    list-style: none;
    display: grid;
    grid-template-columns: 1fr 1fr;
    column-gap: 32px;

    @media (max-width: 600px) {
        grid-template-columns: 1fr;
    }
`;

export const SongButton = styled.button`
    position: relative;
    width: 100%;
    display: flex;
    align-items: baseline;
    gap: 12px;
    padding: 7px 8px;
    border: none;
    background: transparent;
    color: inherit;
    font: inherit;
    font-size: 1.35rem;
    text-align: left;
    cursor: pointer;
    isolation: isolate; /* pincelada (::before) fica atrás do texto, dentro do botão */
    transition: transform 140ms var(--ease-out);

    /* Pincelada azul-céu que aparece atrás da música no hover */
    &::before {
        content: '';
        position: absolute;
        inset: 4px -4px;
        z-index: -1;
        border-radius: 3px 10px 4px 12px;
        background-color: ${MAGIC.sky};
        opacity: 0;
        transform: scaleX(0.2) skewX(-8deg);
        transform-origin: left;
        transition:
            transform 220ms var(--ease-out),
            opacity 220ms ease;
    }

    &:active {
        transform: scale(0.97);
    }

    &:focus-visible {
        outline: 3px solid ${MAGIC.sky};
        outline-offset: 2px;
    }

    @media (hover: hover) and (pointer: fine) {
        &:hover::before {
            opacity: 0.35;
            transform: scaleX(1) skewX(-8deg);
        }
    }

    span {
        font-family: 'Adler';
        font-size: 0.95rem;
        color: ${MAGIC.red};
        min-width: 26px;
    }

    small {
        font-family: 'Adler';
        font-size: 0.75rem;
        letter-spacing: 0.15em;
        color: ${MAGIC.orange};
    }
`;

// A capa como um quadro pendurado, levemente torto
export const ArtFrame = styled.figure`
    position: relative;
    z-index: 1;
    flex-shrink: 0;
    width: min(460px, 80vw);
    padding: 14px 14px 18px;
    background-color: #fff;
    transform: rotate(3deg);
    box-shadow:
        0 30px 60px rgba(20, 20, 20, 0.25),
        0 2px 0 rgba(20, 20, 20, 0.08);

    figcaption {
        margin-top: 12px;
        font-family: 'Adler';
        font-size: 0.8rem;
        letter-spacing: 0.2em;
        text-align: center;
        color: rgba(20, 20, 20, 0.6);
    }
`;

export const ArtImage = styled(Image)`
    display: block;
    width: 100%;
    height: auto;
`;

// Fita adesiva segurando o quadro
export const Tape = styled.span`
    position: absolute;
    top: -14px;
    left: 50%;
    width: 120px;
    height: 30px;
    margin-left: -60px;
    background-color: rgba(242, 194, 48, 0.75);
    transform: rotate(-4deg);
`;

// Horizonte listrado nas cores da pintura
export const Horizon = styled.div`
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 110px;
    background: linear-gradient(
        to bottom,
        ${MAGIC.purple} 0 12%,
        ${MAGIC.yellow} 12% 24%,
        ${MAGIC.red} 24% 40%,
        ${MAGIC.ink} 40% 48%,
        ${MAGIC.green} 48% 62%,
        ${MAGIC.orange} 62% 76%,
        ${MAGIC.sky} 76% 88%,
        ${MAGIC.ink} 88% 100%
    );
    /* borda superior ondulada, como as colinas da pintura */
    clip-path: polygon(
        0 22%, 8% 10%, 17% 18%, 27% 4%, 38% 14%, 49% 6%, 60% 16%,
        71% 2%, 82% 12%, 91% 6%, 100% 14%, 100% 100%, 0 100%
    );
`;

// Faixa de céu pintado atrás do conteúdo
export const SkyWash = styled.div`
    position: absolute;
    top: 18%;
    right: -10%;
    width: 70%;
    height: 55%;
    z-index: 0;
    background: radial-gradient(ellipse at 40% 50%, rgba(34, 166, 227, 0.35), transparent 70%);
    filter: blur(10px);
    pointer-events: none;
`;
