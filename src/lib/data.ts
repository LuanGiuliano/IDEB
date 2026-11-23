// ============================================================
// DADOS SINTÉTICOS (DEMONSTRAÇÃO) — Município de Teste / Soure-PA
// Nenhum valor abaixo é oficial do INEP.
// ============================================================

export type SchoolId = "rede" | "s1" | "s2" | "s3" | "s4" | "s5";
export type Comp = "LP" | "MT";
export type Grade = 2 | 5 | 9;
export type Year = 2017 | 2019 | 2021 | 2023 | 2025;

export const YEARS: Year[] = [2017, 2019, 2021, 2023, 2025];
export const MUNICIPIO = "Soure — PA (Município de Teste)";

export interface Entity {
  id: SchoolId;
  name: string;
  short: string;
  local: string;
  alunos: number;
  lp: number;
  mt: number;
  fluxo: number;
  distorcao: number;
}

export const SCHOOLS: Entity[] = [
  { id: "s1", name: "EMEF Raimundo Nonato Pinheiro", short: "Raimundo Pinheiro", local: "Centro", alunos: 612, lp: 231.0, mt: 248.6, fluxo: 0.921, distorcao: 0.15 },
  { id: "s2", name: "EMEF Profª Ana Lúcia Bentes", short: "Ana Lúcia Bentes", local: "Pacoval", alunos: 480, lp: 223.5, mt: 239.7, fluxo: 0.905, distorcao: 0.21 },
  { id: "s3", name: "EMEF São Pedro do Marajó", short: "São Pedro", local: "Rio Paracauari", alunos: 355, lp: 211.0, mt: 227.4, fluxo: 0.861, distorcao: 0.33 },
  { id: "s4", name: "EMEF Comandante Cardoso", short: "Cmte. Cardoso", local: "Matinha", alunos: 520, lp: 221.8, mt: 237.1, fluxo: 0.894, distorcao: 0.24 },
  { id: "s5", name: "EMEF Rio Paracauari (Campo)", short: "Rio Paracauari", local: "Zona Rural", alunos: 298, lp: 205.3, mt: 223.7, fluxo: 0.872, distorcao: 0.36 },
];

const totalAlunos = SCHOOLS.reduce((a, s) => a + s.alunos, 0);
const wavg = (k: "lp" | "mt" | "fluxo" | "distorcao") =>
  SCHOOLS.reduce((a, s) => a + s[k] * s.alunos, 0) / totalAlunos;

export const REDE: Entity = {
  id: "rede",
  name: "Rede Municipal de Soure",
  short: "Rede Municipal",
  local: "Todas as unidades",
  alunos: totalAlunos,
  lp: wavg("lp"),
  mt: wavg("mt"),
  fluxo: wavg("fluxo"),
  distorcao: wavg("distorcao"),
};

export const ENTITIES: Entity[] = [REDE, ...SCHOOLS];
export const getEntity = (id: SchoolId): Entity => ENTITIES.find((e) => e.id === id)!;

// ---------- IDEB (Anos Iniciais) ----------
export const HIST: Record<Year, { N: number; P: number; meta: number; pa: number; br: number; proj?: boolean }> = {
  2017: { N: 4.55, P: 0.879, meta: 3.9, pa: 4.5, br: 5.5 },
  2019: { N: 4.85, P: 0.887, meta: 4.2, pa: 4.9, br: 5.7 },
  2021: { N: 5.0, P: 0.89, meta: 4.5, pa: 5.0, br: 5.8 },
  2023: { N: (REDE.lp + REDE.mt) / 2 / 25 - 4, P: REDE.fluxo, meta: 4.8, pa: 4.9, br: 5.2 },
  2025: { N: 5.32, P: 0.912, meta: 5.1, pa: 5.0, br: 5.4, proj: true },
};

export const clampN = (n: number) => Math.max(0, Math.min(10, n));
export const nota = (lp: number, mt: number) => clampN(((lp + mt) / 2 - 100) / 25);
export const idebOf = (N: number, P: number) => N * P;

export interface Metrics {
  lp: number;
  mt: number;
  N: number;
  P: number;
  ideb: number;
  meta: number;
  pa: number;
  br: number;
  rank: number;
  entity: Entity;
}

