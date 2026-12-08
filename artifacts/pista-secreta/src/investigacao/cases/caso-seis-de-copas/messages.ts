import type { Conversation } from "../../types";
import { anexo, asset, dani, grupo, ordenar, sistema, them } from "./helpers";
import { conversasRuido, extraGrupo, extraMae, extraMarina, extraTavinho } from "./ruido-mensagens";

/*
 * MENSAGENS (roteiro §5). Formato do horário: “14 OUT 2024 · 21:02”.
 * [Entregue] (recebida e nunca lida) = contador `unread`. O grupo traz o autor no início do texto.
 * E-mails (Tales e “para mim mesma”) são conversas com o prefixo “✉”, como manda o roteiro (só os apps base).
 * AJUSTE: Rafa não diz mais que o perfil de Gilberto “é fechado” (22:01): o @gf.elix aparece aberto no Piklike.
 */

const grupo2006: Conversation = {
  id: "c-turma", person: { id: "p-turma", name: "Turma 2006 🥂 20 anos", avatarSeed: "turma", avatarSrc: asset("mensagens/0101.webp"), subtitle: "Grupo criado por Rafa · 14 OUT 2024" },
  preview: "Caio: Alguém falou com a Dani?", time: "08 NOV", unread: 2,
  messages: [
    grupo("g01", "14 OUT 2024 · 21:02", "Rafa", "Criei o grupo oficial dos 20 anos da turma 2006!! Reencontro em dezembro de 2026. Eu sei que falta, mas sou produtor, me adianto rs"),
    grupo("g02", "14 OUT 2024 · 21:10", "Bia", "AMEI 😭 conta comigo"),
    grupo("g03", "14 OUT 2024 · 21:14", "Caio", "Quem banca o open bar? kkkk"),
    grupo("g04", "14 OUT 2024 · 21:20", "Dani", "Ajudo na produção. Open bar é com vocês"),
    grupo("g05", "14 OUT 2024 · 21:31", "Rafa", "O Tavinho, irmão da Lari, abriu um bar aqui no bairro. Chama Seis de Copas. Sim, o MESMO nome. Topou receber a turma"),
    grupo("g06", "14 OUT 2024 · 21:33", "Lari", "Ele abriu um bar com esse nome mesmo? 🙄"),
    grupo("g07", "14 OUT 2024 · 21:36", "Tavinho", "Abri em 2023. É homenagem à melhor fase da vida de todo mundo aqui. Porta aberta pra turma toda 🥂"),
    grupo("g08", "14 OUT 2024 · 21:40", "Marcelo", "Muito bom. Vou ver se passo lá."),
    grupo("g09", "14 OUT 2024 · 21:52", "Bia", "Alguém tem o Gil? O Gilberto?"),
    grupo("g10", "14 OUT 2024 · 21:55", "Caio", "Perdi o contato faz anos"),
    grupo("g11", "14 OUT 2024 · 22:01", "Rafa", "Mandei mensagem pro perfil dele e nunca respondeu. Sem pressão, a gente deixa o convite aberto"),
    grupo("g12", "16 OUT 2024 · 11:30", "Bia", "CHEGOU O CONVITE!! Uma carta de baralho com 12/12/2026 escrito atrás 😍 seis de copas, claro"),
    grupo("g13", "16 OUT 2024 · 11:34", "Caio", "Chegou aqui também. Achei que era propaganda kkk"),
    grupo("g14", "16 OUT 2024 · 11:40", "Tavinho", "Mandei pra turma inteira pelo correio, a lista veio do cadastro de ex-alunos. Quem não recebeu me passa o endereço 🥂"),
    grupo("g15", "16 OUT 2024 · 11:52", "Dani", "Chegou. Ficou lindo."),
    grupo("g16", "16 OUT 2024 · 12:05", "Rafa", "O do Gil voltou? Ele recebeu?"),
    grupo("g17", "16 OUT 2024 · 12:09", "Tavinho", "O dele não voltou, então entregou."),
    grupo("g18", "20 OUT 2024 · 18:40", "Rafa", "ACHEI O CARTÃO DA CÂMERA DE 2006!!! Vou recuperar tudo pro telão do reencontro"),
    grupo("g19", "20 OUT 2024 · 18:44", "Tavinho", "Traz aqui que a gente projeta! Se quiser, eu mando digitalizar num lugar bom 🎬"),
    grupo("g20", "20 OUT 2024 · 18:50", "Marcelo", "Rafa, deixa o passado quieto. Tem coisa que não precisa virar telão."),
    grupo("g21", "20 OUT 2024 · 18:52", "Caio", "Marcelo com medo de aparecer de camisa polo kkkk"),
    grupo("g22", "27 OUT 2024 · 22:10", "Caio", "Lembram do Gol do Tavinho? ‘Última rodada, crianças!’ 😂"),
    grupo("g23", "27 OUT 2024 · 22:12", "Tavinho", "Até hoje eu grito isso no bar kkk. Tem até placa: última rodada à 1h30"),
    grupo("g24", "27 OUT 2024 · 22:15", "Bia", "O Gol prata com adesivo de leão 😂😂😂"),
    grupo("g25", "27 OUT 2024 · 22:20", "Caio", "Cadê aquele Gol? Vendeu quando?"),
    grupo("g26", "27 OUT 2024 · 22:21", "Tavinho", "Meu pai vendeu em janeiro de 2007. Tava dando problema"),
    grupo("g27", "10 DEZ 2024 · 22:47", "Bia", "Gente... o Marcelo..."),
    grupo("g28", "10 DEZ 2024 · 22:50", "Caio", "Vi agora. Não acredito."),
    grupo("g29", "10 DEZ 2024 · 23:05", "Tavinho", "Que tristeza sem tamanho. Vamos manter o reencontro em homenagem a ele. A casa é de vocês."),
    grupo("g30", "10 DEZ 2024 · 23:20", "Dani", "Não consigo escrever agora."),
    grupo("g31", "11 DEZ 2024 · 07:30", "Caio", "A Débora disse que a polícia achou uma carta de baralho na gaveta do Marcelo. Seis de copas. O convite, né? Mas por que na gaveta do consultório?"),
    grupo("g32", "11 DEZ 2024 · 07:41", "Bia", "Eu joguei o meu fora 😰"),
    grupo("g33", "11 DEZ 2024 · 07:58", "Tavinho", "Gente, calma. O convite foi pra todos. Não vamos transformar carinho em teoria."),
    grupo("g34", "22 ABR 2025 · 17:42", "Bia", "Gente, o Rafa..."),
    grupo("g35", "22 ABR 2025 · 17:50", "Caio", "Dois em quatro meses. Isso não é normal."),
    grupo("g36", "22 ABR 2025 · 18:02", "Tavinho", "Calma, pessoal. Vamos respeitar as famílias."),
    grupo("g37", "22 ABR 2025 · 18:30", "Tavinho", "Alguém sabe com quem ficou o material do Rafa? Os vídeos, o cartão... Se a família precisar, eu cuido, tenho espaço."),
    grupo("g38", "22 ABR 2025 · 18:41", "Dani", "A Priscila cuida de tudo."),
    grupo("g39", "22 ABR 2025 · 18:42", "Tavinho", "Beleza. Qualquer coisa me fala."),
    grupo("g40", "23 ABR 2025 · 08:12", "Caio", "A Pri disse que chegou uma coroa sem remetente pro Rafa. Dentro, um seis de copas."),
    grupo("g41", "23 ABR 2025 · 08:20", "Bia", "Sou eu ou isso virou filme?"),
    grupo("g42", "23 ABR 2025 · 08:25", "Tavinho", "Pessoal, não dá pra dar corda. Se incomoda, a casa tira o baralho do bar hoje mesmo."),
    grupo("g43", "14 MAI 2025 · 23:10", "Caio", "A conta Seis de Copas postou 1/6 e 2/6. Isso é lista de nomes, gente."),
    grupo("g44", "14 MAI 2025 · 23:15", "Bia", "Quem é o 3/6???"),
    grupo("g45", "14 MAI 2025 · 23:22", "Dani", "Não entra no fórum, Bia."),
    sistema("g46", "16 SET 2025", "Larissa saiu do grupo."),
    grupo("g47", "17 SET 2025 · 09:10", "Caio", "O fórum calculou 133 dias entre o Marcelo e o Rafa. Daria 2 de setembro. Passou sem nada. Aí a Lari sai do grupo. Coincidência?"),
    grupo("g48", "17 SET 2025 · 09:30", "Dani", "Ela mora fora. Deixem a Lari em paz."),
    grupo("g49", "28 OUT 2026 · 19:02", "Dani", "Reencontro mantido: sábado 12/12, no Seis de Copas, em homenagem ao Marcelo e ao Rafa. Confirmem até 15/11."),
    grupo("g50", "28 OUT 2026 · 19:10", "Tavinho", "Já separei a mesa grande. Quem vem de fora? 🥂"),
    grupo("g51", "05 NOV 2026 · 22:30", "Caio", "Gente, chegou uma carta na minha porta. Sem selo. Só o seis de copas, sem número."),
    grupo("g52", "05 NOV 2026 · 22:34", "Bia", "Aqui também!!"),
    grupo("g53", "05 NOV 2026 · 22:41", "Tavinho", "Isso é brincadeira de gente de mau gosto. Vou pedir ronda da polícia aqui no bar no dia 12."),
    grupo("g54", "07 NOV 2026 · 22:15", "Bia", "Dani, sumiu. Confirma o buffet?"),
    grupo("g55", "08 NOV 2026 · 16:40", "Caio", "Alguém falou com a Dani?"),
  ],
};

