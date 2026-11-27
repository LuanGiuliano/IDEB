"use client";

import { useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  CheckCircle2,
  Flame,
  Layers,
  Route,
  Search,
  Sparkles,
} from "lucide-react";
import { useApp } from "@/lib/app-context";
import {
  ADEQUADO,
  CRITICAL,
  DESCRIPTORS,
  GRADE_LABEL,
  errorRate,
  getEntity,
  isCritical,
  levelDist,
  recommend,
  type Comp,
  type Grade,
} from "@/lib/data";
import { Badge, Card, SectionTitle, chartTooltipStyle, fmt } from "./ui";

const heatClass = (v: number) => {
  if (v >= 65) return "bg-rose-500 text-white font-bold shadow-2xs";
  if (v >= 55) return "bg-rose-100 text-rose-800 font-bold border border-rose-200/80";
  if (v >= 45) return "bg-amber-100 text-amber-900 font-semibold border border-amber-200/80";
  if (v >= 35) return "bg-amber-50 text-amber-800 font-medium border border-amber-200/50";
  return "bg-emerald-50 text-emerald-700 font-medium border border-emerald-200/60";
};

export default function Proficiency() {
  const { school, setModule, setDescriptor } = useApp();
  const [grade, setGrade] = useState<Grade>(5);
  const [comp, setComp] = useState<Comp>("MT");
  const [hComp, setHComp] = useState<Comp>("MT");
  const [onlyCritical, setOnlyCritical] = useState(false);
  const [searchDesc, setSearchDesc] = useState("");
  const e = getEntity(school);

  const dist = levelDist(school, grade, comp);
  const reco = recommend(dist, comp, grade);
  const data = dist.map((v, i) => ({
    nivel: i === 9 ? "9+" : String(i),
    pct: +v.toFixed(1),
    fill: i <= 2 ? "#e11d48" : i < ADEQUADO[grade] ? "#f59e0b" : "#0d9488",
    modal: i === reco.modal,
  }));

  const rows = DESCRIPTORS.filter(
    (d) =>
      d.comp === hComp &&
      (!onlyCritical || isCritical(d)) &&
      (searchDesc === "" ||
        `D${d.n}`.toLowerCase().includes(searchDesc.toLowerCase()) ||
        d.name.toLowerCase().includes(searchDesc.toLowerCase()) ||
        d.theme.toLowerCase().includes(searchDesc.toLowerCase()))
  );
  const POLO_IDS = ["1500800", "1501402", "1506807", "1504208", "1505536", "1502400", "1507904"];
  const featured = POLO_IDS.map((id) => getEntity(id)).filter((x) => x.id !== "rede");
  const extra = school !== "rede" && !POLO_IDS.includes(school) ? [getEntity(school)] : [];
  const cols = [getEntity("rede"), ...extra, ...featured];

  return (
    <div className="space-y-6">
      {/* Matriz Geral de Distribuição */}
      <Card className="p-6">
        <SectionTitle
          icon={<Layers size={19} />}
          title="Matriz de Proficiência SAEB"
          sub={`Distribuição de estudantes por Nível de Aprendizado (0 a 9+) — ${e.name}`}
          right={
            <div className="flex flex-wrap items-center gap-2">
              {/* Segmented Grade Filter */}
              <div className="flex gap-1 rounded-xl bg-slate-100 p-1 border border-slate-200/60">
                {([2, 5, 9] as Grade[]).map((g) => (
                  <button
                    key={g}
                    onClick={() => setGrade(g)}
                    className={`rounded-lg px-3 py-1 text-xs font-bold transition ${
                      grade === g
                        ? "bg-white text-blue-700 shadow-2xs border border-slate-200/80"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {GRADE_LABEL[g]}
                  </button>
                ))}
              </div>

              {/* Segmented Discipline Filter */}
              <div className="flex gap-1 rounded-xl bg-slate-100 p-1 border border-slate-200/60">
                <button
                  onClick={() => setComp("LP")}
                  className={`rounded-lg px-3 py-1 text-xs font-bold transition ${
                    comp === "LP"
                      ? "bg-white text-blue-700 shadow-2xs border border-slate-200/80"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Português
                </button>
                <button
                  onClick={() => setComp("MT")}
                  className={`rounded-lg px-3 py-1 text-xs font-bold transition ${
                    comp === "MT"
                      ? "bg-white text-blue-700 shadow-2xs border border-slate-200/80"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Matemática
                </button>
              </div>
            </div>
          }
        />

        <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr]">
          <div>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data} barSize={34}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis
                    dataKey="nivel"
                    tickLine={false}
                    axisLine={false}
                    fontSize={12}
                    stroke="#64748b"
                    label={{
                      value: "Níveis de Escala SAEB",
                      position: "insideBottom",
                      offset: -2,
                      fontSize: 11,
                      fill: "#94a3b8",
                    }}
                  />
                  <YAxis tickLine={false} axisLine={false} unit="%" fontSize={12} stroke="#64748b" />
                  <Tooltip
                    contentStyle={chartTooltipStyle}
                    formatter={(v) => [`${v}% dos estudantes`, "Participação"]}
                    labelFormatter={(l) => `Nível ${l}`}
                  />
                  <Bar dataKey="pct" radius={[6, 6, 0, 0]} animationDuration={600}>
                    {data.map((d) => (
                      <Cell
                        key={d.nivel}
                        fill={d.fill}
                        stroke={d.modal ? "#0f172a" : "none"}
                        strokeWidth={d.modal ? 2.5 : 0}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Legenda de Proficiência */}
            <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-slate-600 font-medium">
              <span className="flex items-center gap-1.5">
                <span className="size-2.5 rounded-full bg-rose-600" /> Insuficiente (Nível 0 a 2)
              </span>
              <span className="flex items-center gap-1.5">
                <span className="size-2.5 rounded-full bg-amber-500" /> Em Desenvolvimento
              </span>
              <span className="flex items-center gap-1.5">
                <span className="size-2.5 rounded-full bg-teal-600" /> Adequado (≥ Nível {ADEQUADO[grade]})
              </span>
              <span className="flex items-center gap-1.5">
                <span className="size-2.5 rounded-full border-2 border-slate-900 bg-white" /> Nível Modal
              </span>
            </div>
          </div>

          {/* Plano de Ação Realista (Modo Claro Refinado) */}
          <div className="rounded-2xl border border-blue-200/90 bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/25 p-5 shadow-2xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-blue-700">
                  <Route size={18} />
                  <span className="text-[11px] font-bold uppercase tracking-wider">
                    Plano Pedagógico Escalonado
                  </span>
                </div>
                <Badge tone="blue">Meta Realista</Badge>
              </div>

              <h3 className="mt-2.5 font-display text-base font-bold text-slate-900 leading-snug">
                {reco.title}
              </h3>

              <div className="mt-3.5 flex items-center gap-2 text-xs font-bold">
                <span className="rounded-lg bg-slate-100 border border-slate-200 px-2.5 py-1 text-slate-800">
                  Nível {reco.consolidate} (Atual)
                </span>
                <span className="text-blue-600">→</span>
                <span className="rounded-lg bg-blue-600 px-2.5 py-1 text-white shadow-2xs">
                  Nível {reco.target} (Objetivo Imediato)
                </span>
              </div>

              <ul className="mt-4 space-y-2.5 text-xs text-slate-700">
                {reco.steps.map((s, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2
                      size={15}
                      className={`shrink-0 mt-0.5 ${i === 2 ? "text-rose-500" : "text-blue-600"}`}
                    />
                    <span className="leading-relaxed">{s}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 pt-4 border-t border-blue-100">
              <button
                onClick={() => setModule("ia")}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white shadow-sm shadow-blue-600/20 hover:bg-blue-700 transition"
              >
                <Sparkles size={14} /> Gerar Material de Apoio na Central IA
              </button>
            </div>
          </div>
        </div>
      </Card>

      {/* Mapa de Calor por Descritores */}
      <Card className="p-6" delay={100}>
        <SectionTitle
          icon={<Flame size={19} />}
          title="Mapa de Calor de Descritores SAEB"
          sub="Percentual de Erro (%) por habilidade avaliada nas unidades escolares"
          right={
            <div className="flex flex-wrap items-center gap-2.5">
              {/* Pesquisa */}
              <div className="relative">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Filtrar descritor..."
                  value={searchDesc}
                  onChange={(e) => setSearchDesc(e.target.value)}
                  className="rounded-xl border border-slate-200 bg-slate-50 pl-8 pr-3 py-1.5 text-xs font-medium text-slate-800 placeholder-slate-400 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                />
              </div>

              {/* Segmented Discipline Filter */}
              <div className="flex gap-1 rounded-xl bg-slate-100 p-1 border border-slate-200/60">
                <button
                  onClick={() => setHComp("LP")}
                  className={`rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                    hComp === "LP"
                      ? "bg-white text-blue-700 shadow-2xs border border-slate-200/80"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Português
                </button>
                <button
                  onClick={() => setHComp("MT")}
                  className={`rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                    hComp === "MT"
                      ? "bg-white text-blue-700 shadow-2xs border border-slate-200/80"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Matemática
                </button>
              </div>

              {/* Checkbox Críticos */}
              <label className="flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-slate-700 bg-slate-100 px-2.5 py-1.5 rounded-xl border border-slate-200/60">
                <input
                  type="checkbox"
                  checked={onlyCritical}
                  onChange={(e) => setOnlyCritical(e.target.checked)}
                  className="size-3.5 accent-blue-600 rounded"
                />
                10 Mais Críticos
              </label>
            </div>
          }
        />

        <div className="max-h-[560px] overflow-auto rounded-xl border border-slate-200/80">
          <table className="w-full text-sm">
            <thead className="sticky top-0 z-10 bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-600 border-b border-slate-200/80 shadow-2xs">
              <tr>
                <th className="px-4 py-3 text-left">Descritor / Eixo Temático</th>
                {cols.map((c) => (
                  <th
                    key={c.id}
                    className={`px-2 py-3 text-center ${
                      c.id === school ? "bg-blue-100/70 text-blue-900 font-extrabold" : ""
                    }`}
                  >
                    {c.id === "rede" ? "Rede Geral" : c.short}
                  </th>
                ))}
                <th className="px-3 py-3 text-center">Intervenção</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {rows.map((d) => (
                <tr key={d.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="px-4 py-2.5">
                    <div className="flex items-center gap-2">
                      <b className="text-slate-900 text-xs font-bold">D{d.n}</b>
                      {isCritical(d) && (
                        <Badge tone="red">
                          Crítico #{CRITICAL.findIndex((c) => c.id === d.id) + 1}
                        </Badge>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 font-normal mt-0.5 max-w-sm truncate">
                      <span className="font-semibold text-slate-600">{d.theme}</span> · {d.name}
                    </p>
                  </td>
                  {cols.map((c) => {
                    const v = errorRate(c.id, d);
                    const isCurrent = c.id === school;
                    return (
                      <td key={c.id} className="p-1 text-center">
                        <div
                          className={`rounded-lg py-1 px-1.5 text-xs tabular-nums transition ${heatClass(
                            v
                          )} ${isCurrent ? "ring-2 ring-blue-600 font-bold" : ""}`}
                        >
                          {fmt(v, 0)}%
                        </div>
                      </td>
                    );
                  })}
                  <td className="px-3 text-center">
                    <button
                      title="Gerar intervenção com IA para este descritor"
                      onClick={() => {
                        setDescriptor(d.id);
                        setModule("ia");
                      }}
                      className="inline-flex items-center gap-1 rounded-lg bg-blue-50 px-2 py-1 text-xs font-bold text-blue-700 border border-blue-200/80 hover:bg-blue-600 hover:text-white transition"
                    >
                      <Sparkles size={12} /> Gerar IA
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
