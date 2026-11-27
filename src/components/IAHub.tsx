"use client";

import { useMemo, useState } from "react";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  Image as ImageIcon,
  Presentation,
  Sparkles,
  Wand2,
} from "lucide-react";
import { useApp } from "@/lib/app-context";
import { CRITICAL, DESCRIPTORS, errorRate, getEntity } from "@/lib/data";
import { genSimulado, genSlides, letter } from "@/lib/ai";
import { Badge, Card, SectionTitle, fmt } from "./ui";

const clean = (s: string) =>
  s
    .replace(/−/g, "-")
    .replace(/→/g, "->")
    .replace(/≥/g, ">=")
    .replace(/≤/g, "<=")
    .replace(/[“”]/g, '"');

// Converte SVG em DataURL PNG para inserção transparente no jsPDF
const svgToPngDataUrl = async (svgStr: string, w = 360, h = 180): Promise<string> => {
  return new Promise((resolve) => {
    try {
      const img = new Image();
      const cleanSvg = svgStr.replace(/className="[^"]*"/g, "");
      const blob = new Blob([cleanSvg], { type: "image/svg+xml;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = w * 2;
        canvas.height = h * 2;
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          const data = canvas.toDataURL("image/png");
          URL.revokeObjectURL(url);
          resolve(data);
        } else {
          URL.revokeObjectURL(url);
          resolve("");
        }
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        resolve("");
      };
      img.src = url;
    } catch {
      resolve("");
    }
  });
};

