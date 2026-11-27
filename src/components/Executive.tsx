"use client";

import { useState } from "react";
import {
  Area,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Legend,
  Line,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  GraduationCap,
  Search,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";
import { useApp } from "@/lib/app-context";
import {
  COMPARADOR_REDES,
  SCHOOLS,
  getEntity,
  idebSeries,
  metrics,
  pctAdequate,
  pctInsufficient,
} from "@/lib/data";
import { Badge, Card, Kpi, SectionTitle, chartTooltipStyle, fmt } from "./ui";

export default function Executive() {
  const { school, setSchool, year, setModule, role } = useApp();
  const m = metrics(school, year);
  const e = getEntity(school);
  const [cmp, setCmp] = useState<keyof typeof COMPARADOR_REDES>("ideb");
  const [searchFilter, setSearchFilter] = useState("");

  const gap = m.ideb - m.meta;
  const adLP = pctAdequate(school, 5, "LP");
  const adMT = pctAdequate(school, 5, "MT");
  const insMT = pctInsufficient(school, 5, "MT");
  const insLP = pctInsufficient(school, 5, "LP");
  const series = idebSeries(school);

  const c = COMPARADOR_REDES[cmp];
  const cmpData = [
    { nome: school === "rede" ? "Pará (Rede)" : e.short, valor: c.soure(m), fill: "#2563eb" },
    { nome: "Pará (Estado)", valor: c.pa(m), fill: "#0d9488" },
    { nome: "Brasil", valor: c.br(m), fill: "#64748b" },
  ];
  const domain: [number, number] =
    cmp === "ideb" ? [0, 7] : cmp === "fluxo" ? [70, 100] : [150, 270];

  const filteredSchools = SCHOOLS.filter(
    (s) =>
      s.name.toLowerCase().includes(searchFilter.toLowerCase()) ||
      s.local.toLowerCase().includes(searchFilter.toLowerCase())
  ).sort((a, b) => metrics(b.id, year).ideb - metrics(a.id, year).ideb);

  return (
    <div className="space-y-6">
      {/* Hero Executivo - Modo Claro Refinado */}
      <div className="hero-gradient rounded-3xl p-6 md:p-8 relative overflow-hidden fade-up">
        <div className="relative flex flex-wrap items-center justify-between gap-6">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="blue">
                {year === 2025 ? "Projeção 2025" : `Resultado Oficial ${year}`} · Anos Iniciais
              </Badge>
              {school !== "rede" && (
                <button
                  onClick={() => setSchool("rede")}
                  className="text-xs font-semibold text-blue-600 hover:text-blue-800 hover:underline"
                >
                  ← Ver Rede Completa
                </button>
              )}
            </div>
            <h1 className="font-display text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mt-2.5">
              {e.name}
            </h1>
            <p className="text-slate-600 mt-1.5 text-sm md:text-base leading-relaxed">
              Painel de diagnóstico executivo com proficiência SAEB calibrada, rendimento escolar (fluxo) e acompanhamento contínuo da meta municipal.
            </p>
          </div>

          {/* Destaque Numérico do IDEB */}
          <div className="flex items-center gap-4 bg-white/90 backdrop-blur-md rounded-2xl p-4 md:p-5 border border-blue-200/80 shadow-sm">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                IDEB Calculado
              </p>
              <p className="font-display text-4xl sm:text-5xl font-black text-slate-900 tabular-nums">
                {fmt(m.ideb)}
              </p>
            </div>
            <div className="border-l border-slate-200 pl-4 space-y-1">
              <div>
                <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">
                  Meta {year}
                </span>
                <p className="font-display text-2xl font-bold text-blue-700 tabular-nums">
                  {fmt(m.meta, 1)}
                </p>
              </div>
              <div
                className={`inline-flex items-center gap-1 text-xs font-bold rounded-md px-2 py-0.5 ${
                  gap >= 0
                    ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                    : "bg-amber-50 text-amber-800 border border-amber-200"
                }`}
              >
                {gap >= 0 ? "▲" : "▼"} {fmt(Math.abs(gap))} {gap >= 0 ? "acima" : "abaixo"}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Grid de KPIs Executivos */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Kpi
          label="IDEB vs Meta"
          value={fmt(m.ideb)}
          icon={<Target size={18} />}
          tone="cobalt"
          delay={50}
          sub={`Meta ${fmt(m.meta, 1)} · Posição est. no PA: ${m.rank}º de 144`}
        >
          <div className="mt-3.5">
            <div className="flex justify-between text-[11px] text-slate-500 font-semibold mb-1">
              <span>Atingimento da Meta</span>
              <span>{Math.round((m.ideb / m.meta) * 100)}%</span>
            </div>
            <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-blue-600 to-teal-500 rounded-full transition-all duration-700"
                style={{ width: `${Math.min(100, (m.ideb / m.meta) * 100)}%` }}
              />
            </div>
          </div>
        </Kpi>

        <Kpi
          label="Taxa de Aprovação (P)"
          value={`${fmt(m.P * 100, 1)}%`}
          icon={<Users size={18} />}
          tone="teal"
          delay={100}
          sub={`Fluxo escolar · Média do Pará: ${fmt(COMPARADOR_REDES.fluxo.pa(), 1)}%`}
        />

        <Kpi
          label="Nota Padronizada (N)"
          value={fmt(m.N)}
          icon={<GraduationCap size={18} />}
          tone="navy"
          delay={150}
          sub={`Escala 0 a 10 · Média SAEB: ${fmt((m.lp + m.mt) / 2, 1)} pts`}
        />

        <Kpi
          label="Proficiência LP · MT"
          value={`${fmt(m.lp, 1)} · ${fmt(m.mt, 1)}`}
          icon={<BookOpen size={18} />}
          tone="cobalt"
          delay={200}
          sub="Pontuação SAEB 5º ano (Português · Matemática)"
        />
      </div>

      {/* Alerta de Proficiência Real */}
      <Card className="p-0 overflow-hidden border-rose-200/80 shadow-xs" delay={100}>
        <div className="grid lg:grid-cols-[1.15fr_1fr]">
          <div className="p-6 md:p-7 bg-gradient-to-br from-rose-50/60 via-white to-amber-50/40 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3">
                <div className="grid place-items-center size-10 rounded-xl bg-rose-600 text-white pulse-ring shrink-0">
                  <AlertTriangle size={20} />
                </div>
                <div>
                  <h2 className="font-display text-lg font-bold text-slate-900 leading-snug">
                    Diagnóstico de Proficiência Real
                  </h2>
                  <p className="text-xs text-rose-700 font-semibold">
                    Atenção à distorção entre taxa de aprovação e aprendizado efetivo
                  </p>
                </div>
              </div>
              <p className="mt-4 text-sm text-slate-700 leading-relaxed">
                A alta taxa de aprovação de <b>{fmt(m.P * 100, 1)}%</b> sustenta um IDEB nominal de{" "}
                <b className="text-slate-900">{fmt(m.ideb)}</b>. Contudo, a avaliação SAEB no 5º ano aponta que{" "}
                <b className="text-rose-700">{fmt(insMT, 0)}%</b> dos alunos estão em nível insuficiente (≤ Nível 2) em Matemática e{" "}
                <b className="text-rose-700">{fmt(insLP, 0)}%</b> em Língua Portuguesa. Apenas{" "}
                <b>{fmt(adMT, 0)}%</b> (MT) e <b>{fmt(adLP, 0)}%</b> (LP) atingem o aprendizado adequado (≥ Nível 4).
              </p>
            </div>
            <div className="mt-5">
              <button
                onClick={() => setModule("prof")}
                className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs md:text-sm font-semibold text-white shadow-sm hover:bg-slate-800 transition"
              >
                Explorar Níveis e Matriz de Descritores <ArrowRight size={15} />
              </button>
            </div>
          </div>

          <div className="p-6 md:p-7 bg-white flex flex-col justify-center border-t lg:border-t-0 lg:border-l border-slate-200/80">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-4">
              IDEB Nominal × Aprendizado Efetivo (5º Ano)
            </p>
            <div className="space-y-3.5">
              {[
                { label: "IDEB Nominal (% da Meta)", val: Math.min(100, (m.ideb / m.meta) * 100), color: "bg-blue-600" },
                { label: "Taxa de Aprovação Escolar", val: m.P * 100, color: "bg-teal-600" },
                { label: "Aprendizado Adequado — Língua Portuguesa", val: adLP, color: "bg-amber-500" },
                { label: "Aprendizado Adequado — Matemática", val: adMT, color: "bg-rose-500" },
              ].map((item) => (
                <div key={item.label}>
                  <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                    <span>{item.label}</span>
                    <span className="tabular-nums font-bold text-slate-900">{fmt(item.val, 0)}%</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${item.color} transition-all duration-700`}
                      style={{ width: `${item.val}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* Gráficos de Análise Comparativa e Histórico */}
      <div className="grid gap-6 xl:grid-cols-2">
        <Card className="p-6" delay={150}>
          <SectionTitle
            icon={<TrendingUp size={19} />}
            title="Comparador de Redes"
            sub="Desempenho comparado: Município × Pará × Brasil"
            right={
              <div className="flex flex-wrap gap-1 rounded-xl bg-slate-100 p-1 border border-slate-200/60">
                {(Object.keys(COMPARADOR_REDES) as (keyof typeof COMPARADOR_REDES)[]).map((k) => (
                  <button
                    key={k}
                    onClick={() => setCmp(k)}
                    className={`rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                      cmp === k
                        ? "bg-white text-blue-700 shadow-2xs border border-slate-200/80"
                        : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/50"
                    }`}
                  >
                    {COMPARADOR_REDES[k].label}
                  </button>
                ))}
              </div>
            }
          />
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={cmpData} barSize={52}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="nome" tickLine={false} axisLine={false} fontSize={12} stroke="#64748b" />
                <YAxis domain={domain} tickLine={false} axisLine={false} fontSize={12} stroke="#64748b" />
                <Tooltip
                  contentStyle={chartTooltipStyle}
                  formatter={(v) => [`${v} ${c.unit}`, c.label]}
                />
                <Bar dataKey="valor" radius={[8, 8, 0, 0]} animationDuration={600}>
                  {cmpData.map((d) => (
                    <Cell key={d.nome} fill={d.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-6" delay={200}>
          <SectionTitle
            icon={<Target size={19} />}
            title="Série Histórica do IDEB"
            sub="Evolução de 2017 a 2023 com projeção de 2025"
          />
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={series}>
                <defs>
                  <linearGradient id="idebLightGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2563eb" stopOpacity={0.25} />
                    <stop offset="100%" stopColor="#2563eb" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="ano" tickLine={false} axisLine={false} fontSize={12} stroke="#64748b" />
                <YAxis domain={[3, 6.5]} tickLine={false} axisLine={false} fontSize={12} stroke="#64748b" />
                <Tooltip contentStyle={chartTooltipStyle} />
                <Legend wrapperStyle={{ fontSize: 12, paddingTop: 8 }} />
                <Area
                  type="monotone"
                  dataKey="ideb"
                  name="IDEB Soure"
                  stroke="#2563eb"
                  strokeWidth={2.5}
                  fill="url(#idebLightGrad)"
                  dot={{ r: 4, fill: "#2563eb" }}
                />
                <Line
                  type="monotone"
                  dataKey="meta"
                  name="Meta Projetada"
                  stroke="#0d9488"
                  strokeDasharray="5 4"
                  strokeWidth={2}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="estado"
                  name="Média Pará"
                  stroke="#f59e0b"
                  strokeWidth={2}
                  dot={false}
                />
                <ReferenceLine
                  x="2025"
                  stroke="#94a3b8"
                  strokeDasharray="3 3"
                  label={{ value: "Projeção 2025", fontSize: 11, fill: "#64748b", position: "top" }}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Tabela de Municípios do Pará */}
      <Card className="p-6" delay={250}>
        <SectionTitle
          icon={<Users size={19} />}
          title="Municípios do Pará (144)"
          sub="Ranking por IDEB oficial INEP · Clique em um município para analisar dados individuais"
          right={
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Buscar município ou IBGE..."
                  value={searchFilter}
                  onChange={(e) => setSearchFilter(e.target.value)}
                  className="rounded-xl border border-slate-200 bg-slate-50 pl-9 pr-3 py-1.5 text-xs font-medium text-slate-800 placeholder-slate-400 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                />
              </div>
              {role === "gestor" && school !== "rede" && (
                <button
                  onClick={() => setSchool("rede")}
                  className="text-xs font-bold text-blue-600 hover:underline"
                >
                  Ver Pará Completo
                </button>
              )}
            </div>
          }
        />
        <div className="max-h-[480px] overflow-auto rounded-xl border border-slate-200/80">
          <table className="w-full text-sm">
            <thead className="sticky top-0 z-10 bg-slate-50">
              <tr className="text-left text-[11px] font-bold uppercase tracking-wider text-slate-500 bg-slate-50/95 border-b border-slate-200/80">
                <th className="py-3 px-4">Município / Código IBGE</th>
                <th className="px-3 text-right">Nota (N)</th>
                <th className="px-3 text-right">SAEB LP</th>
                <th className="px-3 text-right">SAEB MT</th>
                <th className="px-3 text-right">Fluxo</th>
                <th className="px-3 text-right">IDEB</th>
                <th className="px-3 text-right">Meta</th>
                <th className="py-3 px-4 text-center">Situação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredSchools.map((s) => {
                const sm = metrics(s.id, year);
                const ok = sm.ideb >= sm.meta;
                const isSelected = school === s.id;
                const disabled = role !== "gestor";

                return (
                  <tr
                    key={s.id}
                    onClick={() => !disabled && setSchool(s.id)}
                    className={`transition-colors ${
                      disabled ? "" : "cursor-pointer hover:bg-slate-50/80"
                    } ${isSelected ? "bg-blue-50/70 font-medium" : ""}`}
                  >
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        {isSelected && (
                          <span className="size-2 rounded-full bg-blue-600 shrink-0" />
                        )}
                        <div>
                          <p className="font-semibold text-slate-900">{s.name}</p>
                          <p className="text-xs text-slate-500">{s.local}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 text-right tabular-nums text-slate-600">{fmt(sm.N)}</td>
                    <td className="px-3 text-right tabular-nums text-slate-700 font-medium">
                      {fmt(sm.lp, 1)}
                    </td>
                    <td className="px-3 text-right tabular-nums text-slate-700 font-medium">
                      {fmt(sm.mt, 1)}
                    </td>
                    <td className="px-3 text-right tabular-nums text-slate-700 font-medium">
                      {fmt(sm.P * 100, 1)}%
                    </td>
                    <td className="px-3 text-right font-bold tabular-nums text-slate-900">
                      {fmt(sm.ideb)}
                    </td>
                    <td className="px-3 text-right tabular-nums text-slate-600 font-medium">
                      {fmt(sm.meta, 1)}
                    </td>
                    <td className="py-3 px-4 text-center">
                      {ok ? (
                        <Badge tone="green">
                          <CheckCircle2 size={12} /> Meta batida
                        </Badge>
                      ) : (
                        <Badge tone={sm.meta - sm.ideb > 0.6 ? "red" : "amber"}>
                          -{fmt(sm.meta - sm.ideb)} da meta
                        </Badge>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {role === "gestor" && (
          <div className="mt-4 flex items-center justify-between">
            <button
              onClick={() => setModule("sim")}
              className="inline-flex items-center gap-2 text-xs md:text-sm font-bold text-blue-600 hover:text-blue-800 transition"
            >
              <Calculator size={15} /> Simular Cenários de Crescimento para {school === "rede" ? "a Rede" : e.short} →
            </button>
            <span className="text-xs text-slate-400">Clique na linha da escola para isolar o diagnóstico</span>
          </div>
        )}
      </Card>
    </div>
  );
}
