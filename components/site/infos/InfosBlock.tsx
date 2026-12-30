import Photo from "@/components/site/Photo";

type Props = {
  image: string;

  // Côté où s'affiche la photo
  side: "left" | "right";

  children: React.ReactNode;
};

/** Bloc de texte avec une image sur un tiers, à gauche ou à droite. */
export default function InfosBlock({
  side,
  image,
  children,
}: Props) {
  return (
    <section
      className={`
        grid
        border-b
        border-line
        ${
          side === "left"
            ? "md:grid-cols-[1fr_2fr]"
            : "md:grid-cols-[2fr_1fr]"
        }
      `}
    >
      <div
        className="
          mx-auto
          flex
          w-full
          max-w-3xl
          flex-col
          justify-center
          gap-4
          px-5
          py-12
          sm:px-8
        "
      >
        {children}
      </div>

      {/* Photo, masquée sur téléphone */}
      <Photo
        src={image}
        alt=""
        sizes="(max-width: 768px) 1px, 33vw"
        className={`
          hidden
          min-h-72
          md:block
          ${
            side === "left"
              ? "md:order-first"
              : ""
          }
        `}
      />
    </section>
  );
}
