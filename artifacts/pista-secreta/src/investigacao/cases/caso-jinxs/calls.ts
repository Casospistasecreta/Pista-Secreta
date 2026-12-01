import type { CallEntry } from "../../types";

/*
 * CHAMADAS (roteiro 6.10), agora um aplicativo próprio ("Recentes"). Mais recentes primeiro.
 * As ligações para Caio e para a Guarda aparecem aqui porque não têm conversa em Mensagens.
 */
export const calls: CallEntry[] = [
  { id: "ch11", at: "22 SET · 08:05", name: "Nina", kind: "missed", count: 2 },
  { id: "ch10", at: "22 SET · 07:45", name: "Hortênsia", kind: "missed" },
  { id: "ch09", at: "22 SET · 07:18", name: "Cora", kind: "missed" },
  { id: "ch08", at: "22 SET · 07:15", name: "Rory", kind: "missed", count: 2 },
  { id: "ch07", at: "22 SET · 07:10", name: "Sibila", kind: "missed", count: 3 },
  { id: "ch06", at: "22 SET · 06:14", name: "Guarda do Véu (emergência)", kind: "outgoing", note: "sem sinal" },
  { id: "ch05", at: "22 SET · 06:12", name: "Caio (fora do Véu)", kind: "outgoing", note: "não completada" },
  { id: "ch04", at: "22 SET · 05:46", name: "Sibila", kind: "outgoing", duration: "00:00:00", note: "sem resposta" },
  { id: "ch03", at: "22 SET · 05:44", name: "Cora", kind: "outgoing", duration: "00:00:00", note: "sem resposta" },
  { id: "ch02", at: "21 SET · 22:45", name: "Sibila", kind: "outgoing", duration: "00:12:08" },
  { id: "ch01", at: "21 SET · 17:55", name: "Rory", kind: "received", duration: "00:04:10" },
];
