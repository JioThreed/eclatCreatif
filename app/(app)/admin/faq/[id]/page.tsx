import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { prisma } from "@/lib/prisma";
import { requirePermission } from "@/lib/permissions";

import AdminContentActions from "@/components/admin/shared/AdminContentActions";
import AdminContentNav from "@/components/admin/shared/AdminContentNav";
import AdminFaqForm from "@/components/admin/faq/AdminFaqForm";

export const metadata: Metadata = {
  title: "Modifier une question",
};

type Props = {
  params: Promise<{ id: string }>;
};

/** Back-office : modification et suppression (une question). */
export default async function AdminFaqPage({ params }: Props) {
  await requirePermission("manageContent");

  const { id } = await params;

  const faq = await prisma.faq.findUnique({ where: { id } });

  // Élément supprimé, ou adresse mal recopiée
  if (!faq) {
    notFound();
  }

  return (
    <main
      className="
        mx-auto
        max-w-7xl
        px-8
        py-10
      "
    >
      <AdminContentNav current="/admin/faq" />

      <h1
        className="
          mb-10
          text-4xl
          font-semibold
          tracking-tight
        "
      >
        {faq.question}
      </h1>

      <div className="grid gap-10">
        <AdminFaqForm faq={faq} />

        <AdminContentActions
          deleteUrl={`/api/admin/faq/${id}/delete`}
          listUrl="/admin/faq"
          label="Supprimer la question"
        />
      </div>
    </main>
  );
}
