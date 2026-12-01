import type { CalendarData } from "../../types";
import { L } from "../localized";
import { CLUBE, riscar } from "./helpers";

/*
 * AGENDA (roteiro 6.9), agora um aplicativo próprio. Setembro com o dia 1 num sábado (22 SET = sábado, como no roteiro).
 * Os eventos anuais são a pista dos cadeados: 21 MAR (Cadeado 1), 08 NOV (Cadeado 2) e 14 MAI (Cadeado 3).
 * O dia em destaque no widget da tela inicial é o último dia de Mata (22).
 */
export const calendar: CalendarData = {
  month: { label: "Setembro", startWeekday: 6, days: 30 },
  todayDay: 23,
  featuredDay: 22,
  featuredLabel: "Último dia de Mata",
  calendars: [
    { id: "pessoal", name: "Pessoal", color: "#7fd1a8" },
    { id: "clube", name: CLUBE, color: "#c7a2ff" },
  ],
  events: [
    { id: "ev-2117", day: 21, dateLabel: "21 SET", time: "17:30", title: "Caixinha da Rainha (Calouras)", calendar: "clube" },
    { id: "ev-2120", day: 21, dateLabel: "21 SET", time: "20:00", title: "Casa da Matriarca (Hortênsia)", calendar: "pessoal" },
    { id: "ev-2205", day: 22, dateLabel: "22 SET", time: "05:30", title: "Colher a Rosa de Coroação", calendar: "clube",
      subtitle: L(
        `Responsável: ${riscar("Aurora V.")} Mata\nAlterado em 21 SET às 22:34 · criado por Aurora`,
        `Responsible: ${riscar("Aurora V.")} Mata\nEdited on 21 SEP at 22:34 · created by Aurora`,
        `Responsable: ${riscar("Aurora V.")} Mata\nEditado el 21 SEP a las 22:34 · creado por Aurora`,
      ) },
    { id: "ev-2206", day: 22, dateLabel: "22 SET", time: "06:30", title: "Portal Sul · C. (entregar cópia)", calendar: "pessoal" },
    { id: "ev-2210", day: 22, dateLabel: "22 SET", time: "10:00", title: "Ensaio das ilusões (Éris)", calendar: "clube" },
    { id: "ev-2214", day: 22, dateLabel: "22 SET", time: "14:00", title: "Prova do vestido (Rory)", calendar: "clube" },
    { id: "ev-2220", day: 22, dateLabel: "22 SET", time: "20:00", title: "Noite da Lua Lilás · Coroação", calendar: "clube", subtitle: "Aurora, Regente" },
    { id: "ev-eclipse", dateLabel: "21 MAR", title: "Eclipse", calendar: "pessoal", yearly: true },
    { id: "ev-lirio", dateLabel: "08 NOV", title: "Lírio, plantar lilás", calendar: "pessoal", yearly: true },
    { id: "ev-nosso", dateLabel: "14 MAI", title: "Nosso dia (S.)", calendar: "pessoal", yearly: true },
    { id: "ev-nina", dateLabel: "03 DEZ", title: "Aniversário da Antonina (Nina)", calendar: "pessoal", yearly: true },
    { id: "ev-cora", dateLabel: "TER E QUI", title: "Consultório da Cora (Nina ajuda)", calendar: "pessoal", yearly: true },
  ],
};
