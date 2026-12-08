import type { MediaRef, Message } from "../../types";

/** Caminho de um recurso deste caso: `public/investigacao/caso-seis-de-copas/`. */
export const asset = (path: string) => `${import.meta.env.BASE_URL}investigacao/caso-seis-de-copas/${path}`;

/**
 * FINAL B (resto de dúvida, roteiro v1.1 §18.7): quando `true`, o relatório completo ganha, no fim, a notificação
 * do Piklike (@seisdecopas, 09 NOV 2026 03:12, “4/6 · Ainda falta gente na mesa.”). Deixe `false` se o caso for único.
 */
export const FINAL_B = false;

/** Foto da galeria: inteira (sem corte) e com zoom. */
export const galleryPhoto = (id: string, path: string, takenAt: string): MediaRef => ({
  id, kind: "photo", seed: id, src: asset(path), takenAt, fit: "contain",
});

/** Foto de post (Piklike), de perfil (Matches) ou anexo. */
export const photo = (id: string, path: string, caption?: string): MediaRef => ({
  id, kind: "photo", seed: id, src: asset(path), caption,
});

/** Mensagem recebida (`them`) ou enviada por Daniele (`victim`). */
export const them = (id: string, at: string, text: string): Message => ({ id, from: "them", at, text });
export const dani = (id: string, at: string, text: string): Message => ({ id, from: "victim", at, text });

/** Mensagem de grupo: o contrato não tem autor por mensagem, então o nome abre o texto. Daniele fica à direita, sem prefixo. */
export const grupo = (id: string, at: string, who: string, text: string): Message =>
  who === "Dani" ? dani(id, at, text) : them(id, at, `${who}: ${text}`);

/** Linha de sistema do grupo. */
export const sistema = (id: string, at: string, text: string): Message => them(id, at, `⚙ ${text}`);

/** Anexo (foto/print) dentro de uma conversa. */
export const anexo = (id: string, from: "them" | "victim", at: string, file: string, label: string, text?: string): Message => ({
  id, from, at, text, media: photo(`an-${id}`, file, label),
});

/* ---- ordenação cronológica (para encaixar o “ruído” entre as mensagens do roteiro) ---- */
const MESES: Record<string, number> = { JAN: 0, FEV: 1, MAR: 2, ABR: 3, MAI: 4, JUN: 5, JUL: 6, AGO: 7, SET: 8, OUT: 9, NOV: 10, DEZ: 11 };
/** “14 OUT 2024 · 21:02” → timestamp. Sem hora = 00:00. Texto fora do padrão = 0 (mantém a posição, pois o sort é estável). */
export const parseAt = (at: unknown): number => {
  if (typeof at !== "string") return 0;
  const m = at.match(/(\d{1,2}) ([A-Z]{3}) (\d{4})(?: · (\d{2}):(\d{2}))?/);
  if (!m) return 0;
  return Date.UTC(Number(m[3]), MESES[m[2]] ?? 0, Number(m[1]), Number(m[4] ?? 0), Number(m[5] ?? 0));
};
/** Junta as mensagens do roteiro com as de ruído e ordena por data/hora (estável: empates mantêm a ordem original). */
export const ordenar = (base: Message[], extras: Message[]): Message[] =>
  [...base, ...extras].map((msg, i) => ({ msg, i })).sort((a, b) => parseAt(a.msg.at) - parseAt(b.msg.at) || a.i - b.i).map((x) => x.msg);
