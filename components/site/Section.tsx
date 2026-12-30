type HeadingProps = {
  title: string;
  script?: string;
  /** Sur fond bleu marine. */
  dark?: boolean;
  as?: "h1" | "h2" | "h3";
};

/** Titre et sous-titre manuscrit, présents dans tous les blocs. */
export function Heading({
  title,
  script,
  dark = false,
  as: Tag = "h2",
}: HeadingProps) {
  return (
    <div>
      <Tag
        className={`font-title text-2xl uppercase tracking-wide text-balance sm:text-3xl ${
          dark ? "text-gold" : "text-navy"
        }`}
      >
        {title}
      </Tag>
      {script && (
        <p
          className={`mt-1 font-script text-3xl leading-tight text-balance sm:text-4xl ${
            dark ? "text-white" : "text-gold"
          }`}
        >
          {script}
        </p>
      )}
    </div>
  );
}

type SectionProps = {
  children: React.ReactNode;
  id?: string;
  dark?: boolean;
  className?: string;
};

export function Section({
  children,
  id,
  dark = false,
  className = "",
}: SectionProps) {
  return (
    <section id={id} className={dark ? "bg-navy text-white" : ""}>
      <div
        className={`mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-16 ${className}`}
      >
        {children}
      </div>
    </section>
  );
}

export function Paragraphs({
  items,
  className = "",
}: {
  items: string[];
  className?: string;
}) {
  return (
    <div className={`space-y-3 leading-relaxed ${className}`}>
      {items.map((text) => (
        <p key={text}>{text}</p>
      ))}
    </div>
  );
}
