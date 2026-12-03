import type { Conversation, Message } from "../../types";
import type { LocalizedText } from "@/i18n/types";
import { CLUBE, NAO_LIDA, asset, grupo, mata, sistema, them } from "./helpers";
import { extras, novasConversas } from "./messages-extra";

/*
 * MENSAGENS (roteiro 6.1) + Guarda-Volumes (0119, contato automático).
 *
 * Decisões de adaptação ao motor (nenhuma altera o enredo):
 *  - Grupo: o contrato não tem "autor" por mensagem, então o nome de quem fala abre o texto ("Brisa: ...").
 *  - [Entregue] (recebida depois da morte) = contador de não lidas. [Entregue, não lida] (enviada por Mata)
 *    = sufixo no horário, via NAO_LIDA. Na mensagem das 22h42 a Nina o sufixo traz também o "visto por último".
 *  - Comunicado da Guarda no Pixie: 07h30 → 07h18 (ver social.ts). Brisa escreve "alguém viu o pixie??" às 07h20.
 *  - O aparelho só recebeu o que veio depois de 07h02 porque a Guarda o religou na rede da Vila (ver `briefing`).
 */

const SETEMBRO = (d: string, hm: string) => `${d} SET · ${hm}`;
const s = SETEMBRO;

const clube: Conversation = {
  id: "c-clube",
  person: { id: "p-clube", name: "LUA LILÁS 💜 lilás ou nem vai", avatarSeed: "clube", avatarSrc: asset("mensagens/0101.webp"), subtitle: `${CLUBE} · 8 membros` },
  preview: "Aurora: NINGUÉM SAI DE CASA. Eu estou indo para a Guarda.",
  time: "22 SET",
  unread: 5,
  messages: [
    grupo("g01", s("01", "20:12"), "Brisa", "GENTE. VOCÊS VIRAM O PIXIE???"),
    grupo("g02", s("01", "20:13"), "Éris", "vi. sussurros postou sobre a Lírio 💀"),
    grupo("g03", s("01", "20:14"), "Aurora", "Apaguem. Ninguém comenta."),
    grupo("g04", s("01", "20:15"), "Cora", "Quem passou isso?"),
    grupo("g05", s("01", "20:17"), "Sibila", "…"),
    grupo("g06", s("01", "20:18"), "Luna", "quem é a lírio?"),
    grupo("g07", s("01", "20:21"), "Nina", "Também fiquei curiosa. Quem era ela, Rory?"),
    grupo("g08", s("01", "20:22"), "Aurora", "Uma amiga que foi embora, Nina. Fim. (calouras não perguntam, amor 🙂)"),
    sistema("g09", s("01", "20:25"), `Aurora renomeou o grupo para “${CLUBE} 🦋 (SEM FOFOCA)”`),
    sistema("g10", s("02", "08:02"), "Aurora renomeou o grupo para “quem vazou, assume 🙂”"),
    sistema("g11", s("14", "22:38"), "Aurora renomeou o grupo para “LUA LILÁS 💜 lilás ou nem vai”"),
    grupo("g12", s("14", "22:40"), "Aurora", "Vestido lilás. Quem não tem, me fala. (Mata, lilás de verdade, não ‘verde-planta’ 🙃)"),
    grupo("g13", s("19", "20:58"), "Aurora", "Escala da semana: quem esqueceu de mandar foi calouro. 🙂"),
    grupo("g14", s("19", "21:02"), "Brisa", "a rory só aceita caixinha com violeta, o resto ela doa pra plebe kkkk"),
    grupo("g15", s("19", "21:03"), "Éris", "violeta é sabão em forma de jujuba 🤢"),
    grupo("g16", s("19", "21:04"), "Aurora", "Violeta é da Rainha. Regra 7. Decorem."),
    grupo("g17", s("19", "21:05"), "Luna", "eu como a de pêssego, perdão majestade"),
    grupo("g18", s("19", "21:06"), "Nina", "violeta? eca kkk anotado"),
    grupo("g19", s("21", "20:31"), "Brisa", "passei na torre da rory e dei uma olhada na caixinha dela kkkk roubei 2 de pêssego (shhh)"),
    grupo("g20", s("21", "21:06"), "Éris", "eu peguei 1 de morango. tava linda demais"),
    grupo("g21", s("21", "21:40"), "Aurora", "Quem mexeu na MINHA caixinha? Eu vou saber. 🙂"),
    grupo("g22", s("21", "21:41"), "Brisa", "n fui eu"),
    grupo("g23", s("21", "21:41"), "Aurora", "Brisa."),
    grupo("g24", s("21", "22:50"), "Aurora", "Amanhã às 20h todas no palco. Mata, tá tudo pronto com a rosa? 🔥"),
    grupo("g25", s("21", "22:52"), "Mata", "Tá. Vou cuidar dela."),
    grupo("g26", s("21", "22:53"), "Aurora", "Amo vcs. Boa noite, sete."),
    grupo("g27", s("21", "22:54"), "Luna", "somos oito, rory"),
    grupo("g28", s("21", "22:55"), "Aurora", "Tradição, Lu. Boa noite."),
    grupo("g29", s("22", "07:20"), "Brisa", "gente… alguém viu o pixie??"),
    grupo("g30", s("22", "07:22"), "Éris", "A GUARDA. MATA."),
    grupo("g31", s("22", "07:25"), "Luna", "não"),
    grupo("g32", s("22", "07:31"), "Nina", "Meu Deus. Não."),
    grupo("g33", s("22", "07:40"), "Aurora", "NINGUÉM SAI DE CASA. Eu estou indo para a Guarda."),
  ],
};

