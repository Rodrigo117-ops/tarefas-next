"use client";

import { FormEvent, useState } from "react";

type NovaTarefaProps = {
  onAdicionar: (titulo: string) => void;
};

export function NovaTarefa({ onAdicionar }: NovaTarefaProps) {
  const [titulo, setTitulo] = useState("");
  const [erro, setErro] = useState("");

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const valor = titulo.trim();

    if (!valor) {
      setErro("Digite uma descrição para a tarefa.");
      return;
    }

    onAdicionar(valor);
    setTitulo("");
    setErro("");
  }

  return (
    <form onSubmit={handleSubmit} className="nova-tarefa-form" aria-label="form-nova-tarefa">
      <div className="nova-tarefa-input-wrapper">
        <label htmlFor="nova-tarefa-input">Nova tarefa</label>
        <input
          id="nova-tarefa-input"
          data-testid="nova-tarefa-input"
          className="nova-tarefa-input"
          placeholder="Descreva sua próxima tarefa..."
          value={titulo}
          onChange={(e) => {
            setTitulo(e.target.value);
            if (erro) setErro("");
          }}
        />
        {erro && (
          <span data-testid="nova-tarefa-erro" className="nova-tarefa-erro">
            {erro}
          </span>
        )}
      </div>
      <button
        type="submit"
        data-testid="nova-tarefa-botao"
        className="nova-tarefa-button"
      >
        <span className="icon">＋</span>
        Adicionar
      </button>
    </form>
  );
}
