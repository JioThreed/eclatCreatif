import { useId } from "react";

import { maxLength, PHOTO_TYPES, type Field } from "@/lib/forms";

type Props = {
  field: Field;
};

/** Un champ de formulaire, affiché selon son type. */
export default function FormField({ field }: Props) {
  const id = useId();

  // Ces champs prennent toute la largeur
  const wide =
    field.type === "textarea" ||
    field.type === "select" ||
    field.type === "file";

  // Propriétés communes à tous les types de champs
  const shared = {
    id,
    name: field.name,
    required: field.required,
    className:
      "mt-1 block min-h-11 w-full border border-[#8f8371] bg-white px-3 py-2 text-ink",
  };

  return (
    <div className={wide ? "sm:col-span-2" : ""}>
      <label
        htmlFor={id}
        className="text-sm font-semibold text-navy"
      >
        {field.label}

        {!field.required && (
          <span className="font-normal text-[#5f5a52]">
            {" "}
            (facultatif)
          </span>
        )}
      </label>

      {field.type === "textarea" ? (
        <textarea
          {...shared}
          rows={5}
          maxLength={maxLength(field)}
        />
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
          <input
            {...shared}
            type="file"
            accept={PHOTO_TYPES.join(",")}
          />

          <p className="mt-1 text-sm">
            JPG, PNG ou WebP, 4 Mo maximum.
          </p>
        </>
      ) : (
        <input
          {...shared}
          type={field.type}
          maxLength={
            field.type === "date" ? undefined : maxLength(field)
          }

          autoComplete={field.autoComplete}
          placeholder={field.placeholder}
        />
      )}
    </div>
  );
}
