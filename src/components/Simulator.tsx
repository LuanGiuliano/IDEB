"use client";

import { useState } from "react";
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ReferenceDot,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  Calculator,
  Medal,
  RotateCcw,
  Sigma,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import { useApp } from "@/lib/app-context";
import { HIST, YEARS, getEntity, idebOf, metrics, nota, rankPA } from "@/lib/data";
import { Badge, Card, SectionTitle, chartTooltipStyle, fmt } from "./ui";

function Slider({
  label,
  hint,
  value,
  max,
  step,
  unit,
  onChange,
}: {
  label: string;
  hint: string;
  value: number;
  max: number;
  step: number;
  unit: string;
  onChange: (v: number) => void;
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-xs md:text-sm font-bold text-slate-800">{label}</label>
        <span className="rounded-lg bg-blue-50 border border-blue-200/80 px-2.5 py-0.5 text-xs font-bold text-blue-700 tabular-nums">
          +{fmt(value, step < 1 ? 1 : 0)} {unit}
        </span>
      </div>
      <p className="text-xs text-slate-500 font-medium">{hint}</p>
      <input
        type="range"
        min={0}
        max={max}
        step={step}
        value={value}
        aria-label={label}
        style={{ ["--p" as string]: `${(value / max) * 100}%` }}
        onChange={(e) => onChange(+e.target.value)}
        className="w-full"
      />
      <div className="flex justify-between text-[11px] font-semibold text-slate-400">
        <span>0</span>
        <span>+{max} {unit}</span>
      </div>
    </div>
  );
}

