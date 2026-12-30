"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import AdminImages from "@/components/admin/shared/AdminImages";
import AdminRelations from "@/components/admin/shared/AdminRelations";
import Select from "@/components/ui/Select";
import AdminCheckbox from "@/components/admin/shared/AdminCheckbox";
import AdminField from "@/components/admin/shared/AdminField";
import AdminFormFooter from "@/components/admin/shared/AdminFormFooter";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";

type Props = {
  // Absent quand on ajoute un nouvel élément
  creation?: {
    id: string;
    title: string;
    description: string;

    // Prix en centimes
    price: number;

    stock: number;
    images: string[];
    shopUrl: string | null;
    custom: boolean;
    published: boolean;
    universId: string | null;
    collections: { id: string }[];
  };

  // Choix proposés dans le formulaire
  univers: { id: string; title: string }[];
  collections: { id: string; title: string }[];
};

/** Formulaire d'ajout et de modification d'une création. */
export default function AdminCreationForm({
  creation,
  univers,
  collections,
}: Props) {
  const router = useRouter();

  // Valeurs des champs : celles déjà enregistrées, sinon celles par défaut
  const [title, setTitle] = useState(creation?.title ?? "");

  const [description, setDescription] = useState(
    creation?.description ?? ""
  );

  // Les centimes enregistrés (1850) deviennent un prix lisible (18,50)
  const [price, setPrice] = useState(
    creation
      ? (creation.price / 100).toFixed(2).replace(".", ",")
      : ""
  );

  const [stock, setStock] = useState(
    String(creation?.stock ?? 1)
  );

  // La première photo est la photo principale
  const [images, setImages] = useState(creation?.images ?? []);

  const [shopUrl, setShopUrl] = useState(creation?.shopUrl ?? "");

  // Vide si la création n'a pas d'univers
  const [universId, setUniversId] = useState(
    creation?.universId ?? ""
  );

  // Collections cochées
  const [collectionIds, setCollectionIds] = useState(
    creation?.collections.map((item) => item.id) ?? []
  );

  // Affiche aussi la création sur la page Sur-mesure
  const [custom, setCustom] = useState(creation?.custom ?? false);

  const [published, setPublished] = useState(
    creation?.published ?? true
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
    const url = creation
      ? `/api/admin/creations/${creation.id}/update`
      : "/api/admin/creations/create";

    try {
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          description,
          price,
          stock: Number(stock),
          images,
          shopUrl,
          universId,
          collectionIds,
          custom,
          published,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        setError(data.error ?? "Enregistrement impossible.");
        return;
      }

      toast.success(
        creation ? "Création modifiée." : "Création ajoutée."
      );

      // Retour à la liste, avec les données à jour
      router.push("/admin/creations");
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

      <AdminField label="Prix (€)" required>
        <Input
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
          inputMode="decimal"
          placeholder="18,50"
        />
      </AdminField>

      <AdminField label="Quantité en stock">
        <Input
          value={stock}
          onChange={(e) => setStock(e.target.value)}
          type="number"
          min={0}
        />
      </AdminField>

      <AdminImages
        label="Photos"
        help="La première photo est la photo principale."
        images={images}
        onChange={setImages}
        multiple
        onUploading={(change) =>
          setUploads((count) => count + change)
        }
      />

      <AdminField
        label="Lien de la fiche Etsy"
        help="Sans lien, le bouton ouvre la page d'accueil de la boutique."
      >
        <Input
          value={shopUrl}
          onChange={(e) => setShopUrl(e.target.value)}
          inputMode="url"
          placeholder="https://"
        />
      </AdminField>

      <AdminField label="Univers">
        <Select
          value={universId}
          onChange={(e) => setUniversId(e.target.value)}
        >
          <option value="">Aucun</option>

          {univers.map((item) => (
            <option key={item.id} value={item.id}>
              {item.title}
            </option>
          ))}
        </Select>
      </AdminField>

      <AdminRelations
        label="Collections"
        options={collections}
        selected={collectionIds}
        onChange={setCollectionIds}
      />

      <AdminCheckbox
        label="Afficher dans « Quelques créations personnalisées »"
        checked={custom}
        onChange={setCustom}
      />

      <AdminCheckbox
        label="Visible sur le site"
        checked={published}
        onChange={setPublished}
      />

      <AdminFormFooter
        error={error}
        loading={loading}
        uploading={uploads > 0}
        cancelUrl="/admin/creations"
      />
    </form>
  );
}
