import type { FinalAnswerConfig, FinalReport } from "../../types";

/*
 * Formulário final (roteiro seção 9) e epílogo (seção 11).
 * Pontuação: Q1 10 · Q2 10 · Q3 20 · Q4 25 · Q5 15 · Q6 10 · Bônus 10 (máximo 100).
 * Faixas: 90+ Investigadora do Véu · 60–89 Guarda do Véu · abaixo de 60 Cúmplice do Silêncio.
 * Q6 e o bônus valem só com a seleção exatamente certa.
 *
 * BÔNUS REFORMULADO: no roteiro, as 7 opções eram todas "corretas" (bastava marcar tudo). Agora é um descarte de verdade:
 * "quem não tocou na caixinha nem tinha acesso ao veneno". Certas: Luna, Sibila, Caio, Corvina, Orfeu, Hortênsia.
 * Iscas (tocaram a caixa ou tinham a chave do armário, mas não mataram): Dante, Margarida, Brisa, Éris, Cora.
 * Para voltar ao bônus original, troque as opções por: Luna, Dante, Caio, Corvina, Orfeu, Margarida, Hortênsia (todas certas).
 * "Piklike" dos textos de erro foi trocado por "PIKLIKE", o nome do app neste caso.
 */
const completo: FinalReport = {
  title: "Dossiê encerrado — Guarda do Véu",
  subtitle: "Investigadora do Véu · final completo",
  paragraphs: [
    "Na manhã de 22 de setembro, Mata cortou a Rosa de Coroação no lugar de quem a Vila escolhera para ser coroada. A rosa não tinha espinhos. O que a matou foi uma caixa de jujubas, um presente da Rainha para quem era gentil demais para recusar, envenenada por mãos que Mata ensinara a amar a pedra, para punir a líder do Pacto.",
    "Nina foi encontrada na oficina ao fim da tarde, ao lado de uma coroa de cristais lilás, sem resistir à Guarda. Disse apenas: “Era a Rory. Eu juro que era a Rory.”",
    "Aurora foi destituída do Clube e da coroação. Hortênsia renunciou ao cargo de Matriarca. O Conselho abriu inquérito sobre o Eclipse, e as cinco restantes responderão pelo que fizeram e pelo que calaram. Lírio foi enterrada com nome e com um cântico, depois de nove anos de silêncio. A Guarda entregou a Caio a cópia assinada que Mata levava na cesta, e ele a publicou.",
    "A roseira lilás continua no mesmo canteiro, ainda sem espinhos.",
  ],
  closing: "Nota: este é um caso de ficção. Todos os personagens, nomes, lugares e eventos são inventados. Qualquer semelhança com pessoas, lugares ou obras existentes é coincidência.",
};

