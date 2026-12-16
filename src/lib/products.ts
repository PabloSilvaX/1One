// Catálogo 1ONE Premium: nomes, doses e preços da tabela enviada pelo cliente
// (Imagens/produtos.jpeg, dez/2026). Os nomes foram mantidos exatamente como na
// tabela, a pedido do cliente. Resumos e descrições são texto informativo
// escrito por nós: revisar com o cliente antes de publicar.

export type CategoryId =
  | "emagrecimento"
  | "sono-foco"
  | "recuperacao"
  | "estetica-longevidade"
  | "libido"
  | "acessorios";

export type Category = {
  id: CategoryId;
  name: string;
  short: string;
  description: string;
};

export type Powder = "branco" | "laranja" | "azul" | "liquido";

export type Product = {
  slug: string;
  name: string;
  dose: string;
  category: CategoryId;
  /** objetivos extras em que o produto também aparece no filtro */
  alsoIn?: CategoryId[];
  price: number;
  purity: string;
  summary: string;
  description: string;
  purpose: string[];
  powder: Powder;
  /** foto do frasco v2 com o nome do produto e o pó na cor certa (gerada por scripts/vials.py) */
  image: string;
  badge?: string;
  featured?: boolean;
};

export const categories: Category[] = [
  {
    id: "emagrecimento",
    name: "Emagrecimento",
    short: "Emagrecimento",
    description: "Controle de apetite, queima de gordura e metabolismo.",
  },
  {
    id: "sono-foco",
    name: "Sono, foco e cognição",
    short: "Sono e foco",
    description: "Qualidade do sono, memória, foco e equilíbrio emocional.",
  },
  {
    id: "recuperacao",
    name: "Recuperação, desempenho e ganho de massa",
    short: "Recuperação e massa",
    description: "Regeneração de tecidos, recuperação muscular e massa magra.",
  },
  {
    id: "estetica-longevidade",
    name: "Estética, longevidade e energia",
    short: "Estética e longevidade",
    description: "Pele, colágeno, energia celular e envelhecimento saudável.",
  },
  {
    id: "libido",
    name: "Libido e função sexual",
    short: "Libido",
    description: "Desejo e função sexual.",
  },
  {
    id: "acessorios",
    name: "Diluentes e acessórios",
    short: "Diluentes",
    description: "Soluções para reconstituir o pó liofilizado.",
  },
];

/** Cor do pó liofilizado no frasco (pedido do cliente). */
export const POWDER_COLORS: Record<Powder, string> = {
  branco: "#f4f4f2",
  laranja: "#f29a3a",
  azul: "#4d8dff",
  liquido: "transparent",
};

const PURITY = "≥ 99% [CONFIRMAR]";

type Input = Omit<Product, "slug" | "purity" | "powder" | "image"> & { powder?: Powder };

const slugify = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/\+/g, " mais ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const make = (p: Input): Product => {
  const slug = slugify(`${p.name} ${p.dose}`);
  return {
    ...p,
    slug,
    image: `/produtos/${slug}.webp`,
    purity: p.category === "acessorios" ? "Estéril" : PURITY,
    powder: p.powder ?? "branco",
  };
};

const RETA = {
  name: "RETATRUTIDE",
  category: "emagrecimento" as const,
  summary: "Triplo agonista (GLP-1, GIP e glucagon) para perda de peso e controle do apetite.",
  description:
    "Molécula de nova geração que age em três receptores ligados à fome, à glicose e ao gasto de energia. É estudada pela redução expressiva de peso e de gordura corporal e pela melhora da sensibilidade à insulina.",
  purpose: ["Perda de peso", "Redução do apetite", "Sensibilidade à insulina"],
};

const MOTS = {
  name: "MOTS-C",
  category: "estetica-longevidade" as const,
  alsoIn: ["emagrecimento" as const],
  summary: "Peptídeo mitocondrial ligado a energia, metabolismo e uso de gordura como combustível.",
  description:
    "Produzido naturalmente pelas mitocôndrias, o MOTS-C é estudado por melhorar a eficiência metabólica, a sensibilidade à insulina e a disposição física.",
  purpose: ["Energia celular", "Metabolismo de gordura", "Disposição"],
};

