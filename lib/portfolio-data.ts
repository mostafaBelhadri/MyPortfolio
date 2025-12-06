export const profileData = {
  name: "Mostafa Belhadri",
  title: "Computer Science Student - L2",
  avatar: "/mostafa-profile.png",
  email: "mostafabelhadri167@gmail.com",
  phone: "+33 768771622",
  birthday: "August 22",
  location: "Metz, France",
  social: {
    github: "https://github.com/mostafaBelhadri",
    linkedin: "https://www.linkedin.com/in/mostafa-belhadri-897755255",
  },
}

export const aboutData = {
  description: [
    "Je suis un étudiant en L2 Informatique passionné par la programmation orientée objet et les technologies modernes. J'apprends actuellement à maîtriser les fondamentaux de l'informatique : programmation OO, gestion de bases de données, algorithmique et développement web.",
    "Mon objectif est de construire des solutions logicielles robustes et élégantes. Je suis en constant apprentissage pour approfondir mes compétences en développement et devenir un développeur compétent capable de résoudre des problèmes complexes.",
  ],
  services: [
    {
      icon: "Code",
      title: "Programmation OO",
      description: "Maîtrise des principes fondamentaux de la programmation orientée objet.",
    },
    {
      icon: "Zap",
      title: "Bases de Données",
      description: "Conception et gestion efficace de bases de données relationnelles.",
    },
    {
      icon: "Smartphone",
      title: "Développement Web",
      description: "Création d'applications web modernes avec les technologies actuelles.",
    },
    {
      icon: "PenTool",
      title: "Algorithmique",
      description: "Résolution de problèmes à travers des algorithmes efficaces et optimisés.",
    },
  ],
  testimonials: [
    {
      avatar: "/professional-man.jpg",
      name: "Daniel Lewis",
      text: "John was hired to create a corporate identity. We were very pleased with the work done. He has a lot of experience and is very concerned about the needs of client.",
    },
    {
      avatar: "/professional-woman-diverse.png",
      name: "Jessica Miller",
      text: "John was hired to create a corporate identity. We were very pleased with the work done. He has a lot of experience and is very concerned about the needs of client.",
    },
    {
      avatar: "/professional-man.jpg",
      name: "Michael Chen",
      text: "Outstanding work! John delivered a high-quality product that exceeded our expectations. His attention to detail is remarkable.",
    },
    {
      avatar: "/professional-woman-diverse.png",
      name: "Sarah Johnson",
      text: "Professional, creative, and highly skilled. John is the developer you want on your team for any complex project.",
    },
  ],
  clients: [
    { name: "TechCorp", logo: "/tech-company-logo.jpg" },
    { name: "StartupHub", logo: "/startup-logo.png" },
    { name: "DesignStudio", logo: "/design-agency-logo.png" },
    { name: "CodeLabs", logo: "/software-company-logo.png" },
    { name: "WebSolutions", logo: "/web-agency-logo.jpg" },
    { name: "AppMakers", logo: "/app-development-logo.jpg" },
  ],
}

export const resumeData = {
  education: [
    {
      title: "Université de Lorraine - Licence Informatique",
      period: "2024 — Présent",
      description:
        "Formation en L2 Informatique avec focus sur la programmation orientée objet, les bases de données et l'algorithmique.",
    },
  ],
  experience: [
    {
      title: "Développeur | Projets Personnels & Apprentissage",
      period: "2024 — Présent",
      description:
        "Réalisation de projets personnels appliquant les concepts fondamentaux de l'informatique. Maîtrise progressive des technologies modernes et des bonnes pratiques de développement. Actuellement en recherche d'opportunités pour transférer ces apprentissages en contexte professionnel.",
    },
  ],
  skills: [
    { name: "Programmation OO", level: 75 },
    { name: "Bases de Données", level: 70 },
    { name: "Algorithmique", level: 75 },
    { name: "Web Development", level: 80 },
  ],
}

