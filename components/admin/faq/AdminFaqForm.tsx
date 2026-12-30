"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import AdminCheckbox from "@/components/admin/shared/AdminCheckbox";
import AdminField from "@/components/admin/shared/AdminField";
import AdminFormFooter from "@/components/admin/shared/AdminFormFooter";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";

type Props = {
  // Absent quand on ajoute un nouvel élément
  faq?: {
    id: string;
    question: string;
    answer: string;
    linkLabel: string | null;
    linkUrl: string | null;
    position: number;
    published: boolean;
  };
};

/** Formulaire d'ajout et de modification d'une question de la FAQ. */
export default function AdminFaqForm({ faq }: Props) {
  const router = useRouter();

  // Valeurs des champs : celles déjà enregistrées, sinon celles par défaut
  const [question, setQuestion] = useState(faq?.question ?? "");

  const [answer, setAnswer] = useState(faq?.answer ?? "");

  // Bouton facultatif affiché sous la réponse
  const [linkLabel, setLinkLabel] = useState(
    faq?.linkLabel ?? ""
  );

  const [linkUrl, setLinkUrl] = useState(faq?.linkUrl ?? "");

  // Le champ contient du texte : il est converti en nombre à l'envoi
  const [position, setPosition] = useState(
    String(faq?.position ?? 0)
  );

  const [published, setPublished] = useState(
    faq?.published ?? true
  );

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  async function save(e: React.FormEvent) {
    e.preventDefault();

    setError("");
    setLoading(true);

    // Une route pour modifier, une autre pour créer
    const url = faq
      ? `/api/admin/faq/${faq.id}/update`
      : "/api/admin/faq/create";

    try {
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question,
          answer,
          linkLabel,
          linkUrl,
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
        faq ? "Question modifiée." : "Question ajoutée."
      );

      // Retour à la liste, avec les données à jour
      router.push("/admin/faq");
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
      <AdminField label="Question" required>
        <Input
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          required
        />
      </AdminField>

      <AdminField label="Réponse" required>
        <Textarea
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          rows={7}
          required
        />
      </AdminField>

      <AdminField label="Texte du bouton">
        <Input
          value={linkLabel}
          onChange={(e) => setLinkLabel(e.target.value)}
        />
      </AdminField>

      <AdminField
        label="Lien du bouton"
        help="Adresse complète (https://…) ou page du site (/sur-mesure)."
      >
        <Input
          value={linkUrl}
          onChange={(e) => setLinkUrl(e.target.value)}
        />
      </AdminField>

      <AdminField
        label="Ordre d'affichage"
        help="Le plus petit numéro s'affiche en premier."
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
        uploading={false}
        cancelUrl="/admin/faq"
      />
    </form>
  );
}
