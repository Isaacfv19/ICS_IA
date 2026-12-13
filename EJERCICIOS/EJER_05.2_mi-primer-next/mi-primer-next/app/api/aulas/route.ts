import { NextResponse } from "next/server";
import { obtenerAulas } from "@/lib/datos";
import { esTipo } from "@/lib/tipos";

// El nombre de la función es el método HTTP
export async function GET(peticion: Request) {
  const { searchParams } = new URL(peticion.url);
  const tipo = searchParams.get("tipo"); // null si no existe el parámetro

  if (tipo !== null && !esTipo(tipo)) {
    return NextResponse.json(
      { error: `Tipo no válido: ${tipo}` },
      { status: 400 },
    );
  }

  return NextResponse.json(obtenerAulas(tipo ?? undefined));
}
