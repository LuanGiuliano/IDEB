"use client";

import {
  BarChart3,
  Building2,
  CalendarDays,
  Calculator,
  GraduationCap,
  LayoutDashboard,
  Layers,
  MapPin,
  Scale,
  Sparkles,
  UserCircle2,
} from "lucide-react";
import { AppProvider, ROLES, useApp, type ModuleId, type Role } from "@/lib/app-context";
import { MUNICIPIO, SCHOOLS, YEARS, type SchoolId, type Year } from "@/lib/data";
import Executive from "@/components/Executive";
import Proficiency from "@/components/Proficiency";
import Simulator from "@/components/Simulator";
import IAHub from "@/components/IAHub";
import Equity from "@/components/Equity";

const NAV: Record<
  ModuleId,
  { label: string; short: string; icon: typeof BarChart3; description: string }
> = {
  exec: {
    label: "Visão Executiva",
    short: "Executiva",
    icon: LayoutDashboard,
    description: "Diagnóstico geral e metas",
  },
  prof: {
    label: "Proficiência SAEB",
    short: "Proficiência",
    icon: Layers,
    description: "Matriz e descritores",
  },
  sim: {
    label: "Simulador IDEB",
    short: "Simulador",
    icon: Calculator,
    description: "Projeções e cenários",
  },
  ia: {
    label: "Central IA",
    short: "IA",
    icon: Sparkles,
    description: "Intervenções pedagógicas",
  },
  eq: {
    label: "Equidade & VAAR",
    short: "Equidade",
    icon: Scale,
    description: "Fundeb e distorção",
  },
};

