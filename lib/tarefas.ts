export type Tarefa = {
  id: number;
  titulo: string;
  concluida: boolean;
};

const tarefasMock: Tarefa[] = [
  { id: 1, titulo: "Estudar Next.js 15 e App Router", concluida: false },
  { id: 2, titulo: "Implementar testes unitários com Jest e Testing Library", concluida: false },
  { id: 3, titulo: "Refatorar componentes em Client e Server", concluida: false }
];

export async function getTarefas(): Promise<Tarefa[]> {
  // Simula uma chamada a uma API/BD
  return Promise.resolve(tarefasMock);
}