export default function IAHub() {
  const { school, descriptor, setDescriptor } = useApp();
  const e = getEntity(school);
  const d = DESCRIPTORS.find((x) => x.id === descriptor) ?? DESCRIPTORS[0];
  const [gerado, setGerado] = useState(true);
  const [loading, setLoading] = useState(false);
  const [slide, setSlide] = useState(0);
  const [tab, setTab] = useState<"simulado" | "slides">("simulado");
  const [showGabarito, setShowGabarito] = useState(false);

  const sim = useMemo(() => genSimulado(d), [d]);
  const slides = useMemo(() => genSlides(d, school, sim.questoes[0]), [d, school, sim]);
  const err = errorRate(school, d);

  const gerar = () => {
    setLoading(true);
    setGerado(false);
    setTimeout(() => {
      setLoading(false);
      setGerado(true);
      setSlide(0);
    }, 900);
  };

  const pdfSimulado = async () => {
    const { jsPDF } = await import("jspdf");
    const doc = new jsPDF({ unit: "mm", format: "a4" });
    const W = 210,
      M = 18;
    let y = 0;
    const header = () => {
      doc.setFillColor(37, 99, 235);
      doc.rect(0, 0, W, 26, "F");
      doc.setTextColor(255);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(14);
      doc.text(clean(`Simulado Pedagógico com Recursos Visuais — ${d.id.replace("-", " ")}`), M, 12);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(9);
      doc.text(
        clean(
          `${e.name} · Soure/PA · ${d.comp === "LP" ? "Língua Portuguesa" : "Matemática"} · ${d.theme}`
        ),
        M,
        19
      );
      doc.setTextColor(30);
      y = 36;
    };
    const ensure = (h: number) => {
      if (y + h > 275) {
        doc.addPage();
        header();
      }
    };
    header();
    doc.setFontSize(10);
    doc.text(
      "Aluno(a): ______________________________________   Turma: ________   Data: ___/___/_____",
      M,
      y
    );
    y += 8;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    const objL = doc.splitTextToSize(clean(`Habilidade SAEB avaliada: ${d.name}`), W - 2 * M);
    doc.text(objL, M, y);
    y += objL.length * 5 + 3;

    if (sim.texto) {
      doc.setFont("helvetica", "italic");
      doc.setFontSize(10);
      const t = doc.splitTextToSize(clean(sim.texto), W - 2 * M - 6);
      doc.setFillColor(241, 245, 249);
      doc.rect(M, y - 4, W - 2 * M, t.length * 5 + 6, "F");
      doc.text(t, M + 3, y);
      y += t.length * 5 + 8;
    }

    for (let i = 0; i < sim.questoes.length; i++) {
      const q = sim.questoes[i];
      doc.setFont("helvetica", "bold");
      doc.setFontSize(11);
      const lines = doc.splitTextToSize(clean(`${i + 1}) ${q.enunciado}`), W - 2 * M);
      const imgH = q.imagem ? 44 : 0;
      ensure(lines.length * 5.5 + q.alternativas.length * 6 + imgH + 8);
      doc.text(lines, M, y);
      y += lines.length * 5.5 + 2;

      // Imagem na questão se houver
      if (q.imagem) {
        try {
          const pngData = await svgToPngDataUrl(q.imagem.svg, 360, 180);
          if (pngData) {
            doc.addImage(pngData, "PNG", M + 20, y, 78, 38);
            y += 40;
            doc.setFont("helvetica", "italic");
            doc.setFontSize(8);
            doc.setTextColor(100);
            doc.text(clean(q.imagem.caption), M + 20, y);
            doc.setTextColor(30);
            y += 4;
          }
        } catch {
          // segue sem interromper
        }
      }

      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);
      q.alternativas.forEach((a, k) => {
        doc.text(clean(`( ) ${letter(k)}) ${a}`), M + 5, y);
        y += 6;
      });
      y += 4;
    }

    // Gabarito
    doc.addPage();
    header();
    doc.setFont("helvetica", "bold");
    doc.setFontSize(13);
    doc.text("Gabarito Oficial e Guia do Professor", M, y);
    y += 9;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    sim.questoes.forEach((q, i) => {
      doc.text(clean(`${i + 1}) ${letter(q.gabarito)} — ${q.alternativas[q.gabarito]}`), M, y);
      y += 7;
    });
    doc.save(`simulado_${d.id}.pdf`);
  };

  const pdfSlides = async () => {
    const { jsPDF } = await import("jspdf");
    const doc = new jsPDF({ unit: "mm", format: "a4", orientation: "landscape" });

    for (let i = 0; i < slides.length; i++) {
      const s = slides[i];
      if (i) doc.addPage();
      const cover = s.tipo === "capa";
      doc.setFillColor(cover ? 248 : 255, cover ? 250 : 255, cover ? 252 : 255);
      doc.rect(0, 0, 297, 210, "F");
      doc.setFillColor(37, 99, 235);
      doc.rect(0, 0, 10, 210, "F");
      doc.setTextColor(15, 23, 42);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(cover ? 24 : 20);
      doc.text(doc.splitTextToSize(clean(s.titulo), 155), 25, 36);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(13);
      let ly = 62;
      s.linhas.forEach((l) => {
        const t = doc.splitTextToSize(clean(cover ? l : `• ${l}`), 140);
        doc.text(t, 25, ly);
        ly += t.length * 7 + 4;
      });

      // Imagem integrada no slide
      if (s.imagem) {
        try {
          const pngData = await svgToPngDataUrl(s.imagem.svg, 320, 220);
          if (pngData) {
            doc.addImage(pngData, "PNG", 172, 45, 105, 75);
          }
        } catch {
          // fallback silencioso
        }
      }

      doc.setFontSize(9);
      doc.setTextColor(100);
      doc.text(clean(`EduEvidências · ${e.name} · Slide ${i + 1}/${slides.length}`), 25, 200);
    }
    doc.save(`slides_${d.id}.pdf`);
  };

  const cur = slides[slide];

  return (
    <div className="space-y-6">
      {/* Seção Superior de Configuração da IA */}
      <Card className="p-6">
        <SectionTitle
          icon={<Sparkles size={19} />}
          title="Central de Intervenção Pedagógica com IA"
          sub={`Geração automatizada de planos de aula, questões de diagnóstico e simulados com imagens didáticas integradas — ${e.name}`}
          right={
            <div className="flex items-center gap-1.5 rounded-xl bg-blue-50 border border-blue-200/80 px-3 py-1.5 text-xs font-bold text-blue-700">
              <ImageIcon size={14} className="text-blue-600" />
              <span>Geração Visual Ativa (Atividades + Slides)</span>
            </div>
          }
        />

        <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <label
              htmlFor="desc"
              className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500"
            >
              Habilidade SAEB Prioritária
            </label>
            <select
              id="desc"
              value={descriptor}
              onChange={(ev) => {
                setDescriptor(ev.target.value);
                setGerado(true);
                setSlide(0);
              }}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-semibold text-slate-900 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            >
              <optgroup label="🔥 10 Descritores Mais Críticos da Rede">
                {CRITICAL.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.comp === "LP" ? "Português" : "Matemática"} · D{c.n} — {c.name} (
                    {fmt(errorRate("rede", c), 0)}% taxa de erro)
                  </option>
                ))}
              </optgroup>
              <optgroup label="Demais Descritores da Matriz">
                {DESCRIPTORS.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.comp === "LP" ? "Port." : "Mat."} D{c.n} — {c.name}
                  </option>
                ))}
              </optgroup>
            </select>
          </div>

          <button
            onClick={gerar}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-bold text-white shadow-sm shadow-blue-600/25 transition hover:bg-blue-700 disabled:opacity-60 cursor-pointer"
          >
            <Wand2 size={16} className={loading ? "animate-spin" : ""} />{" "}
            {loading ? "Processando imagens..." : "Gerar com IA"}
          </button>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2 pt-3 border-t border-slate-100">
          <Badge tone={err >= 55 ? "red" : "amber"}>
            {fmt(err, 0)}% de taxa de erro em {e.short}
          </Badge>
          <Badge tone="blue">{d.theme}</Badge>
          <span className="text-xs text-slate-600 font-medium">{d.name}</span>
        </div>
      </Card>

      {/* Loading State */}
      {loading && (
        <Card className="grid place-items-center p-16 text-center border-dashed border-2 border-blue-200 bg-blue-50/20">
          <Sparkles size={36} className="animate-spin text-blue-600" />
          <p className="mt-3 font-display text-lg font-bold text-slate-900">
            A Inteligência Artificial está gerando as atividades e imagens ilustrativas...
          </p>
          <p className="text-xs text-slate-500 max-w-md mt-1">
            Renderizando diagramas geométricos, esquemas visuais, ilustrações didáticas e gráficos conceituais para {d.id.replace("-", " ")}.
          </p>
        </Card>
      )}

      {/* Conteúdo Gerado */}
      {gerado && !loading && (
        <>
          {/* Alternador de Visualização */}
          <div className="flex w-fit gap-1 rounded-xl bg-white p-1 border border-slate-200/80 shadow-2xs">
            <button
              onClick={() => setTab("simulado")}
              className={`flex items-center gap-2 rounded-lg px-4 py-2 text-xs md:text-sm font-bold transition ${
                tab === "simulado"
                  ? "bg-blue-600 text-white shadow-2xs"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              <FileText size={16} /> Simulado Ilustrado (Atividade com Imagens)
            </button>
            <button
              onClick={() => setTab("slides")}
              className={`flex items-center gap-2 rounded-lg px-4 py-2 text-xs md:text-sm font-bold transition ${
                tab === "slides"
                  ? "bg-blue-600 text-white shadow-2xs"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              <Presentation size={16} /> Slides com Ilustrações e Esquemas
            </button>
          </div>

          {/* Tab 1: Simulado */}
          {tab === "simulado" ? (
            <Card className="p-6" delay={50}>
              <SectionTitle
                title="Atividades Avaliativas com Apoio Visual"
                sub={`${sim.questoes.length} questões com ilustrações didáticas, gráficos e distratores calibrados · ${d.id.replace(
                  "-",
                  " "
                )}`}
                right={
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setShowGabarito(!showGabarito)}
                      className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 transition"
                    >
                      {showGabarito ? "Ocultar Gabarito" : "Mostrar Gabarito"}
                    </button>
                    <button
                      id="btn-pdf-simulado"
                      onClick={pdfSimulado}
                      className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-xs md:text-sm font-bold text-white shadow-sm shadow-blue-600/25 hover:bg-blue-700 transition"
                    >
                      <Download size={15} /> Baixar Atividade com Imagens (PDF)
                    </button>
                  </div>
                }
              />

              {/* Folha de Prova em Modo Claro */}
              <div className="mx-auto max-w-2xl rounded-2xl border border-slate-200/90 bg-white p-7 md:p-8 shadow-xs">
                {/* Cabeçalho da Prova */}
                <div className="mb-6 rounded-xl border border-blue-100 bg-blue-50/50 p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-display text-base font-bold text-slate-900">
                        Atividade / Simulado SAEB — {d.id.replace("-", " ")}
                      </p>
                      <p className="text-xs text-slate-500 font-medium">
                        {e.name} · {d.comp === "LP" ? "Língua Portuguesa" : "Matemática"} · {d.theme}
                      </p>
                    </div>
                    <Badge tone="blue">Com Ilustrações</Badge>
                  </div>
                  <div className="mt-3 pt-3 border-t border-blue-200/60 text-xs text-slate-600 space-y-1">
                    <p>Aluno(a): __________________________________________________________________</p>
                    <div className="flex justify-between">
                      <span>Turma: ________</span>
                      <span>Data: ___/___/_______</span>
                    </div>
                  </div>
                </div>

                {sim.texto && (
                  <div className="mb-6 rounded-xl bg-slate-50 border border-slate-200 p-4 text-xs md:text-sm italic text-slate-800 leading-relaxed">
                    &ldquo;{sim.texto}&rdquo;
                  </div>
                )}

                <ol className="space-y-7">
                  {sim.questoes.map((q, i) => (
                    <li key={i} className="text-xs md:text-sm">
                      <p className="font-bold text-slate-900 leading-snug">
                        {i + 1}) {q.enunciado}
                      </p>

                      {/* Imagem didática associada à questão */}
                      {q.imagem && (
                        <div className="my-3 max-w-md rounded-xl border border-slate-200/90 bg-slate-50/60 p-3 shadow-2xs">
                          <div
                            className="w-full max-h-[175px] flex items-center justify-center [&>svg]:max-h-[175px] [&>svg]:w-auto"
                            dangerouslySetInnerHTML={{ __html: q.imagem.svg }}
                          />
                          <p className="mt-2 text-[11px] text-slate-500 font-semibold italic text-center">
                            {q.imagem.caption}
                          </p>
                        </div>
                      )}

                      <ul className="mt-2.5 space-y-1.5 pl-3">
                        {q.alternativas.map((a, k) => {
                          const isCorrect = k === q.gabarito && showGabarito;
                          return (
                            <li
                              key={k}
                              className={`flex items-center gap-2 rounded-lg px-2.5 py-1.5 transition ${
                                isCorrect
                                  ? "bg-emerald-50 text-emerald-800 font-bold border border-emerald-200"
                                  : "text-slate-700 hover:bg-slate-50"
                              }`}
                            >
                              <span className="font-bold text-slate-500">
                                ({letter(k)})
                              </span>
                              <span>{a}</span>
                              {isCorrect && (
                                <Check size={14} className="text-emerald-600 ml-auto" />
                              )}
                            </li>
                          );
                        })}
                      </ul>
                    </li>
                  ))}
                </ol>
              </div>
            </Card>
          ) : (
            /* Tab 2: Slides Mestre de Aula */
            <Card className="p-6" delay={50}>
              <SectionTitle
                title="Slide Mestre de Apresentação com Elementos Visuais"
                sub={`Apresentação interativa formatada para projeção em sala de aula (${slide + 1} de ${slides.length})`}
                right={
                  <button
                    onClick={pdfSlides}
                    className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-xs md:text-sm font-bold text-white shadow-sm shadow-blue-600/25 hover:bg-blue-700 transition"
                  >
                    <Download size={15} /> Baixar Apresentação Ilustrada (PDF)
                  </button>
                }
              />

              <div className="mx-auto max-w-4xl">
                {/* Visualizador de Slide 16:9 com Imagem Integrada */}
                <div className="relative min-h-[380px] rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm flex flex-col justify-between overflow-hidden">
                  <div className="absolute left-0 top-0 bottom-0 w-2.5 bg-blue-600" />

                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600">
                        {cur.tipo === "capa" ? "Abertura Pedagógica" : `Etapa Didática ${slide}`}
                      </span>
                      <span className="text-xs font-semibold text-slate-400">
                        Slide {slide + 1} de {slides.length}
                      </span>
                    </div>
                    <h3 className="mt-1 font-display text-xl md:text-2xl font-extrabold text-slate-900 tracking-tight leading-snug">
                      {cur.titulo}
                    </h3>
                  </div>

                  {/* Conteúdo do Slide: Texto e Imagem em duas colunas harmoniosas */}
                  <div className="my-auto py-3 grid grid-cols-1 md:grid-cols-[1.2fr_1fr] gap-6 items-center">
                    <ul className="space-y-3">
                      {cur.linhas.map((l, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-xs md:text-sm text-slate-700 font-medium"
                        >
                          <span className="size-2 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                          <span className="leading-relaxed">{l}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Imagem Ilustrativa no Slide */}
                    {cur.imagem && (
                      <div className="rounded-xl border border-slate-200/90 bg-slate-50/70 p-3 shadow-2xs flex flex-col items-center justify-center">
                        <div
                          className="w-full max-h-[160px] flex items-center justify-center [&>svg]:max-h-[160px] [&>svg]:w-auto"
                          dangerouslySetInnerHTML={{ __html: cur.imagem.svg }}
                        />
                        <p className="mt-2 text-[10px] text-slate-500 font-bold uppercase tracking-wide text-center">
                          {cur.imagem.caption}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-400">
                    <span>
                      EduEvidências · {e.name} · {d.id.replace("-", " ")}
                    </span>
                    <span className="text-blue-600 font-semibold">
                      Recurso Visual Gerado por IA
                    </span>
                  </div>
                </div>

                {/* Controles de Navegação dos Slides */}
                <div className="mt-4 flex items-center justify-between">
                  <button
                    disabled={slide === 0}
                    onClick={() => setSlide(slide - 1)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 shadow-2xs hover:bg-slate-50 disabled:opacity-40 transition cursor-pointer"
                  >
                    <ChevronLeft size={16} /> Slide Anterior
                  </button>

                  <div className="flex gap-1.5">
                    {slides.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setSlide(i)}
                        className={`size-2.5 rounded-full transition-all cursor-pointer ${
                          slide === i ? "w-6 bg-blue-600" : "bg-slate-200 hover:bg-slate-300"
                        }`}
                        title={`Ir para slide ${i + 1}`}
                      />
                    ))}
                  </div>

                  <button
                    disabled={slide === slides.length - 1}
                    onClick={() => setSlide(slide + 1)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 shadow-2xs hover:bg-slate-50 disabled:opacity-40 transition cursor-pointer"
                  >
                    Próximo Slide <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            </Card>
          )}
        </>
      )}
    </div>
  );
}
