// Gerador de conteúdo pedagógico (simulação de IA — baseado em templates paramétricos)
import { errorRate, type Descriptor, type SchoolId } from "./data";
import {
  getQuestionIllustration,
  getSlideIllustration,
  type VisualImage,
} from "./illustrations";

export interface Question {
  enunciado: string;
  texto?: string;
  alternativas: string[];
  gabarito: number; // índice
  imagem?: VisualImage;
}

const LETTERS = ["A", "B", "C", "D"];
export const letter = (i: number) => LETTERS[i];

function build(correct: string, wrong: string[], seed: number): { alternativas: string[]; gabarito: number } {
  const opts = [correct, ...wrong.slice(0, 3)];
  const pos = seed % 4;
  const arr = opts.slice(1);
  arr.splice(pos, 0, correct);
  return { alternativas: arr, gabarito: pos };
}

const POLY: Record<number, string> = { 4: "quadrado", 5: "pentágono", 6: "hexágono", 7: "heptágono", 8: "octógono" };

function mathQuestions(d: Descriptor): Question[] {
  const n = d.n;
  const a = (n % 5) + 3;
  const b = (n % 4) + 2;
  const q = (
    enunciado: string,
    correct: string,
    wrong: string[],
    idx: number,
    extra?: Partial<Question>
  ): Question => ({
    enunciado,
    ...build(correct, wrong, n + enunciado.length),
    imagem: getQuestionIllustration("MT", d.theme, idx, { a, b }),
    ...extra,
  });

  if (d.theme === "Espaço e Forma") {
    return [
      q(`Observe a figura abaixo. Ela possui ${a + 1} lados iguais e ${a + 1} ângulos iguais. Qual é o nome dessa figura plana?`, POLY[a + 1], Object.values(POLY).filter((p) => p !== POLY[a + 1]), 0),
      q("Observe a representação da caixa em forma de cubo. Quantas faces, arestas e vértices ela possui, respectivamente?", "6, 12 e 8", ["4, 6 e 4", "6, 8 e 12", "8, 12 e 6"], 1),
      q(`Na malha quadriculada abaixo, o ponto A está em (${b}, ${a}). Se ele se deslocar ${b} unidades para a direita, qual será a sua nova coordenada?`, `(${2 * b}, ${a})`, [`(${b}, ${a + b})`, `(${b}, ${2 * a})`, `(${a}, ${2 * b})`], 2),
      q("Qual das figuras abaixo NÃO tem todos os lados com a mesma medida de comprimento?", "Retângulo", ["Quadrado", "Losango", "Triângulo equilátero"], 3),
      q("Observe o ângulo demarcado na figura. Um ângulo reto mede exatamente:", "90°", ["45°", "180°", "60°"], 4),
    ];
  }

  if (d.theme === "Grandezas e Medidas") {
    const L = a + 2, W = b + 2;
    return [
      q(`Observe a planta da sala retangular ilustrada abaixo com ${L} m por ${W} m. Qual é a área total do piso dessa sala?`, `${L * W} m²`, [`${2 * (L + W)} m²`, `${L + W} m²`, `${L * W + L} m²`], 0),
      q(`Qual é o perímetro (comprimento do contorno) de um terreno retangular com ${L} m de comprimento e ${W} m de largura?`, `${2 * (L + W)} m`, [`${L * W} m`, `${L + W} m`, `${2 * (L + W) + 2} m`], 1),
      q(`Luana comprou ${b} cadernos de R$ ${a + 3},00 cada e pagou com uma nota de R$ 100,00. Qual foi o valor recebido de troco?`, `R$ ${100 - b * (a + 3)},00`, [`R$ ${b * (a + 3)},00`, `R$ ${100 - b * (a + 3) + 5},00`, `R$ ${100 - b * (a + 3) - 5},00`], 2),
      q("Quantos minutos há no intervalo de tempo de 2 horas e meia?", "150 minutos", ["120 minutos", "130 minutos", "180 minutos"], 3),
      q("Veja a jarra de 2 litros de suco ilustrada abaixo. Quantos copos de 250 mL podem ser servidos com todo o suco dessa jarra?", "8 copos", ["4 copos", "6 copos", "10 copos"], 4),
    ];
  }

  if (d.theme === "Números e Operações") {
    const d3 = (a + b) % 10;
    const num = a * 100 + b * 10 + d3;
    const tot = a * 40 + b * 5 + a * 30;
    return [
      q(`No número ${num}, qual é o valor posicional do algarismo ${b}?`, `${b * 10}`, [`${b}`, `${b * 100}`, `${b * 1000}`], 0),
      q(`Uma escola municipal atende ${a * 40 + b * 5} alunos no turno da manhã e ${a * 30} no turno da tarde. Quantos alunos estudam ao todo nessa escola?`, `${tot}`, [`${tot + 10}`, `${tot - 10}`, `${tot + 100}`], 1),
      q(`Observe a figura circular dividida em partes iguais. Que fração equivalente representa a parte colorida em destaque?`, "1/2", ["1/3", "2/3", "1/4"], 2),
      q(`Qual sentença matemática resolve o seguinte problema: "${b} caixas com ${a + 4} lápis cada. Quantos lápis há no total?"`, `${b} × ${a + 4} = ${b * (a + 4)}`, [`${b} + ${a + 4} = ${b + a + 4}`, `${a + 4} − ${b} = ${a + 4 - b}`, `${b * (a + 4)} ÷ ${b} = ${a + 4}`], 3),
      q("Qual dos números abaixo possui o maior valor numérico?", "4 807", ["4 780", "4 078", "4 708"], 4),
    ];
  }

  const v = [a * 3, b * 4, a + b];
  const names = ["futebol", "vôlei", "natação"];
  const top = names[v.indexOf(Math.max(...v))];
  const sum = v.reduce((x, y) => x + y, 0);
  const x = a + 4;
  return [
    q(`O gráfico de colunas abaixo mostra a preferência esportiva dos alunos. De acordo com o gráfico, qual esporte é o mais votado?`, top, names.filter((s) => s !== top).concat(["basquete"]), 0),
    q(`Analisando o gráfico da pesquisa de esportes, quantos alunos participaram da entrevista no total?`, `${sum}`, [`${sum + 3}`, `${sum - 3}`, `${sum + 10}`], 1),
    q(`As notas obtidas por Pedro em três avaliações foram ${x}, ${x + 2} e ${x + 4}. Qual é a média aritmética das notas dele?`, `${x + 2}`, [`${x}`, `${x + 4}`, `${x + 6}`], 2),
    q("Em um gráfico de colunas estatístico, a coluna mais alta indica necessariamente:", "o maior valor numérico registrado na categoria", ["o menor valor apurado", "a média aritmética", "o número de categorias analisadas"], 3),
    q("Ao lançar um dado cúbico comum de 6 faces numeradas de 1 a 6, qual é a chance teórica de sair o número 6?", "1 em 6", ["1 em 2", "1 em 3", "6 em 6"], 4),
  ];
}

