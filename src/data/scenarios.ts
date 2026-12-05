/**
 * CENÁRIOS — cada show é um "cenário".
 *
 * Trocar de cenário no carrossel do hero muda o site inteiro (exceto a seção "Sobre"):
 * vídeo, setlist, cores, e — se você preencher — álbuns e texto do The Rev.
 *
 * Para adicionar um show novo:
 *   1. Suba o vídeo no YouTube como "Não listado" e copie o ID
 *      (https://www.youtube.com/watch?v=<ESTE_ID>) para `youtubeId`
 *      — ou, como reserva, o ID do Google Drive para `driveFileId`
 *   2. Preencha `startAt` e o `setlist` (tempo em segundos no vídeo)
 *   3. Pronto — o carrossel mostra as setas automaticamente quando há 2+ cenários
 */

export interface Song {
    name: string;
    /** Segundo do vídeo em que a música começa. `null` = ainda não marcado (clique só leva ao vídeo) */
    time: number | null;
    /** Tocada no bis */
    encore?: boolean;
}

export interface ScenarioTheme {
    /** Cor de destaque (moldura do vídeo, selo, contador dos álbuns…) */
    accent: string;
    /** Fundo da seção de setlist */
    setlistBg: string;
    /** Cor das músicas no setlist */
    setlistText: string;
}

export interface Scenario {
    id: string;
    /** Nome do evento, ex.: "ROCK IN RIO" */
    event: string;
    year: string;
    /**
     * ID do vídeo no YouTube (pode ser "Não listado"). Quando preenchido, tem prioridade
     * sobre o Drive: clicar numa música pula para o tempo E já começa a tocar.
     * Ex.: https://www.youtube.com/watch?v=<ESTE_ID>
     */
    youtubeId?: string | null;
    /**
     * ID do arquivo no Google Drive (reserva). O player do Drive não aceita autoplay,
     * então o visitante precisa clicar no play depois de escolher a música.
     * `null` (e sem youtubeId) = vídeo ainda não disponível ("em breve")
     */
    driveFileId: string | null;
    /** Segundo em que o vídeo começa ao abrir */
    startAt: number;
    setlist: Song[];
    theme: ScenarioTheme;
    /** Visual da seção de setlist: 'classic' (ceifador/morcego, 2024) ou 'magic' (arte do single Magic) */
    setlistLayout?: 'classic' | 'magic';
    /** Opcional: álbuns próprios deste cenário (senão usa os do idioma) */
    albums?: unknown[];
    /**
     * Opcional: álbuns a mais, mostrados ANTES dos álbuns normais no carrossel.
     * Cada item é uma chave de `albumsExtra` em src/utils/translate.ts (texto nos 4 idiomas).
     */
    extraAlbums?: string[];
    /** Opcional: texto próprio da seção The Rev (senão usa o do idioma) */
    therev?: string;
}

export const scenarios: Scenario[] = [
    {
        id: 'rir-2024',
        event: 'ROCK IN RIO',
        year: '2024',
        driveFileId: '19XOhi9iHw4PUDjkx7Ao_CfGtTXL33AmC',
        startAt: 433,
        setlist: [
            { name: 'Game over', time: 428 },
            { name: 'Afterlife', time: 662 },
            { name: 'Mattel', time: 1032 },
            { name: 'Hail to the king', time: 1362 },
            { name: 'The stage', time: 1750 },
            { name: 'Buried alive', time: 2281 },
            { name: 'Gunslinger', time: 2842 },
            { name: 'Bat country', time: 3148 },
            { name: 'So far away', time: 3620 },
            { name: 'Nobody', time: 3978 },
            { name: 'Nightmare', time: 4417 },
            { name: 'Uhnholy confessions', time: 4804 },
            { name: 'Cosmic', time: 5328 },
            { name: 'A little piece of heaven', time: 5785 },
        ],
        theme: {
            accent: '#e10600',
            setlistBg: '#DBC5AE',
            setlistText: '#000000',
        },
    },
    {
        // Show de 05/09/2026, Palco Mundo — setlist conforme setlist.fm.
        // Abertura com "Nightcall" (Kavinsky) tocada da gravação, fora da lista.
        // Tempos de cada música marcados no vídeo (comentário ao lado = h:mm:ss)
        id: 'rir-2026',
        event: 'ROCK IN RIO',
        year: '2026',
        driveFileId: '1T6loW2iAdYgCNPZPuiOHr8Sz-exW7Ad_',
        startAt: 0,
        setlist: [
            { name: 'Nightmare', time: 0 }, // 0:00
            { name: 'Magic', time: 348 }, // 5:48
            { name: 'Afterlife', time: 580 }, // 9:40
            { name: 'Shepherd of Fire', time: 937 }, // 15:37
            { name: 'Buried Alive', time: 1349 }, // 22:29
            { name: 'Seize the Day', time: 1877 }, // 31:17
            { name: 'The Stage', time: 2245 }, // 37:25
            { name: 'Hail to the King', time: 2747 }, // 45:47
            { name: 'Nobody', time: 3120 }, // 52:00
            { name: 'M.I.A.', time: 3655 }, // 1:00:55
            { name: 'Bat Country', time: 4240 }, // 1:10:40
            { name: 'Unholy Confessions', time: 4571 }, // 1:16:11 — com solo de bateria
            { name: 'A Little Piece of Heaven', time: 5050 }, // 1:24:10
            { name: 'Cosmic', time: 5698, encore: true }, // 1:34:58
        ],
        // Visual baseado na arte do single "Magic" (Wes Lang): papel, céu azul,
        // horizonte listrado. Paleta completa em src/components/SetlistMagic/styles.ts
        setlistLayout: 'magic',
        // Single novo tocado no show: entra como primeiro item do carrossel de álbuns
        extraAlbums: ['magic'],
        theme: {
            accent: '#22A6E3',
            setlistBg: '#F4F0E6',
            setlistText: '#141414',
        },
    },
];

export const driveEmbedUrl = (fileId: string, seconds: number) =>
    `https://drive.google.com/file/d/${fileId}/preview?t=${Math.floor(seconds)}`;
