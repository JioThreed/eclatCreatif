import type { Metadata } from "next";
import Link from "next/link";
import { Prisma } from "@prisma/client";

import { prisma } from "@/lib/prisma";
import { requirePermission } from "@/lib/permissions";

import AdminContentFilters from "@/components/admin/shared/AdminContentFilters";
import AdminContentNav from "@/components/admin/shared/AdminContentNav";
import AdminPagination from "@/components/admin/shared/AdminPagination";
import AdminCreationsTable from "@/components/admin/creations/AdminCreationsTable";
import Button from "@/components/ui/Button";

export const metadata: Metadata = { title: "Créations" };

type Props = {
  searchParams: Promise<{ search?: string; page?: string }>;
};

/** Back-office : liste des éléments « Créations ». */
export default async function AdminCreationsPage({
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
  const where: Prisma.CreationWhereInput = search
    ? { title: { contains: search, mode: "insensitive" } }
    : {};

  const [creations, total] = await Promise.all([
    prisma.creation.findMany({
      where,
      take,
      skip,
      orderBy: [{ createdAt: "desc" }],
    }),

    prisma.creation.count({ where }),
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
      <AdminContentNav current="/admin/creations" />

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
            Créations
          </h1>

          <p className="mt-2 text-sm text-muted-foreground">
            Gérez les créations, leurs photos, leurs prix et leurs
            stocks.
          </p>
        </div>

        <Link href="/admin/creations/create">
          <Button>Ajouter une création</Button>
        </Link>
      </div>

      <AdminContentFilters
        path="/admin/creations"
        search={search}
        placeholder="Rechercher une création..."
      />

      <AdminCreationsTable creations={creations} />

      <AdminPagination page={page} pages={pages} />
    </main>
  );
}
