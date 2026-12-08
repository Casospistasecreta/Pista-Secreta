import type { Conversation, Message } from "../../types";
import { asset, dani, grupo, ordenar, them } from "./helpers";

/*
 * RUÍDO DE MUNDO (Mensagens). Nada aqui tem a ver com o caso: serve para o aparelho parecer a vida real de uma produtora de 38 anos
 * e para as mensagens importantes ficarem misturadas ao cotidiano. Regras seguidas: nenhuma menção a Kelly, ao Gol, ao Galpão Aurora,
 * a Dona Neuza ou a lugares/horários que contradigam a Localização; nenhuma senha de 4 dígitos que se confunda com 0122/0308/2204.
 * Os horários respeitam o roteiro (ex.: o delivery do mercado sai às 14:50 de 07 NOV; a corrida termina às 23:35 de 06 NOV).
 */

/* --- extras que entram em conversas JÁ existentes (mescladas por data/hora) --- */
export const extraGrupo: Message[] = [
  grupo("gx01", "15 OUT 2024 · 20:05", "Bia", "Quem lembra o nome do professor de geografia que só falava de relevo?"),
  grupo("gx02", "15 OUT 2024 · 20:07", "Caio", "SEU HÉLIO!!"),
  grupo("gx03", "15 OUT 2024 · 20:09", "Rafa", "Seu Hélio e as maquetes de papel machê 😂"),
  grupo("gx04", "15 OUT 2024 · 20:15", "Dani", "Eu ainda tenho uma maquete de vulcão no armário da minha mãe"),
  grupo("gx05", "15 OUT 2024 · 20:16", "Bia", "Pelo amor, tira foto"),
  grupo("gx06", "21 AGO 2025 · 08:00", "Caio", "Feliz aniversário, Bia!! 🎂🎂"),
  grupo("gx07", "21 AGO 2025 · 08:12", "Dani", "Parabéns, Bia! Muita saúde e pouca segunda-feira 💛"),
  grupo("gx08", "21 AGO 2025 · 08:30", "Bia", "Obrigada, gente 😭 vou comer bolo no café da manhã e ninguém me julga"),
  grupo("gx09", "12 JAN 2026 · 19:40", "Caio", "Alguém indica dentista bom no centro? Tô com um siso reclamando"),
  grupo("gx10", "12 JAN 2026 · 19:48", "Dani", "A Dra. Paula é ótima. Mando o contato por aqui."),
  grupo("gx11", "12 JAN 2026 · 19:50", "Caio", "Mandou, vou ligar amanhã. Obrigado, Dani!"),
  grupo("gx12", "14 JUN 2026 · 21:03", "Caio", "Dia dos namorados e eu solteiro. Obrigado, Universo."),
  grupo("gx13", "14 JUN 2026 · 21:10", "Bia", "Sai com a gente, a mesa é de solteiros orgulhosos 🥂"),
  grupo("gx14", "18 SET 2026 · 22:20", "Bia", "Gente, lembram quando a gente achava que 30 anos era velhice?"),
  grupo("gx15", "18 SET 2026 · 22:26", "Caio", "Eu achava que aos 30 ia ter casa, cachorro e uma vida resolvida kkkk"),
  grupo("gx16", "18 SET 2026 · 22:31", "Dani", "Eu tenho uma planta. Tá viva. É o que conta."),
  grupo("gx17", "30 OUT 2026 · 20:12", "Caio", "Aviso: vou de terno branco no reencontro. Desafio quem aguenta."),
  grupo("gx18", "30 OUT 2026 · 20:15", "Bia", "Eu vou de lantejoula 💃"),
  grupo("gx19", "30 OUT 2026 · 20:21", "Dani", "Regra do dia: ninguém pode falar de trabalho 😂"),
  grupo("gx20", "03 NOV 2026 · 20:30", "Bia", "Alguém já sabe se vai ter opção vegetariana?"),
  grupo("gx21", "03 NOV 2026 · 20:41", "Dani", "Já está no buffet 👍"),
];

