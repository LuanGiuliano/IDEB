import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EduEvidências | Inteligência SAEB & Gestão do IDEB",
  description:
    "SaaS Governamental para Secretarias de Educação: diagnóstico da proficiência SAEB, simulador preditivo de metas do IDEB, intervenções pedagógicas com IA e conformidade VAAR / Fundeb.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900 font-sans">
        {children}
      </body>
    </html>
  );
}
