import { getSettings } from "@/lib/settings";
import type { ActionVariant } from "@/lib/action-style";
import ShopButton from "./ShopButton";

type Props = {
  children: React.ReactNode;
  variant?: ActionVariant;
  className?: string;
};

/**
 * Bouton vers la boutique (Etsy dans un premier temps).
 * Il va chercher lui-même le lien réglé dans le back-office.
 */
export default async function ShopLink(props: Props) {
  const { shop } = await getSettings();
  return <ShopButton href={shop} {...props} />;
}
