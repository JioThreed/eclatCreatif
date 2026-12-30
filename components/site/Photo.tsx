import Image from "next/image";

type Props = {
  src?: string | null;
  alt: string;
  className?: string;
  sizes?: string;
  preload?: boolean;
};

/** Photo du site. Sans fichier, affiche une illustration d'attente. */
export default function Photo({
  src,
  alt,
  className = "",
  sizes = "(max-width: 768px) 100vw, 50vw",
  preload = false,
}: Props) {
  return (
    <div className={`relative overflow-hidden bg-cream ${className}`}>
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          preload={preload}
          className="object-cover"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center bg-linear-to-br from-cream to-[#e6d5c0]">
          <Sprig className="h-3/5 max-h-52 text-gold/60" />
        </div>
      )}
    </div>
  );
}

export function Sprig({ className = "" }: { className?: string }) {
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
