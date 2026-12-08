import type { SocialComment, SocialPost, SocialProfile } from "../../types";
import { asset, photo } from "./helpers";

/*
 * RUÍDO DE MUNDO (Piklike). Posts do dia a dia de Daniele (usam as mesmas fotos da Galeria, 2022–2025), dois posts de Larissa em Lisboa
 * (patch V.1) e comentários banais em posts ordinários. Não mexe nas legendas nem nos comentários do roteiro.
 */
const pk = (id: string, path: string, alt: string) => photo(`sp-${id}`, path, alt);
const c = (id: string, author: string, text: string, at: string): SocialComment => ({ id, author, text, at });

export const postsRuido: SocialPost[] = [
  { id: "pk-lari-noite", author: "@larimonteiro", at: "18 JUL 2026", place: "Lisboa", likes: 164, media: [pk("lari-noite", "piklike/lari-noite.webp", "Larissa e uma amiga numa noite em Lisboa")],
    caption: "Sexta com a minha gente. Lisboa é pequena, mas a noite é grande 🌹",
    comments: [c("c1", "@mafalda.sousa", "Foi a melhor noite do mês!!", "18 JUL 2026"), c("c2", "@ceci.duarte", "Linda!! Saudade de você 😍", "18 JUL 2026"), c("c3", "@tavinho.monteiro", "Saudade, irmã. 😘", "19 JUL 2026")] },
  { id: "pk-lari-museu", author: "@larimonteiro", at: "14 JUN 2026", place: "Lisboa", likes: 131, media: [pk("lari-museu", "piklike/lari-museu.webp", "Larissa diante de uma pintura grande num museu")],
    caption: "Sem entender nada de arte, mas fazendo pose. 🖼️",
    comments: [c("c1", "@mafalda.sousa", "Tu e a obra, ambas icónicas.", "14 JUN 2026"), c("c2", "@danifreitas", "Hahaha ficou ótima!", "14 JUN 2026")] },
  { id: "pk-r-0612", author: "@danifreitas", at: "12 JUN 2022", place: "São Paulo", likes: 142, media: [pk("r0612", "fotos/img-20220612.webp", "Daniele e amigas numa casa noturna")],
    caption: "Sábado à noite com as melhores. Voltei pra casa sem voz.",
    comments: [c("c1", "@marinaprod", "Que noite!!", "12 JUN 2022"), c("c2", "@mel.sampa", "Me chama da próxima 😭", "13 JUN 2022")] },
  { id: "pk-r-1113", author: "@danifreitas", at: "13 NOV 2022", likes: 98, media: [pk("r1113", "avatar-dani.webp", "Selfie de Daniele em casa")],
    caption: "Domingo em casa, cabelo no alto e zero pressa.", comments: [c("c1", "@marinaprod", "Linda de qualquer jeito", "13 NOV 2022")] },
  { id: "pk-r-1129", author: "@danifreitas", at: "29 NOV 2022", place: "São Paulo", likes: 71, media: [pk("r1129", "fotos/img-20221129.webp", "Vagão de metrô vazio")],
    caption: "Metrô vazio é raridade. Aproveitei.", comments: [c("c1", "@bia_lima", "Isso é um milagre paulistano", "29 NOV 2022")] },
  { id: "pk-r-0216", author: "@danifreitas", at: "16 FEV 2023", place: "São Paulo", likes: 109, media: [pk("r0216", "fotos/img-20230216.webp", "Daniele e uma amiga passeando com um cachorro")],
    caption: "Passeio de quarta com a Mel e o Tobias (o cachorro, não o namorado).",
    comments: [c("c1", "@mel.sampa", "O Tobias mandou lembranças 🐕", "16 FEV 2023"), c("c2", "@luaprado", "Quero um Tobias", "17 FEV 2023")] },
  { id: "pk-r-0314", author: "@danifreitas", at: "14 MAR 2023", place: "São Paulo", likes: 188, media: [pk("r0314", "fotos/img-20230314.webp", "Daniele num bloco de rua de Carnaval")],
    caption: "Bloquinho atrasado. Nunca é tarde pra glitter.", comments: [c("c1", "@bia_lima", "Eu fui no ano passado e ainda tem glitter em casa", "14 MAR 2023"), c("c2", "@caio_ms", "Cadê o convite? 😂", "14 MAR 2023")] },
  { id: "pk-r-0315", author: "@danifreitas", at: "15 MAR 2023", place: "São Paulo", likes: 124, media: [pk("r0315", "fotos/img-20230315.webp", "Daniele num set de filmagem")],
    caption: "Dia de set: 14 horas de gravação e 1 café.", comments: [c("c1", "@marinaprod", "A rainha da claquete", "15 MAR 2023"), c("c2", "@vini.luz", "Foi a melhor luz que eu já fiz 😎", "15 MAR 2023")] },
  { id: "pk-r-1022", author: "@danifreitas", at: "22 OUT 2023", place: "Liberdade", likes: 116, media: [pk("r1022", "fotos/img-20231022.webp", "Daniele de boné e óculos escuros numa rua do bairro da Liberdade")],
    caption: "Passeio na Liberdade. Comi demais e não me arrependo.", comments: [c("c1", "@mel.sampa", "Me deve um pastel", "22 OUT 2023")] },
  { id: "pk-r-0816", author: "@danifreitas", at: "16 AGO 2024", place: "São Paulo", likes: 92, media: [pk("r0816", "fotos/img-20240816.webp", "Daniele com um hambúrguer e batatas numa rua")],
    caption: "Veredito do hambúrguer de rua: 9/10. Perdeu ponto pelo guardanapo.", comments: [c("c1", "@caio_ms", "Quero o endereço!", "16 AGO 2024"), c("c2", "@danifreitas", "Te mando por mensagem.", "16 AGO 2024")] },
  { id: "pk-r-0819", author: "@danifreitas", at: "19 AGO 2024", place: "Avenida Paulista", likes: 133, media: [pk("r0819", "fotos/img-20240819.webp", "Daniele numa avenida à noite, com luzes ao fundo")],
    caption: "Paulista de noite continua sendo o melhor cartão-postal.", comments: [c("c1", "@marinaprod", "Foto de capa!", "19 AGO 2024")] },
  { id: "pk-r-1126", author: "@danifreitas", at: "26 NOV 2024", place: "Arena", likes: 175, media: [pk("r1126", "fotos/img-20241126.webp", "Daniele numa arquibancada de estádio")],
    caption: "Fiel. Sempre. Mesmo depois do 2 a 0 de ontem.", comments: [c("c1", "@caio_ms", "Sofrimento é amor", "26 NOV 2024"), c("c2", "@marinaprod", "Te amo mas torço pro outro", "26 NOV 2024")] },
  { id: "pk-r-0120", author: "@danifreitas", at: "20 JAN 2025", place: "São Paulo", likes: 154, media: [pk("r0120", "fotos/img-20250120.webp", "Daniele num terraço com vista noturna da cidade")],
    caption: "Rooftop de aniversário da Mel. Parabéns de novo, amiga!", comments: [c("c1", "@mel.sampa", "Foi a melhor festa da minha vida ❤️", "20 JAN 2025")] },
  { id: "pk-r-0417", author: "@danifreitas", at: "17 ABR 2025", place: "Avenida Paulista", likes: 87, media: [pk("r0417", "fotos/img-20250417.webp", "Daniele numa avenida fechada para pedestres")],
    caption: "Paulista aberta pra gente. Sem carro, sem pressa.", comments: [c("c1", "@bia_lima", "Amo domingo nessa avenida", "17 ABR 2025")] },
  { id: "pk-r-0714", author: "@danifreitas", at: "14 JUL 2025", place: "São Paulo", likes: 103, media: [pk("r0714", "fotos/img-20250714.webp", "Daniele numa escada rolante de metrô")],
    caption: "Escada rolante e cara de quem dormiu pouco.", comments: [c("c1", "@marinaprod", "Eu também", "14 JUL 2025")] },
  { id: "pk-r-0920", author: "@danifreitas", at: "20 SET 2025", place: "Liberdade", likes: 79, media: [pk("r0920", "fotos/img-20250920.webp", "Daniele de boné e casaco numa rua do bairro da Liberdade")],
    caption: "Liberdade de novo. Boné e frio, combinação clássica.", comments: [c("c1", "@mel.sampa", "Já sei onde você almoçou", "20 SET 2025")] },
];

