import type { SocialComment, SocialData, SocialPost, SocialProfile } from "../../types";
import { asset, photo } from "./helpers";

/*
 * PIKLIKE (roteiro 6.2). O Pixie agora é um aplicativo próprio (pixie.ts).
 *
 * Ajustes em relação ao roteiro:
 *  - Post das 05h14 de Mata usa IMG_20260922_0514 (a mesma foto da galeria, como manda o roteiro). A arte 0212.png
 *    do ZIP mostra Mata sorrindo ao lado de Aurora e Brisa e contradiz o texto (Mata comeu sozinha, de madrugada).
 *  - Post do luto da Doce Véu: 0212.jpg (borboletas) com o rodapé "alder echo" cortado.
 *  - Bios dos perfis trazem a Ordem de cada uma (Luz e Fogo, Vento, Pedra e Cristal...). É isso que liga a
 *    assinatura do log da portaria (BRASA, VENTO, CRISTAL...) à pessoa dentro do celular, sem conhecimento externo.
 *  - Curtidas, seguidores e bios não constam no roteiro: valores menores, fáceis de trocar.
 */
const pk = (id: string, file: string, caption?: string) => photo(`sp-${id}`, `piklike/${file}.webp`, caption);
const c = (id: string, author: string, text: string, at: string): SocialComment => ({ id, author, text, at });