const TEXTS = [
  {
    t: "No Marajó, o búfalo é parte da vida das famílias. Ele ajuda no transporte, fornece o leite usado no famoso queijo do Marajó e até participa do policiamento em algumas fazendas. Mesmo sendo pesado, o animal nada com facilidade pelos rios e campos alagados.",
    q: [
      ["Segundo o texto e a ilustração, qual produto alimentício típico é feito com o leite do búfalo?", "Queijo do Marajó", ["Manteiga", "Doce de leite", "Iogurte"]],
      ["A expressão “parte da vida das famílias” indica que o búfalo:", "é importante e presente no dia a dia da comunidade", ["vive exclusivamente dentro das casas", "é apenas um animal muito pesado", "só serve para o transporte escolar"]],
      ["O tema central apresentado no texto e na imagem é:", "a relevância cultural e econômica do búfalo no Marajó", ["a técnica de pesca artesanal nos rios", "o manejo de gado em grandes fazendas", "o queijo industrializado de outras regiões"]],
      ["Esse texto foi escrito com o objetivo comunicativo principal de:", "informar o leitor sobre a realidade marajoara", ["convencer o leitor a comprar queijo", "divertir o público com uma anedota", "ensinar uma receita passo a passo"]],
    ],
  },
  {
    t: "Quando a maré do Rio Paracauari sobe, as crianças da Matinha vão de canoa para a escola. Dona Rita, a professora, espera na ponte com um sorriso e uma toalha. “Quem chega molhado chega com vontade de aprender”, diz ela.",
    q: [
      ["De acordo com a narrativa e a ilustração, como as crianças se deslocam para a escola nos dias de maré alta?", "De canoa pelo rio", ["A pé pela estrada", "De bicicleta", "De ônibus escolar"]],
      ["Pela fala acolhedora da professora, compreende-se que ela considera os alunos molhados:", "esforçados e dedicados aos estudos", ["desobedientes com as regras", "atrasados para o início da aula", "descuidados com a saúde"]],
      ["O texto aborda prioritariamente:", "a rotina desafiadora de ida à escola pelas águas do Marajó", ["uma enchente catastrófica na cidade", "o trabalho diário de um barqueiro", "um treinamento de natação infantil"]],
      ["Esse trecho narrativo tem como finalidade primordial:", "relatar poeticamente uma experiência real do cotidiano escolar ribeirinho", ["impor uma ordem aos moradores", "anunciar a realização de uma festa local", "explicar normas de trânsito fluvial"]],
    ],
  },
  {
    t: "AVISO — A biblioteca da escola funcionará em novo horário. A partir de segunda-feira, abrirá das 8h às 11h e das 14h às 17h. Os livros emprestados devem ser devolvidos em até 15 dias.",
    q: [
      ["Conforme o cartaz afixado no mural, em qual horário a biblioteca estará aberta no período da tarde?", "Das 14h às 17h", ["Das 8h às 11h", "Das 13h às 16h", "Das 15h às 18h"]],
      ["Quem retirar um livro emprestado no balcão de atendimento deve:", "devolvê-lo na biblioteca no prazo de até 15 dias", ["comprar o exemplar retirado", "devolvê-lo impreterivelmente no mesmo dia", "conservá-lo até o encerramento do ano letivo"]],
      ["O objetivo principal desse aviso é informar a comunidade escolar sobre:", "a atualização do horário de atendimento da biblioteca", ["a realização de um concurso de leitura", "a chegada de novas obras literárias", "o calendário geral das provas bimestrais"]],
      ["Considerando o suporte e a linguagem empregada, o gênero textual e sua finalidade são:", "aviso — transmitir uma comunicação oficial e prática", ["poema — expressar emoções profundas", "notícia jornalística — relatar um fato policial", "receita culinária — instruir o preparo de um prato"]],
    ],
  },
];

