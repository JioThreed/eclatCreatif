type Props = {
  children: React.ReactNode;
};

/** Sous-titre de la page « Livraison et retours ». */
export default function InfosSubtitle({ children }: Props) {
  return (
    <h3 className="font-title text-xl text-gold-ink">
      {children}
    </h3>
  );
}
