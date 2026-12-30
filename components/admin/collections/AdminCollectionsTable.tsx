/* eslint-disable @next/next/no-img-element -- simples vignettes dans l'administration */
import Link from "next/link";

type Props = {
  collections: {
    id: string;
    title: string;
    image: string | null;
    clicks: number;
    published: boolean;
  }[];
};

/** Liste des collections dans le back-office. */
export default function AdminCollectionsTable({
  collections,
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

            <th className="p-4 text-left">Clics</th>

            <th className="p-4 text-left">Visible</th>

            <th className="p-4 text-left">Actions</th>
          </tr>
        </thead>

        <tbody>
          {collections.map((item) => (
            <tr key={item.id} className="border-b border-border">
              <td className="p-4">
                {item.image && (
                  <img
                    src={item.image}
                    alt=""
                    loading="lazy"
                    className="size-14 rounded-xl object-cover"
                  />
                )}
              </td>

              <td className="p-4">{item.title}</td>

              <td className="p-4">{item.clicks}</td>

              <td className="p-4">
                {item.published ? "Oui" : "Non"}
              </td>

              <td className="p-4">
                <Link
                  href={`/admin/collections/${item.id}`}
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
      {collections.length === 0 && (
        <p className="p-4 text-muted-foreground">
          Rien à afficher.
        </p>
      )}
    </div>
  );
}
