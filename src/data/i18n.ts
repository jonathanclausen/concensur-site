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
      homeTitle: 'Concensur | AI-agenter, procesautomatisering og integrationer',
      homeDescription:
        'Jonathan Clausen designer og bygger AI-agenter og integrationer, der automatiserer forretningskritiske processer på tværs af ERP, CRM, webshop og egne systemer, med erfaring fra distribuerede systemer i stor skala.',
    },
    nav: { home: 'Forside', services: 'Ydelser', about: 'Om mig', cta: 'Book en snak' },
    hero: {
      eyebrow: 'AI-agenter · procesautomatisering · integrationer',
      title: 'AI-agenter i drift. På tværs af jeres systemer.',
      highlight: 'i drift',
      description:
        'Jeg designer og bygger AI-agenter og integrationer, der automatiserer forretningskritiske processer på tværs af ERP, CRM, webshop, databaser og egne systemer, også de ældre. Til daglig er jeg Team Lead hos Dalux og arbejder med distribuerede systemer i stor skala. Jeg bygger med de samme krav: datakvalitet, sikkerhed, overvågning og et menneske i loopet, hvor beslutningerne er dyre.',
      cta: 'Book en uforpligtende snak',
      ctaSecondary: 'Se hvad jeg bygger',
      proofLabel: 'Har arbejdet med',
    },
    services: {
      eyebrow: 'Ydelser',
      heading: 'Hvad jeg bygger',
      intro:
        'Altid med udgangspunkt i en konkret proces, målbare resultater og en løsning, jeres organisation selv kan drive videre.',
      offers: [
        {
          audience: 'Processer',
          title: 'Procesautomatisering med AI-agenter',
          description:
            'Agenter, der håndterer hele forløb, fra indgående mail, dokument eller ordre til bogført, besvaret eller eskaleret. Med forretningsregler, godkendelsesflow og fuld sporbarhed på hver beslutning.',
          outcomes: [
            'Ende-til-ende-automatisering, ikke enkeltstående scripts',
            'Godkendelse og eskalering, hvor risikoen er høj',
            'Sporbarhed på alt, agenten beslutter og gør',
          ],
        },
        {
          audience: 'Systemer',
          title: 'Integrationsarkitektur',
          description:
            'Robuste integrationer mellem ERP, CRM, webshop, lager og egne systemer, også ældre løsninger uden moderne API\'er. Designet til at tåle fejl med køer, retries, idempotens og overvågning.',
          outcomes: [
            'Ét konsistent billede af data på tværs af systemer',
            'Tåler nedetid, fejl og høje volumener',
            'Sikker adgang for agenter via MCP og API\'er',
          ],
        },
        {
          audience: 'Data & viden',
          title: 'AI på jeres egne data',
          description:
            'Assistenter og søgning bygget på jeres dokumenter, sager og data, med rettighedsstyring, kildehenvisning og målt svarkvalitet, før løsningen møder kunder eller medarbejdere.',
          outcomes: [
            'Respekterer jeres eksisterende adgangsrettigheder',
            'Svar med kilde, der kan efterprøves',
            'Kvalitet målt med evals, ikke mavefornemmelse',
          ],
        },
      ],
      stackLabel: 'Kobler typisk til',
    },
    process: {
      eyebrow: 'Sådan arbejder jeg',
      heading: 'Fra første snak til en løsning, I stoler på',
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
        { company: 'Concensur', role: 'Selvstændig udvikler', date: '2019 –', description: 'Procesautomatisering, integrationsarkitektur og systemudvikling for virksomheder.', current: true },
        { company: 'Dalux', role: 'Software Developer', date: '2024 – 2025', description: 'Udvikling i en skaleret, distribueret arkitektur.', current: false },
        { company: 'cBrain', role: 'Software Developer', date: '2021 – 2023', description: 'R&D på integrationer og processer i F2-platformen: DSL, DevOps-pipelines, REST API og et BDD-testframework.', current: false },
      ],
    },
    about: {
      heading: 'Om mig',
      name: 'Jonathan Clausen',
      role: 'Datalog · Team Lead hos Dalux · Concensur',
      text: [
        'Jeg er datalog fra Københavns Universitet og har bygget software professionelt siden 2019. Til daglig leder jeg et udviklerteam hos Dalux, hvor vi arbejder i en skaleret arkitektur, som skal holde, når der kommer mere data, flere brugere og flere agenter til.',
        'Gennem Concensur bruger jeg den erfaring på virksomheder, der vil automatisere for alvor. Jeg kan lide opgaver, hvor man kan måle effekten bagefter, og jeg siger det gerne, hvis en agent ikke er det rigtige svar.',
      ],
      facts: [
        { label: 'Uddannelse', value: 'Datalog, KU' },
        { label: 'Til daglig', value: 'Team Lead, Dalux' },
        { label: 'Selvstændig siden', value: '2019' },
      ],
    },
    contact: {
      eyebrow: 'Kontakt',
      heading: 'Hvilken proces koster jer mest i dag?',
      intro: 'Skriv et par linjer om opgaven. Så vender jeg tilbage med et ærligt bud på, om en agent eller en integration kan løse den, og hvad det kræver.',
      points: ['Første samtale er uforpligtende', 'Jeg svarer typisk inden for en hverdag', 'Du taler med den, der bygger løsningen'],
      orMail: 'Eller skriv direkte',
      email: 'Mail',
      formName: 'Navn',
      formEmail: 'E-mailadresse',
      formMessage: 'Hvad drejer det sig om?',
      formMessagePlaceholder: 'Fx: Vi modtager 300 ordrer om ugen som mail og PDF, og de tastes manuelt ind i ERP.',
      formSubmit: 'Send besked',
      formSubmitting: 'Sender...',
      formSuccess: 'Tak for din besked! Jeg vender tilbage hurtigst muligt.',
      formError: 'Der gik noget galt. Prøv igen, eller skriv direkte til jc@concensur.dk.',
    },
    footer: { terms: 'Forretningsbetingelser', rights: 'Alle rettigheder forbeholdes' },
  },
  en: {
    seo: {
      homeTitle: 'Concensur | AI agents, process automation and integrations',
      homeDescription:
        'Jonathan Clausen designs and builds AI agents and integrations that automate business-critical processes across ERP, CRM, webshop and in-house systems, drawing on experience with distributed systems at scale.',
    },
    nav: { home: 'Home', services: 'Services', about: 'About', cta: 'Book a call' },
    hero: {
      eyebrow: 'AI agents · process automation · integrations',
      title: 'AI agents in production. Across your systems.',
      highlight: 'in production',
      description:
        'I design and build AI agents and integrations that automate business-critical processes across ERP, CRM, webshop, databases and in-house systems, including the older ones. In my day job I am Team Lead at Dalux, working with distributed systems at scale. I build to the same standard: data quality, security, monitoring and a person in the loop where decisions are costly.',
      cta: 'Book a no-obligation call',
      ctaSecondary: 'See what I build',
      proofLabel: 'Worked with',
    },
    services: {
      eyebrow: 'Services',
      heading: 'What I build',
      intro: 'Always grounded in a concrete process, measurable results and a solution your organisation can run on its own.',
      offers: [
        {
          audience: 'Processes',
          title: 'Process automation with AI agents',
          description:
            'Agents that handle the whole flow, from incoming email, document or order to booked, answered or escalated. With business rules, approval flows and full traceability on every decision.',
          outcomes: ['End-to-end automation, not one-off scripts', 'Approval and escalation where the risk is high', 'Traceability on everything the agent decides and does'],
        },
        {
          audience: 'Systems',
          title: 'Integration architecture',
          description:
            'Robust integrations between ERP, CRM, webshop, inventory and in-house systems, including older ones without modern APIs. Designed to tolerate failure with queues, retries, idempotency and monitoring.',
          outcomes: ['One consistent view of data across systems', 'Tolerates downtime, errors and high volumes', 'Secure access for agents through MCP and APIs'],
        },
        {
          audience: 'Data & knowledge',
          title: 'AI on your own data',
          description:
            'Assistants and search built on your documents, cases and data, with access control, source references and measured answer quality before the solution meets customers or staff.',
          outcomes: ['Respects your existing access rights', 'Answers with sources that can be verified', 'Quality measured with evals, not gut feeling'],
        },
      ],
      stackLabel: 'Typically connects to',
    },
    process: {
      eyebrow: 'How I work',
      heading: 'From first call to a solution you trust',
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
        { company: 'Concensur', role: 'Independent developer', date: '2019 –', description: 'Process automation, integration architecture and systems development for companies.', current: true },
        { company: 'Dalux', role: 'Software Developer', date: '2024 – 2025', description: 'Development in a scaled, distributed architecture.', current: false },
        { company: 'cBrain', role: 'Software Developer', date: '2021 – 2023', description: 'R&D on integrations and processes in the F2 platform: DSL, DevOps pipelines, REST API and a BDD test framework.', current: false },
      ],
    },
    about: {
      heading: 'About me',
      name: 'Jonathan Clausen',
      role: 'Computer scientist · Team Lead at Dalux · Concensur',
      text: [
        "I hold a computer science degree from the University of Copenhagen and have built software professionally since 2019. In my day job I lead a development team at Dalux, working in a scaled architecture that has to hold up as data, users and agents grow.",
        "Through Concensur I apply that experience to companies that are serious about automation. I like work where you can measure the impact afterwards, and I'll tell you if an agent isn't the right answer.",
      ],
      facts: [
        { label: 'Education', value: 'Computer science, UCPH' },
        { label: 'Day job', value: 'Team Lead, Dalux' },
        { label: 'Independent since', value: '2019' },
      ],
    },
    contact: {
      eyebrow: 'Contact',
      heading: 'Which process costs you the most today?',
      intro: "Write a few lines about the task. I'll come back with an honest take on whether an agent or an integration can solve it, and what it takes.",
      points: ['The first call is free of obligation', 'I usually reply within one working day', "You talk to the person who builds it"],
      orMail: 'Or write directly',
      email: 'Email',
      formName: 'Name',
      formEmail: 'Email address',
      formMessage: 'What is it about?',
      formMessagePlaceholder: 'E.g. we receive 300 orders a week as email and PDF, and they are keyed into our ERP by hand.',
      formSubmit: 'Send message',
      formSubmitting: 'Sending...',
      formSuccess: "Thanks for your message! I'll get back to you soon.",
      formError: 'Something went wrong. Please try again, or email jc@concensur.dk directly.',
    },
    footer: { terms: 'Business terms', rights: 'All rights reserved' },
  },
};
