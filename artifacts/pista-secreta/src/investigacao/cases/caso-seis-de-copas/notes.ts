import type { Note } from "../../types";
import { photo } from "./helpers";

/*
 * NOTAS (roteiro §11). As primeiras são confusas e emocionais; as últimas, organizadas e urgentes. Mais recentes primeiro.
 * Cadeado: só a Nota 12 (Dona Neuza) é trancada aqui; PIN 0308 (aniversário de Kelly).
 * AJUSTES: (1) Nota 10 diz “14 minutos”, que é o tempo certo entre a resposta de Lari (20:58) e o SMS (21:12); (2) a Nota 6 ganhou uma frase
 * sobre como Dani conseguiu o número de Gilberto (o roteiro não explicava); (3) o histórico do navegador está no print da galeria
 * (PRINT_20261107_1612, refeito) e em texto numa Nota; (4) “pesquisas de lugar” (§9) viraram uma nota banal.
 */
const DICA = "As senhas são horas e datas que Daniele guardou nas Notas e em outros aplicativos.";

export const notes: Note[] = [
  { id: "n13", title: "Última", at: "07 NOV · 19:38", pinned: true, preview: "Se alguém encontrar isso: não procure o meu endereço.",
    body: ["Se alguém encontrar isso: não procure o meu endereço. Compare as duas fotografias: a do carro e a da praça. A primeira mostra quem. A segunda mostra onde. Não fale do reencontro com ninguém. A pessoa que vai me abrigar nunca fez parte daquilo, só perdeu. Vou levar o cartão, o HD e a cópia dos quadros para quem possa publicar. Eu preciso de tempo."] },
  { id: "n12", title: "Dona Neuza (não enviei)", at: "02 NOV", preview: "Conteúdo protegido", lock: { passcode: "0308", hint: DICA },
    body: [
      "Dona Neuza, sou a Daniele, colega da Ce e da Kelly. A senhora me serviu café na sala em 2005 e eu nunca mais voltei de verdade.",
      "Em dezembro de 2006 a Kelly esteve no bar com a gente. Eu disse à polícia que não. Ninguém disse. A senhora passou vinte anos achando que ela tinha ido a uma festa que não existia.",
      "Não vou escrever tudo aqui. Quero dizer pessoalmente, e quero levar o que descobri. Se a senhora puder me deixar ficar alguns dias, eu explico. Se não puder, eu entendo e vou embora sem pedir nada. Dani.",
    ] },
  { id: "n10", title: "Larissa", at: "07 NOV", preview: "Ela foi embora. Não foi levada. Não está morta.",
    body: ["Ela foi embora. Não foi levada. Não está morta. O SMS chegou 14 minutos depois de a Lari ver minha mensagem: ela contou pra alguém. Não foi por mal, ela tem medo. O pai dela morreu em 2019 e a mãe não usa celular. Sobra um. Não posso contar com ela, mas também não posso colocar tudo nas costas dela."] },
  { id: "n9", title: "Praça", at: "07 NOV", preview: "Ela gostava de esperar ali.",
    body: ["Ela gostava de esperar ali. Não gostava muito do bar. Sempre dizia que preferia ficar do lado de fora. A foto antiga mostra o banco e o portão azul do prédio dela. Se eu precisar desaparecer, não vou escolher um lugar que ele conheça. Vou escolher um lugar que ele não consiga entender: a casa de quem ele nunca olhou nos olhos."] },
  { id: "n8b", title: "Série?", at: "07 NOV · 08:30", preview: "Quem faz série faz por gosto.",
    body: ["Quem faz série faz por gosto. Isso tem hora marcada, sacola de presente e guardanapo novo. Alguém está interpretando uma série. Mas dois já morreram. Esse é o problema."] },
  { id: "n8", title: "O que a câmera pegou", at: "06 NOV · 23:50", preview: "Vi o final. Não vou descrever aqui.",
    body: ["Vi o final. Não vou descrever aqui. Quem abrir isto: olha o quadro 3 com atenção. Eu conheço esse carro. Eu andei nesse carro. Várias vezes. A gente entrava nele rindo. Não vou escrever o nome. Se este celular cair na mão errada antes da hora, ele sabe que eu sei."] },
  { id: "n7", title: "Não foi uma brincadeira", at: "06 NOV", preview: "Eu contei. Marcelo organizou. Rafael filmou.",
    body: ["Eu contei. Marcelo organizou. Rafael filmou. Cecília fez a Kelly beber. Larissa tentou impedir que o vídeo circulasse. Gilberto foi humilhado. E eu fiquei quieta. Não posso dizer que fui a única culpada. Também não posso dizer que não tive culpa."] },
  { id: "n6", title: "Gilberto", at: "05 NOV", preview: "Ele sempre lembrava das coisas pequenas.",
    body: ["Ele sempre lembrava das coisas pequenas: a sala, os professores, as datas, o que cada um tinha dito. Eu achava que era só memória boa. Talvez ele nunca tenha esquecido nada. Preciso conferir os horários dele antes de acusar alguém. Eu não quero ser a internet.", "O número dele eu consegui com a secretaria da Godofredo, depois de insistir."] },
  { id: "n5b", title: "Lista", at: "05 NOV", preview: "1/6 organizou. 2/6 filmou.",
    body: ["1/6 organizou. 2/6 filmou. 3/6 a que contou: eu. 4/6 a que fez beber: a Ce. 5/6 a que mentiu: a Lari. 6/6, o que ficou… quem? O Gil, claro. Ou ninguém. Ou o que ficava do lado de fora."] },
  { id: "n5", title: "Os seis", at: "05 NOV", preview: "Marcelo — morto. Rafael — morto.",
    body: ["Marcelo — morto. Rafael — morto. Larissa — Lisboa. Cecília — Dublin. Gilberto — respondeu, seco. Eu — não sei se estou sendo observada. Kelly — morta em 2006. Não são seis mortos. Não posso confundir o grupo com as pessoas em perigo. E sempre tinha alguém do lado de fora esperando a gente. Buzinando."] },
  { id: "n4c", title: "Capacho", at: "04 NOV · 08:05", preview: "Carta no capacho. Seis de copas.",
    body: ["Carta no capacho. Seis de copas. Atrás, 3/6. Ninguém tocou a campainha. Se eu sou a terceira, quem são a quarta e a quinta? A Ce. A Lari. Ele sabe os nossos endereços."] },
  { id: "n4b", title: "Convite virou aviso", at: "04 NOV", preview: "Todo mundo recebeu o convite em outubro de 2024.",
    body: ["Todo mundo recebeu o convite em outubro de 2024: seis de copas, com 12/12/2026 atrás. Eu guardei. A Débora disse que a polícia achou um na gaveta do Marcelo. Na coroa da Pri tinha outro. Se alguém usa o mesmo cartão pra parecer aviso, quem usa? Ou o convite virou aviso mesmo?"] },
  { id: "n4", title: "Rafael", at: "04 NOV", preview: "Ele tinha o vídeo.",
    body: ["Ele tinha o vídeo. Mas disse que tinha achado “coisa a mais” no cartão. Por que não me contou antes? Por que deixou uma caixa com a Pri?"] },
  { id: "n3", title: "Marcelo", at: "04 NOV", preview: "10 de dezembro. O guardanapo.",
    body: ["10 de dezembro. O guardanapo. A Débora me mandou as fotos. A frase era nossa: a gente sempre dizia que ia embora depois da última rodada. Quem mais lembraria? E ele escreveu pra mim que ia conversar com “um velho conhecido”. Quem?"] },
  { id: "n2", title: "Kelly", at: "03 NOV", preview: "Ela saiu antes de todo mundo.",
    body: ["Ela saiu antes de todo mundo. Eu não vi o que aconteceu na rua. Ninguém viu. Quando a polícia foi na escola, a gente disse que ninguém tinha visto a Kelly naquela noite. É estranho pensar que uma mentira tão pequena pode durar vinte anos."] },
  { id: "n1", title: "Aquela noite", at: "03 NOV", preview: "Eu tinha esquecido o quanto aquele lugar era feio.",
    body: ["Eu tinha esquecido o quanto aquele lugar era feio. A parede amarela, as mesas de madeira, a televisão ligada sem ninguém assistindo. A gente achava tudo muito divertido. Não lembro quem teve a ideia primeiro. Lembro de ter contado pro Marcelo. Lembro de ter rido. E lembro da cara do Gilberto depois. Não sei em que momento a gente decidiu que aquilo não era importante."] },
  { id: "n11", title: "Datas e senhas", at: "01 NOV", preview: "03/08 — aniversário da Kelly",
    body: [
      "03/08 — aniversário da Kelly · 22/04 — Rafa · 10/12 — Marcelo · 15/12 — flores pra Dona Neuza (todo ano, sem nome)",
      "12/12 — reencontro (buffet, som, lista) · Chave reserva com a Marina",
      "Senhas que eu sempre esqueço: conversa antiga da Lari = a hora em que a Kelly morreu (4 números) · rascunho pra Dona Neuza = aniversário da Kelly (dia e mês) · transação trancada = o dia em que o Rafa morreu (dia e mês)",
    ] },
  { id: "n-playlist", title: "Playlist 12/12 (ideias)", at: "01 NOV", preview: "pop punk, funk 2000, axé, MPB", body: ["Ideias de playlist pro reencontro: pop punk, funk dos anos 2000, axé, rock nacional, MPB pra desacelerar. Pedir pro Tavinho deixar o jazz só no início."] },
  { id: "n-mercado", title: "Lista do mercado", at: "31 OUT", preview: "arroz, café, leite de aveia", body: ["arroz · café · leite de aveia · tomate · sabão em pó · papel higiênico · pão integral · queijo minas"] },
  { id: "n-presente", title: "Presente da Lu (40 anos)", at: "24 OUT", preview: "livro, vale-spa ou bolsa", body: ["livro? vale-spa? bolsa? (a Lu perdeu a carteira em agosto). Pedir a nota de troca."] },
  { id: "n-filmes", title: "Filmes pra ver", at: "10 OUT", preview: "documentário de polvos, comédia romântica", body: ["documentário sobre polvos (indicação da Bruna) · aquela série dos anos 2000 que a Bia comentou · comédia romântica ruim pra um domingo"] },
  { id: "n-mapa", title: "Mapa · pesquisas recentes", at: "05 NOV", preview: "Praça Rotary · Bar Seis de Copas · Escola · Delegacia",
    body: ["Praça Rotary (03 NOV) · Bar Seis de Copas, endereço antigo (04 NOV) · Escola Godofredo Furtado (05 NOV) · Delegacia, arquivo de boletins (04 NOV)"] },
  { id: "n-historico", title: "Histórico do navegador (captura)", at: "07 NOV · 16:12", preview: "Capturas de tela",
    body: ["03 NOV: “Marcelo Diogo morte consultório” · “Rafael Sampaio produtor morte galpão” · “Seis de Copas perfil anônimo fórum”", "04 NOV: “Escola Godofredo Furtado turma 2006” · “Kelly Duarte atropelamento 2006” · “como pedir cópia de boletim antigo”", "05 NOV: “Gilberto Felix técnico enfermagem” · “como recuperar arquivo apagado cartão xD”", "06 NOV: “Praça Rotary Santa Cecília” · “Larissa Monteiro Lisboa” · “Gol prata 2002 farol direito adesivo leão”", "07 NOV: “como compartilhar localização sem histórico” · “abrigo temporário São Paulo” · “como entregar prova à polícia sem ser seguida” · “jornalista investigativo contato”"],
    media: [photo("nh-print", "fotos/print-20261107-1612.webp", "Histórico de navegação")] },
  { id: "n-buffet", title: "Buffet 12/12", at: "28 OUT", preview: "salgados, doces, vegetariano", body: ["Buffet 12/12: salgados, doces, vegetariano"] },
  { id: "n-festival", title: "Roteiro do Festival", at: "10 ABR 2025", preview: "passagem de som 15h", body: ["Roteiro do Festival: passagem de som 15h"] },
];
