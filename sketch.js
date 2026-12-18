/* ============================================================
   EDITA AQUI O TEU CONTEÚDO
   ============================================================ */

const NOME = "Raquel Fonseca";
const EMAIL = "fonsecaraquel12345@gmail.com";

const SOBRE = {
  // palavras entre <em> ficam em itálico
  frase: "Nascida e criada em Lisboa, sou uma artista multidisciplinar emergente que gosta de experimentar sem grandes limites. Interesso-me por explorar diferentes tecnologias, cruzar linguagens visuais e descobrir novas formas de dar corpo às minhas ideias — sempre curiosa por perceber até onde posso levar a arte e, pelo caminho, experimentar aquilo que ainda não sei bem como fazer.",
  foto: "images/retrato.jpg",
  blocos: [
    {
      titulo: "formação",
      linhas: [
        { texto: "Escola Superior de Educação — Licenciatura em Artes Visuais e Tecnologias", data: "2024 – atualmente" },
        { texto: "Escola Artística António Arroio - Curso de Produção Artística - Especialização em Têxteis", data: "2021 - 2024" },
      ],
    },
    {
      titulo: "experiência",
      linhas: [
        { texto: "Alkantra Festival - III Exposição - Ocupação AND Ninho e Bando", data: "2024" },
        { texto: "Exposição Perspetivas sobre Unidade — Biblioteca Camões", data: "2024" },
        { texto: "Festival Iminente - Voluntária", data: "2026" },
      ],
    },
  ],
};

const REDES = [
  { nome: "cv", url: "cv.pdf" },
];
// id = o que aparece no endereço (sem acentos); titulo = o que aparece no site
// Cada obra: titulo, ano, detalhe (técnica e dimensões, ou local nas exposições), imagem
const SECCOES = [
  {
    id: "escultura",
    titulo: "escultura",
    descricao: "Texto curto a apresentar o teu trabalho de escultura.",
    obras: [
      { titulo: "Título da obra", ano: "2025", detalhe: "gesso, 40 × 30 × 20 cm", imagem: "images/escultura/01.jpeg" },
      { titulo: "Título da obra", ano: "2025", detalhe: "cerâmica, 25 × 25 cm", imagem: "images/escultura/02.jpeg" },
    ],
  },
  {
    id: "pintura",
    titulo: "pintura",
    descricao: "Texto curto a apresentar o teu trabalho de pintura.",
    obras: [
      { titulo: "Título da obra", ano: "2025", detalhe: "acrílico sobre lona, 100 × 80 cm", imagem: "images/pintura/01.jpeg" },
    ],
  },
  {
    id: "gravura",
    titulo: "gravura",
    descricao: "Texto curto a apresentar o teu trabalho de gravura.",
    obras: [
      { titulo: "Título da obra", ano: "2025", detalhe: "água-forte, 30 × 40 cm", imagem: "images/gravura/01.jpg" },
    ],
  },
  {
    id: "desenho",
    titulo: "desenho",
    descricao: "Texto curto a apresentar o teu trabalho de desenho.",
    obras: [
      { titulo: "Título da obra", ano: "2025", detalhe: "grafite sobre papel, A3", imagem: "images/desenho/01.jpg" },
    ],
  },
  {
    id: "exposicoes",
    titulo: "exposições",
    descricao: "Exposições coletivas e individuais em que participei.",
    obras: [
      { titulo: "Nome da exposição", ano: "2025", detalhe: "Galeria X, Lisboa", imagem: "images/exposicoes/01.jpg" },
    ],
  },
  {
    id: "texteis",
    titulo: "têxteis",
    descricao: "Texto curto a apresentar o teu trabalho em têxteis.",
    obras: [
      { titulo: "Título da obra", ano: "2025", detalhe: "tapeçaria, lã e algodão, 80 × 60 cm", imagem: "images/texteis/01.jpg" },
    ],
  },
];

/* ============================================================
   CÓDIGO DO SITE (não precisas de mexer daqui para baixo)
   ============================================================ */

let conteudo;
let lightbox = null;
let atual = { seccao: null, indice: 0 };

function setup() {
  noCanvas();
  construirCabecalho();
  conteudo = createElement("main");
  construirRodape();
  window.addEventListener("hashchange", mostrarPagina);
  mostrarPagina();
}

/* ---------- estrutura fixa ---------- */

function construirCabecalho() {
  const cab = createElement("header");

  const logo = createA("#sobre-mim", NOME.toLowerCase());
  logo.class("logo");
  logo.parent(cab);

  const nav = createElement("nav");
  nav.parent(cab);

  const paginas = [{ id: "sobre-mim", titulo: "sobre mim" }, ...SECCOES];
  paginas.forEach((p, i) => {
    const ultimo = i === paginas.length - 1;
    const a = createA("#" + p.id, p.titulo + (ultimo ? "" : ","));
    a.parent(nav);
  });

  const botao = createButton("");
  botao.class("tema");
  botao.attribute("aria-label", "Alternar entre modo claro e escuro");
  botao.mousePressed(alternarTema);
  botao.parent(nav);
}

