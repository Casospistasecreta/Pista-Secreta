import type { SocialComment, SocialData, SocialPost, SocialProfile } from "../../types";
import type { LocalizedText } from "@/i18n/types";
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

/*
 * ATUALIZAÇÃO (itens 4 e 6): mais fotos de PIKLIKE para dar vida ao mundo (menos ligadas ao caso) e comentários inventados.
 * Quem posta vem do nome do arquivo da imagem. Datas, legendas, curtidas e comentários são invenção de acordo com o mundo.
 * A foto de perfil de cada autor (feed, comentários e perfil) vem de `people` (mesmas imagens do app Mensagens).
 */
const novos: SocialPost[] = [
  { id: "pk-sibila-campo", author: "@sibila.runas", at: "13 SET · 17:50", place: "Campo de Trigo, fora da Vila", likes: 612, media: [pk("sibila-campo", "sibila-campo", "Sibila lendo num campo dourado")],
    caption: "Leitura de fim de tarde. O vento vira as páginas por mim. 📖",
    comments: [c("c1", "@mata.raizes", "Que luz linda 💜", "13 SET · 18:02"), c("c2", "@ninapedralva", "quero esse xale 😍", "13 SET · 18:10"), c("c3", "@hortensia.alencastro", "Bela composição.", "13 SET · 19:00")] },
  { id: "pk-luna-velas", author: "@luna.sonhos", at: "10 SET · 23:30", place: "Quarto da Luna", likes: 455, media: [pk("luna-velas", "luna-velas", "Luna segurando velas lilás")],
    caption: "ritual de sono: 5 velas, 1 chá de camomila, 0 sucesso 🕯️",
    comments: [c("c1", "@ninapedralva", "dorme, Lu!!", "10 SET · 23:34"), c("c2", "@eris.veu", "linda e insone, clássico", "10 SET · 23:40"), c("c3", "@brisa.vento", "me convida pro ritual kkkk", "11 SET · 00:05")] },
  { id: "pk-eris-bola", author: "@eris.veu", at: "08 SET · 20:15", place: "Consultório de Cristal", likes: 1320, media: [pk("eris-bola", "eris-bola", "Éris diante de velas e uma bola de cristal")],
    caption: "Consultório aberto 🔮 hoje só leio o óbvio: vai chover, a Rory vai mandar, a Brisa vai se atrasar.",
    comments: [c("c1", "@brisa.vento", "EU NÃO ME ATRASO (me atraso)", "08 SET · 20:20"), c("c2", "@aurora.chama", "Previsão aprovada. 👑", "08 SET · 20:31"), c("c3", "@luna.sonhos", "prevê meu sono por favor", "08 SET · 20:40")] },
  { id: "pk-cora-cranio", author: "@cora.cuida", at: "06 SET · 12:40", likes: 150, media: [pk("cora-cranio", "cora-cranio", "Cora segurando um crânio de laboratório com um laço")],
    caption: "Mestre Caveirinha aprovou meu cabelo 💀🎀 (Amigas Próximas)",
    comments: [c("c1", "@brisa.vento", "o laço combina mais com ele do que com vc", "06 SET · 12:50"), c("c2", "@mata.raizes", "kkkkk 💜", "06 SET · 13:05"), c("c3", "@eris.veu", "ícone", "06 SET · 13:20")] },
  { id: "pk-brisa-janela", author: "@brisa.vento", at: "03 SET · 19:05", place: "Cogumelo Torto", likes: 1010, media: [pk("brisa-janela", "brisa-janela", "Janela com plantas, luzinhas e fumaça colorida")],
    caption: "Meu cantinho favorito do bar da Vila 🌈🍄 (o Orfeu deixa eu fumar de leve na janela, mas só de leve)",
    comments: [c("c1", "@orfeu.cogumelo", "Só de leve mesmo, Brisa. 😅", "03 SET · 19:10"), c("c2", "@luna.sonhos", "que lindo, quero uma janela dessas", "03 SET · 19:30"), c("c3", "@dante.orlandini", "Vou fiscalizar. 😉", "03 SET · 20:02")] },
  { id: "pk-brisa-cachoeira", author: "@brisa.vento", at: "02 AGO · 15:20", place: "Cachoeira do Rio Serenata", likes: 1480, media: [pk("brisa-cachoeira", "brisa-cachoeira", "Brisa na beira de uma cachoeira")],
    caption: "Folga é folga. 🌊 #Serenata",
    comments: [c("c1", "@lyra.serenata", "o rio ama você, Brisa 🌊", "02 AGO · 15:30"), c("c2", "@aurora.chama", "Folga de quem?", "02 AGO · 16:10"), c("c3", "@brisa.vento", "de mim mesma, Rory 😘", "02 AGO · 16:12")] },
  { id: "pk-luna-esfera", author: "@luna.sonhos", at: "25 AGO · 22:10", likes: 740, media: [pk("luna-esfera", "luna-esfera", "Luna com uma esfera luminosa nas mãos")],
    caption: "esfera de sonho nova ✨ ainda não aprendi a desligar",
    comments: [c("c1", "@ninapedralva", "quero uma!", "25 AGO · 22:15"), c("c2", "@sibila.runas", "Cuidado com o que ela mostra.", "25 AGO · 22:30"), c("c3", "@luna.sonhos", "ela só mostra peixe voador 🐟", "25 AGO · 22:32")] },
  { id: "pk-eris-vela", author: "@eris.veu", at: "20 AGO · 18:30", likes: 905, media: [pk("eris-vela", "eris-vela", "Éris segurando uma vela diante de uma parede rosada")],
    caption: "luz de vela favorece qualquer rosto (e eu tenho vários) 🕯️",
    comments: [c("c1", "@brisa.vento", "vários mesmo kkkk", "20 AGO · 18:35"), c("c2", "@mata.raizes", "Linda 💜", "20 AGO · 19:02")] },
  { id: "pk-brisa-fumaca", author: "@brisa.vento", at: "16 AGO · 21:00", likes: 1120, media: [pk("brisa-fumaca", "brisa-fumaca", "Brisa cercada de fumaça branca")],
    caption: "vento + fumaça = arte (ou fiz bagunça) 💨",
    comments: [c("c1", "@eris.veu", "arte, claro", "16 AGO · 21:05"), c("c2", "@dante.orlandini", "Guarda aprova. 🔥", "16 AGO · 21:30"), c("c3", "@aurora.chama", "Limpa depois. 🙂", "16 AGO · 22:00")] },
  { id: "pk-mata-floresta", author: "@mata.raizes", at: "12 AGO · 07:40", place: "Bosque da Vila", likes: 388, media: [pk("mata-floresta", "mata-floresta", "Mata sentada entre samambaias, vestido verde")],
    caption: "Bom dia, Bosque. 🌿 O orvalho ainda está nas folhas.",
    comments: [c("c1", "@sibila.runas", "💚", "12 AGO · 07:55"), c("c2", "@ninapedralva", "madrinha linda 😍", "12 AGO · 08:10"), c("c3", "@tuco.raizes", "chefa fotogênica!", "12 AGO · 08:30"), c("c4", "@vovo.zelia", "Vestido bonito, mas tá magra, filha.", "12 AGO · 09:00")] },
  { id: "pk-eris-azul", author: "@eris.veu", at: "30 JUL · 22:00", likes: 870, media: [pk("eris-azul", "eris-azul", "Éris com luz azul e asas brilhantes")],
    caption: "noite azul. ou eu que estou azul. 💙",
    comments: [c("c1", "@luna.sonhos", "ela é azul sim", "30 JUL · 22:10"), c("c2", "@brisa.vento", "dramática 💅", "30 JUL · 22:18")] },
  { id: "pk-brisa-nevoa", author: "@brisa.vento", at: "21 JUL · 06:50", place: "Cogumelo Torto", likes: 640, media: [pk("brisa-nevoa", "brisa-nevoa", "Apanhadores de sonhos numa janela com névoa")],
    caption: "névoa na janela do bar, ressaca na alma 🌫️",
    comments: [c("c1", "@orfeu.cogumelo", "Você dormiu no balcão de novo?", "21 JUL · 07:10"), c("c2", "@brisa.vento", "mentira, foi no sofá", "21 JUL · 07:12")] },
];
posts.push(...novos);
/** Ordena do mais recente para o mais antigo (mantém a ordem relativa dos posts originais). */
const MESES: Record<string, number> = { JAN: 1, FEV: 2, MAR: 3, ABR: 4, MAI: 5, JUN: 6, JUL: 7, AGO: 8, SET: 9, OUT: 10, NOV: 11, DEZ: 12 };
const chave = (value: LocalizedText) => { const at = typeof value === "string" ? value : value["pt-BR"]; const d = at.match(/(\d{2}) ([A-Z]{3})/); const h = at.match(/(\d{2}):(\d{2})/); const ano = 2026 - (/ano passado/.test(at) ? 1 : 0); return ((ano * 13 + (d ? MESES[d[2]] ?? 0 : 0)) * 32 + (d ? Number(d[1]) : 0)) * 1440 + (h ? Number(h[1]) * 60 + Number(h[2]) : 0); };
posts.sort((a, b) => chave(b.at) - chave(a.at));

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
  prof("@lyra.serenata", "Lyra", "Ninfa do Rio Serenata. Troco histórias por hidromel.", "matches/0408.webp", 2300, 180),
  prof("@tuco.raizes", "Tuco", "Ajudante do roseiral 🌱 aprendiz de jardineiro.", undefined, 210, 95),
  prof("@vovo.zelia", "Vovó Zélia", "Avó da Mata. Chás, bênçãos e broncas.", undefined, 330, 12),
  prof("@theo.cartografo", "Théo", "Elfo cartógrafo. Mapeio o que não está nos mapas.", "matches/0405.webp", 1500, 60),
  prof("@dario.lualilas", "Dario", "DJ da Lua Lilás.", "matches/0411.webp", 4100, 300),
  prof("@fadinha.rosa", "Fadinha Rosa", "Moradora curiosa da Vila 🌸", undefined, 140, 400),
  prof("@duende.fofoca", "Duende da Fofoca", "Eu só repasso.", undefined, 880, 900),
  prof("@vozdaraiz", "voz da raiz", "Conta anônima.", undefined, 410, 1, 1),
];

export const social: SocialData = {
  profile: {
    handle: "@mata.raizes",
    displayName: "Mata",
    bio: "Jardineira-chefe da Vila 🌿 Rosas que não ferem.",
    avatarSeed: "mata",
    avatarSrc: asset("avatar-mata.webp"),
    posts: 3,
    followers: 412,
    following: 63,
  },
  posts,
  people,
};
