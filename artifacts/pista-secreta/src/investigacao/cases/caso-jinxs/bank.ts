import type { BankData, Transaction } from "../../types";

/*
 * NOVA (roteiro 6.7), moeda: pétalas (P$). O contrato só aceita "BRL" | "RUB". Sem o patch opcional do README,
 * o app cai no formato R$ (funciona, só muda o símbolo). Com o patch, mostra "P$".
 * O roteiro traz só o dia; os horários são valores menores, escolhidos para não colidir com Localização, Mensagens e Fotos.
 * O saldo não consta no roteiro: é a soma líquida dos lançamentos.
 */
const tx = (id: string, time: string, merchant: string, amount: number, method: string, category?: string): Transaction => ({ id, time, merchant, amount, method, category });

export const bank: BankData = {
  brand: "NOVA",
  holder: "Matilde Verdelhan",
  currency: "PETALAS" as unknown as BankData["currency"],
  balance: 3722,
  days: [
    { id: "b-20set", label: "20 SET", transactions: [
      {
        ...tx("t12", "18:10", "Anel solitário de ametista, sob medida", -640, "Crédito", "Joias"),
        lock: { passcode: "1405", hint: "As senhas são datas (dia e mês) que Mata guardou em mais de um lugar do celular." },
        details: [{ label: "Estabelecimento", value: "Ateliê Pedra-Viva" }, { label: "Titular do ateliê", value: "Antonina P." }],
      },
      tx("t11", "16:55", "Gráfica Folha-Viva — 40 cópias (1 página)", -120, "Débito"),
    ] },
    { id: "b-19set", label: "19 SET", transactions: [tx("t10", "17:30", "Cogumelo Torto — Reserva de barrica de hidromel", -120, "PIX")] },
    { id: "b-15set", label: "15 SET", transactions: [tx("t09", "10:05", "Casa das Ervas — Ervas e chás", -31, "PIX")] },
    { id: "b-14set", label: "14 SET", transactions: [tx("t08", "17:10", "Doce Véu — Caixinha da Rainha", -60, "PIX")] },
    { id: "b-11set", label: "11 SET", transactions: [tx("t07", "06:00", "Almanaque Mortal — Assinatura mensal", -19, "Crédito", "Assinatura")] },
    { id: "b-10set", label: "10 SET", transactions: [tx("t06", "11:20", "E. Corvina — Raiz de bruma", -48, "PIX")] },
    { id: "b-07set", label: "07 SET", transactions: [
      tx("t05", "17:40", "Ateliê Pedra-Viva (Antonina P.) — Sinal de encomenda", -200, "PIX"),
      tx("t04", "17:05", "Doce Véu — Caixinha da Rainha", -60, "PIX"),
    ] },
    { id: "b-01set", label: "01 SET", transactions: [
      tx("t03", "08:05", "Aluguel Casa das Raízes", -380, "Débito automático", "Moradia"),
      tx("t02", "08:00", "Conselho da Vila — Salário de Jardineira-Chefe", 2400, "Entrada"),
    ] },
    { id: "b-30ago", label: "30 AGO", transactions: [tx("t01", "11:00", "Aurora V. — Consultoria de jardim do palco", 3000, "Entrada")] },
  ],
};
