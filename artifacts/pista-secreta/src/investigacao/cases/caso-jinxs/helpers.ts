import type { MediaRef, Message } from "../../types";

/**
 * Caminho de um recurso deste caso. As imagens ficam em
 * `public/investigacao/caso-jinxs/` e são servidas pelo Vite/hosting estático;
 * `BASE_URL` mantém o caminho correto em qualquer base de deploy.
 */
export const asset = (path: string) => `${import.meta.env.BASE_URL}investigacao/caso-jinxs/${path}`;

/**
 * NOMES DE TRABALHO. O roteiro (12.1) recomenda trocar "Jinxs" antes do lançamento por risco de
 * confusão de marca (Arcane/LoL e "Winx"). Mudando aqui, o nome troca no celular inteiro
 * (grupo, Regimento, Vila, Notas). O texto do card da landing e o título em `index.ts` são separados.
 */
export const CLUBE = "Clube das Jinxs";
export const VILA = "Vila Jinxs";

/** Foto da galeria: inteira (sem corte) e com zoom. A data/hora exibida vem do nome do arquivo IMG_AAAAMMDD_HHMM. */
export const galleryPhoto = (id: string, path: string, takenAt: string): MediaRef => ({
  id,
  kind: "photo",
  seed: id,
  src: asset(path),
  takenAt,
  fit: "contain",
});

/** Foto de post (PIKLIKE/Pixie) ou de perfil (Matches). */
export const photo = (id: string, path: string, caption?: string): MediaRef => ({
  id,
  kind: "photo",
  seed: id,
  src: asset(path),
  caption,
});

/** Texto "riscado" (a Agenda e a Lista da cerimônia mostram Aurora cortada). */
export const riscar = (text: string) => [...text].map((ch) => (ch === " " ? ch : `${ch}\u0336`)).join("");

/** Mensagem recebida (`them`) ou enviada por Mata (`victim`). */
export const them = (id: string, at: string, text: string): Message => ({ id, from: "them", at, text });
export const mata = (id: string, at: string, text: string): Message => ({ id, from: "victim", at, text });

/**
 * Mensagem de grupo. O contrato de dados não tem "autor" por mensagem, então o nome de quem fala
 * vai no começo do texto. Mata é sempre `victim` (balão à direita), sem prefixo.
 */
export const grupo = (id: string, at: string, who: string, text: string): Message =>
  who === "Mata" ? mata(id, at, text) : them(id, at, `${who}: ${text}`);

/** Linha de sistema do grupo (renomeações de Aurora). */
export const sistema = (id: string, at: string, text: string): Message => them(id, at, `⚙ ${text}`);

/** Figurinha sem balão. Um nome opcional identifica quem a enviou no grupo. */
export const figurinha = (id: string, from: "them" | "victim", at: string, n: number, alt: string, who?: string): Message => ({
  id,
  from,
  at,
  text: who ? `${who}:` : undefined,
  sticker: { src: asset(`mensagens/fig-00${n}.webp`), alt },
});

/**
 * Sufixo de recibo de leitura para mensagens enviadas por Mata (o app não mostra "visto").
 * Aparece junto ao horário, ex.: "21 SET · 22:42 · entregue, não lida".
 */
export const NAO_LIDA = " · entregue, não lida";
