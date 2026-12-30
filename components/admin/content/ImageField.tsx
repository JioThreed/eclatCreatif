"use client";

/* eslint-disable @next/next/no-img-element -- aperçus de l'administration */
import { useState } from "react";

import { uploadImage } from "@/app/(app)/admin/contenu/actions";

const MAX_SIDE = 1600;

/** Réduit la photo dans le navigateur : les photos de téléphone sont trop lourdes. */
async function shrink(file: File) {
  const bitmap = await createImageBitmap(file, {
    imageOrientation: "from-image",
  });
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const context = canvas.getContext("2d");
  if (!context) throw new Error("canvas");

  // Le JPEG n'a pas de transparence : fond blanc plutôt que noir.
  context.fillStyle = "#ffffff";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);

  return new Promise<Blob>((resolve, reject) =>
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error("canvas"))),
      "image/jpeg",
      0.88
    )
  );
}

type Props = {
  name: string;
  label: string;
  initial: string[];
  multiple?: boolean;
  /** Photo d'origine, à laquelle on peut revenir. */
  fallback?: string;
  onBusy?: (change: 1 | -1) => void;
};

const small =
  "min-h-9 rounded-lg border border-border px-2 text-sm hover:bg-muted disabled:opacity-40";

export default function ImageField({
  name,
  label,
  initial,
  multiple = false,
  fallback,
  onBusy,
}: Props) {
  const [paths, setPaths] = useState(initial);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function add(files: File[]) {
    if (!files.length) return;
    setBusy(true);
    onBusy?.(1);
    setError("");

    for (const file of files) {
      try {
        const data = new FormData();
        data.set("file", await shrink(file), "photo.jpg");
        const result = await uploadImage(data);

        if ("error" in result) {
          setError(result.error);
        } else {
          setPaths((current) =>
            multiple ? [...current, result.path] : [result.path]
          );
        }
      } catch {
        setError(
          `« ${file.name} » n'a pas pu être envoyée. Essayez en JPG ou PNG.`
        );
      }
    }

    setBusy(false);
    onBusy?.(-1);
  }

  function makeFirst(path: string) {
    setPaths((current) => [path, ...current.filter((item) => item !== path)]);
  }

  return (
    <fieldset>
      <legend className="text-sm font-medium">{label}</legend>
      {paths.map((path) => (
        <input key={path} type="hidden" name={name} value={path} />
      ))}

      <ul className="mt-2 flex flex-wrap gap-3">
        {paths.map((path, index) => (
          <li key={path} className="w-36 space-y-1">
            <img
              src={path}
              alt=""
              loading="lazy"
              className="aspect-square w-full rounded-xl border border-border object-cover"
            />
            {multiple && index > 0 && (
              <button
                type="button"
                onClick={() => makeFirst(path)}
                className={`${small} w-full`}
              >
                Mettre en premier
              </button>
            )}
            {path !== fallback && (
              <button
                type="button"
                onClick={() =>
                  setPaths((current) => {
                    const rest = current.filter((item) => item !== path);
                    return rest.length || !fallback ? rest : [fallback];
                  })
                }
                className={`${small} w-full`}
              >
                {fallback ? "Photo d'origine" : "Retirer"}
              </button>
            )}
          </li>
        ))}
      </ul>

      <label className="mt-2 inline-flex min-h-11 cursor-pointer items-center rounded-xl border border-border px-4 text-sm focus-within:outline-2 hover:bg-muted">
        {busy
          ? "Envoi en cours…"
          : multiple
            ? "Ajouter des photos"
            : paths.length
              ? "Changer la photo"
              : "Choisir une photo"}
        <input
          type="file"
          accept="image/*"
          aria-label={`${label} : choisir une photo`}
          multiple={multiple}
          disabled={busy}
          onChange={(event) => {
            void add([...(event.target.files ?? [])]);
            event.target.value = "";
          }}
          className="sr-only"
        />
      </label>
      {error && (
        <p role="alert" className="mt-1 text-sm text-red-700">
          {error}
        </p>
      )}
    </fieldset>
  );
}