const tavinho: Conversation = {
  id: "c-tavinho", person: { id: "p-tavinho", name: "Tavinho — Seis de Copas", avatarSeed: "tavinho", avatarSrc: asset("mensagens/0102.webp") },
  preview: "Me responde só um OK.", time: "08 NOV", unread: 4,
  messages: [
    them("t01", "20 OUT 2026 · 15:10", "Dani! Reservei a mesa grande pro dia 12. Vem aqui na quinta ver o espaço?"),
    dani("t02", "20 OUT 2026 · 15:12", "Vou! Obrigada por segurar o preço, mando o sinal hoje."),
    them("t03", "29 OUT 2026 · 11:20", "O Rafa ia amar isso. Você falou com a Priscila? Ela ficou com o HD dele? Se precisar de ajuda pra digitalizar, me avisa."),
    dani("t04", "29 OUT 2026 · 11:42", "Ainda não consegui falar com ela."),
    them("t05", "04 NOV 2026 · 18:20", "Vi no Piklike essa conta de novo 😬 Dani, se estiver com medo, no dia 12 a gente fecha o bar e eu cuido de todo mundo."),
    dani("t06", "04 NOV 2026 · 18:26", "Obrigada. Vou ver."),
    them("t07", "05 NOV 2026 · 12:40", "E o cartão do Rafa, apareceu? Penso nele toda vez que abro o bar."),
    dani("t08", "05 NOV 2026 · 12:55", "Ainda não. Tô enrolada com o buffet."),
    them("t09", "07 NOV 2026 · 17:40", "Dani, o pessoal do som quer confirmar o horário. Tudo bem contigo? Você sumiu hoje."),
    them("t10", "07 NOV 2026 · 20:03", "Passei na sua rua agora. Luz apagada. Tá tudo certo?"),
    them("t11", "08 NOV 2026 · 11:20", "Dani?"),
    them("t12", "08 NOV 2026 · 23:48", "Me responde só um OK."),
  ],
};