/** Comentários banais acrescentados a posts ordinários (por id do post). */
export const comentariosRuido: Record<string, SocialComment[]> = {
  "pk-0301": [c("x1", "@dj.kiko", "Esse balcão é de cinema mesmo.", "17 MAI 2024")],
  "pk-0323": [c("x1", "@paulo.vinil", "Parabéns pela reabertura! Vinil de qualidade, hein.", "14 OUT 2023"), c("x2", "@mel.sampa", "Fui sábado: o chopp é ótimo.", "15 OUT 2023"), c("x3", "@dj.kiko", "Posso tocar aí qualquer dia?", "15 OUT 2023"), c("x4", "@seisdecopasbar", "Manda o set que a gente avalia 🎧", "15 OUT 2023")],
  "pk-0324": [c("x1", "@paulo.vinil", "Já reservei!", "21 OUT 2026"), c("x2", "@luaprado", "Vou levar minha turma de teatro.", "21 OUT 2026")],
  "pk-0307": [c("x1", "@dj.kiko", "Vai ser histórico!", "10 ABR 2025"), c("x2", "@mel.sampa", "Já comprei o ingresso.", "10 ABR 2025")],
  "pk-0320": [c("x1", "@mafalda.sousa", "Que vista!", "30 SET 2025"), c("x2", "@ceci.duarte", "Linda janela.", "30 SET 2025")],
  "pk-0302": [c("x1", "@mel.sampa", "Te amo, amiga.", "11 DEZ 2024")],
};

const prof = (handle: string, displayName: string, bio: string, followers: number, following = 200, posts = 25): SocialProfile => ({ handle, displayName, bio, avatarSeed: handle, posts, followers, following });
export const peopleRuido: SocialProfile[] = [
  prof("@mel.sampa", "Mel", "Amiga de Dani. Tobias é o cachorro.", 620, 410, 140),
  prof("@luaprado", "Luana Prado", "Teatro e bolo de limão.", 280, 190, 60),
  prof("@dj.kiko", "DJ Kiko", "Vinil, funk e eventos.", 1450, 600, 210),
  prof("@paulo.vinil", "Paulo", "Colecionador de discos.", 330, 280, 90),
  prof("@mafalda.sousa", "Mafalda Sousa", "Lisboa.", 510, 340, 75),
  prof("@vini.luz", "Vini · Iluminação", "Técnico de luz.", 380, 260, 55),
];
