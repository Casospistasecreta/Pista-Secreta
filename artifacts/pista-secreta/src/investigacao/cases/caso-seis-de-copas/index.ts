import type { CaseData } from "../../types";
import { localizeSeisDeCopas } from "./translations";
import { asset } from "./helpers";
import { messages } from "./messages";
import { social } from "./social";
import { matches } from "./matches";
import { gallery } from "./gallery";
import { locations } from "./locations";
import { bank } from "./bank";
import { notes } from "./notes";
import { calendar } from "./calendar";
import { finalAnswer } from "./final-answer";

/**
 * CASO 008 — Seis de Copas (celular de Daniele Freitas, São Paulo, novembro de 2026).
 * Conteúdo 100% isolado nesta pasta; imagens em `public/investigacao/caso-seis-de-copas/`. Rota: /investigacao/caso-seis-de-copas
 *
 * Plataforma: a mais recente (home estilo iPhone, widgets, abre por deslize, sem senha do aparelho: o roteiro diz “tela destravada”).
 * Sem Gravador, sem áudio e sem Chamadas (o roteiro não traz). O celular está congelado na manhã de segunda, 09 NOV, quando Marina o encontrou.
 * Textos em pt-BR (fonte). A tradução en/es é uma etapa à parte (ver LEIA-ME).
 */
const casoSeisDeCopasSource: CaseData = {
  slug: "caso-seis-de-copas",
  messagesWallpaperSrc: asset("messages-background.webp"),
  title: "Dispositivo de Daniele",
  subtitle: "São Paulo · Santa Cecília · novembro de 2026",
  victim: { name: "Daniele Freitas", age: 38, city: "São Paulo", avatarSeed: "danifreitas", avatarSrc: asset("avatar-dani.webp") },
  device: {
    carrier: "WI-FI",
    batteryPercent: 100,
    dateLabel: "segunda-feira, 9 de novembro",
    frozenTime: "08:52",
    wallpaperSrc: asset("wallpaper.webp"),
    homeWallpaperSrc: asset("home-wallpaper.webp"),
    homeStyle: "ios",
    messagesBackgroundSrc: asset("messages-background.webp"),
  },
  apps: ["messages", "social", "matches", "gallery", "location", "bank", "notes", "calendar", "casefile"],
  dock: ["messages", "social", "gallery", "casefile"],
  widgets: ["calendar", "location"],
  appLabels: { social: "PIKLIKE", matches: "MATCHES", bank: "NOVA" },
  stamp: { agency: "Delegacia Central · Registro de Evidência", code: "Nº 0711" },
  briefing: [
    "Daniele Freitas, 38 anos, está desaparecida desde a noite de sábado, 7 de novembro de 2026. O celular foi encontrado na segunda-feira, 9 de novembro, sobre a mesa da sala do seu apartamento, em Santa Cecília, plugado na tomada e com a tela destravada. A bolsa de viagem e o notebook não estavam lá.",
    "Em 2006, Daniele e mais cinco colegas frequentavam o bar Seis de Copas. Em dezembro daquele ano, a irmã de uma delas morreu atropelada na esquina. Em dezembro de 2024, um dos antigos colegas foi encontrado morto no consultório. Em abril de 2025, outro morreu em um acidente de trabalho. Há um perfil anônimo chamado Seis de Copas circulando em comunidades de casos criminais. A internet já tem um culpado favorito e muita gente jura que há um serial killer à solta, com uma lista de seis nomes.",
    "Cabe a você investigar o aparelho, cruzar horários, desmontar versões e reconstruir o que aconteceu em 2006 e depois. Quem é o Seis de Copas? O que ligava Marcelo e Rafael? E onde Daniele foi parar?",
    "Utilize a área “Meu caso” para registrar evidências relevantes e, ao final, enviar suas respostas.",
    "Atenção: este caso trata de morte de adolescente, bullying e álcool, sem cenas gráficas. Alguns conteúdos estão trancados; as senhas são horas e datas que Daniele guardou em mais de um lugar do aparelho. Nomes, fatos e lugares são fictícios. Cuidado com o detetivismo de internet: acusar pessoas sem prova faz estrago.",
  ],
  messages,
  social,
  matches,
  gallery,
  locations,
  bank,
  notes,
  calendar,
  finalAnswer,
};

export const casoSeisDeCopas: CaseData = localizeSeisDeCopas(casoSeisDeCopasSource);
