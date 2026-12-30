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
        "Carrousel, réseaux sociaux",
        "slide-quotidien"
      ),
    ],
  },
  {
    title: "Photos : Éclat Lab",
    help: "Les quatre premières servent aussi sur la page d'accueil.",
    fields: [
      photo("lab.1", "Test du moment", "lab-idee"),
      photo("lab.2", "En cours de création", "lab-essais"),
      photo("lab.3", "Nouvelle matière", "lab-ajuster"),
      photo("lab.4", "Du test au résultat", "lab-resultat"),
      photo(
        "lab.table",
        "Sur ma table en ce moment",
        "lab-table"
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
