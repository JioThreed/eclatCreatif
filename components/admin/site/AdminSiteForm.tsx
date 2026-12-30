"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import { settingGroups } from "@/lib/settings-definition";
import AdminField from "@/components/admin/shared/AdminField";
import AdminFormFooter from "@/components/admin/shared/AdminFormFooter";
import AdminImages from "@/components/admin/shared/AdminImages";
import SettingsCard from "@/components/settings/SettingsCard";
import Input from "@/components/ui/Input";

type Props = {
  // Valeur de chaque réglage, rangée par clé. Exemple : { shop: "https://..." }
  settings: Record<string, string>;
};

/** Formulaire des liens, des informations légales et des photos des pages. */
export default function AdminSiteForm({ settings }: Props) {
  const router = useRouter();

  const [values, setValues] = useState(settings);

  // Nombre d'envois de photos en cours
  const [uploads, setUploads] = useState(0);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  // Change un seul réglage, sans toucher aux autres
  function setValue(key: string, value: string) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/admin/site/update", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        setError(data.error ?? "Enregistrement impossible.");
        return;
      }

      toast.success("Modifications enregistrées.");

      router.refresh();
    } catch {
      // Connexion coupée, ou session expirée
      setError(
        "Enregistrement impossible. Vérifiez votre connexion puis réessayez."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={save} className="space-y-8">
      {/* Une carte par groupe de réglages (voir lib/settings-definition.ts) */}
      {settingGroups.map((group) => (
        <SettingsCard
          key={group.title}
          title={group.title}
          description={group.help ?? ""}
        >
          <div
            className="
              grid
              gap-6
              sm:grid-cols-2
              lg:grid-cols-3
            "
          >
            {group.fields.map((field) => {
              // Réglage de type photo
              if (field.type === "image") {
                return (
                  <AdminImages
                    key={field.key}
                    label={field.label}
                    images={[values[field.key]]}
                    fallback={field.fallback}
                    onChange={(update) =>
                      setValues((current) => ({
                        ...current,
                        [field.key]: update([
                          current[field.key],
                        ])[0],
                      }))
                    }

                    onUploading={(change) =>
                      setUploads((count) => count + change)
                    }
                  />
                );
              }

              // Réglage de type texte ou lien
              return (
                <AdminField key={field.key} label={field.label}>
                  <Input
                    value={values[field.key]}
                    onChange={(e) =>
                      setValue(field.key, e.target.value)
                    }

                    placeholder={
                      field.type === "url"
                        ? "https://"
                        : undefined
                    }
                  />
                </AdminField>
              );
            })}
          </div>
        </SettingsCard>
      ))}

      {/* Les boutons restent visibles en bas de l'écran */}
      <div
        className="
          sticky
          bottom-0
          border-t
          border-border
          bg-background
          py-4
        "
      >
        <AdminFormFooter
          error={error}
          loading={loading}
          uploading={uploads > 0}
          cancelUrl="/admin"
        />
      </div>
    </form>
  );
}