export const finalAnswer: FinalAnswerConfig = {
  intro: "Reúna suas evidências e responda às perguntas do dossiê. Duas aceitam mais de uma alternativa; há também uma pergunta bônus.",
  report: completo,
  scoring: {
    tiers: [
      { id: "investigadora", label: "Investigadora do Véu", minPoints: 90, report: completo },
      {
        id: "guarda", label: "Guarda do Véu", minPoints: 60,
        report: { title: "Guarda do Véu", subtitle: "Final parcial", paragraphs: ["Você achou as culpadas que a Vila conhecia. A verdadeira mão permaneceu no escuro."] },
      },
      {
        id: "cumplice", label: "Cúmplice do Silêncio", minPoints: 0,
        report: { title: "Cúmplice do Silêncio", subtitle: "Final “versão da Vila”", paragraphs: ["Você aceitou a versão que a Vila queria: a rosa se vingou. A Vila aceitou também. O silêncio continuou."] },
      },
    ],
  },
  questions: [
    {
      id: "q1", prompt: "Como Mata morreu?", points: 10, correctOptionId: "b",
      options: [
        { id: "a", text: "Cortou-se no espinho da Rosa-Lírio" },
        { id: "b", text: "Comeu jujubas de violeta envenenadas da Caixinha da Rainha" },
        { id: "c", text: "Foi envenenada na bebida que tomou na véspera" },
        { id: "d", text: "Foi atacada por uma bruxa de fora no Portal Sul" },
      ],
      feedback: { wrongByOption: { a: "Releia o diário de cultivo e o laudo. A rosa de Mata nunca feriu ninguém, e o corpo não tem ferida." } },
    },
    {
      id: "q2", prompt: "De onde veio o veneno?", points: 10, correctOptionId: "b",
      options: [
        { id: "a", text: "Foi comprado de Madame Corvina" },
        { id: "b", text: "Foi roubado do armário de Cora" },
        { id: "c", text: "Foi preparado por Sibila" },
        { id: "d", text: "Foi fabricado pela própria Mata" },
      ],
      feedback: { wrongByOption: { a: "Corvina não vendeu. Releia a mensagem de 20 SET." } },
    },
    {
      id: "q3", prompt: "Quem era o alvo real?", points: 20, correctOptionId: "b",
      options: [
        { id: "a", text: "Mata" },
        { id: "b", text: "Aurora" },
        { id: "c", text: "Sibila" },
        { id: "d", text: "Hortênsia" },
      ],
      feedback: {
        correct: "Mata morreu no lugar de quem a Vila escolhera para ser coroada.",
        wrongByOption: { a: "Você aceitou a versão da Vila. Releia a Agenda de 22 SET e a conversa de 21 SET entre 22h12 e 22h37." },
      },
    },
    {
      id: "q4", prompt: "Quem envenenou a caixinha?", points: 25, correctOptionId: "c",
      options: [
        { id: "a", text: "Aurora" },
        { id: "b", text: "Cora" },
        { id: "c", text: "Nina" },
        { id: "d", text: "Luna" },
        { id: "e", text: "Brisa" },
        { id: "f", text: "Éris" },
        { id: "g", text: "Margarida" },
        { id: "h", text: "Caio" },
      ],
      feedback: {
        wrongByOption: {
          a: "A acusação é fácil, mas era a caixinha dela. Abra o registro da Torre das Chamas e veja quem tocou a caixa antes de qualquer outra pessoa.",
          d: "Luna era a escala da semana. Quem pediu para trocar?",
          g: "A caixa saiu lacrada da Doce Véu. Releia a mensagem de 21 SET às 17h28 e o registro da portaria.",
        },
      },
    },
    {
      id: "q5", prompt: "Qual foi o motivo?", points: 15, correctOptionId: "c",
      options: [
        { id: "a", text: "Silenciar a fonte do vazamento" },
        { id: "b", text: "Ciúme por causa de Dante" },
        { id: "c", text: "Vingança pela morte de Lírio, contra a líder do Pacto" },
        { id: "d", text: "Poder no Conselho" },
      ],
      feedback: { wrongByOption: { a: "Mata não era o alvo. Leia a carta e o Pixie de 01 SET." } },
    },
    {
      id: "q6", prompt: "Quem participou do Pacto do Silêncio, nove anos atrás, além de Mata?", type: "multiple", points: 10,
      correctOptionIds: ["aurora", "sibila", "brisa", "cora", "eris"],
      options: [
        { id: "aurora", text: "Aurora" },
        { id: "sibila", text: "Sibila" },
        { id: "brisa", text: "Brisa" },
        { id: "cora", text: "Cora" },
        { id: "eris", text: "Éris" },
        { id: "luna", text: "Luna" },
        { id: "nina", text: "Nina" },
        { id: "hortensia", text: "Hortênsia" },
      ],
    },
    {
      id: "bonus", prompt: "Bônus (opcional): descarte. Marque quem NÃO tocou na caixinha nem tinha acesso ao veneno antes de Mata.", type: "multiple", bonus: true, points: 10,
      correctOptionIds: ["luna", "sibila", "caio", "corvina", "orfeu", "hortensia"],
      options: [
        { id: "luna", text: "Luna" },
        { id: "dante", text: "Dante" },
        { id: "sibila", text: "Sibila" },
        { id: "caio", text: "Caio" },
        { id: "margarida", text: "Margarida" },
        { id: "corvina", text: "Corvina" },
        { id: "brisa", text: "Brisa" },
        { id: "orfeu", text: "Orfeu" },
        { id: "eris", text: "Éris" },
        { id: "hortensia", text: "Hortênsia" },
        { id: "cora", text: "Cora" },
      ],
    },
  ],
};
