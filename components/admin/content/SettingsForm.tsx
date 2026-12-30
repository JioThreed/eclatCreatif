"use client";

import { startTransition, useActionState, useState } from "react";

import { saveSettings } from "@/app/(app)/admin/contenu/actions";
import Alert from "@/components/ui/Alert";
import Button from "@/components/ui/Button";
import { settingGroups } from "@/lib/settings-definition";
import ImageField from "./ImageField";

export default function SettingsForm({
  values,
}: {
  values: Record<string, string>;
}) {
  const [state, action, pending] = useActionState(saveSettings, {});
  const [uploads, setUploads] = useState(0);

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        startTransition(() => action(data));
      }}
      className="space-y-10"
    >
      {settingGroups.map((group) => (
        <section
          key={group.title}
          className="rounded-3xl border border-border p-6"
        >
          <h2 className="text-xl font-semibold">{group.title}</h2>
          {group.help && (
            <p className="mt-1 text-sm text-muted-foreground">{group.help}</p>
          )}
          <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {group.fields.map((field) =>
              field.type === "image" ? (
                <ImageField
                  key={field.key}
                  name={field.key}
                  label={field.label}
                  initial={[values[field.key]]}
                  fallback={field.fallback}
                  onBusy={(change) => setUploads((count) => count + change)}
                />
              ) : (
                <label key={field.key} className="block text-sm font-medium">
                  {field.label}
                  <input
                    name={field.key}
                    defaultValue={values[field.key]}
                    placeholder={field.type === "url" ? "https://" : undefined}
                    inputMode={field.type === "url" ? "url" : undefined}
                    className="mt-1 block min-h-11 w-full rounded-xl border border-border bg-card px-3 py-2"
                  />
                </label>
              )
            )}
          </div>
        </section>
      ))}

      <div className="sticky bottom-0 flex flex-wrap items-center gap-4 border-t border-border bg-background py-4">
        <Button type="submit" disabled={pending || uploads > 0}>
          {pending ? "Enregistrement…" : "Enregistrer"}
        </Button>
        <div role="status">
          {state.error && <Alert type="error">{state.error}</Alert>}
          {state.success && !pending && (
            <Alert type="success">{state.success}</Alert>
          )}
        </div>
      </div>
    </form>
  );
}
