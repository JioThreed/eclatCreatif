import { SelectHTMLAttributes } from "react";

type Props = SelectHTMLAttributes<HTMLSelectElement>;

/** Liste déroulante, assortie au composant Input. */
export default function Select(props: Props) {
  return (
    <select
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
