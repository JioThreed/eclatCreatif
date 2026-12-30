import {
  actionClass,
  type ActionVariant,
} from "@/lib/action-style";
import Icon from "./Icon";

type Props = {
  // Adresse de la boutique, vide si elle n'est pas encore renseignée
  href: string;

  children: React.ReactNode;

  variant?: ActionVariant;

  className?: string;
};

/** Bouton vers la boutique, inactif tant que le lien n'est pas renseigné. */
export default function ShopButton({
  href,
  children,
  variant,
  className = "",
}: Props) {
  const style = `${actionClass(variant)} ${className}`;

  // Pas encore de lien : on affiche le bouton en grisé
  if (!href) {
    return (
      <span
        role="link"
        aria-disabled="true"
        title="La boutique ouvre bientôt"
        className={`
          ${style}
          cursor-not-allowed
          opacity-70
        `}
      >
        {children}

        <Icon name="arrow" className="size-4" />
      </span>
    );
  }

  // La boutique s'ouvre dans un nouvel onglet
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={style}
    >
      {children}

      <Icon name="arrow" className="size-4" />
    </a>
  );
}
