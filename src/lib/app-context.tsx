"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import type { SchoolId, Year } from "./data";

export type Role = "gestor" | "diretor" | "professor";
export type ModuleId = "exec" | "prof" | "sim" | "ia" | "eq";

export const ROLES: Record<Role, { label: string; subtitle: string; modules: ModuleId[]; lockedSchool?: SchoolId }> = {
  gestor: {
    label: "Gestor Municipal",
    subtitle: "Secretário(a) de Educação",
    modules: ["exec", "prof", "sim", "ia", "eq"],
  },
  diretor: {
    label: "Diretor / Coordenador",
    subtitle: "EMEF Raimundo Nonato Pinheiro",
    modules: ["exec", "prof", "ia", "eq"],
    lockedSchool: "s1",
  },
  professor: {
    label: "Professor",
    subtitle: "Turma 5º A · EMEF Raimundo Pinheiro",
    modules: ["prof", "ia"],
    lockedSchool: "s1",
  },
};

interface Ctx {
  role: Role;
  setRole: (r: Role) => void;
  school: SchoolId;
  setSchool: (s: SchoolId) => void;
  year: Year;
  setYear: (y: Year) => void;
  module: ModuleId;
  setModule: (m: ModuleId) => void;
  descriptor: string;
  setDescriptor: (d: string) => void;
  collapsed: boolean;
  setCollapsed: (c: boolean) => void;
}

const AppCtx = createContext<Ctx>(null as unknown as Ctx);
export const useApp = () => useContext(AppCtx);

export function AppProvider({ children }: { children: ReactNode }) {
  const [role, setRoleState] = useState<Role>("gestor");
  const [school, setSchool] = useState<SchoolId>("rede");
  const [year, setYear] = useState<Year>(2023);
  const [module, setModule] = useState<ModuleId>("exec");
  const [descriptor, setDescriptor] = useState("MT-D12");
  const [collapsed, setCollapsed] = useState(false);

  const setRole = (r: Role) => {
    setRoleState(r);
    const cfg = ROLES[r];
    setSchool(cfg.lockedSchool ?? "rede");
    if (!cfg.modules.includes(module)) setModule(cfg.modules[0]);
  };

  return (
    <AppCtx.Provider
      value={{ role, setRole, school, setSchool, year, setYear, module, setModule, descriptor, setDescriptor, collapsed, setCollapsed }}
    >
      {children}
    </AppCtx.Provider>
  );
}
