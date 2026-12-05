import Image from "next/image";
import Link from "next/link";
import styled, { css } from "styled-components";

// Dropdown sai do gatilho (topo) em vez de aparecer do nada.
// $isHidden = true significa fechado neste componente.
const dropdownMotion = css<{ $isHidden?: boolean }>`
    transform-origin: top center;
    opacity: ${props => props.$isHidden ? 0 : 1};
    transform: ${props => props.$isHidden ? 'scale(0.95)' : 'scale(1)'};
    visibility: ${props => props.$isHidden ? 'hidden' : 'visible'};
    pointer-events: ${props => props.$isHidden ? 'none' : 'auto'};
    transition:
        opacity 180ms var(--ease-out),
        transform 180ms var(--ease-out),
        visibility 180ms;

    @media (prefers-reduced-motion: reduce) {
        transform: none;
    }
`;


interface Props {
    $isHidden?: boolean | any,
    
}

export const NavbarContent = styled.div<Props>`
    width: 100%;
    height: 120px;
    background-color: #000;
    justify-content: space-between;
    flex-direction: row;
    align-items: center;
    font-family: 'adler';
    padding: 0 20px;
    top: 0px;
    position: fixed;
    z-index: 9999;
    display: flex;
    transform: ${props => props.$isHidden ? 'translateY(0)' : 'translateY(-100%)'};
    visibility: ${props => props.$isHidden ? 'visible' : 'hidden'};
    transition:
        transform 250ms var(--ease-out),
        visibility 250ms;

    @media (prefers-reduced-motion: reduce) {
        transform: none;
        opacity: ${props => props.$isHidden ? 1 : 0};
        transition: opacity 200ms var(--ease-out), visibility 200ms;
    }
    border-bottom-style: solid;
    border-bottom-color: rgba(255, 255, 255, 0.09);
    border-bottom-width: 1px;
`;


export const WrapperImage = styled.div`
    width: 140px;
`;

export const Logo = styled(Image)`
    width: 100%;
    height: 100%;
    object-fit: contain;

`;




export const ButtonItem = styled(Link)`

`;

export const SectionItem = styled.li`
    color: white;
    margin-left: 20px;
`;

export const WrapperSelect = styled.div`
    width: 200px;
    height: 40px;
    margin-left: 10px;
    display: flex;
    align-items: center;
    cursor: pointer;
`;

export const WrapperCountry = styled.div`
    height: 40px;
    width: 40px;
    background-color: red;
    position: relative;  // Necessário para layout="fill"
    display: flex;
    border-radius: 50%;
    margin-left: 40px;
    overflow: hidden;  // Para garantir que a imagem fique dentro do círculo
`;

export const WrapperCountryCell = styled.div`
    height: 40px;
    width: 40px;
    background-color: red;
    position: relative;  // Necessário para layout="fill"
    display: flex;
    border-radius: 50%;
    margin-left: 40px;
    overflow: hidden;  // Para garantir que a imagem fique dentro do círculo
`;

export const CountryImage = styled(Image)`
    object-fit: cover;  // Para que a imagem se ajuste ao círculo sem distorcer
    border-radius: 50%; // Garante que a imagem mantenha o formato circular
`;

export const ArrowImage = styled(Image)<Props>`
    width: 12px;
    height: 24px;
    transform: ${props => props.$isHidden ? 'rotate(90deg)' : 'rotate(270deg)'};
    transition: transform 200ms var(--ease-out);
    margin-left: 10px;
`;

export const WrapperLabel = styled.span`
    font-size: .9rem;
    color: #fff;
    display: flex;
    align-items: center;
`;

export const WrapperLabelList = styled.ul<Props>`
    position: absolute;
    padding: 5px;
    bottom: -100px;
    width: 150px;
    height: 140px;
    background-color: #000;
    list-style: none;
    cursor: pointer;
    color: #fff;
    font-weight: normal;
    ${dropdownMotion}


    li {
        margin-top: 10px;

        &:hover {
        font-weight: bold;
    }
    }
`;

export const WrapperCell = styled.div`
    display: none;

`;

export const WrapperListCountry = styled.ul<Props>`
    display: flex;
    flex-direction: column;
    background-color: #000;
    overflow: scroll;
    min-height: 120px;
    width: 120px;
    position: absolute;
    bottom: -190px;
    right: 0px;
    display: block;
    ${dropdownMotion}
    transform-origin: top right;

    li {
        color: #fff;
    }

`;

export const Lista = styled.ul`
    list-style: none;
    display: flex;
    align-items: center;

    @media only screen and (min-width: 200px) and (max-width: 720px) {
           flex-direction: column;

           ${ButtonItem} {
                display: none;
           }

           ${WrapperCell} {
            display: flex;
           }
            ${WrapperCountry} {
                display: none;
            }
           ${WrapperSelect} {
            display: none;
           }
    }

`;