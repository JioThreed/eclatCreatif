import type { Metadata } from "next";

import { requirePermission } from "@/lib/permissions";
import { getSettings } from "@/lib/settings";

import AdminContentNav from "@/components/admin/shared/AdminContentNav";
import AdminSiteForm from "@/components/admin/site/AdminSiteForm";

export const metadata: Metadata = {
  title: "Réglages et photos du site",
};

/** Back-office : lien Etsy, réseaux sociaux, informations légales et photos des pages. */
export default async function AdminSitePage() {
  // Seuls les rôles qui gèrent le contenu peuvent voir cette page
  await requirePermission("manageContent");

  const settings = await getSettings();

  return (
    <main
      className="
        mx-auto
        max-w-7xl
        px-8
        py-10
      "
    >
      <AdminContentNav current="/admin/site" />

      <div className="mb-10">
        <h1 className="text-4xl font-semibold tracking-tight">
          Réglages et photos du site
        </h1>

        <p className="mt-2 text-sm text-muted-foreground">
          Modifiez les liens, les informations légales et les
          photos des pages.
        </p>
      </div>

      <AdminSiteForm settings={settings} />
    </main>
  );
}