function lpQuestions(d: Descriptor): { texto: string; qs: Question[] } {
  const textIdx = d.n % 3;
  const T = TEXTS[textIdx];
  const ordem = d.n <= 2 ? 0 : d.n <= 4 ? 1 : d.n === 6 ? 2 : d.n === 12 ? 3 : d.n % 4;
  const idx = [ordem, ...[0, 1, 2, 3].filter((i) => i !== ordem)];
  const qs = idx.map((i, k) => {
    const [enun, c, w] = T.q[i] as [string, string, string[]];
    return {
      enunciado: enun,
      ...build(c, w, d.n + k),
      imagem: k === 0 ? getQuestionIllustration("LP", d.theme, k, { textIndex: textIdx }) : undefined,
    };
  });
  return { texto: T.t, qs };
}

export function genSimulado(d: Descriptor): { questoes: Question[]; texto?: string } {
  if (d.comp === "MT") return { questoes: mathQuestions(d) };
  const r = lpQuestions(d);
  return { questoes: r.qs, texto: r.texto };
}

// ---------- Slides ----------
export interface Slide {
  titulo: string;
  tipo: "capa" | "conteudo" | "exercicio" | "fecho";
  linhas: string[];
  imagem?: VisualImage;
}

const CONCEITO: Record<string, string[]> = {
  "Espaço e Forma": [
    "Figuras geométricas são reconhecidas por propriedades: número de lados, ângulos, faces, arestas e vértices.",
    "Observe, compare e classifique: o que permanece constante? O que se transforma?",
    "Utilize malhas quadriculadas e sistemas de eixos para localização espacial e translações.",
  ],
  "Grandezas e Medidas": [
    "Medir consiste em comparar uma grandeza com uma unidade padrão (metros, litros, gramas, horas, reais).",
    "Perímetro corresponde à soma do contorno exterior; Área expressa a superfície interna ocupada.",
    "Sempre verifique e iguale as unidades de medida antes de efetuar cálculos.",
  ],
  "Números e Operações": [
    "O valor relativo de cada algarismo é determinado por sua posição (unidade, dezena, centena, milhar).",
    "Selecione a operação pela situação-problema: juntar (+), subtrair (−), repetir parcelas (×), repartir (÷).",
    "Frações equivalentes e decimais representam a mesma porção quantitativa em relação ao todo.",
  ],
  "Tratamento da Informação": [
    "Faça a leitura atenta do título, das escalas nos eixos e das legendas antes de tirar conclusões.",
    "A média pondera a distribuição equilibrada de todos os dados do conjunto.",
    "A probabilidade quantifica a razão entre casos favoráveis e o total de casos possíveis.",
  ],
  "Procedimentos de Leitura": [
    "Faça uma prévia leitura do comando da questão para orientar a busca no texto.",
    "Diferencie fatos explícitos (expressos nas linhas) de implícitos (subentendidos nas entrelinhas).",
    "Sublinhe pistas textuais e valide cada alternativa com evidências do próprio texto.",
  ],
  "Compreensão e Coerência": [
    "O tema sintetiza o assunto principal; a ideia central é o posicionamento ou núcleo da mensagem.",
    "Identifique relações de causa e consequência: por que aconteceu? Qual foi o efeito?",
    "Distinga com clareza o que é fato comprovável do que expressa opinião pessoal.",
  ],
  "Gênero e Intertextualidade": [
    "Cada gênero discursivo cumpre uma função social com estrutura e linguagem específicas.",
    "Fique atento aos elementos visuais, títulos, assinaturas e diagramação.",
    "Os textos dialogam entre si construindo novos sentidos por intertextualidade.",
  ],
  "Recursos Linguísticos": [
    "A pontuação expressiva e os conectivos articulam a coesão e o ritmo da leitura.",
    "Recursos como ironia, metáfora e sentido figurado ampliam a mensagem.",
    "O registro formal ou coloquial se adapta ao contexto e aos interlocutores.",
  ],
};

