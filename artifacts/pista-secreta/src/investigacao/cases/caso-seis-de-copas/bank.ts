import type { BankData, Transaction } from "../../types";
import { parseAt } from "./helpers";

/*
 * NOVA (roteiro §10). Horários que o roteiro não traz são valores menores, escolhidos para não colidir com Localização e Mensagens.
 * Saldo e o “ruído cotidiano” (datas) são inventados. Nenhum pagamento prova a identidade de ninguém.
 * Transação trancada: PIN 2204 (dia e mês da morte de Rafa).
 */
const tx = (id: string, time: string, merchant: string, amount: number, method: string, category?: string, details?: Transaction["details"]): Transaction => ({ id, time, merchant, amount, method, category, details });
const FLOR = [{ label: "Mensagem", value: "Para Neuza D. Em memória de Kelly. Sem remetente." }];

const bankBase: BankData = {
  brand: "NOVA", holder: "Daniele Freitas", currency: "BRL", balance: 3184.6,
  days: [
    { id: "b-07nov", label: "07 NOV 2026", transactions: [
      {
        ...tx("t20", "17:52", "Neuza M. Duarte", -600, "PIX"),
        lock: { passcode: "2204", hint: "As senhas são horas e datas que Daniele guardou nas Notas e em outros aplicativos." },
        details: [{ label: "Mensagem", value: "Para a senhora não precisar sair de casa esta semana." }],
      },
      tx("t19", "14:12", "Mercado Express (delivery)", -211.4, "Crédito", "Mercado", [{ label: "Entrega", value: "N. Duarte, Rua das Palmeiras" }]),
    ] },
    { id: "b-06nov", label: "06 NOV 2026", transactions: [tx("t18", "23:35", "Corrida de aplicativo", -22.4, "Crédito", "Transporte"), tx("t17", "09:40", "Resgate de Dados (Tales)", -590, "PIX")] },
    { id: "b-05nov", label: "05 NOV 2026", transactions: [tx("t16", "20:12", "Delivery de comida", -54.9, "Crédito", "Alimentação"), tx("t15", "11:15", "Resgate de Dados (Tales) · sinal", -300, "PIX")] },
    { id: "b-04nov", label: "04 NOV 2026", transactions: [tx("t14", "14:20", "Taxa de cópia de boletim", -24.5, "Débito")] },
    { id: "b-03nov", label: "03 NOV 2026", transactions: [tx("t13", "06:00", "Streaming", -39.9, "Crédito", "Assinatura")] },
    { id: "b-02nov", label: "02 NOV 2026", transactions: [tx("t12", "08:55", "Floricultura Santa Cecília · Flores (Finados)", -120, "Crédito")] },
    { id: "b-01nov", label: "01 NOV 2026", transactions: [tx("t11", "09:30", "Academia", -119, "Débito", "Saúde e bem-estar"), tx("t10", "08:00", "Condomínio", -780, "Débito automático", "Moradia")] },
    { id: "b-28out", label: "28 OUT 2026", transactions: [tx("t09", "16:10", "Buffet Sabor & Festa · Sinal 12/12", -2400, "Crédito")] },
    { id: "b-20out", label: "20 OUT 2026", transactions: [
      tx("t08", "20:05", "Seis de Copas Bar & Vinil · baralho personalizado (brinde do reencontro)", -28, "PIX"),
      tx("t07", "20:01", "Seis de Copas Bar & Vinil · Sinal reencontro 12/12", -1500, "PIX"),
    ] },
    { id: "b-15dez25", label: "15 DEZ 2025", transactions: [tx("t06", "10:00", "Floricultura Santa Cecília", -110, "PIX", undefined, FLOR)] },
    { id: "b-22abr25", label: "22 ABR 2025", transactions: [tx("t05", "18:12", "Priscila Sampaio", -1000, "PIX", undefined, [{ label: "Mensagem", value: "Pra ajudar com o Rafa" }])] },
    { id: "b-15dez24", label: "15 DEZ 2024", transactions: [tx("t04", "10:00", "Floricultura Santa Cecília", -95, "PIX", undefined, FLOR)] },
    { id: "b-15dez23", label: "15 DEZ 2023", transactions: [tx("t03", "10:00", "Floricultura Santa Cecília", -95, "PIX", undefined, FLOR)] },
    { id: "b-15dez22", label: "15 DEZ 2022", transactions: [tx("t02", "10:00", "Floricultura Santa Cecília", -89, "PIX", undefined, FLOR)] },
  ],
};

/* RUÍDO (cotidiano): compras pequenas que não colidem com Localização nem com as mensagens. */
const EXTRA: Record<string, Transaction[]> = {
  "b-07nov": [tx("tx1", "09:25", "Padaria da esquina", -22.1, "Débito", "Alimentação")],
  "b-05nov": [tx("tx2", "17:42", "Farmácia", -63.9, "Débito", "Saúde e bem-estar")],
  "b-04nov": [tx("tx3", "12:35", "Restaurante (almoço)", -47, "Crédito", "Alimentação")],
  "b-03nov": [tx("tx4", "08:20", "Padaria da esquina", -18.4, "Débito", "Alimentação")],
  "b-28out": [tx("tx8", "09:10", "Livraria online", -89.9, "Crédito", "Compras")],
};
const MAIS: { id: string; label: string; transactions: Transaction[] }[] = [
  { id: "b-31out", label: "31 OUT 2026", transactions: [tx("tx5", "11:00", "Supermercado", -143.2, "Débito", "Mercado")] },
  { id: "b-25out", label: "25 OUT 2026", transactions: [tx("tx6", "15:00", "Loja de bolsas · presente", -129, "Crédito")] },
  { id: "b-24out", label: "24 OUT 2026", transactions: [tx("tx7", "21:30", "Cinema", -64, "Crédito", "Lazer")] },
];
export const bank: BankData = {
  ...bankBase,
  days: [
    ...bankBase.days.map((d) => (EXTRA[d.id] ? { ...d, transactions: [...d.transactions, ...EXTRA[d.id]].sort((a, b) => b.time.localeCompare(a.time)) } : d)),
    ...MAIS,
  ].map((d, i) => ({ d, i })).sort((a, c) => parseAt(c.d.label as string) - parseAt(a.d.label as string) || a.i - c.i).map((x) => x.d),
};
