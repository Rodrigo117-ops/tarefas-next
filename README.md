# 📋 Next.js 15 - Lista de Tarefas com Testes Unitários

Projeto de exemplo para praticar:

- Next.js 15 com App Router
- Server Components + Client Components
- Hook personalizado
- Testes unitários com Jest + Testing Library

> **Obs.:** Este projeto é didático, focado na estrutura pedida no desafio.

---

## 🔧 Tecnologias

- Next.js 15 (App Router)
- React 18
- TypeScript
- Jest
- @testing-library/react
- @testing-library/jest-dom

---

## 🏗 Estrutura Principal

- `app/page.tsx`  
  Server Component que busca as tarefas simuladas via `getTarefas()` e renderiza o layout principal.

- `components/ListaDeTarefas.tsx`  
  Client Component responsável pelo estado da lista, exibição das tarefas e uso do hook personalizado.

- `components/NovaTarefa.tsx`  
  Client Component com formulário controlado para adicionar uma nova tarefa.

- `hooks/useContadorDeTarefas.ts`  
  Hook personalizado que recebe a lista de tarefas e retorna o total, usado na UI e testado isoladamente.

- `lib/tarefas.ts`  
  "Mock" de API: exporta `getTarefas()` com `Promise.resolve()`.

- `__tests__/*.test.tsx`  
  Testes unitários dos componentes, hook e página.

---

## ▶️ Como rodar o projeto

```bash
# Instalar dependências
npm install

# Rodar em desenvolvimento
npm run dev
```

A aplicação ficará disponível (por padrão) em `http://localhost:3000`.

---

## 🧪 Como rodar os testes

```bash
npm test
```

Os testes cobrem:

- Renderização e comportamento do `<NovaTarefa />`
- Hook `useContadorDeTarefas` com `renderHook`
- Renderização da `app/page.tsx` com as tarefas simuladas (sem mock de API externa)

---


