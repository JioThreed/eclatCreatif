import type { Metadata } from "next";

import { requirePermission } from "@/lib/permissions";

import AdminContentNav from "@/components/admin/shared/AdminContentNav";
import AdminFaqForm from "@/components/admin/faq/AdminFaqForm";

export const metadata: Metadata = {
  title: "Ajouter une question",
};

/** Back-office : ajout (une question). */
export default async function AdminCreateFaqPage() {
  await requirePermission("manageContent");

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
        Ajouter une question
      </h1>

      <AdminFaqForm />
    </main>
  );
}
