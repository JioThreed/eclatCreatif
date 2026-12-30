import * as Sentry from "@sentry/nextjs";
import { NextResponse } from "next/server";

import { config } from "@/lib/config";
import { resend } from "@/lib/email";
import {
  forms,
  isFormName,
  PHOTO_MAX_BYTES,
  readFields,
  type Field,
} from "@/lib/forms";
import { formLimiter } from "@/lib/rate-limit";
import { verifyTurnstileToken } from "@/lib/turnstile";

// Poids maximal de la demande : la photo, plus une marge pour les textes
const MAX_BODY_BYTES = PHOTO_MAX_BYTES + 100_000;

/** Limite le nombre de demandes par visiteur. */
async function isAllowed(ip: string) {
  try {
    return (await formLimiter.limit(`form:${ip}`)).success;
  } catch (error) {
    // Un compteur indisponible ne doit pas bloquer les demandes des clients :
    // Turnstile continue de filtrer les robots.
    Sentry.captureException(error);
    return true;
  }
}

/** Reconnaît l'image à son contenu, pas au type annoncé par le navigateur. */
function imageExtension(bytes: Buffer) {
  if (bytes.subarray(0, 3).toString("hex") === "ffd8ff") {
    return "jpg";
  }

  if (bytes.subarray(0, 8).toString("hex") === "89504e470d0a1a0a") {
    return "png";
  }

  if (
    bytes.subarray(0, 4).toString("latin1") === "RIFF" &&
    bytes.subarray(8, 12).toString("latin1") === "WEBP"
  ) {
    return "webp";
  }

  return null;
}

/** Transforme 2026-12-30 en 30/12/2026. */
function formatDate(value: string) {
  return value.split("-").reverse().join("/");
}

/** Reçoit un formulaire du site et l'envoie par e-mail. */
export async function POST(
  request: Request,
  { params }: { params: Promise<{ form: string }> }
) {
  const { form: name } = await params;

  if (!isFormName(name)) {
    return NextResponse.json(
      { error: "Formulaire inconnu." },
      { status: 404 }
    );
  }

  if (
    Number(request.headers.get("content-length")) > MAX_BODY_BYTES
  ) {
    return NextResponse.json(
      { error: "La photo dépasse 4 Mo." },
      { status: 413 }
    );
  }

  // Lecture de la demande
  let data: FormData;
  try {
    data = await request.formData();
  } catch {
    return NextResponse.json(
      { error: "Demande illisible." },
      { status: 400 }
    );
  }

  // Vérification des champs, selon la définition du formulaire
  const form = forms[name];
  const fields: Field[] = form.fields;
  const result = readFields(fields, data);

  if (!result.values) {
    return NextResponse.json(
      { error: result.error },
      { status: 400 }
    );
  }

  const { values } = result;

  // Pièces jointes de l'e-mail
  const attachments: { filename: string; content: Buffer }[] = [];
  const photo = data.get("photo");

  // Photo facultative, seulement si le formulaire en prévoit une
  if (
    fields.some((field) => field.type === "file") &&
    photo instanceof File &&
    photo.size > 0
  ) {
    if (photo.size > PHOTO_MAX_BYTES) {
      return NextResponse.json(
        { error: "La photo dépasse 4 Mo." },
        { status: 413 }
      );
    }

    const content = Buffer.from(await photo.arrayBuffer());
    const extension = imageExtension(content);

    if (!extension) {
      return NextResponse.json(
        {
          error: "La photo doit être au format JPG, PNG ou WebP.",
        },
        { status: 400 }
      );
    }

    attachments.push({
      filename: `inspiration.${extension}`,
      content,
    });
  }

  try {
    // Vérification anti-robot
    const token = data.get("turnstileToken");

    if (
      typeof token !== "string" ||
      !token ||
      !(await verifyTurnstileToken(token))
    ) {
      return NextResponse.json(
        {
          error:
            "La vérification anti-robot a échoué. Merci de réessayer.",
        },
        { status: 403 }
      );
    }

    // Limite du nombre de demandes
    const ip =
      request.headers
        .get("x-forwarded-for")
        ?.split(",")[0]
        .trim() ?? "unknown";

    if (!(await isAllowed(ip))) {
      return NextResponse.json(
        {
          error:
            "Vous avez déjà envoyé plusieurs demandes. Merci de réessayer plus tard.",
        },
        { status: 429 }
      );
    }

    if (!config.contactEmail) {
      throw new Error("CONTACT_EMAIL n'est pas configuré");
    }

    // Texte de l'e-mail : chaque question suivie de sa réponse
    const summary = fields
      .filter((field) => values[field.name])
      .map((field) => {
        const value = values[field.name];
        return `${field.label}\n${field.type === "date" ? formatDate(value) : value}`;
      })
      .join("\n\n");

    // Envoi à l'atelier. « Répondre » écrit directement au client
    const { error } = await resend.emails.send({
      from: config.emailFrom,
      to: config.contactEmail,
      replyTo: values.email,
      subject: `${form.emailSubject} | Éclat Créatif`,
      text: summary,
      attachments,
    });

    if (error) {
      throw new Error(`Resend : ${error.message}`);
    }

    // Rétractation : le client reçoit aussi une synthèse datée
    if (name === "retractation") {
      const receivedAt = new Date().toLocaleString("fr-FR", {
        timeZone: "Europe/Paris",
        dateStyle: "long",
        timeStyle: "short",
      });

      const receipt = await resend.emails.send({
        from: config.emailFrom,
        to: values.email,
        replyTo: config.contactEmail,
        subject: "Votre demande de rétractation | Éclat Créatif",
        text: `Bonjour,\n\nVotre demande de rétractation a bien été reçue le ${receivedAt}. En voici la synthèse :\n\n${summary}\n\nÉclat Créatif`,
      });

      if (receipt.error) {
        Sentry.captureException(
          new Error(
            `Resend (synthèse) : ${receipt.error.message}`
          )
        );

        return NextResponse.json({
          message:
            "Votre demande de rétractation est bien envoyée, mais l’e-mail de synthèse n’a pas pu partir. Conservez une copie de cette page.",
        });
      }
    }

    return NextResponse.json({ message: form.success });
  } catch (error) {
    console.error("Envoi du formulaire impossible", error);
    Sentry.captureException(error);

    return NextResponse.json(
      {
        error:
          "Votre demande n’a pas pu être envoyée. Merci de réessayer dans quelques minutes.",
      },
      { status: 500 }
    );
  }
}
