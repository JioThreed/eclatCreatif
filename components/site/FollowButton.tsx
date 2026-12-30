import type { ActionVariant } from "@/lib/action-style";
import { getSettings } from "@/lib/settings";
import ShopButton from "./ShopButton";

type Props = {
  variant?: ActionVariant;
};

/**
 * Bouton « Suivre Éclat Créatif ».
 * Il ouvre le premier réseau social renseigné dans le back-office.
 */
export default async function FollowButton({ variant }: Props) {
  const { instagram, tiktok, pinterest } = await getSettings();

  return (
    <ShopButton
      href={instagram || tiktok || pinterest}
      variant={variant}
      soon="Bientôt disponible"
    >
      Suivre Éclat Créatif
    </ShopButton>
  );
}