export const extraTavinho: Message[] = [
  them("tx01", "22 OUT 2026 · 18:05", "E aí, gostou da mesa grande?"),
  dani("tx02", "22 OUT 2026 · 18:20", "Amei o espaço. O vinil no balcão é lindo."),
  them("tx03", "22 OUT 2026 · 18:22", "Jazz de segunda a quarta. De quinta em diante é rock e MPB 🎶"),
  them("tx04", "24 OUT 2026 · 12:10", "Chegou o chopp novo. Vem provar quando puder."),
  dani("tx05", "24 OUT 2026 · 12:40", "Semana que vem passo."),
  them("tx06", "01 NOV 2026 · 21:00", "Fechei a playlist do dia 12. Quer mandar pedidos?"),
  dani("tx07", "01 NOV 2026 · 21:30", "Manda ver nos anos 2000. Pop punk, funk e axé."),
  them("tx08", "01 NOV 2026 · 21:31", "😂 deixa comigo."),
];

export const extraMae: Message[] = [
  them("mx01", "11 OUT 2026 · 09:20", "Filha, a Lu vai fazer 40! A festa é dia 14/11. Vem?"),
  dani("mx02", "11 OUT 2026 · 09:41", "Vou sim, mãe. Levo a sobremesa."),
  them("mx03", "11 OUT 2026 · 09:42", "Faz aquele pudim. Não compra pronto."),
  them("mx04", "25 OUT 2026 · 16:15", "Mandei a receita da lasanha pelo zap. Dá pra congelar."),
  dani("mx05", "25 OUT 2026 · 17:02", "Já vi. Vou testar semana que vem."),
  them("mx06", "29 OUT 2026 · 08:05", "Tá frio aí? Leva casaco."),
  dani("mx07", "29 OUT 2026 · 08:40", "Tá sim. Levo."),
];

export const extraMarina: Message[] = [
  dani("mnx01", "15 OUT 2026 · 11:20", "Aprovaram o orçamento da Casa de Cultura?"),
  them("mnx02", "15 OUT 2026 · 11:24", "Aprovaram!! 👏 Falta só a assinatura do diretor."),
  dani("mnx03", "15 OUT 2026 · 11:25", "Boaaa. Segura o contrato até eu revisar o cachê."),
  them("mnx04", "22 OUT 2026 · 15:50", "O Vini pediu duas diárias a mais pra montagem."),
  dani("mnx05", "22 OUT 2026 · 16:10", "Faz sentido. Fecha, mas põe no aditivo."),
  them("mnx06", "29 OUT 2026 · 10:30", "Café amanhã cedo pra fechar o cronograma?"),
  dani("mnx07", "29 OUT 2026 · 10:32", "Pode ser 9h."),
  them("mnx08", "06 NOV 2026 · 18:10", "Preciso remarcar a reunião de quarta. Pode ser quinta?"),
  dani("mnx09", "06 NOV 2026 · 18:20", "Pode."),
];

/* --- conversas NOVAS --- */
const pessoa = (id: string, name: string, seed: string, avatar?: string, subtitle?: string) => ({ id, name, avatarSeed: seed, avatarSrc: avatar ? asset(avatar) : undefined, subtitle });