const rory: Conversation = {
  id: "c-rory",
  person: { id: "p-rory", name: "Rory — Aurora Vasconcellos", avatarSeed: "aurora", avatarSrc: asset("mensagens/0102.webp") },
  preview: "me responde pelo amor de Deus",
  time: "22 SET",
  unread: 3,
  messages: [
    them("r01", s("02", "08:10"), "Foi você?"),
    mata("r02", s("02", "08:42"), "Foi eu o quê?"),
    them("r03", s("02", "08:44"), "O vazamento. Só o Clube sabe aquilo."),
    mata("r04", s("02", "08:50"), "Eu jamais, Rory."),
    them("r05", s("02", "08:51"), "Se descobrir que foi, você cai. Todo mundo cai. 🙂"),
    them("r06", s("14", "16:50"), "Amiga, passa na Doce Véu e paga a caixinha? Esqueci a carteira (de novo 🙈). Te devolvo."),
    mata("r07", s("14", "16:52"), "Passo."),
    them("r08", s("14", "16:53"), "Você é um anjo. De jardineira."),
    them("r09", s("14", "23:02"), "Descobri que a fonte é do Clube. Quem for vai se arrepender."),
    mata("r10", s("21", "22:12"), "Rory, posso te pedir uma coisa? Deixa eu cortar a rosa amanhã. É a da Lírio. Quero me despedir dela antes da cerimônia."),
    them("r11", s("21", "22:31"), "Amiga, claro!! Eu ia dormir mesmo kkk (e o Dante vai ficar aqui, entendeu?)"),
    them("r12", s("21", "22:32"), "Mas só você. Não conta que larguei a tradição, a Hortênsia me mata 😂"),
    them("r13", s("21", "22:33"), "E leva a caixinha da portaria! Dente sensível, o dentista me proibiu açúcar até a coroação 😭 Só a violeta presta, o resto a Brisa já traçou."),
    mata("r14", s("21", "22:34"), "Fica entre a gente. Obrigada, Rory 💜"),
    them("r15", s("21", "22:36"), "Come tudo. Não deixa estragar. Ordem da Rainha 👑"),
    mata("r16", s("21", "22:37"), "Rainha benevolente 💜"),
    mata("r17", s("22", "05:58"), "rory nao come a violeta"),
    them("r18", s("22", "07:26"), "Mata?"),
    them("r19", s("22", "07:28"), "Mata, onde você está?"),
    them("r20", s("22", "08:52"), "me responde pelo amor de Deus"),
  ].map((m) => (m.id === "r17" ? { ...m, at: m.at + NAO_LIDA } : m)),
};

