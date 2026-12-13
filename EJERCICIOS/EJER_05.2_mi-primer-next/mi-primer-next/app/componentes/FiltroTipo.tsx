"use client"; // usa un hook (useRouter) y un manejador de eventos

import type { ChangeEvent } from "react";
import { useRouter } from "next/navigation"; // de next/navigation, no de next/router
import { ETIQUETAS_TIPO, TIPOS, type TipoAula } from "@/lib/tipos";

interface PropsFiltroTipo {
  actual?: TipoAula;
}

export default function FiltroTipo({ actual }: PropsFiltroTipo) {
  const router = useRouter();

  function manejarCambio(e: ChangeEvent<HTMLSelectElement>) {
    const valor = e.target.value;
    // El filtro vive en la URL: se puede compartir, recargar y volver con Atrás
    router.push(valor ? `/aulas?tipo=${valor}` : "/aulas");
  }

  return (
    <div className="mb-6 flex items-center gap-2">
      <label htmlFor="filtro-tipo" className="font-medium">
        Tipo
      </label>
      <select
        id="filtro-tipo"
        value={actual ?? ""}
        onChange={manejarCambio}
        className="rounded border border-zinc-300 bg-white px-2 py-1"
      >
        <option value="">Todos</option>
        {TIPOS.map((tipo) => (
          <option key={tipo} value={tipo}>
            {ETIQUETAS_TIPO[tipo]}
          </option>
        ))}
      </select>
    </div>
  );
}
