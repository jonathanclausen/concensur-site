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
      homeTitle: 'Concensur | Automatisering og integrationer med AI-agenter',
      homeDescription:
        'Jonathan Clausen automatiserer manuelle opgaver i ordre-, økonomi- og kundeflows med AI-agenter og integrationer til de systemer, I allerede bruger: økonomisystem, webshop, CRM, lager og egne løsninger.',
    },
    nav: { home: 'Forside', services: 'Ydelser', about: 'Om mig', cta: 'Book en snak' },
    hero: {
      eyebrow: 'Automatisering · integrationer · AI-agenter',
      title: 'Automatisér det manuelle arbejde, der stjæler jeres tid.',
      highlight: 'manuelle arbejde',
      description:
        'Jeg bygger AI-agenter og integrationer, der klarer de gentagne opgaver i ordre-, økonomi- og kundeflows, koblet til de systemer, I allerede bruger, uanset om det er økonomisystem, webshop, CRM eller jeres egne løsninger. Det svære sendes stadig videre til en medarbejder. Til daglig leder jeg et udviklerteam hos Dalux. Gennem Concensur bygger jeg løsninger for mindre og mellemstore virksomheder.',
      cta: 'Book en uforpligtende snak',
      ctaSecondary: 'Se hvad jeg kan hjælpe med',
      proofLabel: 'Har arbejdet med',
    },
    services: {
      eyebrow: 'Ydelser',
      heading: 'Hvor jeg typisk sparer jer tid',
      intro:
        'Vi starter altid med én konkret opgave, måler om den bliver løst, og bygger videre derfra.',
      offers: [
        {
          audience: 'Ordrer & økonomi',
          title: 'Automatisering af ordrer og bogføring',
          description:
            'En agent, der læser ordre-mails, fakturaer og bilag, slår kunder og varer op og opretter det i jeres økonomi- eller ordresystem. Det, der ikke passer i skabelonen, lander hos en medarbejder til godkendelse.',
          outcomes: [
            'Færre timer med tastearbejde hver uge',
            'Færre fejl i ordrer og bogføring',
            'Fuld log over alt, agenten har gjort',
          ],
        },
        {
          audience: 'Systemer',
          title: 'Integrationer, der fjerner dobbeltarbejde',
          description:
            'Webshop, økonomisystem, lager og CRM, der taler sammen, så data kun tastes ind ét sted. Bygget til at holde i drift, med overvågning og besked, hvis noget fejler.',
          outcomes: [
            'Alle systemer med et API, også jeres egne',
            'Data, der passer på tværs af systemerne',
            'Rettigheder og logning i orden fra start',
          ],
        },
        {
          audience: 'Viden & support',
          title: 'En assistent, der kender jeres forretning',
          description:
            'En AI-assistent, der svarer kunder eller kolleger ud fra jeres egne manualer, produktdata og tidligere sager, og som altid viser, hvor svaret kommer fra.',
          outcomes: [
            'Hurtigere svar i kundeservice',
            'Svar med kilde, så de kan tjekkes',
            'I bestemmer, hvad den har adgang til',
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
        { company: 'Concensur', role: 'Selvstændig udvikler', date: '2019 –', description: 'Automatisering, integrationer og systemudvikling for mindre og mellemstore virksomheder.', current: true },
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
      formMessagePlaceholder: 'Fx: Vi bruger to timer om dagen på at taste ordrer fra mails ind i økonomisystemet.',
      formSubmit: 'Send besked',
      formSubmitting: 'Sender...',
      formSuccess: 'Tak for din besked! Jeg vender tilbage hurtigst muligt.',
      formError: 'Der gik noget galt. Prøv igen, eller skriv direkte til jc@concensur.dk.',
    },
    footer: { terms: 'Forretningsbetingelser', rights: 'Alle rettigheder forbeholdes' },
  },
  en: {
    seo: {
      homeTitle: 'Concensur | Automation and integrations with AI agents',
      homeDescription:
        'Jonathan Clausen automates manual work in order, finance and customer flows with AI agents and integrations to your ERP, webshop and in-house systems.',
    },
    nav: { home: 'Home', services: 'Services', about: 'About', cta: 'Book a call' },
    hero: {
      eyebrow: 'Automation · integrations · AI agents',
      title: 'Automate the manual work that eats your time.',
      highlight: 'manual work',
      description:
        'I build AI agents and integrations that handle the repetitive work in order, finance and customer flows, connected to the systems you already use, such as your ERP and webshop. The hard cases still go to a person. In my day job I lead a development team at Dalux. Through Concensur I build solutions for small and mid-sized companies.',
      cta: 'Book a no-obligation call',
      ctaSecondary: 'See how I can help',
      proofLabel: 'Worked with',
    },
    services: {
      eyebrow: 'Services',
      heading: 'Where I typically save you time',
      intro: 'We always start with one concrete task, measure whether it gets solved, and build from there.',
      offers: [
        {
          audience: 'Orders & finance',
          title: 'Automated orders and bookkeeping',
          description:
            'An agent that reads order emails, invoices and receipts, looks up customers and products and enters them in your ERP. Anything that does not fit the template goes to a person for approval.',
          outcomes: ['Fewer hours of data entry every week', 'Fewer errors in orders and bookkeeping', 'A full log of everything the agent did'],
        },
        {
          audience: 'Systems',
          title: 'Integrations that remove double work',
          description:
            'Webshop, ERP, inventory and CRM that talk to each other, so data is entered in one place only. Built to hold up in production, with monitoring and alerts if something fails.',
          outcomes: ['Any system with an API, including your own', 'Data that matches across systems', 'Permissions and logging sorted from day one'],
        },
        {
          audience: 'Knowledge & support',
          title: 'An assistant that knows your business',
          description:
            'An AI assistant that answers customers or colleagues from your own manuals, product data and past cases, and always shows where the answer came from.',
          outcomes: ['Faster answers in customer service', 'Answers with sources, so they can be checked', 'You decide what it can access'],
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
        { company: 'Concensur', role: 'Independent developer', date: '2019 –', description: 'Automation, integrations and systems development for small and mid-sized companies.', current: true },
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
