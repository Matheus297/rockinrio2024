'use client'


import { useContext, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowImage, ButtonItem, CountryImage, Lista, Logo, NavbarContent, SectionItem, WrapperCell, WrapperCountry, WrapperCountryCell, WrapperImage, WrapperLabel, WrapperLabelList, WrapperListCountry, WrapperSelect } from "./styles"
import { MainContext } from "@/context/context";

import RockInRioLogo from '@/assets/rockinrio-logo.png'

// Flags

import BrazilFlag from '../../assets/flags/brazil.png'
import UsaFlag from '../../assets/flags/usa.png'
import SpainFlag from '../../assets/flags/spain.png'
import IndonesianFlag from '../../assets/flags/indo.png'

import ArrowFlagImage from '../../assets/arrow.png'



const Navbar = () => {
    const [isHeaderHidden, setIsHeaderHidden] = useState(false);
    const [showList, setShowList] = useState<boolean>(false);
    const [listNavbar, setListNavbar] = useState<any[]>([])
    const [language, setLanguage] = useState<any>(
        {
            id: 1,
            name: 'English',
            flag: UsaFlag
        }
    );
    const [lastScrollY, setLastScrollY] = useState(0);
    const navRef = useRef<HTMLDivElement>(null);

    // Entrada da navbar: logo e menu descem do topo, uma vez ao carregar
    useGSAP(() => {
        gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
            gsap.from('[data-anim="nav-item"]', {
                y: -40,
                autoAlpha: 0,
                duration: 1,
                ease: "expo.out",
                stagger: 0.12,
            });
        });
    }, { scope: navRef });

    const MainContextProvider = useContext(MainContext);

    if (!MainContextProvider) {
        throw new Error('MainContext deve ser usado dentro de um MainProvider');
    }

    const {
        setShowNavbar,
        showNavbar,
        setTypeLanguage,
        typeLanguage,
        verifyTypeLanguage
    } = MainContextProvider;

    const flags = [
        {
            id: 1,
            name: 'English',
            flag: UsaFlag
        },
        {
            id: 2,
            name: 'Portuguese',
            flag: BrazilFlag
        },
        {
            id: 3,
            name: 'Spanish',
            flag: SpainFlag
        },
        {
            id: 4,
            name: 'Indonesian',
            flag: IndonesianFlag
        }
    ]

    useEffect(() => {
        setLanguage({
            id: 1,
            name: 'English',
            flag: UsaFlag
        })
        verifyTypeLanguage(1)
        setShowList(true)
    }, [])


    return (
        <NavbarContent ref={navRef} $isHidden={showNavbar}>
            <WrapperImage data-anim="nav-item">
                <Logo src={RockInRioLogo} alt='rock' />
            </WrapperImage>
            <Lista data-anim="nav-item">
                <>
                    {typeLanguage && typeLanguage.list.map((n: any, index: number) => {
                        return (
                            <ButtonItem key={index} href={n.link}>
                                <SectionItem>{n.name}</SectionItem>
                            </ButtonItem>
                        )
                    })}
                    <WrapperCell>
                        <WrapperCountryCell>
                            <CountryImage src={language?.flag} layout="fill" alt='country' />
                        </WrapperCountryCell>
                        <WrapperLabel onClick={() => setShowList(!showList)}>
                            <ArrowImage $isHidden={showList} src={ArrowFlagImage} alt='arrow' />
                        </WrapperLabel>
                        <WrapperListCountry $isHidden={showList}>
                            {flags && flags.map((flag: any, index: number) => {
                                return (
                                    <WrapperCountryCell onClick={() => {
                                        setLanguage(flag)
                                        setShowList(true)
                                        verifyTypeLanguage(flag?.id)
                                    }} style={{marginTop: '10px'}}>
                                        <CountryImage src={flag?.flag} layout="fill" alt='country' />
                                    </WrapperCountryCell>
                                )
                            })}
                        </WrapperListCountry>
                    </WrapperCell>
                    <WrapperCountry>
                            <CountryImage src={language?.flag} layout="fill" alt='country' />
                        </WrapperCountry>
                    <WrapperSelect>
                        <WrapperLabel onClick={() => setShowList(!showList)}>
                            <div>{language.name}</div>
                            <ArrowImage $isHidden={showList} src={ArrowFlagImage} alt='arrow' />
                        </WrapperLabel>
                        <WrapperLabelList $isHidden={showList}>
                            {flags && flags.map((flag: any, index: number) => {
                                return (
                                    <ButtonItem key={index} href='' onClick={() => {
                                        setLanguage(flag)
                                        setShowList(true)
                                        verifyTypeLanguage(flag?.id)
                                    }}>
                                        <li>{flag?.name}</li>
                                    </ButtonItem>
                                )
                            })}
                        </WrapperLabelList>
                    </WrapperSelect>
                </>
            </Lista>
        </NavbarContent>
    )
}


export default Navbar