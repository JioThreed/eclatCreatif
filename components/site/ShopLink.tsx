import { getSettings } from "@/lib/settings";
import { ShopButton, type ActionProps } from "./Action";

/** Lien vers la boutique (Etsy dans un premier temps), réglé en back-office. */
export default async function ShopLink(props: ActionProps) {
  const { shop } = await getSettings();
  return <ShopButton href={shop} {...props} />;
}
