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
        { texto: "Accademia di Belle Arti di Brera — Erasmus", data: "Março 2026 – Julho 2026" },
        { texto: "Escola Artística António Arroio - Curso de Produção Artística - Especialização em Têxteis", data: "2021 - 2024" },
        { texto: "Formação em Contexto de Trabalho - ANDLAB - Centro de Investigação em Arte-Pensamento & Políticas da convivência - Escola Artística Antonio Arroio", data: "Janeiro 2024 - Março 2024" },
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

/* Cada obra: titulo, ano, detalhe (técnica e dimensões, ou local nas exposições), imagem
   Se a obra tiver "projeto", abre uma página própria com conceito e imagens de processo.
   Se não tiver, abre apenas a imagem ampliada.

   Dentro de "projeto":
   - conceito: lista de parágrafos
   - ficha (opcional): linhas extra ao lado do texto (o ano e a técnica entram sozinhos)
   - imagens: tamanho "inteira" (largura toda) ou "metade" (duas lado a lado)
   - rotuloDetalhe (opcional): muda a palavra "técnica" (ex.: "local" nas exposições)
   - slug (na obra): nome curto usado no endereço, sem acentos nem espaços

   As imagens que ainda não existirem não aparecem, por isso podes deixar os
   marcadores até teres os ficheiros. */

