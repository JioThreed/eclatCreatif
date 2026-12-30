import AdminCheckbox from "./AdminCheckbox";

type Props = {
  label: string;

  // Tous les choix possibles
  options: { id: string; title: string }[];

  // Identifiants des choix cochés
  selected: string[];

  onChange: (selected: string[]) => void;
};

/** Liste de cases à cocher, pour relier un contenu à plusieurs autres. */
export default function AdminRelations({
  label,
  options,
  selected,
  onChange,
}: Props) {
  // Ajoute ou retire un choix de la liste
  function toggle(id: string, checked: boolean) {
    if (checked) {
      onChange([...selected, id]);
    } else {
      onChange(selected.filter((item) => item !== id));
    }
  }

  return (
    <fieldset>
      <legend className="text-sm font-medium">{label}</legend>

      <div className="flex flex-wrap gap-x-6">
        {options.map((option) => (
          <AdminCheckbox
            key={option.id}
            label={option.title}
            checked={selected.includes(option.id)}
            onChange={(checked) => toggle(option.id, checked)}
          />
        ))}
      </div>

      {options.length === 0 && (
        <p className="text-sm text-muted-foreground">
          Rien à choisir pour l&apos;instant.
        </p>
      )}
    </fieldset>
  );
}
