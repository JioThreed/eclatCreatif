import Link from "next/link";

import Alert from "@/components/ui/Alert";
import Button from "@/components/ui/Button";
import Loader from "@/components/ui/Loader";

type Props = {
  // Message d'erreur, vide si tout va bien
  error: string;

  // Enregistrement en cours
  loading: boolean;

  // Envoi de photos en cours : on attend la fin avant d'enregistrer
  uploading: boolean;

  // Page à rouvrir avec « Annuler »
  cancelUrl: string;
};

/** Bas des formulaires de contenu : erreur éventuelle et boutons. */
export default function AdminFormFooter({
  error,
  loading,
  uploading,
  cancelUrl,
}: Props) {
  return (
    <div className="space-y-4">
      {error && (
        <div role="alert">
          <Alert type="error">{error}</Alert>
        </div>
      )}

      <div className="flex items-center gap-3">
        <Button type="submit" disabled={loading || uploading}>
          {loading ? (
            <div className="flex items-center gap-2">
              <Loader size="sm" />
              Enregistrement...
            </div>
          ) : (
            "Enregistrer"
          )}
        </Button>

        <Link
          href={cancelUrl}
          className="px-4 py-2 hover:underline"
        >
          Annuler
        </Link>
      </div>
    </div>
  );
}
