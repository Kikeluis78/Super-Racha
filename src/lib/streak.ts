/** Estado posible de un nodo del caminito */
export type NodeState = "done" | "current" | "locked";

/** Representa un día/nodo en el caminito de la racha */
export interface StreakNode {
  /** Identificador único del nodo */
  id: number;
  /** Número de día visible en la UI */
  day: number;
  /** Estado actual del nodo */
  state: NodeState;
  /** Etiqueta opcional para mostrar (ej: "Día 1", "¡Bonus!") */
  label?: string;
}

/**
 * Array principal de rachas.
 * Para avanzar al siguiente nodo: cambia el nodo actual
 * de "current" → "done" y el siguiente de "locked" → "current".
 *
 * Ejemplo de actualización manual:
 *   Día 1 completado → { id:1, state:"done" }, { id:2, state:"current" }
 */
export const STREAK_NODES: StreakNode[] = [
  { id: 1, day: 1, state: "current", label: "Nivel 1" },
  { id: 2, day: 2, state: "locked",  label: "Nivel 2" },
  { id: 3, day: 3, state: "locked",  label: "Nivel 3" },
  { id: 4, day: 4, state: "locked",  label: "Nivel 4" },
  { id: 5, day: 5, state: "locked",  label: "Nivel 5" },
];
