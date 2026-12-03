import type { Conversation, Message } from "../../types";
import { figurinha as fig, mata, them } from "./helpers";

/*
 * PACOTE DE MENSAGENS COTIDIANAS (atualização do autor, item 8): conversa do dia a dia, humor, rotina e vínculos antes do incidente.
 * Só ACRESCENTA. Nenhuma mensagem do roteiro foi removida ou alterada: as extras são mescladas por data/hora em `messages.ts`
 * (função `mesclar`), preservando a ordem original. As FIGURINHAS (ids xf01 a xf13) seguem o mapa enviado pelo autor. Nada aqui entrega pista nova nem contradiz horários, Localização, NOVA ou Fotos.
 * Convenção de ids: prefixo "x". Figurinhas (FIG_001 a FIG_009) estão distribuídas por afinidade com cada personagem.
 */
export const extras: Record<string, Message[]> = {
  "c-lirio": [
    figurinha("xf13", "08 NOV (há 2 anos) · 07:04", 5, "Duas criaturinhas abraçadas", "them"),
  ],
  "c-clube": [
    figurinha("xf01", "01 SET · 20:12", 1, "Barbie rindo no celular", "Brisa"),
    figurinha("xf02", "19 SET · 21:04", 6, "Loira de óculos escuros com drinque", "Aurora"),
    figurinha("xf03", "19 SET · 21:05", 9, "Stitch exausto", "Luna"),
    them("xg01", "03 AGO · 22:00", "Brisa: vcs vão no cogumelo torto sexta?"),
    them("xg02", "03 AGO · 22:02", "Éris: se tiver vinho de amora"),
    them("xg03", "03 AGO · 22:03", "Luna: vou se a nina for"),
    them("xg04", "03 AGO · 22:04", "Nina: eu vou 😄"),
    them("xg05", "03 AGO · 22:06", "Aurora: Eu decido. Sexta, 21h. Quem se atrasar paga a rodada."),
    them("xg07", "17 AGO · 12:30", "Cora: Quem esqueceu a bolsa na Casa das Ervas??"),
    them("xg08", "17 AGO · 12:31", "Éris: é minha, perdi o rosto lá hoje"),
    them("xg09", "17 AGO · 12:31", "Cora: você perdeu o QUÊ"),
    them("xg10", "17 AGO · 12:32", "Éris: o rosto de ontem kkkk relaxa, tá na bolsa"),
    mata("xg11", "17 AGO · 12:40", "Eu levo a bolsa pra vocês no jantar."),
    them("xg12", "08 SET · 20:00", "Aurora: Ensaio no domingo às 15h. Quem faltar paga a rodada."),
    them("xg13", "08 SET · 20:01", "Luna: paga com o quê, estágio?"),
    them("xg14", "08 SET · 20:02", "Aurora: Com pontualidade."),
    them("xg16", "08 SET · 20:05", "Brisa: eu levo os salgadinhos"),
    them("xg17", "08 SET · 20:06", "Sibila: Eu levo um livro, para a espera."),
    them("xg19", "18 SET · 21:30", "Aurora: Ensaio final amanhã às 16h na praça. Todas de lilás."),
    them("xg20", "18 SET · 21:31", "Éris: lilás de quê, de ametista ou de uva"),
    them("xg21", "18 SET · 21:32", "Aurora: De Rainha."),
    them("xg23", "18 SET · 21:35", "Cora: eu chego do plantão às 7. Ensaio às 16h eu vou dormida."),
    mata("xg24", "18 SET · 21:40", "Eu levo chá de hortelã pra todo mundo."),
  ],
  "c-rory": [
    them("xr01", "12 AGO · 09:14", "Amiga, o palco da Lua Lilás tem que ter rosas lilás. LILÁS. Não ‘quase lilás’."),
    mata("xr02", "12 AGO · 09:20", "Lilás. Entendi, Majestade."),
    them("xr03", "12 AGO · 09:21", "Majestade ainda não, mas gostei 😌"),
    mata("xr04", "12 AGO · 09:30", "Quer que eu mande o esboço do canteiro?"),
    them("xr06", "25 AGO · 20:02", "Você vai de verde de novo?"),
    mata("xr07", "25 AGO · 20:05", "Eu sou jardineira, o verde é meu uniforme."),
    them("xr08", "25 AGO · 20:06", "Uniforme. Meu Deus. A Éris vai ter um surto."),
    mata("xr09", "25 AGO · 20:07", "Rory 🙃"),
    them("xr10", "07 SET · 11:00", "Buffet resolvido: Doce Véu faz as jujubas, Orfeu o hidromel. Está tudo nas minhas mãos."),
    mata("xr11", "07 SET · 11:02", "Como sempre."),
    them("xr12", "07 SET · 11:03", "Como sempre. 💅"),
    them("xr13", "16 SET · 13:20", "O Dante marcou ronda no dia da festa. Estou ofendida."),
    mata("xr14", "16 SET · 13:25", "A Guarda precisa de gente de plantão, Rory."),
    them("xr15", "16 SET · 13:26", "A Guarda precisa de gente? Eu preciso de um namorado de smoking 🙄"),
    them("xr16", "19 SET · 22:10", "Revisando a lista de convidados. A Corvina vem?"),
    mata("xr17", "19 SET · 22:14", "Eu convidei. Ela disse que a terra avisa."),
    them("xr18", "19 SET · 22:15", "Mande-a de preto, não de verde-mofo."),
  ],
  "c-sibila": [
    figurinha("xf04", "21 SET · 23:59", 2, "Gato dançando em balada", "them"),
    them("xs01", "03 JUL · 21:00", "Terminei o capítulo 12 do seu caderno de chás. Posso te dizer uma coisa? Sua letra tem cheiro de alecrim."),
    mata("xs02", "03 JUL · 21:04", "Isso é um elogio?"),
    them("xs03", "03 JUL · 21:05", "É o único que sei fazer. 🌙"),
    mata("xs04", "18 JUL · 08:12", "Bom dia. Café?"),
    them("xs05", "18 JUL · 08:15", "Bom dia, flor. Café e livro, sua vez de escolher."),
    them("xs07", "09 AGO · 22:40", "Chuva na biblioteca. As goteiras cantam em sol menor."),
    mata("xs08", "09 AGO · 22:45", "Vou levar um balde e um bule."),
    them("xs09", "06 SET · 20:30", "Peguei seu xale lilás emprestado de novo. Tem cheiro de terra molhada, me perdoe."),
    mata("xs10", "06 SET · 20:32", "Fica com ele."),
    them("xs11", "20 SET · 23:10", "Dorme cedo. Amanhã é longo."),
    mata("xs12", "20 SET · 23:12", "Você também. Te amo."),
  ],
  "c-nina": [
    figurinha("xf05", "29 AGO · 17:52", 3, "Gatinhos dançando com glitter", "them"),
    them("xn01", "05 JUL · 15:10", "Madrinha! A Cora me deixou ver uma radiografia de verdade hoje!!"),
    mata("xn02", "05 JUL · 15:12", "Cuidado pra não pegar curiosidade demais."),
    them("xn03", "05 JUL · 15:13", "tarde demais 😇"),
    them("xn04", "20 JUL · 19:00", "Fiz um anel de pedra do rio pra Luna, ela chorou 🥹"),
    them("xn06", "14 AGO · 11:20", "Posso almoçar com você domingo? Faço o bolo de fubá da Dona Zuleica."),
    mata("xn07", "14 AGO · 11:25", "Eu levo o chá."),
    them("xn08", "14 SET · 10:05", "Você está estranha. Dormiu?"),
    mata("xn09", "14 SET · 10:10", "Pouco. Roseira é exigente."),
    them("xn10", "14 SET · 10:11", "Roseira é exigente 😅 Bebe água, madrinha."),
  ],
  "c-cora": [
    them("xc01", "22 JUL · 07:30", "Plantão foi um zoológico. Um mortal chegou convencido de que era uma fada. Dei dipirona e um abraço."),
    them("xc03", "11 AGO · 18:00", "Levei camomila pra Nina, ela dorme na bancada do consultório."),
    mata("xc04", "11 AGO · 18:10", "Ela anda dormindo pouco. Cuida dela."),
    them("xc05", "01 SET · 13:00", "Me ensina a podar hortelã sem matar?"),
    mata("xc06", "01 SET · 13:05", "Você mata até planta de plástico kkkk"),
    them("xc07", "01 SET · 13:06", "Eu curo gente. Planta é com você."),
    mata("xc08", "12 SET · 09:15", "Quer que eu leve mudas de lavanda pro consultório?"),
    them("xc09", "12 SET · 09:20", "Quero. E me devolve a garrafa térmica."),
  ],
  "c-brisa": [
    them("xf06", "20 ABR · 16:20", "Bora ascender um no Solstício?"),
    mata("xf07", "20 ABR · 16:25", "Bora que bora, hoje é comemoração, vou abrir uma exceção"),
    figurinha("xf08", "20 ABR · 16:26", 7, "Link e Dark Link de óculos escuros", "them"),
    figurinha("xf09", "11 SET · 14:25", 1, "Barbie rindo no celular", "them"),
    them("xb01", "06 JUL · 22:30", "MATAAAA o Orfeu inventou um hidromel de lavanda. vem provar"),
    mata("xb02", "06 JUL · 22:32", "Dia de semana??"),
    them("xb03", "06 JUL · 22:33", "dia de semana é só sexta com fome"),
    them("xb05", "02 AGO · 01:20", "tô na cachoeira. o rio serenata tá lindo. (não conta pra rory que fui sem avisar)"),
    mata("xb06", "02 AGO · 07:45", "Vi agora. Bom banho 🌊"),
    them("xb07", "29 AGO · 13:05", "que vestido eu uso na lua lilás? lilás de verdade ou lilás tipo roxo?"),
    mata("xb08", "29 AGO · 13:08", "Lilás de verdade. A Rory vai medir."),
    them("xb09", "29 AGO · 13:09", "ela mede até sombra 💀"),
    them("xb10", "09 SET · 19:10", "eu e a éris vamos tomar vinho de amora. vem"),
    mata("xb11", "09 SET · 19:15", "Estou terminando as mudas."),
    them("xb12", "09 SET · 19:16", "chata ❤️"),
  ],
  "c-eris": [
    them("xe01", "14 JUL · 17:00", "Vou fazer um rosto novo pra festa. Escolhe: ‘majestosa’ ou ‘misteriosa’?"),
    mata("xe02", "14 JUL · 17:06", "Tenta ‘descansada’."),
    them("xe03", "14 JUL · 17:07", "mds nunca vi tão cruel"),
    them("xe04", "24 AGO · 21:40", "Provei o vestido. A Rory vai surtar de inveja."),
    them("xe06", "15 SET · 15:30", "Mata, me empresta suas luvas de seda? As minhas rasgaram."),
    mata("xe07", "15 SET · 15:35", "Pode pegar na Casa das Raízes, na gaveta de cima."),
  ],
  "c-luna": [
    figurinha("xf10", "12 SET · 20:05", 4, "Dora aventureira, versão musculosa", "victim"),
    figurinha("xf11", "19 SET · 23:09", 8, "Teletubby verde dançando de tutu", "them"),
    them("xl01", "08 AGO · 03:12", "acordei de novo. sonhei com peixes voadores"),
    mata("xl02", "08 AGO · 08:10", "Peixe voador é bom sinal. Café forte e bom dia."),
    them("xl04", "28 AGO · 17:00", "a rory me mandou refazer os cartazes 3 vezes. 3. eu quero morar numa árvore"),
    mata("xl05", "28 AGO · 17:04", "Vem pro meu jardim, tem árvore de sobra."),
    them("xl06", "28 AGO · 17:05", "posso levar o gato?"),
    mata("xl07", "28 AGO · 17:06", "Gato é bem-vindo."),
  ],
  "c-hortensia": [
    them("xh01", "04 AGO · 10:00", "Mata, o Conselho aprovou a verba para as hortênsias da Praça. Escolha as cores."),
    mata("xh02", "04 AGO · 10:20", "Azul e rosa, Matriarca, como a senhora gosta."),
    them("xh03", "04 AGO · 10:22", "Excelente."),
    them("xh04", "30 AGO · 18:00", "Seu relatório de pragas chegou. Muito bem redigido."),
    mata("xh05", "30 AGO · 18:10", "Agradeço, Matriarca."),
  ],
  "c-dante": [
    them("xd01", "18 AGO · 08:00", "Mata, a Guarda precisa de erva-de-lume para as lanternas do Portal. Você tem estoque?"),
    mata("xd02", "18 AGO · 08:20", "Tenho. Passo no turno da tarde."),
    them("xd03", "29 AGO · 14:00", "Obrigado pelas ervas. Ficaram ótimas nas lanternas."),
  ],
  "c-orfeu": [
    figurinha("xf12", "19 SET · 17:25", 2, "Gato dançando em balada", "victim"),
    them("xo01", "15 JUL · 18:00", "A barrica de hidromel de lavanda saiu perfeita! Passa aqui que te dou uma garrafa."),
    mata("xo02", "15 JUL · 18:20", "Vou passar, mas sem pressão pra eu ficar bêbada."),
    them("xo04", "10 AGO · 22:00", "O Cogumelo Torto vai abrir até as 4h na Lua Lilás."),
  ],
  "c-corvina": [
    them("xcv01", "05 AGO · 09:00", "A chuva de ontem acordou as raízes do Bosque Velho. Elas perguntaram por você."),
    mata("xcv02", "05 AGO · 09:10", "Diz que passo amanhã."),
    them("xcv03", "05 AGO · 09:11", "Elas esperam. Eu também."),
    them("xcv04", "25 AGO · 15:30", "Seu chá de bruma tá no vento. Vem cedo."),
  ],
  "c-margarida": [
    them("xm01", "07 AGO · 08:00", "Flor, os pães de mel de rosa saíram! Guardei um pra você."),
    mata("xm02", "07 AGO · 08:10", "Passo em 20 minutos."),
    them("xm03", "07 AGO · 08:11", "Já embalei 💜"),
    them("xm04", "31 AGO · 16:30", "O Orfeu quer 200 brigadeiros de cogumelo para a festa. Eu juro que não é pegadinha."),
    mata("xm05", "31 AGO · 16:35", "Com o Orfeu tudo é pegadinha kkkk"),
  ],
};

