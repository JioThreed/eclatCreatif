"use client";

import { useState } from "react";
import Turnstile from "react-turnstile";

import { actionClass } from "@/lib/action-style";
import {
  PHOTO_MAX_BYTES,
  type FormDefinition,
  type FormName,
} from "@/lib/forms";
import Icon from "@/components/site/Icon";
import FormField from "./FormField";

type Props = {
  name: FormName;
  definition: FormDefinition;
};

/** Champs d'un formulaire et envoi de la demande. */
export default function FormBody({ name, definition }: Props) {
  // Jeton donné par la vérification anti-robot
  const [token, setToken] = useState("");

  // Change à chaque échec, pour relancer la vérification anti-robot
  const [attempt, setAttempt] = useState(0);

  // Étape de l'envoi
  const [status, setStatus] = useState<
    "idle" | "sending" | "sent"
  >("idle");

  // Message de réussite ou d'erreur
  const [message, setMessage] = useState("");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const photo = data.get("photo");

    // Vérifications rapides avant l'envoi (le serveur vérifie aussi)
    if (photo instanceof File && photo.size > PHOTO_MAX_BYTES) {
      setMessage("La photo dépasse 4 Mo.");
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

  // Demande envoyée : le message remplace les champs
  if (status === "sent") {
    return (
      <p
        role="status"
        className="
          mt-8
          bg-cream
          p-6
          text-lg
          text-navy
        "
      >
        {message}
      </p>
    );
  }

  return (
    <form
      onSubmit={submit}
      className="
        mt-6
        grid
        gap-5
        sm:grid-cols-2
      "
    >
      {definition.fields.map((field) => (
        <FormField key={field.name} field={field} />
      ))}

      {/* Vérification anti-robot */}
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

      {/* Erreur éventuelle */}
      <p
        role="alert"
        className="text-red-800 empty:hidden sm:col-span-2"
      >
        {message}
      </p>

      <button
        type="submit"
        disabled={status === "sending"}
        className={`
          ${actionClass()}
          justify-self-start
          disabled:opacity-60
          sm:col-span-2
        `}
      >
        {status === "sending"
          ? "Envoi en cours…"
          : definition.submit}

        <Icon name="arrow" className="size-4" />
      </button>
    </form>
  );
}
