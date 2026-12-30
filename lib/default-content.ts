/**
 * Contenu de départ, repris du cahier des charges.
 * Il est copié dans la base par `npm run db:seed`, puis se modifie dans le
 * back-office. Il s'affiche aussi si la base est inaccessible.
 * Les photos de /images/demo sont fictives : à remplacer avant la mise en ligne.
 */
export const defaultUnivers = [
  {
    slug: "bijoux-accessoires",
    image: "/images/demo/univers-bijoux.jpg",
    title: "Bijoux & accessoires",
    subtitle: "Des petits éclats à porter.",
    summary:
      "De petites créations à porter, délicates, colorées ou plus intemporelles.",
    description:
      "Boucles d’oreilles, pendentifs, porte-clés et petits accessoires prennent forme autour des couleurs, des fleurs, des inclusions et des jeux de transparence.\n\nChaque pièce est réalisée à la main, en exemplaire unique ou en petite série.",
    imagePosition: "left",
  },
  {
    slug: "lecture-papeterie",
    image: "/images/demo/univers-lecture.jpg",
    title: "Lecture & papeterie",
    subtitle: "Pour accompagner vos moments de lecture.",
    summary:
      "Marque-pages et petits accessoires imaginés pour accompagner vos moments de lecture.",
    description:
      "Marque-pages en résine, accessoires et petits objets viennent se glisser entre les pages pour apporter une touche de couleur et de poésie aux moments de lecture.\n\nDes créations à garder près de soi, à collectionner ou à offrir aux amoureux des livres.",
    imagePosition: "right",
  },
  {
    slug: "objets-en-resine",
    image: "/images/demo/univers-resine.jpg",
    title: "Autres objets en résine",
    subtitle: "La matière comme terrain de création.",
    summary:
      "Transparence, inclusions, fleurs, couleurs et jeux de lumière donnent naissance à des objets décoratifs uniques.",
    description:
      "J’aime la résine pour toutes les possibilités qu’elle offre : transparence, profondeur, couleurs, fleurs, éclats, inclusions et jeux de lumière.\n\nVide-poches, coupelles, objets décoratifs et pièces plus inattendues prennent forme au gré de mes expérimentations et de mes inspirations.",
    imagePosition: "left",
  },
  {
    slug: "bougies-ambiance",
    image: "/images/demo/univers-bougies.jpg",
    title: "Bougies & ambiance",
    subtitle: "Créer une atmosphère.",
    summary:
      "Des créations pensées pour apporter lumière, douceur et caractère à votre intérieur.",
    description:
      "Plus qu’un objet décoratif, une bougie transforme l’ambiance d’un intérieur.\n\nFormes, couleurs et détails sont travaillés pour créer des pièces qui trouvent leur place dans la décoration, allumées ou simplement exposées.",
    imagePosition: "right",
  },
  {
    slug: "jesmonite-matieres-minerales",
    image: "/images/demo/univers-jesmonite.jpg",
    title: "Jesmonite & matières minérales",
    subtitle: "Explorer de nouvelles matières.",
    summary:
      "Formes épurées, reliefs et textures minérales pour des objets décoratifs du quotidien.",
    description:
      "Formes épurées, reliefs, textures et effets minéraux ouvrent un nouveau terrain d’expérimentation.\n\nEntre objets décoratifs et pièces du quotidien, cet univers évolue au fil de mes recherches, de nouvelles techniques et de mes envies.",
    imagePosition: "left",
  },
];

