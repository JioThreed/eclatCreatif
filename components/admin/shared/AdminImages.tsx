"use client";

/* eslint-disable @next/next/no-img-element -- simples aperçus dans l'administration */
import { useState } from "react";

import { uploadImage } from "@/lib/upload-image";
import Alert from "@/components/ui/Alert";
import Button from "@/components/ui/Button";

type Props = {
  label: string;

  help?: string;

  // Adresses des photos choisies
  images: string[];

  // Reçoit une fonction, car plusieurs envois peuvent se terminer à la suite
  onChange: (update: (images: string[]) => string[]) => void;

  // true : plusieurs photos possibles. false : une seule
  multiple?: boolean;

  // Photo d'origine, à laquelle on peut revenir
  fallback?: string;

  // Prévient le formulaire qu'un envoi commence (1) ou se termine (-1)
  onUploading: (change: 1 | -1) => void;
};

/** Choix d'une ou plusieurs photos, avec aperçu. */
export default function AdminImages({
  label,
  help,
  images,
  onChange,
  multiple = false,
  fallback,
  onUploading,
}: Props) {
  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  // Envoie les photos choisies, l'une après l'autre
  async function addImages(files: File[]) {
    if (files.length === 0) {
      return;
    }

    setError("");
    setLoading(true);
    onUploading(1);

    for (const file of files) {
      try {
        const path = await uploadImage(file);

        // Ajoute la photo, ou remplace celle qui était là
        onChange((current) =>
          multiple ? [...current, path] : [path]
        );
      } catch {
        setError(
          `« ${file.name} » n'a pas pu être envoyée. Essayez en JPG ou PNG.`
        );
      }
    }

    setLoading(false);
    onUploading(-1);
  }

  // Place une photo en tête : la première est la photo principale
  function moveFirst(path: string) {
    onChange((current) => [
      path,
      ...current.filter((item) => item !== path),
    ]);
  }

  // Retire une photo, et remet celle d'origine s'il y en a une
  function removeImage(path: string) {
    onChange((current) => {
      const others = current.filter((item) => item !== path);

      if (others.length === 0 && fallback) {
        return [fallback];
      }

      return others;
    });
  }

  // Texte du bouton, selon la situation
  let buttonLabel = "Choisir une photo";

  if (loading) {
    buttonLabel = "Envoi en cours...";
  } else if (multiple) {
    buttonLabel = "Ajouter des photos";
  } else if (images.length > 0) {
    buttonLabel = "Changer la photo";
  }

  return (
    <fieldset className="space-y-2">
      <legend className="text-sm font-medium">{label}</legend>

      {/* Aperçu des photos choisies */}
      <ul className="flex flex-wrap gap-3">
        {images.map((path, index) => (
          <li key={path} className="w-40 space-y-2">
            <img
              src={path}
              alt=""
              loading="lazy"
              className="
                aspect-square
                w-full
                rounded-xl
                border
                border-border
                object-cover
              "
            />

            {multiple && index > 0 && (
              <Button
                variant="secondary"
                className="w-full text-sm"
                onClick={() => moveFirst(path)}
              >
                Mettre en premier
              </Button>
            )}

            {path !== fallback && (
              <Button
                variant="secondary"
                className="w-full text-sm"
                onClick={() => removeImage(path)}
              >
                {fallback ? "Photo d'origine" : "Retirer"}
              </Button>
            )}
          </li>
        ))}
      </ul>

      {/* Bouton d'envoi : le vrai champ « fichier » est caché dans le texte */}
      <label
        className="
          inline-flex
          min-h-11
          cursor-pointer
          items-center
          rounded-xl
          border
          border-border
          px-4
          text-sm
          focus-within:outline-2
          hover:bg-muted
        "
      >
        {buttonLabel}

        <input
          type="file"
          accept="image/*"
          aria-label={`${label} : choisir une photo`}
          multiple={multiple}
          disabled={loading}
          onChange={(e) => {
            void addImages([...(e.target.files ?? [])]);

            // Permet de choisir de nouveau le même fichier
            e.target.value = "";
          }}
          className="sr-only"
        />
      </label>

      {help && (
        <p className="text-sm text-muted-foreground">{help}</p>
      )}

      {error && <Alert type="error">{error}</Alert>}
    </fieldset>
  );
}
