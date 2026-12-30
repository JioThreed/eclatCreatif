type Props = {
  // Un texte par paragraphe
  items: string[];
  className?: string;
};

/** Suite de paragraphes. */
export default function Paragraphs({
  items,
  className = "",
}: Props) {
  return (
    <div
      className={`
        space-y-3
        leading-relaxed
        ${className}
      `}
    >
      {items.map((text) => (
        <p key={text}>{text}</p>
      ))}
    </div>
  );
}