const lari: Conversation = {
  id: "c-lari", person: { id: "p-lari", name: "Lari", avatarSeed: "lari", avatarSrc: asset("mensagens/0103.webp") },
  preview: "Chegou uma em Lisboa também. 5/6.", time: "06 NOV",
  messages: [
    dani("l01", "06 NOV 2026 · 20:41", "Lari, é a Dani. Preciso falar com você sobre a Kelly e sobre aquela noite."),
    them("l02", "06 NOV 2026 · 20:58", "Dani. Eu vi sua mensagem. Não posso falar sobre isso agora. Eu não estou mais em São Paulo e não pretendo voltar. Algumas pessoas não querem que essa história seja reaberta. Não procure por mim. L."),
    dani("l03", "06 NOV 2026 · 21:01", "Eu vi o que a câmera pegou depois da brincadeira."),
    them("l04", "06 NOV 2026 · 21:03", "Dani, por favor."),
    them("l05", "06 NOV 2026 · 21:04", "Não manda mais nada."),
    them("l06", "06 NOV 2026 · 21:06", "Chegou uma em Lisboa também. 5/6."),
  ],
};

const lari2025: Conversation = {
  id: "c-lari-2025", person: { id: "p-lari-2025", name: "Lari (2025)", avatarSeed: "lari", avatarSrc: asset("mensagens/0103.webp") },
  preview: "Estou indo embora de São Paulo. Não me procura.", time: "21 SET 2025", archived: true,
  lock: { passcode: "0122", hint: "As senhas são horas e datas que Daniele guardou nas Notas e em outros aplicativos." },
  messages: [
    them("la01", "14 SET 2025 · 22:10", "Dani, você tá acordada?"),
    them("la02", "14 SET 2025 · 22:11", "Preciso te contar uma coisa que escondi desde 2006."),
    them("la03", "14 SET 2025 · 22:14", "Não é sobre a brincadeira com o Gil. É sobre o que aconteceu depois que a Kelly saiu."),
    them("la04", "14 SET 2025 · 22:20", "Eu apaguei uma coisa da câmera do Rafa no dia seguinte. Eu sabia o que tinha ali."),
    them("la05", "14 SET 2025 · 22:31", "Eu sei de quem era o carro. É alguém da minha casa."),
    dani("la06", "14 SET 2025 · 22:48", "Lari, tô em montagem até quinta e mal respiro. Te ligo quinta, pode ser?"),
    them("la07", "14 SET 2025 · 22:49", "Pode."),
    dani("la08", "18 SET 2025 · 21:02", "Liguei duas vezes. Vamos falar amanhã?"),
    them("la09", "21 SET 2025 · 08:15", "Deixa pra lá. Eu não consigo."),
    them("la10", "21 SET 2025 · 08:16", "Estou indo embora de São Paulo. Não me procura."),
  ],
};

