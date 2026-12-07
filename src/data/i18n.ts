export type Lang = 'da' | 'en';


export interface TimelineItem {
  company: string;
  role: string;
  date: string;
  location: string;
  description: string;
  current: boolean;
}

export interface Translations {
  seo: {
    homeTitle: string;
    homeDescription: string;
  };
  nav: {
    home: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    description: string;
    cta: string;
    ctaSecondary: string;
  };
  competencies: {
    heading: string;
    subheading: string;
    items: { title: string; description: string }[];
  };
  workedWith: {
    heading: string;
    subheading: string;
    employers: string;
    clients: string;
  };
  timeline: {
    heading: string;
    subheading: string;
    currentLabel: string;
    items: TimelineItem[];
  };
  about: {
    heading: string;
    name: string;
    role: string;
    text: string[];
    statYears: string;
    statCompanies: string;
    statSince: string;
  };
  contact: {
    heading: string;
    subheading: string;
    orForm: string;
    email: string;
    formName: string;
    formEmail: string;
    formMessage: string;
    formMessagePlaceholder: string;
    formSubmit: string;
    formSubmitting: string;
    formSuccess: string;
    formError: string;
  };
  footer: {
    terms: string;
    rights: string;
  };
}

export const TRANSLATIONS: Record<Lang, Translations> = {
  da: {
    seo: {
      homeTitle: 'Concensur | Full-stack .NET-udvikler',
      homeDescription:
        'Softwareudvikler med speciale i full-stack .NET-udvikling i skalerede arkitekturer. Tager freelanceprojekter inden for webudvikling, e-commerce og automatisering.',
    },
    nav: {
      home: 'Forside',
    },
    hero: {
      eyebrow: 'Full-stack .NET-udvikler',
      title: 'Jeg bygger software, der driver din forretning fremad',
      subtitle: '.NET · Full Stack · Skaleret arkitektur',
      description:
        'Jeg er softwareudvikler med speciale i full-stack .NET-udvikling i skalerede, shardede arkitekturer. Ved siden af mit daglige arbejde tager jeg freelanceprojekter inden for webudvikling, e-commerce og automatisering, hvor jeg hjælper virksomheder med at optimere deres processer og skabe robuste, skræddersyede løsninger.',
      cta: 'Kontakt mig',
      ctaSecondary: 'Se mine kompetencer',
    },
    competencies: {
      heading: 'Kompetencer',
      subheading: 'Hvad jeg kan hjælpe dig med',
      items: [
        {
          title: 'Agentic engineering',
          description:
            'Jeg arbejder dagligt med AI-kodeagenter på tværs af modeller og værktøjer og hjælper teams med at få dem til at levere kode, der holder i produktion: kontekst og instruktioner til kodebasen, MCP-integrationer til egne systemer, og review- og testprocesser omkring agenternes arbejde. Jeg bygger også agentbaserede løsninger, hvor LLM\'er med værktøjskald automatiserer forretningsprocesser fra ende til anden.',
        },
        {
          title: 'AI-agenter i forretningen',
          description:
            'Agenter, der overtager gentagne opgaver i ordre-, økonomi- og kundeflows: de læser data, slår op i jeres systemer, tager beslutninger inden for faste rammer og sender det svære videre til et menneske.',
        },
        {
          title: 'MCP-servere og integrationer',
          description:
            'Jeg giver agenterne sikker adgang til jeres egne systemer via MCP-servere og API\'er: ERP som e-conomic, webshops, databaser og interne værktøjer, med styr på rettigheder og logning.',
        },
        {
          title: 'RAG og vektordatabaser',
          description:
            'Agenter og chatbots, der svarer ud fra jeres egne dokumenter, manualer og data: embeddings, vektordatabaser, hybrid søgning og reranking, så svarene er præcise og kan spores tilbage til kilden.',
        },
        {
          title: 'Kontekst, evals og kvalitet',
          description:
            'Instruktionsfiler, skills og hooks, der lærer agenten jeres konventioner, og evals, tests og code review, der fanger fejl, før de når produktion. Det er forskellen på en demo og noget, teamet stoler på.',
        },
        {
          title: '.NET og full-stack',
          description:
            'Fundamentet under agenterne: C#, ASP.NET, Entity Framework og MSSQL i backend, Angular og React i frontend. Jeg leder til daglig et udviklerteam hos Dalux.',
        },
        {
          title: 'Skaleret arkitektur',
          description:
            'Erfaring med software i skalerede, shardede arkitekturer, hvor performance, datakonsistens og drift skal holde, når både systemet og agenterne der arbejder i det, vokser.',
        },
      ],
    },
    workedWith: {
      heading: 'Har arbejdet med',
      subheading: 'Virksomheder jeg har arbejdet for og med',
      employers: 'Ansættelser',
      clients: 'Freelancekunder',
    },
    timeline: {
      heading: 'Karriere',
      subheading: 'Min professionelle rejse',
      currentLabel: 'Nuværende',
      items: [
        {
          company: 'Dalux',
          role: 'Team Lead',
          date: 'Jul. 2025 – nu',
          location: 'København Ø',
          description:
            'Fører et udviklerteam og er fortsat aktiv i det tekniske arbejde med skalerede .NET-systemer.',
          current: true,
        },
        {
          company: 'Dalux',
          role: 'Software Developer',
          date: 'Sep. 2024 – jul. 2025',
          location: 'København',
          description: 'Udviklede software i en skaleret, shardet arkitektur hos Dalux.',
          current: false,
        },
        {
          company: 'Concensur · Freelance',
          role: 'Software Developer',
          date: 'Jan. 2019 – nu',
          location: 'Region Hovedstaden',
          description:
            'Freelance full-stack-udvikling for en bred vifte af kunder med fokus på systemintegration, procesautomatisering og workflow-optimering.',
          current: true,
        },
        {
          company: 'cBrain',
          role: 'Software Developer',
          date: 'Feb. 2023 – nov. 2023',
          location: 'København',
          description:
            'Del af R&D-teamet for processer og integrationer; bidrog til cBrains domænespecifikke sprog (DSL), VSCode-plugins, DevOps-pipelines og F2 REST API\'et. Tech: .NET, C#, MSSQL, ElasticSearch, REST, Node.js, TypeScript.',
          current: false,
        },
        {
          company: 'cBrain',
          role: 'Software Developer',
          date: 'Sep. 2022 – feb. 2023',
          location: 'København',
          description:
            'Udviklede skræddersyede integrationer og løsninger oven på F2-platformen for kunder i den centrale administration, med fokus på robusthed og effektivitet i produktion.',
          current: false,
        },
        {
          company: 'cBrain',
          role: 'Student Software Developer',
          date: 'Jun. 2021 – sep. 2022',
          location: 'København',
          description:
            'Udviklede et BDD-testframework til cBrains lavkode-sprog, ledte konverteringen af den interne DevOps-arbejdsgang til Git, og byggede en allokeringsplatform oven på Azure DevOps.',
          current: false,
        },
      ],
    },
    about: {
      heading: 'Om mig',
      name: 'Jonathan Clausen',
      role: 'Softwareudvikler',
      text: [
        'Jeg er datalog uddannet fra Københavns Universitet med en passion for softwareudvikling og digital innovation. I dag arbejder jeg som full-stack .NET-udvikler hos Dalux, hvor jeg er med til at bygge software i en skaleret, shardet arkitektur. Tidligere har jeg arbejdet som softwareudvikler hos cBrain.',
        'Siden 2019 har jeg desuden taget freelanceprojekter ved siden af mit faste arbejde, hvor jeg har haft mulighed for at bidrage til en bred vifte af projekter — fra skalerbare webapplikationer til procesautomatisering.',
        'Med en solid teknisk baggrund og erfaring fra både store virksomheder og mindre, fleksible projekter, er jeg i stand til at håndtere både komplekse tekniske udfordringer og udviklingsprojekter med fokus på resultater.',
      ],
      statYears: 'års erfaring',
      statCompanies: 'virksomheder',
      statSince: 'freelance siden',
    },
    contact: {
      heading: 'Har du lyst til en samtale?',
      subheading: 'Kontakt mig på jc@concensur.dk',
      orForm: 'Eller via formularen.',
      email: 'Email',
      formName: 'Navn',
      formEmail: 'E-mailadresse',
      formMessage: 'Besked',
      formMessagePlaceholder: 'Fortæl mig om dit projekt...',
      formSubmit: 'Send',
      formSubmitting: 'Sender...',
      formSuccess: 'Tak for din besked! Jeg vender tilbage hurtigst muligt.',
      formError: 'Der gik noget galt. Prøv igen, eller skriv direkte til jc@concensur.dk.',
    },
    footer: {
      terms: 'Forretningsbetingelser',
      rights: 'Alle rettigheder forbeholdes',
    },
  },
  en: {
    seo: {
      homeTitle: 'Concensur | Full-stack .NET Developer',
      homeDescription:
        'Software developer specializing in full-stack .NET development within scaled architectures. Available for freelance projects in web development, e-commerce, and automation.',
    },
    nav: {
      home: 'Home',
    },
    hero: {
      eyebrow: 'Full-stack .NET Developer',
      title: 'I build software that moves your business forward',
      subtitle: '.NET · Full Stack · Scalable Architecture',
      description:
        "I'm a software developer specializing in full-stack .NET development within scaled, sharded architectures. Alongside my day-to-day work, I take on freelance projects in web development, e-commerce, and automation, helping businesses optimize their processes and build robust, tailored solutions.",
      cta: 'Contact me',
      ctaSecondary: 'See my skills',
    },
    competencies: {
      heading: 'Competencies',
      subheading: 'What I can help you with',
      items: [
        {
          title: 'Agentic engineering',
          description:
            'I work with AI coding agents across models and tools every day and help teams get them to ship code that holds up in production: context and instructions for the codebase, MCP integrations with in-house systems, and review and test processes around the agents\' work. I also build agent-based solutions where LLMs with tool calling automate business processes end to end.',
        },
        {
          title: 'AI agents in the business',
          description:
            'Agents that take over repetitive work in order, finance and customer flows: they read data, look things up in your systems, make decisions within fixed boundaries and hand the hard cases to a person.',
        },
        {
          title: 'MCP servers and integrations',
          description:
            'I give agents safe access to your own systems through MCP servers and APIs: ERP such as e-conomic, webshops, databases and internal tools, with permissions and logging under control.',
        },
        {
          title: 'RAG and vector databases',
          description:
            'Agents and chatbots that answer from your own documents, manuals and data: embeddings, vector databases, hybrid search and reranking, so answers are accurate and can be traced back to the source.',
        },
        {
          title: 'Context, evals and quality',
          description:
            'Instruction files, skills and hooks that teach the agent your conventions, and evals, tests and code review that catch mistakes before they reach production. That is the difference between a demo and something the team trusts.',
        },
        {
          title: '.NET and full-stack',
          description:
            'The foundation under the agents: C#, ASP.NET, Entity Framework and MSSQL on the backend, Angular and React on the frontend. In my day job I lead a development team at Dalux.',
        },
        {
          title: 'Scaled architecture',
          description:
            'Experience with software in scaled, sharded architectures, where performance, data consistency and operations have to hold up as both the system and the agents working in it grow.',
        },
      ],
    },
    workedWith: {
      heading: 'Worked with',
      subheading: 'Companies I have worked for and with',
      employers: 'Employers',
      clients: 'Freelance clients',
    },
    timeline: {
      heading: 'Career',
      subheading: 'My professional journey',
      currentLabel: 'Current',
      items: [
        {
          company: 'Dalux',
          role: 'Team Lead',
          date: 'Jul 2025 – Present',
          location: 'Copenhagen Ø',
          description:
            'Leading a development team while staying hands-on with the technical work on scaled .NET systems.',
          current: true,
        },
        {
          company: 'Dalux',
          role: 'Software Developer',
          date: 'Sep 2024 – Jul 2025',
          location: 'Copenhagen',
          description: 'Developed software within a scaled, sharded architecture at Dalux.',
          current: false,
        },
        {
          company: 'Concensur · Freelance',
          role: 'Software Developer',
          date: 'Jan 2019 – Present',
          location: 'Capital Region, Denmark',
          description:
            'Freelance full-stack development for a wide range of clients, focused on system integration, process automation, and workflow optimization.',
          current: true,
        },
        {
          company: 'cBrain',
          role: 'Software Developer',
          date: 'Feb 2023 – Nov 2023',
          location: 'Copenhagen',
          description:
            "Part of the R&D team for processes and integrations; contributed to cBrain's proprietary DSL, VSCode plugins, DevOps pipelines, and the F2 REST API. Tech: .NET, C#, MSSQL, ElasticSearch, REST, Node.js, TypeScript.",
          current: false,
        },
        {
          company: 'cBrain',
          role: 'Software Developer',
          date: 'Sep 2022 – Feb 2023',
          location: 'Copenhagen',
          description:
            'Built tailored integrations and solutions on top of the F2 platform for clients in the central administration domain, with a focus on robustness and production efficiency.',
          current: false,
        },
        {
          company: 'cBrain',
          role: 'Student Software Developer',
          date: 'Jun 2021 – Sep 2022',
          location: 'Copenhagen',
          description:
            "Built a BDD testing framework for cBrain's low-code language, led the conversion of the internal DevOps workflow to Git, and built a resource-allocation platform on top of Azure DevOps.",
          current: false,
        },
      ],
    },
    about: {
      heading: 'About me',
      name: 'Jonathan Clausen',
      role: 'Software Developer',
      text: [
        "I hold a computer science degree from the University of Copenhagen, with a passion for software development and digital innovation. I currently work as a full-stack .NET developer at Dalux, building software within a scaled, sharded architecture. I previously worked as a software developer at cBrain.",
        "Since 2019, I've also taken on freelance projects alongside my full-time role, contributing to a wide range of work — from scalable web applications to process automation.",
        "With a solid technical background and experience from both large companies and smaller, flexible projects, I'm equipped to handle complex technical challenges as well as results-focused development work.",
      ],
      statYears: 'years experience',
      statCompanies: 'companies',
      statSince: 'freelance since',
    },
    contact: {
      heading: 'Fancy a chat?',
      subheading: 'Contact me at jc@concensur.dk',
      orForm: 'Or via the form.',
      email: 'Email',
      formName: 'Name',
      formEmail: 'Email address',
      formMessage: 'Message',
      formMessagePlaceholder: 'Tell me about your project...',
      formSubmit: 'Send',
      formSubmitting: 'Sending...',
      formSuccess: "Thanks for your message! I'll get back to you soon.",
      formError: 'Something went wrong. Please try again, or email jc@concensur.dk directly.',
    },
    footer: {
      terms: 'Business terms',
      rights: 'All rights reserved',
    },
  },
};
