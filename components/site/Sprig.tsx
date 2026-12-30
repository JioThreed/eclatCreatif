type Props = {
  className?: string;
};

/** Dessin de branche, utilisé comme décor. */
export default function Sprig({ className = "" }: Props) {
  return (
    <svg
      viewBox="0 0 80 120"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M38 118C40 84 40 50 46 12" />

      <path d="M46 14c-7-3-8-8-4-13 6 3 8 8 4 13ZM43 38c-12 0-18-6-19-16 11 0 18 6 19 16ZM44 34c1-10 8-16 18-16 0 10-7 16-18 16ZM41 64c-13 1-21-6-23-17 13-1 21 6 23 17ZM42 60c1-12 9-18 21-18-1 12-9 18-21 18ZM40 90c-12 2-20-4-23-15 12-2 20 4 23 15ZM40 86c2-11 10-17 22-16-2 11-10 17-22 16Z" />
    </svg>
  );
}
