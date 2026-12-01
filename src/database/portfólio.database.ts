export type PortfolioCategory =  "all" | "fullstack" | "frontend" | "backend" | "web3";

export type Portfolio = {
    name: string;
    image: string;
    alt: string;
    aria: string;
    title: string[];
    description: string;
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
        name: "Chácara dos sonhos",
        image: "/portfolio-images/chacara-dos-sonhos.webp",
        alt: "Chácara dos sonhos",
        aria: "Chácara dos sonhos",
        title: ["React ", "Tan Stack"],
        description: "Landing page da Chácara dos Sonhos utilizando React.JS, Tan Stack, configuração de SEO.",
        tech_images: ["/tech-images/react.svg", "/tech-images/vite.svg", "/tech-images/tailwind.svg"],
        url: "https://chacaradossonhos.com.br/",
        repositories: ["https://github.com/samirdourado/chacara_dos_sonhos"],
        categories: ["all", "frontend"],
    },
    {
        name: "Dourado Comunicação",
        image: "/portfolio-images/dourado-comunicacao.webp",
        alt: "Dourado Comunicação",
        aria: "Dourado Comunicação",
        title: ["Next.js ", "CI/CD"],
        description: "Site da Dourado Comunicação, deploy na vercel usando esteira de CI, testes automatizados, configuração de SEO.",
        tech_images: ["/tech-images/nextjs.svg", "/tech-images/tailwind.svg", "/tech-images/jest.svg"],
        url: "https://www.douradocomunicacao.com.br/",
        repositories: ["https://github.com/samirdourado/douradocomunicacao"],
        categories: ["all", "frontend"],
    },
    {
        name: "Battle Log",
        image: "/portfolio-images/battle-log.webp",
        alt: "Battle Log",
        aria: "Battle Log",
        title: ["Next.js ", "Context API"],
        description: "Projeto Next.js para mostrar a lista do ranking da temporada atual do jogo Axie Infinity consumindo a API da Mavis Hub API.",
        tech_images: ["/tech-images/nextjs.svg", "/tech-images/sass.svg",  "/tech-images/insomnia.svg", ],
        url: "https://battlelog-blond.vercel.app/",
        repositories: ["https://github.com/samirdourado/battlelog"],
        categories: ["all", "frontend"],
    },
    {
        name: "Pinata",
        image: "/portfolio-images/pinata.webp",
        alt: "Pinata",
        aria: "Pinata",
        title: ["Hackthon ", "Solana"],
        description: "Projeto feito para o Hackathon da Super Team Brasil, junto com o Colosseum, desenvolvi este projeto com vibe coding iniciando usando o Gemini por chat, após fim dos créditos continuei com o Claude Code, foi utilizado Next.js no Front-End, Rust no Back-end e na escrita dos Smart Contracts",
        tech_images: ["/tech-images/claude.svg", "/tech-images/nextjs.svg", "/tech-images/rust.svg", "/tech-images/solana.svg"],
        url: "https://pinata-zeta.vercel.app/",
        repositories: ["https://github.com/samirdourado/pinata"],
        categories: ["all", "frontend", "backend", "web3", "fullstack"],
    },
    {
        name: "Casa Adesive",
        image: "/portfolio-images/casa-acesive.webp",
        alt: "Casa Adesive",
        aria: "Casa Adesive",
        title: ["LP + ", "Blog"],
        description: "Projeto de Landing Page com Blog utilizando react-router.",
        tech_images: ["/tech-images/nextjs.svg", "/tech-images/sass.svg"],
        url: "https://casaadesive.vercel.app/",
        repositories: ["https://github.com/samirdourado/casa_adesive"],
        categories: ["all", "frontend"],
    },
]
