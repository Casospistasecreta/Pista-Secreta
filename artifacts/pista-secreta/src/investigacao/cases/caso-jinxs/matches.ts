import type { MatchesData } from "../../types";
import { mata, photo, them } from "./helpers";

/*
 * MATCHES (roteiro 6.4), "modo discreto". Distâncias (exceto Caio, que é de fora do Véu) e cidade são valores
 * menores acrescentados para o layout. As duas fotos 0210 (Piklike) e 0404 (Matches) do Caio são o mesmo arquivo, por escolha do autor.
 * O recibo "[Entregue, lida 06h31]" da mensagem das 06h09 aparece no horário.
 */
const m = (id: string, file: string) => photo(`mp-${id}`, `matches/${file}.webp`);

export const matches: MatchesData = {
  appName: "MATCHES",
  profile: { name: "Mata", age: 28, avatarSeed: "mata" },
  matches: [
    {
      id: "mt-caio", name: "Caio B.", age: 29, distanceKm: 12, distanceLabel: "fora do Véu", city: "Alvorada do Vale",
      bio: "Caçador de histórias mal contadas. Procuro quem saiba ouvir (e contar).",
      interests: ["Podcast", "Montanha", "Café"], matchedAt: "22 AGO",
      details: [
        { label: "Usuário", value: "humano" },
        { label: "Localização", value: "fora do Véu · Alvorada do Vale" },
        { label: "Modo", value: "discreto (não oficial)" },
      ],
      photos: [m("0401", "0401"), m("0402", "0402"), m("0403", "0403"), m("0404", "0404")],
      messages: [
        them("cm01", "22 AGO · 21:10", "Oi. Vi que você está perto da Estrada da Serra. Posso te fazer uma pergunta estranha?"),
        mata("cm02", "22 AGO · 21:20", "Depende. Quão estranha?"),
        them("cm03", "22 AGO · 21:25", "Meu irmão, Davi, sumiu há nove anos na Estrada da Serra, em 21 de março. Dizia que ia buscar a namorada. Ninguém nunca soube quem ela era."),
        mata("cm04", "22 AGO · 22:00", "Eu sei quem ela era."),
        them("cm05", "22 AGO · 22:01", "Sério?"),
        mata("cm06", "22 AGO · 22:10", "Não posso falar aqui. Podemos nos encontrar? No portão velho da Estrada da Serra."),
        them("cm07", "11 SET · 00:10", "Ainda estou processando. Ela se chamava Lírio?"),
        mata("cm08", "11 SET · 00:12", "Se chamava. Eu vou te entregar tudo por escrito. Depois da Lua Lilás."),
        them("cm09", "11 SET · 00:13", "Lua Lilás? Pelo amor, onde você vive?"),
        mata("cm10", "11 SET · 00:15", "Em lugar nenhum que você ache no mapa. 💜"),
        them("cm11", "21 SET · 22:40", "Amanhã 6h30, portão velho, como combinamos. Levo café."),
        mata("cm12", "21 SET · 22:44", "Vou levar tudo. Uma cópia assinada. 💜"),
        them("cm13", "21 SET · 22:45", "Obrigado. Pelo meu irmão."),
        mata("cm14", "22 SET · 06:09 · entregue, lida 06:31", "caio veneno portal rapido"),
        them("cm15", "22 SET · 06:31", "Cheguei. Cadê você?"),
        them("cm16", "22 SET · 06:40", "Mata? Li sua mensagem. Estou entrando na estrada. Aguenta."),
        them("cm17", "22 SET · 06:44", "Tem gente do seu lado do portão. Vou sair. Perdão."),
        them("cm18", "22 SET · 06:52", "Mata, por favor."),
      ],
    },
    {
      id: "mt-theo", name: "Théo", age: 31, distanceKm: 3, city: "Vila",
      bio: "Elfo cartógrafo. Mapeio o que não está nos mapas.", interests: ["Mapas", "Chá", "Silêncio"], matchedAt: "15 SET",
      photos: [m("0405", "0405"), m("0406", "0406"), m("0407", "0407")],
      messages: [
        them("tm01", "15 SET · 12:20", "Vai à Lua Lilás? Posso ser seu acompanhante."),
        mata("tm02", "15 SET · 12:40", "Obrigada, mas já tenho alguém. 💜"),
        them("tm03", "15 SET · 12:41", "Sibila?"),
        mata("tm04", "15 SET · 12:50", "Quem te contou?"),
        them("tm05", "15 SET · 12:51", "Mapeio coisas. 😉"),
      ],
    },
    {
      id: "mt-lyra", name: "Lyra", age: 26, distanceKm: 2, city: "Rio Serenata",
      bio: "Ninfa do Rio Serenata. Troco histórias por hidromel.", interests: ["Rio", "Hidromel", "Risada"], matchedAt: "08 SET",
      photos: [m("0408", "0408"), m("0409", "0409"), m("0410", "0410")],
      messages: [
        them("ly01", "08 SET · 17:02", "Que tal um chá hoje?"),
        mata("ly02", "08 SET · 17:30", "Obrigada, mas estou resolvendo umas coisas."),
        them("ly03", "08 SET · 17:31", "Quando resolver, me chama. 🌊"),
      ],
    },
    {
      id: "mt-dario", name: "Dario", age: 35, distanceKm: 4, city: "Vila",
      bio: "DJ da Lua Lilás (sim, eu que toco).", interests: ["Festas", "Música", "Cogumelos"], matchedAt: "18 SET",
      photos: [m("0411", "0411"), m("0412", "0412")],
      messages: [
        them("da01", "18 SET · 21:10", "Vou tocar sua música favorita na festa. Qual é?"),
        mata("da02", "18 SET · 21:33", "A que eu cantarolo no jardim. Você descobre."),
      ],
    },
  ],
};
