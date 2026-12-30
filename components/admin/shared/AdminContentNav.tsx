import Link from "next/link";

// Les écrans qui servent à modifier le contenu du site
const links = [
  { href: "/admin/univers", label: "Univers" },
  { href: "/admin/collections", label: "Collections" },
  { href: "/admin/creations", label: "Créations" },
  { href: "/admin/faq", label: "FAQ" },
  { href: "/admin/site", label: "Réglages et photos du site" },
];

type Props = {
  // Adresse de l'écran affiché, pour le mettre en évidence
  current?: string;
};

/** Menu entre les écrans qui gèrent le contenu du site. */
export default function AdminContentNav({ current }: Props) {
  return (
    <nav aria-label="Contenu du site" className="mb-8">
      <ul className="flex flex-wrap gap-2">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              aria-current={
                link.href === current ? "page" : undefined
              }

              className={`
                flex
                min-h-11
                items-center
                rounded-xl
                border
                border-border
                px-4
                ${
                  link.href === current
                    ? "bg-primary text-primary-foreground"
                    : "hover:bg-muted"
                }
              `}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