/** Posição estimada entre os 144 municípios do PA (modelo sintético). */
export const rankPA = (ideb: number) => Math.max(1, Math.min(144, Math.round(72 + (4.9 - ideb) * 50)));

export function metrics(id: SchoolId, year: Year): Metrics {
  const e = getEntity(id);
  const base = HIST[2023];
  const h = HIST[year];
  const dN = h.N - base.N;
  const lp = e.lp + dN * 25;
  const mt = e.mt + dN * 25;
  const N = nota(lp, mt);
  const P = Math.min(0.995, e.fluxo + (h.P - base.P));
  const ideb = idebOf(N, P);
  return { lp, mt, N, P, ideb, meta: h.meta, pa: h.pa, br: h.br, rank: rankPA(ideb), entity: e };
}

export function idebSeries(id: SchoolId) {
  return YEARS.map((y) => {
    const m = metrics(id, y);
    return { ano: String(y), ideb: +m.ideb.toFixed(2), meta: m.meta, estado: m.pa, brasil: m.br, proj: !!HIST[y].proj };
  });
}

// ---------- Distribuição por Níveis SAEB (0–9) ----------
const MU: Record<Grade, Record<Comp, number>> = {
  2: { LP: 3.1, MT: 2.7 },
  5: { LP: 3.5, MT: 3.8 },
  9: { LP: 2.6, MT: 2.2 },
};
const SD: Record<Grade, number> = { 2: 1.5, 5: 1.5, 9: 1.15 };
export const ADEQUADO: Record<Grade, number> = { 2: 3, 5: 4, 9: 5 };
export const GRADE_LABEL: Record<Grade, string> = { 2: "2º ano", 5: "5º ano", 9: "9º ano" };

export function levelDist(id: SchoolId, grade: Grade, comp: Comp): number[] {
  const e = getEntity(id);
  const shift = ((comp === "LP" ? e.lp - REDE.lp : e.mt - REDE.mt) / 20) * (id === "rede" ? 0 : 1);
  const mu = MU[grade][comp] + shift;
  const sd = SD[grade];
  const raw = Array.from({ length: 10 }, (_, k) => Math.exp(-((k - mu) ** 2) / (2 * sd * sd)));
  const sum = raw.reduce((a, b) => a + b, 0);
  return raw.map((v) => (v / sum) * 100);
}

export interface Reco {
  modal: number;
  pctModal: number;
  consolidate: number;
  target: number;
  below: number;
  title: string;
  steps: string[];
}

/** Algoritmo de Priorização Pedagógica ("Passo a Passo Realista"). */
export function recommend(dist: number[], comp: Comp, grade: Grade): Reco {
  let modal = 0;
  dist.forEach((v, i) => {
    if (v > dist[modal]) modal = i;
  });
  const pct = dist[modal];
  const consolidate = Math.max(0, modal - 1);
  const target = Math.min(9, modal + 1);
  const below = dist.slice(0, modal).reduce((a, b) => a + b, 0);
  const cname = comp === "LP" ? "Língua Portuguesa" : "Matemática";
  const title = `${pct.toFixed(0)}% dos alunos do ${grade}º ano estão no Nível ${modal} em ${cname}`;
  const steps = [
    `Foco 1 — Consolidar o Nível ${consolidate}${modal === 0 ? " (alfabetização/fundamentos)" : ""}: ${below.toFixed(0)}% dos estudantes estão abaixo do nível modal e precisam de recomposição antes de avançar.`,
    `Foco 2 — Transição Nível ${modal} → ${target}: trabalhar apenas as habilidades de fronteira do Nível ${target}, em sequências curtas de 2–3 semanas.`,
    `Não recomendado — saltos ≥ 2 níveis: estimados como irrealistas para o ciclo letivo (alto risco de frustração e baixo ganho de fluxo).`,
    adequateNote(modal, grade),
  ];
  return { modal, pctModal: pct, consolidate, target, below, title, steps };
}

