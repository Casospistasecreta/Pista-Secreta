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

export const pixie: PixieData = { people, posts };
