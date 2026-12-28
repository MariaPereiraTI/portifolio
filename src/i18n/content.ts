import { useLanguage, type Lang } from './LanguageContext';

interface Stat {
  value: string;
  label: string;
}

interface Highlight {
  tag: string;
  title: string;
  desc: string;
  stats?: Stat[];
  badge?: string;
}

interface ProjectText {
  tag: string;
  title: string;
  desc: string;
}

interface SkillGroupText {
  title: string;
}

interface ExperienceText {
  period: string;
  role: string;
  desc: string;
}

interface Content {
  nav: {
    about: string;
    projects: string;
    skills: string;
    experience: string;
    home: string;
    mainNav: string;
    contact: string;
    openMenu: string;
    closeMenu: string;
    skip: string;
  };
  hero: {
    role: string;
    education: string;
    educationValue: string;
    status: string;
    statusValue: string;
    bioBefore: string;
    bioAfter: string;
    viewProjects: string;
    getInTouch: string;
    emailLabel: string;
    photoAlt: string;
  };
  about: {
    title: string;
    subtitle: string;
    introBefore: string;
    introAfter: string;
    highlights: Highlight[];
  };
  projects: {
    title: string;
    subtitle: string;
    viewLive: string;
    viewRepo: string;
    moreTitle: string;
    roleLabel: string;
    roles: { frontend: string; backend: string };
    items: ProjectText[];
  };
  skills: {
    title: string;
    subtitle: string;
    groups: SkillGroupText[];
  };
  experience: {
    title: string;
    achievementsTitle: string;
    items: ExperienceText[];
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  languageSwitcher: {
    selectLanguage: string;
    selectedLanguage: string;
  };
}

export const content: Record<Lang, Content> = {
  pt: {
    nav: {
      about: 'Sobre',
      projects: 'Projetos',
      skills: 'Skills',
      experience: 'Trajetória',
      home: 'Início',
      mainNav: 'Principal',
      contact: 'Contato',
      openMenu: 'Abrir menu',
      closeMenu: 'Fechar menu',
      skip: 'Ir para o conteúdo',
    },
    hero: {
      role: 'Engenheira de Software · Dev Front-end',
      education: 'Formação',
      educationValue: 'Sistemas de Computação (TSC)',
      status: 'Status',
      statusValue: 'Atuando na ParaDevs',
      bioBefore:
        'Comecei a programar aos 16 anos e, desde então, tenho sido péssima em ficar parada. Hoje sou Engenheira de Software na ',
      bioAfter:
        ', exploro Web3 e estou levando essa trajetória ainda mais longe como intercambista na China. Gosto de transformar ideias em coisas que funcionam, entrar em projetos que parecem difíceis demais e descobrir, no processo, até onde consigo chegar.',
      viewProjects: 'Ver projetos',
      getInTouch: 'Falar comigo',
      emailLabel: 'E-mail',
      photoAlt: 'Foto de Maria Clara Pereira',
    },
    about: {
      title: 'Sobre mim',
      subtitle: 'Quem sou e o que uso para construir.',
      introBefore:
        'Sou formada pelo CETI Liceu Parnaibano, onde desenvolvi habilidades práticas em manutenção de computadores, redes, desenvolvimento em ',
      introAfter: ', banco de dados e estruturas de dados — uma base sólida que carrego em cada projeto que construo.',
      highlights: [
        {
          tag: 'Programa "Do Piauí para o Mundo"',
          title: '1º lugar na trilha UESPI e intercâmbio para a China',
          desc: 'Liderei uma equipe da ideação ao pitch final, resolvendo uma dor real da UESPI. Vencemos a trilha e garantimos o intercâmbio na China.',
          stats: [{ value: '1º', label: 'lugar na trilha UESPI' }],
        },
        {
          tag: 'Projeto acadêmico · Dupla',
          title: 'Nota máxima com metade da equipe',
          desc: 'Em dupla, assumimos sozinhos um projeto pensado para três pessoas e fomos uma das duas únicas duplas com nota máxima. Rendeu convite para bolsa estudantil.',
          stats: [{ value: 'Top 2', label: 'duplas com nota máxima' }],
        },
        {
          tag: 'Maratona Tech 2024',
          title: '35º lugar nacional entre mais de 2 mil escolas',
          desc: 'Chatbot de saúde para zonas rurais, entre mais de 200 mil estudantes de todo o Brasil.',
          stats: [{ value: '35º', label: 'lugar nacional' }],
        },
      ],
    },
    projects: {
      title: 'Projetos',
      subtitle: 'Front-end, back-end e Web3: o que construí e o que fiz em cada projeto.',
      viewLive: 'Ver ao vivo',
      viewRepo: 'Ver repositório',
      moreTitle: 'Outros projetos',
      roleLabel: 'Meu papel',
      roles: { frontend: 'Front-end', backend: 'Back-end' },
      items: [
        {
          tag: 'App · IA & Web3',
          title: 'Xiaolee — AI Agent',
          desc: 'Interface de chat estilo kawaii para um assistente de IA que ajuda com swaps, campanhas e pagamentos em cripto. Construí toda a experiência conversacional e o dashboard do usuário.',
        },
        {
          tag: 'Landing Page',
          title: 'Xiaolee — Landing Page',
          desc: 'Landing page de marketing para a plataforma Xiaolee, que transforma presença digital em renda. Foco em storytelling visual, seções animadas e forte call-to-action.',
        },
        {
          tag: 'Landing Page · Tech',
          title: 'Jurisense',
          desc: 'Landing page para produto de tecnologia jurídica, com identidade visual sóbria e foco em conversão para o público de advocacia e escritórios de direito.',
        },
        {
          tag: 'App Mobile · IA & Web3',
          title: 'Xiaolee Mobile',
          desc: 'Versão mobile do assistente de IA Xiaolee, com download disponível direto na landing page da plataforma.',
        },
        {
          tag: 'Landing Page & App · Mobilidade',
          title: 'ChegaJunto',
          desc: 'Landing page e app mobile (React Native) de caronas universitárias com recompensas em cripto na Solana, com piloto ativo no campus da UESPI.',
        },
        {
          tag: 'Bot · Web3',
          title: 'Recall',
          desc: 'Bot de grupo que registra decisões e compromissos no Walrus Memory e responde com recibos verificáveis. Desenvolvido na ParaDevs para o hackathon Walrus Sessions 8.',
        },
        {
          tag: 'Backend · Web3',
          title: 'TrackFund3',
          desc: 'Plataforma para investir em música na Solana, com NFTs de músicas tokenizadas e participação vitalícia em royalties. Responsável pelo desenvolvimento do backend em TypeScript.',
        },
        {
          tag: 'App · Web3 & Games',
          title: 'ChainPlay',
          desc: 'Minigames de futebol com apostas on-chain na Solana, usando dados reais da Copa do Mundo. Cada aposta gera um NFT-ticket que resgata o prêmio. Desenvolvido na ParaDevs.',
        },
        {
          tag: 'App Mobile · Web3',
          title: 'ChainTax',
          desc: 'App Android somente leitura que dá a cada transação de uma carteira Solana o valor em dólar do momento em que ela aconteceu, mostrando a fonte e a prova de cada número. Criado para o hackathon Long Tail (CoinGecko × Superteam).',
        },
      ],
    },
    skills: {
      title: 'Stack',
      subtitle: 'O que uso com confiança no dia a dia.',
      groups: [{ title: 'Front-end' }, { title: 'Back-end' }],
    },
    experience: {
      title: 'Trajetória',
      achievementsTitle: 'Conquistas',
      items: [
        {
          period: '2026 — atual',
          role: 'Engenheira de Software Web3 | Front-end',
          desc: 'Front-end de aplicações descentralizadas: transformo arquiteturas complexas de blockchain em interfaces claras, rápidas e seguras.',
        },
        {
          period: '2025 — 2026',
          role: 'Analista de TI',
          desc: 'Sustentação de sistemas, qualidade e suporte à infraestrutura de TI da empresa.',
        },
      ],
    },
    contact: {
      eyebrow: 'Contato',
      title: 'Vamos criar algo juntos?',
      subtitle: 'Estou aberta a oportunidades, freelas e boas conversas sobre front-end e dados.',
    },
    languageSwitcher: {
      selectLanguage: 'Selecionar idioma',
      selectedLanguage: 'Idioma selecionado',
    },
  },
  en: {
    nav: {
      about: 'About',
      projects: 'Projects',
      skills: 'Skills',
      experience: 'Journey',
      home: 'Home',
      mainNav: 'Main',
      contact: 'Contact',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      skip: 'Skip to content',
    },
    hero: {
      role: 'Software Engineer · Front-end Dev',
      education: 'Education',
      educationValue: 'Computer Systems (TSC)',
      status: 'Status',
      statusValue: 'Working at ParaDevs',
      bioBefore:
        "I started coding at 16 and, ever since, I've been terrible at sitting still. Today I'm a Software Engineer at ",
      bioAfter:
        ", exploring Web3 and taking that journey even further as an exchange student in China. I like turning ideas into things that actually work, taking on projects that look too hard, and finding out, along the way, how far I can go.",
      viewProjects: 'View projects',
      getInTouch: 'Get in touch',
      emailLabel: 'Email',
      photoAlt: 'Photo of Maria Clara Pereira',
    },
    about: {
      title: 'About me',
      subtitle: 'Who I am and what I build with.',
      introBefore:
        "I'm a graduate of CETI Liceu Parnaibano, where I built hands-on skills in computer maintenance, networking, ",
      introAfter: ' development, databases, and data structures — a solid foundation I carry into every project I build.',
      highlights: [
        {
          tag: '"From Piauí to the World" Program',
          title: '1st place in the UESPI track and an exchange trip to China',
          desc: 'I led a team from ideation to the final pitch, solving a real pain at UESPI. We won the track and earned the exchange trip to China.',
          stats: [{ value: '1st', label: 'place in the UESPI track' }],
        },
        {
          tag: 'Academic project · Pair',
          title: 'Top grade with half the team',
          desc: 'As a pair, we took on a project designed for three people and were one of only two pairs with the top grade. It led to a student scholarship invitation.',
          stats: [{ value: 'Top 2', label: 'pairs with the top grade' }],
        },
        {
          tag: 'Maratona Tech 2024',
          title: '35th place nationally among 2,000+ schools',
          desc: 'A health chatbot for rural areas, among more than 200,000 students across Brazil.',
          stats: [{ value: '35th', label: 'place nationally' }],
        },
      ],
    },
    projects: {
      title: 'Projects',
      subtitle: 'Front-end, back-end and Web3: what I built and what I did on each project.',
      viewLive: 'View live',
      viewRepo: 'View repository',
      moreTitle: 'More projects',
      roleLabel: 'My role',
      roles: { frontend: 'Front-end', backend: 'Back-end' },
      items: [
        {
          tag: 'App · AI & Web3',
          title: 'Xiaolee — AI Agent',
          desc: 'A kawaii-style chat interface for an AI assistant that helps with swaps, campaigns, and crypto payments. I built the entire conversational experience and the user dashboard.',
        },
        {
          tag: 'Landing Page',
          title: 'Xiaolee — Landing Page',
          desc: 'Marketing landing page for the Xiaolee platform, which turns digital presence into income. Focused on visual storytelling, animated sections, and a strong call-to-action.',
        },
        {
          tag: 'Landing Page · Tech',
          title: 'Jurisense',
          desc: 'Landing page for a legal-tech product, with a sober visual identity focused on conversion for lawyers and law firms.',
        },
        {
          tag: 'Mobile App · AI & Web3',
          title: 'Xiaolee Mobile',
          desc: 'Mobile version of the Xiaolee AI assistant, available to download straight from the platform landing page.',
        },
        {
          tag: 'Landing Page & App · Mobility',
          title: 'ChegaJunto',
          desc: 'Landing page and mobile app (React Native) for university carpooling with crypto rewards on Solana, with an active pilot at the UESPI campus.',
        },
        {
          tag: 'Bot · Web3',
          title: 'Recall',
          desc: 'A group-chat bot that records decisions and commitments in Walrus Memory and answers with verifiable receipts. Built at ParaDevs for the Walrus Sessions 8 hackathon.',
        },
        {
          tag: 'Backend · Web3',
          title: 'TrackFund3',
          desc: 'A platform to invest in music on Solana, with NFTs of tokenized songs and lifetime royalty participation. I built the backend in TypeScript.',
        },
        {
          tag: 'App · Web3 & Games',
          title: 'ChainPlay',
          desc: 'Football minigames with on-chain betting on Solana, powered by real World Cup data. Every bet mints an NFT ticket that redeems the prize. Built at ParaDevs.',
        },
        {
          tag: 'Mobile App · Web3',
          title: 'ChainTax',
          desc: 'A read-only Android app that gives every transaction in a Solana wallet its US dollar value at the moment it happened, showing the source and proof behind each number. Built for the Long Tail hackathon (CoinGecko × Superteam).',
        },
      ],
    },
    skills: {
      title: 'Stack',
      subtitle: 'What I use with confidence every day.',
      groups: [{ title: 'Front-end' }, { title: 'Back-end' }],
    },
    experience: {
      title: 'Journey',
      achievementsTitle: 'Achievements',
      items: [
        {
          period: '2026 — present',
          role: 'Web3 Software Engineer | Front-end',
          desc: 'Front-end for decentralized apps: turning complex blockchain architectures into clear, fast, secure interfaces.',
        },
        {
          period: '2025 — 2026',
          role: 'IT Analyst',
          desc: 'Systems support, quality assurance and IT infrastructure for the company.',
        },
      ],
    },
    contact: {
      eyebrow: 'Contact',
      title: "Let's build something together?",
      subtitle: "I'm open to opportunities, freelance work, and good conversations about front-end and data.",
    },
    languageSwitcher: {
      selectLanguage: 'Select language',
      selectedLanguage: 'Selected language',
    },
  },
  es: {
    nav: {
      about: 'Sobre',
      projects: 'Proyectos',
      skills: 'Skills',
      experience: 'Trayectoria',
      home: 'Inicio',
      mainNav: 'Principal',
      contact: 'Contacto',
      openMenu: 'Abrir menú',
      closeMenu: 'Cerrar menú',
      skip: 'Ir al contenido',
    },
    hero: {
      role: 'Ingeniera de Software · Dev Front-end',
      education: 'Formación',
      educationValue: 'Sistemas de Computación (TSC)',
      status: 'Estado',
      statusValue: 'Trabajando en ParaDevs',
      bioBefore:
        'Empecé a programar a los 16 años y, desde entonces, he sido pésima para quedarme quieta. Hoy soy Ingeniera de Software en ',
      bioAfter:
        ', exploro Web3 y estoy llevando esa trayectoria aún más lejos como intercambista en China. Me gusta transformar ideas en cosas que funcionan, meterme en proyectos que parecen demasiado difíciles y descubrir, en el proceso, hasta dónde puedo llegar.',
      viewProjects: 'Ver proyectos',
      getInTouch: 'Hablemos',
      emailLabel: 'Correo',
      photoAlt: 'Foto de Maria Clara Pereira',
    },
    about: {
      title: 'Sobre mí',
      subtitle: 'Quién soy y con qué construyo.',
      introBefore:
        'Me gradué del CETI Liceu Parnaibano, donde desarrollé habilidades prácticas en mantenimiento de computadoras, redes, desarrollo en ',
      introAfter: ', bases de datos y estructuras de datos — una base sólida que llevo a cada proyecto que construyo.',
      highlights: [
        {
          tag: 'Programa "Do Piauí para o Mundo"',
          title: '1er lugar en la ruta UESPI e intercambio a China',
          desc: 'Lideré un equipo desde la ideación hasta el pitch final, resolviendo un problema real de la UESPI. Ganamos la ruta y el intercambio a China.',
          stats: [{ value: '1º', label: 'lugar en la ruta UESPI' }],
        },
        {
          tag: 'Proyecto académico · Dupla',
          title: 'Nota máxima con la mitad del equipo',
          desc: 'En dupla, asumimos solas un proyecto pensado para tres personas y fuimos una de las dos únicas duplas con nota máxima. Resultó en una invitación a una beca estudiantil.',
          stats: [{ value: 'Top 2', label: 'duplas con nota máxima' }],
        },
        {
          tag: 'Maratona Tech 2024',
          title: '35º lugar nacional entre más de 2 mil escuelas',
          desc: 'Un chatbot de salud para zonas rurales, entre más de 200 mil estudiantes de todo Brasil.',
          stats: [{ value: '35º', label: 'lugar nacional' }],
        },
      ],
    },
    projects: {
      title: 'Proyectos',
      subtitle: 'Front-end, back-end y Web3: lo que construí y mi rol en cada proyecto.',
      viewLive: 'Ver en vivo',
      viewRepo: 'Ver repositorio',
      moreTitle: 'Otros proyectos',
      roleLabel: 'Mi rol',
      roles: { frontend: 'Front-end', backend: 'Back-end' },
      items: [
        {
          tag: 'App · IA & Web3',
          title: 'Xiaolee — AI Agent',
          desc: 'Interfaz de chat estilo kawaii para un asistente de IA que ayuda con swaps, campañas y pagos en cripto. Construí toda la experiencia conversacional y el dashboard del usuario.',
        },
        {
          tag: 'Landing Page',
          title: 'Xiaolee — Landing Page',
          desc: 'Landing page de marketing para la plataforma Xiaolee, que transforma presencia digital en ingresos. Enfocada en storytelling visual, secciones animadas y un fuerte call-to-action.',
        },
        {
          tag: 'Landing Page · Tech',
          title: 'Jurisense',
          desc: 'Landing page para un producto de tecnología jurídica, con identidad visual sobria y enfoque en conversión para abogados y despachos jurídicos.',
        },
        {
          tag: 'App Móvil · IA & Web3',
          title: 'Xiaolee Mobile',
          desc: 'Versión móvil del asistente de IA Xiaolee, con descarga disponible directamente desde la landing page de la plataforma.',
        },
        {
          tag: 'Landing Page & App · Movilidad',
          title: 'ChegaJunto',
          desc: 'Landing page y app móvil (React Native) de viajes compartidos universitarios con recompensas en cripto en Solana, con piloto activo en el campus de la UESPI.',
        },
        {
          tag: 'Bot · Web3',
          title: 'Recall',
          desc: 'Bot de grupo que registra decisiones y compromisos en Walrus Memory y responde con recibos verificables. Desarrollado en ParaDevs para el hackathon Walrus Sessions 8.',
        },
        {
          tag: 'Backend · Web3',
          title: 'TrackFund3',
          desc: 'Plataforma para invertir en música en Solana, con NFTs de canciones tokenizadas y participación vitalicia en regalías. Responsable del desarrollo del backend en TypeScript.',
        },
        {
          tag: 'App · Web3 & Games',
          title: 'ChainPlay',
          desc: 'Minijuegos de fútbol con apuestas on-chain en Solana, con datos reales del Mundial. Cada apuesta genera un NFT-ticket que canjea el premio. Desarrollado en ParaDevs.',
        },
        {
          tag: 'App Móvil · Web3',
          title: 'ChainTax',
          desc: 'App Android de solo lectura que asigna a cada transacción de una billetera Solana su valor en dólares del momento en que ocurrió, mostrando la fuente y la prueba de cada número. Creada para el hackathon Long Tail (CoinGecko × Superteam).',
        },
      ],
    },
    skills: {
      title: 'Stack',
      subtitle: 'Lo que uso con confianza en el día a día.',
      groups: [{ title: 'Front-end' }, { title: 'Back-end' }],
    },
    experience: {
      title: 'Trayectoria',
      achievementsTitle: 'Logros',
      items: [
        {
          period: '2026 — actual',
          role: 'Ingeniera de Software Web3 | Front-end',
          desc: 'Front-end de aplicaciones descentralizadas: convierto arquitecturas complejas de blockchain en interfaces claras, rápidas y seguras.',
        },
        {
          period: '2025 — 2026',
          role: 'Analista de TI',
          desc: 'Soporte de sistemas, calidad e infraestructura de TI de la empresa.',
        },
      ],
    },
    contact: {
      eyebrow: 'Contacto',
      title: '¿Creamos algo juntos?',
      subtitle: 'Estoy abierta a oportunidades, freelances y buenas conversaciones sobre front-end y datos.',
    },
    languageSwitcher: {
      selectLanguage: 'Seleccionar idioma',
      selectedLanguage: 'Idioma seleccionado',
    },
  },
};

export function useContent(): Content {
  const { lang } = useLanguage();
  return content[lang];
}
