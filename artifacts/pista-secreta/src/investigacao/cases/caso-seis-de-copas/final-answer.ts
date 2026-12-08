import type { FinalAnswerConfig, FinalReport } from "../../types";
import { FINAL_B } from "./helpers";

/*
 * Formulário final (roteiro §16 + adendo v1.1 §18.6) e epílogo.
 * Pontuação: Q1 10 · Q2 25 · Q3 10 · Q3b 10 · Q4 15 · Q5 15 · Q6 15 · Bônus 10 (máximo 110).
 * Faixas: 100+ A Última Rodada · 70–99 Quase Lá · abaixo de 70 Versão da Internet.
 * Q5 e o bônus valem só com a seleção exatamente certa. AJUSTE: a 3ª opção da Q5 foi reescrita (o roteiro misturava
 * “principalmente o final” com o fato de Gilberto não saber do carro).
 */
const FICCAO = "Nota: este é um caso de ficção. Nomes, fatos e lugares são fictícios; qualquer semelhança é coincidência.";

const completo: FinalReport = {
  title: "A última rodada",
  subtitle: "Final completo",
  paragraphs: [
    "Vinte anos atrás, sete pessoas saíram de um bar com histórias diferentes para contar. Uma não voltou para casa. As outras combinaram o silêncio, e o silêncio protegeu quem estava ao volante. Durante muito tempo a história ficou enterrada. Mas alguém cuidou de que ela voltasse com outro rosto, o de um rapaz humilhado que a internet adorou odiar.",
    "Marcelo morreu. Rafael morreu. Gilberto foi acusado por centenas de desconhecidos. Você encontrou quem estava por trás do nome Seis de Copas. E sabe onde Daniele escolheu esperar: na casa de quem ela mais devia uma verdade. Dona Neuza abriu a porta antes de ela bater. Havia vinte anos que esperava alguém contar.",
    "Não havia seis. Havia um homem, um baralho e muito medo.",
    "Resultado da investigação · Motorista: Otávio “Tavinho” Monteiro · Perfil: ele mesmo · Vítimas: Kelly, Marcelo, Rafael · Inocentado: Gilberto Felix · Sobreviventes: Larissa, Cecília · Daniele: viva, com Dona Neuza.",
    "A última rodada nunca termina, mas esta acabou.",
    ...(FINAL_B ? ["Notificação no PIKLIKE · @seisdecopas · 09 NOV 2026 · 03:12 · carta 6♥, “4/6”: “Ainda falta gente na mesa.”"] : []),
  ],
  closing: FICCAO,
};

