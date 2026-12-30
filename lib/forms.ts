/** Définition des formulaires publics, partagée entre la page et le serveur. */
export type Field = {
  // Nom technique du champ
  name: string;

  // Nom affiché
  label: string;
  type:
    "text" | "email" | "date" | "select" | "textarea" | "file";
  required?: boolean;

  // Choix proposés, pour le type « select »
  options?: string[];

  // Aide le navigateur à remplir le champ tout seul
  autoComplete?: string;
  placeholder?: string;
};

export type FormDefinition = {
  title: string;

  // Sous-titre manuscrit
  script?: string;

  // Paragraphes affichés avant les champs
  intro: string[];
  fields: Field[];

  // Précision affichée avant le bouton d'envoi
  note?: string;

  // Texte du bouton d'envoi
  submit: string;

  // Message affiché après l'envoi
  success: string;

  // Objet de l'e-mail reçu
  emailSubject: string;
};

// Champs utilisés dans plusieurs formulaires
const email: Field = {
  name: "email",
  label: "Votre adresse e-mail",
  type: "email",
  required: true,
  autoComplete: "email",
};

const firstName: Field = {
  name: "prenom",
  label: "Votre prénom",
  type: "text",
  required: true,
  autoComplete: "given-name",
};

// Les trois formulaires du site
export const forms = {
  // Page À propos et page Livraison et retours
  contact: {
    title: "Nous contacter",

    // Paragraphes affichés avant les champs
    intro: [],
    fields: [
      firstName,
      email,
      {
        name: "sujet",
        label: "Sujet",
        type: "select",
        required: true,
        options: [
          "Question sur une création",
          "Collection",
          "Collaboration",
          "Presse / professionnel",
          "Autre",
        ],
      },
      {
        name: "message",
        label: "Votre message",
        type: "textarea",
        required: true,
      },
    ],
    submit: "Envoyer mon message",
    success:
      "Merci, votre message est bien envoyé. Je vous répondrai dès que possible.",
    emailSubject: "Nouveau message de contact",
  },

  // Page Sur-mesure
  "sur-mesure": {
    title: "Parlons de votre projet",
    script: "Vous avez une idée ?",

    // Paragraphes affichés avant les champs
    intro: [
      "Racontez-moi votre projet en quelques mots. Je pourrai ensuite revenir vers vous pour discuter des possibilités.",
    ],
    fields: [
      firstName,
      email,
      {
        name: "type",
        label: "Quel type de création imaginez-vous ?",
        type: "select",
        required: true,
        options: [
          "Bijou & accessoire",
          "Lecture & papeterie",
          "Objet en résine",
          "Bougie & ambiance",
          "Jesmonite / matière minérale",
          "Autre",
        ],
      },
      {
        name: "occasion",
        label: "Pour quelle occasion ?",
        type: "text",
        placeholder: "Ex. : anniversaire, mariage…",
      },
      {
        name: "idee",
        label: "Décrivez votre idée",
        type: "textarea",
        required: true,
      },
      {
        name: "photo",
        label: "Ajouter une photo d’inspiration",
        type: "file",
      },
      {
        name: "date",
        label: "Avez-vous une date souhaitée ?",
        type: "date",
      },
    ],
    note: "L’envoi d’une demande ne vaut pas commande. Je vous recontacte afin de vérifier ensemble la faisabilité, le délai et le tarif du projet.",
    submit: "Envoyer ma demande",
    success:
      "Merci, votre demande est bien envoyée. Je reviens vers vous pour en discuter.",
    emailSubject: "Nouvelle demande sur-mesure",
  },

  // Page des conditions générales de vente
  retractation: {
    title: "Vous rétracter",

    // Paragraphes affichés avant les champs
    intro: [
      "À envoyer uniquement si vous souhaitez exercer votre droit de rétractation pour une commande éligible.",
      "Je vous informe par la présente de ma décision de me rétracter du contrat portant sur la vente du bien suivant :",
    ],
    fields: [
      {
        name: "produit",
        label: "Produit",
        type: "text",
        required: true,
      },
      {
        name: "commande",
        label: "Numéro de commande",
        type: "text",
        required: true,
      },
      {
        name: "commande-le",
        label: "Commandé le",
        type: "date",
        required: true,
      },
      {
        name: "recu-le",
        label: "Reçu le",
        type: "date",
        required: true,
      },
      {
        name: "nom",
        label: "Nom du client",
        type: "text",
        required: true,
        autoComplete: "name",
      },
      {
        name: "adresse",
        label: "Adresse du client",
        type: "text",
        required: true,
        autoComplete: "street-address",
      },
      {
        ...email,
        label:
          "Adresse e-mail pour recevoir la synthèse de votre demande",
      },
    ],
    note: "Dès confirmation, vous recevrez un e-mail de synthèse concernant votre demande de rétractation.",
    submit: "Confirmer ma demande",
    success:
      "Votre demande de rétractation est bien envoyée. Un e-mail de synthèse vient de vous être adressé.",
    emailSubject: "Demande de rétractation",
  },
} satisfies Record<string, FormDefinition>;

export type FormName = keyof typeof forms;

// Poids maximal (4 Mo) et formats acceptés pour la photo d'inspiration
export const PHOTO_MAX_BYTES = 4 * 1024 * 1024;
export const PHOTO_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
];

// Longueur maximale des réponses
const MAX_LENGTH = { textarea: 5000, other: 300 };

/** Vérifie qu'un formulaire existe. */
export function isFormName(name: string): name is FormName {
  return Object.hasOwn(forms, name);
}

/** Longueur maximale d'un champ, selon son type. */
export function maxLength(field: Field) {
  return field.type === "textarea"
    ? MAX_LENGTH.textarea
    : MAX_LENGTH.other;
}

/** Vérifie les champs texte et renvoie les valeurs nettoyées ou une erreur. */
export function readFields(fields: Field[], data: FormData) {
  const values: Record<string, string> = {};

  for (const field of fields) {
    // La photo est vérifiée à part, dans la route qui reçoit le formulaire
    if (field.type === "file") {
      continue;
    }

    const raw = data.get(field.name);
    const value = typeof raw === "string" ? raw.trim() : "";

    if (!value) {
      if (field.required) {
        return {
          error: `Le champ « ${field.label} » est obligatoire.`,
        };
      }

      continue;
    }

    if (value.length > maxLength(field)) {
      return {
        error: `Le champ « ${field.label} » est trop long.`,
      };
    }

    // Format de l'e-mail, de la date et du choix dans la liste
    if (
      (field.type === "email" &&
        !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(value)) ||
      (field.type === "date" &&
        !/^\d{4}-\d{2}-\d{2}$/.test(value)) ||
      (field.type === "select" && !field.options?.includes(value))
    ) {
      return {
        error: `Le champ « ${field.label} » n’est pas valide.`,
      };
    }

    values[field.name] = value;
  }

  return { values };
}