const posts: SocialPost[] = [
  {
    id: "pk-luto-doce", author: "@doce.veu", at: "23 SET · 08:00", likes: 1480, media: [pk("luto", "0212-luto", "Borboletas em metamorfose sobre fundo preto")],
    caption: "Hoje a Doce Véu fecha em luto. 🖤", comments: [],
  },
  {
    id: "pk-hortensia", author: "@hortensia.alencastro", at: "22 SET · 12:00", likes: 2210, media: [pk("0211", "0211", "Hortênsia com uma jovem fada num gramado")],
    caption: "A Vila está de luto. A Lua Lilás será adiada.",
    comments: [
      c("c1", "@orfeu.cogumelo", "Descanse em paz, Mata.", "22 SET · 12:10"),
    ],
  },
  {
    id: "pk-caio", author: "@alvoradainsolita", at: "22 SET · 10:40", place: "Alvorada do Vale", likes: 530, media: [pk("0210", "0210", "Homem agachado numa mata, perto de uma pedra")],
    caption: "Combinei um encontro hoje às 6h30 numa estrada da serra. Minha fonte não apareceu. Estou preocupado.", comments: [],
  },
  {
    id: "pk-cora-0520", author: "@cora.cuida", at: "22 SET · 05:20", place: "Santa Casa de Alvorada (lado mortal)", likes: 38, media: [pk("0209", "0209", "Cora com colegas de plantão numa copa de hospital")],
    caption: "Madrugada de plantão ☕ (Amigas Próximas)", comments: [],
  },
  {
    id: "pk-mata-0514", author: "@mata.raizes", at: "22 SET · 05:14", place: "Casa das Raízes", likes: 41,
    media: [{ id: "sp-0514", kind: "photo", seed: "sp-0514", src: asset("fotos/img-20260922-0514.webp"), caption: "Palma da mão com jujubas lilás" }],
    caption: "Madrugada de colheita + doce da Rainha (SIM, ELA DIVIDIU!) 💜 (Amigas Próximas, inclui Aurora)", comments: [],
  },
  {
    id: "pk-aurora-top", author: "@aurora.chama", at: "18 SET · 21:00", place: "story arquivado", likes: 702, media: [pk("0205", "0205", "TOPS DA CORTE: ranking de oito nomes")],
    caption: "TOP DA CORTE 👑",
    comments: [c("c1", "@brisa.vento", "injusto kkkk", "18 SET · 21:04"), c("c2", "@aurora.chama", "Injustiça é meu talento 😘", "18 SET · 21:06")],
  },
  {
    id: "pk-aurora-caixinha", author: "@aurora.chama", at: "14 SET · 18:05", place: "Torre das Chamas", likes: 1980, media: [pk("0204", "0204", "Aurora segurando uma caixinha lilás com laço")],
    caption: "Caixinha da Rainha chegou 💜 só violeta, o resto é da plebe 🙃 #RegraSete",
    comments: [
      c("c1", "@brisa.vento", "a plebe agradece 🙏", "14 SET · 18:09"),
      c("c2", "@eris.veu", "violeta é crime", "14 SET · 18:11"),
      c("c3", "@aurora.chama", "Crime é esse cabelo, Éris 😘", "14 SET · 18:12"),
      c("c4", "@doce.veu", "Toda sexta, com carinho, flor 💜", "14 SET · 18:30"),
    ],
  },
  {
    id: "pk-eris-rosto", author: "@eris.veu", at: "13 SET · 15:20", likes: 860, media: [pk("0206", "0206", "Éris com outro rosto, diante de um espelho")],
    caption: "Quem sou eu hoje? Adivinhem. 😏✨",
    comments: [c("c1", "@luna.sonhos", "esse rosto me lembra alguém", "13 SET · 15:26"), c("c2", "@aurora.chama", "Éris. Sem. Graça.", "13 SET · 15:31")],
  },
  {
    id: "pk-dante", author: "@dante.orlandini", at: "12 SET · 19:40", place: "Portal Sul", likes: 1120, media: [pk("0208", "0208", "Dante de farda diante de um portal")],
    caption: "Vigiando o Véu.",
    comments: [c("c1", "@aurora.chama", "Meu guarda 🔥", "12 SET · 19:44"), c("c2", "@brisa.vento", "Meu herói 😘", "12 SET · 19:51")],
  },
  {
    id: "pk-brisa-bar", author: "@brisa.vento", at: "04 SET · 21:15", place: "Cogumelo Torto", likes: 940,
    media: [pk("0207a", "0207a", "Brisa dançando numa festa"), pk("0207b", "0207b", "Brisa sorrindo de lado")],
    caption: "Noite das meninas 🍄",
    comments: [c("c1", "@dante.orlandini", "🔥🔥", "04 SET · 21:20"), c("c2", "@aurora.chama", "Eu não fui convidada?? 🙃", "04 SET · 21:33")],
  },
  {
    id: "pk-nina-coroa", author: "@ninapedralva", at: "29 AGO · 17:40", place: "Oficina Pedra-Viva", likes: 786, media: [pk("0201", "0201", "Nina lapidando uma coroa numa bancada de pedras")],
    caption: "Lapidando a coroa da Lua Lilás. Orgulho! 💎",
    comments: [
      c("c1", "@aurora.chama", "AMEI 🔥 você é a melhor", "29 AGO · 17:44"),
      c("c2", "@mata.raizes", "Linda! Cuidado com as mãos 💜", "29 AGO · 17:50"),
      c("c3", "@luna.sonhos", "minha artista", "29 AGO · 17:58"),
      c("c4", "@sibila.runas", "🌙", "29 AGO · 18:10"),
    ],
  },
  {
    id: "pk-sibila-biblioteca", author: "@sibila.runas", at: "14 MAI · 21:00", place: "Biblioteca da Vila", likes: 402, media: [pk("0203", "0203", "Sibila na escada de uma biblioteca com um livro")],
    caption: "Tem lugares que só a gente conhece 🌙",
    comments: [c("c1", "@mata.raizes", "💜", "14 MAI · 21:06"), c("c2", "@brisa.vento", "Que lugar? Que lugar? kkkk", "14 MAI · 21:30")],
  },
  {
    id: "pk-mata-lirio", author: "@mata.raizes", at: "08 NOV (ano passado) · 07:30", place: "Roseiral Lilás", likes: 318, media: [pk("0202", "0202", "Duas mulheres abraçadas num roseiral")],
    caption: "Lírio faria 28 anos hoje. A roseira floresceu cedo. 💜 A única rosa que não fere.",
    comments: [
      c("c1", "@sibila.runas", "💜", "08 NOV · 07:41"),
      c("c2", "@hortensia.alencastro", "Memória que honra.", "08 NOV · 08:10"),
      c("c3", "@ninapedralva", "Linda rosa. Quem foi a Lírio?", "08 NOV · 09:02"),
      c("c4", "@mata.raizes", "Uma amiga querida que partiu.", "08 NOV · 09:30"),
    ],
  },
];