export const finalAnswer: FinalAnswerConfig = {
  intro: "Reúna suas evidências e responda às perguntas do dossiê. Uma delas aceita mais de uma alternativa; há também uma pergunta bônus. Lembre: culpa, responsabilidade, motivo e prova não são a mesma coisa.",
  report: completo,
  scoring: {
    tiers: [
      { id: "ultima-rodada", label: "A Última Rodada", minPoints: 100, report: completo },
      { id: "quase-la", label: "Quase Lá", minPoints: 70, report: { title: "Quase lá", subtitle: "Final parcial", paragraphs: ["Você achou o motorista, mas não o rosto por trás do perfil.", FICCAO] } },
      { id: "internet", label: "Versão da Internet", minPoints: 0, report: { title: "Versão da Internet", subtitle: "Final “o fórum acertou”", paragraphs: ["Você escolheu o culpado que o fórum escolheu. Enquanto isso, a mesa grande do bar ficou reservada para o dia 12.", FICCAO] } },
    ],
  },
  questions: [
    { id: "q1", prompt: "O que aconteceu com Kelly na madrugada de 16/12/2006?", points: 10, correctOptionId: "c",
      options: [
        { id: "a", text: "Foi atropelada por Gilberto" },
        { id: "b", text: "Caiu sozinha ao voltar do bar" },
        { id: "c", text: "Foi atropelada por um carro que fugiu, depois de sair humilhada de uma festa que os colegas esconderam da polícia" },
        { id: "d", text: "Morreu em casa depois do bar" },
      ] },
    { id: "q2", prompt: "Quem dirigia o carro?", points: 25, correctOptionId: "d",
      options: [
        { id: "a", text: "Gilberto Felix" }, { id: "b", text: "Marcelo Diogo" }, { id: "c", text: "Rafael Sampaio" },
        { id: "d", text: "Otávio “Tavinho” Monteiro" }, { id: "e", text: "O pai de Larissa" },
      ],
      feedback: {
        correct: "O carro tinha um leão no vidro e um dono que você já tinha conhecido.",
        wrongByOption: { a: "Você acreditou no suspeito do fórum. Compare os horários e o que o perfil sabia." },
      } },
    { id: "q3", prompt: "Quem é Seis de Copas?", points: 10, correctOptionId: "d",
      options: [{ id: "a", text: "Gilberto" }, { id: "b", text: "Cecília" }, { id: "c", text: "Larissa" }, { id: "d", text: "Tavinho" }],
      feedback: { wrongByOption: { a: "Você acreditou no suspeito do fórum. Compare os horários e o que o perfil sabia." } } },
    { id: "q3b", prompt: "O Seis de Copas é um serial killer com seis vítimas planejadas?", points: 10, correctOptionId: "d",
      options: [
        { id: "a", text: "Sim, a terceira é Daniele e depois vem Cecília e Larissa" },
        { id: "b", text: "Sim, mas o assassino é Gilberto" },
        { id: "c", text: "São dois assassinos trabalhando juntos" },
        { id: "d", text: "Não: são dois assassinatos com motivo prático, e a “série” é uma encenação para esconder o atropelamento e culpar Gilberto" },
      ] },
    { id: "q4", prompt: "O que liga as mortes de Marcelo e Rafael?", points: 15, correctOptionId: "c",
      options: [
        { id: "a", text: "Um processo médico antigo" },
        { id: "b", text: "A mesma dívida com o mesmo credor" },
        { id: "c", text: "Ambos sabiam ou guardavam o que a câmera registrou depois da brincadeira" },
        { id: "d", text: "Foram atacados por uma multidão da internet" },
      ] },
    { id: "q5", prompt: "Quais evidências inocentam Gilberto? (marque todas as corretas)", type: "multiple", points: 15,
      correctOptionIds: ["plantoes", "distancia", "oposto"],
      options: [
        { id: "plantoes", text: "Os plantões em Osasco nas três datas" },
        { id: "distancia", text: "O perfil estava “a 1 km” de Dani enquanto ele estava a 15 km" },
        { id: "oposto", text: "Ele saiu a pé, na direção oposta, antes do atropelamento, e nunca soube do carro nem do que a câmera registrou depois" },
        { id: "tecnico", text: "Ele é técnico de enfermagem" },
        { id: "privado", text: "O Piklike dele é privado" },
      ] },
    { id: "q6", prompt: "Onde está Daniele?", points: 15, correctOptionId: "d",
      options: [
        { id: "a", text: "Em Lisboa, com Larissa" }, { id: "b", text: "No bar Seis de Copas" }, { id: "c", text: "Num abrigo temporário" },
        { id: "d", text: "Na casa de Dona Neuza, mãe de Kelly, no prédio de frente para a Praça Rotary" },
      ] },
    { id: "bonus", prompt: "Bônus (opcional): marque quais “vítimas” do mito do Seis de Copas são falsas.", type: "multiple", bonus: true, points: 10,
      correctOptionIds: ["renan", "helena"],
      options: [
        { id: "renan", text: "Renan Aguiar (2019)" }, { id: "helena", text: "Helena Brito (2021)" },
        { id: "marcelo", text: "Marcelo Diogo" }, { id: "rafael", text: "Rafael Sampaio" },
      ] },
  ],
};