const sibila: Conversation = {
  id: "c-sibila",
  person: { id: "p-sibila", name: "Sibila 🌙", avatarSeed: "sibila", avatarSrc: asset("mensagens/0103.webp") },
  preview: "Por favor.",
  time: "22 SET",
  unread: 3,
  messages: [
    them("s01", "14 MAI · 20:02", "Três anos. Obrigada por me deixar ler seu primeiro verso. 🌙"),
    mata("s02", "14 MAI · 20:15", "Três anos e eu ainda tremo quando você entra na sala."),
    them("s03", s("28", "22:10").replace("SET", "AGO"), "Você tem certeza? Sobre contar."),
    mata("s04", "28 AGO · 22:30", "Tenho certeza. A Lírio merece."),
    them("s05", "28 AGO · 22:40", "E nós? Eu perco a cadeira no Conselho."),
    mata("s06", "28 AGO · 22:55", "Eu sei. Mas eu perco o sono todo dia. Por favor, venha comigo."),
    them("s07", s("01", "21:30"), "Alguém contou antes de você. Quem?"),
    mata("s08", s("01", "21:33"), "Fui eu quem passou. A Brisa postou."),
    them("s09", s("01", "21:34"), "Você prometeu que ia me avisar."),
    mata("s10", s("01", "21:36"), "Eu sei. Desculpa."),
    them("s11", s("15", "23:20"), "Eu não aguento mais esconder. Quando acabar a coroação, a gente fala. Combinado?"),
    mata("s12", s("15", "23:24"), "Combinado."),
    them("s13", s("21", "23:58"), "Boa noite, meu amor. Amanhã depois da festa a gente nunca mais se esconde. 🌙"),
    mata("s14", s("22", "00:03"), "Eu te amo. Tenho uma surpresa. Sem spoiler."),
    { ...mata("s15", s("22", "06:04"), "te amo. perdao pelo pacto"), at: s("22", "06:04") + NAO_LIDA },
    them("s16", s("22", "07:14"), "Mata, vi as ligações. Onde você está?"),
    them("s17", s("22", "07:33"), "Não."),
    them("s18", s("22", "07:40"), "Por favor."),
  ],
};

const nina: Conversation = {
  id: "c-nina",
  person: { id: "p-nina", name: "Nina 🪨 — minha afilhada", avatarSeed: "nina", avatarSrc: asset("mensagens/0104.webp") },
  preview: "Eu estou indo pra aí.",
  time: "22 SET",
  unread: 3,
  messages: [
    { ...them("n01", "29 AGO · 17:45", "Madrinha, olha a coroa! Fica pronta em duas semanas 😍"), media: { id: "mm-coroa-0829", kind: "photo", seed: "mm-coroa", src: asset("fotos/img-20260829-1745.webp") } },
    mata("n02", "29 AGO · 17:52", "Está linda, filha. Cuidado com as mãos 💜"),
    them("n03", s("02", "01:11"), "Você sabia."),
    mata("n04", s("02", "01:15"), "Nina, eu ia te contar."),
    them("n05", s("02", "01:16"), "Quantos anos?"),
    mata("n06", s("02", "01:18"), "Desde o dia em que você chegou."),
    them("n07", s("02", "01:20"), "Cinco anos."),
    them("n08", s("02", "01:21"), "Você me deixou te chamar de madrinha por cinco anos."),
    mata("n09", s("02", "01:25"), "Eu te amo, Nina. Foi por amor e por covardia. Na Lua Lilás eu conto tudo, em público, sem esconder nada."),
    them("n10", s("02", "01:40"), "Tá."),
    them("n11", s("02", "01:41"), "Eu preciso de tempo."),
    mata("n12", s("02", "01:42"), "Quanto precisar. Eu estou aqui."),
    them("n13", s("02", "01:44"), "Eu sei."),
    them("n14", s("04", "09:00"), "Desculpa ontem. Fui seca."),
    mata("n15", s("04", "09:12"), "Você tem todo o direito."),
    them("n16", s("04", "09:14"), "Posso ajudar na roseira no fim de semana? Preciso fazer algo com as mãos."),
    mata("n17", s("04", "09:20"), "Claro. 💜"),
    them("n18", s("20", "18:12"), "Entregue! Foi o trabalho mais difícil e mais bonito da minha vida. A ametista é do mesmo veio da coroa."),
    mata("n19", s("20", "18:20"), "Nina… ficou perfeito. Obrigada por guardar segredo."),
    them("n20", s("20", "18:21"), "Eu sei guardar segredo."),
    them("n21", s("21", "20:40"), "Madrinha, a Rory já pegou a caixinha? Ela me mata se atrasar kkk 🙂"),
    {
      ...mata("n22", s("21", "22:42"), "Não foi ela, fui eu: a Rory me passou a caixinha (dente sensível kkk) e trocamos a rosa também. Eu corto de manhã. Tudo bem? 💜"),
      at: s("21", "22:42") + NAO_LIDA + " · Nina visto por último às 21:40",
    },
    them("n23", s("22", "07:41"), "Madrinha?"),
    them("n24", s("22", "07:44"), "Quem pegou a caixinha da Rory? Me responde."),
    them("n25", s("22", "08:10"), "Eu estou indo pra aí."),
  ],
};