const prof = (handle: string, displayName: string, bio: string, avatar: string | undefined, followers: number, following = 120, postsN = 30): SocialProfile => ({
  handle, displayName, bio, avatarSeed: handle, avatarSrc: avatar ? asset(avatar) : undefined, posts: postsN, followers, following,
});

export const people: SocialProfile[] = [
  prof("@aurora.chama", "Aurora Vasconcellos", "Luz e Fogo 🔥 Presidente do Clube. Rainha de nada, de tudo.", "mensagens/0102.webp", 9800, 88),
  prof("@sibila.runas", "Sibila Moraes", "Runas 🌙 Biblioteca da Vila.", "mensagens/0103.webp", 1900, 140),
  prof("@ninapedralva", "Nina Pedralva", "Pedra e Cristal 💎 Ateliê Pedra-Viva. Lapidária.", "mensagens/0104.webp", 2100, 200),
  prof("@cora.cuida", "Cora Lacerda", "Cura e Ervas 🌿 Casa das Ervas.", "mensagens/0105.webp", 1400, 160),
  prof("@brisa.vento", "Brisa Quintanilha", "Vento 🌬️ noites de bar e boas histórias.", "mensagens/0106.webp", 5200, 410),
  prof("@eris.veu", "Éris Toledo", "Ilusão e Véu ✨ Estilista. Hoje sou outra.", "mensagens/0107.webp", 4700, 300),
  prof("@luna.sonhos", "Luna Ferreira", "Sonhos 💭 caloura.", "mensagens/0108.webp", 980, 220),
  prof("@hortensia.alencastro", "Hortênsia Alencastro", "Matriarca da Vila. Comunicados oficiais.", "mensagens/0109.webp", 7400, 12),
  prof("@dante.orlandini", "Dante Orlandini", "Duende de ferro. Guarda do Véu.", "mensagens/0110.webp", 3300, 90),
  prof("@orfeu.cogumelo", "Orfeu Marinho", "Cogumelo Torto, o bar da Vila 🍄", "mensagens/0111.webp", 2600, 150),
  prof("@corvina.raizes", "Madame Corvina", "Raízes, ervas e conselhos. Bosque Velho.", "mensagens/0113.webp", 640, 20),
  prof("@doce.veu", "Doce Véu", "Confeitaria. Toda sexta, com carinho.", "mensagens/0118.webp", 3900, 70),
  prof("@alvoradainsolita", "Alvorada Insólita", "Podcast de histórias mal contadas.", "matches/0401.webp", 8800, 40),
  prof("@sussurros_da_vila", "Sussurros da Vila", "O que a Vila não conta, o Pixie sussurra.", "mensagens/pixie-icon.webp", 15400, 0),
  prof("@GuardaDoVeu", "Guarda do Véu", "Comunicados oficiais da Guarda do Véu.", "mensagens/0119.webp", 12000, 0),
  prof("@vozdaraiz", "voz da raiz", "Conta anônima.", undefined, 410, 1, 1),
];

export const social: SocialData = {
  profile: {
    handle: "@mata.raizes",
    displayName: "Mata",
    bio: "Jardineira-chefe da Vila 🌿 Rosas que não ferem.",
    avatarSeed: "mata",
    avatarSrc: asset("avatar-mata.webp"),
    posts: 2,
    followers: 412,
    following: 63,
  },
  posts,
  people,
};