// Collections de départ
export const defaultCollections = [
  {
    slug: "eclat-dore",
    image: "/images/demo/collection-dore.jpg",
    title: "Éclat Doré",
    subtitle: "Reflets d’une lumière précieuse.",
    summary:
      "Reflets chauds, transparence et touches dorées pour capter la lumière.",
    description:
      "Transparence, lumière et touches dorées se rencontrent dans une collection chaleureuse et élégante. Les inclusions dorées viennent capter la lumière et apporter à chaque création un éclat subtil, sans jamais masquer la matière.",
  },
  {
    slug: "jardin-secret",
    image: "/images/demo/collection-jardin.jpg",
    title: "Jardin Secret",
    subtitle: "La nature en inspiration.",
    summary:
      "Fleurs, végétaux et détails délicats composent un univers inspiré par la nature.",
    description:
      "Fleurs, végétaux et détails délicats composent un univers coloré et vivant. Chaque création capture un fragment de nature et le transforme en objet à garder près de soi, à porter ou à offrir.",
  },
  {
    slug: "eclat-givre",
    image: "/images/demo/collection-givre.jpg",
    title: "Éclat Givré",
    subtitle: "Une touche de fraîcheur.",
    summary:
      "Transparences glacées, effets givrés et nuances lumineuses inspirées par la fraîcheur de l’hiver.",
    description:
      "Transparences glacées, effets givrés et nuances lumineuses donnent à cette collection une atmosphère douce et cristalline. Inspirée par le froid, la lumière d’hiver et les matières translucides, Éclat Givré joue avec la transparence et les reflets.",
  },
  {
    slug: "eclosion",
    image: "/images/demo/collection-eclosion.jpg",
    title: "Éclosion",
    subtitle: "Une matière brute, une beauté singulière.",
    summary:
      "Éclats d’œufs d’autruche, textures naturelles et matières minérales pour une collection douce et organique.",
    description:
      "Éclats de coquilles d’œufs d’autruche, textures naturelles et matières minérales s’unissent pour donner naissance à une collection douce, organique et singulière. Les irrégularités de la coquille, ses nuances et ses fragments rendent chaque pièce différente et donnent à la collection son caractère unique.",
  },
];

/** Créations d'exemple, à supprimer quand les vraies seront saisies. */
export const defaultCreations = [
  example(
    "boucles-fleuries",
    "Boucles d’oreilles fleuries",
    1800,
    "creation-boucles",
    "bijoux-accessoires",
    "eclat-givre"
  ),
  example(
    "marque-pages-jardin",
    "Marque-pages Jardin",
    1200,
    "creation-marque-pages",
    "lecture-papeterie",
    "jardin-secret"
  ),
  example(
    "coupelle-doree",
    "Coupelle dorée",
    3200,
    "creation-coupelle",
    "objets-en-resine",
    "eclat-dore"
  ),
  example(
    "bougie-champetre",
    "Bougie champêtre",
    2200,
    "creation-bougie",
    "bougies-ambiance",
    "eclat-dore"
  ),
  example(
    "bougie-bulles",
    "Bougie bulles",
    1600,
    "creation-bougie-bulles",
    "bougies-ambiance",
    "eclosion"
  ),
  example(
    "plateau-givre",
    "Plateau givré",
    3800,
    "creation-plateau-givre",
    "objets-en-resine",
    "eclat-givre"
  ),
  example(
    "bougie-flocons",
    "Bougie flocons",
    2200,
    "creation-bougie-givree",
    "bougies-ambiance",
    "eclat-givre"
  ),
  example(
    "etiquette-personnalisee",
    "Étiquette personnalisée",
    900,
    "creation-etiquette",
    "jesmonite-matieres-minerales",
    "eclosion",
    true
  ),
  example(
    "porte-cles-prenom",
    "Porte-clés prénom",
    1500,
    "lab-resultat",
    "bijoux-accessoires",
    "eclat-dore",
    true
  ),
];

/** Raccourci pour écrire une création d'exemple. Le prix est en centimes. */
function example(
  slug: string,
  title: string,
  price: number,
  image: string,
  univers: string,
  collection: string,
  custom = false
) {
  return {
    slug: `exemple-${slug}`,
    title: `${title} (exemple)`,
    description:
      "Création fictive, affichée pour présenter la page. Le texte, le prix et la photo se modifient dans le back-office.",
    price,
    stock: 3,
    images: [`/images/demo/${image}.jpg`],
    univers,
    collection,
    custom,
  };
}