const cora: Conversation = {
  id: "c-cora",
  person: { id: "p-cora", name: "Cora Lacerda", avatarSeed: "cora", avatarSrc: asset("mensagens/0105.webp") },
  preview: "Mata.",
  time: "22 SET",
  unread: 2,
  messages: [
    them("co01", s("10", "07:40"), "Mata, sumiu um frasco de Lúgubre (10 ml) do armário. Você mexeu?"),
    mata("co02", s("10", "07:55"), "Eu? Nunca encostei nisso."),
    them("co03", s("10", "08:02"), "Só eu, você e a Nina temos chave. Vou registrar na Guarda se não aparecer."),
    mata("co04", s("10", "08:10"), "Será que não foi só um engano de inventário?"),
    them("co05", s("10", "08:12"), "Pode ser. Mas me manda uma foto do armário como você viu na última vez, tá?"),
    { ...mata("co06", s("15", "10:15"), "Passei aí agora cedo e tirei foto. Estava assim."), media: { id: "mm-armario-0915", kind: "photo", seed: "mm-armario", src: asset("fotos/img-20260915-1015.webp") } },
    them("co07", s("15", "10:22"), "Tem um pó cinza-lilás na prateleira. São as peças de ametista que a Nina lapida, soltam pó. Vou limpar."),
    them("co08", s("15", "10:30"), "Plantão toda sexta e sábado, 19h às 07h. Se precisar, é a Santa Casa, ramal 214. Segredo, hein."),
    them("co09", s("21", "18:40"), "Entrando de plantão às 19h. Se precisar de algo, me chama."),
    { ...mata("co10", s("22", "05:47"), "cora orvalho de alvorada. violeta. rapido"), at: s("22", "05:47") + NAO_LIDA },
    them("co11", s("22", "07:02"), "Mata, saí do plantão agora. Vi suas ligações. O que houve?"),
    them("co12", s("22", "07:40"), "Mata."),
  ],
};

const brisa: Conversation = {
  id: "c-brisa",
  person: { id: "p-brisa", name: "Brisa Quintanilha", avatarSeed: "brisa", avatarSrc: asset("mensagens/0106.webp") },
  preview: "EU ROUBEI DUAS DE PÊSSEGO. eu tô viva. não era a violeta?? mata me responde",
  time: "23 SET",
  unread: 3,
  messages: [
    them("b01", "28 AGO · 23:12", "Tem certeza? Quando eu postar não tem volta."),
    mata("b02", "28 AGO · 23:14", "Tenho."),
    them("b03", "28 AGO · 23:16", "Mando a verdade crua ou suavizo?"),
    mata("b04", "28 AGO · 23:18", "Crua. Mas sem nome de ninguém, só ‘a Chama’."),
    them("b05", "28 AGO · 23:19", "A Rory vai surtar kkkk"),
    mata("b06", "28 AGO · 23:20", "Vai."),
    them("b07", "28 AGO · 23:22", "Quem mais sabe que a fonte é você?"),
    mata("b08", "28 AGO · 23:23", "Só você."),
    them("b09", "28 AGO · 23:24", "Cofre. 🤐 (o @sussurros nunca entrega fonte)"),
    them("b10", s("01", "20:10"), "Postei. Tá bombando. Desculpa pelo drama kkk. Me sinto uma traidora."),
    them("b11", s("11", "14:20"), "Miga o Dante me mandou mensagem de novo. Quer ‘conversar’. Eu falei não… mais ou menos."),
    mata("b12", s("11", "14:25"), "Brisa. Ele é namorado da Rory."),
    them("b13", s("11", "14:26"), "EU SEI!! Mas ele é tão… enfim. Não conta pra ninguém!!!"),
    them("b14", s("17", "18:05"), "A Rory perguntou se eu sei quem é a fonte. Neguei até a morte."),
    them("b15", s("22", "07:22"), "Mata, me diz que não é verdade."),
    them("b16", s("22", "07:40"), "Eu não fiz nada. Juro por todas as raízes."),
    them("b17", s("23", "18:45"), "EU ROUBEI DUAS DE PÊSSEGO. eu tô viva. não era a violeta?? mata me responde"),
  ],
};

