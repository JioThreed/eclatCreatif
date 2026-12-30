"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

type Props = {
  // Adresse de la liste, par exemple /admin/creations
  path: string;

  search: string;

  placeholder: string;
};

/** Champ de recherche des listes de contenu. */
export default function AdminContentFilters({
  path,
  search,
  placeholder,
}: Props) {
  const router = useRouter();

  const [value, setValue] = useState(search);

  // Recharge la liste avec la recherche dans l'adresse
  function submit(e: React.FormEvent) {
    e.preventDefault();

    const params = new URLSearchParams();

    if (value) {
      params.set("search", value);
    }

    router.push(`${path}?${params}`);
  }

  return (
    <form onSubmit={submit} className="mb-8 flex gap-4">
      <Input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
      />

      <Button type="submit">Filtrer</Button>
    </form>
  );
}
