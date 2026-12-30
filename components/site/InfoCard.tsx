import Photo from "./Photo";

type Props = {
  title: string;
  text: string;
  image: string;
};

/** Petite carte : une photo, un titre et une phrase. */
export default function InfoCard({ title, text, image }: Props) {
  return (
    <li className="flex flex-col bg-cream">
      <Photo
        src={image}
        alt=""
        sizes="20rem"
        className="aspect-3/2"
      />

      <div className="p-4 text-center">
        <h3 className="font-title text-lg text-navy">{title}</h3>

        <p className="mt-1 text-sm leading-relaxed">{text}</p>
      </div>
    </li>
  );
}
