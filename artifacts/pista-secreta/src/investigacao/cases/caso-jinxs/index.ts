import type { CaseData } from "../../types";
import { localizeJinxs } from "./translations";
import { asset, VILA } from "./helpers";
import { messages } from "./messages";
import { social } from "./social";
import { pixie } from "./pixie";
import { calendar } from "./calendar";
import { calls } from "./calls";
import { matches } from "./matches";
import { gallery } from "./gallery";
import { locations } from "./locations";
import { bank } from "./bank";
import { notes } from "./notes";
import { finalAnswer } from "./final-answer";

/**
 * CASO 007 — Clube das Jinxs (Vila Jinxs, atrás do Véu). Celular de Mata (Matilde Verdelhan).
 * Conteúdo 100% isolado nesta pasta; imagens em `public/investigacao/caso-jinxs/`. Rota: /investigacao/caso-jinxs
 *
 * A tela inicial abre por deslize, sem senha; operadora, bateria e hora congelada são dados de ambientação.
 * O celular está congelado em 23 SET 19:24, depois da última mensagem recebida (Margarida, 19h00).
 */
const casoJinxsSource: CaseData = {
  slug: "caso-jinxs",
  messagesWallpaperSrc: asset("messages-wallpaper.jpg"),
  title: "Dispositivo de Mata",
  subtitle: `${VILA} · Clube das Jinxs`,
  victim: { name: "Mata", age: 28, city: VILA, avatarSeed: "mata", avatarSrc: asset("avatar-mata.webp") },
  device: {
    carrier: "FIO-DE-SEDA",
    batteryPercent: 4,
    dateLabel: "domingo, 23 de setembro",
    frozenTime: "19:24",
    wallpaperSrc: asset("wallpaper.webp"),
    homeWallpaperSrc: asset("home-wallpaper.webp"),
    homeStyle: "ios",
    messagesBackgroundSrc: asset("messages-background.webp"),
  },
  apps: ["messages", "social", "pixie", "matches", "gallery", "location", "bank", "notes", "calendar", "calls", "casefile"],
  dock: ["calls", "messages", "gallery", "casefile"],
  widgets: ["calendar", "location"],
  appLabels: { social: "PIKLIKE", matches: "MATCHES" },
  stamp: { agency: "Guarda do Véu · Registro de Evidência", code: "Nº 0922" },
  briefing: [
    "Mata, 28 anos, Fada da Flora e dos Bosques, foi encontrada morta na manhã de 22 de setembro, na faixa de guarda do Portal Sul, do lado de fora da Vila Jinxs. Estava descalça, com uma cesta de vime ao lado e uma rosa lilás recém-cortada. Sem ferimentos. Sem testemunhas. A Vila já tem a sua versão: foi a rosa, foi a maldição de uma antiga amiga, foi uma bruxa de fora.",
    "A Noite da Lua Lilás, a festa mais esperada do ano, aconteceria naquela mesma noite. Em vez de coroação, houve luto. Em vez de brindes, houve acusações. O Clube das Jinxs, oito amigas que a Vila adora invejar e comentar, tem uma Rainha, uma Corte e um regimento. Agora tem também uma cadeira vazia.",
    "O celular de Mata foi encontrado dentro da cesta. A bateria estava no fim e o aparelho ficou sem sinal; a Guarda o religou à rede da Vila na noite de 23 de setembro, e ele recebeu tudo o que estava na fila. Guardava mensagens, posts, cadernos, encontros marcados e um registro de localização que não mente.",
    "Cabe a você investigar o dispositivo, cruzar horários e desmontar versões. Como Mata morreu? Foi ela mesma o alvo? E quem é a culpada?",
    "Utilize a área “Meu caso” para registrar evidências relevantes, organizar suas descobertas e, ao final, enviar sua resposta.",
    "Atenção: todas as datas e horários seguem o calendário comum da Vila. Os eventos recentes acontecem em setembro. Este caso trata de morte, luto, culpa e bullying.",
  ],
  messages,
  social,
  pixie,
  calendar,
  calls,
  matches,
  gallery,
  locations,
  bank,
  notes,
  finalAnswer,
};

export const casoJinxs: CaseData = localizeJinxs(casoJinxsSource);
