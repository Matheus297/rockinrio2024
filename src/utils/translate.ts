import LibadAlbum from '../assets/albumns/libad.jpeg'
import NightmareAlbum from '../assets/albumns/nightmare.jpg'
import WalkingAlbum from '../assets/albumns/walkinf-the-fallen.jpg'
import TheStageAlbum from '../assets/albumns/the-stage.jpg'
import HailtoTheKing from '../assets/albumns/hail.jpg'
import CityOfEvil from '../assets/albumns/city-of-evil.jpg'
import MagicCover from '../assets/magic/magic-cover.jpg'

export const Languages = [
    {
        id: 1,
        name: 'English',
        fullscreen: 'Full screen',
        comingSoon: 'Coming soon',
        encore: 'ENCORE',
        list: [
            {
                name: 'Live',
                link: '#live',
            },
            {
                name: 'SetList',
                link: '#setlist'
            },
            {
                name: 'Albums',
                link: '#albums'
            },
            {
                name: 'FoREVer',
                link: '#forever'
            },
            {
                name: 'About',
                link: '#sobre'
            },
        ],
        albums: [
            {
                name: 'libad',
                title: 'LIFE IS BUT A DREAM',
                image: LibadAlbum,
                about: 'Life is but a dream... received praise from music critics for its themes, experimental approach, and blending of influences and genres. Despite critical acclaim, the album was less commercially successful than the band\'s previous albums.',
                top: '100px'
            },
            {
                name: 'nightmare',
                title: 'NIGHTMARE',
                image: NightmareAlbum,
                about: 'Nightmare... known as one of the band\'s best albums where it depicts moments of tension when talking about Sullivan\'s death.',
                top: '350px'
            },
            {
                name: 'city',
                title: 'CITY OF EVIL',
                image: CityOfEvil,
                about: 'City of Evil... This was the album that brought the band\'s name to the world. Two songs were used in one of the best racing games of that year, NFS Most Wanted 2005.',
                top: '600px'
            },
            {
                name: 'hail',
                title: 'Hail to the king',
                image: HailtoTheKing,
                about: 'Hail to the king... The album also showcases a thrash metal sound, with fast to mid-tempo rhythms, heavily distorted guitars, and lyrics with themes of war, religious intolerance, or corruption.',
                top: '100px'
            },
            {
                name: 'stage',
                title: 'The stage',
                image: TheStageAlbum,
                about: 'The Stage... reflects on moments we go through during life and how the spiritual world is.',
                top: '350px'
            },
            {
                name: 'wtf',
                title: 'Walking the Fallen',
                image: WalkingAlbum,
                about: 'Waking the Fallen... The album features a more refined and mature sound compared to the previous album, Sounding the Seventh Trumpet. It\'s also the band\'s first release to feature guitarist Synyster Gates on all tracks, which in turn meant more songs featured guitar solos.',
                top: '600px'
            }

        ],
        // Álbuns extras usados só por alguns cenários (ver extraAlbums em src/data/scenarios.ts)
        albumsExtra: {
            magic: {
                name: 'magic',
                title: 'Magic',
                image: MagicCover,
                about: 'Magic... the single released in December 2025 as part of the Call of Duty: Black Ops 7 tie-in, with an official VR 360 video set in an interrogation room. It mixes heavy riffs with autotune and experimental twists, and its cover is a painting by artist Wes Lang. At Rock in Rio 2026 it was the second song of the night, right after Nightmare.',
            },
        },
        therev:
            'The Rev, or James Owen Sullivan, is often considered one of the best drummers in the world, especially within the rock and metal genre. His technical ability, dynamic style, and creative contributions to the music of Avenged Sevenfold distinguished him as an exceptional musician.<br><br>The influence of The Rev extended beyond his work with A7X. He was admired by many other musicians and influenced the next generation of drummers in the world of rock and metal.<br><br>The Rev passed away on December 28, 2009, at the age of 28, due to an accidental overdose. His death left a profound impact on the music community, especially among Avenged Sevenfold fans. The band dedicated the album Nightmare," released in 2010, to him, and the song "So Far Away" was written in his memory.<br><br>The legacy of The Rev lives on, and his drumming technique and musical contributions are still celebrated by fans and musicians. Avenged Sevenfold continues to honor his memory, keeping his spirit alive in their music and live performances.',
            about: '"I discovered Avenged Sevenfold 19 years ago while playing Need for Speed, and I instantly fell in love with their music. Today, I’ve realized my dream of seeing them live at Rock in Rio. Their music speaks deeply about the realities of life, spiritual matters that bring peace to the soul, and reveals who you truly are. It’s a band that goes beyond the surface, offering both powerful sound and profound meaning"'

    },
    {
        id: 2,
        name: 'Portuguese',
        fullscreen: 'Tela cheia',
        comingSoon: 'Em breve',
        encore: 'BIS',
        list: [
            {
                name: 'Ao vivo',
                link: '#live',
            },
            {
                name: 'Musicas tocadas',
                link: '#setlist'
            },
            {
                name: 'Albums',
                link: '#albums'
            },
            {
                name: 'FoREVer',
                link: '#forever'
            },
            {
                name: 'Sobre',
                link: '#sobre'
            },
        ],
        albums: [
            {
                name: 'libad',
                title: 'LIFE IS BUT A DREAM',
                image: LibadAlbum,
                about: 'A vida 4 apenas um sonho... recebeu elogios dos criticos de musica por seus temas, abordagem experimental e mistura de influências e generos. Apesar dos elogios da critica, o album foi menos bem-sucedido comercialmente do que os albuns anteriores da banda.',
                top: '100px'
            },
            {
                name: 'nightmare',
                title: 'NIGHTMARE',
                image: NightmareAlbum,
                about: 'Pesadelo... conhecido como um dos melhores albuns da banda, onde retrata momentos de tensão ao falar sobre a morte de Sullivan.',
                top: '350px'
            },
            {
                name: 'city',
                title: 'CITY OF EVIL',
                image: CityOfEvil,
                about: 'Cidade do Mal... Foi o album que trouxe o nome da banda para o mundo. Duas musicas foram usadas em um dos melhores jogos de corrida daquele ano, NFS Most Wanted 2005.',
                top: '600px'
            },
            {
                name: 'hail',
                title: 'Hail to the king',
                image: HailtoTheKing,
                about: 'Salve o Rei... O álbum também apresenta um som de thrash metal, com ritmos de rapidos a medios, guitarras fortemente distorcidas e letras com temas de guerra, intolerancia religiosa ou corrupcao.',
                top: '100px'
            },
            {
                name: 'stage',
                title: 'The stage',
                image: TheStageAlbum,
                about: 'O Estagio... reflete sobre momentos que passamos durante a vida e como e o mundo espiritual.',
                top: '350px'
            },
            {
                name: 'wtf',
                title: 'Walking the Fallen',
                image: WalkingAlbum,
                about: 'Acordando os Caidos... O álbum apresenta um som mais refinado e maduro em comparaçao com o album anterior, Sounding the Seventh Trumpet. e tambem o primeiro lançamento da banda a contar com o guitarrista Synyster Gates em todas as faixas, o que por sua vez significou que mais musicas apresentavam solos de guitarra.',
                top: '600px'
            }

        ],
        // Álbuns extras usados só por alguns cenários (ver extraAlbums em src/data/scenarios.ts)
        albumsExtra: {
            magic: {
                name: 'magic',
                title: 'Magic',
                image: MagicCover,
                about: 'Magic... single lançado em dezembro de 2025 em parceria com Call of Duty: Black Ops 7, com um clipe oficial em VR 360 dentro de uma sala de interrogatório. Mistura riffs pesados com autotune e experimentações, e a capa é uma pintura do artista Wes Lang. No Rock in Rio 2026 foi a segunda música da noite, logo depois de Nightmare.',
            },
        },
        therev:
            'The Rev, ou James Owen Sullivan, e frequentemente considerado um dos melhores bateristas do mundo, especialmente dentro do genero do rock e metal. Sua habilidade tecnica, estilo dinamico e contribuicoes criativas para a musica da Avenged Sevenfold o destacaram como um musico excepcional.<br><br>A influencia de The Rev se estendeu alem do seu trabalho com a A7X. Ele era admirado por muitos outros musicos e influenciou a proxima geracao de bateristas no mundo do rock e metal.<br><br>The Rev faleceu em 28 de dezembro de 2009, aos 28 anos, devido a uma overdose acidental. Sua morte deixou um impacto profundo na comunidade musical, especialmente entre os fas da Avenged Sevenfold. A banda dedicou o album Nightmare, lançado em 2010, a ele, e a cancao "So Far Away" foi escrita em sua memoria.<br><br>O legado de The Rev continua vivo, e sua tecnica de bateria e contribuições musicais ainda sao celebradas por fas e musicos. A Avenged Sevenfold continua a honrar sua memoria, mantendo seu espirito presente na música e performances ao vivo.',
            about: '"I discovered Avenged Sevenfold 19 years ago while playing Need for Speed, and I instantly fell in love with their music. Today, I’ve realized my dream of seeing them live at Rock in Rio. Their music speaks deeply about the realities of life, spiritual matters that bring peace to the soul, and reveals who you truly are. It’s a band that goes beyond the surface, offering both powerful sound and profound meaning"'
    },
    {
        id: 3,
        name: 'Spanish',
        fullscreen: 'Pantalla completa',
        comingSoon: 'Próximamente',
        encore: 'BIS',
        list: [
            {
                name: 'En vivo',
                link: '#live',
            },
            {
                name: 'Lista de canciones',
                link: '#setlist'
            },
            {
                name: 'Albumes',
                link: '#albums'
            },
            {
                name: 'FoREVer',
                link: '#forever'
            },
            {
                name: 'Acerca de',
                link: '#sobre'
            },
        ],
        albums: [
            {
                name: 'libad',
                title: 'LIFE IS BUT A DREAM',
                image: LibadAlbum,
                about: 'La vida es solo un sueno... recibio elogios de los críticos de musica por sus temas, enfoque experimental y mezcla de influencias y generos. A pesar de la aclamacion de la critica, el album fue menos exitoso comercialmente que los albumes anteriores de la banda.',
                top: '100px'
            },
            {
                name: 'nightmare',
                title: 'NIGHTMARE',
                image: NightmareAlbum,
                about: 'Pesadilla... conocido como uno de los mejores albumes de la banda, donde retrata momentos de tension al hablar sobre la muerte de Sullivan.',
                top: '350px'
            },
            {
                name: 'city',
                title: 'CITY OF EVIL',
                image: CityOfEvil,
                about: 'Ciudad del Mal... Fue el album que llevo el nombre de la banda al mundo. Dos canciones se utilizaron en uno de los mejores juegos de carreras de ese ano, NFS Most Wanted 2005.',
                top: '600px'
            },
            {
                name: 'hail',
                title: 'Hail to the king',
                image: HailtoTheKing,
                about: 'Salve al Rey... El album también muestra un sonido thrash metal, con ritmos de rapidos a medios, guitarras fuertemente distorsionadas y letras con temas de guerra, intolerancia religiosa o corrupción.',
                top: '100px'
            },
            {
                name: 'stage',
                title: 'The stage',
                image: TheStageAlbum,
                about: 'El Escenario... refleja los momentos que pasamos durante la vida y como es el mundo espiritual.',
                top: '350px'
            },
            {
                name: 'wtf',
                title: 'Walking the Fallen',
                image: WalkingAlbum,
                about: 'Despertando a los Caidos... El álbum presenta un sonido más refinado y maduro en comparación con el album anterior, Sounding the Seventh Trumpet. Tambien es el primer lanzamiento de la banda que presenta al guitarrista Synyster Gates en todas las pistas, lo que a su vez significo que más canciones presentaban solos de guitarra.',
                top: '600px'
            }

        ],
        // Álbuns extras usados só por alguns cenários (ver extraAlbums em src/data/scenarios.ts)
        albumsExtra: {
            magic: {
                name: 'magic',
                title: 'Magic',
                image: MagicCover,
                about: 'Magic... sencillo lanzado en diciembre de 2025 junto a Call of Duty: Black Ops 7, con un video oficial en VR 360 dentro de una sala de interrogatorio. Mezcla riffs pesados con autotune y experimentación, y su portada es una pintura del artista Wes Lang. En Rock in Rio 2026 fue la segunda canción de la noche, justo después de Nightmare.',
            },
        },
        therev: 'The Rev, o James Owen Sullivan, es frecuentemente considerado uno de los mejores bateristas del mundo, especialmente dentro del género del rock y metal. Su habilidad técnica, estilo dinámico y contribuciones creativas a la música de Avenged Sevenfold lo destacaron como un músico excepcional.<br><br>La influencia de The Rev se extendió más allá de su trabajo con A7X. Era admirado por muchos otros músicos e influyó en la próxima generación de bateristas en el mundo del rock y metal.<br><br>The Rev falleció el 28 de diciembre de 2009, a los 28 años, debido a una sobredosis accidental. Su muerte dejó un impacto profundo en la comunidad musical, especialmente entre los fanáticos de Avenged Sevenfold. La banda dedicó el álbum "Nightmare", lanzado en 2010, a él, y la canción "So Far Away" fue escrita en su memoria.<br><br>El legado de The Rev sigue vivo, y su técnica de batería y contribuciones musicales todavía son celebradas por fanáticos y músicos. Avenged Sevenfold continúa honrando su memoria, manteniendo su espíritu presente en su música y presentaciones en vivo',
        about: '"I discovered Avenged Sevenfold 19 years ago while playing Need for Speed, and I instantly fell in love with their music. Today, I’ve realized my dream of seeing them live at Rock in Rio. Their music speaks deeply about the realities of life, spiritual matters that bring peace to the soul, and reveals who you truly are. It’s a band that goes beyond the surface, offering both powerful sound and profound meaning"'
    },
    {
        id: 4,
        name: 'Indonesian',
        fullscreen: 'Layar penuh',
        comingSoon: 'Segera hadir',
        encore: 'ENCORE',
        list: [
            {
                name: 'Hidup',
                link: '#live',
            },
            {
                name: 'Daftar set',
                link: '#setlist'
            },
            {
                name: 'Albun',
                link: '#albums'
            },
            {
                name: 'FoREVer',
                link: '#forever'
            },
            {
                name: 'Sekitar',
                link: '#sobre'
            },
        ],
        albums: [
            {
                name: 'libad',
                title: 'LIFE IS BUT A DREAM',
                image: LibadAlbum,
                about: 'Hidup hanyalah mimpi... menerima pujian dari kritikus musik karena tema-temanya, pendekatan eksperimental, dan perpaduan pengaruh dan genre. Meskipun mendapat pujian kritis, album ini kurang sukses secara komersial dibandingkan album-album sebelumnya dari band ini.',
                top: '100px'
            },
            {
                name: 'nightmare',
                title: 'NIGHTMARE',
                image: NightmareAlbum,
                about: 'Mimpi buruk... dikenal sebagai salah satu album terbaik band ini di mana ia menggambarkan momen-momen ketegangan saat membicarakan kematian Sullivan.',
                top: '350px'
            },
            {
                name: 'city',
                title: 'CITY OF EVIL',
                image: CityOfEvil,
                about: 'Kota Kejahatan... Ini adalah album yang membawa nama band ini ke dunia. Dua lagu digunakan dalam salah satu game balapan terbaik tahun itu, NFS Most Wanted 2005.',
                top: '600px'
            },
            {
                name: 'hail',
                title: 'Hail to the king',
                image: HailtoTheKing,
                about: 'Salam kepada Raja... Album ini juga menampilkan suara thrash metal, dengan ritme cepat hingga sedang, gitar yang sangat terdistorsi, dan lirik dengan tema perang, intoleransi agama, atau korupsi.',
                top: '100px'
            },
            {
                name: 'stage',
                title: 'The stage',
                image: TheStageAlbum,
                about: 'Panggung... mencerminkan momen-momen yang kita alami selama hidup dan bagaimana dunia spiritual itu.',
                top: '350px'
            },
            {
                name: 'wtf',
                title: 'Walking the Fallen',
                image: WalkingAlbum,
                about: 'Membangunkan yang Jatuh... Album ini menampilkan suara yang lebih halus dan dewasa dibandingkan dengan album sebelumnya, Sounding the Seventh Trumpet. Ini juga merupakan rilis pertama band yang menampilkan gitaris Synyster Gates di semua trek, yang pada gilirannya berarti lebih banyak lagu yang menampilkan solo gitar.',
                top: '600px'
            }

        ],
        // Álbuns extras usados só por alguns cenários (ver extraAlbums em src/data/scenarios.ts)
        albumsExtra: {
            magic: {
                name: 'magic',
                title: 'Magic',
                image: MagicCover,
                about: 'Magic... single yang dirilis pada Desember 2025 bersama Call of Duty: Black Ops 7, dengan video resmi VR 360 di dalam ruang interogasi. Lagu ini memadukan riff berat dengan autotune dan eksperimen, dan sampulnya adalah lukisan karya seniman Wes Lang. Di Rock in Rio 2026 lagu ini menjadi lagu kedua malam itu, tepat setelah Nightmare.',
            },
        },
        therev: 'The Rev, atau James Owen Sullivan, sering dianggap sebagai salah satu drummer terbaik di dunia, terutama dalam genre rock dan metal. Kemampuan teknisnya, gaya dinamisnya, dan kontribusi kreatifnya terhadap musik Avenged Sevenfold membuatnya menonjol sebagai musisi yang luar biasa.<br><br>Pengaruh The Rev meluas melampaui karyanya dengan A7X. Dia dikagumi oleh banyak musisi lain dan memengaruhi generasi berikutnya dari drummer di dunia rock dan metal.<br><br>The Rev meninggal pada 28 Desember 2009, pada usia 28 tahun, karena overdosis yang tidak disengaja. Kematian The Rev meninggalkan dampak mendalam di komunitas musik, terutama di kalangan penggemar Avenged Sevenfold. Band ini mendedikasikan album "Nightmare", yang dirilis pada tahun 2010, untuknya, dan lagu "So Far Away" ditulis sebagai penghormatan kepadanya.<br><br>Warisan The Rev terus hidup, dan teknik drummingnya serta kontribusi musiknya masih dirayakan oleh penggemar dan musisi. Avenged Sevenfold terus menghormati ingatannya, menjaga semangatnya tetap hidup dalam musik dan pertunjukan langsung mereka',
        about: '"I discovered Avenged Sevenfold 19 years ago while playing Need for Speed, and I instantly fell in love with their music. Today, I’ve realized my dream of seeing them live at Rock in Rio. Their music speaks deeply about the realities of life, spiritual matters that bring peace to the soul, and reveals who you truly are. It’s a band that goes beyond the surface, offering both powerful sound and profound meaning"'
    }
]