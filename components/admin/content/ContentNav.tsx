import Link from "next/link";

import { contentTypes } from "@/lib/content-definition";

const items = [
  ...Object.entries(contentTypes).map(([type, { title }]) => ({
    href: `/admin/contenu/${type}`,
    label: title,
  })),
  { href: "/admin/reglages", label: "Réglages et photos du site" },
];

/** Liens entre les écrans de gestion du contenu du site. */
export default function ContentNav({ current }: { current?: string }) {
  return (
    <nav aria-label="Contenu du site" className="mb-8">
      <ul className="flex flex-wrap gap-2">
        {items.map(({ href, label }) => (
          <li key={href}>
            <Link
              href={href}
              aria-current={href === current ? "page" : undefined}
              className={`flex min-h-11 items-center rounded-xl border border-border px-4 ${
                href === current
                  ? "bg-primary text-primary-foreground"
                  : "hover:bg-muted"
              }`}
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
