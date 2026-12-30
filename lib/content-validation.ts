/**
 * Vérification des données envoyées par les formulaires du back-office.
 *
 * Chaque fonction get...Error renvoie un message d'erreur, ou null si tout va bien.
 * Chaque fonction validate... renvoie soit { error }, soit { data } prêt à enregistrer.
 */

// Longueur maximale d'un texte
const MAX_TEXT = 10_000;

// Nombre maximal de photos par création
const MAX_IMAGES = 12;

// Données reçues du navigateur : leur contenu n'est pas encore vérifié
type Body = Record<string, unknown>;

/** Transforme une valeur reçue en texte sans espaces inutiles. */
function readText(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

/** Transforme une valeur reçue en liste de textes, sans doublon ni valeur vide. */
function readList(value: unknown) {
  if (!Array.isArray(value)) {
    return [];
  }

  return [...new Set(value.map(readText))].filter(Boolean);
}

/** Vérifie un texte : présent s'il est obligatoire, et pas trop long. */
export function getTextError(
  value: string,
  label: string,
  required = false
): string | null {
  if (required && !value) {
    return `Le champ « ${label} » est obligatoire.`;
  }

  if (value.length > MAX_TEXT) {
    return `Le champ « ${label} » est trop long.`;
  }

  return null;
}

/** Vérifie qu'une adresse commence bien par http:// ou https://. */
export function isWebUrl(value: string) {
  try {
    return ["http:", "https:"].includes(new URL(value).protocol);
  } catch {
    // new URL() lève une erreur si l'adresse est mal écrite
    return false;
  }
}

/** Vérifie une adresse facultative. */
export function getUrlError(
  value: string,
  label: string
): string | null {
  if (value && !isWebUrl(value)) {
    return `Le champ « ${label} » n'est pas valide. L'adresse doit commencer par https://`;
  }

  return null;
}

/** Vérifie qu'un chemin mène bien à une photo du site. */
export function isImagePath(value: string) {
  return (
    /^\/(media|images)\/[\w./-]+$/.test(value) &&
    !value.includes("..")
  );
}

/** Vérifie une photo facultative. */
export function getImageError(
  value: string,
  label: string
): string | null {
  if (value && !isImagePath(value)) {
    return `La photo « ${label} » n'est pas valide.`;
  }

  return null;
}

/** Vérifie un nombre entier positif (stock, ordre d'affichage). */
export function getIntegerError(
  value: number,
  label: string
): string | null {
  if (
    !Number.isInteger(value) ||
    value < 0 ||
    value > 1_000_000
  ) {
    return `« ${label} » doit être un nombre entier positif.`;
  }

  return null;
}

/**
 * Transforme un prix saisi (« 18,50 € ») en centimes (1850).
 * Les centimes évitent les erreurs d'arrondi. Renvoie null si le prix est mal écrit.
 */
export function parsePrice(value: string) {
  const text = value.replace(/[\s€]/g, "").replace(",", ".");

  if (!/^\d{1,6}(\.\d{1,2})?$/.test(text)) {
    return null;
  }

  return Math.round(Number(text) * 100);
}

// Emplacements possibles pour la photo d'un univers
const IMAGE_POSITIONS = ["left", "center", "right"];

/** Champs communs aux univers et aux collections. */
function readPresentation(body: Body) {
  return {
    title: readText(body.title),
    subtitle: readText(body.subtitle),
    summary: readText(body.summary),
    description: readText(body.description),
    image: readText(body.image) || null,
    position: Number(body.position ?? 0),
    published: body.published === true,
  };
}

/** Vérifie les champs communs aux univers et aux collections. */
function getPresentationError(
  data: ReturnType<typeof readPresentation>
) {
  return (
    getTextError(data.title, "Titre", true) ??
    getTextError(data.subtitle, "Sous-titre") ??
    getTextError(data.summary, "Texte court") ??
    getTextError(data.description, "Description") ??
    getImageError(data.image ?? "", "Photo") ??
    getIntegerError(data.position, "Ordre d'affichage")
  );
}

/** Vérifie le formulaire d'un univers. */
export function validateUnivers(body: Body) {
  const data = {
    ...readPresentation(body),

    // Emplacement de la photo sur la page
    imagePosition: readText(body.imagePosition),
  };

  const error =
    getPresentationError(data) ??
    (IMAGE_POSITIONS.includes(data.imagePosition)
      ? null
      : "La position de la photo n'est pas valide.");

  return error ? { error } : { data };
}

/** Vérifie le formulaire d'une collection. */
export function validateCollection(body: Body) {
  const data = readPresentation(body);

  const error = getPresentationError(data);

  // universIds : univers dans lesquels la collection apparaît
  return error
    ? { error }
    : { data, universIds: readList(body.universIds) };
}

/** Vérifie le formulaire d'une création. */
export function validateCreation(body: Body) {
  const price = parsePrice(readText(body.price));

  if (price === null) {
    return {
      error: "Le prix n'est pas valide. Exemple : 18,50",
    };
  }

  const data = {
    title: readText(body.title),
    description: readText(body.description),
    price,
    stock: Number(body.stock ?? 0),
    images: readList(body.images),
    shopUrl: readText(body.shopUrl) || null,
    custom: body.custom === true,
    published: body.published === true,
  };

  const error =
    getTextError(data.title, "Titre", true) ??
    getTextError(data.description, "Description") ??
    getIntegerError(data.stock, "Quantité en stock") ??
    getUrlError(data.shopUrl ?? "", "Lien de la fiche Etsy");

  if (error) {
    return { error };
  }

  if (data.images.length > MAX_IMAGES) {
    return {
      error: `Une création peut avoir ${MAX_IMAGES} photos au maximum.`,
    };
  }

  if (!data.images.every(isImagePath)) {
    return {
      error: "Une des photos n'est pas valide.",
    };
  }

  return {
    data,
    universId: readText(body.universId),
    collectionIds: readList(body.collectionIds),
  };
}

/** Vérifie le formulaire d'une question de la FAQ. */
export function validateFaq(body: Body) {
  const data = {
    question: readText(body.question),
    answer: readText(body.answer),
    linkLabel: readText(body.linkLabel) || null,
    linkUrl: readText(body.linkUrl) || null,
    position: Number(body.position ?? 0),
    published: body.published === true,
  };

  // Le bouton peut aussi mener à une page du site, par exemple /sur-mesure
  const isSitePage = /^\/(?![/\\])/.test(data.linkUrl ?? "");

  const error =
    getTextError(data.question, "Question", true) ??
    getTextError(data.answer, "Réponse", true) ??
    getTextError(data.linkLabel ?? "", "Texte du bouton") ??
    (isSitePage
      ? null
      : getUrlError(data.linkUrl ?? "", "Lien du bouton")) ??
    getIntegerError(data.position, "Ordre d'affichage");

  return error ? { error } : { data };
}