const GHK = {
  name: "GHK-CU",
  category: "estetica-longevidade" as const,
  summary: "Peptídeo de cobre que estimula colágeno, firmeza e regeneração da pele.",
  description:
    "Um dos peptídeos mais estudados em estética. Favorece a produção de colágeno e elastina, melhora a elasticidade e o viço da pele e auxilia na cicatrização.",
  purpose: ["Colágeno e firmeza", "Regeneração da pele", "Cabelo e couro cabeludo"],
  powder: "azul" as const,
};

const NAD = {
  name: "NAD+",
  category: "estetica-longevidade" as const,
  summary: "Coenzima essencial para energia celular e reparo do DNA.",
  description:
    "O NAD+ participa da produção de energia em todas as células e cai com a idade. A reposição é estudada para disposição, saúde mitocondrial e envelhecimento saudável.",
  purpose: ["Energia", "Saúde mitocondrial", "Longevidade"],
};

const TESA = {
  name: "TESAMORELIM",
  category: "emagrecimento" as const,
  alsoIn: ["recuperacao" as const],
  summary: "Estimula a liberação natural de GH, com foco na redução de gordura abdominal.",
  description:
    "Análogo do GHRH que faz a hipófise liberar mais hormônio do crescimento de forma natural, elevando também o IGF-1. Seu efeito mais conhecido é a redução da gordura visceral.",
  purpose: ["Gordura abdominal", "Liberação natural de GH", "Composição corporal"],
};

