import type { ReactNode } from "react";
import "./globals.css";

export const metadata = {
  title: "Lista de Tarefas - Next.js 15 + Testes",
  description: "Exemplo de aplicação simples com App Router, componentes e testes unitários."
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <div className="app-root">{children}</div>
      </body>
    </html>
  );
}
