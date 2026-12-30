import Link from "next/link";

import { links } from "@/lib/site";
import Icon from "./Icon";

const variants = {
  navy: "bg-navy text-white hover:bg-navy/90",
  gold: "bg-gold text-navy hover:bg-gold/90",
  outline: "border border-gold text-navy hover:bg-cream",
};

export type ActionVariant = keyof typeof variants;

export function actionClass(variant: ActionVariant = "navy") {
  return `inline-flex min-h-11 items-center justify-center gap-3 rounded-sm px-5 py-2.5 text-xs font-semibold uppercase tracking-widest transition-colors ${variants[variant]}`;
}

type Props = {
  children: React.ReactNode;
  variant?: ActionVariant;
  className?: string;
};

export function ActionLink({
  href,
  children,
  variant,
  className = "",
}: Props & { href: string }) {
  return (
    <Link href={href} className={`${actionClass(variant)} ${className}`}>
      {children}
      <Icon name="arrow" className="size-4" />
    </Link>
  );
}

/** Lien vers la boutique (Etsy dans un premier temps). */
export function ShopLink({ children, variant, className = "" }: Props) {
  const style = `${actionClass(variant)} ${className}`;

  if (!links.shop) {
    return (
      <span
        role="link"
        aria-disabled="true"
        title="La boutique ouvre bientôt"
        className={`${style} cursor-not-allowed opacity-70`}
      >
        {children}
        <Icon name="arrow" className="size-4" />
      </span>
    );
  }

  return (
    <a href={links.shop} target="_blank" rel="noreferrer" className={style}>
      {children}
      <Icon name="arrow" className="size-4" />
    </a>
  );
}
