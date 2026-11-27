// Gerador de ilustrações vetoriais pedagógicas (SVG) para atividades e slides
// Todas as ilustrações são leves, limpas, compatíveis com modo claro e prontas para renderização web e PDF.

export interface VisualImage {
  id: string;
  caption: string;
  svg: string;
}

// -------------------------------------------------------------
// Ilustrações para Atividades / Questões
// -------------------------------------------------------------

export function getQuestionIllustration(
  comp: "LP" | "MT",
  theme: string,
  qIndex: number,
  params?: { a?: number; b?: number; textIndex?: number }
): VisualImage {
  const a = params?.a ?? 4;
  const b = params?.b ?? 3;

  // --- Língua Portuguesa ---
  if (comp === "LP") {
    const textIdx = params?.textIndex ?? (qIndex % 3);
    if (textIdx === 0) {
      return {
        id: "lp_bufalo",
        caption: "Figura 1: O búfalo marajoara e a produção tradicional do queijo.",
        svg: `<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <defs>
            <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#e0f2fe"/>
              <stop offset="100%" stop-color="#bae6fd"/>
            </linearGradient>
            <linearGradient id="grassGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#86efac"/>
              <stop offset="100%" stop-color="#22c55e"/>
            </linearGradient>
          </defs>
          <rect width="400" height="200" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="2"/>
          <path d="M 0 0 L 400 0 L 400 130 Q 200 110 0 130 Z" fill="url(#skyGrad)"/>
          <path d="M 0 120 Q 150 145 400 115 L 400 200 L 0 200 Z" fill="url(#grassGrad)"/>
          <!-- Rio alagado -->
          <path d="M 0 160 Q 200 140 400 175 L 400 200 L 0 200 Z" fill="#38bdf8" opacity="0.65"/>
          <!-- Sol -->
          <circle cx="340" cy="45" r="24" fill="#fde047" opacity="0.9"/>
          <!-- Silhueta Búfalo e pasto -->
          <g transform="translate(130, 75)">
            <ellipse cx="65" cy="45" rx="42" ry="26" fill="#1e293b"/>
            <circle cx="28" cy="35" r="22" fill="#1e293b"/>
            <!-- Chifres curvados -->
            <path d="M 22 20 Q 5 5 18 -6 Q 30 10 26 22 Z" fill="#475569"/>
            <path d="M 34 20 Q 50 5 38 -6 Q 26 10 30 22 Z" fill="#475569"/>
            <!-- Olho e focinho -->
            <circle cx="18" cy="33" r="3" fill="#ffffff"/>
            <ellipse cx="12" cy="45" rx="7" ry="5" fill="#334155"/>
            <!-- Pernas -->
            <rect x="36" y="65" width="8" height="26" rx="3" fill="#0f172a"/>
            <rect x="52" y="65" width="8" height="26" rx="3" fill="#0f172a"/>
            <rect x="80" y="65" width="8" height="26" rx="3" fill="#0f172a"/>
            <rect x="94" y="65" width="8" height="26" rx="3" fill="#0f172a"/>
            <!-- Rabo -->
            <path d="M 104 42 Q 115 55 110 70" stroke="#0f172a" stroke-width="4" stroke-linecap="round" fill="none"/>
          </g>
          <!-- Queijo do Marajó em prato -->
          <g transform="translate(30, 130)">
            <ellipse cx="40" cy="40" rx="30" ry="12" fill="#e2e8f0"/>
            <ellipse cx="40" cy="35" rx="22" ry="8" fill="#fef08a" stroke="#ca8a04" stroke-width="2"/>
            <text x="40" y="58" font-size="10" font-family="sans-serif" font-weight="bold" fill="#0f172a" text-anchor="middle">Queijo do Marajó</text>
          </g>
        </svg>`,
      };
    } else if (textIdx === 1) {
      return {
        id: "lp_canoa",
        caption: "Figura 1: Transporte escolar fluvial em canoa pelo Rio Paracauari.",
        svg: `<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <defs>
            <linearGradient id="riverSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#fef3c7"/>
              <stop offset="100%" stop-color="#bae6fd"/>
            </linearGradient>
            <linearGradient id="water" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#0284c7"/>
              <stop offset="100%" stop-color="#0369a1"/>
            </linearGradient>
          </defs>
          <rect width="400" height="200" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="2"/>
          <rect width="400" height="110" fill="url(#riverSky)"/>
          <rect y="110" width="400" height="90" fill="url(#water)"/>
          <!-- Vegetação ribeirinha -->
          <path d="M 0 110 Q 50 70 120 110 Q 200 75 280 110 Q 340 80 400 110 L 400 120 L 0 120 Z" fill="#15803d"/>
          <!-- Escola ao fundo -->
          <g transform="translate(290, 60)">
            <rect x="0" y="20" width="80" height="30" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5" rx="2"/>
            <polygon points="40,0 -5,20 85,20" fill="#ef4444"/>
            <rect x="30" y="32" width="12" height="18" fill="#1e293b"/>
            <text x="40" y="16" font-size="8" font-family="sans-serif" font-weight="bold" fill="#ffffff" text-anchor="middle">ESCOLA</text>
          </g>
          <!-- Canoa com estudantes -->
          <g transform="translate(100, 115)">
            <path d="M 10 30 Q 80 55 170 30 Q 185 24 190 20 Q 90 35 0 20 Q 5 25 10 30 Z" fill="#b45309" stroke="#78350f" stroke-width="2"/>
            <!-- Estudantes com mochilas -->
            <circle cx="50" cy="12" r="8" fill="#fcd34d"/>
            <path d="M 42 28 C 42 20 58 20 58 28 Z" fill="#2563eb"/>
            <circle cx="90" cy="10" r="8" fill="#fcd34d"/>
            <path d="M 82 28 C 82 18 98 18 98 28 Z" fill="#10b981"/>
            <circle cx="130" cy="12" r="8" fill="#fcd34d"/>
            <path d="M 122 28 C 122 20 138 20 138 28 Z" fill="#f59e0b"/>
            <!-- Remo -->
            <line x1="85" y1="15" x2="60" y2="45" stroke="#78350f" stroke-width="3" stroke-linecap="round"/>
          </g>
          <!-- Ondas do rio -->
          <path d="M 20 160 Q 60 155 100 160 M 180 170 Q 220 165 260 170 M 290 150 Q 330 145 370 150" stroke="#7dd3fc" stroke-width="2" stroke-linecap="round" fill="none"/>
        </svg>`,
      };
    } else {
      return {
        id: "lp_aviso",
        caption: "Figura 1: Mural informativo e regulamento de empréstimo da biblioteca.",
        svg: `<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <rect width="400" height="200" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="2"/>
          <!-- Quadro de cortiça -->
          <rect x="25" y="20" width="350" height="160" rx="8" fill="#fed7aa" stroke="#c2410c" stroke-width="4"/>
          <!-- Papel de Aviso afixado -->
          <rect x="65" y="35" width="270" height="130" rx="4" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
          <!-- Alfinete -->
          <circle cx="200" cy="42" r="5" fill="#ef4444"/>
          <text x="200" y="65" font-size="14" font-family="sans-serif" font-weight="extrabold" fill="#1e293b" text-anchor="middle">📢 COMUNICADO OFICIAL</text>
          <line x1="90" y1="75" x2="310" y2="75" stroke="#e2e8f0" stroke-width="1.5"/>
          <!-- Horários com relógio -->
          <g transform="translate(90, 85)">
            <circle cx="15" cy="15" r="12" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
            <line x1="15" y1="15" x2="15" y2="7" stroke="#2563eb" stroke-width="2"/>
            <line x1="15" y1="15" x2="21" y2="15" stroke="#2563eb" stroke-width="2"/>
            <text x="35" y="14" font-size="11" font-family="sans-serif" font-weight="bold" fill="#0f172a">Manhã: 08:00 às 11:00</text>
            <text x="35" y="27" font-size="11" font-family="sans-serif" font-weight="bold" fill="#0f172a">Tarde: 14:00 às 17:00</text>
          </g>
          <!-- Prazo 15 dias em destaque -->
          <rect x="90" y="125" width="220" height="26" rx="6" fill="#fef3c7" stroke="#f59e0b" stroke-width="1"/>
          <text x="200" y="142" font-size="10.5" font-family="sans-serif" font-weight="bold" fill="#92400e" text-anchor="middle">Devolução de livros: até 15 dias corridos</text>
        </svg>`,
      };
    }
  }

  // --- Matemática: Espaço e Forma ---
  if (theme === "Espaço e Forma") {
    if (qIndex === 0) {
      // Polígono regular
      const sides = a + 1; // 5 = pentágono, 6 = hexágono, 8 = octógono
      const points = [];
      const cx = 200, cy = 100, r = 65;
      for (let i = 0; i < sides; i++) {
        const ang = (i * 2 * Math.PI) / sides - Math.PI / 2;
        points.push(`${cx + r * Math.cos(ang)},${cy + r * Math.sin(ang)}`);
      }
      return {
        id: "mat_poligono",
        caption: `Figura 1: Polígono com ${sides} lados congruentes e ângulos congruentes.`,
        svg: `<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <rect width="400" height="200" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="2"/>
          <polygon points="${points.join(" ")}" fill="#dbeafe" stroke="#2563eb" stroke-width="3"/>
          ${points.map((p) => {
            const [x, y] = p.split(",");
            return `<circle cx="${x}" cy="${y}" r="5" fill="#ef4444"/>`;
          }).join("")}
          <text x="200" y="185" font-size="12" font-family="sans-serif" font-weight="bold" fill="#334155" text-anchor="middle">Polígono regular de ${sides} lados iguais</text>
        </svg>`,
      };
    } else if (qIndex === 1) {
      // Cubo 3D
      return {
        id: "mat_cubo",
        caption: "Figura 1: Cubo e seus elementos fundamentais (vértices, arestas e faces).",
        svg: `<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <rect width="400" height="200" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="2"/>
          <g transform="translate(130, 30)">
            <!-- Face de trás tracejada -->
            <rect x="50" y="20" width="80" height="80" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 4"/>
            <!-- Arestas de ligação tracejadas -->
            <line x1="0" y1="50" x2="50" y2="20" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 4"/>
            <line x1="0" y1="130" x2="50" y2="100" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 4"/>
            <line x1="80" y1="130" x2="130" y2="100" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 4"/>
            <line x1="80" y1="50" x2="130" y2="20" stroke="#2563eb" stroke-width="2"/>
            <!-- Face de frente -->
            <rect x="0" y="50" width="80" height="80" fill="#dbeafe" fill-opacity="0.6" stroke="#2563eb" stroke-width="2.5"/>
            <!-- Topo -->
            <polygon points="0,50 50,20 130,20 80,50" fill="#bfdbfe" fill-opacity="0.7" stroke="#2563eb" stroke-width="2.5"/>
            <!-- Lateral direita -->
            <polygon points="80,50 130,20 130,100 80,130" fill="#93c5fd" fill-opacity="0.7" stroke="#2563eb" stroke-width="2.5"/>
            <!-- Vértices destacados -->
            <circle cx="0" cy="50" r="4" fill="#ef4444"/>
            <circle cx="80" cy="50" r="4" fill="#ef4444"/>
            <circle cx="0" cy="130" r="4" fill="#ef4444"/>
            <circle cx="80" cy="130" r="4" fill="#ef4444"/>
            <circle cx="50" cy="20" r="4" fill="#ef4444"/>
            <circle cx="130" cy="20" r="4" fill="#ef4444"/>
            <circle cx="130" cy="100" r="4" fill="#ef4444"/>
            <circle cx="50" cy="100" r="4" fill="#ef4444"/>
          </g>
          <text x="70" y="110" font-size="11" font-family="sans-serif" font-weight="bold" fill="#2563eb">6 Faces</text>
          <text x="325" y="70" font-size="11" font-family="sans-serif" font-weight="bold" fill="#0d9488">12 Arestas</text>
          <text x="325" y="130" font-size="11" font-family="sans-serif" font-weight="bold" fill="#ef4444">8 Vértices (●)</text>
        </svg>`,
      };
    } else if (qIndex === 2) {
      // Malha quadriculada com coordenadas
      return {
        id: "mat_malha",
        caption: `Figura 1: Malha quadriculada e deslocamento do Ponto A (${b}, ${a}).`,
        svg: `<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <rect width="400" height="200" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="2"/>
          <g transform="translate(80, 20)">
            <!-- Grid lines -->
            ${Array.from({ length: 9 }).map((_, i) => `<line x1="${i * 30}" y1="0" x2="${i * 30}" y2="150" stroke="#cbd5e1" stroke-width="1"/>`).join("")}
            ${Array.from({ length: 6 }).map((_, i) => `<line x1="0" y1="${i * 30}" x2="240" y2="${i * 30}" stroke="#cbd5e1" stroke-width="1"/>`).join("")}
            <!-- Eixos -->
            <line x1="0" y1="150" x2="250" y2="150" stroke="#0f172a" stroke-width="2.5"/>
            <line x1="0" y1="150" x2="0" y2="-5" stroke="#0f172a" stroke-width="2.5"/>
            <!-- Rótulos -->
            ${Array.from({ length: 9 }).map((_, i) => `<text x="${i * 30}" y="165" font-size="10" font-family="sans-serif" fill="#64748b" text-anchor="middle">${i}</text>`).join("")}
            ${Array.from({ length: 6 }).map((_, i) => `<text x="-10" y="${150 - i * 30 + 4}" font-size="10" font-family="sans-serif" fill="#64748b" text-anchor="end">${i}</text>`).join("")}
            <!-- Ponto A -->
            <circle cx="${b * 30}" cy="${150 - a * 30}" r="6" fill="#2563eb"/>
            <text x="${b * 30}" y="${150 - a * 30 - 10}" font-size="11" font-family="sans-serif" font-weight="bold" fill="#2563eb" text-anchor="middle">A (${b}, ${a})</text>
            <!-- Vetor de deslocamento para a direita -->
            <line x1="${b * 30 + 8}" y1="${150 - a * 30}" x2="${2 * b * 30 - 8}" y2="${150 - a * 30}" stroke="#10b981" stroke-width="2.5" stroke-dasharray="4 2"/>
            <polygon points="${2 * b * 30},${150 - a * 30} ${2 * b * 30 - 8},${150 - a * 30 - 4} ${2 * b * 30 - 8},${150 - a * 30 + 4}" fill="#10b981"/>
            <!-- Ponto Destino -->
            <circle cx="${2 * b * 30}" cy="${150 - a * 30}" r="6" fill="#10b981"/>
            <text x="${2 * b * 30}" y="${150 - a * 30 - 10}" font-size="11" font-family="sans-serif" font-weight="bold" fill="#10b981" text-anchor="middle">A&apos; (?)</text>
          </g>
        </svg>`,
      };
    } else {
      // Ângulo reto
      return {
        id: "mat_angulo",
        caption: "Figura 1: Identificação de ângulo reto (90°).",
        svg: `<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <rect width="400" height="200" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="2"/>
          <g transform="translate(130, 30)">
            <line x1="40" y1="130" x2="190" y2="130" stroke="#0f172a" stroke-width="3"/>
            <line x1="40" y1="130" x2="40" y2="10" stroke="#0f172a" stroke-width="3"/>
            <rect x="40" y="105" width="25" height="25" fill="#fef08a" stroke="#ca8a04" stroke-width="2"/>
            <circle cx="52" cy="117" r="2.5" fill="#ca8a04"/>
            <text x="80" y="100" font-size="16" font-family="sans-serif" font-weight="bold" fill="#2563eb">90°</text>
            <text x="40" y="155" font-size="12" font-family="sans-serif" font-weight="bold" fill="#334155">Vértice</text>
          </g>
        </svg>`,
      };
    }
  }

  // --- Matemática: Grandezas e Medidas ---
  if (theme === "Grandezas e Medidas") {
    const L = a + 2;
    const W = b + 2;
    if (qIndex === 0 || qIndex === 1) {
      // Retângulo com medidas
      return {
        id: "mat_retangulo",
        caption: `Figura 1: Planta retangular com dimensões ${L} m de comprimento por ${W} m de largura.`,
        svg: `<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <rect width="400" height="200" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="2"/>
          <g transform="translate(80, 40)">
            <rect x="0" y="0" width="240" height="110" fill="#ccfbf1" stroke="#0f766e" stroke-width="3" rx="4"/>
            <!-- Cotas de comprimento -->
            <line x1="0" y1="-12" x2="240" y2="-12" stroke="#0f766e" stroke-width="1.5"/>
            <line x1="0" y1="-18" x2="0" y2="-6" stroke="#0f766e" stroke-width="1.5"/>
            <line x1="240" y1="-18" x2="240" y2="-6" stroke="#0f766e" stroke-width="1.5"/>
            <text x="120" y="-18" font-size="13" font-family="sans-serif" font-weight="bold" fill="#0f766e" text-anchor="middle">${L} metros</text>
            <!-- Cotas de largura -->
            <line x1="255" y1="0" x2="255" y2="110" stroke="#0f766e" stroke-width="1.5"/>
            <line x1="249" y1="0" x2="261" y2="0" stroke="#0f766e" stroke-width="1.5"/>
            <line x1="249" y1="110" x2="261" y2="110" stroke="#0f766e" stroke-width="1.5"/>
            <text x="270" y="60" font-size="13" font-family="sans-serif" font-weight="bold" fill="#0f766e" text-anchor="start">${W} m</text>
            <text x="120" y="62" font-size="14" font-family="sans-serif" font-weight="bold" fill="#134e4a" text-anchor="middle">ÁREA = ?</text>
          </g>
        </svg>`,
      };
    } else {
      // Garrafa de suco e copos
      return {
        id: "mat_capacidade",
        caption: "Figura 1: Jarra graduada de 2 Litros e copo medidor de 250 mL.",
        svg: `<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <rect width="400" height="200" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="2"/>
          <!-- Garrafa 2L -->
          <g transform="translate(100, 30)">
            <path d="M 25 20 L 25 0 L 45 0 L 45 20 L 60 40 L 60 135 Q 60 145 50 145 L 20 145 Q 10 145 10 135 L 10 40 Z" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>
            <rect x="12" y="55" width="46" height="88" fill="#38bdf8" opacity="0.6"/>
            <line x1="10" y1="60" x2="25" y2="60" stroke="#0369a1" stroke-width="2"/>
            <text x="35" y="105" font-size="14" font-family="sans-serif" font-weight="extrabold" fill="#0369a1" text-anchor="middle">2 L</text>
            <text x="35" y="165" font-size="11" font-family="sans-serif" font-weight="bold" fill="#334155" text-anchor="middle">2.000 mL</text>
          </g>
          <!-- Seta -->
          <text x="210" y="110" font-size="28" fill="#94a3b8">→</text>
          <!-- Copo 250 mL -->
          <g transform="translate(260, 60)">
            <polygon points="5,0 45,0 38,90 12,90" fill="#fef08a" stroke="#ca8a04" stroke-width="2.5"/>
            <text x="25" y="55" font-size="11" font-family="sans-serif" font-weight="bold" fill="#854d0e" text-anchor="middle">250 mL</text>
            <text x="25" y="115" font-size="11" font-family="sans-serif" font-weight="bold" fill="#334155" text-anchor="middle">Copo</text>
          </g>
        </svg>`,
      };
    }
  }

  // --- Matemática: Números e Operações / Tratamento da Informação ---
  if (theme === "Números e Operações") {
    // Fração de pizza ou QVL
    return {
      id: "mat_fracao",
      caption: `Figura 1: Representação gráfica da fração (partes tomadas do todo).`,
      svg: `<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <rect width="400" height="200" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="2"/>
        <g transform="translate(130, 25)">
          <circle cx="70" cy="70" r="65" fill="#fef3c7" stroke="#d97706" stroke-width="3"/>
          <!-- Metade pintada -->
          <path d="M 70 5 A 65 65 0 0 1 70 135 Z" fill="#fb923c" opacity="0.85"/>
          <line x1="70" y1="5" x2="70" y2="135" stroke="#b45309" stroke-width="2.5"/>
          <line x1="5" y1="70" x2="135" y2="70" stroke="#b45309" stroke-width="2"/>
          <line x1="24" y1="24" x2="116" y2="116" stroke="#b45309" stroke-width="1.5" stroke-dasharray="3 3"/>
          <line x1="116" y1="24" x2="24" y2="116" stroke="#b45309" stroke-width="1.5" stroke-dasharray="3 3"/>
        </g>
        <g transform="translate(280, 75)">
          <text x="0" y="20" font-size="28" font-family="sans-serif" font-weight="extrabold" fill="#ea580c">1</text>
          <line x1="-5" y1="27" x2="20" y2="27" stroke="#ea580c" stroke-width="3"/>
          <text x="0" y="55" font-size="28" font-family="sans-serif" font-weight="extrabold" fill="#ea580c">2</text>
        </g>
      </svg>`,
    };
  }

  // Tratamento da Informação: Gráfico de Barras Didático
  return {
    id: "mat_grafico",
    caption: "Figura 1: Gráfico de colunas com as preferências esportivas da turma.",
    svg: `<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <rect width="400" height="200" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="2"/>
      <g transform="translate(60, 25)">
        <line x1="40" y1="130" x2="300" y2="130" stroke="#475569" stroke-width="2"/>
        <line x1="40" y1="130" x2="40" y2="10" stroke="#475569" stroke-width="2"/>
        <!-- Linhas de grade -->
        <line x1="40" y1="90" x2="300" y2="90" stroke="#e2e8f0" stroke-dasharray="3 3"/>
        <line x1="40" y1="50" x2="300" y2="50" stroke="#e2e8f0" stroke-dasharray="3 3"/>
        <line x1="40" y1="10" x2="300" y2="10" stroke="#e2e8f0" stroke-dasharray="3 3"/>
        <!-- Escala Y -->
        <text x="30" y="94" font-size="10" fill="#64748b" text-anchor="end">10</text>
        <text x="30" y="54" font-size="10" fill="#64748b" text-anchor="end">20</text>
        <text x="30" y="14" font-size="10" fill="#64748b" text-anchor="end">30</text>
        <!-- Colunas -->
        <rect x="75" y="40" width="45" height="90" rx="4" fill="#2563eb"/>
        <text x="97" y="32" font-size="11" font-weight="bold" fill="#2563eb" text-anchor="middle">24</text>
        <text x="97" y="148" font-size="11" font-weight="semibold" fill="#1e293b" text-anchor="middle">Futebol</text>

        <rect x="155" y="75" width="45" height="55" rx="4" fill="#0d9488"/>
        <text x="177" y="67" font-size="11" font-weight="bold" fill="#0d9488" text-anchor="middle">14</text>
        <text x="177" y="148" font-size="11" font-weight="semibold" fill="#1e293b" text-anchor="middle">Vôlei</text>

        <rect x="235" y="90" width="45" height="40" rx="4" fill="#f59e0b"/>
        <text x="257" y="82" font-size="11" font-weight="bold" fill="#f59e0b" text-anchor="middle">10</text>
        <text x="257" y="148" font-size="11" font-weight="semibold" fill="#1e293b" text-anchor="middle">Natação</text>
      </g>
    </svg>`,
  };
}

