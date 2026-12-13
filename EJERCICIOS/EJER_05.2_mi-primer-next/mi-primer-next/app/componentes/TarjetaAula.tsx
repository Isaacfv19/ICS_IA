import Link from "next/link";
import BotonFavorita from "@/app/componentes/BotonFavorita";
import EtiquetaTipo from "@/app/componentes/EtiquetaTipo";
import type { Aula } from "@/lib/tipos";

interface PropsTarjetaAula {
  aula: Aula;
}

export default function TarjetaAula({ aula }: PropsTarjetaAula) {
  return (
    <article className="rounded-lg border border-zinc-300 bg-white p-4">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-xl font-semibold">
          {/* Link navega en el cliente sin recargar el documento */}
          <Link
            href={`/aulas/${aula.id}`}
            className="underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
          >
            {aula.nombre}
          </Link>
        </h2>
        <EtiquetaTipo tipo={aula.tipo} />
      </div>
      <p>
        Planta {aula.planta} · Capacidad: {aula.capacidad} personas
      </p>
      <BotonFavorita />
    </article>
  );
}