export const products: Product[] = [
  make({
    name: "5 AMINO",
    dose: "50MG",
    price: 930,
    category: "emagrecimento",
    powder: "laranja",
    summary: "Acelera o metabolismo e o gasto de energia, ajudando a reduzir gordura.",
    description:
      "Pequena molécula que atua no metabolismo das células de gordura. É estudada por aumentar o gasto energético e a termogênese, favorecendo a redução de gordura corporal.",
    purpose: ["Termogênese", "Gasto energético", "Redução de gordura"],
  }),
  make({
    name: "AOD 9604",
    dose: "10MG",
    price: 980,
    category: "emagrecimento",
    summary: "Fragmento do GH voltado à queima de gordura localizada.",
    description:
      "Fragmento modificado do hormônio do crescimento que mantém só a parte ligada à quebra de gordura, sem os efeitos sobre crescimento. Estudado para gordura localizada e perfil lipídico.",
    purpose: ["Gordura localizada", "Perfil lipídico"],
  }),
  make({
    name: "ARA 290",
    dose: "10MG",
    price: 990,
    category: "recuperacao",
    summary: "Peptídeo de proteção dos tecidos e dos nervos, com ação anti-inflamatória.",
    description:
      "Derivado da eritropoetina sem efeito sobre o sangue, o ARA 290 é estudado pela proteção de tecidos e nervos, pela redução da inflamação e pelo alívio de dores neuropáticas.",
    purpose: ["Proteção de tecidos", "Ação anti-inflamatória", "Saúde dos nervos"],
  }),
  make({
    name: "BPC 157",
    dose: "10MG",
    price: 890,
    category: "recuperacao",
    featured: true,
    summary: "Regenerador clássico: acelera a cicatrização e a recuperação de tecidos.",
    description:
      "Peptídeo derivado de uma proteína do suco gástrico, muito estudado pela regeneração de músculos, tendões, ligamentos e mucosa intestinal, e pela redução de inflamações.",
    purpose: ["Recuperação de lesões", "Tendões e ligamentos", "Saúde intestinal"],
  }),
  make({
    name: "CAGRI",
    dose: "10MG",
    price: 890,
    category: "emagrecimento",
    summary: "Análogo da amilina que prolonga a saciedade e reduz a ingestão de comida.",
    description:
      "A cagrilintida imita a amilina, hormônio da saciedade. É estudada sozinha ou junto a agonistas de GLP-1 para reduzir o apetite e potencializar a perda de gordura.",
    purpose: ["Saciedade prolongada", "Menos apetite", "Perda de gordura"],
  }),
  make({
    name: "CJC + IPA",
    dose: "10MG",
    price: 980,
    category: "recuperacao",
    summary: "Dupla que estimula a liberação natural de GH para massa magra e recuperação.",
    description:
      "Combinação de CJC-1295 e Ipamorelin, dois peptídeos que estimulam a hipófise por caminhos diferentes. Juntos, favorecem a liberação natural de GH, a recuperação e a qualidade do sono.",
    purpose: ["Liberação natural de GH", "Massa magra", "Recuperação"],
  }),
  make({
    name: "DISP",
    dose: "10MG",
    price: 680,
    category: "sono-foco",
    summary: "Peptídeo do sono: favorece sono profundo e equilíbrio do ciclo circadiano.",
    description:
      "Conhecido como peptídeo indutor do sono delta, é estudado por melhorar a qualidade do sono profundo, a recuperação noturna e a regulação do relógio biológico.",
    purpose: ["Sono profundo", "Recuperação noturna", "Ciclo circadiano"],
  }),
  make({
    name: "EPHITALON",
    dose: "50MG",
    price: 790,
    category: "estetica-longevidade",
    alsoIn: ["sono-foco"],
    summary: "Peptídeo da longevidade, associado à proteção celular e ao sono.",
    description:
      "Peptídeo sintético associado à ativação da telomerase, enzima ligada ao envelhecimento das células. Estudado para proteção celular, regulação da melatonina e envelhecimento saudável.",
    purpose: ["Longevidade", "Proteção celular", "Regulação do sono"],
  }),
  make({ ...GHK, dose: "50MG", price: 600, featured: true }),
  make({ ...GHK, dose: "100MG", price: 950 }),
  make({
    name: "GLOW",
    dose: "70MG",
    price: 980,
    category: "estetica-longevidade",
    powder: "azul",
    summary: "Blend iluminador para viço, hidratação e tom uniforme da pele.",
    description:
      "Combinação de peptídeos regenerativos pensada para a pele: favorece colágeno, viço, hidratação e uniformidade do tom.",
    purpose: ["Viço e luminosidade", "Hidratação", "Tom uniforme"],
  }),
  make({
    name: "HGH FRAG 176 -191",
    dose: "15MG",
    price: 980,
    category: "emagrecimento",
    summary: "Fragmento do hormônio do crescimento focado na quebra de gordura.",
    description:
      "Trecho final da molécula do GH, estudado pela ação sobre o tecido de gordura: estimula a lipólise e inibe o acúmulo de gordura, sem os efeitos do GH completo sobre a glicose.",
    purpose: ["Queima de gordura", "Definição corporal"],
  }),
  make({
    name: "IGF-1 LR3",
    dose: "1MG",
    price: 1080,
    category: "recuperacao",
    summary: "Fator de crescimento de longa duração para síntese de proteínas e massa muscular.",
    description:
      "Versão modificada do IGF-1 que age por mais tempo no organismo. É estudada pelo estímulo ao crescimento e à recuperação das células musculares.",
    purpose: ["Síntese de proteínas", "Ganho de massa", "Recuperação muscular"],
  }),
  make({
    name: "IPAMORELIM",
    dose: "10MG",
    price: 900,
    category: "recuperacao",
    summary: "Estimula o GH de forma suave, para massa magra e recuperação.",
    description:
      "Peptídeo seletivo que estimula a liberação natural do hormônio do crescimento sem alterar muito outros hormônios. Estudado para massa magra, recuperação e sono.",
    purpose: ["Massa magra", "Recuperação", "Qualidade do sono"],
  }),
  make({
    name: "KLOW",
    dose: "80MG",
    price: 1380,
    category: "estetica-longevidade",
    alsoIn: ["recuperacao"],
    powder: "azul",
    summary: "Blend regenerativo para colágeno, textura da pele e recuperação.",
    description:
      "Combinação de peptídeos regenerativos (inclui GHK-Cu, BPC-157, TB-500 e KPV) que atua na síntese de colágeno e elastina, melhora a textura da pele e auxilia na recuperação de tecidos.",
    purpose: ["Colágeno e elastina", "Textura da pele", "Regeneração"],
  }),
  make({
    name: "KPV",
    dose: "10MG",
    price: 890,
    category: "recuperacao",
    summary: "Tripeptídeo anti-inflamatório, com foco em intestino e pele.",
    description:
      "Fragmento natural do hormônio alfa-MSH, estudado pela forte ação anti-inflamatória e antioxidante, especialmente no intestino e na pele.",
    purpose: ["Ação anti-inflamatória", "Saúde intestinal", "Pele"],
  }),
  make({ ...MOTS, dose: "10MG", price: 880 }),
  make({ ...MOTS, dose: "20MG", price: 990 }),
  make({ ...MOTS, dose: "50MG", price: 1380, badge: "Lançamento", featured: true }),
  make({ ...MOTS, dose: "40MG", price: 1280 }),
  make({ ...NAD, dose: "500MG", price: 780 }),
  make({ ...NAD, dose: "1000MG", price: 890 }),
  make({
    name: "PT 141",
    dose: "10MG",
    price: 790,
    category: "libido",
    summary: "Age no sistema nervoso central para aumentar o desejo sexual.",
    description:
      "A bremelanotida atua em receptores do cérebro ligados ao desejo. É estudada para aumentar a libido em homens e mulheres, de forma independente da circulação.",
    purpose: ["Desejo sexual", "Libido masculina e feminina"],
  }),
  make({ ...RETA, dose: "30MG", price: 1950, featured: true }),
  make({ ...RETA, dose: "40MG", price: 2250 }),
  make({ ...RETA, dose: "60MG", price: 2780 }),
  make({
    name: "SELANK",
    dose: "11MG",
    price: 880,
    category: "sono-foco",
    summary: "Nootrópico calmante: reduz o estresse e melhora o equilíbrio emocional.",
    description:
      "Peptídeo desenvolvido a partir de uma molécula do sistema imune, estudado pelo efeito ansiolítico sem sedação, ajudando no equilíbrio emocional e na adaptação ao estresse.",
    purpose: ["Menos estresse", "Equilíbrio emocional", "Clareza mental"],
  }),
  make({
    name: "SELANK + SEMAX",
    dose: "10MG",
    price: 780,
    category: "sono-foco",
    summary: "Combinação de calma e foco: suporte emocional e desempenho cognitivo.",
    description:
      "Une o efeito calmante do Selank ao estímulo cognitivo do Semax, para quem busca foco e produtividade com equilíbrio emocional.",
    purpose: ["Foco", "Equilíbrio emocional", "Desempenho mental"],
  }),
  make({
    name: "SEMAX",
    dose: "11MG",
    price: 880,
    category: "sono-foco",
    summary: "Nootrópico para foco, memória e aprendizado.",
    description:
      "Peptídeo derivado do ACTH, estudado por melhorar atenção, memória e aprendizado e por seu papel na proteção do cérebro.",
    purpose: ["Foco e atenção", "Memória", "Neuroproteção"],
  }),
  make({
    name: "SLUPP 332",
    dose: "10MG",
    price: 850,
    category: "emagrecimento",
    alsoIn: ["estetica-longevidade"],
    summary: "Simula efeitos do exercício no metabolismo e no uso de gordura como energia.",
    description:
      "Molécula estudada por ativar vias metabólicas parecidas com as do exercício físico, aumentando o uso de gordura como energia e a resistência.",
    purpose: ["Metabolismo", "Uso de gordura", "Resistência física"],
  }),
  make({
    name: "SS - 31",
    dose: "50MG",
    price: 1380,
    category: "estetica-longevidade",
    summary: "Peptídeo mitocondrial que protege as células do estresse oxidativo.",
    description:
      "Liga-se à membrana interna das mitocôndrias, onde é produzida a energia da célula. Estudado pela proteção contra o estresse oxidativo e pela melhora da função mitocondrial.",
    purpose: ["Função mitocondrial", "Antioxidante", "Energia"],
  }),
  make({
    name: "TB 500+BPC 157 (WOLVERINE)",
    dose: "20MG",
    price: 1090,
    category: "recuperacao",
    summary: "A dupla regenerativa mais conhecida, para recuperação intensa.",
    description:
      "Combina TB-500 e BPC-157 para potencializar a regeneração de músculos, tendões e articulações e acelerar a recuperação de lesões.",
    purpose: ["Recuperação de lesões", "Articulações", "Alívio de dores"],
  }),
  make({
    name: "TB500",
    dose: "10MG",
    price: 990,
    category: "recuperacao",
    summary: "Auxilia na reparação de músculos, tendões e ligamentos.",
    description:
      "Versão sintética de um trecho da timosina beta-4, estudada pelo potencial regenerativo em músculos, tendões e ligamentos e pela melhora da flexibilidade.",
    purpose: ["Reparação muscular", "Tendões e ligamentos", "Cicatrização"],
  }),
  make({
    name: "TESA + IPA - BLEND",
    dose: "15MG",
    price: 990,
    category: "recuperacao",
    alsoIn: ["emagrecimento"],
    summary: "Tesamorelim com Ipamorelin: GH natural para definição e recuperação.",
    description:
      "Une o Tesamorelim, conhecido pela redução de gordura abdominal, ao Ipamorelin, que estimula o GH de forma suave. Estudado para composição corporal e recuperação.",
    purpose: ["Definição corporal", "Liberação natural de GH", "Recuperação"],
  }),
  make({ ...TESA, dose: "10MG", price: 990 }),
  make({ ...TESA, dose: "20MG", price: 1350 }),
  make({
    name: "TIZERPATIDE",
    dose: "30MG",
    price: 1450,
    category: "emagrecimento",
    summary: "Duplo agonista (GIP e GLP-1) para perda de peso e controle do apetite.",
    description:
      "Age em dois hormônios intestinais que controlam fome e glicose. É uma das moléculas mais conhecidas para perda de peso, com redução do apetite e melhora do controle glicêmico.",
    purpose: ["Perda de peso", "Controle do apetite", "Controle glicêmico"],
  }),
  make({
    name: "ÁCIDO ACÉTICO",
    dose: "3ML",
    price: 45,
    category: "acessorios",
    powder: "liquido",
    summary: "Solução diluente para reconstituir peptídeos que pedem meio ácido.",
    description:
      "Solução estéril de ácido acético usada para reconstituir peptídeos que se dissolvem melhor em meio levemente ácido.",
    purpose: ["Reconstituição do pó", "Uso com peptídeos específicos"],
  }),
  make({
    name: "BACTERIOSTÁTIC",
    dose: "3 ML",
    price: 45,
    category: "acessorios",
    powder: "liquido",
    summary: "Água bacteriostática para reconstituir o pó liofilizado.",
    description:
      "Água estéril com álcool benzílico, que impede o crescimento de bactérias e permite usar o frasco reconstituído por mais tempo.",
    purpose: ["Reconstituição do pó", "Conservação após diluir"],
  }),
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const getCategory = (id: string) => categories.find((c) => c.id === id);
export const inCategory = (p: Product, id: CategoryId) => p.category === id || !!p.alsoIn?.includes(id);

export const formatBRL = (value: number) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export const normalizeQuery = (q: string) =>
  q
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim();

/** Texto para a busca: nome, dose, objetivo, resumo e indicações. */
export const searchText = (p: Product) =>
  normalizeQuery(
    [
      p.name,
      p.dose,
      getCategory(p.category)?.name,
      ...(p.alsoIn ?? []).map((c) => getCategory(c)?.name),
      p.summary,
      ...p.purpose,
    ].join(" "),
  );
