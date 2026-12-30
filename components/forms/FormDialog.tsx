"use client";

import { useId, useRef, useState } from "react";

import {
  actionClass,
  type ActionVariant,
} from "@/lib/action-style";
import Icon from "@/components/site/Icon";
import {
  forms,
  type FormDefinition,
  type FormName,
} from "@/lib/forms";
import FormBody from "./FormBody";

type Props = {
  // Nom du formulaire (voir lib/forms.ts)
  form: FormName;

  // Texte du bouton
  children: React.ReactNode;

  variant?: ActionVariant;

  // Lignes affichées avant le texte d'introduction (destinataire)
  recipient?: string[];
};

/** Bouton qui ouvre un formulaire dans une fenêtre. */
export default function FormDialog({
  form,
  children,
  variant,
  recipient,
}: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  // Le contenu n'est créé qu'à l'ouverture, et repart de zéro à chaque fois
  const [open, setOpen] = useState(false);
  const definition: FormDefinition = forms[form];

  return (
    <>
      {/* Bouton d'ouverture */}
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

      {/* Fenêtre */}
      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        onClose={() => setOpen(false)}
        className="
          m-auto
          max-h-[calc(100dvh-2rem)]
          w-[calc(100%-2rem)]
          max-w-2xl
          overflow-y-auto
          bg-sand
          p-6
          text-left
          font-body
          text-base
          text-ink
          sm:p-10
        "
      >
        <button
          type="button"
          aria-label="Fermer"
          onClick={() => dialog.current?.close()}
          className="
            absolute
            right-3
            top-3
            flex
            size-11
            items-center
            justify-center
            text-navy
          "
        >
          <Icon name="close" />
        </button>

        <h2
          id={titleId}
          className="
            pr-10
            font-title
            text-3xl
            text-navy
          "
        >
          {definition.title}
        </h2>

        {definition.script && (
          <p className="font-script text-4xl text-gold">
            {definition.script}
          </p>
        )}

        {recipient && (
          <p className="mt-4 whitespace-pre-line">
            {recipient.join("\n")}
          </p>
        )}

        {/* Introduction */}
        {definition.intro.map((text) => (
          <p key={text} className="mt-4 leading-relaxed">
            {text}
          </p>
        ))}

        {/* Champs et bouton d'envoi */}
        {open && <FormBody name={form} definition={definition} />}
      </dialog>
    </>
  );
}
