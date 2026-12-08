export type PortfolioCategory =
  | "all"
  | "fullstack"
  | "frontend"
  | "backend"
  | "web3";

export type DescriptionBlock =
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] };

export type Portfolio = {
  id: number;
  video_url: string;
  name: string;
  image: string;
  gallery: string[];
  alt: string;
  aria: string;
  title: string[];
  description: DescriptionBlock[];
  tech_images: string[];
  url: string;
  repositories: string[];
  categories: PortfolioCategory[];
};

export const portfolioCategories: { id: PortfolioCategory; label: string }[] = [
  { id: "all", label: "Todos" },
  { id: "fullstack", label: "Full Stack" },
  { id: "frontend", label: "Front-end" },
  { id: "backend", label: "Back-end" },
  { id: "web3", label: "Web 3" },
];

export const portfolioDatabase: Portfolio[] = [
  {
    id: 1,
    video_url: "https://youtu.be/lAL92CGCx8c",
    name: "Casa Adesive",
    image: "/portfolio-images/casa-adesive.webp",
    gallery: [
        "/portfolio-mockups/casaadesive01.webp",
        "/portfolio-mockups/casaadesive02.webp",
        "/portfolio-mockups/casaadesive03.webp",
        "/portfolio-mockups/casaadesive04.webp",
    ],
    alt: "Página inicial do site Casa Adesive, landing page de adesivos decorativos",
    aria: "Abrir o projeto Casa Adesive: landing page com blog de adesivos decorativos",
    title: ["Landing Page + ", "Blog"],
    description: [
      {
        type: "paragraph",
        text: "Site institucional e de captação de orçamentos para a Casa Adesive, empresa especializada em adesivos decorativos e envelopamento. A landing page apresenta a empresa e direciona o visitante ao WhatsApp para pedir orçamento.",
      },
      {
        type: "paragraph",
        text: 'A seção de blog, chamada de "Dicas", publica artigos sobre decoração de interiores, como:',
      },
      {
        type: "list",
        items: ["texturas", "cores", "acabamentos como o cimento queimado"],
      },
      {
        type: "paragraph",
        text: "Cada post tem página própria em rota dinâmica (/[id]), com compartilhamento para Facebook, X e WhatsApp e links para as outras publicações.",
      },
      {
        type: "paragraph",
        text: "Foi feito com:",
      },
      {
        type: "list",
        items: [
          "Next.js 13 (App Router) e TypeScript",
          "estilos em SCSS Modules",
          "ícones da react-icons",
          "imagens otimizadas com next/image",
        ],
      },
      {
        type: "paragraph",
        text: "Os posts ficam em um arquivo de dados local, sem backend nem banco de dados.",
      },
    ],
    tech_images: [
      "/tech-images/nextjs.svg",
      "/tech-images/react.svg",
      "/tech-images/typescript.svg",
      "/tech-images/sass.svg",
    ],
    url: "https://casaadesive.vercel.app/",
    repositories: ["https://github.com/samirdourado/casa_adesive"],
    categories: ["frontend"],
  },
  {
    id: 2,
    video_url: "https://youtu.be/NRekl5BZeB0",
    name: "Battle Log",
    image: "/portfolio-images/battle-log.webp",
    gallery: [
        "/portfolio-mockups/battlelog01.webp",
        "/portfolio-mockups/battlelog02.webp",
        "/portfolio-mockups/battlelog03.webp",
    ],
    alt: "Painel do Battle Log mostrando ranking e histórico de batalhas do Axie Infinity Origins",
    aria: "Battle Log: ranking e histórico de batalhas de jogadores do Axie Infinity Origins",
    title: ["Next.js ", "Context API", "React", "TypeScript", "Sass"],
    description: [
      {
        type: "paragraph",
        text: "Aplicação web em Next.js que mostra o ranking da temporada atual do Axie Infinity Origins, com os jogadores do topo e suas classificações por rank:",
      },
      {
        type: "list",
        items: [
          "ovo",
          "pintinho",
          "lebre",
          "javali",
          "urso",
          "lobo",
          "tigre",
          "dragão",
          "challenger",
        ],
      },
      {
        type: "paragraph",
        text: "Ao selecionar um jogador, a aplicação busca o seu histórico de batalhas e exibe o último time utilizado, o resultado das partidas e os dados do perfil.",
      },
      {
        type: "paragraph",
        text: "O projeto foi feito com React e TypeScript, com:",
      },
      {
        type: "list",
        items: [
          "estado global gerenciado por Context API (ranking, navegação e logs de batalha)",
          "estilização em Sass/CSS Modules",
          "requisições HTTP com Axios à API pública da Sky Mavis",
        ],
      },
      {
        type: "paragraph",
        text: "Os dados do ranking e dos logs são persistidos no localStorage para manter a última consulta ao recarregar a página.",
      },
    ],
    tech_images: [
      "/tech-images/nextjs.svg",
      "/tech-images/react.svg",
      "/tech-images/typescript.svg",
      "/tech-images/sass.svg",
      "/tech-images/axios.svg",
      "/tech-images/insomnia.svg",
    ],
    url: "https://battlelog-blond.vercel.app/",
    repositories: ["https://github.com/samirdourado/battlelog"],
    categories: ["frontend", "web3"],
  },
  {
    id: 3,
    video_url: "https://youtu.be/7a1P4nPK5Sk",
    name: "Make Lab",
    image: "/portfolio-images/make-lab.webp",
    gallery: [
        "/portfolio-mockups/makelab01.webp",
        "/portfolio-mockups/makelab02.webp",
        "/portfolio-mockups/makelab03.webp",
        "/portfolio-mockups/makelab04.webp",
    ],
    alt: "Página inicial do site da Make Lab, com a chamada de fornecimento completo para laboratórios, o botão de contato e os destaques de atendimento, entrega rápida, padrão certificado e suporte",
    aria: "Ver o projeto Make Lab, catálogo online de produtos para laboratório com pedido de cotação pelo WhatsApp",
    title: ["WordPress ", "Astra", "Elementor", "WooCommerce", "Cloudflare"],
    description: [
      {
        type: "paragraph",
        text: "Site feito para um cliente real, a Make Lab, empresa que vende produtos para laboratório (vidrarias, equipamentos, plásticos, consumíveis, inox e ferragens, porcelanas e papéis especiais) para empresas, universidades e instituições. O objetivo é apresentar a empresa e o catálogo e gerar pedidos de cotação pelo WhatsApp.",
      },
      {
        type: "paragraph",
        text: "Construído com:",
      },
      {
        type: "list",
        items: [
          "WordPress",
          "tema Astra (com Astra Pro)",
          "WooCommerce",
          "Elementor e Elementor Pro",
        ],
      },
      {
        type: "paragraph",
        text: 'O WooCommerce funciona como um catálogo, sem carrinho: cada produto tem descrição técnica e um botão "Cotação no WhatsApp" no lugar da compra, porque a venda é B2B e o preço depende de quantidade e especificação. São cerca de 450 produtos organizados em 7 categorias principais e mais de 200 subcategorias.',
      },
      {
        type: "paragraph",
        text: "Para que o cliente encontre um produto específico em um catálogo desse tamanho, a navegação usa um mega menu com as subcategorias (Max Mega Menu) e uma busca de produtos com sugestões enquanto o usuário digita (TH Advance Product Search). Na home, as categorias aparecem em um carrossel com chamadas para cada linha de produtos.",
      },
      {
        type: "paragraph",
        text: "Infraestrutura:",
      },
      {
        type: "list",
        items: [
          "hospedagem na Turbo Cloud",
          "domínio registrado no Registro.br",
          "DNS e CDN pela Cloudflare",
          "Google Site Kit com Google Analytics para medir acessos e interações com o WooCommerce",
        ],
      },
      {
        type: "paragraph",
        text: "Também tem:",
      },
      {
        type: "list",
        items: [
          "botão flutuante de WhatsApp",
          "layout responsivo",
          "seções de diferenciais e sobre a empresa",
          "rodapé com contato e horário de atendimento",
        ],
      },
    ],
    tech_images: [
      "/tech-images/wordpress.svg",
      "/tech-images/astra.svg",
      "/tech-images/woocommerce.svg",
      "/tech-images/elementor.svg",
      "/tech-images/cloudflare.svg",
    ],
    url: "https://makelab.ind.br/",
    repositories: [],
    categories: ["frontend"],
  },
  {
    id: 4,
    video_url: "https://youtu.be/_CV94C1oHOs",
    name: "Dourado Comunicação",
    image: "/portfolio-images/dourado-comunicacao.webp",
    gallery: [
        "/portfolio-mockups/douradocomunicacao01.webp",
        "/portfolio-mockups/douradocomunicacao02.webp",
        "/portfolio-mockups/douradocomunicacao03.webp",
        "/portfolio-mockups/douradocomunicacao04.webp",
    ],
    alt: "Página inicial do site da Dourado Comunicação exibida em notebook e celular",
    aria: "Abrir o projeto do site institucional da Dourado Comunicação",
    title: ["Site Institucional ", "Next.js e CI/CD"],
    description: [
      {
        type: "paragraph",
        text: "Site institucional da Dourado Comunicação, uma agência de comunicação e desenvolvimento web em São Paulo. O site apresenta os serviços da agência, reúne portfólio e depoimentos e tem um formulário de contato que envia as mensagens por e-mail.",
      },
      {
        type: "paragraph",
        text: "Foi construído com:",
      },
      {
        type: "list",
        items: [
          "Next.js e React",
          "Tailwind CSS para estilização",
          "TypeScript para tipagem",
        ],
      },
      {
        type: "paragraph",
        text: "O formulário valida os dados com Zod e react-hook-form, e o envio usa EmailJS.",
      },
      {
        type: "paragraph",
        text: "Otimizações de SEO incluem:",
      },
      {
        type: "list",
        items: [
          "metadados",
          "sitemap",
          "robots.txt",
          "dados estruturados (JSON-LD)",
        ],
      },
      {
        type: "paragraph",
        text: "A acessibilidade foi revisada com aria-labels e contraste.",
      },
      {
        type: "paragraph",
        text: "A qualidade é garantida por uma esteira de CI no GitHub Actions: a cada Pull Request para a main, o código passa por:",
      },
      {
        type: "list",
        items: [
          "lint",
          "testes unitários com Jest",
          "testes ponta a ponta com Playwright em Chrome, Firefox e Safari",
        ],
      },
      {
        type: "paragraph",
        text: "O deploy é feito automaticamente na Vercel.",
      },
    ],
    tech_images: [
      "/tech-images/nextjs.svg",
      "/tech-images/react.svg",
      "/tech-images/typescript.svg",
      "/tech-images/tailwind.svg",
      "/tech-images/jest.svg",
      "/tech-images/playwright.svg",
      "/tech-images/github-actions.svg",
    ],
    url: "https://www.douradocomunicacao.com.br/",
    repositories: ["https://github.com/samirdourado/douradocomunicacao"],
    categories: ["frontend"],
  },
  {
    id: 5,
    video_url: "https://youtu.be/qnQ98d0P4ik",
    name: "Pinata",
    image: "/portfolio-images/pinata.webp",
    gallery: [
      "/portfolio-mockups/pinata01.webp",
      "/portfolio-mockups/pinata02.webp",
      "/portfolio-mockups/pinata03.webp",
    ],
    alt: "Tela inicial do Pinata, rede social Web3 na Solana com feed de posts e o card da Piñata de prêmios",
    aria: "Projeto Pinata: rede social SocialFi na Solana onde comentários pagos em SOL alimentam Piñatas de prêmios",
    title: ["Hackathon ", "Solana"],
    description: [
      {
        type: "paragraph",
        text: "Pinata é uma rede social Web3 (SocialFi) na blockchain Solana, criada para o Hackathon da Superteam Brasil em parceria com a Colosseum. Postar é grátis e comentar custa uma pequena taxa em SOL.",
      },
      {
        type: "paragraph",
        text: "Cada comentário é dividido on-chain:",
      },
      {
        type: "list",
        items: [
          "35% vai para o autor do post",
          '35% enche a "Piñata" do criador',
          "20% vai para a Piñata da plataforma",
          "10% fica com a plataforma",
        ],
      },
      {
        type: "paragraph",
        text: "Cada comentário vale um bilhete. Quando a Piñata estoura, um sorteio com aleatoriedade verificável (VRF da MagicBlock) escolhe os vencedores, e o prêmio é pago automaticamente na carteira deles.",
      },
      {
        type: "paragraph",
        text: "O login é feito só com a carteira (Phantom), sem senha, assinando uma mensagem Sign In With Solana. O smart contract foi escrito em Rust com Anchor e publicado na Devnet.",
      },
      {
        type: "paragraph",
        text: "O back-end tem:",
      },
      {
        type: "list",
        items: [
          "uma API em Rust (Axum + PostgreSQL), que confere cada pagamento na blockchain",
          "um serviço de automação (crank) que estoura as Piñatas cheias, paga os vencedores e registra o histórico",
        ],
      },
      {
        type: "paragraph",
        text: "O front-end usa Next.js, React, TypeScript e Tailwind CSS.",
      },
      {
        type: "paragraph",
        text: "A API só é acessada pelo servidor do próprio app, então nem o endereço dela nem as chaves chegam ao navegador. Tudo roda em Docker, com deploy na Vercel (front), no Render (API) e no Neon (banco).",
      },
      {
        type: "paragraph",
        text: "Desenvolvi o projeto com vibe coding: comecei com o Gemini no chat e, quando os créditos acabaram, continuei com o Claude Code.",
      },
    ],
    tech_images: [
      "/tech-images/nextjs.svg",
      "/tech-images/react.svg",
      "/tech-images/typescript.svg",
      "/tech-images/tailwind.svg",
      "/tech-images/rust.svg",
      "/tech-images/anchor.webp",
      "/tech-images/solana.svg",
      "/tech-images/postgresql.svg",
      "/tech-images/docker.svg",
      "/tech-images/claude.svg",
      "/tech-images/gemini.svg",
    ],
    url: "https://pinata-zeta.vercel.app/",
    repositories: ["https://github.com/samirdourado/pinata"],
    categories: ["fullstack", "frontend", "backend", "web3"],
  },
  {
    id: 6,
    video_url: "https://youtu.be/aTf8tz8FbUw",
    name: "Chácara dos Sonhos",
    image: "/portfolio-images/chacara-dos-sonhos.webp",
    gallery: [
      "/portfolio-mockups/chacaradossonhos01.webp",
      "/portfolio-mockups/chacaradossonhos02.webp",
    ],
    alt: "Página inicial da landing page da Chácara dos Sonhos, com o logo, a chamada principal e o cartão de agenda aberta para eventos",
    aria: "Ver o projeto Chácara dos Sonhos, landing page de um espaço para eventos em Franco da Rocha",
    title: [
      "React ",
      "TypeScript",
      "TanStack Router",
      "Tailwind CSS",
      "shadcn/ui",
    ],
    description: [
      {
        type: "paragraph",
        text: "Landing page feita para um cliente real, a Chácara dos Sonhos, espaço para aniversários, chás de bebê, cerimônias e confraternizações em Franco da Rocha - SP. O objetivo é apresentar o espaço e gerar pedidos de orçamento pelo WhatsApp, com mensagens já preenchidas de acordo com o tipo de evento.",
      },
      {
        type: "paragraph",
        text: "Construída com:",
      },
      {
        type: "list",
        items: [
          "React",
          "TypeScript",
          "Vite",
          "TanStack Router",
          "Tailwind CSS",
          "componentes shadcn/ui",
        ],
      },
      {
        type: "paragraph",
        text: "Com uma paleta de cores criada a partir do logo.",
      },
      {
        type: "paragraph",
        text: "A galeria de fotos e vídeos funciona como a do Instagram: miniaturas que abrem em um lightbox com navegação por teclado e swipe. O filtro e a mídia aberta ficam na URL (search params do TanStack Router), então os links podem ser compartilhados.",
      },
      {
        type: "paragraph",
        text: "As mídias passaram por um script de otimização com ffmpeg que reduziu os vídeos de 127 MB para cerca de 19 MB.",
      },
      {
        type: "paragraph",
        text: "Também tem:",
      },
      {
        type: "list",
        items: [
          "estados de carregamento, erro e vazio",
          "mapa de localização",
          "layout responsivo",
          "acessibilidade",
          "SEO com meta tags, Open Graph, URL canônica, dados estruturados (JSON-LD), sitemap e robots.txt",
        ],
      },
    ],
    tech_images: [
      "/tech-images/react.svg",
      "/tech-images/typescript.svg",
      "/tech-images/vite.svg",
      "/tech-images/tanstack.svg",
      "/tech-images/tailwind.svg",
      "/tech-images/shadcn.svg",
    ],
    url: "https://chacaradossonhos.com.br/",
    repositories: ["https://github.com/samirdourado/chacara_dos_sonhos"],
    categories: ["frontend"],
  },
];
