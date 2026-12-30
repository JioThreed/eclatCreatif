/* eslint-disable @next/next/no-img-element -- simples vignettes dans l'administration */
import Link from "next/link";

import { formatPrice } from "@/lib/format";

type Props = {
  creations: {
    id: string;
    title: string;

    // Prix en centimes
    price: number;

    stock: number;
    images: string[];
    clicks: number;
    published: boolean;
  }[];
};

/** Liste des créations dans le back-office. */
export default function AdminCreationsTable({
  creations,
}: Props) {
  return (
    <div
      className="
        overflow-x-auto
        rounded-3xl
        border
        border-border
        bg-card
      "
    >
      <table className="w-full">
        <thead>
          <tr className="border-b border-border">
            <th className="p-4 text-left">Photo</th>

            <th className="p-4 text-left">Titre</th>

            <th className="p-4 text-left">Prix</th>

            <th className="p-4 text-left">Stock</th>

            <th className="p-4 text-left">Clics</th>

            <th className="p-4 text-left">Visible</th>

            <th className="p-4 text-left">Actions</th>
          </tr>
        </thead>

        <tbody>
          {creations.map((item) => (
            <tr key={item.id} className="border-b border-border">
              <td className="p-4">
                {item.images[0] && (
                  <img
                    src={item.images[0]}
                    alt=""
                    loading="lazy"
                    className="size-14 rounded-xl object-cover"
                  />
                )}
              </td>

              <td className="p-4">{item.title}</td>

              <td className="p-4">{formatPrice(item.price)}</td>

              <td className="p-4">{item.stock}</td>

              <td className="p-4">{item.clicks}</td>

              <td className="p-4">
                {item.published ? "Oui" : "Non"}
              </td>

              <td className="p-4">
                <Link
                  href={`/admin/creations/${item.id}`}
                  className="text-primary hover:underline"
                >
                  Modifier
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Message affiché quand la liste est vide */}
      {creations.length === 0 && (
        <p className="p-4 text-muted-foreground">
          Rien à afficher.
        </p>
      )}
    </div>
  );
}
