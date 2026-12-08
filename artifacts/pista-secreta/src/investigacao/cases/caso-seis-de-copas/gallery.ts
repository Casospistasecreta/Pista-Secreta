import type { GalleryGroup, MediaRef } from "../../types";
import { galleryPhoto } from "./helpers";

/*
 * FOTOS (roteiro §8). A data/hora exibida é informada à mão (takenAt). Mais recentes primeiro. Sem legendas: não entregam pistas.
 * Acréscimo do autor: fotos do dia a dia de Dani (2022–2025) como ruído, sem relação com a trama.
 * AJUSTES de rótulo para bater com o carimbo visível na imagem: IMG_20061216_0006 mostra 00:17; IMG_20060826_1530 mostra 08.18.2006;
 * o quadro da brincadeira (FRAME_VID2051) mostra 22:37:16. Os arquivos mantêm o nome original.
 */
const f = (stamp: string, takenAt: string): MediaRef => galleryPhoto(`ph-${stamp}`, `fotos/${stamp.toLowerCase().replace(/_/g, "-")}.webp`, takenAt);

export const gallery: GalleryGroup[] = [
  { id: "g-07nov", label: "07 NOV 2026", items: [f("IMG_20261107_1834", "07 NOV 2026 · 18:34"), f("PRINT_20261107_1612", "07 NOV 2026 · 16:12")] },
  { id: "g-06nov", label: "06 NOV 2026", items: [f("FRAME_MVI2052_0211_REALCADO", "Quadro 3 realçado · câmera 16/12/2006 01:22:11"), f("FRAME_MVI2052_0211", "Quadro 3 · câmera 16/12/2006 01:22:11"), f("FRAME_MVI2052_0207", "Quadro 2 · câmera 16/12/2006 01:22:07"), f("FRAME_MVI2052_0142", "Quadro 1 · câmera 16/12/2006 01:19:42")] },
  { id: "g-05nov", label: "05 NOV 2026", items: [f("IMG_20261105_0744", "05 NOV 2026 · 07:44")] },
  { id: "g-04nov", label: "04 NOV 2026", items: [f("PRINT_20261104_1520", "04 NOV 2026 · 15:20"), f("IMG_20261104_0752", "04 NOV 2026 · 07:52")] },
  { id: "g-03nov", label: "03 NOV 2026", items: [f("IMG_20261103_1031", "03 NOV 2026 · 10:31"), f("IMG_20261103_1018", "03 NOV 2026 · 10:18")] },
  { id: "g-02nov", label: "02 NOV 2026", items: [f("IMG_20261102_1053", "02 NOV 2026 · 10:53"), f("IMG_20261102_1052", "02 NOV 2026 · 10:52")] },
  { id: "g-31out", label: "31 OUT 2026", items: [f("IMG_20261031_1735", "31 OUT 2026 · 17:35")] },
  { id: "g-20out26", label: "20 OUT 2026", items: [f("IMG_20261020_1920", "20 OUT 2026 · 19:20")] },
  { id: "g-set25", label: "SET 2025", items: [f("PRINT_20250902_0905", "02 SET 2025 · 09:05"), f("IMG_20250920", "20 SET 2025")] },
  { id: "g-jul25", label: "JUL 2025", items: [f("PRINT_20250722_2347", "22 JUL 2025 · 23:47"), f("IMG_20250714", "14 JUL 2025")] },
  { id: "g-jun25", label: "JUN 2025", items: [f("PRINT_20250611_2210", "11 JUN 2025 · 22:10")] },
  { id: "g-mai25", label: "MAI 2025", items: [f("PRINT_20250520_2125", "20 MAI 2025 · 21:25")] },
  { id: "g-abr25", label: "ABR 2025", items: [f("IMG_20250424_1015", "24 ABR 2025 · 10:15"), f("PRINT_20250423_0800", "23 ABR 2025 · 08:00"), f("IMG_20250417_2259", "17 ABR 2025 · 22:59"), f("IMG_20250417", "17 ABR 2025"), f("IMG_20250402_2058", "02 ABR 2025 · 20:58")] },
  { id: "g-jan25", label: "JAN 2025", items: [f("IMG_20250120", "20 JAN 2025")] },
  { id: "g-dez24", label: "DEZ 2024", items: [f("PRINT_20241212_2205", "12 DEZ 2024 · 22:05"), f("PRINT_20241211_0900", "11 DEZ 2024 · 09:00"), f("IMG_20241210_2206", "10 DEZ 2024 · 22:06"), f("IMG_20241210_2205A", "10 DEZ 2024 · 22:05"), f("IMG_20241210_2205", "10 DEZ 2024 · 22:05")] },
  { id: "g-nov24", label: "NOV 2024", items: [f("IMG_20241126", "26 NOV 2024")] },
  { id: "g-out24", label: "OUT 2024", items: [f("IMG_20241016_1130", "16 OUT 2024 · 11:30")] },
  { id: "g-ago24", label: "AGO 2024", items: [f("IMG_20240819", "19 AGO 2024"), f("IMG_20240816", "16 AGO 2024")] },
  { id: "g-2023", label: "2023", items: [f("IMG_20231022", "22 OUT 2023"), f("IMG_20230315", "15 MAR 2023"), f("IMG_20230314", "14 MAR 2023"), f("IMG_20230216", "16 FEV 2023")] },
  { id: "g-2022", label: "2022", items: [f("IMG_20221129", "29 NOV 2022"), f("IMG_20221113", "13 NOV 2022"), f("IMG_20220612", "12 JUN 2022")] },
  { id: "g-2006", label: "2006 · digitalizações do HD", items: [
    f("IMG_20061216_0006", "16 DEZ 2006 · 00:17"), f("IMG_20061215_2358", "15 DEZ 2006 · 23:58"), f("IMG_20061215_2347", "15 DEZ 2006 · 23:47"),
    f("IMG_20061215_2331", "15 DEZ 2006 · 23:31"), f("FRAME_VID2051_0118", "Quadro do vídeo · câmera 15/12/2006 22:37:16"), f("IMG_20060826_1530", "AGO 2006"),
  ] },
];
