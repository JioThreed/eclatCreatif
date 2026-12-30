import { prisma } from "@/lib/prisma";

// type : univers, collections ou creations. slug : adresse du contenu
type Props = { params: Promise<{ type: string; slug: string }> };

/** Compte un clic, pour classer les contenus les plus consultés. */
export async function POST(request: Request, { params }: Props) {
  const { type, slug } = await params;
  const origin = request.headers.get("origin");

  // On refuse les clics envoyés depuis un autre site
  if (
    origin &&
    new URL(origin).host !== request.headers.get("host")
  ) {
    return new Response(null, { status: 403 });
  }

  // Ajoute 1 au compteur
  const update = {
    where: { slug },
    data: { clicks: { increment: 1 } },
  };

  switch (type) {
    case "univers":
      await prisma.univers.updateMany(update);
      break;
    case "collections":
      await prisma.collection.updateMany(update);
      break;
    case "creations":
      await prisma.creation.updateMany(update);
      break;
    default:
      return new Response(null, { status: 404 });
  }

  return new Response(null, { status: 204 });
}
