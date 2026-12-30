"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import AdminImages from "@/components/admin/shared/AdminImages";
import AdminRelations from "@/components/admin/shared/AdminRelations";
import AdminCheckbox from "@/components/admin/shared/AdminCheckbox";
import AdminField from "@/components/admin/shared/AdminField";
import AdminFormFooter from "@/components/admin/shared/AdminFormFooter";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";

type Props = {
  // Absent quand on ajoute un nouvel élément
  collection?: {
    id: string;
    title: string;
    subtitle: string;
    summary: string;
    description: string;
    image: string | null;
    position: number;
    published: boolean;
    univers: { id: string }[];
  };

  // Tous les univers, pour choisir où la collection apparaît
  univers: { id: string; title: string }[];
};

/** Formulaire d'ajout et de modification d'une collection. */
export default function AdminCollectionForm({
  collection,
  univers,
}: Props) {
  const router = useRouter();

  // Valeurs des champs : celles déjà enregistrées, sinon celles par défaut
  const [title, setTitle] = useState(collection?.title ?? "");

  const [subtitle, setSubtitle] = useState(
    collection?.subtitle ?? ""
  );

  // Texte court, affiché sur les cartes
  const [summary, setSummary] = useState(
    collection?.summary ?? ""
  );

  const [description, setDescription] = useState(
    collection?.description ?? ""
  );

  // Adresse de la photo, vide s'il n'y en a pas
  const [image, setImage] = useState(collection?.image ?? "");

  // Univers cochés
  const [universIds, setUniversIds] = useState(
    collection?.univers.map((item) => item.id) ?? []
  );

  // Le champ contient du texte : il est converti en nombre à l'envoi
  const [position, setPosition] = useState(
    String(collection?.position ?? 0)
  );

  const [published, setPublished] = useState(
    collection?.published ?? true
  );

  // Nombre d'envois de photos en cours
  const [uploads, setUploads] = useState(0);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  async function save(e: React.FormEvent) {
    e.preventDefault();

    setError("");
    setLoading(true);

    // Une route pour modifier, une autre pour créer
    const url = collection
      ? `/api/admin/collections/${collection.id}/update`
      : "/api/admin/collections/create";

    try {
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          subtitle,
          summary,
          description,
          image,
          universIds,
          position: Number(position),
          published,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        setError(data.error ?? "Enregistrement impossible.");
        return;
      }

      toast.success(
        collection
          ? "Collection modifiée."
          : "Collection ajoutée."
      );

      // Retour à la liste, avec les données à jour
      router.push("/admin/collections");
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
    <form onSubmit={save} className="max-w-3xl space-y-6">
      <AdminField label="Titre" required>
        <Input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </AdminField>

      <AdminField label="Sous-titre">
        <Input
          value={subtitle}
          onChange={(e) => setSubtitle(e.target.value)}
        />
      </AdminField>

      <AdminField label="Texte court (cartes)">
        <Textarea
          value={summary}
          onChange={(e) => setSummary(e.target.value)}
          rows={3}
        />
      </AdminField>

      <AdminField
        label="Description"
        help="Laissez une ligne vide pour créer un nouveau paragraphe."
      >
        <Textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={7}
        />
      </AdminField>

      <AdminImages
        label="Photo"
        images={image ? [image] : []}
        onChange={(update) =>
          setImage(
            (current) => update(current ? [current] : [])[0] ?? ""
          )
        }

        onUploading={(change) =>
          setUploads((count) => count + change)
        }
      />

      <AdminRelations
        label="Univers"
        options={univers}
        selected={universIds}
        onChange={setUniversIds}
      />

      <AdminField
        label="Ordre d'affichage"
        help="Les plus cliqués passent d'abord. À égalité, le plus petit numéro s'affiche en premier."
      >
        <Input
          value={position}
          onChange={(e) => setPosition(e.target.value)}
          type="number"
          min={0}
        />
      </AdminField>

      <AdminCheckbox
        label="Visible sur le site"
        checked={published}
        onChange={setPublished}
      />

      <AdminFormFooter
        error={error}
        loading={loading}
        uploading={uploads > 0}
        cancelUrl="/admin/collections"
      />
    </form>
  );
}