function adequateNote(modal: number, grade: Grade) {
  const adq = ADEQUADO[grade];
  const gap = adq - modal;
  if (gap <= 0) return `Meta de aprendizado adequado (Nível ${adq}) já alcançada pelo grupo modal: sustentar e ampliar o desafio.`;
  return `Horizonte: o aprendizado adequado do ${grade}º ano é o Nível ${adq}; faltam ${gap} nível(is) para o grupo modal, atingíveis em ${Math.ceil(gap)} ciclo(s) de intervenção.`;
}

export function pctAdequate(id: SchoolId, grade: Grade, comp: Comp) {
  const d = levelDist(id, grade, comp);
  return d.slice(ADEQUADO[grade]).reduce((a, b) => a + b, 0);
}
export function pctInsufficient(id: SchoolId, grade: Grade, comp: Comp) {
  const d = levelDist(id, grade, comp);
  return d.slice(0, 3).reduce((a, b) => a + b, 0);
}

// ---------- Descritores ----------
export interface Descriptor {
  id: string;
  n: number;
  comp: Comp;
  theme: string;
  name: string;
}

const LP_NAMES = [
  "Localizar informações explícitas em um texto",
  "Estabelecer relações entre partes de um texto (pronomes, repetições)",
  "Inferir o sentido de uma palavra ou expressão",
  "Inferir uma informação implícita em um texto",
  "Interpretar texto com auxílio de material gráfico",
  "Identificar o tema de um texto",
  "Distinguir um fato da opinião relativa a ele",
  "Identificar a tese de um texto",
  "Diferenciar as partes principais das secundárias",
  "Identificar o conflito gerador do enredo",
  "Estabelecer relação causa/consequência entre partes do texto",
  "Identificar a finalidade de textos de diferentes gêneros",
  "Reconhecer diferentes formas de tratar uma informação (mesmo tema)",
  "Identificar o efeito de sentido de pontuação e notações",
  "Reconhecer o efeito de humor ou ironia",
  "Reconhecer relações entre textos (intertextualidade)",
  "Identificar marcas linguísticas que revelam o locutor",
  "Reconhecer o sentido de recursos expressivos (metáfora)",
  "Identificar o gênero a partir do formato do texto",
  "Reconhecer a variação linguística em contextos de uso",
  "Identificar a coesão por conectivos e advérbios",
];

const MT_NAMES = [
  "Identificar a localização/movimentação de objetos em mapas e croquis",
  "Identificar a movimentação de objetos em plantas baixas",
  "Reconhecer figuras tridimensionais e suas planificações",
  "Identificar propriedades de polígonos pelo número de lados",
  "Identificar quadriláteros por suas propriedades",
  "Reconhecer a conservação de propriedades em ampliação e redução",
  "Reconhecer ângulos como mudança de direção",
  "Comparar ângulos por sua abertura",
  "Reconhecer simetria de reflexão em figuras",
  "Reconhecer círculo e circunferência e seus elementos",
  "Identificar propriedades de sólidos geométricos",
  "Identificar propriedades comuns e diferenças entre figuras planas e espaciais",
  "Localizar pontos no plano cartesiano",
  "Estimar medidas de comprimento",
  "Resolver problemas de perímetro",
  "Resolver problemas envolvendo área de figuras planas",
  "Resolver problemas de capacidade e volume",
  "Estimar e resolver problemas com massa",
  "Ler horas e resolver problemas com calendário",
  "Resolver problemas do sistema monetário",
  "Resolver problemas com unidades de medida",
  "Reconhecer o valor posicional dos algarismos",
  "Comparar e ordenar números naturais",
  "Reconhecer a representação decimal",
  "Localizar números na reta numérica",
  "Resolver problemas de adição e subtração",
  "Resolver problemas de multiplicação e divisão",
  "Resolver problemas com frações",
  "Identificar frações equivalentes",
  "Resolver problemas de porcentagem",
  "Resolver problemas de proporcionalidade",
  "Ler informações em tabelas",
  "Ler informações em gráficos de barras e colunas",
  "Interpretar gráficos de setores",
  "Resolver problemas de média e probabilidade",
];

const mtTheme = (n: number) =>
  n <= 13 ? "Espaço e Forma" : n <= 21 ? "Grandezas e Medidas" : n <= 31 ? "Números e Operações" : "Tratamento da Informação";
