// Contenu unique du CV. Seul fichier où le texte du CV est écrit.
const CV_DATA = {
  profil: {
    nom: "Alicya Bernos",
    titre: "Étudiante en BUT MMI, développement web",
    resume: "Actuellement en 3e année de BUT Métiers du Multimédia et de l'Internet (MMI), alternante depuis septembre 2026 et bientôt en master, je développe mes compétences en développement web (PHP, MySQL, JavaScript, Angular). Je recherche une alternance pour mon master à partir de septembre 2027 et participer à des projets concrets au sein d'une équipe."
  },

  contact: {
    email: "alicyabernos@gmail.com",
    linkedin: "https://www.linkedin.com/in/alicya-bernos-monprofil444/",
    github: "https://github.com/AlicyaBernos"
  },

  competences: [
    { categorie: "Développement web", items: ["HTML", "CSS", "PHP", "TailwindCSS", "Angular", "JavaScript"] },
    { categorie: "Bases de données et outils", items: ["MySQL", "SQL", "BigQuery", "Looker", "Google Data Studio", "Adobe Campaign", "Git", "GitHub", "GitLab", "CI/CD"] },
    { categorie: "Méthodes", items: ["Agile / Scrum", "Travail en équipe", "Adaptabilité"] }
  ],

  qualites: ["Rigoureuse", "Polyvalente", "Motivée"],

  experiences: [
    {
      poste: "Stagiaire Data & Automatisation",
      entreprise: "Orange",
      type: "Stage",
      periode: "Avril 2026 – début juillet 2026",
      missions: [
        "Développement d'une solution de supervision automatisée de processus métier quotidiens.",
        "Étude comparative de solutions techniques pour le choix de l'architecture du projet.",
        "Utilisation d'Adobe Campaign (workflows, ciblage), BigQuery et Google Data Studio pour le traitement et la visualisation des données."
      ]
    },
    {
      poste: "Alternante, Observabilité et données",
      entreprise: "Orange",
      type: "Alternance",
      periode: "Septembre 2026 – début septembre 2027",
      missions: [
        "Refonte complète d'un tableau de bord de suivi, avec visualisations dynamiques et navigation automatisée : un clic sur une ligne affiche les éléments concernés.",
        "Analyse d'impact entre composants par jointures de tables en SQL, pour identifier les dépendances.",
        "Conception de requêtes et de vues de données pour analyser ces dépendances."
      ]
    },
    {
      poste: "Bénévole",
      entreprise: "Association Les Connexions",
      type: "Bénévolat",
      periode: "À compléter",
      lieu: "Marathon de Paris",
      missions: [
        "Ramassage et tri des déchets pour maintenir la propreté de l'événement.",
        "Travail en équipe et mise en place d'une organisation efficace.",
        "Sensibilisation à l'écologie et à l'engagement collectif."
      ]
    }
  ],

  formations: [
    {
      diplome: "BUT Métiers du Multimédia et de l'Internet (MMI)",
      etablissement: "IUT de Cergy, site de Sarcelles",
      periode: "En cours"
    },
    {
      diplome: "Baccalauréat STMG, spécialité Mercatique",
      etablissement: "Lycée Honoré de Balzac",
      periode: "2024"
    }
  ],

  projets: [
    {
      nom: "Back office portfolio",
      description: "Back office en PHP et MySQL pour gérer dynamiquement les contenus (liens réseaux sociaux, menu de navigation), avec connexion administrateur et opérations CRUD (création, lecture, modification, suppression).",
      technologies: ["PHP", "MySQL"],
      lien: ""
    },
    {
      nom: "Audit de qualité web",
      description: "Analyse et évaluation de sites web : ergonomie, navigation et conformité aux bonnes pratiques.",
      technologies: [],
      lien: ""
    }
  ]
};
