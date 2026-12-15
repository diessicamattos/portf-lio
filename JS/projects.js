/**
 * Lista de projetos da seção "Mais projetos".
 * Para adicionar um projeto: copie um objeto, troque os dados e salve.
 *  - categoria: "catalogo" | "site" | "app"
 *  - imagens: caminhos em /img (WebP). Deixe [] para mostrar um card sem print.
 */
window.PROJECTS = [
  {
    titulo: "Cardápio Online",
    descricao: "Cardápio digital: pedidos online direto do celular.",
    categoria: "catalogo",
    stack: [],
    url: "https://sistema-pizzaria-bz1z.vercel.app/",
    imagens: [
      ["img/projeto8-1.webp", 379, 770],
      ["img/projeto8-2.webp", 379, 770],
      ["img/projeto8-3.webp", 379, 770],
      ["img/projeto8-4.webp", 379, 770],
    ],
  },
  {
    titulo: "Catálogo de Pijamas",
    descricao: "Catálogo digital mobile para loja de pijamas.",
    categoria: "catalogo",
    stack: [],
    url: "https://pijamas-theta.vercel.app/",
    imagens: [
      ["img/projeto7-1.webp", 379, 770],
      ["img/projeto7-2.webp", 379, 770],
      ["img/projeto7-3.webp", 379, 770],
      ["img/projeto7-4.webp", 379, 770],
      ["img/projeto7-5.webp", 379, 770],
      ["img/projeto7-7.webp", 379, 770],
    ],
  },
  {
    titulo: "Catálogo Imobiliária",
    descricao: "Catálogo de imóveis com fotos e detalhes de cada unidade.",
    categoria: "catalogo",
    stack: [],
    url: "https://catalogo-imobiliaria.vercel.app/",
    imagens: [
      ["img/projeto2-1.webp", 1318, 757],
      ["img/projeto2-2.webp", 379, 770],
    ],
  },
  {
    titulo: "Landing Page AdaptU",
    descricao: "Página oficial da AdaptU, minha marca de soluções digitais.",
    categoria: "site",
    stack: [],
    url: "https://oficial-adaptu.vercel.app/",
    imagens: [
      ["img/projeto1-1.webp", 1318, 757],
      ["img/projeto1-2.webp", 1318, 757],
      ["img/projeto1-3.webp", 1318, 757],
      ["img/projeto1-4.webp", 379, 770],
    ],
  },
  {
    titulo: "Fechamento — Controle Financeiro",
    descricao: "App instalável (PWA) para contas fixas, parcelas, cartões e recebimentos por quinzena. Login Google e alertas de vencimento.",
    categoria: "app",
    stack: ["PWA", "Firebase", "JavaScript"],
    url: "https://app-financeiro-adaptu.vercel.app/",
    imagens: [],
    icone: "finance",
  },
  {
    titulo: "Painel de Gestão — Semijoias",
    descricao: "Painel administrativo instalável (PWA) feito para uma loja de semijoias.",
    categoria: "app",
    stack: ["Vite", "PWA"],
    url: "https://catalogo-joias.vercel.app/",
    imagens: [],
    icone: "gem",
  },
];
