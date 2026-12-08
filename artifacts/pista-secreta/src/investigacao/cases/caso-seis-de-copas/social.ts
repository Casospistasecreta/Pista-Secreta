import type { SocialComment, SocialData, SocialPost, SocialProfile } from "../../types";
import { asset, parseAt, photo } from "./helpers";
import { comentariosRuido, peopleRuido, postsRuido } from "./ruido-social";

/*
 * PIKLIKE (roteiro §6 + adendo v1.1). Curtidas, seguidores e bios que o roteiro não traz são valores menores, fáceis de trocar.
 * Fotos 0312, 0318 e 0321 vieram no PATCH V.1 (ver ANALISE-E-INCOMPLETOS.md, item sobre o retrato da Kelly).
 * AJUSTE: a legenda interna da 0303 diz “turma” (a foto tem seis pessoas, não sete).
 */
const pk = (id: string, file: string, alt: string) => photo(`sp-${id}`, `piklike/${file}.webp`, alt);
const c = (id: string, author: string, text: string, at: string): SocialComment => ({ id, author, text, at });

const posts: SocialPost[] = [
  { id: "pk-0326", author: "@seisdecopas", at: "06 NOV 2026 · 23:58", likes: 640, media: [pk("0326", "0326", "Carta 6♥ de costas, com 3/6 escrito à caneta")],
    caption: "A terceira rodada será servida no dia 12.",
    comments: [c("c1", "@detetive_anonimo88", "Dia 12 é o reencontro da turma!!", "07 NOV 2026 · 00:06"), c("c2", "@nina_crimes", "Avisem a polícia.", "07 NOV 2026 · 00:09")] },
  { id: "pk-0314", author: "@seisdecopas", at: "06 NOV 2026 · 21:30", likes: 512, media: [pk("0314", "0314", "Carta 6♥ parcialmente coberta por uma foto antiga de grupo")], caption: "Vocês lembram?", comments: [] },
  { id: "pk-0313", author: "@seisdecopas", at: "02 NOV 2026 · 14:20", likes: 488, media: [pk("0313", "0313", "Carta 6♥ entre flores sobre uma lápide de granito")], caption: "Finados. Algumas rodadas ficam em aberto.", comments: [] },
  { id: "pk-0322", author: "@danifreitas", at: "02 NOV 2026 · 10:55", place: "Cemitério Parque das Acácias", likes: 96, media: [pk("0322", "0322", "Daniele de casaco preto numa alameda de cemitério")],
    caption: "Finados. Eu devia ter vindo antes.", comments: [c("c1", "@marinaprod", "❤️", "02 NOV 2026 · 11:02")] },
  { id: "pk-0324", author: "@seisdecopasbar", at: "20 OUT 2026", likes: 214, media: [pk("0324", "0324", "Balcão do bar com suporte de cardápio digital com QR")],
    caption: "Reservas abertas: sáb 12/12, Noite Turma 2006 🥂 Funcionamos qui a sáb, 18h às 2h. Última rodada às 1h30.",
    comments: [c("c1", "@danifreitas", "Fechadíssimo, Tavinho!", "20 OUT 2026")] },
  { id: "pk-0321", author: "@ceci.duarte", at: "03 AGO 2026", place: "Dublin", likes: 187, media: [pk("0321", "0321", "Kelly sorrindo")],
    caption: "Hoje ela faria 37. 🕊️", comments: [c("c1", "@danifreitas", "Pensando em você e na sua mãe hoje.", "03 AGO 2026")] },
  { id: "pk-0328", author: "@seisdecopas", at: "15 DEZ 2025 · 00:22", likes: 702, media: [pk("0328", "0328", "Esquina vazia, rua molhada, vista de dentro de um carro parado")],
    caption: "Rodada zero. Dezenove anos.",
    comments: [c("c1", "@detetive_anonimo88", "É a esquina onde a Kelly Duarte morreu. Eles sabem a data.", "15 DEZ 2025 · 00:41"), c("c2", "@hugo.nunes.caso", "Alguém checa quem postou isso de dentro de um carro?", "15 DEZ 2025 · 01:03")] },
  { id: "pk-0312", author: "@seisdecopas", at: "13 OUT 2025 · 01:09", likes: 655, media: [pk("0312", "0312", "Seis copos vazios sobre mesa de madeira; no canto, suporte de cardápio com QR code parcial")],
    caption: "A última rodada.",
    comments: [c("c1", "@detetive_anonimo88", "Seis copos. Seis pessoas.", "13 OUT 2025 · 01:20"), c("c2", "@hugo.nunes.caso", "O suspeito do fórum bate com isso?", "13 OUT 2025 · 01:44")] },
  { id: "pk-0318", author: "@gf.elix", at: "13 OUT 2025 · 00:58", place: "Hospital Santa Marta, Osasco", likes: 21, media: [pk("0318", "0318", "Copo de café ao lado de um despertador digital marcando 00:58, com a frase “Mais um plantão pela frente”")],
    caption: "Madrugada. (destaque salvo “Plantão”)", comments: [] },
  { id: "pk-0317", author: "@gf.elix", at: "09 OUT 2025", likes: 33, media: [pk("0317", "0317", "Xícara de café e um livro")], caption: "O tempo não resolve tudo.",
    comments: [c("c1", "@detetive_anonimo88", "Confessou.", "09 OUT 2025"), c("c2", "@marcosvdc", "Olha o cara que o pessoal acha que é o Seis de Copas", "09 OUT 2025"), c("c3", "@gf.elix", "Parem de me marcar.", "09 OUT 2025"), c("c4", "@nina_crimes", "Se você é a próxima vítima, avisa.", "09 OUT 2025"), c("c5", "@marcosvdc", "E se é o assassino, também.", "09 OUT 2025")] },
  { id: "pk-0320", author: "@larimonteiro", at: "30 SET 2025", place: "Lisboa", likes: 142, media: [pk("0320", "0320", "Janela com rua de pedra")], caption: "Janela nova.", comments: [] },
  { id: "pk-0325", author: "@seisdecopas", at: "14 MAI 2025", likes: 598, media: [pk("0325a", "0325a", "Carta 6♥ ao lado de um balcão de bar, “1/6 · o que organizou”"), pk("0325b", "0325b", "Carta 6♥ ao lado de uma câmera compacta, “2/6 · o que filmou”")],
    caption: "Duas rodadas já foram servidas.",
    comments: [c("c1", "@detetive_anonimo88", "Funções! Organizou, filmou. Quem conta, quem bebe, quem mente?", "14 MAI 2025 · 23:30"), c("c2", "@nina_crimes", "Isso é lista de nomes.", "14 MAI 2025 · 23:41")] },
  { id: "pk-0309", author: "@galpaoaurora", at: "23 ABR 2025", likes: 310, media: [pk("0309", "0309", "Aviso preto com texto branco")], caption: "Montagem suspensa após acidente com um profissional na terça. Nossos sentimentos à família.", comments: [] },
  { id: "pk-0310", author: "@seisdecopasbar", at: "22 ABR 2025 · 20:10", likes: 160, media: [pk("0310", "0310", "Três copos brindando num balcão de bar")], caption: "Hoje a última rodada é por você, Rafa. Amigo da casa. 🕯️",
    comments: [c("c1", "@bia_lima", "Lindo gesto", "22 ABR 2025 · 20:30")] },
  { id: "pk-0308", author: "@priscilasampaio", at: "22 ABR 2025", likes: 275, media: [pk("0308", "0308", "Priscila e Rafa, em preto e branco")], caption: "Meu irmão. Sem palavras.",
    comments: [c("c1", "@danifreitas", "Estou aqui, Pri.", "22 ABR 2025 · 17:45")] },
  { id: "pk-0311", author: "@seisdecopas", at: "22 ABR 2025 · 15:07", likes: 0, media: [pk("0311", "0311", "Perfil @seisdecopas com foto preta; bio “Algumas histórias não terminam quando a festa acaba.” Perfil criado em 22 ABR 2025, 14:58")],
    caption: "(imagem preta, sem legenda · comentários desativados)", comments: [] },
  { id: "pk-0316", author: "@gf.elix", at: "22 ABR 2025 · 13:50", place: "Hospital Santa Marta, Osasco", likes: 18, media: [pk("0316", "0316", "Corredor de hospital; relógio de parede marca 13:50")], caption: "Plantão da tarde.", comments: [] },
  { id: "pk-0303", author: "@danifreitas", at: "18 ABR 2025", likes: 121, media: [pk("0303", "0303", "Foto de 2006 da turma na porta do bar")], caption: "Tem coisa que a gente devia ter resolvido antes.",
    comments: [c("c1", "@rafa.sampaio", "Essa eu tenho em papel kkk. Semana que vem a gente conversa direito.", "18 ABR 2025"), c("c2", "@seisdecopasbar", "Que turma linda 🥂", "18 ABR 2025")] },
  { id: "pk-0307", author: "@festivalvinilsampa", at: "10 ABR 2025", place: "Galpão Aurora", likes: 402, media: [pk("0307", "0307", "Arte do Festival Vinil Sampa com logos de apoio")],
    caption: "Montagem a partir de 20/04. Festival sábado 26. Apoio: Iluminação Prisma · Bebidas: Seis de Copas Bar & Vinil · Som: Nave.", comments: [] },
  { id: "pk-0306", author: "@rafa.sampaio", at: "02 ABR 2025", likes: 64, media: [pk("0306", "0306", "Mesa com fotos impressas, uma câmera compacta e um cartão de memória")], caption: "Algumas coisas deveriam ter ficado no passado.",
    comments: [c("c1", "@perfil_0612", "Você devia ter apagado. Principalmente o final. (perfil sem foto, criado há 2 dias)", "02 ABR 2025")] },
  { id: "pk-0302", author: "@danifreitas", at: "11 DEZ 2024", place: "São Paulo", likes: 88, media: [pk("0302", "0302", "Daniele numa rua à noite")], caption: "São Paulo não esquece ninguém.",
    comments: [c("c1", "@marinaprod", "Meus sentimentos, amiga", "11 DEZ 2024"), c("c2", "@bia_lima", "Tô sem palavras", "11 DEZ 2024")] },
  { id: "pk-0315", author: "@gf.elix", at: "10 DEZ 2024 · 07:12", place: "Hospital Santa Marta, Osasco", likes: 24, media: [pk("0315", "0315", "Gilberto de uniforme azul com um copo de café")], caption: "Plantão. 12 horas pela frente. ☕", comments: [] },
  { id: "pk-0304", author: "@marcelodiogo", at: "05 DEZ 2024", place: "Centro de Convenções", likes: 143, media: [pk("0304", "0304", "Marcelo com crachá num congresso de cardiologia")], caption: "Congresso de cardiologia. Cansado, mas feliz.",
    comments: [c("c1", "@rafa.sampaio", "Precisamos conversar.", "05 DEZ 2024"), c("c2", "@marcelodiogo", "Não aqui.", "05 DEZ 2024"), c("c3", "@seisdecopasbar", "Fala, doutor! Passa aqui essa semana pra gente brindar 🥃", "05 DEZ 2024"), c("c4", "@marcelodiogo", "Essa semana eu passo.", "05 DEZ 2024")] },
  { id: "pk-0305", author: "@rafa.sampaio", at: "20 OUT 2024", likes: 97, media: [pk("0305", "0305", "Cartão de memória xD na palma da mão")], caption: "ACHEI. Cartão de memória de 2006. Vai ter telão 😭",
    comments: [c("c1", "@seisdecopasbar", "Traz aqui! 🎬", "20 OUT 2024"), c("c2", "@marcelodiogo", "Deixa no passado, Rafa.", "20 OUT 2024"), c("c3", "@caio_ms", "Pelo amor, não me mostrem kkk", "20 OUT 2024")] },
  { id: "pk-0327", author: "@seisdecopasbar", at: "16 OUT 2024", likes: 230, media: [pk("0327", "0327", "Carta 6♥ ao lado do verso, com 12.12.2026 · A última rodada")], caption: "Convites enviados! Quem não recebeu, chama a gente 🥂",
    comments: [c("c1", "@bia_lima", "Chegou!!", "16 OUT 2024"), c("c2", "@caio_ms", "Chegou aqui kkk", "16 OUT 2024"), c("c3", "@marcelodiogo", "Recebi. Guardei.", "16 OUT 2024")] },
  { id: "pk-0323", author: "@seisdecopasbar", at: "14 OUT 2023", likes: 305, media: [pk("0323", "0323", "Fachada nova do bar, cardápio por QR code nas mesas")], caption: "Reabrimos! Uma história antiga com copo novo.",
    comments: [c("c1", "@larimonteiro", "Orgulho. Mas por que esse nome, Tavinho?", "14 OUT 2023"), c("c2", "@tavinho.monteiro", "Porque é onde tudo começou 😉", "14 OUT 2023")] },
  { id: "pk-0301", author: "@danifreitas", at: "17 MAI 2024", place: "São Paulo", likes: 77, media: [pk("0301", "0301", "Daniele num balcão de madeira com parede amarelada")], caption: "Tem lugar que parece que ficou parado no tempo.",
    comments: [c("c1", "@marinaprod", "Esse balcão é de cinema", "17 MAI 2024"), c("c2", "@seisdecopasbar", "Quando quiser conhecer o original, a casa é sua 🥂", "17 MAI 2024")] },
  { id: "pk-0319", author: "@larimonteiro", at: "03 MAR 2018", place: "São Paulo", likes: 58, media: [pk("0319", "0319", "Gol prata de quatro portas com adesivo oval de um leão no vidro traseiro; rapaz ao volante")],
    caption: "TBT: carona do Tavinho, 2005. Gol do pai, adesivo de leão e tudo 😂",
    comments: [c("c1", "@danifreitas", "Última rodada!!! 😂😂 que saudade", "03 MAR 2018"), c("c2", "@tavinho.monteiro", "Esse Gol me deu tanta dor de cabeça kkk", "03 MAR 2018")] },
];

