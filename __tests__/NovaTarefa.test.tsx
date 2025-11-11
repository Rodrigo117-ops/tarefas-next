import { render, screen, fireEvent } from "@testing-library/react";
import { NovaTarefa } from "@/components/NovaTarefa";

describe("<NovaTarefa />", () => {
  it("renderiza input e botão", () => {
    const mockAdd = jest.fn();
    render(<NovaTarefa onAdicionar={mockAdd} />);

    expect(screen.getByTestId("nova-tarefa-input")).toBeInTheDocument();
    expect(screen.getByTestId("nova-tarefa-botao")).toBeInTheDocument();
  });

  it("mostra mensagem de erro ao tentar enviar vazio", () => {
    const mockAdd = jest.fn();
    render(<NovaTarefa onAdicionar={mockAdd} />);

    const botao = screen.getByTestId("nova-tarefa-botao");
    fireEvent.click(botao);

    expect(
      screen.getByTestId("nova-tarefa-erro")
    ).toHaveTextContent("Digite uma descrição para a tarefa.");
    expect(mockAdd).not.toHaveBeenCalled();
  });

  it("chama onAdicionar com o texto e limpa o input", () => {
    const mockAdd = jest.fn();
    render(<NovaTarefa onAdicionar={mockAdd} />);

    const input = screen.getByTestId("nova-tarefa-input") as HTMLInputElement;
    const botao = screen.getByTestId("nova-tarefa-botao");

    fireEvent.change(input, { target: { value: "Nova tarefa importante" } });
    fireEvent.click(botao);

    expect(mockAdd).toHaveBeenCalledWith("Nova tarefa importante");
    expect(input.value).toBe("");
  });
});
