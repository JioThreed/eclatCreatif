import Link from "next/link";

type Props = {
  questions: {
    id: string;
    question: string;
    position: number;
    published: boolean;
  }[];
};

/** Liste des questions de la FAQ dans le back-office. */
export default function AdminFaqTable({ questions }: Props) {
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
            <th className="p-4 text-left">Question</th>

            <th className="p-4 text-left">Ordre</th>

            <th className="p-4 text-left">Visible</th>

            <th className="p-4 text-left">Actions</th>
          </tr>
        </thead>

        <tbody>
          {questions.map((item) => (
            <tr key={item.id} className="border-b border-border">
              <td className="p-4">{item.question}</td>

              <td className="p-4">{item.position}</td>

              <td className="p-4">
                {item.published ? "Oui" : "Non"}
              </td>

              <td className="p-4">
                <Link
                  href={`/admin/faq/${item.id}`}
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
      {questions.length === 0 && (
        <p className="p-4 text-muted-foreground">
          Rien à afficher.
        </p>
      )}
    </div>
  );
}
