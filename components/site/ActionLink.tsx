import Link from "next/link";

import {
  actionClass,
  type ActionVariant,
} from "@/lib/action-style";
import Icon from "./Icon";

type Props = {
  // Adresse du lien
  href: string;

  children: React.ReactNode;

  variant?: ActionVariant;

  className?: string;
};

/** Lien en forme de bouton vers une autre page du site. */
export default function ActionLink({
  href,
  children,
  variant,
  className = "",
}: Props) {
  return (
    <Link
      href={href}
      className={`${actionClass(variant)} ${className}`}
    >
      {children}

      {/* Flèche vers le bas si le lien mène plus bas dans la page */}
      <Icon
        name={href.startsWith("#") ? "down" : "arrow"}
        className="size-4"
      />
    </Link>
  );
}