const eris: Conversation = {
  id: "c-eris",
  person: { id: "p-eris", name: "Éris Toledo", avatarSeed: "eris", avatarSrc: asset("mensagens/0107.webp") },
  preview: "comi uma de morango da caixinha da rory. UMA. tô bem, né?",
  time: "23 SET",
  unread: 2,
  messages: [
    them("e01", s("12", "21:30"), "Mata, você ainda guarda o segredo da prova? Rory andou perguntando coisas."),
    mata("e02", s("12", "21:34"), "Nunca saiu da minha boca."),
    them("e03", s("12", "21:35"), "Eu te devo uma. kkkk (e o rosto dela ficou bem em mim)"),
    them("e04", s("22", "07:28"), "Mata???"),
    them("e05", s("23", "18:40"), "comi uma de morango da caixinha da rory. UMA. tô bem, né? alguém me diz que eu tô bem."),
  ],
};

const luna: Conversation = {
  id: "c-luna",
  person: { id: "p-luna", name: "Luna Ferreira", avatarSeed: "luna", avatarSrc: asset("mensagens/0108.webp") },
  preview: "mata",
  time: "22 SET",
  unread: 2,
  messages: [
    them("l01", s("16", "23:58"), "mata, tive um sonho estranho. uma caixa de presente que respirava, a lírio de costas e uma mão fechando a tampa com um brilho lilás"),
    mata("l02", s("17", "00:10"), "Foi só um sonho, Lu."),
    them("l03", s("17", "00:12"), "meus sonhos nunca são só sonhos"),
    { ...them("l04", s("18", "22:15"), "(print) não devia te mandar isso mas vc merece saber"), media: { id: "mm-corte-0918", kind: "photo", seed: "mm-corte", src: asset("fotos/img-20260918-2214.webp") } },
    mata("l05", s("18", "22:17"), "Obrigada, Lu. Não responde nada lá."),
    them("l06", s("19", "23:02"), "a nina anda estranha. acorda às 3h e vai pra oficina. diz que é a coroa, mas faz semanas que a coroa tá pronta"),
    mata("l07", s("19", "23:05"), "Ela está processando as coisas, Lu."),
    them("l08", s("19", "23:06"), "você sabe de algo que eu não sei?"),
    mata("l09", s("19", "23:08"), "Depois da festa eu te conto. Juro."),
    them("l10", s("20", "21:50"), "a nina pediu pra trocar a escala da caixinha da rory comigo. era minha semana. aceitei, odeio a doce véu kkk"),
    mata("l11", s("20", "21:52"), "Ela estava bem?"),
    them("l12", s("20", "21:53"), "tava gentil demais. carinhosa de um jeito que me deu arrepio"),
    them("l13", s("22", "07:35"), "o sonho era isso"),
    them("l14", s("22", "07:36"), "mata"),
  ],
};

const hortensia: Conversation = {
  id: "c-hortensia",
  person: { id: "p-hortensia", name: "Hortênsia Alencastro — Matriarca", avatarSeed: "hortensia", avatarSrc: asset("mensagens/0109.webp") },
  preview: "Mata, a Guarda me informou. Responda, por favor.",
  time: "22 SET",
  unread: 1,
  messages: [
    them("h01", s("15", "09:00"), "Mata, preciso conversar com você sobre o boato do Pixie. Compareça à minha casa na véspera da Lua Lilás, às 20h."),
    mata("h02", s("15", "09:12"), "Estarei lá, Matriarca."),
    them("h03", s("21", "22:14"), "Você entendeu o que eu disse? Esse assunto não deve ser exposto no palco. A Vila cairia."),
    mata("h04", s("21", "22:15"), "Entendi. Vou fazer o que preciso fazer."),
    them("h05", s("21", "22:16"), "Não faça nada precipitado."),
    them("h06", s("22", "07:50"), "Mata, a Guarda me informou. Responda, por favor."),
  ],
};

