/** Contenus gérés dans l'administration et champs de leur formulaire. */
export type ContentField = {
  name: string;
  label: string;
  type:
    | "text"
    | "textarea"
    | "url"
    | "number"
    | "price"
    | "checkbox"
    | "select"
    | "relations"
    | "image"
    | "images";
  required?: boolean;
  help?: string;
  options?: { value: string; label: string }[];
  /** Valeur d'une nouvelle fiche. */
  initial?: string | boolean;
};

const title: ContentField = {
  name: "title",
  label: "Titre",
  type: "text",
  required: true,
};

const published: ContentField = {
  name: "published",
  label: "Visible sur le site",
  type: "checkbox",
  initial: true,
};

const position: ContentField = {
  name: "position",
  label: "Ordre d'affichage",
  type: "number",
  initial: "0",
  help: "Les plus cliqués passent d'abord. À égalité, le plus petit numéro s'affiche en premier.",
};

const presentation: ContentField[] = [
  title,
  { name: "subtitle", label: "Sous-titre", type: "text" },
  {
    name: "summary",
    label: "Texte court (cartes)",
    type: "textarea",
  },
  {
    name: "description",
    label: "Description",
    type: "textarea",
    help: "Laisser une ligne vide pour créer un nouveau paragraphe.",
  },
  { name: "image", label: "Photo", type: "image" },
];

export const contentTypes = {
  univers: {
    title: "Univers",
    create: "Ajouter un univers",
    fields: [
      ...presentation,
      {
        name: "imagePosition",
        label: "Position de la photo",
        type: "select",
        initial: "left",
        options: [
          { value: "left", label: "À gauche" },
          { value: "center", label: "Au centre" },
          { value: "right", label: "À droite" },
        ],
      },
      position,
      published,
    ],
  },
  collections: {
    title: "Collections",
    create: "Ajouter une collection",
    fields: [
      ...presentation,
      { name: "univers", label: "Univers", type: "relations" },
      position,
      published,
    ],
  },
  creations: {
    title: "Créations",
    create: "Ajouter une création",
    fields: [
      title,
      {
        name: "description",
        label: "Description",
        type: "textarea",
        help: "Laisser une ligne vide pour créer un nouveau paragraphe.",
      },
      { name: "price", label: "Prix (€)", type: "price", required: true },
      {
        name: "stock",
        label: "Quantité en stock",
        type: "number",
        initial: "1",
      },
      {
        name: "images",
        label: "Photos",
        type: "images",
        help: "La première photo est la photo principale.",
      },
      {
        name: "shopUrl",
        label: "Lien de la fiche Etsy",
        type: "url",
        help: "Sans lien, le bouton ouvre la page d'accueil de la boutique.",
      },
      { name: "universId", label: "Univers", type: "select" },
      { name: "collections", label: "Collections", type: "relations" },
      {
        name: "custom",
        label: "Afficher dans « Quelques créations personnalisées »",
        type: "checkbox",
      },
      published,
    ],
  },
  faq: {
    title: "FAQ",
    create: "Ajouter une question",
    fields: [
      { name: "question", label: "Question", type: "text", required: true },
      { name: "answer", label: "Réponse", type: "textarea", required: true },
      { name: "linkLabel", label: "Texte du bouton", type: "text" },
      {
        name: "linkUrl",
        label: "Lien du bouton",
        type: "url",
        help: "Adresse complète (https://…) ou page du site (/sur-mesure).",
      },
      { ...position, help: "Le plus petit numéro s'affiche en premier." },
      published,
    ],
  },
} satisfies Record<
  string,
  { title: string; create: string; fields: ContentField[] }
>;

export type ContentType = keyof typeof contentTypes;

export function isContentType(value: string): value is ContentType {
  return Object.hasOwn(contentTypes, value);
}

const imagePath = /^\/(media|images)\/[\w./-]+$/;

export function isImagePath(value: string) {
  return imagePath.test(value) && !value.includes("..");
}

/** Accepte une adresse http(s) ou, si permis, une page interne du site. */
export function isValidUrl(value: string, internal = false) {
  if (internal && /^\/(?![/\\])/.test(value)) return true;

  try {
    return ["http:", "https:"].includes(new URL(value).protocol);
  } catch {
    return false;
  }
}

export function parsePrice(value: string) {
  const text = value.replace(/[\s€]/g, "").replace(",", ".");
  if (!/^\d{1,6}(\.\d{1,2})?$/.test(text)) return null;
  return Math.round(Number(text) * 100);
}

export function slugify(value: string) {
  return (
    value
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/œ/gi, "oe")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 80) || "contenu"
  );
}
