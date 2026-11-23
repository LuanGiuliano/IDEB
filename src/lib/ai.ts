// Gerador de conteúdo pedagógico (simulação de IA — baseado em templates paramétricos)
import { errorRate, type Descriptor, type SchoolId } from "./data";

export interface Question {
  enunciado: string;
  texto?: string;
  alternativas: string[];
  gabarito: number; // índice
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
  const q = (enunciado: string, correct: string, wrong: string[], extra?: Partial<Question>): Question => ({
    enunciado,
    ...build(correct, wrong, n + enunciado.length),
    ...extra,
  });
  if (d.theme === "Espaço e Forma")
    return [
      q(`Uma figura plana tem ${a + 1} lados iguais e ${a + 1} ângulos iguais. Qual é o nome dessa figura?`, POLY[a + 1], Object.values(POLY).filter((p) => p !== POLY[a + 1])),
      q("Uma caixa em forma de cubo tem quantas faces, arestas e vértices, respectivamente?", "6, 12 e 8", ["4, 6 e 4", "6, 8 e 12", "8, 12 e 6"]),
      q(`Em uma malha quadriculada, o ponto A está em (${b}, ${a}). Se ele se deslocar ${b} unidades para a direita, onde ficará?`, `(${2 * b}, ${a})`, [`(${b}, ${a + b})`, `(${b}, ${2 * a})`, `(${a}, ${2 * b})`]),
      q("Qual figura NÃO tem todos os lados com a mesma medida?", "Retângulo", ["Quadrado", "Losango", "Triângulo equilátero"]),
      q("Um ângulo reto mede:", "90°", ["45°", "180°", "60°"]),
    ];
  if (d.theme === "Grandezas e Medidas") {
    const L = a + 2, W = b + 2;
    return [
      q(`Uma sala retangular mede ${L} m por ${W} m. Qual é a área do piso dessa sala?`, `${L * W} m²`, [`${2 * (L + W)} m²`, `${L + W} m²`, `${L * W + L} m²`]),
      q(`Qual é o perímetro de um terreno retangular de ${L} m por ${W} m?`, `${2 * (L + W)} m`, [`${L * W} m`, `${L + W} m`, `${2 * (L + W) + 2} m`]),
      q(`Luana comprou ${b} cadernos de R$ ${a + 3},00 cada e pagou com uma nota de R$ 100,00. Qual foi o troco?`, `R$ ${100 - b * (a + 3)},00`, [`R$ ${b * (a + 3)},00`, `R$ ${100 - b * (a + 3) + 5},00`, `R$ ${100 - b * (a + 3) - 5},00`]),
      q("Quantos minutos há em 2 horas e meia?", "150 minutos", ["120 minutos", "130 minutos", "180 minutos"]),
      q("Uma garrafa tem 2 litros de suco. Quantos copos de 250 mL podem ser servidos?", "8 copos", ["4 copos", "6 copos", "10 copos"]),
    ];
  }
  if (d.theme === "Números e Operações") {
    const d3 = (a + b) % 10;
    const num = a * 100 + b * 10 + d3;
    const tot = a * 40 + b * 5 + a * 30;
    return [
      q(`No número ${num}, qual é o valor do algarismo ${b}?`, `${b * 10}`, [`${b}`, `${b * 100}`, `${b * 1000}`]),
      q(`Uma escola tem ${a * 40 + b * 5} alunos pela manhã e ${a * 30} à tarde. Quantos alunos estudam nessa escola?`, `${tot}`, [`${tot + 10}`, `${tot - 10}`, `${tot + 100}`]),
      q(`Uma pizza foi dividida em ${2 * a} partes iguais e Ana comeu ${a} delas. Que fração equivalente representa o que ela comeu?`, "1/2", ["1/3", "2/3", "1/4"]),
      q(`Qual operação resolve: "${b} caixas com ${a + 4} lápis cada. Quantos lápis ao todo?"`, `${b} × ${a + 4} = ${b * (a + 4)}`, [`${b} + ${a + 4} = ${b + a + 4}`, `${a + 4} − ${b} = ${a + 4 - b}`, `${b * (a + 4)} ÷ ${b} = ${a + 4}`]),
      q("Qual número é maior?", "4 807", ["4 780", "4 078", "4 708"]),
    ];
  }
  const v = [a * 3, b * 4, a + b];
  const names = ["futebol", "vôlei", "natação"];
  const top = names[v.indexOf(Math.max(...v))];
  const sum = v.reduce((x, y) => x + y, 0);
  const x = a + 4;
  return [
    q(`Em uma pesquisa, ${v[0]} alunos preferem futebol, ${v[1]} vôlei e ${v[2]} natação. Qual esporte é o mais escolhido?`, top, names.filter((s) => s !== top).concat(["basquete"])),
    q(`Na pesquisa acima, quantos alunos foram entrevistados no total?`, `${sum}`, [`${sum + 3}`, `${sum - 3}`, `${sum + 10}`]),
    q(`As notas de Pedro foram ${x}, ${x + 2} e ${x + 4}. Qual é a média?`, `${x + 2}`, [`${x}`, `${x + 4}`, `${x + 6}`]),
    q("Em um gráfico de barras, a barra mais alta representa:", "o maior valor da categoria", ["o menor valor", "a média", "o total de categorias"]),
    q("Ao lançar um dado comum, qual a chance de sair o número 6?", "1 em 6", ["1 em 2", "1 em 3", "6 em 6"]),
  ];
}

