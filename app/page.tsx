import { getTarefas } from "@/lib/tarefas";
import { ListaDeTarefas } from "@/components/ListaDeTarefas";

/**
 * Server Component principal.
 * Carrega tarefas simuladas e delega a interação para o Client Component.
 */
export default async function Page() {
  const tarefas = await getTarefas();

  return (
    <main>
      <div className="todo-container">
        <ListaDeTarefas tarefasIniciais={tarefas} />
      </div>
    </main>
  );
}