const SECCOES = [
  {
    id: "escultura",
    titulo: "escultura",
    descricao: "Texto curto a apresentar o teu trabalho de escultura.",
    obras: [
      {
        titulo: "O Tempo, a Ruína e o Fragmento - Esculpir o Tempo", ano: "2025",
        detalhe: "gesso, arame, metal, madeira",
        dimensões: "40 × 30 × 20 cm",
        imagem: "images/escultura/01.jpeg", slug: "esculpir-o-tempo",
        projeto: {
          conceito: ["Com esta peça, quis explorar a ideia do tempo, da ruína e da forma como as coisas se vão degradando e acabando por desaparecer. A minha intenção foi criar algo que não fosse apenas um objeto, mas que transmitisse a sensação de estar em constante transformação, como se estivesse a passar por diferentes fases de existência. Quis trabalhar esta ideia através da combinação de materiais e texturas, criando uma peça com um aspeto irregular, quase como se já tivesse passado por um processo de desgaste. Acabou por ser curioso que a própria peça tenha sido destruída no final, quase como se tivesse cumprido o seu propósito, mostrando que nada é realmente permanente e que, por vezes, a destruição também faz parte da obra.", "As partes em gesso foram feitas a partir de moldes de barro, que trabalhei com os meus próprios dedos para criar diferentes texturas e relevos. Quis deixar as marcas dos meus dedos bem visíveis, porque acho interessante a ideia de a presença humana ficar registada numa coisa, mesmo depois de deixarmos de estar lá. Essas marcas representam não só o contacto físico com a matéria, mas também a nossa passagem pelas coisas e pelo mundo. Estamos constantemente a tocar, alterar, construir e destruir aquilo que nos rodeia, deixando sempre algum tipo de vestígio, mesmo que nem nos apercebamos disso. Ao mesmo tempo, existe uma contradição nesta ideia: temos a capacidade de criar coisas e de lhes dar significado, mas também temos a facilidade de as abandonar e deixar degradar.", "Assim, quis que a peça refletisse um pouco essa relação entre o ser humano e a matéria, mostrando como a nossa presença pode ficar marcada nos objetos, mesmo quando estes já estão em ruína. No fundo, os fragmentos acabam por guardar pequenas memórias de algo que existiu e que, de alguma forma, continua presente através das suas marcas."],
          imagens: [
            { src: "images/escultura/05.jpeg", legenda: "", tamanho: "metade" },
            { src: "images/escultura/07.jpeg", legenda: "", tamanho: "metade" },
          ],
        },
      },
      {
        titulo: "Arquiteturas da Memória - Memória Individual", ano: "2025",
        detalhe: "gesso",
        imagem: "images/escultura/02.jpeg", slug: "memoria-individual",
        projeto: {
          conceito: ["No âmbito do tema “Arquiteturas da Memória”, quis explorar a forma como os objetos do nosso dia a dia acabam por fazer parte da memória coletiva, mesmo quando não lhes damos grande importância. Todos temos rotinas e hábitos de consumo que, apesar de serem diferentes, acabam por ter muitos pontos em comum. Compramos, usamos e descartamos constantemente os mesmos tipos de objetos, deixando para trás pequenos vestígios da época em que vivemos. Acredito que estes objetos banais também contam uma história sobre a sociedade e a forma como vivemos.", "A partir desta ideia, comecei a utilizar o gesso para criar moldes de embalagens e outros resíduos do quotidiano, transformando objetos descartáveis em peças mais duradouras. Ao fazê-lo, quis imaginar uma espécie de arqueologia do futuro, onde aquilo que hoje consideramos lixo poderá ser, um dia, uma das poucas pistas que restam sobre a nossa existência. É curioso pensar que, daqui a muitos anos, alguém poderá encontrar uma embalagem banal e usá-la para tentar perceber como vivíamos, o que consumíamos e quais eram os nossos hábitos.", "Com este trabalho, quis questionar o que ficará de nós e das nossas rotinas, mas também a forma como construímos uma memória coletiva através de coisas tão simples. Ao solidificar objetos que normalmente têm uma vida muito curta, procuro dar-lhes uma nova importância, transformando-os em pequenos registos materiais do nosso tempo."],
          imagens: [
            { src: "images/escultura/09.jpeg", legenda: "", tamanho: "inteira" },
            { src: "images/escultura/10.jpeg", legenda: "", tamanho: "inteira" },
            { src: "images/escultura/08.jpg", legenda: "", tamanho: "inteira" },
            { src: "images/escultura/memoria-individual/03.jpg", legenda: "Detalhe", tamanho: "metade" },
          ],
        },
      },
      {
        titulo: "Arquiteturas da Memória - Memória Coletiva", ano: "2025",
        detalhe: "gesso e lixo diverso",
        imagem: "images/escultura/03.jpeg", slug: "memoria-coletiva",
        projeto: {
          conceito: ["Na fase de trabalho a pares, eu e a minha colega Beatriz Cordeiro procurámos juntar as nossas linguagens, ideias e materiais, tentando encontrar um ponto de ligação entre os trabalhos que tínhamos desenvolvido individualmente. A ideia foi criar uma peça em conjunto que representasse uma espécie de arquitetura de memórias partilhadas, onde as experiências e perspetivas de cada uma se pudessem cruzar.", "Partimos de duas abordagens diferentes ao tema “Arquiteturas da Memória”. No meu caso, explorei a memória coletiva através dos objetos banais do quotidiano, utilizando o gesso para preservar embalagens e resíduos que normalmente seriam descartados. A Beatriz, por outro lado, trabalhou a ideia de corredores e caminhos, utilizando estruturas de cartão para representar percursos e ligações entre diferentes momentos e experiências.", "Para construir a peça conjunta, aproveitámos os corredores de cartão desenvolvidos pela Beatriz e explorámos a utilização do gesso para criar novos volumes e estruturas. Foi interessante perceber como materiais e ideias tão diferentes podiam funcionar em conjunto e dar origem a algo que nenhuma de nós teria desenvolvido exatamente da mesma forma individualmente. Ao longo das aulas, fomos experimentando, acrescentando e alterando elementos, num processo bastante baseado na troca de ideias e na descoberta."],
          imagens: [
            { src: "images/escultura/11.jpeg", legenda: "", tamanho: "inteira" },
            { src: "images/escultura/12.jpeg", legenda: "", tamanho: "metade" },
            { src: "images/escultura/memoria-coletiva/03.jpg", legenda: "Detalhe", tamanho: "metade" },
          ],
        },
      },
      {
        titulo: "O Coração de Viana", ano: "2026",
        detalhe: "arame",
        imagem: "images/escultura/04.jpeg", slug: "coracao-de-viana",
        projeto: {
          conceito: ["Durante o meu Erasmus em Milão, comecei a olhar para a cultura portuguesa de uma forma um pouco diferente. Estando longe de casa e em contacto diário com uma cultura nova, dei por mim a valorizar mais algumas coisas que antes me eram tão familiares que quase passavam despercebidas. Por isso, quando surgiu o desafio de desenvolver um projeto na unidade curricular de Técnicas de Fundição, quis aproveitar a oportunidade para criar algo que tivesse uma ligação a Portugal.", "Assim, escolhi o Coração de Viana. Sempre achei interessante a força visual deste símbolo e a quantidade de significado que carrega, mas não queria simplesmente reproduzir a sua forma tradicional. Queria experimentar e perceber como poderia dar-lhe uma nova interpretação, mantendo a ligação à sua origem, mas trazendo-o para uma linguagem mais contemporânea. Mais do que fazer um Coração de Viana, quis criar a minha própria versão dele.", ""],
          imagens: [
            { src: "images/escultura/fonderia.mp4", legenda: "", tamanho: "inteira" },
            { src: "images/escultura/coracao-de-viana/02.jpg", legenda: "Detalhe", tamanho: "metade" },
            { src: "images/escultura/coracao-de-viana/03.jpg", legenda: "Detalhe", tamanho: "metade" },
          ],
        },
      },
    ],
  },
  {
    id: "pintura",
    titulo: "pintura",
    descricao: "Texto curto a apresentar o teu trabalho de pintura.",
    obras: [
      {
        titulo: "Sem Título", ano: "2025",
        detalhe: "acrílico sobre lona, 100 × 300 cm",
        imagem: "images/pintura/01.jpeg", slug: "sem-titulo-1",
      },
      {
        titulo: "Bolor Humano", ano: "2025",
        detalhe: "acrílico sobre tela, 100 × 100 cm",
        imagem: "images/pintura/02.jpeg", slug: "bolor-humano",
        projeto: {
          conceito: ["Porque é que nós (seres-humanos) somos um bolor para nós (individualmente) e para os outros (socialmente)?" , "Vivemos numa época em que a tecnologia, ao mesmo tempo que nos conecta, também nos devora. O bolor cresce sobre nós, infiltrando-se na nossa identidade, e na forma de como nos compreendemos e interagimos com o mundo. Ele representa a degradação silenciosa do pensamento crítico, da autenticidade e das relações humanas. Com esta pintura, questiono: de que modo somos um bolor para nós mesmos, deixando-nos consumir por padrões e costumes que nos limitam? E até que ponto tornamo-nos num bolor social, contaminando os outros com hábitos e discursos vazios? "],
          imagens: [
            { src: "images/pintura/05.jpeg", legenda: "", tamanho: "inteira" },
            { src: "images/pintura/06.jpeg", legenda: "", tamanho: "inteira" },
            { src: "images/pintura/bolor-humano/03.jpg", legenda: "Detalhe", tamanho: "metade" },
          ],
        },
      },
      {
        titulo: "Experimentações", ano: "2026",
        detalhe: "acrílico sobre papel, 59 × 84 cm",
        imagem: "images/pintura/03.jpeg", slug: "sem-titulo-2",
      },

      {
        titulo: "Sobreposições de Memórias", ano: "2025",
        detalhe: "acrílico sobre tela, 59 × 84 cm",
        imagem: "images/pintura/04.jpeg", slug: "sobreposicoes-de-memorias",
        projeto: {
          conceito: ["Decidi explorar o conceito de sobreposições de memórias e pensar nas memórias como forma de acumulação e de transformação ao longo do tempo. Para isso, criei uma pintura composta por camadas de tinta, refletindo as camadas de memória que existem na nossa mente. Tal como as lembranças, essas camadas podem confundir-se umas com as outras ou, ao contrário, complementar-se, formando um conjunto que revela a complexidade emocional e a riqueza da experiência humana.",],
          imagens: [
            { src: "images/pintura/09.jpeg", legenda: "", tamanho: "inteira" },
            { src: "images/pintura/08.jpeg", legenda: "", tamanho: "metade" },
            { src: "images/pintura/07.jpeg", legenda: "", tamanho: "metade" },
          ],
        },
      },
    ],
  },
  {
    id: "gravura",
    titulo: "gravura",
    descricao: "Texto curto a apresentar o teu trabalho de gravura.",
    obras: [
      { titulo: "Sem Título", ano: "2026", detalhe: "linóleo, 14,8 × 21 cm", imagem: "images/gravura/01.jpg" },
      { titulo: "Sem Título", ano: "2026", detalhe: "linóleo, 14,8 × 21 cm", imagem: "images/gravura/02.jpg" },
      { titulo: "Sem Título", ano: "2026", detalhe: "linóleo, 14,8 × 21 cm", imagem: "images/gravura/03.jpg" },
      { titulo: "Sem Título", ano: "2026", detalhe: "linóleo, 21 × 29,7 cm", imagem: "images/gravura/04.jpg" },
      { titulo: "Moléculas do Bolor - Série", ano: "2026", detalhe: "litografia com detalhes a pastel seco, 21 × 29,7 cm", imagem: "images/gravura/05.jpg" },
      { titulo: "Moléculas do Bolor - Série", ano: "2026", detalhe: "litografia, 21 × 29,7 cm", imagem: "images/gravura/06.jpg" },
      { titulo: "Moléculas do Bolor - Série", ano: "2026", detalhe: "litografia com detalhes a pastel seco, 21 × 29,7 cm", imagem: "images/gravura/07.jpg" },
      { titulo: "Moléculas do Bolor - Série", ano: "2026", detalhe: "litografia, 21 × 29,7 cm", imagem: "images/gravura/08.jpg" },
      { titulo: "Moléculas do Bolor - Série", ano: "2026", detalhe: "litografia com detalhes a pastel seco, 21 × 29,7 cm", imagem: "images/gravura/09.jpg" },
      { titulo: "Moléculas do Bolor - Série", ano: "2026", detalhe: "litografia, 21 × 29,7 cm", imagem: "images/gravura/10.jpg" },
    ],
  },
  {
    id: "desenho",
    titulo: "desenho",
    descricao: "Texto curto a apresentar o teu trabalho de desenho.",
    obras: [
      { titulo: "Sem Título", ano: "2026", detalhe: "tinta da china sobre papel, 59,4 × 84,1 cm", imagem: "images/desenho/02.jpeg" },
      { titulo: "Sem Título", ano: "2026", detalhe: "tinta da china sobre papel, 59,4 × 84,1 cm", imagem: "images/desenho/03.jpeg" },
      { titulo: "Entre o orgânico e o mecânico", ano: "2025", detalhe: "tinta da china e grafite sobre papel, 59,4 × 84,1 cm", imagem: "images/desenho/01.jpeg" },
      { titulo: "Entre o orgânico e o mecânico", ano: "2025", detalhe: "tinta da china sobre papel, 59,4 × 84,1 cm", imagem: "images/desenho/04.jpeg" },
      { titulo: "Entre o orgânico e o mecânico", ano: "2025", detalhe: "tinta da china e grafite sobre papel, 59,4 × 84,1 cm", imagem: "images/desenho/05.jpeg" },
      { titulo: "Entre o orgânico e o mecânico", ano: "2025", detalhe: "tinta da china sobre papel, 59,4 × 84,1 cm", imagem: "images/desenho/06.jpeg" },
      { titulo: "Entre o orgânico e o mecânico", ano: "2025", detalhe: "tinta da china sobre papel, 59,4 × 84,1 cm", imagem: "images/desenho/07.jpeg" },
      { titulo: "No Limite da Invisibilidade", ano: "2025", detalhe: "marcadores sobre papel, 59,4 × 84,1 cm", imagem: "images/desenho/08.jpeg" },
      { titulo: "No Limite da Invisibilidade", ano: "2025", detalhe: "marcadores sobre papel, 59,4 × 84,1 cm", imagem: "images/desenho/09.jpeg" },
      { titulo: "No Limite da Invisibilidade", ano: "2025", detalhe: "marcadores sobre papel, 59,4 × 84,1 cm", imagem: "images/desenho/10.jpeg" },
      { titulo: "No Limite da Invisibilidade", ano: "2025", detalhe: "marcadores sobre papel, 59,4 × 84,1 cm", imagem: "images/desenho/11.jpeg" },
      { titulo: "No Limite da Invisibilidade", ano: "2025", detalhe: "marcadores sobre papel, 59,4 × 84,1 cm", imagem: "images/desenho/12.jpeg" },
    ],
  },
  {
    id: "texteis",
    titulo: "têxteis",
    descricao: "Texto curto a apresentar o teu trabalho em têxteis.",
    obras: [
      {
        titulo: "Performance do Ficar", ano: "2024",
        detalhe: "Processos de tingimento e tecelagem, 80 × 60 cm",
        imagem: "images/texteis/01.jpg", slug: "performance-do-ficar",
        projeto: {
          conceito: [
            "Na disciplina de Projeto e Tecnologias, no âmbito da Prova de Aptidão Artística, foi solicitada a realização e a conceção de um objeto têxtil contemporâneo partindo do tema “Manual de sobrevivência para tempos irreparáveis”. Como base, parti do texto da antropóloga e artista Fernanda Eugénio e também das muitas chamadas de atenção da minha professora orientadora Andreia de Sá com citações como “Não conseguimos mudar os outros, apenas nós mesmos.”, o que me levou a pensar em como eu não vou conseguir mudar ou causar impacto no mundo à minha volta sem reparar o meu irreparável, ou seja, o manual de sobrevivência para tempos irreparáveis está em mim. Como Nietzsche afirma: “Deves construir algo que te ultrapasse. Mas, primeiro, tens de estar tu próprio construído, rectangular de corpo e alma.”",
            "Com isto, efetuei uma reflexão interior profunda sobre o que é irreparável em mim, e descobri que o meu irreparável é a minha necessidade de ser uma máquina humana. Uma máquina que nunca para, com uma pressa constante e não controlada, o que acaba por não me deixar ancorar e fruir. Ao desenvolver essa consciência pesquisando e manuseando, cheguei à conclusão de que tenho de me implicar no problema e tocar na ferida com atenção distribuída. Pensando nisso, propus desenvolver um objeto têxtil tridimensional que, por um lado, parte de dentro de mim e, por outro, estou eu no centro, inspirado em dois artistas têxteis contemporâneos: John K. Raustein e Bea Camacho.",
            "O objeto consiste num núcleo têxtil muito colorido, composto por tecidos diversos e fragmentados que cosidos, formam um casulo, uma segunda pele têxtil, passível de ser habitada, mas em modo de descanso onde deambula uma tessitura. É um trabalho que possui as minhas medidas corporais em posição fetal, sendo assim um objeto performático. Esta segunda pele têxtil, nasceu na oficina de tinturaria tendo como objetivo obrigar-me a revisitar continuamente cada tecido, ajudando-me a reparar o irreparável, ancorando o meu corpo e alma ao chão, afastando assim a minha pressa constante. Manipulei os tecidos com várias técnicas tais como pintura à mão, matéria de reserva e atadura, com corantes reativos compus uma paleta cromática bastante colorida que torna os tecidos, estando separados, desagregados e fragmentados mas que alinhavados formam um todo.",
            "A tessitura, no entanto, surge como fenda e rasgão mas simultaneamente como ato de reparação e de respiração no excesso da minha pele hiper texturada e colorida. Esta tessitura de algodão cinzenta, é densa, suave, confortável e macia, transmite uma sensação de tranquilidade devido às modulações subtis dos tons cinza que vão ondulando do cinzento escuro até ao cinzento claro. O percurso da tessitura, ainda assim, não é sempre suave, é interrompido por núcleos vazios, ligeiramente consumidos pelo excesso que vive por debaixo. Tal como, o meu percurso para chegar ao meu intuito com este objeto, também não foi sempre suave, é difícil reparar um irreparável que me consome muitas das vezes mas, não é impossível, é um processo, assim como este objeto foi um processo. Como Nietzsche afirma: “É preciso ainda ter caos dentro de si, para poder dar à luz uma estrela dançante. E digo-vos: ainda tendes caos dentro de vós.",
            "Rematando, decidi intitular o meu objeto com o nome de “performance do ficar” em consequência, à possibilidade de ser habitável, tendo como propósito ser habitado até o irreparável ser reparado, com isto, ajudo não só eu mas também, as outras máquinas humanas da nossa sociedade moderna atual a “ficar” dando a entender que “ninguém está a correr atrás de vocês.",
          ],
          ficha: [
            { rotulo: "contexto", valor: "Escola Artística António Arroio" },
            { rotulo: "materiais", valor: "tecidos diversos<br>fio<br>tear" },
          ],
          imagens: [
            { src: "images/texteis/03.jpg", legenda: "", tamanho: "inteira" },
            { src: "images/texteis/06.jpg", legenda: "", tamanho: "metade" },
            { src: "images/texteis/05.jpg", legenda: "", tamanho: "metade" },
            { src: "images/texteis/07.jpg", legenda: "", tamanho: "metade" },
            { src: "images/texteis/08.jpg", legenda: "", tamanho: "metade" },
            { src: "images/texteis/04.jpg", legenda: "", tamanho: "inteira" },
          ],
        },
      },
      {
        titulo: "Tecnocolonização", ano: "2023",
        detalhe: "Estamparia e tapeçaria, 80 × 60 cm",
        imagem: "images/texteis/02.jpg", slug: "tecnocolonizacao",
        projeto: {
          conceito: ["Na disciplina de Projeto e Tecnologias, no âmbito do tema \"Perspetivas sobre Unidade\", desenvolvi um objeto têxtil contemporâneo a partir do conceito de tecnocolonização, refletindo sobre a forma como a tecnologia, o pensamento ocidental e a lógica capitalista se têm vindo a impor sobre o mundo natural e os conhecimentos ancestrais, nomeadamente dos povos indígenas.", "A peça consiste num objeto têxtil tridimensional, dinâmico e interativo, que procura materializar a tensão entre o universo natural e o artificial. A base, composta por tecidos com padrões orgânicos e tons terrosos, contrasta com uma tapeçaria central de cores fluorescentes, fios, cabos e materiais diversos. Este contraste representa a invasão do mundo natural pela artificialidade tecnológica, criando uma composição marcada pela sobreposição, fragmentação e coexistência de diferentes elementos.","A possibilidade de abrir e fechar o objeto acrescenta-lhe uma dimensão simbólica, representando movimentos de expansão e recolhimento, ocupação e resistência. A unidade surge, assim, não como uniformidade, mas como a relação entre diferentes elementos que coexistem, mesmo quando em conflito.","Deste modo, a peça procura questionar até que ponto a nossa procura constante pelo progresso está a transformar e a colonizar o mundo natural, afastando-nos de uma relação mais direta e sensorial com a natureza. Mais do que rejeitar a tecnologia, pretende refletir sobre a necessidade de encontrar um equilíbrio entre diferentes formas de existir, questionando se é possível construir uma unidade sem que um mundo tenha de se sobrepor ao outro.",], 
          imagens: [
            { src: "images/texteis/13.jpg", legenda: "", tamanho: "metade" },
            { src: "images/texteis/10.jpg", legenda: "", tamanho: "metade" },
            { src: "images/texteis/12.jpg", legenda: "", tamanho: "metade" },
            { src: "images/texteis/09.jpg", legenda: "", tamanho: "metade" },
            { src: "images/texteis/11.jpg", legenda: "", tamanho: "metade" },
          ],
        },
      },
    ],
  },
  {
    id: "exposicoes",
    titulo: "exposições",
    descricao: "Exposições coletivas e individuais em que participei.",
    obras: [
      {
        titulo: "III Exposição-Ocupação AND Ninho & Bando - Manual de Sobrevivência para Tempos Irreparáveis - Alkantra Festival",
        ano: "2024", detalhe: "Espaço Alkantra, Lisboa",
        imagem: "images/exposicoes/01.jpg", slug: "alkantra",
        projeto: {
          rotuloDetalhe: "local",
          conceito: ["Escreve aqui sobre a exposição, o tema e o que apresentaste.", "Segundo parágrafo: o contexto e as obras expostas."],
          imagens: [
            { src: "images/exposicoes/03.jpg", legenda: "", tamanho: "inteira" },
            { src: "images/exposicoes/04.jpg", legenda: "", tamanho: "inteira" },
            { src: "images/exposicoes/alkantra/03.jpg", legenda: "Detalhe", tamanho: "metade" },
          ],
        },
      },
      {
        titulo: "Exposição Perspetivas sobre Unidade — Manual de Sobrevivência para Tempos Irreparáveis",
        ano: "2024", detalhe: "Biblioteca Camões, Lisboa",
        imagem: "images/exposicoes/02.jpg", slug: "biblioteca-camoes",
        projeto: {
          rotuloDetalhe: "local",
          conceito: ["Escreve aqui sobre a exposição, o tema e o que apresentaste.", "Segundo parágrafo: o contexto e as obras expostas."],
          imagens: [
            { src: "images/exposicoes/05.jpg", legenda: "Publicidade da exposição", tamanho: "metade" },
            { src: "images/exposicoes/06.jpg", legenda: "Publicidade da exposição", tamanho: "metade" },
            { src: "images/exposicoes/07.jpg", legenda: "Montagem", tamanho: "metade" },
            { src: "images/exposicoes/08.jpg", legenda: "Montagem", tamanho: "metade" },
            { src: "images/exposicoes/10.jpg", legenda: "peça exposta", tamanho: "metade" },
            { src: "images/exposicoes/11.jpg", legenda: "performance", tamanho: "metade" },
            { src: "images/exposicoes/13.jpg", legenda: "performance", tamanho: "metade" },
            { src: "images/exposicoes/12.jpg", legenda: "performance", tamanho: "metade" },
          ],
        },
      },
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

// cria o endereço de um projeto a partir do título (ou do campo "slug", se existir)
function slugDe(o) {
  if (o.slug) return o.slug;
  return o.titulo
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function mostrarPagina() {
  fecharLightbox();
  const [id, slug] = window.location.hash.replace("#", "").split("/");
  const seccao = SECCOES.find((s) => s.id === id);

  conteudo.html("");
  window.scrollTo(0, 0);

  if (seccao && slug) {
    const i = seccao.obras.findIndex((o) => o.projeto && slugDe(o) === slug);
    if (i >= 0) paginaProjeto(seccao, i);
    else paginaSeccao(seccao);
  } else if (seccao) {
    paginaSeccao(seccao);
  } else {
    paginaSobre();
  }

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
    fig.class(o.projeto ? "obra com-projeto" : "obra");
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

    // com projeto: abre a página do projeto; sem projeto: ampliação da imagem
    fig.mousePressed(() => {
      if (o.projeto) window.location.hash = `#${s.id}/${slugDe(o)}`;
      else abrirLightbox(s, i);
    });
  });
}

/* ---------- página de projeto ---------- */

function paginaProjeto(s, i) {
  const o = s.obras[i];
  const p = o.projeto;

  createA("#" + s.id, "← " + s.titulo).class("voltar").parent(conteudo);

    // imagem do topo do projeto: "projeto.capa" se existir, senão images/<secção>/<slug>/capa.jpg
  const srcCapa = p.capa || `images/${s.id}/${slugDe(o)}/capa.jpg`;
  const capa = createImg(srcCapa, o.titulo);
  capa.class("projeto-capa");
  capa.parent(conteudo);
  capa.elt.onerror = () => capa.hide();

  createElement("h1", o.titulo).parent(conteudo);

  const texto = createDiv();
  texto.class("projeto-texto");
  texto.parent(conteudo);

  const conceito = createDiv();
  conceito.parent(texto);
  (p.conceito || []).forEach((par) => createP(par).parent(conceito));

  const ficha = createDiv();
  ficha.class("ficha");
  ficha.parent(texto);
  const linhas = [
    { rotulo: "ano", valor: o.ano },
    { rotulo: p.rotuloDetalhe || "técnica", valor: o.detalhe },
    ...(p.ficha || []),
  ];
  linhas.forEach((l) => {
    const d = createDiv();
    d.parent(ficha);
    d.html(`<span class="rotulo">${l.rotulo}</span>${l.valor}`);
  });

  const galeria = createDiv();
  galeria.class("galeria");
  galeria.parent(conteudo);
  (p.imagens || []).forEach((im) => {
    const fig = createElement("figure");
    fig.class("img-" + (im.tamanho || "inteira"));
    fig.parent(galeria);
    const img = createImg(im.src, im.legenda || o.titulo);
    img.parent(fig);
    img.elt.loading = "lazy";
    img.elt.onerror = () => fig.hide();
    if (im.legenda) createElement("figcaption", im.legenda).parent(fig);
  });

  // anterior / seguinte (só entre projetos da mesma secção)
  const projetos = s.obras.map((ob, idx) => (ob.projeto ? idx : -1)).filter((idx) => idx >= 0);
  if (projetos.length > 1) {
    const pos = projetos.indexOf(i);
    const ant = s.obras[projetos[(pos - 1 + projetos.length) % projetos.length]];
    const seg = s.obras[projetos[(pos + 1) % projetos.length]];

    const nav = createDiv();
    nav.class("navegacao-projeto");
    nav.parent(conteudo);
    createA(`#${s.id}/${slugDe(ant)}`, "← " + ant.titulo).parent(nav);
    createA(`#${s.id}/${slugDe(seg)}`, seg.titulo + " →").parent(nav);
  }
}

/* ---------- ampliação das obras (sem página de projeto) ---------- */

function abrirLightbox(seccao, indice) {
  fecharLightbox();
  atual = { seccao, indice };
  const o = seccao.obras[indice];

  lightbox = createDiv();
  lightbox.class("lightbox");
  lightbox.mousePressed(fecharLightbox);

  createSpan("fechar").class("fechar").parent(lightbox);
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