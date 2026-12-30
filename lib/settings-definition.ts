/**
 * Réglages modifiables dans Administration > Réglages et photos du site.
 * Pour ajouter un réglage, il suffit d'ajouter une ligne ici.
 */
export type SettingField = {
  // Nom du réglage dans la base
  key: string;

  // Nom affiché dans le back-office
  label: string;

  type: "text" | "url" | "image";
  /** Valeur utilisée tant que rien n'est enregistré. */
  fallback?: string;
};

export type SettingGroup = {
  title: string;
  help?: string;
  fields: SettingField[];
};

// Adresse d'une photo fictive
const demo = (name: string) => `/images/demo/${name}.jpg`;

/** Raccourci pour déclarer une photo et son image fictive. */
function photo(
  key: string,
  label: string,
  file: string
): SettingField {
  return {
    key: `photo.${key}`,
    label,
    type: "image",
    fallback: demo(file),
  };
}

// Les réglages, regroupés comme dans le back-office
export const settingGroups: SettingGroup[] = [
  {
    title: "Boutique et réseaux sociaux",
    help: "Tant qu'un lien est vide, son bouton reste inactif sur le site.",
    fields: [
      {
        key: "shop",
        label: "Lien de la boutique (Etsy)",
        type: "url",
      },
      { key: "instagram", label: "Instagram", type: "url" },
      { key: "tiktok", label: "TikTok", type: "url" },
      { key: "pinterest", label: "Pinterest", type: "url" },
    ],
  },
  {
    title: "Informations légales",
    help: "Reprises dans les mentions légales et les CGV. À compléter avant la mise en ligne.",
    fields: [
      {
        key: "legal.name",
        label: "Nom / prénom ou raison sociale",
        type: "text",
      },
      {
        key: "legal.legalForm",
        label: "Forme juridique",
        type: "text",
      },
      {
        key: "legal.address",
        label: "Adresse professionnelle",
        type: "text",
      },
      {
        key: "legal.siret",
        label: "SIREN / SIRET",
        type: "text",
      },
      {
        key: "legal.email",
        label: "Adresse e-mail",
        type: "text",
      },
      { key: "legal.phone", label: "Téléphone", type: "text" },
      {
        key: "legal.publisher",
        label: "Directeur de la publication",
        type: "text",
      },
      { key: "legal.hostName", label: "Hébergeur", type: "text" },
      {
        key: "legal.hostAddress",
        label: "Adresse de l'hébergeur",
        type: "text",
      },
      {
        key: "legal.hostWebsite",
        label: "Site de l'hébergeur",
        type: "text",
      },
      {
        key: "legal.mediatorName",
        label: "Médiateur de la consommation",
        type: "text",
      },
      {
        key: "legal.mediatorAddress",
        label: "Adresse du médiateur",
        type: "text",
      },
      {
        key: "legal.mediatorWebsite",
        label: "Site du médiateur",
        type: "text",
      },
    ],
  },
  {
    title: "Photos : grandes images en haut de page",
    fields: [
      {
        key: "photo.hero.accueil",
        label: "Accueil",
        type: "image",
        fallback: "/images/bonbonnieres-champignon.jpg",
      },
      photo("hero.univers", "Mes univers", "hero-univers"),
      photo(
        "hero.collections",
        "Collections",
        "hero-collections"
      ),
      photo("hero.lab", "Éclat Lab", "lab-hero"),
      photo("hero.sur-mesure", "Sur-mesure", "hero-sur-mesure"),
      photo("hero.a-propos", "À propos", "hero-a-propos"),
    ],
  },
  {
    title: "Photos : accueil",
    fields: [
      photo(
        "slide.sur-mesure",
        "Carrousel, sur-mesure",
        "slide-sur-mesure"
      ),
      photo(
        "slide.boutique",
        "Carrousel, boutique",
        "slide-boutique"
      ),
      photo(
        "slide.reseaux",
        "Au quotidien, photo 1",
        "creation-bougie"
      ),
      photo(
        "slide.reseaux.2",
        "Au quotidien, photo 2",
        "creation-coupelle"
      ),
      photo(
        "slide.reseaux.3",
        "Au quotidien, photo 3",
        "creation-marque-pages"
      ),
      photo(
        "slide.reseaux.4",
        "Au quotidien, photo 4",
        "creation-boucles"
      ),
      photo(
        "slide.reseaux.5",
        "Au quotidien, photo 5",
        "creation-plateau-givre"
      ),
    ],
  },
  {
    title: "Photos : Éclat Lab",
    help: "Les quatre premières servent aussi sur la page d'accueil.",
    fields: [
      photo("lab.1", "Test du moment", "lab-hero"),
      photo("lab.2", "En cours de création", "option-fleurs"),
      photo("lab.3", "Nouvelle matière", "option-couleur"),
      photo("lab.4", "Du test au résultat", "collection-jardin"),
      photo(
        "lab.table",
        "Sur ma table en ce moment",
        "lab-table"
      ),
      photo(
        "lab.couleurs",
        "Bloc Éclat Lab de Mes univers, à droite",
        "lab-couleurs"
      ),
      photo(
        "etape.1",
        "Du test à la création : l'idée",
        "lab-idee"
      ),
      photo(
        "etape.2",
        "Du test à la création : les essais",
        "lab-essais"
      ),
      photo(
        "etape.3",
        "Du test à la création : ajuster",
        "lab-ajuster"
      ),
      photo(
        "etape.4",
        "Du test à la création : le résultat",
        "lab-resultat"
      ),
      photo(
        "experience.1",
        "Expériences : résine",
        "experience-resine"
      ),
      photo(
        "experience.2",
        "Expériences : bougies",
        "experience-bougies"
      ),
      photo(
        "experience.3",
        "Expériences : jesmonite",
        "experience-jesmonite"
      ),
      photo(
        "experience.4",
        "Expériences : inclusions",
        "experience-inclusions"
      ),
      photo(
        "experience.5",
        "Expériences : pigments",
        "experience-pigments"
      ),
      photo(
        "experience.6",
        "Expériences : techniques",
        "experience-techniques"
      ),
      photo(
        "eclosion.1",
        "Histoire d'Éclosion : le repas",
        "eclosion-repas"
      ),
      photo(
        "eclosion.2",
        "Histoire d'Éclosion : la matière",
        "eclosion-matiere"
      ),
      photo(
        "eclosion.3",
        "Histoire d'Éclosion : les tests",
        "eclosion-tests"
      ),
      photo(
        "eclosion.4",
        "Histoire d'Éclosion : la création",
        "eclosion-creation"
      ),
      photo(
        "eclosion.5",
        "Histoire d'Éclosion : la collection",
        "eclosion-collection"
      ),
      photo("coulisse.1", "Coulisses, photo 1", "lab-coulisses"),
      photo(
        "coulisse.2",
        "Coulisses, photo 2",
        "inspiration-couleurs"
      ),
      photo(
        "coulisse.3",
        "Coulisses, photo 3",
        "option-creation"
      ),
      photo("coulisse.4", "Coulisses, photo 4", "option-details"),
      photo(
        "coulisse.5",
        "Coulisses, photo 5",
        "inspiration-details"
      ),
      photo("coulisse.6", "Coulisses, photo 6", "lab-couleurs"),
      photo(
        "lab.suite",
        "Quelque chose se prépare",
        "lab-a-suivre"
      ),
    ],
  },
  {
    title: "Éclat Lab : vidéos",
    help: "Liens facultatifs vers Instagram, TikTok ou Pinterest. Un bouton lecture apparaît sur la carte quand son lien est rempli.",
    fields: [
      {
        key: "lab.video.1",
        label: "Test du moment",
        type: "url",
      },
      {
        key: "lab.video.2",
        label: "En cours de création",
        type: "url",
      },
      {
        key: "lab.video.3",
        label: "Nouvelle matière",
        type: "url",
      },
      {
        key: "lab.video.4",
        label: "Du test au résultat",
        type: "url",
      },
    ],
  },
  {
    title: "Photos : collections",
    fields: [
      photo(
        "collections.demain",
        "Et demain…",
        "collection-demain"
      ),
    ],
  },
  {
    title: "Photos : sur-mesure",
    fields: [
      photo("option.1", "La couleur", "option-couleur"),
      photo(
        "option.2",
        "Les fleurs & inclusions",
        "option-fleurs"
      ),
      photo(
        "option.3",
        "Le prénom ou le message",
        "option-prenom"
      ),
      photo("option.4", "Les détails", "option-details"),
      photo(
        "option.5",
        "La création elle-même",
        "option-creation"
      ),
      photo(
        "occasion.1",
        "Anniversaire",
        "occasion-anniversaire"
      ),
      photo(
        "occasion.2",
        "Naissance & baptême",
        "occasion-naissance"
      ),
      photo("occasion.3", "Mariage", "occasion-mariage"),
      photo(
        "occasion.4",
        "Fêtes & moments particuliers",
        "occasion-fetes"
      ),
      photo("occasion.5", "Pour soi", "occasion-pour-soi"),
      photo(
        "mesure.essai",
        "Une demande vraiment particulière",
        "sur-mesure-essai"
      ),
      photo(
        "mesure.cadeau",
        "Une création déjà imaginée",
        "sur-mesure-cadeau"
      ),
    ],
  },
  {
    title: "Photos : à propos",
    fields: [
      photo(
        "histoire.1",
        "Mon histoire, à gauche",
        "histoire-atelier"
      ),
      photo(
        "histoire.2",
        "Mon histoire, à droite",
        "inspiration-nature"
      ),
      photo(
        "valeurs",
        "Éclat Créatif en quelques mots",
        "a-propos-valeurs"
      ),
      photo("a-propos.lab", "Bloc Éclat Lab", "lab-coulisses"),
      photo(
        "suivre.1",
        "Suivre l'aventure, photo 1",
        "creation-coupelle"
      ),
      photo(
        "suivre.2",
        "Suivre l'aventure, photo 2",
        "creation-bougie"
      ),
      photo(
        "suivre.3",
        "Suivre l'aventure, photo 3",
        "histoire-merci"
      ),
      photo(
        "inspiration.1",
        "Les matières",
        "inspiration-matieres"
      ),
      photo(
        "inspiration.2",
        "Les couleurs",
        "inspiration-couleurs"
      ),
      photo("inspiration.3", "La nature", "inspiration-nature"),
      photo(
        "inspiration.4",
        "Les petits détails",
        "inspiration-details"
      ),
      photo(
        "inspiration.5",
        "Le quotidien",
        "inspiration-quotidien"
      ),
    ],
  },
  {
    title: "Photos : livraison et retours",
    fields: [
      photo("infos.1", "Livraison & retours", "slide-boutique"),
      photo(
        "infos.2",
        "Préparation de votre commande",
        "histoire-atelier"
      ),
      photo(
        "infos.3",
        "Livraison en France métropolitaine",
        "inspiration-matieres"
      ),
      photo(
        "infos.4",
        "Suivi de votre commande",
        "inspiration-quotidien"
      ),
      photo(
        "infos.5",
        "Un emballage préparé avec soin",
        "occasion-fetes"
      ),
      photo("infos.6", "Retours", "inspiration-nature"),
      photo(
        "infos.7",
        "Créations personnalisées",
        "slide-sur-mesure"
      ),
      photo("infos.8", "Création endommagée", "histoire-merci"),
    ],
  },
];

// Tous les réglages dans une seule liste
export const settingFields = settingGroups.flatMap(
  (group) => group.fields
);
