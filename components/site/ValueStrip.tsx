import Icon, { type IconName } from "./Icon";

// Les quatre valeurs de la marque
const values: { icon: IconName; title: string; text: string }[] =
  [
    { icon: "heart", title: "Fait main", text: "avec passion" },
    {
      icon: "leaf",
      title: "Matières choisies",
      text: "avec soin",
    },
    {
      icon: "sparkle",
      title: "Pièces uniques",
      text: "& petites séries",
    },
    {
      icon: "gift",
      title: "Créations à offrir",
      text: "ou simplement pour se faire plaisir",
    },
  ];

/** Bandeau bleu marine affiché sous le haut des pages. */
export default function ValueStrip() {
  return (
    <div className="bg-navy text-white">
      <ul
        className="
          mx-auto
          grid
          max-w-7xl
          grid-cols-2
          gap-y-6
          px-5
          py-6
          sm:px-8
          lg:grid-cols-4
        "
      >
        {values.map((value) => (
          // Une barre verticale sépare chaque valeur de la suivante
          <li
            key={value.title}
            className="
              flex
              items-center
              gap-3
              border-gold/50
              px-3
              even:border-l
              lg:justify-center
              lg:border-l
              lg:first:border-l-0
            "
          >
            <Icon
              name={value.icon}
              className="size-8 text-gold"
            />

            <div className="text-sm">
              <p className="font-semibold uppercase tracking-wide">
                {value.title}
              </p>

              <p>{value.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
