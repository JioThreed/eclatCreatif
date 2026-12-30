import Icon from "./Icon";
import Photo from "./Photo";

type Props = {
  steps: { title: string; text: string; image: string }[];

  // true : affiche 01, 02, 03... devant les titres
  numbered?: boolean;

  className?: string;
};

/** Étapes en photos, reliées par des flèches. */
export default function PhotoSteps({
  steps,
  numbered = false,
  className = "",
}: Props) {
  return (
    <ol
      className={`
        grid
        gap-x-5
        sm:gap-x-8
        gap-y-6
        ${className}
      `}
    >
      {steps.map((step, index) => (
        <li key={step.title}>
          <div className="relative">
            <Photo
              src={step.image}
              alt=""
              sizes="16rem"
              className="aspect-3/2 rounded-md"
            />

            {/* Flèche vers l'étape suivante, dans l'espace entre deux photos */}
            {index < steps.length - 1 && (
              <Icon
                name="arrow"
                className="
                  absolute
                  top-1/2
                  -right-7
                  hidden
                  size-6
                  -translate-y-1/2
                  text-gold
                  lg:block
                "
              />
            )}
          </div>

          <h3
            className="
              mt-3
              font-title
              text-lg
              text-navy
            "
          >
            {numbered && (
              <span className="text-gold-ink">
                {String(index + 1).padStart(2, "0")} —{" "}
              </span>
            )}

            {step.title}
          </h3>

          <p className="mt-1 text-sm leading-relaxed">
            {step.text}
          </p>
        </li>
      ))}
    </ol>
  );
}
