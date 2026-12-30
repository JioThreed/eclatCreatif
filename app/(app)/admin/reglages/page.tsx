import type { Metadata } from "next";

import ContentNav from "@/components/admin/content/ContentNav";
import SettingsForm from "@/components/admin/content/SettingsForm";
import { requirePermission } from "@/lib/permissions";
import { getSettings } from "@/lib/settings";

export const metadata: Metadata = { title: "Réglages et photos du site" };

export default async function ReglagesPage() {
  await requirePermission("manageContent");
  const settings = await getSettings();

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-8">
      <ContentNav current="/admin/reglages" />
      <h1 className="mb-8 text-4xl font-semibold tracking-tight">
        Réglages et photos du site
      </h1>
      <SettingsForm values={settings} />
    </main>
  );
}
