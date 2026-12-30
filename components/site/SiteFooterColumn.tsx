import Link from "next/link";

type Props = {
  title: string;
  items: { href: string; label: string }[];
  className?: string;
};

/** Colonne de liens du pied de page. */
export default function SiteFooterColumn({
  title,
  items,
  className,
}: Props) {
  return (
    <div className={className}>
      <h2 className="font-title text-lg text-gold">{title}</h2>

      <ul className="mt-3 space-y-1">
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="inline-block py-1 hover:text-gold"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