const dante: Conversation = {
  id: "c-dante",
  person: { id: "p-dante", name: "Dante Orlandini — Guarda do Véu", avatarSeed: "dante", avatarSrc: asset("mensagens/0110.webp") },
  preview: "Conferi os volumes da Torre. Sua amiga recebe mais doce que criança 😏",
  time: "21 SET",
  messages: [
    them("d01", s("03", "23:40"), "Mata, você nunca me julgou. A Rory vive no próprio brilho e eu apago."),
    mata("d02", s("03", "23:46"), "Dante, isso não é conversa para a madrugada. Você namora minha amiga."),
    them("d03", s("03", "23:48"), "Namoro. Mas penso em outras coisas."),
    mata("d04", s("03", "23:50"), "Para. Bloqueia o meu número."),
    them("d05", s("12", "20:00"), "Fiz a ronda do Portal Sul. Tem um mortal rondando de carro às terças e sextas. Você sabe quem é?"),
    mata("d06", s("12", "20:05"), "Não."),
    them("d07", s("21", "18:09"), "Conferi os volumes da Torre. Sua amiga recebe mais doce que criança 😏"),
  ],
};

const orfeu: Conversation = {
  id: "c-orfeu",
  person: { id: "p-orfeu", name: "Orfeu — Cogumelo Torto", avatarSeed: "orfeu", avatarSrc: asset("mensagens/0111.webp") },
  preview: "Você falando assim me assusta kkk",
  time: "19 SET",
  messages: [
    them("o01", s("19", "17:20"), "Mata, o pessoal da Lua Lilás pediu 40 litros de hidromel. Quer que eu reserve uma barrica pra você?"),
    mata("o02", s("19", "17:25"), "Reserva. Vai ser uma noite longa."),
    them("o03", s("19", "17:26"), "Você falando assim me assusta kkk"),
  ],
};

const corvina: Conversation = {
  id: "c-corvina",
  person: { id: "p-corvina", name: "Madame Corvina", avatarSeed: "corvina", avatarSrc: asset("mensagens/0113.webp") },
  preview: "Obrigada por avisar.",
  time: "20 SET",
  messages: [
    them("cv01", s("10", "11:00"), "Sua encomenda de raiz de bruma tá pronta, menina."),
    mata("cv02", s("10", "11:12"), "Obrigada, passo aí."),
    them("cv03", s("14", "16:45"), "Mulher que mexe em túmulo acorda coisa velha. Cuidado com o que sopra no Pixie."),
    mata("cv04", s("14", "16:48"), "Como a senhora sabe?"),
    them("cv05", s("14", "16:50"), "Eu sei tudo que fede a culpa."),
    them("cv06", s("20", "14:10"), "Uma mocinha encapuzada veio me perguntar de Lúgubre há uns quinze dias. Voz baixa, mãos finas, unha suja de pó cinza. Não vendi. Fiquei com a pulga atrás da orelha."),
    mata("cv07", s("20", "14:15"), "Obrigada por avisar."),
  ],
};

const numeroA: Conversation = {
  id: "c-numero-a",
  person: { id: "p-numero-a", name: "Número desconhecido A", avatarSeed: "numero-a" },
  preview: "Aqui é só um aviso. Quem mexe no passado paga no presente. — R.",
  time: "03 SET",
  messages: [them("na01", s("03", "02:14"), "Aqui é só um aviso. Quem mexe no passado paga no presente. — R.")],
};

const numeroB: Conversation = {
  id: "c-numero-b",
  person: { id: "p-numero-b", name: "Número desconhecido B", avatarSeed: "numero-b" },
  preview: "Cuidado com a Rory. Ela já sabe que a fonte é do Clube. Eu não disse nada. — uma amiga",
  time: "17 SET",
  messages: [them("nb01", s("17", "21:48"), "Cuidado com a Rory. Ela já sabe que a fonte é do Clube. Eu não disse nada. — uma amiga")],
};

