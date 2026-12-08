export type Lang = 'da' | 'en';

export interface TimelineItem {
  company: string;
  role: string;
  date: string;
  description: string;
  current: boolean;
}

export interface Offer {
  audience: string;
  title: string;
  description: string;
  outcomes: string[];
}

export interface Translations {
  seo: { homeTitle: string; homeDescription: string };
  nav: { home: string; services: string; about: string; cta: string };
  hero: {
    eyebrow: string;
    title: string;
    highlight: string;
    description: string;
    cta: string;
    ctaSecondary: string;
    proofLabel: string;
  };
  services: {
    eyebrow: string;
    heading: string;
    intro: string;
    offers: Offer[];
    stackLabel: string;
  };
  process: { eyebrow: string; heading: string; steps: [string, string][] };
  timeline: { heading: string; currentLabel: string; items: TimelineItem[] };
  about: {
    heading: string;
    name: string;
    role: string;
    text: string[];
    facts: { label: string; value: string }[];
  };
  contact: {
    eyebrow: string;
    heading: string;
    intro: string;
    points: string[];
    orMail: string;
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
  footer: { terms: string; rights: string };
}

export const TRANSLATIONS: Record<Lang, Translations> = {
  da: {
    seo: {
      homeTitle: 'Concensur | AI-agenter, automatisering og integrationer',
      homeDescription:
        'Jonathan Clausen hjælper virksomheder og udviklingsteams med at sætte AI-agenter i drift: automatisering af manuelle processer, integrationer til e-conomic og jeres egne systemer, og kodeagenter, der leverer kode, der holder.',
    },
    nav: { home: 'Forside', services: 'Ydelser', about: 'Om mig', cta: 'Book en snak' },
    hero: {
      eyebrow: 'AI-agenter · automatisering · integrationer',
      title: 'AI-agenter, der laver rigtigt arbejde. Ikke demoer.',
      highlight: 'rigtigt arbejde',
      description:
        'Jeg hjælper virksomheder og udviklingsteams med at sætte AI-agenter i drift: koblet til jeres systemer, testet mod rigtige data og med et menneske i loopet, hvor det betyder noget. Til daglig leder jeg et udviklerteam hos Dalux. Gennem Concensur bygger jeg de samme løsninger for andre.',
      cta: 'Book en uforpligtende snak',
      ctaSecondary: 'Se hvad jeg kan hjælpe med',
      proofLabel: 'Har arbejdet med',
    },
    services: {
      eyebrow: 'Ydelser',
      heading: 'Tre måder, jeg kan hjælpe på',
      intro:
        'Fælles for dem alle: vi starter med én konkret opgave, måler om den bliver løst, og bygger videre derfra.',
      offers: [
        {
          audience: 'For virksomheder',
          title: 'Automatisering med AI-agenter',
          description:
            'Agenter, der overtager det gentagne arbejde i ordre-, økonomi- og kundeflows. De læser data, slår op i jeres systemer, træffer beslutninger inden for faste rammer og sender det svære videre til en medarbejder.',
          outcomes: [
            'Færre manuelle tastetrin i bogføring, ordrer og support',
            'Svar ud fra jeres egne dokumenter, med kilde på',
            'Logning af alt, agenten gør',
          ],
        },
        {
          audience: 'For udviklingsteams',
          title: 'Kodeagenter, der leverer',
          description:
            'Jeg sætter kodeagenter op, så de kender jeres kodebase og konventioner, og bygger review- og testprocessen omkring dem. Målet er pull requests, teamet tør merge, ikke flere demoer.',
          outcomes: [
            'AGENTS.md og instruktionsfiler til jeres kodebase',
            'MCP-adgang til jeres interne værktøjer',
            'Evals, tests og review, der fanger fejl tidligt',
          ],
        },
        {
          audience: 'For begge',
          title: 'Integrationer og systemudvikling',
          description:
            'Fundamentet under agenterne: integrationer mellem ERP, webshop og interne systemer, og .NET-udvikling, der holder i drift. Erfaring fra skalerede, shardede arkitekturer hos Dalux.',
          outcomes: [
            'e-conomic, Dinero, webshops og egne API\'er',
            'C#, ASP.NET, MSSQL, Angular og React',
            'Rettigheder, logning og drift i orden fra start',
          ],
        },
      ],
      stackLabel: 'Værktøjskassen',
    },
    process: {
      eyebrow: 'Sådan arbejder jeg',
      heading: 'Fra idé til noget, teamet stoler på',
      steps: [
        ['Afklaring', 'Vi finder den opgave, hvor en agent eller integration sparer mest tid, og aftaler, hvordan vi måler, om den virker.'],
        ['Prototype', 'En fungerende løsning på rigtige data inden for få dage. I ser, hvad den kan, og hvad den ikke kan.'],
        ['Integration', 'Koblet til jeres systemer med rettigheder, logning og et menneske i loopet, hvor det giver mening.'],
        ['Overlevering', 'Tests, evals og dokumentation, så jeres team selv kan drive og forbedre løsningen.'],
      ],
    },
    timeline: {
      heading: 'Karriere',
      currentLabel: 'Nu',
      items: [
        { company: 'Dalux', role: 'Team Lead', date: '2025 –', description: 'Leder et udviklerteam og er fortsat med i det tekniske arbejde på skalerede .NET-systemer.', current: true },
        { company: 'Concensur', role: 'Selvstændig udvikler', date: '2019 –', description: 'Automatisering, integrationer og systemudvikling for mindre og mellemstore virksomheder.', current: true },
        { company: 'Dalux', role: 'Software Developer', date: '2024 – 2025', description: 'Udvikling i en skaleret, shardet arkitektur.', current: false },
        { company: 'cBrain', role: 'Software Developer', date: '2021 – 2023', description: 'R&D på integrationer og processer i F2-platformen: DSL, DevOps-pipelines, REST API og et BDD-testframework.', current: false },
      ],
    },
    about: {
      heading: 'Om mig',
      name: 'Jonathan Clausen',
      role: 'Datalog · Team Lead hos Dalux · Concensur',
      text: [
        'Jeg er datalog fra Københavns Universitet og har bygget software professionelt siden 2019. Til daglig leder jeg et udviklerteam hos Dalux, hvor vi arbejder i en skaleret arkitektur, som skal holde, når der kommer mere data, flere brugere og flere agenter til.',
        'Den erfaring tager jeg med ud til mindre virksomheder gennem Concensur. Jeg kan lide opgaver, hvor man kan pege på det manuelle arbejde, der forsvinder, og jeg siger det gerne, hvis en agent ikke er det rigtige svar.',
      ],
      facts: [
        { label: 'Uddannelse', value: 'Datalog, KU' },
        { label: 'Til daglig', value: 'Team Lead, Dalux' },
        { label: 'Selvstændig siden', value: '2019' },
      ],
    },
    contact: {
      eyebrow: 'Kontakt',
      heading: 'Hvad tager for meget tid hos jer i dag?',
      intro: 'Skriv et par linjer om opgaven. Så vender jeg tilbage med et ærligt bud på, om en agent eller en integration kan løse den, og hvad det kræver.',
      points: ['Første samtale er uforpligtende', 'Jeg svarer typisk inden for en hverdag', 'Du taler med den, der bygger løsningen'],
      orMail: 'Eller skriv direkte',
      email: 'Mail',
      formName: 'Navn',
      formEmail: 'E-mailadresse',
      formMessage: 'Hvad drejer det sig om?',
      formMessagePlaceholder: 'Fx: Vi bruger to timer om dagen på at taste ordrer fra mails ind i e-conomic.',
      formSubmit: 'Send besked',
      formSubmitting: 'Sender...',
      formSuccess: 'Tak for din besked! Jeg vender tilbage hurtigst muligt.',
      formError: 'Der gik noget galt. Prøv igen, eller skriv direkte til jc@concensur.dk.',
    },
    footer: { terms: 'Forretningsbetingelser', rights: 'Alle rettigheder forbeholdes' },
  },
  en: {
    seo: {
      homeTitle: 'Concensur | AI agents, automation and integrations',
      homeDescription:
        'Jonathan Clausen helps companies and development teams put AI agents into production: automating manual processes, integrating with your ERP and in-house systems, and coding agents that ship code you can trust.',
    },
    nav: { home: 'Home', services: 'Services', about: 'About', cta: 'Book a call' },
    hero: {
      eyebrow: 'AI agents · automation · integrations',
      title: 'AI agents that do real work. Not demos.',
      highlight: 'real work',
      description:
        'I help companies and development teams put AI agents into production: connected to your systems, tested on real data, with a person in the loop where it matters. In my day job I lead a development team at Dalux. Through Concensur I build the same kind of solutions for others.',
      cta: 'Book a no-obligation call',
      ctaSecondary: 'See how I can help',
      proofLabel: 'Worked with',
    },
    services: {
      eyebrow: 'Services',
      heading: 'Three ways I can help',
      intro: 'Common to all of them: we start with one concrete task, measure whether it gets solved, and build from there.',
      offers: [
        {
          audience: 'For companies',
          title: 'Automation with AI agents',
          description:
            'Agents that take over the repetitive work in order, finance and customer flows. They read data, look things up in your systems, make decisions within fixed boundaries and hand the hard cases to a person.',
          outcomes: ['Fewer manual steps in bookkeeping, orders and support', 'Answers from your own documents, with sources', 'Everything the agent does is logged'],
        },
        {
          audience: 'For development teams',
          title: 'Coding agents that ship',
          description:
            'I set up coding agents so they know your codebase and conventions, and build the review and test process around them. The goal is pull requests your team is happy to merge, not more demos.',
          outcomes: ['AGENTS.md and instruction files for your codebase', 'MCP access to your internal tools', 'Evals, tests and review that catch mistakes early'],
        },
        {
          audience: 'For both',
          title: 'Integrations and systems development',
          description:
            'The foundation under the agents: integrations between ERP, webshop and in-house systems, and .NET development that holds up in production. Experience from scaled, sharded architectures at Dalux.',
          outcomes: ['ERP, webshops and your own APIs', 'C#, ASP.NET, MSSQL, Angular and React', 'Permissions, logging and operations sorted from day one'],
        },
      ],
      stackLabel: 'Toolbox',
    },
    process: {
      eyebrow: 'How I work',
      heading: 'From idea to something your team trusts',
      steps: [
        ['Map', 'We find the task where an agent or integration saves the most time, and agree how we will measure that it works.'],
        ['Prototype', 'A working solution on real data within days. You see what it can do, and what it cannot.'],
        ['Connect', 'Connected to your systems with permissions, logging and a person in the loop where it makes sense.'],
        ['Hand over', 'Tests, evals and documentation so your team can run and improve it yourselves.'],
      ],
    },
    timeline: {
      heading: 'Career',
      currentLabel: 'Now',
      items: [
        { company: 'Dalux', role: 'Team Lead', date: '2025 –', description: 'Leading a development team while staying hands-on with scaled .NET systems.', current: true },
        { company: 'Concensur', role: 'Independent developer', date: '2019 –', description: 'Automation, integrations and systems development for small and mid-sized companies.', current: true },
        { company: 'Dalux', role: 'Software Developer', date: '2024 – 2025', description: 'Development in a scaled, sharded architecture.', current: false },
        { company: 'cBrain', role: 'Software Developer', date: '2021 – 2023', description: 'R&D on integrations and processes in the F2 platform: DSL, DevOps pipelines, REST API and a BDD test framework.', current: false },
      ],
    },
    about: {
      heading: 'About me',
      name: 'Jonathan Clausen',
      role: 'Computer scientist · Team Lead at Dalux · Concensur',
      text: [
        "I hold a computer science degree from the University of Copenhagen and have built software professionally since 2019. In my day job I lead a development team at Dalux, working in a scaled architecture that has to hold up as data, users and agents grow.",
        "I bring that experience to smaller companies through Concensur. I like work where you can point to the manual effort that disappears, and I'll tell you if an agent isn't the right answer.",
      ],
      facts: [
        { label: 'Education', value: 'Computer science, UCPH' },
        { label: 'Day job', value: 'Team Lead, Dalux' },
        { label: 'Independent since', value: '2019' },
      ],
    },
    contact: {
      eyebrow: 'Contact',
      heading: 'What takes too much time in your business today?',
      intro: "Write a few lines about the task. I'll come back with an honest take on whether an agent or an integration can solve it, and what it takes.",
      points: ['The first call is free of obligation', 'I usually reply within one working day', "You talk to the person who builds it"],
      orMail: 'Or write directly',
      email: 'Email',
      formName: 'Name',
      formEmail: 'Email address',
      formMessage: 'What is it about?',
      formMessagePlaceholder: 'E.g. we spend two hours a day typing orders from emails into our ERP.',
      formSubmit: 'Send message',
      formSubmitting: 'Sending...',
      formSuccess: "Thanks for your message! I'll get back to you soon.",
      formError: 'Something went wrong. Please try again, or email jc@concensur.dk directly.',
    },
    footer: { terms: 'Business terms', rights: 'All rights reserved' },
  },
};