const lpTheme = (n: number) =>
  n <= 5 ? "Procedimentos de Leitura" : n <= 11 ? "Compreensão e Coerência" : n <= 16 ? "Gênero e Intertextualidade" : "Recursos Linguísticos";

export const DESCRIPTORS: Descriptor[] = [
  ...LP_NAMES.map((name, i) => ({ id: `LP-D${i + 1}`, n: i + 1, comp: "LP" as Comp, theme: lpTheme(i + 1), name })),
  ...MT_NAMES.map((name, i) => ({ id: `MT-D${i + 1}`, n: i + 1, comp: "MT" as Comp, theme: mtTheme(i + 1), name })),
];

const hash = (s: string) => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return ((h >>> 0) % 10000) / 10000;
};

/** Taxa de erro (%) por descritor/unidade. */
export function errorRate(id: SchoolId, d: Descriptor): number {
  const calc = (s: Entity) => {
    const base = 32 + hash(d.id) * 46;
    const gap = (d.comp === "LP" ? REDE.lp - s.lp : REDE.mt - s.mt) * 0.55;
    const noise = (hash(d.id + s.id) - 0.5) * 12;
    return Math.max(8, Math.min(92, base + gap + noise));
  };
  if (id === "rede") return SCHOOLS.reduce((a, s) => a + calc(s) * s.alunos, 0) / totalAlunos;
  return calc(getEntity(id));
}

export const CRITICAL: Descriptor[] = [...DESCRIPTORS]
  .sort((a, b) => errorRate("rede", b) - errorRate("rede", a))
  .slice(0, 10);

export const isCritical = (d: Descriptor) => CRITICAL.some((c) => c.id === d.id);

// ---------- Equidade (PPI) ----------
export interface PpiRow {
  grupo: string;
  isRef?: boolean;
  share: number;
  lp: number;
  mt: number;
  fluxo: number;
}
const PPI_BASE = [
  { grupo: "Pretos", share: 9, dlp: -7, dmt: -8, fluxo: -0.026 },
  { grupo: "Pardos", share: 71, dlp: -1, dmt: -1, fluxo: -0.003 },
  { grupo: "Indígenas", share: 2, dlp: -14, dmt: -15, fluxo: -0.05 },
  { grupo: "Não declarados", share: 12, dlp: 4, dmt: 5, fluxo: 0.012 },
  { grupo: "Brancos (referência)", isRef: true, share: 6, dlp: 8, dmt: 9, fluxo: 0.025 },
];
export function ppi(id: SchoolId): PpiRow[] {
  const e = getEntity(id);
  return PPI_BASE.map((r) => ({
    grupo: r.grupo,
    isRef: r.isRef,
    share: r.share,
    lp: +(e.lp + r.dlp).toFixed(1),
    mt: +(e.mt + r.dmt).toFixed(1),
    fluxo: +(Math.min(0.99, e.fluxo + r.fluxo) * 100).toFixed(1),
  }));
}

export function distorcao(id: SchoolId) {
  const e = getEntity(id);
  const d = e.distorcao * 100;
  return [
    { name: "Sem distorção", value: +(100 - d).toFixed(1), color: "#14b8a6" },
    { name: "Distorção de 1 ano", value: +(d * 0.55).toFixed(1), color: "#f59e0b" },
    { name: "Distorção de 2+ anos", value: +(d * 0.45).toFixed(1), color: "#ef4444" },
  ];
}

export const COMPARADOR_REDES = {
  ideb: { label: "IDEB", unit: "", soure: (m: Metrics) => +m.ideb.toFixed(2), pa: (m: Metrics) => m.pa, br: (m: Metrics) => m.br },
  lp: { label: "Proficiência LP", unit: "pts", soure: (m: Metrics) => +m.lp.toFixed(1), pa: () => 218.4, br: () => 226.1 },
  mt: { label: "Proficiência MT", unit: "pts", soure: (m: Metrics) => +m.mt.toFixed(1), pa: () => 232.5, br: () => 240.8 },
  fluxo: { label: "Taxa de Aprovação", unit: "%", soure: (m: Metrics) => +(m.P * 100).toFixed(1), pa: () => 93.4, br: () => 95.1 },
} as const;