function Shell() {
  const { role, setRole, school, setSchool, year, setYear, module, setModule } = useApp();
  const cfg = ROLES[role];

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      {/* Header Superior - Modo Claro Moderno */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-2xs">
        {/* Barra Principal: Marca, Contexto e Filtros Rápidos */}
        <div className="mx-auto flex max-w-[1540px] flex-wrap items-center justify-between gap-x-4 gap-y-3 px-4 py-3 md:px-8">
          {/* Logo e Nome do Município */}
          <div className="flex items-center gap-3.5">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-cyan-500 text-white shadow-md shadow-blue-500/20">
              <GraduationCap size={24} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display text-xl font-extrabold tracking-tight text-slate-900">
                  EduEvidências
                </span>
                <span className="hidden sm:inline-flex items-center rounded-md bg-blue-50 px-2 py-0.5 text-[11px] font-bold text-blue-700 border border-blue-200/60">
                  IDEB 360°
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                <MapPin size={13} className="text-blue-600 shrink-0" />
                <span className="truncate max-w-[240px]">{MUNICIPIO}</span>
                <span className="inline-block size-1.5 rounded-full bg-emerald-500" title="Sistema online" />
              </div>
            </div>
          </div>

          {/* Filtros Executivos */}
          <div className="flex flex-wrap items-center gap-2.5">
            {/* Seletor de Município / Rede */}
            <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50/80 px-2.5 py-1.5 shadow-2xs transition hover:bg-slate-100/80 focus-within:ring-2 focus-within:ring-blue-500/30 focus-within:border-blue-500">
              <Building2 size={16} className="text-slate-400 mr-2 shrink-0" />
              <select
                id="sel-escola"
                aria-label="Município ou Rede"
                className="bg-transparent text-sm font-semibold text-slate-800 outline-none cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed pr-2 max-w-[230px]"
                value={school}
                disabled={!!cfg.lockedSchool}
                onChange={(e) => setSchool(e.target.value as SchoolId)}
              >
                <option value="rede">Todo o Pará (144 municípios)</option>
                {SCHOOLS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Seletor de Ano */}
            <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50/80 px-2.5 py-1.5 shadow-2xs transition hover:bg-slate-100/80 focus-within:ring-2 focus-within:ring-blue-500/30 focus-within:border-blue-500">
              <CalendarDays size={16} className="text-slate-400 mr-2 shrink-0" />
              <select
                id="sel-ano"
                aria-label="Ano letivo"
                className="bg-transparent text-sm font-semibold text-slate-800 outline-none cursor-pointer pr-1"
                value={year}
                onChange={(e) => setYear(+e.target.value as Year)}
              >
                {YEARS.map((y) => (
                  <option key={y} value={y}>
                    {y === 2025 ? "2025 (Projeção)" : `Ano ${y}`}
                  </option>
                ))}
              </select>
            </div>

            {/* Seletor de Perfil do Usuário */}
            <div className="flex items-center rounded-xl border border-indigo-200 bg-indigo-50/70 px-2.5 py-1.5 shadow-2xs transition hover:bg-indigo-50 focus-within:ring-2 focus-within:ring-indigo-500/30">
              <UserCircle2 size={18} className="text-indigo-600 mr-1.5 shrink-0" />
              <select
                id="sel-perfil"
                aria-label="Perfil de acesso"
                className="bg-transparent text-xs font-bold text-indigo-900 outline-none cursor-pointer pr-1"
                value={role}
                onChange={(e) => setRole(e.target.value as Role)}
              >
                {(Object.keys(ROLES) as Role[]).map((r) => (
                  <option key={r} value={r}>
                    {ROLES[r].label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Barra de Módulos (Navegação) */}
        <nav
          className="border-t border-slate-200/70 bg-slate-50/60"
          aria-label="Módulos do sistema"
        >
          <div className="mx-auto flex max-w-[1540px] items-center justify-between gap-1 overflow-x-auto px-4 py-1.5 md:px-8">
            <div className="flex items-center gap-1.5">
              {cfg.modules.map((id) => {
                const item = NAV[id];
                const Icon = item.icon;
                const active = module === id;
                return (
                  <button
                    key={id}
                    id={`nav-${id}`}
                    onClick={() => setModule(id)}
                    title={`${item.label} — ${item.description}`}
                    className={`relative flex shrink-0 items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-semibold transition-all duration-150 ${
                      active
                        ? "bg-blue-600 text-white shadow-sm shadow-blue-600/25"
                        : "text-slate-600 hover:bg-white hover:text-slate-900 hover:shadow-2xs"
                    }`}
                  >
                    <Icon size={17} className={active ? "text-white" : "text-slate-500"} />
                    <span className="hidden sm:inline">{item.label}</span>
                    <span className="sm:hidden">{item.short}</span>
                  </button>
                );
              })}
            </div>

            {/* Informações de Perfil e Contexto à direita */}
            <div className="hidden lg:flex shrink-0 items-center gap-2 pl-4 text-xs text-slate-500 font-medium">
              <span className="rounded-full bg-slate-200/80 px-2.5 py-0.5 font-semibold text-slate-700">
                {cfg.label}
              </span>
              <span className="text-slate-400">·</span>
              <span className="max-w-[200px] truncate text-slate-600 font-normal">
                {cfg.subtitle}
              </span>
              <span className="rounded-full bg-amber-50 px-2.5 py-0.5 font-semibold text-amber-700 border border-amber-200/70">
                Dados de Demonstração
              </span>
            </div>
          </div>
        </nav>
      </header>

      {/* Conteúdo Principal */}
      <main className="mx-auto w-full max-w-[1540px] flex-1 p-4 md:p-8 space-y-6">
        {module === "exec" && <Executive />}
        {module === "prof" && <Proficiency />}
        {module === "sim" && <Simulator />}
        {module === "ia" && <IAHub />}
        {module === "eq" && <Equity />}
      </main>

      {/* Rodapé Executivo */}
      <footer className="border-t border-slate-200/80 bg-white py-6 text-center text-xs text-slate-500">
        <div className="mx-auto max-w-[1540px] px-4 md:px-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-display font-bold text-slate-800">EduEvidências</span>
            <span>· Sistema Integrado de Evidências Educacionais do Município</span>
          </div>
          <div className="flex items-center gap-4 text-slate-400">
            <span>Metodologia SAEB / INEP</span>
            <span>·</span>
            <span>Cálculo VAAR / Fundeb</span>
            <span>·</span>
            <span className="text-emerald-600 font-medium">● Servidor Operacional</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function Page() {
  return (
    <AppProvider>
      <Shell />
    </AppProvider>
  );
}
