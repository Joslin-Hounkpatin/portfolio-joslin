const translations = {
  fr: {
    nav: {
      about: 'À propos',
      experience: 'Expériences',
      projects: 'Projets',
      credentials: 'Qualifications',
      contact: 'Contact',
      cv: 'Télécharger mon CV',
      contactButton: 'Me contacter',
    },
    hero: {
  portfolio: 'Portfolio professionnel · 2026',
  title: 'Chef de Projet IT & Digital',
  specialties: 'PMO · Développement de solutions web · Intelligence artificielle',
  description: 'Certifié PMI Project Management Ready®, je combine gestion de projet et compréhension technique pour structurer les initiatives numériques, coordonner les parties prenantes et contribuer à la conception de solutions adaptées aux besoins métiers.',
  projectsButton: 'Découvrir mes projets',
  aboutButton: 'En savoir plus',
  scroll: 'Explorer mon univers',
  approach: 'Mon approche',
  approachTitle: 'Projet & Technologie',
  imageAlt: 'Portrait de Joslin Hounkpatin',
},

domains: {
  ariaLabel: "Domaines d'intervention",
  items: [
    {
      title: "Pilotage de projets",
      description: "Organisation, coordination et conduite des projets, de la définition des objectifs aux résultats.",
    },
    {
      title: "Coordination PMO",
      description: "Consolidation des informations, reporting et visibilité sur les projets.",
    },
    {
      title: "Développement web",
      description: "Analyse des besoins et conception de solutions web adaptées.",
    },
    {
      title: "IA & Automatisation",
      description: "Exploration des outils IA et automatisation de tâches et processus.",
    },
  ],
},

about: {
  label: 'À propos',
  title: 'Comprendre les enjeux.',
  titleAccent: 'Construire des solutions.',
  paragraphs: [
    'Formé en planification et gestion de projets, je développe un profil à la croisée du management de projet et des technologies numériques. Mon approche repose sur la capacité à structurer les initiatives, organiser les ressources, coordonner les acteurs et orienter les actions vers des objectifs définis.',

    "Mes expériences m'ont permis d'intervenir sur plusieurs dimensions du pilotage : cadrage des besoins, planification, suivi des échéances et des livrables, analyse des risques, coordination des parties prenantes et reporting destiné à faciliter la prise de décision.",

    'Ma formation en développement web complète cette approche. Elle me permet de comprendre les contraintes techniques, de contribuer à l’analyse fonctionnelle et de participer concrètement à la conception de solutions numériques répondant à des besoins métiers.',
  ],
  journeyButton: 'Découvrir mon parcours',
  axes: [
    {
      id: 'management',
      title: 'Management & pilotage',
      description: 'Organisation des projets, coordination des acteurs, management, suivi des engagements et anticipation des difficultés.',
    },
    {
      id: 'web-development',
      title: 'Analyse & développement web',
      description: 'Compréhension des besoins métiers, analyse fonctionnelle et réalisation de solutions web.',
    },
    {
      id: 'ai-automation',
      title: 'IA & automatisation',
      description: "Intégration d'outils d'intelligence artificielle et exploration de solutions pour optimiser les processus.",
    },
  ],
},

experience: {
  label: 'Parcours professionnel',
  title: 'Des expériences',
  titleAccent: 'au service des projets.',
  introduction: 'Un parcours construit autour du pilotage de projets, de la coordination opérationnelle et du développement de solutions numériques.',

  positions: [
    {
      id: 'quality',
      period: "Septembre 2026 — Aujourd'hui",
      company: 'Quality Corporate',
      location: 'Cotonou, Bénin',
      role: 'Assistant Suivi Projet et Relation Client',
      introduction: 'Contribution au suivi du portefeuille de projets et à la structuration des processus de pilotage et de reporting.',
      responsibilities: [
        {
          title: '• Suivi et pilotage',
          description: 'Suivi des activités, des échéances et des livrables ; identification des retards, analyse des risques et de leurs impacts, remontée des alertes et propositions de mesures correctives.',
        },
        {
          title: '• Suivi financier et administratif',
          description: 'Préparation des plans de financement des projets et suivi des commandes en coordination avec les services concernés.',
        },
        {
          title: '• Reporting et coordination',
          description: 'Élaboration de reportings hebdomadaires à destination de la hiérarchie ; collecte et consolidation des informations transmises par les chargés de projet.',
        },
        {
          title: '• Structuration des processus PMO',
          description: 'Conception d’un dispositif de suivi transversal visant à harmoniser le suivi des projets et améliorer la visibilité de la direction.',
        },
        {
          title: '• Analyse fonctionnelle',
          description: 'Analyse de documents de conception IT et formulation de recommandations d’amélioration.',
        },
        {
          title: '• Conception et développement',
          description: 'Analyse des besoins, rédaction des spécifications, conception de la base de données et développement de QC Pilot avec React, PHP et MySQL.',
        },
      ],
    },

    {
      id: 'ngo',
      period: 'Novembre 2024 — Mai 2025',
      company: 'ONG Éducation et Environnement',
      location: 'Cotonou, Bénin',
      role: 'Chef de Projet',
      introduction: 'Conception et structuration d’un projet consacré à la résilience communautaire face aux défis climatiques et océaniques au Bénin.',
      responsibilities: [
        {
          title: '• Conception de projet',
          description: 'Conception du projet « Résilience Communautaire face aux Défis Climatiques et Océaniques au Bénin », impliquant des acteurs institutionnels et des autorités locales.',
        },
        {
          title: '• Ingénierie de projet',
          description: 'Structuration complète du dossier technique et financier ayant abouti à l’obtention d’un financement auprès du Pulitzer Center.',
        },
        {
          title: '• Coordination multi-parties prenantes',
          description: 'Coordination des échanges et du partage d’informations entre les experts de terrain, les bailleurs de fonds et les équipes de communication.',
        },
        {
          title: '• Suivi et reporting',
          description: 'Contribution à la définition des indicateurs d’impact et à la préparation des rapports relatifs au projet.',
        },
      ],
    },

    {
      id: 'lbassur',
      period: 'Décembre 2023 — Novembre 2024',
      company: 'LBASSUR',
      location: 'Cotonou, Bénin',
      role: 'Responsable Suivi de Projet et Développement',
      introduction: 'Contribution au suivi des projets internes et à l’amélioration des processus opérationnels, en coordination avec les équipes métiers et techniques.',
      responsibilities: [
        {
          title: '• Pilotage de la performance',
          description: 'Mise en place et suivi de tableaux de bord KPI pour assurer la visibilité sur les performances opérationnelles et économiques.',
        },
        {
          title: '• Optimisation des processus',
          description: 'Audit des flux de travail internes et déploiement de nouveaux outils de pilotage (Gantt, Notion), contribuant à réduire de 20 % les goulots d’étranglement.',
        },
        {
          title: '• Coordination transverse',
          description: 'Coordination interservices pour aligner les besoins métiers (assurance et finance) avec les objectifs de développement de l’entreprise.',
        },
        {
          title: '• Gestion des risques',
          description: 'Identification des dérives de planning et mise en place de plans de remédiation.',
        },
      ],
    },

    {
      id: 'ministry',
      period: 'Mai 2023 — Août 2023',
      company: 'Ministère des Affaires Étrangères',
      location: 'Cotonou, Bénin',
      role: 'Stagiaire — Trésorerie Générale',
      introduction: 'Appui aux activités de la Trésorerie générale, notamment dans les travaux liés au compte de gestion et à l’organisation de la documentation budgétaire.',
      responsibilities: [
        {
          title: '• Analyse financière',
          description: 'Contribution à l’élaboration du compte de gestion de la trésorerie au titre de l’exercice 2022.',
        },
        {
          title: '• Gestion documentaire',
          description: 'Organisation et numérisation des flux documentaires afin de faciliter l’accès à l’information budgétaire.',
        },
      ],
    },
  ],
},
projects: {
  label: 'Sélection de réalisations',
  title: 'Des idées transformées',
  titleAccent: 'en solutions concrètes.',
  introduction: 'Des projets numériques qui mobilisent gestion de projet, conception fonctionnelle et développement web.',

  items: [
    {
      id: 'schoolpay',
      name: 'SchoolPay',
      category: 'Product Management · Développement',
      type: 'Produit digital',
      description: "Conception et développement d'un MVP de gestion des préinscriptions et des paiements scolaires. Coordination d'une équipe de quatre développeurs pour une première version réalisée en deux semaines.",
      technologies: 'React · PHP · MySQL · API REST',
      imageAlt: 'Aperçu de la plateforme SchoolPay',
      linkLabel: 'Voir SchoolPay',
      image: 'schoolpay.webp',
      url: 'https://schoolpay.wuaze.com',
    },


    {
  id: 'kliro',
  name: 'KLIRO',
  category: 'Product Management · Coordination UI/UX',
  type: 'Concept produit · Prototype',
  description: "Conception d'un projet de plateforme de réservation de prestations de lavage automobile sans eau. Définition de la vision et du périmètre fonctionnel, coordination de plus de 15 designers UI/UX et graphistes, structuration du parcours utilisateur et supervision de la conception des interfaces et du prototype haute fidélité, présenté et validé par un jury.",
  technologies: 'Vision produit · UX/UI · Prototype haute fidélité',
  imageAlt: 'Présentation du concept KLIRO',
  linkLabel: 'Projet KLIRO',
  image:'Kliro.webp' ,
  url: null,
  bannerLabel: 'Product design & coordination',
  bannerDescription: 'Vision produit · UX/UI · Prototype',
},


    {
      id: 'orbit',
      name: 'Orbit Pro',
      category: 'Product Ownership · IA',
      type: 'Prototype fonctionnel',
      description: "Conception d'un outil de pilotage de projets intégrant un assistant IA, un tableau de bord et un Kanban pour le suivi des tâches, budgets et échéances.",
      technologies: 'JavaScript · Gemini API · Bootstrap · ApexCharts',
      imageAlt: "Aperçu de l'interface Orbit Pro",
      linkLabel: 'Voir Orbit Pro',
      image: 'orbit.webp',
      url: 'https://orbit-pro-five.vercel.app',
    },
    {
      id: 'hotel-seguro',
      name: 'Hotel Seguro',
      category: 'Product Management · Front-end',
      type: 'MVP · Hackathon',
      description: "Réalisation du front-end et d'un tableau de bord d'administration pour une plateforme de réservation hôtelière. MVP livré en douze jours et validé par l'hôtel partenaire.",
      technologies: 'Front-end · Interface utilisateur · Tableau de bord',
      imageAlt: 'Aperçu de la plateforme Hotel Seguro',
      linkLabel: 'Voir Hotel Seguro',
      image: 'hotel-seguro.webp',
      url: 'https://hotelseguro.netlify.app',
    },
    {
      id: 'qc-pilot',
      name: 'QC Pilot',
      category: 'Analyse fonctionnelle · Full Stack',
      type: 'Projet interne · En cours',
      description: "Conception d'un outil interne de suivi de portefeuille de projets : analyse des besoins, formalisation des spécifications, modélisation des données et développement d'une interface de pilotage. Solution actuellement en phase de test.",
      technologies: 'React · PHP · MySQL',
      imageAlt: 'Présentation de QC Pilot',
      linkLabel: 'Projet interne',
      image: null,
      url: null,
      bannerLabel: 'Project monitoring',
      bannerDescription: 'Suivi · Coordination · Reporting',
    },
  ],
},

credentials: {
  label: 'Parcours & qualifications',
  title: 'Formation & certifications.',
  introduction: 'Un parcours associant gestion de projet, compétences techniques et apprentissage continu des technologies numériques.',

  educationLabel: 'Parcours académique',
  educationTitle: 'Formation',
  certificationsLabel: 'Certifications professionnelles',
  certificationsTitle: 'Certifications & badges',
  certificationCount: 'certifications',
  ongoing: 'En cours',

  education: [
    {
      id: 'degree',
      period: '2020 — 2023',
      title: 'Licence en Planification et Gestion de Projets',
      institution: 'ENEAM · Cotonou, Bénin',
      ongoing: false,
    },
    {
      id: 'web',
      period: 'Depuis février 2026',
      title: 'Développement web',
      institution: 'EIG Bénin · Formation professionnelle',
      ongoing: true,
    },
    {
      id: 'mobile',
      period: 'Depuis août 2026',
      title: "Développement d'applications mobiles",
      institution: 'Programme D-CLIC · OIF',
      ongoing: true,
    },
  ],

  categories: [
    {
      id: 'project-management',
      title: 'Gestion de projet',
      certifications: [
        {
          name: 'PMI Project Management Ready®',
          organization: 'Project Management Institute',
          url: 'https://www.certiport.com/portal/Pages/PrintTranscriptInfo.aspx?action=Cert&id=457&cvid=+Bia2v5dw+W8ugmzWgPkIg==',
        },
        {
          name: 'PMI Kickoff – Predictive',
          organization: 'Project Management Institute',
          url: 'https://www.credly.com/badges/67c31a2c-7230-4360-8cdb-b171df2a9a31/public_url',
        },
        {
          name: 'PMI Kickoff – Agile',
          organization: 'Project Management Institute',
          url: 'https://www.credly.com/badges/d7ac0699-3377-4f1f-8617-9bc944590979/public_url',
        },
        {
          name: 'Agile Project Management',
          organization: 'HP LIFE',
          url: 'https://www.life-global.org/certificate/ab9db7f9-1755-45af-952e-107c3468aa89',
        },
      ],
    },
    {
      id: 'artificial-intelligence',
      title: 'Intelligence artificielle',
      certifications: [
        {
          name: 'Claude 101',
          organization: 'Anthropic',
          url: 'https://verify.skilljar.com/c/ukzipyt978f5',
        },
        {
          name: 'Claude Code 101',
          organization: 'Anthropic',
          url: 'https://verify.skilljar.com/c/dwtaoppzvdbu',
        },
        {
          name: 'Claude in Action',
          organization: 'Anthropic',
          url: 'https://verify.skilljar.com/c/7ysq7rsggxgs',
        },
        {
          name: 'Building with Claude API',
          organization: 'Anthropic',
          url: 'https://verify.skilljar.com/c/k88zcf6fgynt',
        },
        {
          name: 'Model Context Protocol (MCP)',
          organization: 'Anthropic',
          url: 'https://verify.skilljar.com/c/2397dvomht47',
        },
        {
          name: 'AI Fluency Framework & Foundations',
          organization: 'Anthropic',
          url: 'https://verify.skilljar.com/c/nekbe59yr26t',
        },
      ],
    },
    {
      id: 'development',
      title: 'Développement & cybersécurité',
      certifications: [
        {
          name: 'Python Essentials 1',
          organization: 'OpenEDG Python Institute',
          url: 'https://www.credly.com/badges/ca3eb82a-da60-4e69-b29b-fb1faf2855a1/public_url',
        },
        {
          name: 'Introduction to Cybersecurity',
          organization: 'Cisco Networking Academy',
          url: 'https://www.credly.com/badges/c8b4ada4-33bf-41fb-b19e-e5e076218dd8/public_url',
        },
      ],
    },
    {
      id: 'business',
      title: 'Business & vente',
      certifications: [
        {
          name: 'HubSpot Sales Hub Software',
          organization: 'HubSpot Academy',
          url: 'https://app-eu1.hubspot.com/academy/achievements/7vdcr6hg/en/1/yevedo-joslin-hounkpatin/hubspot-sales-hub-software',
        },
        {
          name: 'Inbound Sales',
          organization: 'HubSpot Academy',
          url: 'https://app-eu1.hubspot.com/academy/achievements/4wnlhjp5/fr/1/yevedo-joslin-hounkpatin/certification-a-la-vente-inbound',
        },
      ],
    },
  ],
},
contact: {
  label: 'Échangeons',
  titleLine1: 'Un projet à structurer ?',
  titleLine2: 'Une idée à concrétiser ?',
  description: "J'accompagne les initiatives digitales à travers le pilotage des projets, la coordination des parties prenantes et le suivi des risques. Ma compréhension du développement web me permet également de contribuer à la conception de solutions adaptées aux besoins métiers.",
  emailButton: 'Me contacter par e-mail',
  emailLabel: 'E-mail',
  phoneLabel: 'Téléphone',
  locationLabel: 'Localisation',
  location: 'Cotonou, Bénin · Mobilité internationale',
  linkedinLabel: 'LinkedIn',
  linkedinButton: 'Consulter mon profil',
  role: 'Chef de Projet IT & Digital',
  downloadCV: 'Télécharger mon CV',
},

footer: {
  copyright: 'Tous droits réservés.',
},


  },

  en: {
    nav: {
      about: 'About',
      experience: 'Experience',
      projects: 'Projects',
      credentials: 'Qualifications',
      contact: 'Contact',
      cv: 'Download my CV',
      contactButton: 'Get in touch',
    },
    hero: {
  portfolio: 'Professional Portfolio · 2026',
  title: 'IT & Digital Project Manager',
  specialties: 'PMO · Web Solution Development · Artificial Intelligence',
  description: 'Certified in PMI Project Management Ready®, I combine project management expertise with technical understanding to structure digital initiatives, coordinate stakeholders, and contribute to the design of solutions tailored to business needs.',
  projectsButton: 'Explore my projects',
  aboutButton: 'Learn more',
  scroll: 'Explore my work',
  approach: 'My approach',
  approachTitle: 'Projects & Technology',
  imageAlt: 'Portrait of Joslin Hounkpatin',
},

domains: {
  ariaLabel: "Areas of Expertise",
  items: [
    {
      title: "Project Management",
      description: "Organizing, coordinating and managing projects from defining objectives to achieving results.",
    },
    {
      title: "PMO Coordination",
      description: "Consolidating information, reporting and providing visibility across projects.",
    },
    {
      title: "Web Development",
      description: "Requirements analysis and the design of tailored web solutions.",
    },
    {
      title: "AI & Automation",
      description: "Exploring AI tools and automating tasks and processes.",
    },
  ],
},

about: {
  label: 'About',
  title: 'Understanding challenges.',
  titleAccent: 'Building solutions.',
  paragraphs: [
    'With an academic background in project planning and management, I am developing a profile at the intersection of project management and digital technologies. My approach focuses on structuring initiatives, organizing resources, coordinating stakeholders and aligning activities with defined objectives.',

    'My professional experience has involved several aspects of project management: requirements definition, planning, deadline and deliverable tracking, risk analysis, stakeholder coordination and reporting to support decision-making.',

    'My training in web development complements this approach. It enables me to understand technical constraints, contribute to functional analysis and take an active part in designing digital solutions that address business needs.',
  ],
  journeyButton: 'Explore my experience',
  axes: [
    {
       id: 'management',
      title: 'Project Management',
      description: 'Project organization, stakeholder coordination, management, commitment tracking and anticipation of potential challenges.',
    },
    {
      id: 'web-development',
      title: 'Analysis & Web Development',
      description: 'Understanding business needs, functional analysis and development of web solutions.',
    },
    {
       id: 'ai-automation',
      title: 'AI & Automation',
      description: 'Integrating artificial intelligence tools and exploring solutions to optimize processes.',
    },
  ],
},
experience: {
  label: 'Professional Experience',
  title: 'Experience',
  titleAccent: 'driving projects forward.',
  introduction: 'A professional journey built around project management, operational coordination and the development of digital solutions.',

  positions: [
    {
      id: 'quality',
      period: 'September 2026 — Present',
      company: 'Quality Corporate',
      location: 'Cotonou, Benin',
      role: 'Project Monitoring and Client Relations Assistant',
      introduction: 'Contributing to project portfolio monitoring and the development of project management and reporting processes.',
      responsibilities: [
        {
          title: '• Project Monitoring and Management',
          description: 'Monitoring activities, deadlines and deliverables; identifying delays, analyzing risks and their potential impact, raising alerts and proposing corrective actions.',
        },
        {
          title: '• Financial and Administrative Monitoring',
          description: 'Preparing project funding plans and monitoring purchase orders in coordination with the relevant departments.',
        },
        {
          title: '• Reporting and Coordination',
          description: 'Preparing weekly reports for management; collecting and consolidating information provided by project leads.',
        },
        {
          title: '• PMO Process Development',
          description: 'Designing a cross-functional monitoring framework to standardize project tracking and improve management visibility.',
        },
        {
          title: '• Functional Analysis',
          description: 'Reviewing IT design documents and providing recommendations for improvement.',
        },
        {
          title: '• Solution Design and Development',
          description: 'Requirements analysis, specification writing, database design and development of QC Pilot using React, PHP and MySQL.',
        },
      ],
    },

    {
      id: 'ngo',
      period: 'November 2024 — May 2025',
      company: 'Education and Environment NGO',
      location: 'Cotonou, Benin',
      role: 'Project Manager',
      introduction: 'Designed and structured a project focused on community resilience to climate and ocean-related challenges in Benin.',
      responsibilities: [
        {
          title: '• Project Design',
          description: 'Designed the project "Community Resilience in the Face of Climate and Ocean Challenges in Benin", involving institutional stakeholders and local authorities.',
        },
        {
          title: '• Project Engineering',
          description: 'Developed the complete technical and financial proposal, which secured funding from the Pulitzer Center.',
        },
        {
          title: '• Multi-Stakeholder Coordination',
          description: 'Coordinated communication and information sharing between field experts, funders and communication teams.',
        },
        {
          title: '• Monitoring and Reporting',
          description: 'Contributed to defining impact indicators and preparing project reports.',
        },
      ],
    },

    {
      id: 'lbassur',
      period: 'December 2023 — November 2024',
      company: 'LBASSUR',
      location: 'Cotonou, Benin',
      role: 'Project Monitoring and Development Officer',
      introduction: 'Contributed to internal project monitoring and operational process improvement, working alongside business and technical teams.',
      responsibilities: [
        {
          title: '• Performance Management',
          description: 'Developed and monitored KPI dashboards to provide visibility into operational and financial performance.',
        },
        {
          title: '• Process Optimization',
          description: 'Audited internal workflows and introduced project management tools (Gantt, Notion), contributing to a 20% reduction in operational bottlenecks.',
        },
        {
          title: '• Cross-Functional Coordination',
          description: 'Coordinated across departments to align business needs in insurance and finance with the company’s development objectives.',
        },
        {
          title: '• Risk Management',
          description: 'Identified schedule deviations and implemented corrective action plans.',
        },
      ],
    },

    {
      id: 'ministry',
      period: 'May 2023 — August 2023',
      company: 'Ministry of Foreign Affairs',
      location: 'Cotonou, Benin',
      role: 'Intern — General Treasury',
      introduction: 'Supported General Treasury operations, particularly work related to the management account and the organization of budget documentation.',
      responsibilities: [
        {
          title: '• Financial Analysis',
          description: 'Contributed to the preparation of the Treasury management account for the 2022 fiscal year.',
        },
        {
          title: '• Document Management',
          description: 'Organized and digitized document workflows to facilitate access to budget information.',
        },
      ],
    },
  ],
},


projects: {
  label: 'Selected Projects',
  title: 'Ideas transformed',
  titleAccent: 'into practical solutions.',
  introduction: 'Digital projects combining project management, functional design and web development.',

  items: [
    {
      id: 'schoolpay',
      name: 'SchoolPay',
      category: 'Product Management · Development',
      type: 'Digital Product',
      description: 'Design and development of an MVP for managing school pre-registrations and payments. Coordinated a team of four developers to deliver the first version in two weeks.',
      technologies: 'React · PHP · MySQL · REST API',
      imageAlt: 'Preview of the SchoolPay platform',
      linkLabel: 'View SchoolPay',
      image: 'schoolpay.webp',
      url: 'https://schoolpay.wuaze.com',
    },

    {
  id: 'kliro',
  name: 'KLIRO',
  category: 'Product Management · UI/UX Coordination',
  type: 'Product Concept · Prototype',
  description: 'Design of a digital platform concept for booking waterless car wash services. Defined the product vision and functional scope, coordinated more than 15 UI/UX designers and graphic designers, structured the user journey and oversaw the design of the interfaces and high-fidelity prototype, which was presented to and approved by a jury.',
  technologies: 'Product Vision · UX/UI · High-Fidelity Prototype',
  imageAlt: 'KLIRO concept presentation',
  linkLabel: 'KLIRO Project',
  image: 'Kliro.webp',
  url: null,
  bannerLabel: 'Product Design & Coordination',
  bannerDescription: 'Product Vision · UX/UI · Prototype',
},

    {
      id: 'orbit',
      name: 'Orbit Pro',
      category: 'Product Ownership · AI',
      type: 'Functional Prototype',
      description: 'Design of a project management tool featuring an AI assistant, a dashboard and a Kanban board for tracking tasks, budgets and deadlines.',
      technologies: 'JavaScript · Gemini API · Bootstrap · ApexCharts',
      imageAlt: 'Preview of the Orbit Pro interface',
      linkLabel: 'View Orbit Pro',
      image: 'orbit.webp',
      url: 'https://orbit-pro-five.vercel.app',
    },
    {
      id: 'hotel-seguro',
      name: 'Hotel Seguro',
      category: 'Product Management · Front-end',
      type: 'MVP · Hackathon',
      description: 'Development of the front-end and an administration dashboard for a hotel booking platform. The MVP was delivered in twelve days and validated by the partner hotel.',
      technologies: 'Front-end · User Interface · Dashboard',
      imageAlt: 'Preview of the Hotel Seguro platform',
      linkLabel: 'View Hotel Seguro',
      image: 'hotel-seguro.webp',
      url: 'https://hotelseguro.netlify.app',
    },
    {
      id: 'qc-pilot',
      name: 'QC Pilot',
      category: 'Functional Analysis · Full Stack',
      type: 'Internal Project · Ongoing',
      description: 'Design of an internal project portfolio monitoring tool: requirements analysis, specification writing, data modelling and development of a project management interface. The solution is currently in the testing phase.',
      technologies: 'React · PHP · MySQL',
      imageAlt: 'QC Pilot presentation',
      linkLabel: 'Internal Project',
      image: null,
      url: null,
      bannerLabel: 'Project Monitoring',
      bannerDescription: 'Tracking · Coordination · Reporting',
    },
  ],
},

credentials: {
  label: 'Education & Qualifications',
  title: 'Education & Certifications.',
  introduction: 'A professional background combining project management, technical skills and continuous learning in digital technologies.',

  educationLabel: 'Academic Background',
  educationTitle: 'Education',
  certificationsLabel: 'Professional Certifications',
  certificationsTitle: 'Certifications & Badges',
  certificationCount: 'certifications',
  ongoing: 'Ongoing',

  education: [
    {
      id: 'degree',
      period: '2020 — 2023',
      title: "Bachelor's Degree in Project Planning and Management",
      institution: 'ENEAM · Cotonou, Benin',
      ongoing: false,
    },
    {
      id: 'web',
      period: 'Since February 2026',
      title: 'Web Development',
      institution: 'EIG Benin · Professional Training',
      ongoing: true,
    },
    {
      id: 'mobile',
      period: 'Since August 2026',
      title: 'Mobile Application Development',
      institution: 'D-CLIC Programme · OIF',
      ongoing: true,
    },
  ],

  categories: [
    {
      id: 'project-management',
      title: 'Project Management',
      certifications: [
        {
          name: 'PMI Project Management Ready®',
          organization: 'Project Management Institute',
          url: 'https://www.certiport.com/portal/Pages/PrintTranscriptInfo.aspx?action=Cert&id=457&cvid=+Bia2v5dw+W8ugmzWgPkIg==',
        },
        {
          name: 'PMI Kickoff – Predictive',
          organization: 'Project Management Institute',
          url: 'https://www.credly.com/badges/67c31a2c-7230-4360-8cdb-b171df2a9a31/public_url',
        },
        {
          name: 'PMI Kickoff – Agile',
          organization: 'Project Management Institute',
          url: 'https://www.credly.com/badges/d7ac0699-3377-4f1f-8617-9bc944590979/public_url',
        },
        {
          name: 'Agile Project Management',
          organization: 'HP LIFE',
          url: 'https://www.life-global.org/certificate/ab9db7f9-1755-45af-952e-107c3468aa89',
        },
      ],
    },
    {
      id: 'artificial-intelligence',
      title: 'Artificial Intelligence',
      certifications: [
        {
          name: 'Claude 101',
          organization: 'Anthropic',
          url: 'https://verify.skilljar.com/c/ukzipyt978f5',
        },
        {
          name: 'Claude Code 101',
          organization: 'Anthropic',
          url: 'https://verify.skilljar.com/c/dwtaoppzvdbu',
        },
        {
          name: 'Claude in Action',
          organization: 'Anthropic',
          url: 'https://verify.skilljar.com/c/7ysq7rsggxgs',
        },
        {
          name: 'Building with Claude API',
          organization: 'Anthropic',
          url: 'https://verify.skilljar.com/c/k88zcf6fgynt',
        },
        {
          name: 'Model Context Protocol (MCP)',
          organization: 'Anthropic',
          url: 'https://verify.skilljar.com/c/2397dvomht47',
        },
        {
          name: 'AI Fluency Framework & Foundations',
          organization: 'Anthropic',
          url: 'https://verify.skilljar.com/c/nekbe59yr26t',
        },
      ],
    },
    {
      id: 'development',
      title: 'Development & Cybersecurity',
      certifications: [
        {
          name: 'Python Essentials 1',
          organization: 'OpenEDG Python Institute',
          url: 'https://www.credly.com/badges/ca3eb82a-da60-4e69-b29b-fb1faf2855a1/public_url',
        },
        {
          name: 'Introduction to Cybersecurity',
          organization: 'Cisco Networking Academy',
          url: 'https://www.credly.com/badges/c8b4ada4-33bf-41fb-b19e-e5e076218dd8/public_url',
        },
      ],
    },
    {
      id: 'business',
      title: 'Business & Sales',
      certifications: [
        {
          name: 'HubSpot Sales Hub Software',
          organization: 'HubSpot Academy',
          url: 'https://app-eu1.hubspot.com/academy/achievements/7vdcr6hg/en/1/yevedo-joslin-hounkpatin/hubspot-sales-hub-software',
        },
        {
          name: 'Inbound Sales',
          organization: 'HubSpot Academy',
          url: 'https://app-eu1.hubspot.com/academy/achievements/4wnlhjp5/fr/1/yevedo-joslin-hounkpatin/certification-a-la-vente-inbound',
        },
      ],
    },
  ],
},

contact: {
  label: "Let's connect",
  titleLine1: 'A project to shape?',
  titleLine2: 'An idea to bring to life?',
  description: 'I support digital initiatives through project management, stakeholder coordination and risk monitoring. My understanding of web development also allows me to contribute to designing solutions that meet business needs.',
  emailButton: 'Contact me by email',
  emailLabel: 'Email',
  phoneLabel: 'Phone',
  locationLabel: 'Location',
  location: 'Cotonou, Benin · International mobility',
  linkedinLabel: 'LinkedIn',
  linkedinButton: 'View my profile',
  role: 'IT & Digital Project Manager',
  downloadCV: 'Download my CV',
},

footer: {
  copyright: 'All rights reserved.',
},

  },
}

export default translations