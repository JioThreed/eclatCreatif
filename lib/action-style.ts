/** Apparence commune aux boutons et aux liens du site public. */

// Les trois couleurs possibles
const variants = {
  navy: "bg-navy text-white hover:bg-navy/90",
  gold: "bg-gold text-white hover:bg-gold/90",
  outline: "border border-gold text-navy hover:bg-cream",
};

export type ActionVariant = keyof typeof variants;

/** Donne les classes d'un bouton, selon sa couleur (bleu marine par défaut). */
export function actionClass(variant: ActionVariant = "navy") {
  return `
    inline-flex
    min-h-11
    items-center
    justify-center
    gap-3
    rounded-sm
    px-5
    py-2.5
    text-xs
    font-semibold
    uppercase
    tracking-widest
    transition-colors
    ${variants[variant]}
  `;
}
