/**
 * Liens et coordonnées du site.
 * Laisser une valeur vide tant qu'elle n'est pas connue : le bouton ou l'icône
 * correspondant est alors désactivé ou masqué.
 */
export const links = {
  shop: "",
  instagram: "",
  tiktok: "",
  pinterest: "",
};

/** Informations légales, reprises dans les mentions légales et les CGV. */
export const legal = {
  name: "",
  legalForm: "",
  address: "",
  siret: "",
  email: "",
  phone: "",
  publisher: "",
  hostName: "",
  hostAddress: "",
  hostWebsite: "",
  mediatorName: "",
  mediatorAddress: "",
  mediatorWebsite: "",
};

export const TO_COMPLETE = "[À COMPLÉTER]";

export function legalValue(key: keyof typeof legal) {
  return legal[key] || TO_COMPLETE;
}

export const navigation = [
  { href: "/", label: "Accueil" },
  { href: "/mes-univers", label: "Mes univers" },
  { href: "/collections", label: "Collections" },
  { href: "/eclat-lab", label: "Éclat Lab" },
  { href: "/sur-mesure", label: "Sur-mesure" },
  { href: "/a-propos", label: "À propos" },
];