const marcelo: Conversation = {
  id: "c-marcelo", person: { id: "p-marcelo", name: "Marcelo", avatarSeed: "marcelo", avatarSrc: asset("mensagens/0104.webp") },
  preview: "Marcelo??", time: "10 DEZ 2024",
  messages: [
    dani("m01", "29 NOV 2024 · 19:12", "O Rafa me falou de uma coisa da câmera. Você viu?"),
    them("m02", "29 NOV 2024 · 19:30", "Vi. Deixa quieto, Dani. Eu cuido disso."),
    dani("m03", "29 NOV 2024 · 19:31", "Cuida como?"),
    them("m04", "29 NOV 2024 · 19:50", "Tem coisa que não é só nossa. Tem gente que não merece passar por isso."),
    them("m05", "08 DEZ 2024 · 21:15", "Você tem razão. A gente devia ter dito. Vou resolver essa semana."),
    them("m06", "10 DEZ 2024 · 11:52", "Hoje à tarde converso com um velho conhecido. Te ligo à noite."),
    dani("m07", "10 DEZ 2024 · 21:03", "Marcelo, me liga."),
    dani("m08", "10 DEZ 2024 · 21:40", "Marcelo??"),
  ],
};

const rafa: Conversation = {
  id: "c-rafa", person: { id: "p-rafa", name: "Rafa", avatarSeed: "rafa", avatarSrc: asset("mensagens/0105.webp") },
  preview: "Por favor.", time: "22 ABR 2025",
  messages: [
    them("r01", "02 ABR 2025 · 21:20", "Tô imprimindo foto antiga. Quer a sua?"),
    dani("r02", "02 ABR 2025 · 21:24", "Quero 😂"),
    them("r03", "17 ABR 2025 · 23:02", "Tô com medo, Dani. Não sei de quem. Depois do Marcelo eu não durmo."),
    dani("r04", "17 ABR 2025 · 23:10", "Vem aqui em casa. Conversa comigo."),
    them("r05", "17 ABR 2025 · 23:15", "Amanhã. Preciso deixar umas coisas com a Pri primeiro."),
    them("r06", "21 ABR 2025 · 22:30", "Deixei com a Pri uma caixa pra você. Se der ruim, é isso."),
    dani("r07", "21 ABR 2025 · 22:34", "Para de falar assim."),
    them("r08", "21 ABR 2025 · 22:40", "Amanhã a gente fala. Passa no galpão às 14h30?"),
    them("r09", "22 ABR 2025 · 13:48", "Tô no galpão. Chega mais cedo se puder."),
    dani("r10", "22 ABR 2025 · 13:55", "Reunião acaba 14h. Chego 14h30."),
    dani("r11", "22 ABR 2025 · 14:36", "Cheguei. Tem ambulância aqui. Onde você tá??"),
    dani("r12", "22 ABR 2025 · 14:44", "Rafa??"),
    dani("r13", "22 ABR 2025 · 14:50", "Por favor."),
  ],
};

