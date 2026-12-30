import { getSettings } from "@/lib/settings";
import Icon from "./Icon";

// Les clés correspondent aux réglages du back-office et aux noms des icônes
const networks = [
  { key: "instagram", label: "Instagram" },
  { key: "tiktok", label: "TikTok" },
  { key: "pinterest", label: "Pinterest" },
] as const;

/** Icônes des réseaux sociaux, grisées tant que leur lien est vide. */
export default async function SocialLinks() {
  const links = await getSettings();

  // Style commun à toutes les icônes
  const style =
    `
    flex
    size-11
    items-center
    justify-center
    rounded-full
    border
    border-gold
    text-gold
  `;

  return (
    <ul className="flex flex-wrap gap-3">
      {networks.map(({ key, label }) => (
        <li key={key}>
          {links[key] ? (
            <a
              href={links[key]}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className={`${style} hover:bg-gold/10`}
            >
              <Icon name={key} className="size-5" />
            </a>
          ) : (
            <span
              role="img"
              aria-label={`${label}, bientôt disponible`}
              title={`${label}, bientôt disponible`}
              className={`${style} opacity-60`}
            >
              <Icon name={key} className="size-5" />
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}