export function genSlides(d: Descriptor, school: SchoolId, ex?: Question): Slide[] {
  const err = errorRate(school, d);
  const comp = d.comp === "LP" ? "Língua Portuguesa" : "Matemática";
  const concept = CONCEITO[d.theme] ?? CONCEITO["Espaço e Forma"];
  const exemplo = ex ?? genSimulado(d).questoes[0];

  const slidesData: { titulo: string; tipo: "capa" | "conteudo" | "exercicio" | "fecho"; linhas: string[] }[] = [
    {
      titulo: `${d.id.replace("-", " ")}: ${d.name}`,
      tipo: "capa",
      linhas: [`Aula de Recomposição · ${comp}`, `Eixo Temático: ${d.theme}`, "Material estruturado por evidências com base no SAEB"],
    },
    {
      titulo: "Diagnóstico e Meta da Turma",
      tipo: "conteudo",
      linhas: [
        `Taxa de erro diagnosticada: ${err.toFixed(0)}% nesta unidade escolar.`,
        "Objetivo pedagógico: consolidar a habilidade base e ascender de nível SAEB.",
        "Meta de proficiência da aula: alcançar 70% de acerto nas atividades propostas.",
      ],
    },
    {
      titulo: "Conceito Estratégico",
      tipo: "conteudo",
      linhas: concept,
    },
    {
      titulo: "Exemplo Prático Resolvido",
      tipo: "exercicio",
      linhas: [
        exemplo.texto ? `Texto-base: "${exemplo.texto.slice(0, 90)}..."` : "",
        exemplo.enunciado,
        `Gabarito comentado: Alternativa ${letter(exemplo.gabarito)}) ${exemplo.alternativas[exemplo.gabarito]}`,
      ].filter(Boolean),
    },
    {
      titulo: "Prática Ativa em Duplas",
      tipo: "exercicio",
      linhas: [
        "1. Leiam a questão em conjunto e sublinhem os termos decisivos.",
        "2. Identifiquem e descartem dois distratores explicando o motivo do erro.",
        "3. Debatam o gabarito final e registrem a justificativa no caderno.",
      ],
    },
    {
      titulo: "Avaliação Formativa e Fecho",
      tipo: "fecho",
      linhas: [
        "Aplique as 5 questões do simulado direcionado (tempo sugerido: 12 min).",
        "Tabule os acertos individuais para mapear os estudantes que necessitam de apoio.",
        "Estudantes com acerto < 60%: formar grupos de monitoria na aula seguinte.",
      ],
    },
  ];

  return slidesData.map((s, idx) => ({
    ...s,
    imagem: getSlideIllustration(idx, d.theme, d.comp, err),
  }));
}
