// Lista única de tipos: si se añade uno aquí, el tipo TipoAula se actualiza solo.
export const TIPOS = ["aula", "taller", "laboratorio"] as const;

export type TipoAula = (typeof TIPOS)[number];

// Record<TipoAula, string> obliga a tener una entrada por cada tipo (el compilador avisa si falta).
export const ETIQUETAS_TIPO: Record<TipoAula, string> = {
  aula: "Aula",
  taller: "Taller",
  laboratorio: "Laboratorio",
};

export interface Aula {
  id: number;
  nombre: string;
  planta: number;
  capacidad: number;
  tipo: TipoAula;
}

// Guarda de tipos: comprueba en ejecución y, si da true, TS trata el valor como TipoAula.
export function esTipo(valor: unknown): valor is TipoAula {
  return (
    typeof valor === "string" && (TIPOS as readonly string[]).includes(valor)
  );
}
