import type { Metadata } from "next";
import Link from "next/link";
import { Prisma } from "@prisma/client";

import { prisma } from "@/lib/prisma";
import { requirePermission } from "@/lib/permissions";

import AdminContentFilters from "@/components/admin/shared/AdminContentFilters";
import AdminContentNav from "@/components/admin/shared/AdminContentNav";
import AdminPagination from "@/components/admin/shared/AdminPagination";
import AdminUniversTable from "@/components/admin/univers/AdminUniversTable";
import Button from "@/components/ui/Button";

export const metadata: Metadata = { title: "Univers" };

type Props = {
  searchParams: Promise<{ search?: string; page?: string }>;
};

/** Back-office : liste des éléments « Univers ». */
export default async function AdminUniversPage({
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
  const where: Prisma.UniversWhereInput = search
    ? { title: { contains: search, mode: "insensitive" } }
    : {};

  const [univers, total] = await Promise.all([
    prisma.univers.findMany({
      where,
      take,
      skip,
      orderBy: [{ position: "asc" }, { title: "asc" }],
    }),

    prisma.univers.count({ where }),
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
      <AdminContentNav current="/admin/univers" />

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
            Univers
          </h1>

          <p className="mt-2 text-sm text-muted-foreground">
            Gérez les univers présentés sur le site.
          </p>
        </div>

        <Link href="/admin/univers/create">
          <Button>Ajouter un univers</Button>
        </Link>
      </div>

      <AdminContentFilters
        path="/admin/univers"
        search={search}
        placeholder="Rechercher un univers..."
      />

      <AdminUniversTable univers={univers} />

      <AdminPagination page={page} pages={pages} />
    </main>
  );
}