export const portfolioData = {
  projects: [
    {
      id: "project-1",
      title: "Saturn Procedural Renderer",
      category: "applications",
      description: "generating an image of the planet Saturn",
      fullDescription:
        "C'est un projet de rendu graphique procédural qui simule la planète Saturne et ses anneaux en utilisant uniquement le langage C++. Au lieu d'utiliser des bibliothèques graphiques complexes, ce programme se concentre sur la manipulation directe des pixels et la géométrie computationnelle pour dessiner la planète. L'aspect le plus technique est la création d'un dégradé radial réaliste sur la surface de Saturne, calculé pour chaque pixel en se basant sur la distance normalisée par rapport à un centre défini, permettant ainsi de simuler les variations de couleur et de lumière de manière algorithmique. C'est une excellente démonstration de compétences en programmation bas niveau et en conception d'algorithmes géométriques.",
      tech: ["C++", "Computational Geometry", "Rendering Algorithmics"],
      methods: ["Circle Boundary Check", "Radial Gradient Rendering"],
      githubUrl: "https://github.com/mostafaBelhadri/Saturn-Project",
    },
    {
      id: "project-2",
      title: "Terminal Yahtzee (Yam's) Game",
      category: "applications",
      description: "console implementation of the popular dice game, Yahtzee",
      fullDescription:
        "This is a fully functional console implementation of the popular dice game, Yahtzee (known as Yam's in some regions). The primary focus of this project was to leverage C programming to create a complete game logic while delivering a visually appealing user experience directly within the terminal interface.",
      tech: ["C", "Randomization", "Scoring Algorithms"],
      methods: ["Dice Visualization", "Roll Mechanics", "Scorecard Management"],
      githubUrl: "https://github.com/mostafaBelhadri/Yam-s-Project",
    },
    {
      id: "project-3",
      title: "Task Graph Scheduling",
      category: "applications",
      description: "gérer un graphe de tâches avec dépendances",
      fullDescription:
        "Ce projet, développé dans le cadre du cours de Gestion de Mémoire, est centré sur l'implémentation d'un système robuste pour la gestion et l'ordonnancement d'un graphe de tâches avec dépendances. Il utilise le langage C pour lire des tâches à partir de fichiers, les organiser via un algorithme de QuickSort, et calculer l'ordonnancement topologique (le rang des tâches) . L'objectif principal est de déterminer les marges (au plus tôt/au plus tard) de chaque tâche et d'identifier le Chemin Critique du projet, démontrant ainsi une maîtrise des algorithmes complexes de planification comme la méthode du Chemin Critique (CPM) dans un environnement de programmation système.",
      tech: ["C"],
      methods: ["QuickSort"],
      githubUrl: "https://github.com/mostafaBelhadri/Memory-Management-Project-Task-Graph-Scheduling",
    },
  ],
}

export const blogData = {
  posts: [
    {
      title: "Building Modern Web Applications with Next.js 15",
      category: "Development",
      date: "Mar 15, 2024",
      readTime: "8 min",
      image: "/web-development-coding.png",
      excerpt: "Deep dive into Next.js 15 features and App Router enhancements.",
      tags: ["Next.js", "React", "Web Development"],
      slug: "building-modern-web-apps-nextjs-15",
    },
    {
      title: "Microservices Architecture: A Complete Guide",
      category: "Architecture",
      date: "Mar 8, 2024",
      readTime: "12 min",
      image: "/software-architecture.jpg",
      excerpt: "Design scalable microservices with real-world examples.",
      tags: ["Architecture", "Backend", "DevOps"],
      slug: "microservices-architecture-guide",
    },
  ],
}

export const contactData = {
  email: "mostafa.belhadri@email.com",
  phone: "+33 768771622",
  location: "Metz, France",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d84187.41053636246!2d6.133192344218768!3d49.12078455!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4794994e5740b19d%3A0x407e58c27c480000!2sMetz%2C%20France!5e0!3m2!1sen!2sfr!4v1234567890123!5m2!1sen!2sfr",
}
