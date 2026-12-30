type Props = {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
};

/** Case à cocher suivie de son texte. */
export default function AdminCheckbox({
  label,
  checked,
  onChange,
}: Props) {
  return (
    <label
      className="
        flex
        min-h-11
        items-center
        gap-3
        text-sm
        font-medium
      "
    >
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="size-5"
      />

      {label}
    </label>
  );
}