const pri: Conversation = {
  id: "c-pri", person: { id: "p-pri", name: "Pri Sampaio", avatarSeed: "pri", avatarSrc: asset("mensagens/0106.webp") },
  preview: "Entregue. Tudo certo?", time: "31 OUT",
  messages: [
    them("p01", "22 ABR 2025 · 16:20", "Dani, o Rafa morreu."),
    dani("p02", "22 ABR 2025 · 16:25", "Eu estou aqui, Pri."),
    them("p03", "25 OUT 2026 · 11:08", "Dani, achei a caixa que o Rafa deixou comigo na véspera. Tem um HD e um cartão pequeno e antigo. Ele pediu pra te entregar. Desculpa a demora, eu não conseguia abrir essa caixa."),
    dani("p04", "25 OUT 2026 · 11:30", "Eu passo aí. Obrigada por guardar."),
    them("p05", "31 OUT 2026 · 17:20", "Entregue. Tudo certo?"),
  ],
};

const ce: Conversation = {
  id: "c-ce", person: { id: "p-ce", name: "Cê Duarte", avatarSeed: "ce", avatarSrc: asset("mensagens/0107.webp") },
  preview: "Eu não sei se tenho moral pra pedir ajuda.", time: "05 NOV",
  messages: [
    them("c01", "09 OUT 2026 · 14:12", "Dani, não vou ao reencontro. Não consigo entrar num bar com esse nome. Como alguém abre um lugar assim, naquele bairro?"),
    dani("c02", "09 OUT 2026 · 14:30", "Entendo. A gente faz uma homenagem pra Kelly lá."),
    them("c03", "09 OUT 2026 · 14:41", "Faz uma por mim. Minha mãe continua no mesmo apartamento de frente pra praça, não consegue sair de lá. Eu ligo todo domingo."),
    dani("c04", "03 NOV 2026 · 22:50", "Cê, posso te perguntar uma coisa sobre aquela noite?"),
    them("c05", "04 NOV 2026 · 02:11", "Eu dei bebida pra ela, Dani. Todo dia eu lembro. Não me pergunta mais."),
    them("c06", "05 NOV 2026 · 07:40", "Dani, chegou uma carta aqui em Dublin. Envelope sem remetente, carimbo de São Paulo, 28/10. Dentro, um seis de copas. Atrás está escrito 4/6."),
    dani("c07", "05 NOV 2026 · 07:44", "Não abre mais nada. Guarda o envelope."),
    them("c08", "05 NOV 2026 · 07:51", "Eu não sei se tenho moral pra pedir ajuda."),
  ],
};

