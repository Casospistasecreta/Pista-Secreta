import type { CalendarData } from "../../types";

/*
 * AGENDA (roteiro §12, opcional; incluída). Novembro de 2026 (dia 1 = domingo). O dia em destaque do widget é 07 (último dia de Daniele).
 * Eventos de dezembro e o anual (15 DEZ) ficam sem `day`, como a Agenda do Caso 007.
 */
export const calendar: CalendarData = {
  month: { label: "Novembro", startWeekday: 0, days: 30 },
  todayDay: 9,
  featuredDay: 7,
  featuredLabel: "Último dia de Daniele",
  calendars: [{ id: "pessoal", name: "Pessoal", color: "#7fd1a8" }, { id: "reencontro", name: "Reencontro", color: "#e0a458" }],
  events: [
    { id: "ev-0211", day: 2, dateLabel: "02 NOV", title: "Finados — flores Rafa e Marcelo", calendar: "pessoal" },
    { id: "ev-0310", day: 3, dateLabel: "03 NOV", time: "10:00", title: "Praça Rotary", calendar: "pessoal" },
    { id: "ev-0311", day: 3, dateLabel: "03 NOV", time: "11:30", title: "Visitar Dona Neuza", calendar: "pessoal" },
    { id: "ev-0414", day: 4, dateLabel: "04 NOV", time: "14:00", title: "Delegacia, cópia do BO", calendar: "pessoal" },
    { id: "ev-0515", day: 5, dateLabel: "05 NOV", time: "15:00", title: "Resgate de Dados", calendar: "pessoal" },
    { id: "ev-0714", day: 7, dateLabel: "07 NOV", time: "14:00", title: "Dona Neuza (levar mercado)", calendar: "pessoal" },
    { id: "ev-0812", day: 8, dateLabel: "08 NOV", title: "Revisar lista de equipamento", calendar: "pessoal" },
    { id: "ev-1210", day: 12, dateLabel: "12 NOV", time: "10:00", title: "Dentista · Dra. Paula", calendar: "pessoal" },
    { id: "ev-1214", day: 12, dateLabel: "12 NOV", time: "14:00", title: "Reunião com Marina (remarcada)", calendar: "pessoal" },
    { id: "ev-1409", day: 14, dateLabel: "14 NOV", time: "09:00", title: "Aula no Studio Corpo", calendar: "pessoal" },
    { id: "ev-1420", day: 14, dateLabel: "14 NOV", time: "20:00", title: "Festa dos 40 da Lu", calendar: "pessoal" },
    { id: "ev-1515", day: 15, dateLabel: "15 NOV", title: "Prazo: confirmação dos convidados", calendar: "reencontro" },
    { id: "ev-1819", day: 18, dateLabel: "18 NOV", time: "19:30", title: "Assembleia do condomínio", calendar: "pessoal" },
    { id: "ev-1212", dateLabel: "12 DEZ", time: "20:00", title: "Reencontro, Seis de Copas", calendar: "reencontro" },
    { id: "ev-1215", dateLabel: "15 DEZ", title: "Flores para Dona Neuza (anual)", calendar: "pessoal", yearly: true },
    { id: "ev-1216", dateLabel: "16 DEZ", time: "01:22", title: "Kelly, 20 anos", calendar: "pessoal" },
  ],
};