const TEXTS = [
  {
    t: "No Marajó, o búfalo é parte da vida das famílias. Ele ajuda no transporte, fornece o leite usado no famoso queijo do Marajó e até participa do policiamento em algumas fazendas. Mesmo sendo pesado, o animal nada com facilidade pelos rios e campos alagados.",
    q: [
      ["Segundo o texto, qual produto é feito com o leite do búfalo?", "Queijo do Marajó", ["Manteiga", "Doce de leite", "Iogurte"]],
      ["A expressão “parte da vida das famílias” indica que o búfalo:", "é importante no dia a dia", ["vive dentro das casas", "é muito pesado", "só serve para o transporte"]],
      ["O tema central do texto é:", "a importância do búfalo no Marajó", ["a pesca nos rios", "as fazendas de gado", "o queijo industrializado"]],
      ["Esse texto foi escrito principalmente para:", "informar o leitor", ["convencer o leitor a comprar", "divertir com uma piada", "ensinar uma receita"]],
    ],
  },
  {
    t: "Quando a maré do Rio Paracauari sobe, as crianças da Matinha vão de canoa para a escola. Dona Rita, a professora, espera na ponte com um sorriso e uma toalha. “Quem chega molhado chega com vontade de aprender”, diz ela.",
    q: [
      ["Como as crianças chegam à escola quando a maré sobe?", "De canoa", ["A pé", "De bicicleta", "De ônibus"]],
      ["Pela fala da professora, entende-se que ela considera os alunos molhados:", "esforçados", ["desobedientes", "atrasados", "doentes"]],
      ["O texto trata principalmente de:", "a chegada à escola em dia de maré alta", ["uma enchente na cidade", "a rotina de um barqueiro", "uma aula de natação"]],
      ["O trecho tem como finalidade:", "contar uma situação do cotidiano", ["dar uma ordem", "anunciar um evento", "explicar uma regra"]],
    ],
  },
  {
    t: "AVISO — A biblioteca da escola funcionará em novo horário. A partir de segunda-feira, abrirá das 8h às 11h e das 14h às 17h. Os livros emprestados devem ser devolvidos em até 15 dias.",
    q: [
      ["Em qual horário a biblioteca abre à tarde?", "Das 14h às 17h", ["Das 8h às 11h", "Das 13h às 16h", "Das 15h às 18h"]],
      ["Quem pegar um livro emprestado deve:", "devolvê-lo em até 15 dias", ["comprá-lo", "devolvê-lo no mesmo dia", "guardá-lo até o fim do ano"]],
      ["O aviso informa sobre:", "o novo horário da biblioteca", ["um concurso de leitura", "a compra de livros novos", "o calendário de provas"]],
      ["O gênero do texto e sua finalidade são:", "aviso — comunicar informações", ["poema — emocionar", "notícia — relatar um crime", "receita — ensinar a cozinhar"]],
    ],
  },
];

