import type { Note } from "../../types";
import { L } from "../localized";
import { CLUBE, riscar } from "./helpers";

/*
 * NOTAS (roteiro 6.8). A Agenda agora é um aplicativo próprio (calendar.ts).
 * Ajustes:
 *  - "Quem sabe de quê": a linha da Nina foi suavizada. No roteiro ela dizia, em nota aberta, que Nina é a irmãzinha da Lírio,
 *    o que entregava o motivo (Q5) sem precisar do Cadeado 2 (a carta, senha 0811). Agora a revelação só vem da carta.
 *  - Texto riscado (Aurora → Mata) usa caracteres combinados (riscar).
 *  - Cadeado: só a carta é trancada em Notas; a dica genérica vale para os três cadeados.
 */
const DICA = "As senhas são datas (dia e mês) que Mata guardou em mais de um lugar do celular.";

export const notes: Note[] = [
  {
    id: "n-carta", title: "Lírio — carta que nunca enviei", at: "08 NOV · editada em 21 SET 23:41", preview: "Conteúdo protegido",
    lock: { passcode: "0811", hint: DICA },
    body: [
      "Lírio,",
      "Hoje a roseira abriu a primeira flor lilás. Dizem que flor não sente. Eu juro que ela olhou para mim como você olhava quando eu errava a letra da música.",
      "Você pediu pouco: uma noite de eclipse e uma estrada. A gente te deu silêncio.",
      "Todo ano eu planto de novo o que a gente enterrou. Sem espinho, porque você já tinha sido ferida demais por nós.",
      "A sua irmãzinha cresceu. A Tonina chegou aqui com outro sobrenome e o seu nariz. Tem as suas mãos, só que mais firmes, e faz com pedra o que você fazia com a voz. Eu a chamei de afilhada para ter o direito de cuidar dela. Foi covardia vestida de carinho.",
      "Amanhã eu conto. Me espera?",
      "Se ela me odiar, eu entendo. Se ela quiser me ferir, eu também entendo. Mas, por favor, Lírio, se você puder, segure a mão dela. Ela é a única de nós que ainda tem a vida inteira pela frente.",
      "Sua Mata",
    ],
  },
  {
    id: "n-palco", title: "Para ler no palco", at: "21 SET · rascunho", preview: "Boa noite, Vila. Hoje eu quebro um juramento.",
    body: ["Boa noite, Vila. Hoje eu quebro um juramento. Há nove anos, na Noite do Eclipse, a Lírio Valverde não partiu por vontade própria. Ela foi impedida por seis amigas, eu entre elas, que acreditaram que ‘silêncio e âncora’ era só uma travessura. Éramos sete. Seis de nós fizeram o que fizeram. Uma nunca voltou. A voz dela era o ar dela. Eu não peço perdão. Peço que a verdade tenha lugar. À irmã dela, à família do mortal que ela amava e a nós mesmas: sinto muito. A. liderou. S., B., C., É. e eu seguimos."],
  },
  {
    id: "n-rosa", title: "Rosa-Lírio — diário de cultivo", at: "21 SET", preview: "Plantada em 08 NOV sobre o túmulo. Lilás, sem espinhos.",
    body: ["• Plantada em 08 NOV sobre o túmulo. Lilás, sem espinhos (eu a ensinei a não ferir).\n• Rosa de Coroação: haste 3. Corte em 45°, antes do orvalho secar. Tradição: quem corta é a presidente. Eu só preparo.\n• Luvas finas de seda para sentir a seiva.\n• Violeta: não me chama, não me pede nada. É a única flor que me deixa surda de planta. Só como em dia de folga, e nunca antes de mexer na terra.\n• Rosa não machuca. Se feriu alguém, não foi ela."],
  },
  {
    id: "n-datas", title: "Datas importantes", at: "21 SET", preview: "21/03 Eclipse (dia e mês, nunca esquecer)",
    body: ["21/03 Eclipse (dia e mês, nunca esquecer)\n08/11 Lírio (planto lilás)\n14/05 Nosso dia (S.)\n03/12 Aniversário da Nina (Antonina)\nTerças e quintas: Nina ajuda Cora no consultório\nPlantão da Cora: sexta e sábado, Santa Casa, ramal 214 (segredo)\nChave reserva do armário da Cora: gaveta da cozinha\n\nSenha da conversa antiga: o dia da noite sem lua\nSenha da carta: o dia dela\nSenha da compra: nosso dia"],
  },
  {
    id: "n-regimento", title: `Regimento do ${CLUBE}`, at: "compartilhado · editado por A.V.", preview: "1. A presidente tem sempre razão",
    body: ["1. A presidente tem sempre razão (parágrafo único: mesmo quando não tem).\n2. Look de evento não repete; quem repete justifica por escrito.\n3. Quem sai do grupo sai da mesa.\n4. Calouras entregam. Não perguntam.\n5. Segredo de Clube é segredo de Clube.\n6. Quem vaza, cai.\n7. Violeta é da Rainha."],
  },
  {
    id: "n-escala", title: "Escala de Calouras · semana 17–23 SET", at: "compartilhado", preview: "LUNA: Caixinha da Rainha · NINA: afinar a coroa",
    body: ["LUNA: Caixinha da Rainha (sexta, Doce Véu → Torre das Chamas), cartazes do palco.\nNINA: afinar a coroa, lembrancinhas (alfinetes de ametista).\n\nEditado por Luna em 20 SET 21:44: “troquei com a Nina, ok?”\nAprovado por A.V. em 21:50: “ok 🙂”"],
  },
  {
    id: "n-espinhos", title: "Caderno de Espinhos", at: "compartilhado · nove anos de crueldades", preview: "iniciais R., B., É.",
    body: [
      "(nove anos atrás, fev) “LÍRIO: quer ser livre. Quem fala demais, perde a voz. (R.)”\n“MATA: consciência demais. Perigosa em dia de festa. (R.)”\n“SIBILA: fantasma de biblioteca. Olha pra Mata como quem guarda segredo. Descobrir. (B.)”\n“CORA: trabalha com mortais. Basta uma palavra minha. (R.)”\n“ÉRIS: rosto emprestado. Lembrar a prova do Conselho. (R.)”\n“BRISA: fala demais, até comigo. Cortar. (R.)”\n“LUNA: sonha demais. Boa de enfeite. (É.)”\n“NINA: sem sobrenome de verdade. Olha demais, pergunta demais. Se perguntar de Lírio, mudar de assunto. (R.)”\n“MARGARIDA (Doce Véu): faz doce e fofoca. Fiado eterno. (B.)”",
    ],
  },
  {
    id: "n-cerimonia", title: "Lista da cerimônia — 22 SET", at: "21 SET", preview: "05h30 Colher a Rosa de Coroação",
    body: [L(
      `05h30 Colher a Rosa de Coroação ${riscar("Aurora")} eu (trocado em 21 SET)\n05h15 Comer a caixinha da Rainha (ordem real)\n06h30 Portal Sul, entregar a cópia assinada a C.\n10h Ensaio das ilusões (Éris)\n14h Prova do vestido da Rory\n16h Montar o palco\n20h Coroação, discurso “Para ler no palco”\nPedir à Sibila que sente na primeira fila\nLevar o anel`,
      `05h30 Pick the Coronation Rose ${riscar("Aurora")} instead of me (switched on 21 SEP)\n05h15 Eat the Queen's box (royal order)\n06h30 South Portal, deliver the signed copy to C.\n10h Illusion rehearsal (Éris)\n14h Rory's dress fitting\n16h Set up the stage\n20h Coronation, speech “To Read on Stage”\nAsk Sibila to sit in the front row\nBring the ring`,
      `05h30 Cosechar la Rosa de Coronación ${riscar("Aurora")} en mi lugar (cambiado el 21 SEP)\n05h15 Comer la cajita de la Reina (orden real)\n06h30 Portal Sur, entregar la copia firmada a C.\n10h Ensayo de ilusiones (Éris)\n14h Prueba del vestido de Rory\n16h Montar el escenario\n20h Coronación, discurso “Para leer en el escenario”\nPedirle a Sibila que se siente en la primera fila\nLlevar el anillo`,
    )],
  },
  {
    id: "n-quem-sabe", title: "Quem sabe de quê", at: "20 SET", preview: "Rory comandou a Travessura e me pagou 3 mil",
    body: ["Rory comandou a Travessura e me pagou 3 mil de “consultoria” para eu calar; não toquei no dinheiro; me usa de carteira e de portaria.\nSibila amo; vai perder a cadeira por minha causa.\nBrisa dona do @sussurros; dorme com o Dante.\nCora trabalha na Santa Casa dos mortais; cuidar.\nÉris usou o rosto da Rory na prova do Conselho.\nDante me mandou mensagem; bloqueei, não bloqueei, não importa.\nLuna sonha demais e sabe de menos; inocente do Pacto.\nNina preciso conversar com ela antes da Lua Lilás. Ela merece a verdade primeiro.\nHortênsia encobriu.\nCorvina sabe tudo que fede a culpa.\nCaio irmão do Davi; merece a verdade."],
  },
  {
    id: "n-cha", title: "Chá de lavanda e camomila", at: "12 SET", preview: "Duas colheres de lavanda, uma de camomila",
    body: ["Duas colheres de lavanda, uma de camomila; água quente, tampar por dez minutos. Não misturar com raiz de bruma: sono pesado demais."],
  },
  {
    id: "n-rascunho", title: "(sem título)", at: "22 SET · 06:14 · rascunho não enviado", preview: "o alfinete da caixa e igual ao da coro",
    body: ["o alfinete da caixa e igual ao da coro"],
  },
];
