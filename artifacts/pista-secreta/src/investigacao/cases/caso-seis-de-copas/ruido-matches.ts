import type { MatchProfile, Message } from "../../types";
import { dani, them } from "./helpers";

/*
 * RUÍDO DE MUNDO (Matches). Conversas banais acrescentadas a perfis comuns e dois matches novos. Nada de Sixx nem de Hugo (já têm trama).
 * OS DOIS MATCHES NOVOS NÃO TÊM FOTO REAL (usam o gerador do app pela `seed`): se quiser, mande 2–3 fotos de cada e eu troco.
 */
export const extraMatchMessages: Record<string, Message[]> = {
  "mt-renato": [
    them("rex01", "16 SET 2026 · 22:10", "Café foi ótimo. Ainda quero ouvir a história do set de ontem 😄"),
    dani("rex02", "16 SET 2026 · 22:40", "Foi legal mesmo. Mês corrido, mas vamos repetir."),
    them("rex03", "05 OUT 2026 · 18:00", "Domingo tem jogo. Topa ir comigo?"),
    dani("rex04", "05 OUT 2026 · 18:30", "Sou corintiana, sorry 😂"),
    them("rex05", "05 OUT 2026 · 18:32", "Vou tentar te converter."),
    them("rex06", "30 OUT 2026 · 21:15", "Tudo bem por aí?"),
    dani("rex07", "30 OUT 2026 · 21:40", "Desculpa o sumiço, tô na correria do reencontro de turma."),
    them("rex08", "03 NOV 2026 · 20:00", "Quando a poeira baixar, a gente toma aquele café."),
  ],
  "mt-dudu": [
    them("dux01", "15 AGO 2026 · 20:05", "Qual a diferença entre um violão e um atum? Você não consegue afinar um atum."),
    dani("dux02", "15 AGO 2026 · 20:07", "kkk essa foi boa."),
    them("dux03", "20 AGO 2026 · 19:30", "Stand-up sábado no centro, topa?"),
    dani("dux04", "20 AGO 2026 · 19:50", "Trabalho sábado. Fica pra próxima."),
  ],
  "mt-mariana": [
    them("max01", "12 SET 2025 · 08:10", "Passou mal pra mim, rs. Mas entendo."),
    dani("max02", "12 SET 2025 · 09:00", "Desculpa, sem clima mesmo."),
    them("max03", "18 OUT 2026 · 10:20", "Oi, sumida! Abriu turma nova de Pilates aqui, quer experimentar?"),
    dani("max04", "18 OUT 2026 · 11:05", "Obrigada, mas agora não vai rolar."),
  ],
};

/** Foto sem arquivo: o app gera a imagem pela `seed`. */
const f = (id: string) => ({ id: `mp-${id}`, kind: "photo" as const, seed: id });
export const novosMatches: MatchProfile[] = [
  {
    id: "mt-thiago", name: "Thiago", age: 37, distanceKm: 3, city: "São Paulo",
    bio: "Violonista de bar e professor de história. Tenho opinião sobre pizza.", interests: ["Violão", "História", "Pizza"], matchedAt: "09 JUL 2026",
    photos: [f("thiago1"), f("thiago2")],
    messages: [
      them("th01", "09 JUL 2026 · 21:02", "Vi que você trabalha com produção. Preciso de alguém que organize meu caos."),
      dani("th02", "09 JUL 2026 · 21:25", "Caos é a minha especialidade. Qual o formato?"),
      them("th03", "09 JUL 2026 · 21:30", "Um sarau mensal. Dez pessoas, um violão e muito queijo."),
      dani("th04", "09 JUL 2026 · 21:35", "Isso eu consigo visualizar. Me manda a data."),
      them("th05", "15 JUL 2026 · 20:12", "Primeira quinta de agosto, na minha casa. Aparece?"),
      dani("th06", "15 JUL 2026 · 20:40", "Vou ver minha agenda. Preciso fechar uma montagem."),
      them("th07", "02 AGO 2026 · 11:00", "Saiu o sarau. Foi lindo. Faltou você."),
      dani("th08", "02 AGO 2026 · 11:20", "Desculpa, o trabalho engoliu. No próximo."),
    ],
  },
  {
    id: "mt-bruna", name: "Bruna", age: 33, distanceKm: 12, city: "Guarulhos",
    bio: "Veterinária, corredora e dona de dois gatos que mandam em mim.", interests: ["Gatos", "Corrida", "Documentários"], matchedAt: "21 MAI 2026",
    photos: [f("bruna1"), f("bruna2")],
    messages: [
      them("bru01", "21 MAI 2026 · 19:05", "Oi! Vi que você gosta de documentário. Qual o último que viu?"),
      dani("bru02", "21 MAI 2026 · 19:30", "Um sobre fotógrafos de rua. Muito bom. E você?"),
      them("bru03", "21 MAI 2026 · 19:35", "Um sobre polvos. Mudou minha vida. Não como mais polvo."),
      dani("bru04", "21 MAI 2026 · 19:40", "Isso é uma ótima razão."),
      them("bru05", "30 MAI 2026 · 10:10", "Corrida no parque domingo, 7h. Topa?"),
      dani("bru06", "30 MAI 2026 · 10:30", "Corro, mas devagar. Acho que vou te atrasar."),
      them("bru07", "30 MAI 2026 · 10:32", "Sem pressa. Os gatos já estão acostumados."),
    ],
  },
];
