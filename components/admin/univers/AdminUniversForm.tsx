"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import AdminImages from "@/components/admin/shared/AdminImages";
import Select from "@/components/ui/Select";
import AdminCheckbox from "@/components/admin/shared/AdminCheckbox";
import AdminField from "@/components/admin/shared/AdminField";
import AdminFormFooter from "@/components/admin/shared/AdminFormFooter";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";

type Props = {
  // Absent quand on ajoute un nouvel élément
  univers?: {
    id: string;
    title: string;
    subtitle: string;
    summary: string;
    description: string;
    image: string | null;
    imagePosition: string;
    position: number;
    published: boolean;
  };
};

/** Formulaire d'ajout et de modification d'un univers. */
export default function AdminUniversForm({ univers }: Props) {
  const router = useRouter();

  // Valeurs des champs : celles déjà enregistrées, sinon celles par défaut
  const [title, setTitle] = useState(univers?.title ?? "");

  const [subtitle, setSubtitle] = useState(
    univers?.subtitle ?? ""
  );

  // Texte court, affiché sur les cartes
  const [summary, setSummary] = useState(univers?.summary ?? "");

  const [description, setDescription] = useState(
    univers?.description ?? ""
  );

  // Adresse de la photo, vide s'il n'y en a pas
  const [image, setImage] = useState(univers?.image ?? "");

  // Emplacement de la photo sur la page
  const [imagePosition, setImagePosition] = useState(
    univers?.imagePosition ?? "left"
  );

  // Le champ contient du texte : il est converti en nombre à l'envoi
  const [position, setPosition] = useState(
    String(univers?.position ?? 0)
  );

  const [published, setPublished] = useState(
    univers?.published ?? true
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
    const url = univers
      ? `/api/admin/univers/${univers.id}/update`
      : "/api/admin/univers/create";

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
          imagePosition,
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
        univers ? "Univers modifié." : "Univers ajouté."
      );

      // Retour à la liste, avec les données à jour
      router.push("/admin/univers");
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

      <AdminField label="Position de la photo">
        <Select
          value={imagePosition}
          onChange={(e) => setImagePosition(e.target.value)}
        >
          <option value="left">À gauche du texte</option>

          <option value="center">
            Au centre, entre les petites photos et le texte
          </option>

          <option value="right">À droite du texte</option>
        </Select>
      </AdminField>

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
        cancelUrl="/admin/univers"
      />
    </form>
  );
}
