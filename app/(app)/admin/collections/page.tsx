import type { Metadata } from "next";
import Link from "next/link";
import { Prisma } from "@prisma/client";

import { prisma } from "@/lib/prisma";
import { requirePermission } from "@/lib/permissions";

import AdminContentFilters from "@/components/admin/shared/AdminContentFilters";
import AdminContentNav from "@/components/admin/shared/AdminContentNav";
import AdminPagination from "@/components/admin/shared/AdminPagination";
import AdminCollectionsTable from "@/components/admin/collections/AdminCollectionsTable";
import Button from "@/components/ui/Button";

export const metadata: Metadata = { title: "Collections" };

type Props = {
  searchParams: Promise<{ search?: string; page?: string }>;
};

/** Back-office : liste des éléments « Collections ». */
export default async function AdminCollectionsPage({
  searchParams,
}: Props) {
  // Seuls les rôles qui gèrent le contenu peuvent voir cette page
  await requirePermission("manageContent");

  const params = await searchParams;

  const search = String(params.search ?? "");

  // Numéro de page : 1 si l'adresse contient autre chose qu'un nombre valable
  const page = Math.max(1, Math.trunc(Number(params.page)) || 1);

  // Nombre d'éléments par page
  const take = 25;

  const skip = (page - 1) * take;

  // La recherche porte sur le titre, sans tenir compte des majuscules
  const where: Prisma.CollectionWhereInput = search
    ? { title: { contains: search, mode: "insensitive" } }
    : {};

  const [collections, total] = await Promise.all([
    prisma.collection.findMany({
      where,
      take,
      skip,
      orderBy: [{ position: "asc" }, { title: "asc" }],
    }),

    prisma.collection.count({ where }),
  ]);

  const pages = Math.ceil(total / take);

  return (
    <main
      className="
        mx-auto
        max-w-7xl
        px-8
        py-10
      "
    >
      <AdminContentNav current="/admin/collections" />

      {/* Titre et bouton d'ajout */}
      <div
        className="
          mb-10
          flex
          flex-wrap
          items-start
          justify-between
          gap-4
        "
      >
        <div>
          <h1 className="text-4xl font-semibold tracking-tight">
            Collections
          </h1>

          <p className="mt-2 text-sm text-muted-foreground">
            Gérez les collections présentées sur le site.
          </p>
        </div>

        <Link href="/admin/collections/create">
          <Button>Ajouter une collection</Button>
        </Link>
      </div>

      <AdminContentFilters
        path="/admin/collections"
        search={search}
        placeholder="Rechercher une collection..."
      />

      <AdminCollectionsTable collections={collections} />

      <AdminPagination page={page} pages={pages} />
    </main>
  );
}
