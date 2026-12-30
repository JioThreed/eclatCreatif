import { prisma } from "@/lib/prisma";

/** Affiche une photo envoyée depuis le back-office. */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const media = await prisma.media.findUnique({ where: { id } });

  if (!media) {
    return new Response("Image introuvable", { status: 404 });
  }

  // Une photo modifiée reçoit une nouvelle adresse : le cache peut être permanent.
  return new Response(new Uint8Array(media.data), {
    headers: {
      "Content-Type": media.mimeType,
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
