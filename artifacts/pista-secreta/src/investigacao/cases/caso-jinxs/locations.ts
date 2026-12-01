import type { LocationDay } from "../../types";

/*
 * LOCALIZAÇÃO (roteiro 6.6). O roteiro traz nomes e horários; as posições no mapa estilizado são relativas
 * (genéricas) e repetem o mesmo ponto para o mesmo lugar. A permanência é calculada dos horários.
 * "fora do Véu" fica no título para o jogador ver quando ela saiu da Vila.
 */
const CASA = { x: 46, y: 56 };
const ROSEIRAL = { x: 30, y: 40 };
const SERRA = { x: 90, y: 14 };
const BOSQUE = { x: 10, y: 16 };
const DOCE = { x: 60, y: 50 };
const ERVAS = { x: 52, y: 34 };
const GRAFICA = { x: 72, y: 62 };
const ATELIE = { x: 66, y: 72 };
const MATRIARCA = { x: 28, y: 70 };
const PRACA = { x: 44, y: 66 };
const TORRE = { x: 56, y: 62 };
const PORTAL = { x: 50, y: 90 };
const FAIXA = { x: 52, y: 97 };

export const locations: LocationDay[] = [
  { id: "l-22set", label: "22 SET", stops: [
    { id: "ls-22-1", time: "05:08", exitTime: "05:20", durationLabel: "12 min", title: "Casa das Raízes", point: CASA },
    { id: "ls-22-2", time: "05:24", exitTime: "05:40", durationLabel: "16 min", title: "Roseiral Lilás", point: ROSEIRAL },
    { id: "ls-22-3", time: "05:48", exitTime: "05:53", durationLabel: "5 min", title: "Casa das Ervas (consultório trancado)", point: ERVAS },
    { id: "ls-22-4", time: "06:02", exitTime: "06:04", durationLabel: "2 min", title: "Praça das Hortênsias", point: PRACA },
    { id: "ls-22-5", time: "06:17", title: "Portal Sul", point: PORTAL },
    { id: "ls-22-6", time: "06:22", exitTime: "07:02", durationLabel: "40 min (parado)", title: "Faixa de guarda, fora do Véu (sinal fraco)", point: FAIXA },
    { id: "ls-22-7", time: "07:02", title: "Sinal perdido", redacted: true, point: FAIXA },
  ] },
  { id: "l-21set", label: "21 SET", stops: [
    { id: "ls-21-1", time: "07:00", title: "Casa das Raízes", point: CASA },
    { id: "ls-21-2", time: "09:00", exitTime: "12:00", durationLabel: "3h", title: "Roseiral Lilás", point: ROSEIRAL },
    { id: "ls-21-3", time: "13:00", title: "Casa das Raízes", point: CASA },
    { id: "ls-21-4", time: "20:10", exitTime: "22:10", durationLabel: "2h", title: "Casa da Matriarca", point: MATRIARCA },
    { id: "ls-21-5", time: "22:10", exitTime: "22:35", durationLabel: "25 min", title: "Praça das Hortênsias", point: PRACA },
    { id: "ls-21-6", time: "22:36", exitTime: "22:40", durationLabel: "4 min", title: "Torre das Chamas (portaria)", point: TORRE },
    { id: "ls-21-7", time: "22:48", title: "Casa das Raízes", point: CASA },
  ] },
  { id: "l-20set", label: "20 SET", stops: [
    { id: "ls-20-1", time: "08:00", exitTime: "14:00", durationLabel: "6h", title: "Roseiral Lilás", point: ROSEIRAL },
    { id: "ls-20-2", time: "16:40", exitTime: "16:58", durationLabel: "18 min", title: "Gráfica Folha-Viva", point: GRAFICA },
    { id: "ls-20-3", time: "17:50", exitTime: "18:20", durationLabel: "30 min", title: "Ateliê Pedra-Viva", point: ATELIE },
    { id: "ls-20-4", time: "18:40", title: "Casa das Raízes", point: CASA },
  ] },
  { id: "l-15set", label: "15 SET", stops: [
    { id: "ls-15-1", time: "07:00", title: "Casa das Raízes", point: CASA },
    { id: "ls-15-2", time: "09:50", exitTime: "10:20", durationLabel: "30 min", title: "Casa das Ervas", point: ERVAS },
    { id: "ls-15-3", time: "11:00", exitTime: "17:00", durationLabel: "6h", title: "Roseiral Lilás", point: ROSEIRAL },
  ] },
  { id: "l-14set", label: "14 SET", stops: [
    { id: "ls-14-1", time: "07:00", title: "Casa das Raízes", point: CASA },
    { id: "ls-14-2", time: "16:00", exitTime: "16:40", durationLabel: "40 min", title: "Bosque Velho, Casa de Corvina (fora do Véu)", point: BOSQUE },
    { id: "ls-14-3", time: "17:02", exitTime: "17:14", durationLabel: "12 min", title: "Doce Véu", point: DOCE },
    { id: "ls-14-4", time: "17:30", title: "Casa das Raízes", point: CASA },
  ] },
  { id: "l-10set", label: "10 SET", stops: [
    { id: "ls-10-1", time: "07:00", title: "Casa das Raízes", point: CASA },
    { id: "ls-10-2", time: "08:00", exitTime: "17:00", durationLabel: "9h", title: "Roseiral Lilás", point: ROSEIRAL },
    { id: "ls-10-3", time: "22:34", exitTime: "23:02", durationLabel: "28 min", title: "Estrada da Serra (fora do Véu)", point: SERRA },
    { id: "ls-10-4", time: "23:30", title: "Casa das Raízes", point: CASA },
  ] },
];
