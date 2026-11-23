"use client";

import type { ReactNode } from "react";

export function Card({
  children,
  className = "",
  hover = false,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  delay?: number;
}) {
  return (
    <div
      className={`card fade-up ${hover ? "card-hover" : ""} ${className}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export function SectionTitle({
  icon,
  title,
  sub,
  right,
}: {
  icon?: ReactNode;
  title: string;
  sub?: string;
  right?: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
      <div className="flex items-center gap-3">
        {icon && (
          <div className="grid place-items-center size-10 rounded-xl bg-blue-50 text-blue-600 border border-blue-100 shadow-2xs">
            {icon}
          </div>
        )}
        <div>
          <h2 className="font-display text-lg md:text-xl font-bold text-slate-900 tracking-tight leading-tight">
            {title}
          </h2>
          {sub && <p className="text-xs md:text-sm text-slate-500 font-normal mt-0.5">{sub}</p>}
        </div>
      </div>
      {right}
    </div>
  );
}

export function Badge({
  children,
  tone = "navy",
}: {
  children: ReactNode;
  tone?: "navy" | "teal" | "red" | "amber" | "green" | "blue" | "purple";
}) {
  const t = {
    navy: "bg-slate-100 text-slate-700 border-slate-200/80",
    teal: "bg-teal-50 text-teal-800 border-teal-200/80",
    green: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
    red: "bg-rose-50 text-rose-700 border-rose-200/80",
    amber: "bg-amber-50 text-amber-800 border-amber-200/80",
    blue: "bg-blue-50 text-blue-700 border-blue-200/80",
    purple: "bg-purple-50 text-purple-700 border-purple-200/80",
  }[tone];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold border ${t}`}
    >
      {children}
    </span>
  );
}

export function Kpi({
  label,
  value,
  sub,
  icon,
  tone = "navy",
  delay = 0,
  children,
}: {
  label: string;
  value: string;
  sub?: ReactNode;
  icon: ReactNode;
  tone?: "navy" | "teal" | "cobalt" | "amber" | "rose";
  delay?: number;
  children?: ReactNode;
}) {
  const iconThemes = {
    navy: "bg-slate-100 text-slate-700 border-slate-200/70",
    teal: "bg-emerald-50 text-emerald-600 border-emerald-200/70",
    cobalt: "bg-blue-50 text-blue-600 border-blue-200/70",
    amber: "bg-amber-50 text-amber-600 border-amber-200/70",
    rose: "bg-rose-50 text-rose-600 border-rose-200/70",
  }[tone];

  return (
    <Card hover delay={delay} className="p-5 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between gap-2">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">{label}</p>
          <div className={`grid place-items-center size-9 rounded-xl border ${iconThemes}`}>
            {icon}
          </div>
        </div>
        <p className="mt-3 font-display text-3xl font-extrabold text-slate-900 tracking-tight tabular-nums">
          {value}
        </p>
        {sub && <div className="mt-1 text-xs text-slate-500 font-medium">{sub}</div>}
      </div>
      {children}
    </Card>
  );
}

export const fmt = (n: number, d = 2) =>
  n.toLocaleString("pt-BR", { minimumFractionDigits: d, maximumFractionDigits: d });

export const chartTooltipStyle = {
  backgroundColor: "#ffffff",
  borderRadius: 14,
  border: "1px solid #e2e8f0",
  boxShadow: "0 10px 25px -4px rgba(15, 23, 42, 0.1), 0 4px 6px -2px rgba(15, 23, 42, 0.05)",
  fontSize: 12,
  color: "#0f172a",
  padding: "10px 14px",
};
