import type { PixieData, PixiePost, SocialComment } from "../../types";
import { asset } from "./helpers";
import { people } from "./social";

/*
 * O PIXIE (roteiro 6.3), agora um aplicativo próprio (apps/PixieApp). Do mais recente para o mais antigo.
 * O post apagado de Aurora ("Era pra ser EU") foi removido a pedido do autor, junto com o comentário apagado
 * equivalente no PIKLIKE. O alvo (Q3) agora só se deduz das mensagens, da Agenda, das Notas e da portaria.
 * Comunicado da Guarda: 07h30 → 07h18 (Brisa pergunta "alguém viu o pixie??" às 07h20).
 */
const c = (id: string, author: string, text: string, at: string): SocialComment => ({ id, author, text, at });

const posts: PixiePost[] = [
{
    id: "px-laudo", author: "@GuardaDoVeu", at: "23 SET · 18:00", likes: 3420, official: true,
    text: "LAUDO PRELIMINAR (Mestre Anselmo): causa da morte, paralisia por LÚGUBRE por INGESTÃO. No estômago, resíduo açucarado com essência de VIOLETA. Sem ferimentos. Óbito estimado: 06h20 a 06h30.",
    comments: [
      c("c1", "@cora.cuida", "Lúgubre? Do meu armário? Meu Deus.", "23 SET · 18:04"),
      c("c2", "@orfeu.cogumelo", "Violeta? Quem come violeta?", "23 SET · 18:09"),
      c("c3", "@luna.sonhos", "só a rory come violeta", "23 SET · 18:11"),
      c("c4", "@brisa.vento", "eu roubei 2 de pêssego da caixinha. tô viva. VIVA.", "23 SET · 18:43"),
      c("c5", "@eris.veu", "eu também (morango). socorro.", "23 SET · 18:44"),
      c("c6", "@sibila.runas", "A rosa não tem culpa.", "23 SET · 18:50"),
      c("c7", "@aurora.chama", "Parem. Já chega.", "23 SET · 18:52"),
    ],
  },
{
    id: "px-cora", author: "@cora.cuida", at: "23 SET · 09:00", likes: 612,
    text: "Estive em plantão a noite toda; a Guarda já confirmou com a Santa Casa. O armário de Lúgubre foi violado semanas atrás. Colaboro com tudo.",
    comments: [],
  },
{
    id: "px-nina-0214", author: "@ninapedralva", at: "23 SET · 02:14", likes: 904,
    text: "Não consigo dormir. Ela era minha madrinha. 🕯️",
    comments: [c("c1", "@luna.sonhos", "vem pra cá", "23 SET · 02:16"), c("c2", "@ninapedralva", "já vou", "23 SET · 02:18")],
  },
{
    id: "px-voz", author: "@vozdaraiz", at: "22 SET · 21:40", likes: 377,
    text: "A rosa de Lírio nunca perdoou. Quem cala, o jardim chama.",
    comments: [c("c1", "@luna.sonhos", "quem é você?", "22 SET · 21:44"), c("c2", "@vozdaraiz", "A rosa sabe.", "22 SET · 21:46")],
  },
{
    id: "px-eris", author: "@eris.veu", at: "22 SET · 12:00", likes: 288,
    text: "Eu mexi na caixinha da Rory ontem. Só olhei! 🥺",
    comments: [c("c1", "@aurora.chama", "Quieta.", "22 SET · 12:03")],
  },
{
    id: "px-mortal", author: "@sussurros_da_vila", at: "22 SET · 11:50", likes: 1760,
    text: "Dizem que um MORTAL foi visto saindo do Portal Sul de carro às 6h44. Quem é o humano? #LeiDoVéu",
    comments: [c("c1", "@dante.orlandini", "A Guarda está apurando.", "22 SET · 11:58")],
  },
{
    id: "px-sussurros-mata", author: "@sussurros_da_vila", at: "22 SET · 08:05", likes: 4120,
    text: "🕯️ Mata. Não acredito. Foi a rosa? Foi a Lírio?? Silêncio e luto.",
    comments: [c("c1", "@aurora.chama", "Apague isso, Brisa.", "22 SET · 08:09"), c("c2", "@sussurros_da_vila", "Não vou apagar.", "22 SET · 08:11")],
  },
{
    id: "px-guarda-comunicado", author: "@GuardaDoVeu", at: "22 SET · 07:18", likes: 2890, official: true, commentsDisabled: true,
    text: "COMUNICADO: Foi encontrado o corpo de moradora na faixa de guarda do Portal Sul. Investigação aberta. Evitem especulações.", comments: [],
  },
{
    id: "px-nina-pedra", author: "@ninapedralva", at: "18 SET · 02:30", likes: 120,
    text: "Quando a pedra racha, mostra o veio. #oficina",
    comments: [c("c1", "@luna.sonhos", "volta pra cama", "18 SET · 02:33"), c("c2", "@ninapedralva", "já vou", "18 SET · 02:35")],
  },
{
    id: "px-luna", author: "@luna.sonhos", at: "16 SET · 23:50", likes: 201,
    text: "sonhei com uma caixa que respirava. acordei com gosto de violeta. alguém mais?",
    comments: [c("c1", "@eris.veu", "luna volta a dormir kkk", "16 SET · 23:55"), c("c2", "@ninapedralva", "sonhos são só sonhos, Lu.", "17 SET · 00:02")],
  },
{
    id: "px-hortensia-comunicado", author: "@hortensia.alencastro", at: "15 SET · 08:30", likes: 1305, official: true,
    text: "COMUNICADO: A Noite da Lua Lilás acontecerá conforme a tradição. Boatos sem fundamento serão tratados com o rigor do Conselho.", comments: [],
  },
{
    id: "px-sibila", author: "@sibila.runas", at: "02 SET · 09:10", likes: 233,
    text: "Silêncio também é escolha. Mas tem escolhas que pesam.",
    comments: [c("c1", "@mata.raizes", "💜", "02 SET · 09:14"), c("c2", "@eris.veu", "dramática", "02 SET · 09:20")],
  },
{
    id: "px-aurora-chama", author: "@aurora.chama", at: "01 SET · 21:30", likes: 1544,
    text: "Quem acha que pode destruir uma Corte com mentiras não conhece a Chama. 🔥",
    comments: [c("c1", "@brisa.vento", "calma kkk", "01 SET · 21:33"), c("c2", "@dante.orlandini", "Estou com você.", "01 SET · 21:40")],
  },
{
    id: "px-vazamento", author: "@sussurros_da_vila", at: "01 SET · 20:00", likes: 6310, media: { id: "sp-0301", kind: "photo", seed: "sp-0301", src: asset("piklike/pixie-0301.webp"), caption: "Onde está a Lírio?" },
        text: "🕯️ ONDE ESTÁ A LÍRIO? Nove anos atrás, na Noite do Eclipse, uma jovem fada de Voz sumiu da Vila. O registro diz: ‘partiu por vontade própria’. Fontes dizem outra coisa: foi detida por um feitiço coletivo. A ordem partiu da hoje presidente do Clube. Há uma rosa sem espinhos no roseiral que nunca explicaram.",
    comments: [
      c("c1", "@aurora.chama", "Mentira. Sem prova.", "01 SET · 20:04"),
      c("c2", "@luna.sonhos", "quem é lírio?", "01 SET · 20:06"),
      c("c3", "@ninapedralva", "Então foi isso.", "01 SET · 20:09"),
      c("c4", "@orfeu.cogumelo", "A Vila toda vai falar disso.", "01 SET · 20:15"),
      c("c5", "@hortensia.alencastro", "Boatos serão tratados com rigor.", "01 SET · 20:22"),
      c("c6", "@corvina.raizes", "Quem cala, a terra fala.", "01 SET · 20:40"),
    ],
  },
];


