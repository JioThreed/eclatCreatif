"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import Button from "@/components/ui/Button";
import ActionDialog from "@/components/ui/ActionDialog";
import SettingsCard from "@/components/settings/SettingsCard";

type Props = {
  // Route de suppression, par exemple /api/admin/faq/<id>/delete
  deleteUrl: string;

  // Page à afficher après la suppression
  listUrl: string;

  // Texte du bouton, par exemple « Supprimer la collection »
  label: string;
};

/** Carte de suppression d'un contenu, avec confirmation. */
export default function AdminContentActions({
  deleteUrl,
  listUrl,
  label,
}: Props) {
  const router = useRouter();

  const [open, setOpen] = useState(false);

  const [loading, setLoading] = useState(false);

  async function deleteContent() {
    setLoading(true);

    try {
      const response = await fetch(deleteUrl, { method: "POST" });

      const data = await response.json();

      if (!response.ok || !data.success) {
        toast.error(data.error ?? "Suppression impossible.");
        return;
      }

      toast.success("Élément supprimé.");

      router.push(listUrl);
      router.refresh();
    } catch {
      // Connexion coupée, ou session expirée
      toast.error(
        "Suppression impossible. Rechargez la page puis réessayez."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <SettingsCard
        title="Administration"
        description="Actions avancées."
      >
        <Button
          variant="destructive"
          onClick={() => setOpen(true)}
        >
          {label}
        </Button>
      </SettingsCard>

      {/* Fenêtre de confirmation */}
      <ActionDialog
        open={open}
        title={label}
        description="Cette action est irréversible."
        confirmLabel="Supprimer"
        loading={loading}
        onClose={() => setOpen(false)}
        onConfirm={() => deleteContent()}
      />
    </>
  );
}
