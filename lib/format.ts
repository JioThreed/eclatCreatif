/** Petites fonctions de mise en forme, utilisées sur tout le site. */

/** Affiche un prix en euros à partir de centimes : 1850 devient « 18,50 € ». */
export function formatPrice(cents: number) {
  return (cents / 100).toLocaleString("fr-FR", {
    style: "currency",
    currency: "EUR",
  });
}

/** Découpe un texte en paragraphes, à chaque ligne vide. */
export function toParagraphs(text: string) {
  return text.split(/\n\s*\n/).filter((part) => part.trim());
}

/** Phrase affichée selon la quantité en stock. */
export function stockLabel(stock: number) {
  if (stock <= 0) {
    return "Épuisée";
  }

  return stock === 1 ? "1 disponible" : `${stock} disponibles`;
}
