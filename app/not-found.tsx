import Link from "next/link";

/** Page affichée quand une adresse n'existe pas. */
export default function NotFound() {
  return (
    <main
      className="
        flex
        min-h-[60vh]
        flex-col
        items-center
        justify-center
        gap-4
        px-4
        text-center
      "
    >
      <h1 className="text-3xl font-semibold">Page introuvable</h1>

      <p>
        Cette page n&apos;existe pas ou n&apos;est plus en ligne.
      </p>

      <Link href="/" className="underline">
        Retour à l&apos;accueil
      </Link>
    </main>
  );
}
