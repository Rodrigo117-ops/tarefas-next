"use client";

import { useState } from "react";
import type { Tarefa } from "@/lib/tarefas";
import { NovaTarefa } from "./NovaTarefa";
import { useContadorDeTarefas } from "@/hooks/useContadorDeTarefas";

type ListaDeTarefasProps = {
  tarefasIniciais: Tarefa[];
};

export function ListaDeTarefas({ tarefasIniciais }: ListaDeTarefasProps) {
  const [tarefas, setTarefas] = useState<Tarefa[]>(tarefasIniciais);
  const total = useContadorDeTarefas(tarefas);

  function handleAdicionar(titulo: string) {
    setTarefas((prev) => [
      ...prev,
      {
        id: prev.length ? Math.max(...prev.map((t) => t.id)) + 1 : 1,
        titulo,
        concluida: false
      }
    ]);
  }

  return (
    <section aria-label="lista-de-tarefas">
      <header className="todo-header">
        <h1 className="todo-title">
          Minhas Tarefas
          <span>Next.js 15 • Testes</span>
        </h1>
        <div className="todo-counter" data-testid="contador-tarefas">
          Total de tarefas: <strong>{total}</strong>
        </div>
      </header>

      <p className="todo-subtitle">
        Exemplo didático usando App Router, Server Components, Client Components, hook personalizado
        e Jest + Testing Library.
      </p>

      <ul className="todo-list">
        {tarefas.map((tarefa) => (
          <li key={tarefa.id} className="todo-item">
            <span className="bullet" aria-hidden="true" />
            <span className="text">{tarefa.titulo}</span>
          </li>
        ))}
      </ul>

      <NovaTarefa onAdicionar={handleAdicionar} />
    </section>
  );
}