const lirio: Conversation = {
  id: "c-lirio",
  person: { id: "p-lirio", name: "Lírio 💜 — número desativado", avatarSeed: "lirio", avatarSrc: asset("mensagens/0116.webp") },
  preview: "Faria 28. A roseira floresceu cedo.",
  time: "08 NOV",
  messages: [
    mata("li01", "08 NOV (há 2 anos) · 07:00", "Feliz aniversário, Lírio. Plantei uma coisa pra você. Ela não machuca ninguém. · número inexistente"),
    mata("li02", "21 MAR (ano passado) · 22:00", "Oito anos. Ainda ouço você. · número inexistente"),
    mata("li03", "08 NOV (ano passado) · 07:10", "Faria 28. A roseira floresceu cedo. · número inexistente"),
  ],
};

const SEIS = (id: string, hm: string, who: string, text: string, d = "21 MAR"): Message =>
  who === "Mata" ? mata(id, `${d} (há 9 anos) · ${hm}`, text) : them(id, `${d} (há 9 anos) · ${hm}`, `${who}: ${text}`);

const seis: Conversation = {
  id: "c-seis",
  person: { id: "p-seis", name: "As Seis 🔒", avatarSeed: "seis", avatarSrc: asset("mensagens/0117.webp") },
  preview: "Conversa arquivada",
  time: "há 9 anos",
  archived: true,
  lock: { passcode: "2103", hint: "As senhas são datas (dia e mês) que Mata guardou em mais de um lugar do celular." },
  messages: [
    SEIS("se01", "19:02", "Aurora", "Ela vai hoje. A Brisa viu a mala."),
    SEIS("se02", "19:05", "Brisa", "Vi mesmo. Ela falou do Davi no corredor."),
    SEIS("se03", "19:08", "Cora", "Se ela passar pelo Portal, o Conselho fecha o Clube."),
    SEIS("se04", "19:10", "Sibila", "E a Vila paga. A Lei do Véu é clara."),
    SEIS("se05", "19:12", "Éris", "A gente só precisa que ela fique até o eclipse passar."),
    SEIS("se06", "19:15", "Aurora", "Silêncio e Âncora. Ela dorme, a gente conversa de manhã. Ninguém se machuca."),
    SEIS("se07", "19:18", "Mata", "Eu não gosto disso."),
    SEIS("se08", "19:19", "Aurora", "Ninguém gosta, Mata. Mas é o que dá."),
    SEIS("se09", "19:21", "Cora", "Eu levo o tônico. Dose pequena."),
    SEIS("se10", "19:24", "Sibila", "Eu faço a runa da voz. É só segurar."),
    SEIS("se11", "19:26", "Brisa", "Eu levo o vento pra carregar."),
    SEIS("se12", "19:27", "Éris", "Eu cubro o roseiral com véu."),
    SEIS("se13", "19:30", "Mata", "Eu seguro os pés com raiz. Só por algumas horas."),
    SEIS("se14", "19:31", "Aurora", "Eu acendo a luz. Às 22h no roseiral."),
    SEIS("se15", "23:58", "Cora", "ela não acorda"),
    SEIS("se16", "23:58", "Éris", "como assim"),
    SEIS("se17", "23:59", "Cora", "ela não respira"),
    SEIS("se18", "00:01", "Sibila", "A voz. A voz era o ar dela.", "22 MAR"),
    SEIS("se19", "00:03", "Mata", "Eu planto uma rosa pra ela. Sem espinhos.", "22 MAR"),
    SEIS("se20", "00:10", "Aurora", "Ninguém fala disso. Nunca. Jurem.", "22 MAR"),
    SEIS("se21", "00:11", "Sibila", "Juro.", "22 MAR"),
    SEIS("se22", "00:11", "Brisa", "juro", "22 MAR"),
    SEIS("se23", "00:12", "Éris", "juro", "22 MAR"),
    SEIS("se24", "00:12", "Cora", "juro", "22 MAR"),
    SEIS("se25", "00:13", "Mata", "Juro.", "22 MAR"),
  ],
};

