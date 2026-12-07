
/**
 * ============================================================
 * AYA ELMOUDEN — PORTFOLIO CONFIGURATION
 * Développeuse Full Stack Junior
 * Tanger, Maroc
 * ============================================================
 */

window.PORTFOLIO_CONFIG = {

  // INFORMATIONS PERSONNELLES
  brandName: "Aya.dev",
  fullName: "Aya Elmouden",
  role: "Développeuse Full Stack Junior",
  email: "aya.elmouden99@gmail.com",

  availability: "À la recherche d'une première opportunité professionnelle",
  locationTag: "TANGER, MAROC • FULL STACK",
  workMode: "Tanger, Maroc",

  // CONTACT
  phone: "",
  phoneUrl: "",
  whatsapp: true,
  whatsappUrl: "https://wa.me/212775439165",   

  // INTRODUCTION
  heroBio:
    "Je suis Aya Elmouden, Développeuse Full Stack Junior passionnée par la création d'applications web modernes. J'aime concevoir des interfaces intuitives et développer des solutions digitales en combinant les technologies Frontend et Backend.",

  aboutLead:
    "Développeuse Full Stack Junior, passionnée par le développement web et la création de solutions digitales. Je transforme des idées en applications modernes, fonctionnelles et adaptées aux besoins des utilisateurs.",

  aboutBody:
    "Titulaire d'un diplôme de Technicien Spécialisé en Développement Digital, option Full Stack, j'ai développé des compétences en HTML, CSS, JavaScript, React, PHP, Laravel et gestion de bases de données. À travers mes projets, je continue à renforcer mes compétences techniques, à découvrir de nouvelles technologies et à progresser dans le développement d'applications web.",

  // INDICATEURS
  metrics: [
    { value: "07", label: "projets personnels" },
    { value: "12", label: "technologies & outils" },
    { value: "03", label: "langues" },
  ],

  // RÉSEAUX SOCIAUX
  socials: [
    {
      name: "GitHub",
      url: "https://github.com/ayaelmouden",
      icon: "github"
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/aya-elmouden-240047384/",
      icon: "linkedin"
    },
  ],

  // ==========================================================
  // COMPÉTENCES TECHNIQUES
  // ==========================================================

  stackCategories: [

    {
      id: "frontend",
      badge: "01",
      title: "Frontend & Interfaces",
      subtitle: "Création d'interfaces web modernes, responsives et interactives.",
      accent: "cyan",

      items: [
        { name: "HTML / CSS", level: "Bon niveau" },
        { name: "JavaScript", level: "Bon niveau" },
        { name: "React.js", level: "Intermédiaire" },
        { name: "Tailwind CSS", level: "Intermédiaire" },
        { name: "Figma", level: "Intermédiaire" },
      ],
    },

    {
      id: "backend",
      badge: "02",
      title: "Backend & Développement",
      subtitle: "Développement de la logique serveur et des applications web.",
      accent: "emerald",

      items: [
        { name: "PHP", level: "Bon niveau" },
        { name: "Laravel", level: "Intermédiaire" },
        { name: "Node.js", level: "Intermédiaire" },
      ],
    },

    {
      id: "data",
      badge: "03",
      title: "Bases de données",
      subtitle: "Organisation, gestion et manipulation des données.",
      accent: "amber",

      items: [
        { name: "MySQL", level: "Bon niveau" },
        { name: "MongoDB", level: "Intermédiaire" },
      ],
    },

    {
      id: "tools",
      badge: "04",
      title: "Outils & Programmation",
      subtitle: "Outils de développement et apprentissage continu.",
      accent: "violet",

      items: [
        { name: "Git / GitHub / GitLab", level: "Bon niveau" },
        { name: "Python", level: "Débutant" },
      ],
    },

  ],

  // ==========================================================
  // PROJETS PERSONNELS
  // Pour ajouter une image de couverture à un projet :
  // 1. Placez votre image dans le dossier : assets/projects/
  // 2. Indiquez son chemin dans "image" (ex: "assets/projects/nom.png")
  // ==========================================================

  projects: [

    {
      id: "agharbi-parfum",
      title: "Agharbi Parfum — E-commerce",

      category: "fullstack",
      categoryLabel: "Full-Stack",
      year: "Projet personnel",

      // Image affichée sur la carte du portfolio (ex: "assets/projects/agharbi-parfum.png")
      image: "assets/projects/agharbi-parfum.png",

      summary:
        "Développement d'une boutique en ligne dédiée à la vente de parfums, avec présentation des produits et interface d'administration permettant la gestion et l'ajout de produits.",

      tags: ["React", "Laravel", "PHP", "MySQL", "XAMPP"],

      theme: "cyan",
      metrics: [],

      challenge:
        "Créer une boutique en ligne permettant de présenter les parfums et de faciliter la gestion des produits.",

      solution:
        "Développement d'une application e-commerce avec React et Laravel, intégrant une interface de présentation des produits et une partie administration.",

      demoUrl: "",
      repoUrl: "",
    },

    {
      id: "transova",
      title: "TransOva — Application de gestion de transport",

      category: "fullstack",
      categoryLabel: "Full-Stack",
      year: "Projet personnel",

      // Image affichée sur la carte du portfolio (ex: "assets/projects/transova.png")
      image: "assets/projects/transova.png",

      summary:
        "Projet de développement d'une application web consacrée au domaine du transport et de la gestion des services de bus.",

      tags: ["Laravel", "PHP", "MySQL"],

      theme: "emerald",
      metrics: [],

      challenge:
        "Concevoir une application web organisée autour des besoins de gestion d'un service de transport.",

      solution:
        "Développement d'un projet basé sur Laravel avec une séparation entre la partie Backend et l'interface Frontend.",

      demoUrl: "",
      repoUrl: "",
    },

    {
      id: "taskflow",
      title: "TaskFlow — Gestion des tâches",

      category: "saas",
      categoryLabel: "Application",
      year: "Projet personnel",

      // Image affichée sur la carte du portfolio (ex: "assets/projects/taskflow.png")
      image: "assets/projects/taskflow.png",

      summary:
        "Application web de gestion des tâches quotidiennes permettant de planifier, organiser et suivre l'avancement des tâches depuis un tableau de bord interactif avec thème clair/sombre.",

      tags: ["HTML", "CSS", "JavaScript"],

      theme: "cyan",
      metrics: [],

      challenge:
        "Concevoir une interface claire et motivante permettant de suivre ses tâches quotidiennes, filtrer les tâches terminées et basculer entre le mode clair et sombre.",

      solution:
        "Développement d'une application web structurée autour d'un tableau de bord avec menu latéral, statistiques en temps réel et gestion des vues en HTML, CSS et JavaScript.",

      demoUrl: "https://ayaelmouden.github.io/taskprojet/",
      repoUrl: "",
    },

    {
      id: "smartbudget",
      title: "SmartBudget — Gestion financière",

      category: "saas",
      categoryLabel: "Application",
      year: "Projet personnel",

      // Image affichée sur la carte du portfolio (ex: "assets/projects/smartbudget.png")
      image: "assets/projects/smartbudget.png",

      summary:
        "Application web de gestion de budget personnel offrant un tableau de bord, le suivi des transactions et la visualisation des statistiques financières.",

      tags: ["HTML", "CSS", "JavaScript", "Chart.js"],

      theme: "emerald",
      metrics: [],

      challenge:
        "Permettre à l'utilisateur de suivre ses dépenses et revenus de façon claire tout en visualisant l'évolution de son budget.",

      solution:
        "Réalisation d'une interface structurée en HTML, CSS et JavaScript intégrant Chart.js pour les statistiques et une navigation dédiée aux transactions.",

      demoUrl: "https://ayaelmouden.github.io/smartbudget/",
      repoUrl: "",
    },

    {
      id: "biblio",
      title: "Biblio — Gestion de bibliothèque",

      category: "saas",
      categoryLabel: "Application",
      year: "Projet personnel",

      // Image affichée sur la carte du portfolio (ex: "assets/projects/biblio.png")
      image: "assets/projects/biblio.png",

      summary:
        "Application web consacrée à la gestion de bibliothèque et à l'organisation des ouvrages et des consultations.",

      tags: ["HTML", "CSS", "JavaScript"],

      theme: "violet",
      metrics: [],

      challenge:
        "Proposer une interface web claire et structurée pour organiser et consulter le catalogue d'une bibliothèque.",

      solution:
        "Développement d'une application web interactive avec HTML, CSS et JavaScript.",

      demoUrl: "https://ayaelmouden.github.io/Biblio/",
      repoUrl: "",
    },

    {
      id: "portfolio-ai",
      title: "PortfolioAI — AI Portfolio",

      category: "frontend",
      categoryLabel: "Frontend",
      year: "Projet personnel",

      // Image affichée sur la carte du portfolio (ex: "assets/projects/portfolio-ai.png")
      image: "assets/projects/portfolio-ai.png",

      summary:
        "Création d'un portfolio moderne consacré au domaine de l'Intelligence Artificielle, avec une identité visuelle technologique et une présentation des domaines et projets liés à l'IA.",

      tags: ["HTML", "CSS", "JavaScript", "Three.js"],

      theme: "violet",
      metrics: [],

      challenge:
        "Créer une expérience visuelle originale permettant de présenter un profil orienté Intelligence Artificielle.",

      solution:
        "Conception d'une interface personnalisée avec animations, effets visuels et présentation structurée des différentes sections du portfolio.",

      demoUrl: "https://ayaelmouden.github.io/portfolioAI/",
      repoUrl: "",
    },

    {
      id: "cyber-security",
      title: "Cyber Security — Portfolio",

      category: "frontend",
      categoryLabel: "Frontend",
      year: "Projet personnel",

      // Image affichée sur la carte du portfolio (ex: "assets/projects/cyber-security.png")
      image: "assets/projects/cyber-security.png",

      summary:
        "Conception d'un portfolio autour de l'univers de la cybersécurité, avec une interface web dédiée à cet univers technologique.",

      tags: ["HTML", "CSS", "JavaScript"],

      theme: "amber",
      metrics: [],

      challenge:
        "Créer une identité visuelle inspirée de la cybersécurité et des technologies informatiques.",

      solution:
        "Réalisation d'un site web avec HTML, CSS et JavaScript.",

      demoUrl: "https://ayaelmouden.github.io/CYBERportfolio/",
      repoUrl: "",
    },

  ],

  // ==========================================================
  // PARCOURS ACADÉMIQUE
  // ==========================================================

  academicPath: [

    {
      period: "2026",

      role: "Technicienne Spécialisée en Développement Digital",

      company: "ISTA Tétouan Park — OFPPT",

      description:
        "Formation spécialisée en Développement Digital, option Full Stack. Acquisition de compétences en développement Frontend, Backend, programmation et gestion de bases de données.",

      highlights: [
        "Développement Full Stack",
        "Frontend & Backend",
        "Bases de données",
      ],
    },

    {
      period: "2024",

      role: "Première année universitaire — Gestion",

      company: "Faculté de Larache",

      description:
        "Première année universitaire en gestion, avec une découverte des fondamentaux de l'économie et de la gestion.",

      highlights: [
        "Gestion",
        "Économie",
        "Formation universitaire",
      ],
    },

    {
      period: "2023",

      role: "Baccalauréat Professionnel",

      company: "Formation professionnelle",

      description:
        "Obtention du Baccalauréat Professionnel.",

      highlights: [
        "Baccalauréat",
        "Formation professionnelle",
      ],
    },

  ],

  // ==========================================================
  // EXPÉRIENCES PROFESSIONNELLES
  // ==========================================================

  experiences: [

    {
      period: "01 mai 2026 — 31 mai 2026",

      role: "Stagiaire en Développement Web",

      company: "Naja7host SARL — Département Développement Web",

      description:
        "Stage au sein du département de développement web de l'entreprise Naja7host SARL, dédié à la mise en pratique des compétences en développement d'applications et de solutions web.",

      highlights: [
        "Stage",
        "Développement Web",
        "Travail en équipe",
      ],
    },

    {
      period: "06 octobre 2025 — 07 novembre 2025",

      role: "Stagiaire en Informatique & Numérisation des Archives",

      company: "Faculté des Lettres et des Sciences Humaines de Tétouan",

      description:
        "Stage au sein de la Faculté des Lettres et des Sciences Humaines de Tétouan dans le domaine de l'informatique et de la numérisation des archives.",

      highlights: [
        "Stage",
        "Informatique",
        "Numérisation des archives",
      ],
    },

  ],

};
