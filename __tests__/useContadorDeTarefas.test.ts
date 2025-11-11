import { renderHook } from "@testing-library/react";
import { useContadorDeTarefas } from "@/hooks/useContadorDeTarefas";
import type { Tarefa } from "@/lib/tarefas";

describe("useContadorDeTarefas", () => {
  it("retorna a quantidade correta de tarefas", () => {
    const tarefasIniciais: Tarefa[] = [
      { id: 1, titulo: "A", concluida: false },
      { id: 2, titulo: "B", concluida: true }
    ];

    const { result, rerender } = renderHook(
      ({ tarefas }) => useContadorDeTarefas(tarefas),
      {
        initialProps: { tarefas: tarefasIniciais }
      }
    );

    expect(result.current).toBe(2);

    const novasTarefas: Tarefa[] = [
      ...tarefasIniciais,
      { id: 3, titulo: "C", concluida: false }
    ];

    rerender({ tarefas: novasTarefas });
    expect(result.current).toBe(3);
  });
});
