import Link from "next/link";
import { notFound } from "next/navigation";
import EtiquetaTipo from "@/app/componentes/EtiquetaTipo";
import { obtenerAula } from "@/lib/datos";

interface PropsPaginaDetalleAula {
  params: Promise<{ id: string }>; // en Next 16 params es una promesa
}

export default async function PaginaDetalleAula({
  params,
}: PropsPaginaDetalleAula) {
  const { id } = await params;
  const aula = obtenerAula(Number(id)); // "abc" -> NaN -> no hay aula

  if (!aula) {
    notFound(); // corta la función: responde 404 real
  }

  return (
    <>
      <h1 className="mb-2 text-3xl font-bold">{aula.nombre}</h1>
      <p className="mb-4">
        <EtiquetaTipo tipo={aula.tipo} />
      </p>
      <dl className="mb-6 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
        <dt className="font-medium">Planta</dt>
        <dd>{aula.planta}</dd>
        <dt className="font-medium">Capacidad</dt>
        <dd>{aula.capacidad} personas</dd>
      </dl>
      <Link
        href="/aulas"
        className="underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
      >
        Volver a las aulas
      </Link>
    </>
  );
}
