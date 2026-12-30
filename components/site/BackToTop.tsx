"use client";

import { useEffect, useState } from "react";

import Icon from "./Icon";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => setVisible(window.scrollY > 600);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      aria-label="Revenir en haut de la page"
      onClick={() => window.scrollTo({ top: 0 })}
      className="fixed bottom-5 right-5 z-30 flex size-12 items-center justify-center rounded-full border border-gold bg-navy text-gold shadow-lg"
    >
      <Icon name="up" className="size-5" />
    </button>
  );
}