/** Conversas novas do pacote cotidiano (aparecem antes do Guarda-Volumes). */
const vovo: Conversation = {
  id: "c-vovo", person: { id: "p-vovo", name: "Vovó Zélia 🌿", avatarSeed: "vovo-zelia" },
  preview: "Lembra de se agasalhar de manhã, o Bosque amanhece frio.", time: "21 SET",
  messages: [
    them("xv01", "02 AGO · 08:00", "Filha, já tomou o chá de erva-doce que te mandei?"),
    mata("xv02", "02 AGO · 08:20", "Tomei, vó. Obrigada."),
    them("xv03", "02 AGO · 08:21", "Come direito. Tá magra de tanta rosa."),
    them("xv04", "22 AGO · 19:40", "Seu tio Cipriano pergunta se você vai na Lua Lilás. Eu disse que sim e que vai de verde."),
    mata("xv05", "22 AGO · 19:50", "Vou de lilás, vó."),
    them("xv06", "22 AGO · 19:51", "Lilás? Quem te mandou?"),
    mata("xv07", "22 AGO · 19:52", "A moda 🙃"),
    them("xv09", "19 SET · 18:00", "Amanhã te ligo. Dorme cedo, flor."),
    them("xv10", "21 SET · 21:30", "Lembra de se agasalhar de manhã, o Bosque amanhece frio."),
  ],
};
const tuco: Conversation = {
  id: "c-tuco", person: { id: "p-tuco", name: "Tuco — ajudante do roseiral", avatarSeed: "tuco" },
  preview: "Chefa, arrumei o palco do Roseiral. Falta só o arco.", time: "21 SET",
  messages: [
    them("xt01", "11 AGO · 07:50", "Bom dia chefa. Terminei de regar o canteiro lilás."),
    mata("xt02", "11 AGO · 08:00", "Obrigada, Tuco. Cuidado com os espinhos do canteiro 4."),
    them("xt03", "11 AGO · 08:01", "Pode deixar! Posso levar uma muda pra minha mãe?"),
    mata("xt04", "11 AGO · 08:02", "Leva duas."),
    them("xt05", "03 SET · 13:10", "Chefa, apareceu um gnomo roubando morango."),
    mata("xt06", "03 SET · 13:12", "Deixa. Morango é pra dividir."),
    them("xt07", "21 SET · 08:30", "Chefa, arrumei o palco do Roseiral. Falta só o arco."),
    mata("xt08", "21 SET · 08:40", "Perfeito. Amanhã o arco é comigo."),
  ],
};
const folha: Conversation = {
  id: "c-folha", person: { id: "p-folha", name: "Gráfica Folha-Viva", avatarSeed: "folha-viva" },
  preview: "Pedido #7731 pronto para retirada.", time: "20 SET",
  messages: [
    them("xf01", "20 SET · 16:41", "Pedido #7731 recebido: 40 cópias (1 página), papel creme. Obrigada!"),
    them("xf02", "20 SET · 16:56", "Pedido #7731 pronto para retirada no balcão."),
  ],
};
export const novasConversas: Conversation[] = [vovo, tuco, folha];

/** Rótulo de figurinha em grupo: o texto vem como "Nome:". */
function figurinha(id: string, at: string, n: number, alt: string, who?: string | "them" | "victim"): Message {
  if (who === "victim") return fig(id, "victim", at, n, alt);
  if (who === "them" || who === undefined) return fig(id, "them", at, n, alt);
  return fig(id, "them", at, n, alt, who);
}
