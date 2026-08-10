"use client";

import { useMemo } from "react";
import { STREAK_NODES, type StreakNode } from "@/lib/streak";

export interface UseStreakReturn {
  /** Lista completa de nodos */
  nodes: StreakNode[];
  /** Nodo actualmente activo (state === "current") */
  currentNode: StreakNode | undefined;
  /** Índice del nodo actual (0-based) */
  currentIndex: number;
  /** Cuántos días completados hay */
  doneCount: number;
  /** Total de nodos */
  total: number;
}

/**
 * Hook que expone el estado del caminito de racha.
 * La fuente de datos es el array STREAK_NODES en src/lib/streak.ts.
 * Para avanzar la racha, edita ese archivo directamente.
 */
export function useStreak(): UseStreakReturn {
  return useMemo(() => {
    const currentIndex = STREAK_NODES.findIndex((n) => n.state === "current");
    const currentNode = currentIndex >= 0 ? STREAK_NODES[currentIndex] : undefined;
    const doneCount = STREAK_NODES.filter((n) => n.state === "done").length;

    return {
      nodes: STREAK_NODES,
      currentNode,
      currentIndex,
      doneCount,
      total: STREAK_NODES.length,
    };
  }, []);
}
