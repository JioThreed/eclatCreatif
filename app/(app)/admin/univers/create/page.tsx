import type { Metadata } from "next";

import { requirePermission } from "@/lib/permissions";

import AdminContentNav from "@/components/admin/shared/AdminContentNav";
import AdminUniversForm from "@/components/admin/univers/AdminUniversForm";

export const metadata: Metadata = { title: "Ajouter un univers" };

/** Back-office : ajout (un univers). */
export default async function AdminCreateUniversPage() {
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
      <AdminContentNav current="/admin/univers" />

      <h1
        className="
          mb-10
          text-4xl
          font-semibold
          tracking-tight
        "
      >
        Ajouter un univers
      </h1>

      <AdminUniversForm />
    </main>
  );
}
