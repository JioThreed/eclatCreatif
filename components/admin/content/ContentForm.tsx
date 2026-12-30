"use client";

import Link from "next/link";
import { startTransition, useActionState, useState } from "react";

import {
  deleteContent,
  saveContent,
} from "@/app/(app)/admin/contenu/actions";
import Alert from "@/components/ui/Alert";
import Button from "@/components/ui/Button";
import {
  contentTypes,
  type ContentField,
  type ContentType,
} from "@/lib/content-definition";
import ImageField from "./ImageField";

export type FieldValue = string | boolean | string[];

type Props = {
  type: ContentType;
  id: string | null;
  values: Record<string, FieldValue>;
  /** Choix des champs reliés à d'autres contenus (univers, collections). */
  choices: Record<string, { value: string; label: string }[]>;
};

const inputClass =
  "mt-1 block min-h-11 w-full rounded-xl border border-border bg-card px-3 py-2";

export default function ContentForm({ type, id, values, choices }: Props) {
  const [state, action, pending] = useActionState(
    saveContent.bind(null, type, id),
    {}
  );
  const [uploads, setUploads] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const fields: ContentField[] = contentTypes[type].fields;

  return (
    <form
      // onSubmit plutôt qu'action : React viderait la saisie en cas d'erreur.
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        startTransition(() => action(data));
      }}
      className="max-w-3xl space-y-6"
    >
      {fields.map((field) => (
        <FieldInput
          key={field.name}
          field={field}
          value={values[field.name]}
          options={field.options ?? choices[field.name] ?? []}
          onBusy={(change) => setUploads((count) => count + change)}
        />
      ))}

      {state.error && (
        <div role="alert">
          <Alert type="error">{state.error}</Alert>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" disabled={pending || uploads > 0}>
          {pending ? "Enregistrement…" : "Enregistrer"}
        </Button>
        <Link href={`/admin/contenu/${type}`} className="px-3 py-2 underline">
          Annuler
        </Link>
        {id && (
          <Button
            variant="destructive"
            className="ml-auto"
            disabled={deleting}
            onClick={async () => {
              if (
                window.confirm("Supprimer définitivement cet élément du site ?")
              ) {
                setDeleting(true);
                await deleteContent(type, id);
              }
            }}
          >
            Supprimer
          </Button>
        )}
      </div>
    </form>
  );
}

function FieldInput({
  field,
  value,
  options,
  onBusy,
}: {
  field: ContentField;
  value: FieldValue | undefined;
  options: { value: string; label: string }[];
  onBusy: (change: 1 | -1) => void;
}) {
  const { name, label, type, required } = field;
  const help = field.help && (
    <span className="mt-1 block text-sm font-normal text-muted-foreground">
      {field.help}
    </span>
  );

  if (type === "image" || type === "images") {
    return (
      <div>
        <ImageField
          name={name}
          label={label}
          multiple={type === "images"}
          initial={Array.isArray(value) ? value : value ? [String(value)] : []}
          onBusy={onBusy}
        />
        {help}
      </div>
    );
  }

  if (type === "checkbox") {
    return (
      <label className="flex min-h-11 items-center gap-3 text-sm font-medium">
        <input
          type="checkbox"
          name={name}
          defaultChecked={value === true}
          className="size-5"
        />
        {label}
      </label>
    );
  }

  if (type === "relations") {
    return (
      <fieldset>
        <legend className="text-sm font-medium">{label}</legend>
        <div className="flex flex-wrap gap-x-6">
          {options.map((option) => (
            <label
              key={option.value}
              className="flex min-h-11 items-center gap-2"
            >
              <input
                type="checkbox"
                name={name}
                value={option.value}
                defaultChecked={
                  Array.isArray(value) && value.includes(option.value)
                }
                className="size-5"
              />
              {option.label}
            </label>
          ))}
        </div>
        {options.length === 0 && (
          <p className="text-sm text-muted-foreground">
            Rien à choisir pour l&apos;instant.
          </p>
        )}
        {help}
      </fieldset>
    );
  }

  const shared = {
    name,
    required,
    defaultValue: String(value ?? ""),
    className: inputClass,
  };

  return (
    <label className="block text-sm font-medium">
      {label}
      {required && " *"}
      {type === "textarea" ? (
        <textarea {...shared} rows={name === "summary" ? 3 : 7} />
      ) : type === "select" ? (
        <select {...shared}>
          {!field.options && <option value="">Aucun</option>}
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          {...shared}
          type={type === "number" ? "number" : "text"}
          min={type === "number" ? 0 : undefined}
          inputMode={
            type === "price" ? "decimal" : type === "url" ? "url" : undefined
          }
          placeholder={
            type === "price" ? "18,50" : type === "url" ? "https://" : undefined
          }
        />
      )}
      {help}
    </label>
  );
}