const equipe: Conversation = {
  id: "c-equipe", person: pessoa("p-equipe", "Equipe · Casa de Cultura", "equipe", "mensagens/0109.webp", "Grupo de trabalho · Marina, Vini, Ju"),
  preview: "Vini: Cabo chegou. Todos os 12.", time: "06 NOV", unread: 3,
  messages: [
    grupo("e01", "14 OUT 2026 · 16:02", "Vini", "Pessoal, chegou o rider da banda. São 14 itens de som."),
    grupo("e02", "14 OUT 2026 · 16:10", "Ju", "Quantos canais de retorno?"),
    grupo("e03", "14 OUT 2026 · 16:12", "Vini", "Quatro. Mas eles disseram que querem oito."),
    grupo("e04", "14 OUT 2026 · 16:20", "Marina", "Quatro. Oito só se o cachê subir. Respondo hoje."),
    grupo("e05", "14 OUT 2026 · 16:31", "Dani", "Concordo com a Marina. Anexo a planilha de custos aqui embaixo."),
    grupo("e06", "19 OUT 2026 · 09:15", "Ju", "Bom dia! Subi o mapa de palco na pasta compartilhada."),
    grupo("e07", "19 OUT 2026 · 09:40", "Dani", "Valeu, Ju. Troca a escala de 1:50 pra 1:100, não cabe na folha."),
    grupo("e08", "19 OUT 2026 · 09:41", "Ju", "Feito 👍"),
    grupo("e09", "26 OUT 2026 · 14:22", "Vini", "Alguém sabe onde ficou o rolo de gaffer preto?"),
    grupo("e10", "26 OUT 2026 · 14:25", "Marina", "Na caixa azul, no fundo do depósito."),
    grupo("e11", "26 OUT 2026 · 14:26", "Vini", "Achei. Obrigado, anjo."),
    grupo("e12", "02 NOV 2026 · 09:05", "Ju", "Feriado hoje, pessoal. Só retomo amanhã."),
    grupo("e13", "02 NOV 2026 · 09:30", "Marina", "Bom feriado! Descansem."),
    grupo("e14", "05 NOV 2026 · 13:12", "Vini", "Fechei a lista de equipamento. 38 refletores no total."),
    grupo("e15", "05 NOV 2026 · 13:20", "Marina", "Perfeito. Dani, consegue revisar até segunda?"),
    grupo("e16", "05 NOV 2026 · 13:35", "Dani", "Reviso no domingo."),
    grupo("e17", "06 NOV 2026 · 17:20", "Vini", "Pessoal, chegou o cabo que faltava. Todos os 12."),
    grupo("e18", "06 NOV 2026 · 17:21", "Ju", "Maravilha!"),
    grupo("e19", "06 NOV 2026 · 17:25", "Marina", "Então segunda a gente confere tudo."),
  ],
};

const condominio: Conversation = {
  id: "c-condominio", person: pessoa("p-condominio", "Cond. Ed. Santa Cecília", "condominio", undefined, "Grupo de moradores"),
  preview: "Síndico: Lembrando da assembleia dia 18.", time: "07 NOV", unread: 2,
  messages: [
    grupo("co01", "05 OUT 2026 · 09:00", "Síndico", "Bom dia, moradores. O elevador social passará por manutenção na quarta, das 9h às 12h."),
    grupo("co02", "05 OUT 2026 · 09:30", "Apto 41", "Obrigada pelo aviso. E o de serviço?"),
    grupo("co03", "05 OUT 2026 · 09:35", "Síndico", "O de serviço funciona normalmente."),
    grupo("co04", "14 OUT 2026 · 18:10", "Síndico", "Lembrete: a coleta de recicláveis é às terças e sextas."),
    grupo("co05", "14 OUT 2026 · 18:45", "Apto 62", "Alguém achou uma chave de moto no hall? Só pergunto."),
    grupo("co06", "14 OUT 2026 · 19:05", "Portaria", "Nada na portaria, Sra. Márcia. Vou avisar o turno da noite."),
    grupo("co07", "28 OUT 2026 · 08:20", "Síndico", "Água fria cortada amanhã das 14h às 16h por reparo."),
    grupo("co08", "28 OUT 2026 · 08:25", "Apto 41", "Já encho os baldes 😅"),
    grupo("co09", "03 NOV 2026 · 12:00", "Síndico", "Convoco assembleia ordinária para o dia 18/11, às 19h30, no salão de festas. Pauta: reforma da fachada e prestação de contas."),
    grupo("co10", "03 NOV 2026 · 12:20", "Apto 62", "Presença confirmada."),
    grupo("co11", "07 NOV 2026 · 08:15", "Síndico", "Lembrando da assembleia dia 18. Quem não puder, mande procuração à portaria."),
    grupo("co12", "07 NOV 2026 · 08:40", "Apto 41", "Obrigada. Vou participar."),
  ],
};

