import Heading from "@/components/site/Heading";

type Props = {
  title: string;
  script: string;
  text: string;

  // Bouton facultatif, à droite sur grand écran
  children?: React.ReactNode;
};

/** En-tête des parties de l'accueil : titre à gauche, texte et bouton à droite. */
export default function HomeHeader({
  title,
  script,
  text,
  children,
}: Props) {
  return (
    <div
      className="
        mb-6
        grid
        items-center
        gap-4
        lg:grid-cols-[1.3fr_1fr_auto]
        lg:gap-8
      "
    >
      <Heading title={title} script={script} />

      <p className="text-sm leading-relaxed">{text}</p>

      {/* Le bouton garde sa taille, même sur téléphone */}
      <div>{children}</div>
    </div>
  );
}