const margarida: Conversation = {
  id: "c-margarida",
  person: { id: "p-margarida", name: "Margarida — Doce Véu", avatarSeed: "margarida", avatarSrc: asset("mensagens/0118.webp") },
  preview: "Mata… saiu no Pixie. A caixinha. Eu juro que lacrei certinho.",
  time: "23 SET",
  unread: 1,
  messages: [
    them("ma01", s("14", "17:20"), "Flor, a Rory ‘esqueceu a carteira’ de novo?"),
    mata("ma02", s("14", "17:21"), "Esqueceu 🙂"),
    them("ma03", s("14", "17:22"), "Cuida de você, tá? Você paga a conta de todo mundo."),
    them("ma04", s("21", "17:28"), "Mata, a caixinha da Rory saiu agora, lacrada com cera lilás. Mas não veio a Luna, veio a Nina. Mudaram a escala? 🤔"),
    mata("ma05", s("21", "17:31"), "Devem ter trocado. Obrigada, Margarida."),
    them("ma06", s("23", "19:00"), "Mata… saiu no Pixie. A caixinha. Eu juro que lacrei certinho."),
  ],
};

const guarda: Conversation = {
  id: "c-guarda",
  person: { id: "p-guarda", name: "Torre das Chamas · Guarda-Volumes", avatarSeed: "guarda-volumes", avatarSrc: asset("mensagens/0119.webp") },
  preview: "Volume 218 retirado por MATA (retirada reserva)",
  time: "21 SET",
  messages: [
    them("gv00", s("01", "09:00"), "Cadastro confirmado: MATA como retirada reserva de AURORA V."),
    them("gv01", s("21", "17:42"), "Aviso automático: a assinatura é a marca mágica de quem manuseou o volume, lida pela portaria. Lacres de cera comum não geram assinatura."),
    them("gv02", s("21", "17:42"), "Volume 218 recebido para AURORA V.\nOrigem: Doce Véu\n⚠ Lacre original ROTO e relacrado (alfinete-selo)\nAssinatura de manuseio: CRISTAL\nRecado: ‘Para a Chama. Que a coroação seja doce. 💜’"),
    them("gv03", s("21", "18:05"), "Ronda da Guarda do Véu: conferência de volumes\nAssinatura: FERRO · 1 min"),
    them("gv04", s("21", "19:50"), "Volume 218 consultado por AURORA V.\nAssinatura: BRASA · 2 min · não retirado"),
    them("gv05", s("21", "20:31"), "Volume 218 aberto e fechado\nAssinatura: VENTO · 3 min"),
    them("gv06", s("21", "21:05"), "Volume 218 aberto e fechado\nAssinatura: NÉVOA · 2 min"),
    them("gv07", s("21", "22:38"), "Volume 218 retirado por MATA (retirada reserva)\nAssinatura: RAIZ"),
  ],
};

/* ---- Mescla do pacote cotidiano (messages-extra.ts) ---- */
const MESES: Record<string, number> = { JAN: 1, FEV: 2, MAR: 3, ABR: 4, MAI: 5, JUN: 6, JUL: 7, AGO: 8, SET: 9, OUT: 10, NOV: 11, DEZ: 12 };
/** Chave cronológica de um `at` ("22 SET · 06:09 · ...", "08 NOV (há 2 anos) · 07:00"). */
function chave(value: LocalizedText): number {
  const at = typeof value === "string" ? value : value["pt-BR"];
  const d = at.match(/(\d{2}) ([A-Z]{3})/);
  const h = at.match(/(\d{2}):(\d{2})/);
  let ano = 2026;
  const anos = at.match(/há (\d+) anos?/);
  if (anos) ano -= Number(anos[1]); else if (/ano passado/.test(at)) ano -= 1;
  const mes = d ? MESES[d[2]] ?? 0 : 0;
  return ((ano * 13 + mes) * 32 + (d ? Number(d[1]) : 0)) * 1440 + (h ? Number(h[1]) * 60 + Number(h[2]) : 0);
}
/** Intercala as extras entre as mensagens originais pela data/hora, SEM reordenar as originais. */
function mesclar(base: Message[], extra: Message[] = []): Message[] {
  const ex = [...extra].sort((a, b) => chave(a.at) - chave(b.at));
  const out: Message[] = [];
  let i = 0;
  for (const m of base) {
    while (i < ex.length && chave(ex[i].at) < chave(m.at)) out.push(ex[i++]);
    out.push(m);
  }
  return out.concat(ex.slice(i));
}

const principais: Conversation[] = [
  clube, rory, sibila, nina, cora, brisa, eris, luna, hortensia, dante, orfeu, corvina,
  numeroA, numeroB, lirio, seis, margarida,
].map((c) => ({ ...c, messages: mesclar(c.messages, extras[c.id]) }));

export const messages: Conversation[] = [...principais, ...novasConversas, guarda];