const lu: Conversation = {
  id: "c-lu", person: pessoa("p-lu", "Lu (prima)", "lu", undefined, "Luana"),
  preview: "Lu: Só falta o bolo. Beijo!", time: "03 NOV",
  messages: [
    them("lu01", "11 OUT 2026 · 10:05", "Dani, minha mãe disse que você vai à festa dos 40! Confirmado?"),
    dani("lu02", "11 OUT 2026 · 10:20", "Confirmadíssimo. Levo o pudim da tia."),
    them("lu03", "11 OUT 2026 · 10:21", "😍😍 Vou pedir o bolo de limão, ok?"),
    dani("lu04", "11 OUT 2026 · 10:25", "Limão é perfeito."),
    them("lu05", "25 OUT 2026 · 15:30", "Comprou o presente? Eu vou de livro e vela. Minha prima é difícil rs."),
    dani("lu06", "25 OUT 2026 · 15:45", "Já peguei uma bolsa. Ela vai amar."),
    them("lu07", "25 OUT 2026 · 15:46", "Você é a prima favorita."),
    dani("lu08", "25 OUT 2026 · 15:48", "Você diz isso pra todas 😂"),
    them("lu09", "01 NOV 2026 · 20:12", "Mandou foto da festa da Tia Cida? Não achei nada no meu celular."),
    dani("lu10", "01 NOV 2026 · 20:40", "Mando amanhã. Estou tentando achar na galeria."),
    them("lu11", "03 NOV 2026 · 19:01", "Só falta o bolo. Beijo!"),
  ],
};

const dentista: Conversation = {
  id: "c-dentista", person: pessoa("p-dentista", "Dra. Paula (dentista)", "dentista", undefined, "Consultório"),
  preview: "Consultório: Lembrete da consulta 12/11.", time: "07 NOV", unread: 1,
  messages: [
    them("de01", "12 JAN 2026 · 09:00", "Bom dia, Daniele. Confirmamos sua consulta de revisão para 20/01 às 14h."),
    dani("de02", "12 JAN 2026 · 09:10", "Confirmado, obrigada."),
    them("de03", "20 JAN 2026 · 15:12", "Obrigada por vir. Retorno em 6 meses."),
    them("de04", "10 OUT 2026 · 10:00", "Olá, Daniele! Seu retorno está marcado para 12/11 às 10h. Confirma?"),
    dani("de05", "10 OUT 2026 · 10:22", "Confirmo."),
    them("de06", "07 NOV 2026 · 12:00", "Lembrete: sua consulta é na quinta, 12/11, às 10h."),
  ],
};

const buffet: Conversation = {
  id: "c-buffet", person: pessoa("p-buffet", "Buffet Sabor & Festa", "buffet", undefined, "Atendimento"),
  preview: "Buffet: Aguardamos o número final até 15/11.", time: "03 NOV",
  messages: [
    them("bu01", "12 OUT 2026 · 11:02", "Olá, Daniele! Segue o orçamento do evento de 12/12 para 45 convidados: salgados, doces e opção vegetariana."),
    dani("bu02", "12 OUT 2026 · 11:30", "Obrigada. Dá pra incluir mini-hambúrguer vegetariano?"),
    them("bu03", "12 OUT 2026 · 11:45", "Dá sim, sem custo extra até 10 unidades."),
    dani("bu04", "20 OUT 2026 · 09:10", "Fechado, então. Sinal no dia 28."),
    them("bu05", "28 OUT 2026 · 16:12", "Recebemos o sinal. Obrigada! O restante é pago na semana do evento."),
    dani("bu06", "28 OUT 2026 · 16:20", "Combinado."),
    them("bu07", "03 NOV 2026 · 10:30", "Aguardamos o número final de convidados até 15/11."),
  ],
};

const naveSom: Conversation = {
  id: "c-nave", person: pessoa("p-nave", "Zé · Nave Som", "nave", undefined, "Equipe de som"),
  preview: "Zé: Confirma o horário de montagem até sábado.", time: "06 NOV",
  messages: [
    them("nv01", "14 OUT 2026 · 15:10", "Dani, fechei o orçamento do som pro dia 12: caixas, mesa e microfones."),
    dani("nv02", "14 OUT 2026 · 15:30", "Obrigada, Zé. Quantos microfones?"),
    them("nv03", "14 OUT 2026 · 15:32", "Quatro sem fio e dois de mão."),
    dani("nv04", "14 OUT 2026 · 15:40", "Perfeito."),
    them("nv05", "27 OUT 2026 · 10:00", "Passo no bar essa semana pra medir o espaço."),
    dani("nv06", "27 OUT 2026 · 10:20", "Combinado. Fala com o Tavinho, é o dono."),
    them("nv07", "06 NOV 2026 · 11:05", "Confirma o horário de montagem até sábado."),
  ],
};

