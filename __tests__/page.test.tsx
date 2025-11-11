import { render, screen } from "@testing-library/react";

describe("Página inicial (Server Component)", () => {
  it("renderiza a lista de tarefas com dados simulados", async () => {
    const { default: Page } = await import("../app/page");
    const ui = await Page();

    render(ui);

    expect(
      screen.getByRole("heading", { name: /Minhas Tarefas/i })
    ).toBeInTheDocument();

    expect(
      screen.getByText(/Estudar Next.js 15 e App Router/i)
    ).toBeInTheDocument();

    expect(
      screen.getByText(/Implementar testes unitários com Jest e Testing Library/i)
    ).toBeInTheDocument();
  });
});
