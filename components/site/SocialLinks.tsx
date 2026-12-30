import { getSettings } from "@/lib/settings";
import Icon from "./Icon";

// Les clés correspondent aux réglages du back-office et aux noms des icônes
const networks = [
  { key: "instagram", label: "Instagram" },
  { key: "tiktok", label: "TikTok" },
  { key: "pinterest", label: "Pinterest" },
] as const;

type Props = {
  // true : affiche le nom du réseau à côté de son icône
  names?: boolean;
};

/** Icônes des réseaux sociaux, grisées tant que leur lien est vide. */
export default async function SocialLinks({
  names = false,
}: Props) {
  const links = await getSettings();

  return (
    <ul
      className="
        flex
        flex-wrap
        gap-x-5
        gap-y-3
      "
    >
      {networks.map(({ key, label }) => {
        const content = (
          <>
            <span
              className="
                flex
                size-11
                items-center
                justify-center
                rounded-full
                border
                border-gold
                text-gold
              "
            >
              <Icon name={key} className="size-5" />
            </span>

            {names && (
              <span className="text-sm font-semibold">
                {label}
              </span>
            )}
          </>
        );

        return (
          <li key={key}>
            {links[key] ? (
              <a
                href={links[key]}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="
                  flex
                  items-center
                  gap-2
                  hover:opacity-80
                "
              >
                {content}
              </a>
            ) : (
              <span
                role="img"
                aria-label={`${label}, bientôt disponible`}
                title={`${label}, bientôt disponible`}
                className="
                  flex
                  items-center
                  gap-2
                  opacity-70
                "
              >
                {content}
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
