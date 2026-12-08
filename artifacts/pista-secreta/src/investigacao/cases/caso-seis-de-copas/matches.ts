import type { MatchesData } from "../../types";
import { anexo, asset, dani, ordenar, photo, them } from "./helpers";
import { extraMatchMessages, novosMatches } from "./ruido-matches";

/*
 * MATCHES (roteiro §7). Dani usa o app de forma comum; a maioria das conversas é banal.
 * Sixx = perfil falso do Seis de Copas (13 OUT 2025, 01:32). Distâncias/cidades que o roteiro não traz são valores menores.
 * Observação sobre a imagem 0401: o néon “PAS” aparece legível (não espelhado). A pista continua valendo (letras de COPAS).
 */
const m = (id: string, file: string) => photo(`mp-${id}`, `matches/${file}.webp`);

const base: MatchesData = {
  appName: "MATCHES",
  profile: { name: "Daniele", age: 38, avatarSeed: "danifreitas" },
  matches: [
    {
      id: "mt-sixx", name: "Sixx", age: 39, distanceKm: 1, distanceLabel: "a 1 km de você", city: "São Paulo",
      bio: "Algumas histórias não terminam quando a festa acaba.", interests: ["Vinil", "Uísque", "Madrugada"], matchedAt: "13 OUT 2025",
      details: [{ label: "Última atividade", value: "13 OUT 2025 · 02:21" }, { label: "Match desfeito por Daniele", value: "14 OUT 2025" }],
      photos: [m("0401", "0401"), m("0402", "0402"), m("0403", "0403")],
      messages: [
        them("sx01", "13 OUT 2025 · 01:32", "Você ainda bebe cerveja ou virou gente grande?"),
        dani("sx02", "13 OUT 2025 · 01:50", "Quem é você?"),
        them("sx03", "13 OUT 2025 · 02:05", "Alguém que lembra de você. Você sempre foi a que escutava. Sabia que, no tarô, o seis de copas é a carta de quem volta para acertar o que ficou para trás?"),
        dani("sx04", "13 OUT 2025 · 02:10", "Isso é piada?"),
        them("sx05", "13 OUT 2025 · 02:14", "Piada foi o que a gente fez em 2006."),
        dani("sx06", "13 OUT 2025 · 02:20", "Não vou continuar essa conversa."),
        them("sx07", "13 OUT 2025 · 02:21", "Tudo bem. Eu espero. Rodada por rodada."),
      ],
    },
    {
      id: "mt-hugo", name: "Hugo", age: 39, distanceKm: 95, city: "Campinas",
      bio: "Detetive de sofá. Se você gosta de teorias, ganhou meu coração.", interests: ["Podcasts", "Casos frios", "Corrida"], matchedAt: "20 MAI 2025",
      photos: [m("0404", "0404"), m("0404b", "0404b")],
      messages: [
        them("hu01", "20 MAI 2025 · 21:14", "Vi que você é de Santa Cecília. Você acompanha o caso do perfil Seis de Copas? Tá bombando no fórum."),
        dani("hu02", "20 MAI 2025 · 21:20", "Que caso?"),
        anexo("hu03", "them", "20 MAI 2025 · 21:25", "fotos/print-20250520-2125.webp", "PRINT_20250520_2125", "Dois mortos em quatro meses, mesma escola, e um perfil que manda indireta pras famílias. Olha o tópico."),
        dani("hu04", "20 MAI 2025 · 21:31", "Esses dois eram meus amigos."),
        them("hu05", "20 MAI 2025 · 21:32", "Meu Deus. Desculpa, eu não sabia."),
        anexo("hu06", "them", "11 JUN 2025 · 22:10", "fotos/print-20250611-2210.webp", "PRINT_20250611_2210", "O fórum agora diz que o Seis de Copas já matou antes: Renan Aguiar, 2019, queda de escada, seis de copas na carteira. 71 respostas."),
        dani("hu07", "11 JUN 2025 · 22:36", "Quem postou isso?"),
        them("hu08", "11 JUN 2025 · 22:40", "A conta @seisdecopas, num comentário que apagou depois."),
        them("hu09", "11 JUN 2025 · 22:58", "Calma. O Renan era vizinho do meu tio em Campinas. Foi acidente. A carta era brinde de pizzaria."),
        anexo("hu10", "them", "22 JUL 2025 · 23:47", "fotos/print-20250722-2347.webp", "PRINT_20250722_2347", "Agora é a Helena Brito, Santos, 2021, afogamento. Tinha um baralho de tarô na bolsa, com o seis de copas por cima."),
        dani("hu11", "22 JUL 2025 · 23:52", "Ela era taróloga?"),
        them("hu12", "22 JUL 2025 · 23:55", "Era. Mas o fórum surtou."),
        anexo("hu13", "them", "02 SET 2025 · 09:15", "fotos/print-20250902-0905.webp", "PRINT_20250902_0905", "Dia dos 133 dias. Nada aconteceu. O pessoal tá decepcionado, sério."),
        dani("hu14", "02 SET 2025 · 09:20", "Você tá ouvindo o que fala?"),
        them("hu15", "02 SET 2025 · 09:22", "Foi mal. Hábito de podcast."),
        them("hu16", "03 OUT 2025 · 22:05", "O fórum achou um suspeito: um tal Gilberto F., técnico de enfermagem. Estão marcando o cara em tudo."),
        dani("hu17", "03 OUT 2025 · 22:10", "Isso é perigoso. E se não for ele?"),
        them("hu18", "03 OUT 2025 · 22:12", "Rs, na internet ninguém é inocente."),
        dani("hu19", "03 OUT 2025 · 22:20", "Boa noite, Hugo."),
      ],
    },
    {
      id: "mt-renato", name: "Renato", age: 41, distanceKm: 6, city: "São Paulo",
      bio: "Construir um prédio é fácil. Eu quero é construir uma relação.", interests: ["Fórmula 1", "Santos FC", "Latte"], matchedAt: "02 SET 2026",
      photos: [m("0405a", "0405a"), m("0405b", "0405b"), m("0405c", "0405c")],
      messages: [
        them("re01", "02 SET 2026 · 20:10", "Café sábado?"),
        dani("re02", "02 SET 2026 · 20:31", "Semana de evento, só depois do dia 15."),
        them("re03", "02 SET 2026 · 20:33", "Dia 16 então 😄"),
      ],
    },
    {
      id: "mt-dudu", name: "Dudu", age: 35, distanceKm: 4, city: "São Paulo",
      bio: "Não sei escrever bio, mas posso roubar seu coração.", interests: ["Comédia", "Quadrinhos"], matchedAt: "11 AGO 2026",
      photos: [m("0406a", "0406a"), m("0406b", "0406b"), m("0406c", "0406c")],
      messages: [
        them("du01", "11 AGO 2026 · 19:50", "Sou mais engraçado pessoalmente, juro."),
        dani("du02", "11 AGO 2026 · 20:12", "meh."),
      ],
    },
    {
      id: "mt-mariana", name: "Mariana", age: 28, distanceKm: 8, city: "São Paulo",
      bio: "Professora de Pilates e Personal a fim de exercitar em dupla rs.", interests: ["Pilates", "Café", "Ar livre"], matchedAt: "11 SET 2025",
      photos: [m("0407a", "0407a"), m("0407b", "0407b"), m("0407c", "0407c"), m("0407d", "0407d")],
      messages: [
        them("ma01", "11 SET 2025 · 09:32", "Nossa quem é essa princesa linda? Prazer em conhecê-la"),
        dani("ma02", "11 SET 2025 · 10:50", "Eu linda? Olha quem fala."),
        them("ma03", "11 SET 2025 · 11:05", "Somos duas lindas princesas então. Está livre esse fim de semana? Para nos conhecermos melhor e fofocarmos sobre nossos reinos"),
        dani("ma04", "11 SET 2025 · 11:10", "Não vou poder, vou estar ocupada. Sem contar que acabei de sair de uma relação, ainda está meio cedo para mim"),
        them("ma05", "11 SET 2025 · 11:14", "É uma pena, quando mudar de ideia me dá um toque. Bjos."),
      ],
    },
  ],
};
void asset;

/* Mescla o ruído (ruido-matches.ts): conversas extras nos perfis comuns e dois matches novos ao fim. */
export const matches: MatchesData = {
  ...base,
  matches: [...base.matches.map((m) => (extraMatchMessages[m.id] ? { ...m, messages: ordenar(m.messages ?? [], extraMatchMessages[m.id]) } : m)), ...novosMatches],
};
