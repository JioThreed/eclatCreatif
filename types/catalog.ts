/** Contenus affichés sur le site public. */

export type Univers = {
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  description: string;
  image: string | null;

  // Emplacement de la photo : "left", "center" ou "right"
  imagePosition: string;
};

export type Collection = {
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  description: string;
  image: string | null;

  // Adresses (slug) des univers de la collection
  univers: string[];
};

export type Creation = {
  slug: string;
  title: string;
  description: string;

  // Prix en centimes
  price: number;

  stock: number;
  images: string[];

  // Lien de la fiche Etsy, vide pour utiliser celui de la boutique
  shopUrl: string | null;

  // Affichée aussi sur la page Sur-mesure
  custom: boolean;
  univers: { slug: string; title: string } | null;
  collections: { slug: string; title: string }[];
};

/** Critères de recherche de la page Créations. */
export type CreationQuery = {
  search?: string;
  univers?: string[];
  collection?: string;
  sort?: CreationSort;
  page?: number;

  // true : seulement les créations personnalisées
  custom?: boolean;

  // Nombre de créations par page
  take?: number;
};

/** Tris possibles sur la page Créations. */
export type CreationSort =
  | "recent"
  | "populaires"
  | "prix-croissant"
  | "prix-decroissant"
  | "nom";