const avisos: Conversation = {
  id: "c-avisos", person: pessoa("p-avisos", "Avisos e códigos (SMS)", "avisos", undefined, "Bancos, entregas, corridas"),
  preview: "Mercado Express: pedido saiu para entrega.", time: "07 NOV", unread: 2,
  messages: [
    them("av01", "28 OUT 2026 · 16:11", "NOVA: compra aprovada R$ 2.400,00 em BUFFET SABOR E FESTA. Não reconhece? Ligue 4000 0000."),
    them("av02", "02 NOV 2026 · 08:56", "NOVA: compra aprovada R$ 120,00 em FLORICULTURA SANTA CECILIA."),
    them("av03", "03 NOV 2026 · 06:01", "Seu pagamento de streaming foi aprovado. R$ 39,90."),
    them("av04", "04 NOV 2026 · 14:21", "NOVA: pagamento de R$ 24,50 realizado."),
    them("av05", "05 NOV 2026 · 20:12", "Seu pedido de comida foi confirmado. Chega em 35 min."),
    them("av06", "06 NOV 2026 · 23:12", "Sua corrida chegou. Valor estimado R$ 22,40."),
    them("av07", "06 NOV 2026 · 23:35", "Corrida concluída. Obrigado por viajar com a gente."),
    them("av08", "07 NOV 2026 · 14:12", "Mercado Express: seu pedido #7731 foi confirmado."),
    them("av09", "07 NOV 2026 · 14:50", "Mercado Express: seu pedido saiu para entrega."),
    them("av10", "07 NOV 2026 · 17:53", "NOVA: transferência PIX enviada, R$ 600,00."),
  ],
};

const studio: Conversation = {
  id: "c-studio", person: pessoa("p-studio", "Studio Corpo", "studio", undefined, "Academia"),
  preview: "Studio: Aula de sábado 14/11 mantida.", time: "04 NOV",
  messages: [
    them("st01", "01 OUT 2026 · 07:00", "Bom dia! Sua mensalidade de outubro foi confirmada. Boa semana de treino."),
    them("st02", "20 OUT 2026 · 18:05", "Aula de quarta cancelada por manutenção do ar-condicionado. Reposição sexta, 7h."),
    dani("st03", "20 OUT 2026 · 18:30", "Ok, obrigada."),
    them("st04", "01 NOV 2026 · 09:31", "Mensalidade de novembro confirmada. Bom treino!"),
    them("st05", "04 NOV 2026 · 09:00", "Aula de sábado, 14/11, mantida. Traga toalha."),
  ],
};

const bia: Conversation = {
  id: "c-bia", person: pessoa("p-bia", "Bia Lima", "bia", undefined, "Turma 2006"),
  preview: "Bia: Depois me conta como foi!", time: "30 OUT",
  messages: ordenar([
    them("bi01", "10 MAR 2026 · 22:15", "Dani, você viu a série nova sobre os anos 2000? Tô chorando de rir."),
    dani("bi02", "10 MAR 2026 · 22:30", "Comecei ontem! O figurino é perfeito."),
    them("bi03", "10 MAR 2026 · 22:31", "Pelo amor, não conta o final."),
    dani("bi04", "10 MAR 2026 · 22:32", "Prometo."),
    them("bi05", "21 AGO 2025 · 12:10", "Obrigada pelos parabéns, amiga! Vamos marcar um almoço?"),
    dani("bi06", "21 AGO 2025 · 12:30", "Marcamos. Só não em semana de montagem."),
    them("bi07", "15 JUL 2026 · 19:20", "Tô pensando em fazer curso de cerâmica. Vem comigo?"),
    dani("bi08", "15 JUL 2026 · 19:40", "Vou ver agenda. Preciso de hobby que não seja tela."),
    them("bi09", "30 OUT 2026 · 20:25", "Depois me conta como foi a degustação!"),
    dani("bi10", "30 OUT 2026 · 20:40", "Conto. Ainda não marquei."),
  ], []),
};

export const conversasRuido: Conversation[] = [condominio, avisos, dentista, equipe, naveSom, lu, buffet, studio, bia];