function construirRodape() {
  const rod = createElement("footer");
  createSpan(`© ${year()} ${NOME.toLowerCase()}`).parent(rod);

  const nav = createElement("nav");
  nav.parent(rod);
  createA("mailto:" + EMAIL, "contactar").parent(nav);
  REDES.forEach((r) => {
    const a = createA(r.url, r.nome, "_blank");
    a.parent(nav);
  });
}

function alternarTema() {
  const raiz = document.documentElement;
  const escuroAgora =
    raiz.dataset.tema === "escuro" ||
    (!raiz.dataset.tema && window.matchMedia("(prefers-color-scheme: dark)").matches);
  raiz.dataset.tema = escuroAgora ? "claro" : "escuro";
}

/* ---------- navegação ---------- */

function mostrarPagina() {
  fecharLightbox();
  const id = window.location.hash.replace("#", "") || "sobre-mim";
  const seccao = SECCOES.find((s) => s.id === id);

  conteudo.html("");
  window.scrollTo(0, 0);

  if (seccao) paginaSeccao(seccao);
  else paginaSobre();

  marcarNavegacao(seccao ? id : "sobre-mim");
}

function marcarNavegacao(id) {
  selectAll("header nav a").forEach((a) => {
    a.removeClass("ativo");
    if (a.attribute("href") === "#" + id) a.addClass("ativo");
  });
}

/* ---------- página "sobre mim" ---------- */

function paginaSobre() {
  const h1 = createElement("h1");
  h1.html(SOBRE.frase);
  h1.parent(conteudo);

  const grelha = createDiv();
  grelha.class("sobre-grelha");
  grelha.parent(conteudo);

  const foto = createImg(SOBRE.foto, "Retrato de " + NOME);
  foto.class("retrato");
  foto.parent(grelha);
  foto.elt.onerror = () => foto.hide();

  const coluna = createDiv();
  coluna.parent(grelha);

  SOBRE.blocos.forEach((bloco) => {
    const sec = createElement("section");
    sec.class("bloco");
    sec.parent(coluna);
    createElement("h3", bloco.titulo).parent(sec);

    bloco.linhas.forEach((l) => {
      const linha = createDiv();
      linha.class("linha");
      linha.parent(sec);
      const texto = l.link
        ? `<a href="${l.link}" target="_blank" rel="noopener">${l.texto}</a>`
        : l.texto;
      linha.html(`<span>${texto}</span><span class="data">${l.data || ""}</span>`);
    });
  });

  const contacto = createElement("section");
  contacto.class("bloco");
  contacto.parent(coluna);
  createElement("h3", "contacto").parent(contacto);
  const l1 = createDiv();
  l1.class("linha");
  l1.parent(contacto);
  l1.html(`<span>email</span><a href="mailto:${EMAIL}">${EMAIL}</a>`);
}

/* ---------- páginas de cada secção ---------- */

function paginaSeccao(s) {
  const topo = createDiv();
  topo.class("topo-seccao");
  topo.parent(conteudo);
  createElement("h2", s.titulo).parent(topo);
  createP(s.descricao).parent(topo);

  if (s.obras.length === 0) {
    createP("Brevemente.").class("vazio").parent(conteudo);
    return;
  }

  const grelha = createDiv();
  grelha.class("grelha");
  grelha.parent(conteudo);

  s.obras.forEach((o, i) => {
    const fig = createElement("figure");
    fig.class("obra");
    fig.parent(grelha);

    const caixa = createDiv();
    caixa.class("caixa");
    caixa.parent(fig);

    const img = createImg(o.imagem, o.titulo);
    img.parent(caixa);
    img.elt.loading = "lazy";
    img.elt.onerror = () => img.hide(); // se a imagem não existir, fica a caixa cinzenta

    const legenda = createElement("figcaption");
    legenda.parent(fig);
    createSpan(o.titulo).parent(legenda);
    createSpan(o.ano).parent(legenda);

    fig.mousePressed(() => abrirLightbox(s, i));
  });
}

/* ---------- ampliação das obras ---------- */

function abrirLightbox(seccao, indice) {
  fecharLightbox();
  atual = { seccao, indice };
  const o = seccao.obras[indice];

  lightbox = createDiv();
  lightbox.class("lightbox");
  lightbox.mousePressed(fecharLightbox);

  createA("#", "fechar").class("fechar").parent(lightbox);
  const img = createImg(o.imagem, o.titulo);
  img.parent(lightbox);
  createP(`${o.titulo}, ${o.ano}<br>${o.detalhe}`).parent(lightbox);
}

function fecharLightbox() {
  if (lightbox) {
    lightbox.remove();
    lightbox = null;
  }
}

function keyPressed() {
  if (!lightbox) return;
  const total = atual.seccao.obras.length;
  if (keyCode === ESCAPE) fecharLightbox();
  if (keyCode === RIGHT_ARROW) abrirLightbox(atual.seccao, (atual.indice + 1) % total);
  if (keyCode === LEFT_ARROW) abrirLightbox(atual.seccao, (atual.indice - 1 + total) % total);
}