export default function Simulator() {
  const { school } = useApp();
  const e = getEntity(school);
  const base = metrics(school, 2023);
  const [dLP, setLP] = useState(12);
  const [dMT, setMT] = useState(10);
  const [dFlux, setFlux] = useState(2.5);

  const N = nota(base.lp + dLP, base.mt + dMT);
  const P = Math.min(0.995, base.P + dFlux / 100);
  const ideb = idebOf(N, P);
  const baseRank = base.rank;
  const rank = rankPA(ideb);
  const gain = baseRank - rank;
  const delta = ideb - base.ideb;
  const meta25 = HIST[2025].meta;
  const projBase = metrics(school, 2025).ideb;

  const data = YEARS.map((y) => {
    const m = metrics(school, y);
    return {
      ano: String(y),
      historico: y <= 2023 ? +m.ideb.toFixed(2) : undefined,
      tendencia: y >= 2023 ? +(y === 2023 ? m.ideb : projBase).toFixed(2) : undefined,
      simulado: y >= 2023 ? +(y === 2023 ? m.ideb : ideb).toFixed(2) : undefined,
      meta: m.meta,
    };
  });

  const reset = () => {
    setLP(0);
    setMT(0);
    setFlux(0);
  };

  const isMetaAchieved = ideb >= meta25;

  return (
    <div className="space-y-6">
      {/* Banner da Fórmula INEP em Modo Claro */}
      <Card className="p-6 bg-gradient-to-r from-blue-50/80 via-indigo-50/50 to-white border-blue-200/80 shadow-2xs">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="grid size-12 place-items-center rounded-2xl bg-blue-600 text-white shadow-sm shadow-blue-600/20 shrink-0">
              <Sigma size={22} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-blue-700">
                  Modelo Oficial do INEP
                </span>
                <span className="text-slate-300">·</span>
                <span className="text-xs text-slate-500 font-semibold">{e.name}</span>
              </div>
              <p className="font-display text-2xl font-extrabold text-slate-900 tracking-tight mt-0.5">
                IDEB = <span className="text-blue-600">N</span> × <span className="text-teal-600">P</span>
              </p>
              <p className="text-xs text-slate-600 font-normal mt-0.5">
                <b className="text-blue-700">N</b> = Nota padronizada do aprendizado (SAEB 0–10) ·{" "}
                <b className="text-teal-700">P</b> = Indicador de rendimento / taxa média de aprovação (0–1)
              </p>
            </div>
          </div>
          <Badge tone="blue">Simulação em Tempo Real</Badge>
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-[1fr_1.15fr]">
        {/* Painel de Alavancas de Intervenção */}
        <Card className="p-6 space-y-6" delay={50}>
          <SectionTitle
            icon={<Calculator size={19} />}
            title="Alavancas Educacionais"
            sub="Simule o impacto de metas pedagógicas e de fluxo escolar"
            right={
              <button
                onClick={reset}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-800 transition"
              >
                <RotateCcw size={13} /> Restaurar Padrão
              </button>
            }
          />
          <Slider
            label="Meta de Ganho SAEB — Língua Portuguesa"
            hint={`Pontuação atual da unidade: ${fmt(base.lp, 1)} pts`}
            value={dLP}
            max={40}
            step={1}
            unit="pts"
            onChange={setLP}
          />
          <Slider
            label="Meta de Ganho SAEB — Matemática"
            hint={`Pontuação atual da unidade: ${fmt(base.mt, 1)} pts`}
            value={dMT}
            max={40}
            step={1}
            unit="pts"
            onChange={setMT}
          />
          <Slider
            label="Redução de Abandono e Reprovação (Fluxo)"
            hint={`Taxa de aprovação atual: ${fmt(base.P * 100, 1)}%`}
            value={dFlux}
            max={8}
            step={0.5}
            unit="p.p."
            onChange={setFlux}
          />
        </Card>

        {/* Painel de Projeções e Resultados */}
        <div className="space-y-6">
          <Card className="p-6" delay={100}>
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-3.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  N Projetada
                </p>
                <p className="font-display text-2xl md:text-3xl font-extrabold text-slate-900 tabular-nums mt-1">
                  {fmt(N)}
                </p>
                <p className="text-[11px] text-slate-500 font-medium mt-0.5">Base: {fmt(base.N)}</p>
              </div>

              <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-3.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  P Projetada
                </p>
                <p className="font-display text-2xl md:text-3xl font-extrabold text-slate-900 tabular-nums mt-1">
                  {fmt(P, 3)}
                </p>
                <p className="text-[11px] text-slate-500 font-medium mt-0.5">Base: {fmt(base.P, 3)}</p>
              </div>

              <div
                className={`rounded-2xl p-3.5 border transition-all ${
                  isMetaAchieved
                    ? "bg-gradient-to-br from-emerald-500 to-teal-600 text-white border-emerald-400 shadow-sm shadow-emerald-500/20"
                    : "bg-gradient-to-br from-blue-600 to-indigo-700 text-white border-blue-500 shadow-sm shadow-blue-500/20"
                }`}
              >
                <p className="text-[11px] font-bold uppercase tracking-wider text-white/80">
                  IDEB Projetado
                </p>
                <p className="font-display text-3xl md:text-4xl font-black tabular-nums mt-0.5">
                  {fmt(ideb)}
                </p>
                <p className="text-[11px] text-white/90 font-medium mt-0.5">
                  Meta 2025: {fmt(meta25, 1)}
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <div
                className={`flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold border ${
                  delta >= 0
                    ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                    : "bg-rose-50 text-rose-800 border-rose-200"
                }`}
              >
                {delta >= 0 ? <TrendingUp size={16} /> : <TrendingDown size={16} />}{" "}
                {delta >= 0 ? "+" : ""}
                {fmt(delta)} pontos no IDEB
              </div>

              <div
                className={`flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold border ${
                  gain > 0
                    ? "bg-amber-50 text-amber-900 border-amber-200"
                    : "bg-slate-50 text-slate-600 border-slate-200"
                }`}
              >
                <Medal size={16} className={gain > 0 ? "text-amber-600" : ""} />
                {gain > 0
                  ? `Avança ${gain} posições no ranking estadual`
                  : "Sem oscilação no ranking estadual"}
                <span className="text-[11px] font-normal text-slate-500">
                  ({baseRank}º → {rank}º de 144)
                </span>
              </div>
            </div>

            <div
              className={`mt-3.5 p-3 rounded-xl border text-xs font-medium ${
                isMetaAchieved
                  ? "bg-emerald-50/70 border-emerald-200 text-emerald-900"
                  : "bg-amber-50/70 border-amber-200 text-amber-900"
              }`}
            >
              {isMetaAchieved
                ? `✅ O cenário simulado ultrapassa a meta de 2025 em +${fmt(ideb - meta25)} pontos.`
                : `⚠️ O cenário ainda requer +${fmt(meta25 - ideb)} pontos para alcançar a meta de 2025 (${fmt(meta25, 1)}). Intensifique ações de recomposição pedagógica.`}
            </div>
          </Card>

          <Card className="p-6" delay={150}>
            <p className="mb-3 font-display text-sm font-bold text-slate-900">
              Curva Histórica e Comparativo de Projeção
            </p>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="ano" tickLine={false} axisLine={false} fontSize={12} stroke="#64748b" />
                  <YAxis domain={[3, 6]} tickLine={false} axisLine={false} fontSize={12} stroke="#64748b" />
                  <Tooltip contentStyle={chartTooltipStyle} />
                  <Legend wrapperStyle={{ fontSize: 12, paddingTop: 6 }} />
                  <Line
                    type="monotone"
                    dataKey="meta"
                    name="Meta Projetada"
                    stroke="#94a3b8"
                    strokeDasharray="5 5"
                    strokeWidth={1.5}
                    dot={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="historico"
                    name="Histórico Real"
                    stroke="#334155"
                    strokeWidth={2.5}
                    dot={{ r: 4, fill: "#334155" }}
                    connectNulls
                  />
                  <Line
                    type="monotone"
                    dataKey="tendencia"
                    name="Tendência Inercial"
                    stroke="#f59e0b"
                    strokeWidth={2}
                    strokeDasharray="6 4"
                    dot={false}
                    connectNulls
                  />
                  <Line
                    type="monotone"
                    dataKey="simulado"
                    name="Cenário Simulado"
                    stroke="#0d9488"
                    strokeWidth={3}
                    dot={{ r: 5, fill: "#0d9488" }}
                    connectNulls
                    animationDuration={400}
                  />
                  <ReferenceDot
                    x="2025"
                    y={+ideb.toFixed(2)}
                    r={7}
                    fill="#0d9488"
                    stroke="#ffffff"
                    strokeWidth={2.5}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
