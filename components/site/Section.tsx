type Props = {
  children: React.ReactNode;

  // Ancre, pour les liens du type /page#ancre
  id?: string;

  // true : fond bleu marine et texte blanc
  dark?: boolean;
  className?: string;
};

/** Grand bloc d'une page, centré et avec des marges régulières. */
export default function Section({
  children,
  id,
  dark = false,
  className = "",
}: Props) {
  return (
    <section id={id} className={dark ? "bg-navy text-white" : ""}>
      <div
        className={`
          mx-auto
          max-w-7xl
          px-5
          py-10
          sm:px-8
          lg:py-12
          ${className}
        `}
      >
        {children}
      </div>
    </section>
  );
}
