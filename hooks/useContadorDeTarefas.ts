"use client";

import { useMemo } from "react";
import type { Tarefa } from "@/lib/tarefas";

/**
 * Hook personalizado para contar tarefas atuais.
 * Permite fácil teste isolado com renderHook.
 */
export function useContadorDeTarefas(tarefas: Tarefa[]): number {
  return useMemo(() => tarefas.length, [tarefas]);
}
