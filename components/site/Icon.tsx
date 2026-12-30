// Tracé de chaque icône, dans un carré de 24 sur 24
const paths = {
  heart:
    "M12 20.5S3.5 15.6 3.5 9.4A4.4 4.4 0 0 1 12 7.6a4.4 4.4 0 0 1 8.5 1.8c0 6.2-8.5 11.1-8.5 11.1Z",
  leaf: "M4 20C4 11 9 5 20 4c0 11-5 15-12 14M4 20c2-5 5-8 10-10",
  sparkle:
    "M10 4c.8 4.3 2.7 6.2 7 7-4.3.8-6.2 2.7-7 7-.8-4.3-2.7-6.2-7-7 4.3-.8 6.2-2.7 7-7ZM18.5 3v4M16.5 5h4M19 16.500v4M17 18.500h4",
  gift: "M4 11h16v9H4zM3 7.500h18V11H3zM12 7.500V20M12 7.500C9 7.500 7 6.500 7 5s3.500-2 5 2.500C13.500 3 17 3.500 17 5s-2 2.500-5 2.500Z",
  chat: "M12 4c5 0 8.500 3 8.500 7s-3.500 7-8.500 7c-1 0-2-.1-2.900-.4L4.500 20l1-3.700C4.200 15 3.500 13.100 3.500 11c0-4 3.500-7 8.500-7Z",
  bulb: "M9 17c0-2.500-3-4-3-7.500a6 6 0 0 1 12 0c0 3.500-3 5-3 7.500ZM9.500 20h5",
  hand: "M8 12V5.500a1.500 1.500 0 0 1 3 0V11V4a1.500 1.500 0 0 1 3 0v7V5.500a1.500 1.500 0 0 1 3 0V14c0 4-2 6.500-5.500 6.500-3 0-4.500-1.500-6-4L3.700 13a1.500 1.500 0 0 1 2.500-1.600L8 13.500",
  box: "M12 3.500 20 7.500v9l-8 4-8-4v-9zM4 7.500l8 4 8-4M12 11.500v9",
  arrow: "M4 12h16M14 6l6 6-6 6",
  up: "M12 20V4M6 10l6-6 6 6",
  down: "M12 4v16M6 14l6 6 6-6",
  search:
    "M10.500 4a6.500 6.500 0 1 0 0 13 6.500 6.500 0 0 0 0-13ZM15.500 15.500 20.500 20.500",
  user: "M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM4.500 20.500c.5-4 3.500-6 7.500-6s7 2 7.500 6",
  left: "M20 12H4M10 6l-6 6 6 6",
  menu: "M4 7h16M4 12h16M4 17h16",
  close: "M6 6l12 12M18 6 6 18",
  pause: "M9 6v12M15 6v12",
  play: "M8 5.500v13l11-6.500z",
  instagram:
    "M8 3.500h8A4.500 4.500 0 0 1 20.500 8v8a4.500 4.500 0 0 1-4.500 4.500H8A4.500 4.500 0 0 1 3.500 16V8A4.500 4.500 0 0 1 8 3.500ZM12 8.200a3.800 3.800 0 1 0 0 7.600 3.800 3.800 0 0 0 0-7.600ZM17 7v.01",
  tiktok:
    "M13 4v11.500a3.500 3.500 0 1 1-3.500-3.500M13 4c.3 2.800 2.200 4.700 5 5",
  pinterest:
    "M10 20.500 12.500 9.500M8.500 13c-2-3 0-7 4-7 3.500 0 5 2.500 4.300 5.300-.8 3.300-4.300 4.200-5.500 2.200",
} as const;

// Noms d'icônes possibles, déduits de la liste ci-dessus
export type IconName = keyof typeof paths;

type Props = {
  name: IconName;
  className?: string;
};

/** Icône au trait. Elle prend la couleur du texte qui l'entoure. */
export default function Icon({
  name,
  className = "size-6",
}: Props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <path d={paths[name]} />
    </svg>
  );
}