function lpQuestions(d: Descriptor): { texto: string; qs: Question[] } {
  const T = TEXTS[d.n % 3];
  const ordem = d.n <= 2 ? 0 : d.n <= 4 ? 1 : d.n === 6 ? 2 : d.n === 12 ? 3 : d.n % 4;
  const idx = [ordem, ...[0, 1, 2, 3].filter((i) => i !== ordem)];
  const qs = idx.map((i, k) => {
    const [enun, c, w] = T.q[i] as [string, string, string[]];
    return { enunciado: enun, ...build(c, w, d.n + k) };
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
}

const CONCEITO: Record<string, string[]> = {
  "Espaço e Forma": ["Figuras são reconhecidas por propriedades: lados, ângulos, faces, arestas e vértices.", "Observe, nomeie e compare: o que é igual? o que muda?", "Use malhas e mapas para localizar e movimentar pontos."],
  "Grandezas e Medidas": ["Medir é comparar com uma unidade padrão (m, kg, L, h, R$).", "Perímetro = soma dos lados · Área = lado × lado (retângulo).", "Converta unidades antes de operar."],
  "Números e Operações": ["O valor de um algarismo depende da posição: unidade, dezena, centena.", "Escolha a operação pela situação: juntar (+), tirar (−), repetir (×), repartir (÷).", "Frações equivalentes representam a mesma parte do todo."],
  "Tratamento da Informação": ["Leia título, eixos e legenda antes de interpretar tabelas e gráficos.", "Média = soma dos valores ÷ quantidade de valores.", "Probabilidade compara casos favoráveis e casos possíveis."],
  "Procedimentos de Leitura": ["Leia a pergunta primeiro e depois localize o trecho no texto.", "Informação explícita está escrita; implícita precisa ser deduzida.", "Sublinhe palavras-chave e confirme a resposta no texto."],
  "Compreensão e Coerência": ["Tema é o assunto central; ideia principal é o que se diz sobre ele.", "Relação de causa e consequência: por que aconteceu? o que resultou?", "Fato é verificável; opinião expressa um ponto de vista."],
  "Gênero e Intertextualidade": ["Cada gênero tem finalidade, formato e público próprios.", "Reconheça pistas: título, assinatura, estrutura em versos ou parágrafos.", "Textos podem dialogar entre si (retomar ideias ou personagens)."],
  "Recursos Linguísticos": ["Pontuação e conectivos criam sentido e ligam as ideias.", "Metáfora e ironia dizem mais do que as palavras literais.", "A variedade linguística muda conforme o contexto."],
};

export function genSlides(d: Descriptor, school: SchoolId, ex?: Question): Slide[] {
  const err = errorRate(school, d);
  const comp = d.comp === "LP" ? "Língua Portuguesa" : "Matemática";
  const concept = CONCEITO[d.theme];
  const exemplo = ex ?? genSimulado(d).questoes[0];
  return [
    { titulo: `${d.id.replace("-", " ")}: ${d.name}`, tipo: "capa", linhas: [`Aula de recuperação · ${comp}`, `Tema: ${d.theme}`, "Gerado por IA a partir do diagnóstico SAEB"] },
    { titulo: "Por que esta aula?", tipo: "conteudo", linhas: [`${err.toFixed(0)}% de erro neste descritor na unidade analisada.`, "Objetivo: consolidar a habilidade e avançar um nível por vez.", "Meta da aula: 70% de acerto na atividade final."] },
    { titulo: "Conceito-chave", tipo: "conteudo", linhas: concept },
    { titulo: "Exemplo resolvido", tipo: "exercicio", linhas: [exemplo.texto ? `Texto: ${exemplo.texto}` : "", exemplo.enunciado, `Resposta: ${letter(exemplo.gabarito)}) ${exemplo.alternativas[exemplo.gabarito]}`].filter(Boolean) },
    { titulo: "Prática guiada em duplas", tipo: "exercicio", linhas: ["1. Leiam a questão em voz alta.", "2. Eliminem duas alternativas e justifiquem.", "3. Comparem com outra dupla e registrem no caderno."] },
    { titulo: "Verificação rápida", tipo: "fecho", linhas: ["Aplique 5 questões do simulado do descritor (10 min).", "Registre acertos por aluno para planejar o reforço.", "Alunos < 60%: pequenos grupos na próxima aula."] },
  ];
}
