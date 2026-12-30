type Props = {
  label: string;

  // Petite explication affichée sous le champ
  help?: string;

  required?: boolean;

  // Le champ lui-même : Input, Textarea ou Select
  children: React.ReactNode;
};

/** Habille un champ de formulaire : son nom au-dessus, son aide en dessous. */
export default function AdminField({
  label,
  help,
  required = false,
  children,
}: Props) {
  return (
    <label className="block space-y-2">
      <span className="block text-sm font-medium">
        {label}

        {required && " *"}
      </span>

      {children}

      {help && (
        <span className="block text-sm text-muted-foreground">
          {help}
        </span>
      )}
    </label>
  );
}