const gilberto: Conversation = {
  id: "c-gilberto", person: { id: "p-gilberto", name: "Gilberto", avatarSeed: "gilberto", avatarSrc: asset("mensagens/0108.webp") },
  preview: "Não me escreva mais, Daniele.", time: "07 NOV",
  messages: [
    dani("gi01", "05 NOV 2026 · 18:12", "Gil, é a Dani Freitas, da Godofredo. Sei que faz muito tempo. Posso falar com você?"),
    them("gi02", "05 NOV 2026 · 22:40", "Eu sei quem você é. Estou de plantão. Não me escreva."),
    dani("gi03", "06 NOV 2026 · 07:31", "Você sabe o que dizem de você na internet?"),
    them("gi04", "06 NOV 2026 · 08:05", "Sei. Já tive gente na minha porta por causa disso. Recebi o convite de baralho em 2024 e joguei fora; agora chegam cartas no portão do prédio, sem selo. Não fui eu. Mas não me peça pra chorar por eles."),
    them("gi05", "06 NOV 2026 · 08:09", "Naquela noite eu fui embora a pé. Cheguei em casa umas duas da manhã. Só soube da Kelly quando a polícia foi à escola."),
    them("gi06", "07 NOV 2026 · 12:30", "Fui ao velório. Fiquei na porta. Eu gostava dela de verdade. Pra mim nunca foi brincadeira."),
    them("gi07", "07 NOV 2026 · 12:31", "Não me escreva mais, Daniele."),
  ],
};

const marina: Conversation = {
  id: "c-marina", person: { id: "p-marina", name: "Marina Pacheco", avatarSeed: "marina", avatarSrc: asset("mensagens/0109.webp") },
  preview: "Vou na sua casa agora.", time: "09 NOV", unread: 2,
  messages: [
    dani("ma01", "05 NOV 2026 · 09:30", "Você ainda tem o contato daquela pessoa que recupera arquivos? Preciso verificar um cartão antigo. Não é do trabalho."),
    them("ma02", "05 NOV 2026 · 09:41", "Tenho: Tales, Resgate de Dados. Te mando."),
    them("ma03", "06 NOV 2026 · 22:40", "Dani, tinha um cara de boné parado na frente do seu prédio quando saí hoje. Achei que era entregador, mas ficou lá um tempão."),
    dani("ma04", "06 NOV 2026 · 22:58", "Que horas?"),
    them("ma05", "06 NOV 2026 · 23:02", "Umas 20h. Não vi o rosto. Barba curta, acho."),
    dani("ma06", "07 NOV 2026 · 17:20", "Mari, favor sério: se eu não te escrever até segunda de manhã, vai no meu apartamento. A chave reserva tá contigo. O celular vai estar na mesa. Entrega pra quem investiga."),
    them("ma07", "07 NOV 2026 · 17:22", "Dani, você tá me assustando."),
    dani("ma08", "07 NOV 2026 · 17:25", "Te explico depois. Só faz isso. Não conta pra ninguém do reencontro. Ninguém."),
    them("ma09", "08 NOV 2026 · 10:12", "Dani, me responde."),
    them("ma10", "09 NOV 2026 · 08:30", "Vou na sua casa agora."),
  ],
};

const mae: Conversation = {
  id: "c-mae", person: { id: "p-mae", name: "Mãe", avatarSeed: "mae", avatarSrc: asset("mensagens/0110.webp") },
  preview: "Filha, tá tudo bem?", time: "08 NOV", unread: 2,
  messages: [
    them("mae01", "04 NOV 2026 · 19:10", "Filha, comeu? Domingo tem lasanha."),
    dani("mae02", "04 NOV 2026 · 19:40", "Vou, mãe. Beijo."),
    them("mae03", "08 NOV 2026 · 11:02", "Vem almoçar? Fiz lasanha."),
    them("mae04", "08 NOV 2026 · 14:30", "Filha, tá tudo bem?"),
  ],
};

const desconhecido: Conversation = {
  id: "c-sms", person: { id: "p-sms", name: "Número desconhecido (SMS)", avatarSeed: "desconhecido" },
  preview: "Deixe a Larissa em paz, Daniele.", time: "06 NOV",
  messages: [
    them("s01", "02 NOV 2026 · 12:48", "Ele ficou feliz com as flores."),
    them("s02", "06 NOV 2026 · 21:12", "Deixe a Larissa em paz, Daniele. Algumas coisas não precisam ser vistas outra vez."),
  ],
};

