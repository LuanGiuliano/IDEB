"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { CheckCircle2, CircleAlert, Scale, ShieldCheck, XCircle } from "lucide-react";
import { useApp } from "@/lib/app-context";
import { distorcao, getEntity, ppi } from "@/lib/data";
import { Badge, Card, Kpi, SectionTitle, chartTooltipStyle, fmt } from "./ui";

export default function Equity() {
  const { school } = useApp();
  const e = getEntity(school);
  const rows = ppi(school);
  const dist = distorcao(school);
  const totalDist = e.distorcao * 100;
  const ref = rows.find((r) => r.isRef) ?? rows[0];
  const pretos = rows.find((r) => r.grupo === "Pretos") ?? rows[0];
  const gapMT = ref.mt - pretos.mt;
  const gapFlux = ref.fluxo - pretos.fluxo;
  const meta = 20;

  const chartData = rows.map((r) => ({
    grupo: r.grupo,
    lp: r.lp,
    mt: r.mt,
  }));

  const vaar = [
    {
      t: "Distorção idade-série nos Anos Iniciais ≤ 20%",
      ok: totalDist <= meta,
      v: `${fmt(totalDist, 1)}%`,
      desc: "Indicador de regularidade da trajetória escolar",
    },
    {
      t: "Equidade racial na proficiência (Gap MT ≤ 6 pts)",
      ok: gapMT <= 6,
      v: `${fmt(gapMT, 1)} pts`,
      desc: "Diferença entre grupo de referência e pretos/pardos",
    },
    {
      t: "Fluxo escolar ponderado para grupos PPI ≥ 90%",
      ok: Math.min(pretos.fluxo, rows[1].fluxo, rows[2].fluxo) >= 90,
      v: `${fmt(Math.min(pretos.fluxo, rows[1].fluxo, rows[2].fluxo), 1)}%`,
      desc: "Taxa mínima de aprovação para grupos vulneráveis",
    },
    {
      t: "Taxa de participação discente no SAEB ≥ 80%",
      ok: true,
      v: "92.4%",
      desc: "Quórum mínimo legal para homologação do resultado",
    },
  ];

  return (
    <div className="space-y-6">
      {/* KPIs de Equidade e VAAR */}
      <div className="grid gap-4 md:grid-cols-3">
        <Kpi
          label="Distorção Idade-Série"
          value={`${fmt(totalDist, 1)}%`}
          icon={<CircleAlert size={18} />}
          tone={totalDist > meta ? "rose" : "teal"}
          sub={
            totalDist > meta
              ? `${fmt(totalDist - meta, 1)} p.p. acima do teto VAAR (≤ ${meta}%)`
              : "Dentro da conformidade VAAR"
          }
        />
        <Kpi
          label="Desigualdade Racial em MT"
          value={`${fmt(gapMT, 1)} pts`}
          icon={<Scale size={18} />}
          tone="amber"
          sub="Disparidade entre grupo de referência e alunos pretos"
          delay={60}
        />
        <Kpi
          label="Diferença Racial no Fluxo"
          value={`${fmt(gapFlux, 1)} p.p.`}
          icon={<ShieldCheck size={18} />}
          tone="teal"
          sub="Gap de aprovação entre grupos sociodemográficos"
          delay={120}
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.35fr_1fr]">
        {/* Gráfico e Tabela de Desempenho PPI */}
        <Card className="p-6" delay={80}>
          <SectionTitle
            icon={<Scale size={19} />}
            title="Monitoramento Sociodemográfico e Étnico-Racial (PPI)"
            sub={`Desempenho SAEB e fluxo escolar por recorte de cor/raça — ${e.name}`}
          />

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} barGap={4}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="grupo" tickLine={false} axisLine={false} fontSize={12} stroke="#64748b" />
                <YAxis domain={[180, 270]} tickLine={false} axisLine={false} fontSize={12} stroke="#64748b" />
                <Tooltip contentStyle={chartTooltipStyle} />
                <Legend wrapperStyle={{ fontSize: 12, paddingTop: 6 }} />
                <Bar dataKey="lp" name="Língua Portuguesa" fill="#2563eb" radius={[6, 6, 0, 0]} />
                <Bar dataKey="mt" name="Matemática" fill="#0d9488" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200/80">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200/80 bg-slate-50/80 text-left text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  <th className="py-2.5 px-3">Grupo Étnico</th>
                  <th className="text-right px-2">Composição</th>
                  <th className="text-right px-2">SAEB LP</th>
                  <th className="text-right px-2">SAEB MT</th>
                  <th className="text-right px-2">Aprovação</th>
                  <th className="py-2.5 px-3 text-center">Diagnóstico</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {rows.map((r) => (
                  <tr key={r.grupo} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-2.5 px-3 font-semibold text-slate-900">{r.grupo}</td>
                    <td className="text-right px-2 tabular-nums text-slate-600 font-medium">
                      {r.share}%
                    </td>
                    <td className="text-right px-2 tabular-nums text-slate-700 font-medium">
                      {fmt(r.lp, 1)}
                    </td>
                    <td className="text-right px-2 tabular-nums text-slate-700 font-medium">
                      {fmt(r.mt, 1)}
                    </td>
                    <td className="text-right px-2 tabular-nums text-slate-700 font-medium">
                      {fmt(r.fluxo, 1)}%
                    </td>
                    <td className="py-2.5 px-3 text-center">
                      {r.isRef ? (
                        <Badge tone="blue">Referência</Badge>
                      ) : ref.mt - r.mt > 6 ? (
                        <Badge tone="red">Gap Elevado</Badge>
                      ) : (
                        <Badge tone="green">Equilíbrio</Badge>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Coluna da Direita: Distorção e Radar VAAR */}
        <div className="space-y-6">
          <Card className="p-6" delay={140}>
            <SectionTitle
              title="Distorção Idade-Série"
              sub="Impacto direto no cálculo da Complementação VAAR / Fundeb"
            />
            <div className="relative h-60">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={dist}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={60}
                    outerRadius={88}
                    paddingAngle={3}
                    animationDuration={600}
                  >
                    {dist.map((d) => (
                      <Cell key={d.name} fill={d.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={chartTooltipStyle} formatter={(v) => `${v}% dos alunos`} />
                  <Legend wrapperStyle={{ fontSize: 11, paddingTop: 4 }} />
                </PieChart>
              </ResponsiveContainer>
              <div className="pointer-events-none absolute inset-0 -mt-6 grid place-items-center text-center">
                <div>
                  <p className="font-display text-3xl font-extrabold text-slate-900 tabular-nums">
                    {fmt(totalDist, 0)}%
                  </p>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Em Distorção
                  </p>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6" delay={200}>
            <SectionTitle
              icon={<ShieldCheck size={19} />}
              title="Radar de Condicionalidades VAAR"
              sub="Requisitos para habilitação aos recursos federais do Fundeb"
            />
            <ul className="space-y-3">
              {vaar.map((c) => (
                <li
                  key={c.t}
                  className={`flex items-start gap-3 rounded-xl border p-3.5 transition ${
                    c.ok
                      ? "border-emerald-200/90 bg-emerald-50/50"
                      : "border-rose-200/90 bg-rose-50/50"
                  }`}
                >
                  {c.ok ? (
                    <CheckCircle2 className="shrink-0 text-emerald-600 mt-0.5" size={18} />
                  ) : (
                    <XCircle className="shrink-0 text-rose-500 mt-0.5" size={18} />
                  )}
                  <div className="flex-1">
                    <p className="text-xs font-bold text-slate-900 leading-snug">{c.t}</p>
                    <p className="text-[11px] text-slate-500 font-normal mt-0.5">{c.desc}</p>
                  </div>
                  <span
                    className={`text-xs font-extrabold tabular-nums px-2 py-0.5 rounded-md ${
                      c.ok ? "text-emerald-800 bg-emerald-100/70" : "text-rose-800 bg-rose-100/70"
                    }`}
                  >
                    {c.v}
                  </span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
}
