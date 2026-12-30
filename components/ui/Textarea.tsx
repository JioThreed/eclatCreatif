import { TextareaHTMLAttributes } from "react";

type Props = TextareaHTMLAttributes<HTMLTextAreaElement>;

/** Zone de texte sur plusieurs lignes, assortie au composant Input. */
export default function Textarea(props: Props) {
  return (
    <textarea
      {...props}
      className="
        w-full
        rounded-xl
        border
        border-border
        bg-card
        px-3
        py-3
        outline-none
      "
    />
  );
}
