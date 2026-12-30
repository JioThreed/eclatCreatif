"use client";

import { useId, useRef, useState } from "react";
import Turnstile from "react-turnstile";

import { actionClass, type ActionVariant } from "@/components/site/Action";
import Icon from "@/components/site/Icon";
import {
  forms,
  maxLength,
  PHOTO_MAX_BYTES,
  PHOTO_TYPES,
  type Field,
  type FormDefinition,
  type FormName,
} from "@/lib/forms";

type Props = {
  form: FormName;
  children: React.ReactNode;
  variant?: ActionVariant;
  /** Lignes affichées avant le texte d'introduction (destinataire). */
  recipient?: string[];
};

export default function FormDialog({
  form,
  children,
  variant,
  recipient,
}: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [open, setOpen] = useState(false);
  const definition: FormDefinition = forms[form];

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setOpen(true);
          dialog.current?.showModal();
        }}
        className={actionClass(variant)}
      >
        {children}
        <Icon name="arrow" className="size-4" />
      </button>

      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        onClose={() => setOpen(false)}
        className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto bg-sand p-6 text-left font-body text-base text-ink sm:p-10"
      >
        <button
          type="button"
          aria-label="Fermer"
          onClick={() => dialog.current?.close()}
          className="absolute right-3 top-3 flex size-11 items-center justify-center text-navy"
        >
          <Icon name="close" />
        </button>

        <h2 id={titleId} className="pr-10 font-title text-3xl text-navy">
          {definition.title}
        </h2>
        {definition.script && (
          <p className="font-script text-4xl text-gold">{definition.script}</p>
        )}
        {recipient && (
          <p className="mt-4 whitespace-pre-line">{recipient.join("\n")}</p>
        )}
        {definition.intro.map((text) => (
          <p key={text} className="mt-4 leading-relaxed">
            {text}
          </p>
        ))}

        {open && <FormBody name={form} definition={definition} />}
      </dialog>
    </>
  );
}

function FormBody({
  name,
  definition,
}: {
  name: FormName;
  definition: FormDefinition;
}) {
  const [token, setToken] = useState("");
  const [attempt, setAttempt] = useState(0);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [message, setMessage] = useState("");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const photo = data.get("photo");

    if (photo instanceof File && photo.size > PHOTO_MAX_BYTES) {
      setMessage("La photo dépasse 5 Mo.");
      return;
    }

    if (!token) {
      setMessage("Merci de valider la vérification anti-robot.");
      return;
    }

    data.set("turnstileToken", token);
    setStatus("sending");
    setMessage("");

    try {
      const response = await fetch(`/api/forms/${name}`, {
        method: "POST",
        body: data,
      });
      const result = await response.json();

      if (response.ok) {
        setMessage(result.message);
        setStatus("sent");
        return;
      }

      setMessage(result.error);
    } catch {
      setMessage(
        "Votre demande n’a pas pu être envoyée. Vérifiez votre connexion puis réessayez."
      );
    }

    // Un jeton anti-robot ne sert qu'une fois : on en redemande un.
    setToken("");
    setAttempt((value) => value + 1);
    setStatus("idle");
  }

  if (status === "sent") {
    return (
      <p role="status" className="mt-8 bg-cream p-6 text-lg text-navy">
        {message}
      </p>
    );
  }

  return (
    <form onSubmit={submit} className="mt-6 grid gap-5 sm:grid-cols-2">
      {definition.fields.map((field) => (
        <FormField key={field.name} field={field} />
      ))}

      <div className="sm:col-span-2">
        <Turnstile
          key={attempt}
          sitekey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!}
          language="fr"
          theme="light"
          onVerify={setToken}
          onExpire={() => setToken("")}
          onError={() => setToken("")}
        />
      </div>

      {definition.note && (
        <p className="text-sm leading-relaxed sm:col-span-2">
          {definition.note}
        </p>
      )}

      <p className="text-sm leading-relaxed sm:col-span-2">
        Vos données servent uniquement à traiter votre demande.{" "}
        <a
          href="/mentions-legales#confidentialite"
          target="_blank"
          className="text-gold-ink underline"
        >
          Politique de confidentialité
        </a>
      </p>

      <p role="alert" className="text-red-800 empty:hidden sm:col-span-2">
        {message}
      </p>

      <button
        type="submit"
        disabled={status === "sending"}
        className={`${actionClass()} justify-self-start disabled:opacity-60 sm:col-span-2`}
      >
        {status === "sending" ? "Envoi en cours…" : definition.submit}
        <Icon name="arrow" className="size-4" />
      </button>
    </form>
  );
}

function FormField({ field }: { field: Field }) {
  const id = useId();
  const wide =
    field.type === "textarea" ||
    field.type === "select" ||
    field.type === "file";
  const shared = {
    id,
    name: field.name,
    required: field.required,
    className:
      "mt-1 block min-h-11 w-full border border-[#8f8371] bg-white px-3 py-2 text-ink",
  };

  return (
    <div className={wide ? "sm:col-span-2" : ""}>
      <label htmlFor={id} className="text-sm font-semibold text-navy">
        {field.label}
        {!field.required && (
          <span className="font-normal text-[#5f5a52]"> (facultatif)</span>
        )}
      </label>
      {field.type === "textarea" ? (
        <textarea {...shared} rows={5} maxLength={maxLength(field)} />
      ) : field.type === "select" ? (
        <select {...shared} defaultValue="">
          <option value="" disabled>
            Sélectionnez une option
          </option>
          {field.options?.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      ) : field.type === "file" ? (
        <>
          <input {...shared} type="file" accept={PHOTO_TYPES.join(",")} />
          <p className="mt-1 text-sm">JPG, PNG ou WebP, 5 Mo maximum.</p>
        </>
      ) : (
        <input
          {...shared}
          type={field.type}
          maxLength={field.type === "date" ? undefined : maxLength(field)}
          autoComplete={field.autoComplete}
          placeholder={field.placeholder}
        />
      )}
    </div>
  );
}
