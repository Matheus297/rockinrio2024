'use client'

import { Permanent_Marker } from "next/font/google";
import MagicCover from "@/assets/magic/magic-cover.jpg";
import { Scenario } from "@/data/scenarios";
import {
    ArtFrame, ArtImage, Horizon, Kicker, ListCol, SkyWash, SongButton, Songs, Stage, Tape, Title,
} from "./styles";

// Letra de marcador, próxima do lettering desenhado à mão da capa
const marker = Permanent_Marker({ weight: "400", subsets: ["latin"], display: "swap" });

interface Props {
    scenario: Scenario;
    onSelectSong: (time: number | null) => void;
    encoreLabel: string;
}

/**
 * Setlist no visual do single "Magic" (arte de Wes Lang): papel, lettering à mão,
 * a pintura emoldurada e o horizonte listrado.
 *
 * Reaproveita os data-anim do layout clássico para herdar as animações:
 *  - setlist-item → músicas entram em cascata
 *  - deathbat     → o quadro aparece com "salto" + parallax
 *  - libad        → o horizonte sobe
 */
const SetlistMagic = ({ scenario, onSelectSong, encoreLabel }: Props) => (
    <>
        <SkyWash aria-hidden="true" />
        <Stage className={marker.className}>
            <ListCol>
                <Kicker>{scenario.event} · {scenario.year}</Kicker>
                <Title>Setlist</Title>
                <Songs>
                    {scenario.setlist.map((song, index) => (
                        <li key={`${scenario.id}-${index}`} data-anim="setlist-item">
                            <SongButton type="button" onClick={() => onSelectSong(song.time)}>
                                <span>{String(index + 1).padStart(2, '0')}</span>
                                {song.name}
                                {song.encore && <small>{encoreLabel}</small>}
                            </SongButton>
                        </li>
                    ))}
                </Songs>
            </ListCol>

            <ArtFrame data-anim="deathbat">
                <Tape aria-hidden="true" />
                <ArtImage src={MagicCover} alt="Magic — Avenged Sevenfold" placeholder="blur" />
                <figcaption>MAGIC · ART BY WES LANG</figcaption>
            </ArtFrame>
        </Stage>
        <Horizon data-anim="libad" aria-hidden="true" />
    </>
);

export default SetlistMagic;
