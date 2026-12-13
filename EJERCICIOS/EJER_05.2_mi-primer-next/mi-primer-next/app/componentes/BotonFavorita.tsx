"use client";

import { useState } from "react";

// Componente de cliente: su estado vive en el navegador y se pierde si el componente se desmonta.
export default function BotonFavorita() {
  const [favorita, setFavorita] = useState(false);

  return (
    <button
      type="button"
      aria-pressed={favorita}
      onClick={() => setFavorita(!favorita)}
      className="mt-2 rounded border border-zinc-400 px-3 py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
    >
      {favorita ? "★ Favorita" : "☆ Marcar como favorita"}
    </button>
  );
}
