import type { LocationDay } from "../../types";

/*
 * LOCALIZAÇÃO (roteiro §9). Registros imperfeitos; GPS não é prova absoluta. Posições no mapa são relativas e repetem o mesmo ponto
 * para o mesmo lugar. Não há número de rua. AJUSTE: em 02 NOV a floricultura vem ANTES do cemitério (as flores foram compradas para levar).
 */
const CASA = { x: 50, y: 52 };
const PRACA = { x: 33, y: 36 };
const PALMEIRAS = { x: 29, y: 43 };
const DELEGACIA = { x: 63, y: 30 };
const DADOS = { x: 72, y: 20 };
const CEMITERIO = { x: 14, y: 80 };
const FLORICULTURA = { x: 45, y: 47 };
const GALPAO = { x: 90, y: 62 };
const PRODUTORA = { x: 60, y: 58 };
const CENTRAL = { x: 58, y: 34 };
const RUA_SC = { x: 41, y: 45 };

export const locations: LocationDay[] = [
  { id: "l-07nov", label: "07 NOV 2026", stops: [
    { id: "ls-0711", time: "09:00", title: "Residência", point: CASA },
    { id: "ls-0712", time: "14:10", exitTime: "15:05", durationLabel: "55 min", title: "Rua das Palmeiras", point: PALMEIRAS },
    { id: "ls-0713", time: "18:42", title: "Região da Praça Rotary", point: PRACA },
    { id: "ls-0714", time: "19:16", title: "Localização desativada", redacted: true, point: PRACA },
  ] },
  { id: "l-06nov", label: "06 NOV 2026", stops: [
    { id: "ls-0611", time: "19:00", title: "Residência", point: CASA },
    { id: "ls-0612", time: "21:14", title: "Rua em Santa Cecília", point: RUA_SC },
    { id: "ls-0613", time: "22:03", exitTime: "23:20", durationLabel: "1h17", title: "Praça Rotary", point: PRACA },
    { id: "ls-0614", time: "23:36", title: "Residência", point: CASA },
  ] },
  { id: "l-05nov", label: "05 NOV 2026", stops: [
    { id: "ls-0511", time: "09:00", title: "Residência", point: CASA },
    { id: "ls-0512", time: "15:02", exitTime: "15:30", durationLabel: "28 min", title: "Resgate de Dados (centro)", point: DADOS },
    { id: "ls-0513", time: "16:00", title: "Residência", point: CASA },
  ] },
  { id: "l-04nov", label: "04 NOV 2026", stops: [
    { id: "ls-0411", time: "09:00", title: "Residência", point: CASA },
    { id: "ls-0412", time: "14:05", exitTime: "15:20", durationLabel: "1h15", title: "Delegacia (arquivo)", point: DELEGACIA },
    { id: "ls-0413", time: "16:10", title: "Residência", point: CASA },
  ] },
  { id: "l-03nov", label: "03 NOV 2026", stops: [
    { id: "ls-0311", time: "10:18", exitTime: "11:20", durationLabel: "1h02", title: "Praça Rotary", point: PRACA },
    { id: "ls-0312", time: "11:42", exitTime: "12:20", durationLabel: "38 min", title: "Rua das Palmeiras", point: PALMEIRAS },
    { id: "ls-0313", time: "12:50", title: "Residência", point: CASA },
  ] },
  { id: "l-02nov", label: "02 NOV 2026", stops: [
    { id: "ls-0211", time: "08:30", title: "Residência", point: CASA },
    { id: "ls-0212", time: "08:50", exitTime: "09:05", durationLabel: "15 min", title: "Floricultura Santa Cecília", point: FLORICULTURA },
    { id: "ls-0213", time: "09:40", exitTime: "10:55", durationLabel: "1h15", title: "Cemitério Parque das Acácias", point: CEMITERIO },
    { id: "ls-0214", time: "12:10", title: "Residência", point: CASA },
  ] },
  { id: "l-22abr", label: "22 ABR 2025", stops: [
    { id: "ls-2211", time: "09:10", title: "Residência", point: CASA },
    { id: "ls-2212", time: "11:30", exitTime: "14:00", durationLabel: "2h30", title: "Produtora (Marina)", point: PRODUTORA },
    { id: "ls-2213", time: "14:32", exitTime: "16:05", durationLabel: "1h33", title: "Galpão Aurora, Zona Leste", point: GALPAO },
    { id: "ls-2214", time: "17:40", title: "Residência", point: CASA },
  ] },
  { id: "l-10dez", label: "10 DEZ 2024", stops: [
    { id: "ls-1011", time: "08:42", title: "Residência", point: CASA },
    { id: "ls-1012", time: "12:18", exitTime: "14:05", durationLabel: "1h47", title: "Região central", point: CENTRAL },
    { id: "ls-1013", time: "20:16", title: "Residência", point: CASA },
  ] },
];