const emailTales: Conversation = {
  id: "c-email-tales", person: { id: "p-email-tales", name: "✉ Resgate de Dados (Tales)", avatarSeed: "tales", subtitle: "E-mail" },
  preview: "Re: cartão xD 2006", time: "06 NOV",
  messages: [
    dani("e01", "05 NOV 2026 · 11:02", "De: Dani · Para: Tales (Resgate de Dados)\nAssunto: cartão xD 2006\n\nSegue imagem do cartão (cartao_xd_2006.img) e o arquivo MVI_2052.AVI, corrompido. Preciso do conteúdo completo."),
    them("e02", "05 NOV 2026 · 11:40", "Resposta automática\n\nRecebemos sua solicitação. Arquivos de mídia antigos podem ter metadados incompletos. A análise é feita sobre cópia preservada."),
    them("e03", "06 NOV 2026 · 09:31", "De: Tales · Para: Dani\nAssunto: Re: cartão xD 2006\n\nBom dia, Daniele. Recuperamos 9 min 36 s do arquivo MVI_2052.AVI, apagado do cartão em 16/12/2006 às 15h42 (carimbo do sistema de arquivos). Sem áudio aproveitável. O relógio da câmera marca 16/12/2006 01h19 no início. Anexo três quadros e uma versão realçada do quadro 3. Valor: R$ 890,00."),
    anexo("e04", "them", "06 NOV 2026 · 09:31", "fotos/frame-mvi2052-0142.webp", "Quadro 1 · 01:19:42", "📎 quadro_1.png"),
    anexo("e05", "them", "06 NOV 2026 · 09:31", "fotos/frame-mvi2052-0207.webp", "Quadro 2 · 01:22:07", "📎 quadro_2.png"),
    anexo("e06", "them", "06 NOV 2026 · 09:31", "fotos/frame-mvi2052-0211.webp", "Quadro 3 · 01:22:11", "📎 quadro_3.png"),
    anexo("e07", "them", "06 NOV 2026 · 09:31", "fotos/frame-mvi2052-0211-realcado.webp", "Quadro 3 realçado", "📎 quadro_3_realcado.png"),
  ],
};

const emailMim: Conversation = {
  id: "c-email-mim", person: { id: "p-email-mim", name: "✉ Para mim mesma", avatarSeed: "dani-email", avatarSrc: asset("avatar-dani.webp"), subtitle: "E-mail" },
  preview: "fotos antigas", time: "03 NOV",
  messages: [
    dani("em01", "03 NOV 2026", "De: Dani · Para: Dani\nAssunto: fotos antigas\n\nComparar com o cartão do Rafa."),
    anexo("em02", "victim", "03 NOV 2026", "fotos/img-20061215-2331.webp", "IMG_20061215_2331", "📎 IMG_20061215_2331.jpg"),
    anexo("em03", "victim", "03 NOV 2026", "fotos/img-20061215-2358.webp", "IMG_20061215_2358", "📎 IMG_20061215_2358.jpg"),
  ],
};

/* Ruído (ruido-mensagens.ts) mesclado por data/hora nas conversas existentes; conversas novas ao lado, da mais recente para a mais antiga. */
const comRuido = (c: Conversation, extras: Parameters<typeof ordenar>[1]): Conversation => ({ ...c, messages: ordenar(c.messages, extras) });
const [condominio, avisos, dentista, equipe, naveSom, lu, buffet, studio, bia] = conversasRuido;

export const messages: Conversation[] = [
  comRuido(marina, extraMarina), comRuido(tavinho, extraTavinho), comRuido(grupo2006, extraGrupo), comRuido(mae, extraMae),
  avisos, dentista, condominio, gilberto, equipe, naveSom, lari, desconhecido, emailTales, ce, pri, buffet, studio, lu, emailMim, bia, rafa, marcelo, lari2025,
];