/*
 * ATUALIZAÇÃO (item 7): mais comentários nos posts do Pixie, inventados de acordo com o mundo (moradores, curiosos, o bar, a Guarda).
 * Só acrescentam: os comentários originais ficam primeiro e nada aqui revela culpada, alvo ou método.
 */
const mais: Record<string, SocialComment[]> = {
  "px-laudo": [
    c("x1", "@duende.fofoca", "Anselmo nunca erra. Meu Deus.", "23 SET · 18:06"),
    c("x2", "@vovo.zelia", "Minha menina... que a Raiz a receba.", "23 SET · 18:14"),
    c("x3", "@tuco.raizes", "a chefa não merecia isso 😭", "23 SET · 18:20"),
    c("x4", "@fadinha.rosa", "alguém sabe quem entregou a caixinha?", "23 SET · 18:31"),
    c("x5", "@orfeu.cogumelo", "Hoje o Cogumelo Torto abre mais cedo, pra quem quiser só sentar e ficar junto.", "23 SET · 18:40"),
  ],
  "px-cora": [
    c("x1", "@brisa.vento", "a guarda confirmou mesmo?", "23 SET · 09:10"),
    c("x2", "@lyra.serenata", "força, Cora 💙", "23 SET · 09:22"),
    c("x3", "@duende.fofoca", "armário violado, hein... tsc tsc", "23 SET · 09:40"),
  ],
  "px-nina-0214": [
    c("x1", "@sibila.runas", "Também estou acordada. Se quiser companhia.", "23 SET · 02:20"),
    c("x2", "@vovo.zelia", "Reza, filha. Reza e dorme.", "23 SET · 06:10"),
    c("x3", "@fadinha.rosa", "🕯️🕯️", "23 SET · 07:02"),
  ],
  "px-voz": [
    c("x1", "@duende.fofoca", "quem é voz da raiz??", "22 SET · 21:48"),
    c("x2", "@fadinha.rosa", "arrepio total", "22 SET · 21:55"),
    c("x3", "@corvina.raizes", "Quem sabe fala. Quem não sabe repete.", "22 SET · 22:10"),
  ],
  "px-eris": [
    c("x1", "@brisa.vento", "eu também mexi, relaxa 😭", "22 SET · 12:08"),
    c("x2", "@duende.fofoca", "AH, então a caixinha ERA assunto.", "22 SET · 12:15"),
    c("x3", "@eris.veu", "não é o que parece!!", "22 SET · 12:20"),
  ],
  "px-mortal": [
    c("x1", "@theo.cartografo", "Humano de carro no Portal Sul? Isso não é comum.", "22 SET · 12:02"),
    c("x2", "@fadinha.rosa", "#LeiDoVéu 😰", "22 SET · 12:10"),
    c("x3", "@duende.fofoca", "foi o primo da Cora? kkkk brincadeira", "22 SET · 12:18"),
    c("x4", "@lyra.serenata", "que horror, a Vila inteira falando disso", "22 SET · 12:30"),
  ],
  "px-sussurros-mata": [
    c("x1", "@dario.lualilas", "A festa está cancelada, claro. Estou arrasado.", "22 SET · 08:20"),
    c("x2", "@orfeu.cogumelo", "A Mata sempre trazia flor pro balcão. Vai fazer falta.", "22 SET · 08:35"),
    c("x3", "@tuco.raizes", "eu só queria acordar e ouvir que era mentira", "22 SET · 08:50"),
    c("x4", "@duende.fofoca", "calma, ainda não sabemos de nada", "22 SET · 09:00"),
    c("x5", "@fadinha.rosa", "Descanse em paz, jardineira 🌸", "22 SET · 09:15"),
  ],
  "px-nina-pedra": [
    c("x1", "@aurora.chama", "Você devia estar na cama.", "18 SET · 02:40"),
    c("x2", "@fadinha.rosa", "essa frase é linda", "18 SET · 07:30"),
  ],
  "px-luna": [
    c("x1", "@mata.raizes", "Gosto de violeta no sonho, mas só no sonho 😅", "17 SET · 07:15"),
    c("x2", "@duende.fofoca", "luna, teus sonhos são fofoca premium", "17 SET · 08:00"),
  ],
  "px-hortensia-comunicado": [
    c("x1", "@orfeu.cogumelo", "Entendido, Matriarca.", "15 SET · 08:40"),
    c("x2", "@duende.fofoca", "boatos? que boatos? 👀", "15 SET · 09:00"),
    c("x3", "@theo.cartografo", "Cartógrafos documentam, não opinam.", "15 SET · 09:12"),
  ],
  "px-sibila": [
    c("x1", "@ninapedralva", "Frase bonita, Sibila.", "02 SET · 09:30"),
    c("x2", "@hortensia.alencastro", "Reflexão oportuna.", "02 SET · 10:00"),
    c("x3", "@fadinha.rosa", "alguém entendeu a indireta?", "02 SET · 10:20"),
  ],
  "px-aurora-chama": [
    c("x1", "@sibila.runas", "A Vila inteira está comentando, Aurora.", "01 SET · 21:50"),
    c("x2", "@luna.sonhos", "que corte? que mentiras?", "01 SET · 22:00"),
    c("x3", "@duende.fofoca", "tá nervosa a rainha kkkk", "01 SET · 22:20"),
  ],
  "px-vazamento": [
    c("x1", "@dario.lualilas", "Nunca ouvi falar disso. Quem era a Lírio?", "01 SET · 20:30"),
    c("x2", "@lyra.serenata", "O Rio Serenata ouve tudo e esse nome ele guardou.", "01 SET · 20:45"),
    c("x3", "@fadinha.rosa", "arrepiada 😨", "01 SET · 21:00"),
    c("x4", "@duende.fofoca", "ahhh, a Vila tá fervendo hoje 🔥", "01 SET · 21:10"),
    c("x5", "@theo.cartografo", "Há uma rosa sem nome em muitos mapas antigos do roseiral.", "01 SET · 21:40"),
  ],
};
for (const post of posts) post.comments = [...post.comments, ...(mais[post.id] ?? [])];

export const pixie: PixieData = { people, posts };
