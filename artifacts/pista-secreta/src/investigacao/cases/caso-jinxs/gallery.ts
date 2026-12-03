import type { GalleryGroup, MediaRef } from "../../types";
import { galleryPhoto } from "./helpers";

/*
 * FOTOS (roteiro 6.5). Data/hora exibidas vêm do nome do arquivo IMG_AAAAMMDD_HHMM. O ano só aparece nas fotos antigas
 * (2016/2017), porque a data do Eclipse e a do aniversário de Lírio são a pista dos cadeados 1 e 2. Mais recentes primeiro.
 * Nunca mostrar o corpo de Mata. Sem legendas: não entregam pistas.
 *
 * ATUALIZAÇÃO (item 10): `w(...)` são fotos de mundo enviadas pelo autor (jardim, bosque, caldeirões, o gato mago, uma foto antiga
 * de Lírio). As datas/horas foram inventadas e escolhidas para não colidir com Localização, Mensagens nem NOVA.
 */
const p = (stamp: string, takenAt: string): MediaRef => {
  const [date, time] = stamp.split("_");
  return galleryPhoto(`ph-${stamp}`, `fotos/img-${date}-${time}.webp`, takenAt);
};
const w = (id: string, takenAt: string): MediaRef => galleryPhoto(`ph-${id}`, `fotos/${id}.webp`, takenAt);

export const gallery: GalleryGroup[] = [
  { id: "g-22set", label: "22 SET", items: [p("20260922_0608", "22 SET · 06:08"), p("20260922_0514", "22 SET · 05:14")] },
  { id: "g-21set", label: "21 SET", items: [p("20260921_2251", "21 SET · 22:51"), p("20260921_2031", "21 SET · 20:31")] },
  { id: "g-20set", label: "20 SET", items: [p("20260920_1810", "20 SET · 18:10"), p("20260920_1655", "20 SET · 16:55")] },
  { id: "g-18set", label: "18 SET", items: [p("20260918_2214", "18 SET · 22:14")] },
  { id: "g-15set", label: "15 SET", items: [p("20260915_1015", "15 SET · 10:15")] },
  { id: "g-12set", label: "12 SET", items: [w("mata-5", "12 SET · 18:20")] },
  { id: "g-10set", label: "10 SET", items: [p("20260910_2240", "10 SET · 22:40")] },
  { id: "g-09set", label: "09 SET", items: [w("mata-gato", "09 SET · 22:03")] },
  { id: "g-06set", label: "06 SET", items: [p("20260906_1130", "06 SET · 11:30")] },
  { id: "g-05set", label: "05 SET", items: [w("mata-6", "05 SET · 15:10")] },
  { id: "g-04set", label: "04 SET", items: [p("20260904_2121", "04 SET · 21:21")] },
  { id: "g-30ago", label: "30 AGO", items: [w("mata-4", "30 AGO · 09:30")] },
  { id: "g-29ago", label: "29 AGO", items: [p("20260829_1745", "29 AGO · 17:45")] },
  { id: "g-17ago", label: "17 AGO", items: [w("mata-1", "17 AGO · 16:40")] },
  { id: "g-02ago", label: "02 AGO", items: [w("mata-2", "02 AGO · 10:12")] },
  { id: "g-24jul", label: "24 JUL", items: [w("mata-3", "24 JUL · 21:05")] },
  { id: "g-14mai", label: "14 MAI", items: [p("20260514_2010", "14 MAI · 20:10")] },
  { id: "g-2017", label: "2017", items: [p("20171108_0700", "08 NOV 2017 · 07:00"), p("20170321_2158", "21 MAR 2017 · 21:58")] },
  { id: "g-2016", label: "2016", items: [w("lirio-2016", "04 JUL 2016 · 15:30")] },
];