// -------------------------------------------------------------
// Ilustrações para Slides de Apresentação
// -------------------------------------------------------------

export function getSlideIllustration(
  slideIndex: number,
  theme: string,
  comp: "LP" | "MT",
  errRate: number
): VisualImage {
  switch (slideIndex) {
    case 0:
      // Capa: Emblema moderno do SAEB / IDEB com tema
      return {
        id: "slide_capa",
        caption: "Plano de Intervenção Pedagógica SAEB",
        svg: `<svg viewBox="0 0 320 220" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <defs>
            <linearGradient id="coverEmblem" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#3b82f6"/>
              <stop offset="100%" stop-color="#1d4ed8"/>
            </linearGradient>
          </defs>
          <rect width="320" height="220" rx="16" fill="#f0fdf4" stroke="#bbf7d0" stroke-width="1.5"/>
          <circle cx="160" cy="95" r="55" fill="url(#coverEmblem)" opacity="0.95"/>
          <!-- Capelo de formatura -->
          <polygon points="160,65 120,85 160,105 200,85" fill="#ffffff"/>
          <polygon points="160,105 135,92 135,115 160,126 185,115 185,92" fill="#e2e8f0"/>
          <line x1="120" y1="85" x2="115" y2="110" stroke="#fcd34d" stroke-width="3"/>
          <circle cx="115" cy="112" r="3" fill="#fcd34d"/>
          <!-- Badge -->
          <rect x="60" y="165" width="200" height="30" rx="8" fill="#1e293b"/>
          <text x="160" y="185" font-size="12" font-family="sans-serif" font-weight="bold" fill="#38bdf8" text-anchor="middle">RECUPERAÇÃO DIRECIONADA</text>
        </svg>`,
      };

    case 1:
      // Diagnóstico: Medidor / Velocímetro de Erro vs Meta
      return {
        id: "slide_diag",
        caption: "Taxa de erro atual e meta de proficiência",
        svg: `<svg viewBox="0 0 320 220" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <rect width="320" height="220" rx="16" fill="#fff1f2" stroke="#fecdd3" stroke-width="1.5"/>
          <text x="160" y="32" font-size="12" font-family="sans-serif" font-weight="bold" fill="#9f1239" text-anchor="middle">TERMÔMETRO DA TURMA</text>
          <!-- Gauge semicircular -->
          <g transform="translate(160, 130)">
            <path d="M -90 0 A 90 90 0 0 1 90 0" fill="none" stroke="#e2e8f0" stroke-width="20" stroke-linecap="round"/>
            <!-- Zona de Alerta (vermelho/laranja) -->
            <path d="M -90 0 A 90 90 0 0 1 10 -89" fill="none" stroke="#ef4444" stroke-width="20" stroke-linecap="round"/>
            <!-- Zona de Meta (verde) -->
            <path d="M 30 -85 A 90 90 0 0 1 90 0" fill="none" stroke="#10b981" stroke-width="20" stroke-linecap="round"/>
            <!-- Agulha -->
            <line x1="0" y1="0" x2="-45" y2="-55" stroke="#1e293b" stroke-width="4" stroke-linecap="round"/>
            <circle cx="0" cy="0" r="10" fill="#1e293b"/>
            <!-- Rótulo do valor -->
            <text x="0" y="25" font-size="22" font-family="sans-serif" font-weight="extrabold" fill="#be123c" text-anchor="middle">${errRate.toFixed(0)}% Erro</text>
            <text x="0" y="44" font-size="10" font-family="sans-serif" font-weight="semibold" fill="#64748b" text-anchor="middle">Meta da aula: 70% acertos</text>
          </g>
        </svg>`,
      };

    case 2:
      // Conceito-chave: Mapa mental ou diagrama explicativo
      return {
        id: "slide_conceito",
        caption: "Organização conceitual da habilidade",
        svg: `<svg viewBox="0 0 320 220" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <rect width="320" height="220" rx="16" fill="#eff6ff" stroke="#bfdbfe" stroke-width="1.5"/>
          <!-- Caixa Central -->
          <rect x="90" y="25" width="140" height="42" rx="8" fill="#2563eb"/>
          <text x="160" y="51" font-size="13" font-family="sans-serif" font-weight="bold" fill="#ffffff" text-anchor="middle">CONCEITO-CHAVE</text>
          <!-- Setas para 2 pilares -->
          <line x1="125" y1="67" x2="70" y2="105" stroke="#3b82f6" stroke-width="2"/>
          <line x1="195" y1="67" x2="250" y2="105" stroke="#3b82f6" stroke-width="2"/>
          <!-- Pilar 1 -->
          <rect x="15" y="105" width="130" height="75" rx="8" fill="#ffffff" stroke="#93c5fd" stroke-width="2"/>
          <text x="80" y="130" font-size="12" font-family="sans-serif" font-weight="bold" fill="#1e40af" text-anchor="middle">1. Identificar</text>
          <text x="80" y="150" font-size="9.5" font-family="sans-serif" fill="#475569" text-anchor="middle">Propriedades</text>
          <text x="80" y="165" font-size="9.5" font-family="sans-serif" fill="#475569" text-anchor="middle">e padrões no texto</text>
          <!-- Pilar 2 -->
          <rect x="175" y="105" width="130" height="75" rx="8" fill="#ffffff" stroke="#93c5fd" stroke-width="2"/>
          <text x="240" y="130" font-size="12" font-family="sans-serif" font-weight="bold" fill="#1e40af" text-anchor="middle">2. Operar / Concluir</text>
          <text x="240" y="150" font-size="9.5" font-family="sans-serif" fill="#475569" text-anchor="middle">Eliminar distratores</text>
          <text x="240" y="165" font-size="9.5" font-family="sans-serif" fill="#475569" text-anchor="middle">e justificar escolha</text>
        </svg>`,
      };

    case 3:
      // Exemplo Resolvido: Passo a passo visual
      return {
        id: "slide_exemplo",
        caption: "Resolução orientada passo a passo",
        svg: `<svg viewBox="0 0 320 220" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <rect width="320" height="220" rx="16" fill="#f0fdfa" stroke="#99f6e4" stroke-width="1.5"/>
          <!-- Etapa 1 -->
          <rect x="25" y="25" width="270" height="42" rx="8" fill="#ffffff" stroke="#14b8a6" stroke-width="2"/>
          <circle cx="50" cy="46" r="13" fill="#14b8a6"/>
          <text x="50" y="51" font-size="12" font-family="sans-serif" font-weight="bold" fill="#ffffff" text-anchor="middle">1</text>
          <text x="75" y="44" font-size="11" font-family="sans-serif" font-weight="bold" fill="#0f766e">Leitura e Sublinhado</text>
          <text x="75" y="58" font-size="9" font-family="sans-serif" fill="#64748b">Localizar os dados centrais do enunciado</text>
          <!-- Etapa 2 -->
          <rect x="25" y="80" width="270" height="42" rx="8" fill="#ffffff" stroke="#14b8a6" stroke-width="2"/>
          <circle cx="50" cy="101" r="13" fill="#14b8a6"/>
          <text x="50" y="106" font-size="12" font-family="sans-serif" font-weight="bold" fill="#ffffff" text-anchor="middle">2</text>
          <text x="75" y="99" font-size="11" font-family="sans-serif" font-weight="bold" fill="#0f766e">Descarte de Pegadinhas</text>
          <text x="75" y="113" font-size="9" font-family="sans-serif" fill="#64748b">Analisar por que os distratores estão errados</text>
          <!-- Etapa 3 -->
          <rect x="25" y="135" width="270" height="42" rx="8" fill="#ffffff" stroke="#059669" stroke-width="2.5"/>
          <circle cx="50" cy="156" r="13" fill="#059669"/>
          <text x="50" y="161" font-size="12" font-family="sans-serif" font-weight="bold" fill="#ffffff" text-anchor="middle">✓</text>
          <text x="75" y="154" font-size="11" font-family="sans-serif" font-weight="bold" fill="#047857">Confirmação da Resposta</text>
          <text x="75" y="168" font-size="9" font-family="sans-serif" fill="#64748b">Gabarito correto fundamentado</text>
        </svg>`,
      };

    case 4:
      // Prática Guiada: Ilustração de estudantes colaborando em duplas
      return {
        id: "slide_duplas",
        caption: "Metodologia ativa: discussão e resolução em pares",
        svg: `<svg viewBox="0 0 320 220" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <rect width="320" height="220" rx="16" fill="#fdf4ff" stroke="#f0abfc" stroke-width="1.5"/>
          <text x="160" y="32" font-size="12" font-family="sans-serif" font-weight="bold" fill="#86198f" text-anchor="middle">TRABALHO COOPERATIVO</text>
          <!-- Estudante 1 -->
          <g transform="translate(60, 65)">
            <circle cx="35" cy="25" r="18" fill="#fcd34d"/>
            <path d="M 15 75 C 15 50 55 50 55 75 Z" fill="#7c3aed"/>
            <!-- Balão de fala 1 -->
            <path d="M 45 10 Q 60 -15 90 -10 Q 110 -5 95 15 Z" fill="#ffffff" stroke="#c084fc" stroke-width="1.5"/>
            <text x="70" y="5" font-size="10" font-family="sans-serif" font-weight="bold" fill="#7c3aed">Por que?</text>
          </g>
          <!-- Estudante 2 -->
          <g transform="translate(180, 65)">
            <circle cx="35" cy="25" r="18" fill="#fcd34d"/>
            <path d="M 15 75 C 15 50 55 50 55 75 Z" fill="#2563eb"/>
            <!-- Balão de fala 2 -->
            <path d="M 25 10 Q 10 -15 -20 -10 Q -40 -5 -25 15 Z" fill="#ffffff" stroke="#93c5fd" stroke-width="1.5"/>
            <text x="-15" y="5" font-size="10" font-family="sans-serif" font-weight="bold" fill="#2563eb">Veja aqui!</text>
          </g>
          <!-- Mesa e caderno compartilhado -->
          <rect x="70" y="145" width="180" height="40" rx="6" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="2"/>
          <rect x="130" y="152" width="60" height="26" rx="3" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>
          <line x1="160" y1="152" x2="160" y2="178" stroke="#cbd5e1" stroke-width="1.5"/>
        </svg>`,
      };

    default:
      // Fecho / Verificação Rápida: Selo de Vitória / Meta
      return {
        id: "slide_fecho",
        caption: "Consolidação e avaliação formativa imediata",
        svg: `<svg viewBox="0 0 320 220" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <rect width="320" height="220" rx="16" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5"/>
          <!-- Troféu / Conquista -->
          <g transform="translate(125, 30)">
            <path d="M 15 20 L 55 20 L 50 70 Q 35 85 20 70 Z" fill="#fde047" stroke="#ca8a04" stroke-width="2"/>
            <!-- Alças do troféu -->
            <path d="M 15 30 Q -5 40 15 55" fill="none" stroke="#ca8a04" stroke-width="3"/>
            <path d="M 55 30 Q 75 40 55 55" fill="none" stroke="#ca8a04" stroke-width="3"/>
            <rect x="30" y="80" width="10" height="20" fill="#ca8a04"/>
            <rect x="20" y="100" width="30" height="15" rx="3" fill="#475569"/>
            <circle cx="35" cy="45" r="8" fill="#ca8a04"/>
            <text x="35" y="49" font-size="10" font-family="sans-serif" font-weight="bold" fill="#ffffff" text-anchor="middle">★</text>
          </g>
          <!-- Checklist -->
          <g transform="translate(60, 160)">
            <rect x="0" y="0" width="200" height="36" rx="8" fill="#ecfdf5" stroke="#10b981" stroke-width="1.5"/>
            <circle cx="22" cy="18" r="8" fill="#10b981"/>
            <text x="22" y="22" font-size="10" font-weight="bold" fill="#ffffff" text-anchor="middle">✓</text>
            <text x="40" y="22" font-size="11" font-family="sans-serif" font-weight="bold" fill="#065f46">Diagnóstico Completo</text>
          </g>
        </svg>`,
      };
  }
}