const prof = (handle: string, displayName: string, bio: string, avatar: string | undefined, followers: number, following = 120, postsN = 30): SocialProfile => ({
  handle, displayName, bio, avatarSeed: handle, avatarSrc: avatar ? asset(avatar) : undefined, posts: postsN, followers, following,
});

const peopleBase: SocialProfile[] = [
  prof("@seisdecopas", "Seis de Copas", "Algumas histórias não terminam quando a festa acaba.", undefined, 3120, 6, 8),
  prof("@seisdecopasbar", "Seis de Copas Bar & Vinil", "Bar & Vinil · Santa Cecília · qui a sáb, 18h às 2h 🥂", "piklike/0323.webp", 4380, 210, 64),
  prof("@gf.elix", "Gilberto Felix", "Técnico de enfermagem.", "mensagens/0108.webp", 96, 40, 14),
  prof("@larimonteiro", "Larissa Monteiro", "Comunicação | Cultura | Lisboa", "mensagens/0103.webp", 780, 310, 120),
  prof("@ceci.duarte", "Cecília Duarte", "Dublin.", "mensagens/0107.webp", 410, 230, 52),
  prof("@marcelodiogo", "Dr. Marcelo Diogo", "Cardiologia.", "mensagens/0104.webp", 1250, 400, 71),
  prof("@rafa.sampaio", "Rafa Sampaio", "Produção audiovisual.", "mensagens/0105.webp", 900, 380, 133),
  prof("@priscilasampaio", "Priscila Sampaio", "", "mensagens/0106.webp", 340, 220, 41),
  prof("@marinaprod", "Marina Pacheco", "Produtora.", "mensagens/0109.webp", 1560, 700, 210),
  prof("@tavinho.monteiro", "Tavinho Monteiro", "Dono do Seis de Copas Bar & Vinil.", "mensagens/0102.webp", 2100, 520, 88),
  prof("@perfil_0612", "perfil_0612", "", undefined, 0, 1, 1),
  prof("@festivalvinilsampa", "Festival Vinil Sampa", "Festival de vinil · São Paulo.", "piklike/0307.webp", 5200, 80, 22),
  prof("@galpaoaurora", "Galpão Aurora", "Espaço de eventos · São Paulo.", undefined, 2900, 60, 40),
  prof("@detetive_anonimo88", "detetive_anonimo88", "Casos que a polícia não resolve.", undefined, 8100, 90, 300),
  prof("@nina_crimes", "nina_crimes", "True crime todo dia.", undefined, 6400, 250, 410),
  prof("@hugo.nunes.caso", "Hugo Nunes", "Detetive de sofá.", "matches/0404.webp", 1900, 300, 150),
  prof("@marcosvdc", "marcosvdc", "", undefined, 330, 400, 60),
  prof("@bia_lima", "Bia Lima", "", undefined, 450, 380, 90),
  prof("@caio_ms", "Caio", "", undefined, 380, 360, 75),
];

export const people: SocialProfile[] = [...peopleBase, ...peopleRuido];

/** Posts do roteiro + ruído, do mais recente para o mais antigo (ordem estável); comentários banais acrescentados ao fim de cada post. */
const todosPosts: SocialPost[] = [...posts, ...postsRuido]
  .map((p, i) => ({ p: { ...p, comments: [...p.comments, ...(comentariosRuido[p.id] ?? [])] }, i }))
  .sort((a, b) => parseAt(b.p.at as string) - parseAt(a.p.at as string) || a.i - b.i)
  .map((x) => x.p);

export const social: SocialData = {
  profile: { handle: "@danifreitas", displayName: "Dani Freitas", bio: "Produção audiovisual e eventos · São Paulo", avatarSeed: "danifreitas", avatarSrc: asset("avatar-dani.webp"), posts: 212, followers: 1180, following: 480 },
  posts: todosPosts,
  people,
};
