import { prisma } from "@/lib/prisma";

type Props = { params: Promise<{ type: string; slug: string }> };

export async function POST(request: Request, { params }: Props) {
  const { type, slug } = await params;
  const origin = request.headers.get("origin");

  if (origin && new URL(origin).host !== request.headers.get("host")) {
    return new Response(null, { status: 403 });
  }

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
