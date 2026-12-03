import type { CallEntry } from "../../types";

/*
 * CHAMADAS (roteiro 6.10). Mais recentes primeiro. TODAS as ligações têm tempo (atualização do autor, item 2):
 *  - atendidas: duração da conversa;
 *  - perdidas / sem resposta / não completadas: tempo em que o telefone tocou antes de cair.
 * As ligações de 21 SET e 22 SET são as do roteiro; as demais são rotina inventada de acordo com o mundo.
 * Ligações para Caio e Guarda aparecem aqui porque não têm conversa em Mensagens.
 */
export const calls: CallEntry[] = [
  { id: "ch11", at: "22 SET · 08:05", name: "Nina", kind: "missed", count: 2, duration: "00:00:48" },
  { id: "ch10", at: "22 SET · 07:45", name: "Hortênsia", kind: "missed", duration: "00:00:26" },
  { id: "ch09", at: "22 SET · 07:18", name: "Cora", kind: "missed", duration: "00:00:31" },
  { id: "ch08", at: "22 SET · 07:15", name: "Rory", kind: "missed", count: 2, duration: "00:00:52" },
  { id: "ch07", at: "22 SET · 07:10", name: "Sibila", kind: "missed", count: 3, duration: "00:01:14" },
  { id: "ch06", at: "22 SET · 06:14", name: "Guarda do Véu (emergência)", kind: "outgoing", duration: "00:00:07", note: "sem sinal" },
  { id: "ch05", at: "22 SET · 06:12", name: "Caio (fora do Véu)", kind: "outgoing", duration: "00:00:19", note: "não completada" },
  { id: "ch04", at: "22 SET · 05:46", name: "Sibila", kind: "outgoing", duration: "00:00:41", note: "sem resposta, caixa postal" },
  { id: "ch03", at: "22 SET · 05:44", name: "Cora", kind: "outgoing", duration: "00:00:38", note: "sem resposta" },
  { id: "ch02", at: "21 SET · 22:45", name: "Sibila", kind: "outgoing", duration: "00:12:08" },
  { id: "x21c", at: "21 SET · 20:02", name: "Vovó Zélia", kind: "received", duration: "00:03:35" },
  { id: "ch01", at: "21 SET · 17:55", name: "Rory", kind: "received", duration: "00:04:10" },
  { id: "x21b", at: "21 SET · 12:20", name: "Tuco", kind: "outgoing", duration: "00:01:46" },
  { id: "x20b", at: "20 SET · 20:30", name: "Margarida", kind: "received", duration: "00:02:57" },
  { id: "x20a", at: "20 SET · 12:15", name: "Nina", kind: "outgoing", duration: "00:06:22" },
  { id: "x19a", at: "19 SET · 17:05", name: "Orfeu", kind: "outgoing", duration: "00:02:11" },
  { id: "x18a", at: "18 SET · 21:55", name: "Luna", kind: "received", duration: "00:07:48" },
  { id: "x17a", at: "17 SET · 09:30", name: "Vovó Zélia", kind: "outgoing", duration: "00:11:03" },
  { id: "x15a", at: "15 SET · 20:10", name: "Sibila", kind: "received", duration: "00:34:20" },
  { id: "x14a", at: "14 SET · 17:45", name: "Éris", kind: "missed", duration: "00:00:29" },
  { id: "x12a", at: "12 SET · 08:20", name: "Cora", kind: "outgoing", duration: "00:01:08" },
  { id: "x10a", at: "10 SET · 21:50", name: "Caio (fora do Véu)", kind: "received", duration: "00:03:41" },
  { id: "x06a", at: "06 SET · 22:10", name: "Brisa", kind: "received", duration: "00:19:26" },
  { id: "x01a", at: "01 SET · 21:55", name: "Sibila", kind: "outgoing", duration: "00:08:12" },
  { id: "x28a", at: "28 AGO · 21:40", name: "Brisa", kind: "outgoing", duration: "00:05:03" },
];
