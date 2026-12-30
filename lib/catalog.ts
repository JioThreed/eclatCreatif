/**
 * Contenu du catalogue.
 * Ces textes viennent des maquettes du cahier des charges. Les fonctions sont
 * asynchrones pour pouvoir lire la base de données dès que le back-office
 * existera, sans modifier les pages.
 */
export type Univers = {
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  description: string[];
  image?: string;
  /** Côté de l'image principale, réglable depuis le back-office. */
  imagePosition: "left" | "right";
};

export type Collection = {
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  description: string;
  image?: string;
};

export type Creation = {
  slug: string;
  title: string;
  price: number;
  image?: string;
};

const univers: Univers[] = [
  {
    slug: "bijoux-accessoires",
    title: "Bijoux & accessoires",
    subtitle: "Des petits éclats à porter.",
    summary:
      "De petites créations à porter, délicates, colorées ou plus intemporelles.",
    description: [
      "Boucles d’oreilles, pendentifs, porte-clés et petits accessoires prennent forme autour des couleurs, des fleurs, des inclusions et des jeux de transparence.",
      "Chaque pièce est réalisée à la main, en exemplaire unique ou en petite série.",
    ],
    imagePosition: "left",
  },
  {
    slug: "lecture-papeterie",
    title: "Lecture & papeterie",
    subtitle: "Pour accompagner vos moments de lecture.",
    summary:
      "Marque-pages et petits accessoires imaginés pour accompagner vos moments de lecture.",
    description: [
      "Marque-pages en résine, accessoires et petits objets viennent se glisser entre les pages pour apporter une touche de couleur et de poésie aux moments de lecture.",
      "Des créations à garder près de soi, à collectionner ou à offrir aux amoureux des livres.",
    ],
    imagePosition: "right",
  },
  {
    slug: "objets-en-resine",
    title: "Autres objets en résine",
    subtitle: "La matière comme terrain de création.",
    summary:
      "Transparence, inclusions, fleurs, couleurs et jeux de lumière donnent naissance à des objets décoratifs uniques.",
    description: [
      "J’aime la résine pour toutes les possibilités qu’elle offre : transparence, profondeur, couleurs, fleurs, éclats, inclusions et jeux de lumière.",
      "Vide-poches, coupelles, objets décoratifs et pièces plus inattendues prennent forme au gré de mes expérimentations et de mes inspirations.",
    ],
    image: "/images/bonbonnieres-champignon.jpg",
    imagePosition: "left",
  },
  {
    slug: "bougies-ambiance",
    title: "Bougies & ambiance",
    subtitle: "Créer une atmosphère.",
    summary:
      "Des créations pensées pour apporter lumière, douceur et caractère à votre intérieur.",
    description: [
      "Plus qu’un objet décoratif, une bougie transforme l’ambiance d’un intérieur.",
      "Formes, couleurs et détails sont travaillés pour créer des pièces qui trouvent leur place dans la décoration, allumées ou simplement exposées.",
    ],
    imagePosition: "right",
  },
  {
    slug: "jesmonite-matieres-minerales",
    title: "Jesmonite & matières minérales",
    subtitle: "Explorer de nouvelles matières.",
    summary:
      "Formes épurées, reliefs et textures minérales pour des objets décoratifs du quotidien.",
    description: [
      "Formes épurées, reliefs, textures et effets minéraux ouvrent un nouveau terrain d’expérimentation.",
      "Entre objets décoratifs et pièces du quotidien, cet univers évolue au fil de mes recherches, de nouvelles techniques et de mes envies.",
    ],
    imagePosition: "left",
  },
];

const collections: Collection[] = [
  {
    slug: "eclat-dore",
    title: "Éclat Doré",
    subtitle: "Reflets d’une lumière précieuse.",
    summary:
      "Reflets chauds, transparence et touches dorées pour capter la lumière.",
    description:
      "Transparence, lumière et touches dorées se rencontrent dans une collection chaleureuse et élégante. Les inclusions dorées viennent capter la lumière et apporter à chaque création un éclat subtil, sans jamais masquer la matière.",
  },
  {
    slug: "jardin-secret",
    title: "Jardin Secret",
    subtitle: "La nature en inspiration.",
    summary:
      "Fleurs, végétaux et détails délicats composent un univers inspiré par la nature.",
    description:
      "Fleurs, végétaux et détails délicats composent un univers coloré et vivant. Chaque création capture un fragment de nature et le transforme en objet à garder près de soi, à porter ou à offrir.",
  },
  {
    slug: "eclat-givre",
    title: "Éclat Givré",
    subtitle: "Une touche de fraîcheur.",
    summary:
      "Transparences glacées, effets givrés et nuances lumineuses inspirées par la fraîcheur de l’hiver.",
    description:
      "Transparences glacées, effets givrés et nuances lumineuses donnent à cette collection une atmosphère douce et cristalline. Inspirée par le froid, la lumière d’hiver et les matières translucides, Éclat Givré joue avec la transparence et les reflets.",
  },
  {
    slug: "eclosion",
    title: "Éclosion",
    subtitle: "Une matière brute, une beauté singulière.",
    summary:
      "Éclats d’œufs d’autruche, textures naturelles et matières minérales pour une collection douce et organique.",
    description:
      "Éclats de coquilles d’œufs d’autruche, textures naturelles et matières minérales s’unissent pour donner naissance à une collection douce, organique et singulière. Les irrégularités de la coquille, ses nuances et ses fragments rendent chaque pièce différente et donnent à la collection son caractère unique.",
  },
];

const creations: Creation[] = [];

export async function getUnivers() {
  return univers;
}

export async function getCollections() {
  return collections;
}

export async function getLatestCreations(limit = 6) {
  return creations.slice(0, limit);
}
