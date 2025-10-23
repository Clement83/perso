import { useState, useEffect, useRef } from 'react';
import './App.css';

// Translation dictionary
const translations = {
  fr: {
    // Commands
    commands: {
      help: 'Commandes disponibles: a-propos, competences, projets, contact, formation, clear, langue [fr/en]',
      unknownCommand: 'Commande non reconnue. Tapez "help" pour voir les commandes disponibles.',
      availableCommands: 'Commandes disponibles: a-propos, competences, projets, contact, clear',
    },
    // Navigation
    nav: {
      about: 'a-propos',
      skills: 'competences',
      projects: 'projets',
      contact: 'contact',
      formation: 'formation',
    },
    // Header
    header: {
      connectionEstablished: 'connexion établie...',
      personalTerminal: 'Terminal personnel - Quintard Clement',
      enterCommand: 'entrez une commande...',
      terminalPath: '~/utilisateur/site-perso $',
    },
    // Sections
    sections: {
      about: 'À PROPOS',
      skills: 'COMPÉTENCES',
      projects: 'PROJETS',
      formation: 'FORMATION',
      contact: 'CONTACT',
    },
    // About text
    about: {
      passion: "Passionné d'informatique depuis de nombreuses années, j'ai construit au fil du temps un profil technique complet, capable d'appréhender les problématiques dans leur globalité, tant au niveau applicatif que d'infrastructure.",
      curiosity: "Je cultive ma passion au quotidien, que ce soit dans le cadre professionnel ou personnel. Curieux de nature, j'aime expérimenter de nouvelles technologies, tant logicielles que matérielles : Raspberry Pi, Arduino, et bien d'autres.",
      selfHosting: "Depuis 2009, je pratique l'auto-hébergement sur serveurs personnels. J'ai commencé sur Windows Server 2008 R2 et j'opère aujourd'hui un serveur Ubuntu Server, gérant des problématiques d'administration système, sécurité, performance et haute disponibilité. Une vraie immersion dans les enjeux d'infra dans le cycle DevOps.",
      experience: "J'ai exercé des rôles de tech lead et team lead sur plusieurs projets, ce qui m'a permis de développer des compétences en communication, mentoring et coordination d'équipe, tout en gardant un pied dans la technique.",
      highLoad: "Dernièrement, j'ai travaillé sur des infrastructures à très forte charge, avec des applications stateless déployées dans des clusters Kubernetes. J'ai renforcé ma maîtrise des sujets liés à la scalabilité, à la tolérance aux pannes et à l'intégration continue/déploiement continu en production.",
    },
    // Skills categories
    skills: {
      softSkills: "Soft Skills",
      development: "Développement",
      devops: "DevOps / Infrastructure",
      tools: "Outils & Technologies",
    },
    // Projects section
    projects: {
      findCommand: "find ./projets -type f -exec cat { } \\;",
      echoes: {
        title: "ECHOES - Lead Tech React / Frontend / Elasticsearch",
        date: "Depuis avril 2023 — CDI — La Crau (Hybride)",
        description: "Echoes est une entreprise innovante qui permet de connecter les véhicules en temps réel grâce à des solutions logicielles et matérielles sans installation complexe. L'entreprise facilite la gestion de flottes via des données issues directement des véhicules, en exploitant les connexions **OEM** (Original Equipment Manufacturer) pour une collecte de données directe et fiable, sans matériel supplémentaire.",
        responsibilities: [
          "Recherche et Proof of Concept (POC) pour la mise en place de **micro-frontends** avec **module-federation** de Webpack.",
          "POC pour la mise en place de la nouvelle stack **ElasticSearch** axée sur les **timeseries**.",
          "Définition du format des **APIs** (filtrage RSQL, pagination) pour assurer une cohérence dans l'usage des interfaces."
        ]
      },
      nonli: {
        title: "Nonli - Architecte logiciels",
        date: "Avril 2015 - Avril 2023 — Remote",
        description: "Nonli est une solution d'aide à la décision et d'automatisation pour les médias, permettant la planification, l'écoute, l'automatisation et la gestion des réseaux sociaux, avec un focus particulier sur l'optimisation des publications et l'analyse de données.",
        stack: "Stack : React, AngularJS, LESS, PHP (Phalcon), MySQL, Cassandra, Elasticsearch.",
        responsibilities: "Responsabilités : architecture logicielle, tests unitaires, lead technique, team lead, développement FULLSTACK, formation des équipes.",
        achievements: "Participation notable :",
        achievementsList: [
          "Développement depuis les débuts de la solution et participation active à l'architecture logicielle.",
          "Transition d'AngularJS à React en raison des breaking changes de la version 2.",
          "Conception et mise en œuvre d'un outil de planification basé sur une IA génétique pour optimiser les publications.",
          "Élaboration d'un dossier de CIR sur l'algorithme génétique utilisé."
        ]
      },
      oneCube: {
        title: "One Cube - Ingénieur étude & développement",
        date: "Sept. 2011 - Mars 2015 — Région de Aix-En-Provence",
        description: "Intervention sur projets variés pour ASF, CWI et ITCE. Environnements ASP.NET MVC, Oracle, WCF, AngularJS, C#, Spring.NET, etc.",
        responsibilities: "Responsabilités : référent technique Microsoft, développement orienté qualité et réutilisabilité, respect des normes de codage."
      },
      diverse: {
        title: "Expériences diverses",
        description: "Expérimentations et projets personnels sur Raspberry Pi, Arduino, Robotique et serveurs auto-hébergés."
      }
    },
    // Formation section
    formation: {
      catCommand: "cat formations.txt",
      university: {
        name: "Aix-Marseille Université",
        degree: "Master 2 — Technologie informatique / Technologie des systèmes informatiques",
        years: "2009 - 2011"
      },
      highSchool: {
        name: "Lycée Bonaparte, Toulon",
        degree: "BTS Informatique",
        years: "2006 - 2008"
      }
    },
    // Contact
    contact: {
      sendMessage: 'Envoyez-moi un message!',
    },
    // Footer
    footer: {
      copyright: '© 2025 - Site créé avec React & CSS - Inspiré des terminaux rétro',
    },
    // Language
    language: {
      current: 'Langue actuelle: Français',
      switched: 'Langue changée en Français',
    }
  },
  en: {
    // Commands
    commands: {
      help: 'Available commands: about, skills, projects, contact, education, clear, language [fr/en]',
      unknownCommand: 'Command not recognized. Type "help" to see available commands.',
      availableCommands: 'Available commands: about, skills, projects, contact, clear',
    },
    // Navigation
    nav: {
      about: 'about',
      skills: 'skills',
      projects: 'projects',
      contact: 'contact',
      formation: 'education',
    },
    // Header
    header: {
      connectionEstablished: 'connection established...',
      personalTerminal: 'Personal Terminal - Quintard Clement',
      enterCommand: 'enter a command...',
      terminalPath: '~/user/personal-site $',
    },
    // Sections
    sections: {
      about: 'ABOUT',
      skills: 'SKILLS',
      projects: 'PROJECTS',
      formation: 'EDUCATION',
      contact: 'CONTACT',
    },
    // About text
    about: {
      passion: "Passionate about computer science for many years, I have built over time a comprehensive technical profile, capable of understanding issues holistically, both at the application and infrastructure levels.",
      curiosity: "I cultivate my passion daily, whether in a professional or personal context. Naturally curious, I enjoy experimenting with new technologies, both software and hardware: Raspberry Pi, Arduino, and many others.",
      selfHosting: "Since 2009, I have been practicing self-hosting on personal servers. I started on Windows Server 2008 R2 and now operate an Ubuntu Server, managing system administration, security, performance, and high availability issues. A true immersion in infrastructure challenges within the DevOps cycle.",
      experience: "I have held tech lead and team lead roles on several projects, which has allowed me to develop skills in communication, mentoring, and team coordination, while keeping one foot in the technical aspects.",
      highLoad: "Recently, I have worked on high-load infrastructures, with stateless applications deployed in Kubernetes clusters. I have strengthened my mastery of subjects related to scalability, fault tolerance, and continuous integration/continuous deployment in production.",
    },
    // Skills categories
    skills: {
      softSkills: "Soft Skills",
      development: "Development",
      devops: "DevOps / Infrastructure",
      tools: "Tools & Technologies",
    },
    // Projects section
    projects: {
      findCommand: "find ./projects -type f -exec cat { } \\;",
      echoes: {
        title: "ECHOES - Lead Tech React / Frontend / Elasticsearch",
        date: "Since April 2023 — Full-time — La Crau (Hybrid)",
        description: "Echoes is an innovative company that enables real-time vehicle connectivity through software and hardware solutions without complex installation. The company facilitates fleet management via data obtained directly from vehicles, leveraging **OEM** (Original Equipment Manufacturer) connections for direct and reliable data collection, without additional hardware.",
        responsibilities: [
          "Research and Proof of Concept (POC) for implementing **micro-frontends** with Webpack's **module-federation**.",
          "POC for setting up the new **ElasticSearch** stack focused on **timeseries**.",
          "Definition of **APIs** format (RSQL filtering, pagination) to ensure consistency in interface usage."
        ]
      },
      nonli: {
        title: "Nonli - Software Architect",
        date: "April 2015 - April 2023 — Remote",
        description: "Nonli is a decision support and automation solution for media, enabling planning, monitoring, automation, and social media management, with a particular focus on publication optimization and data analysis.",
        stack: "Stack: React, AngularJS, LESS, PHP (Phalcon), MySQL, Cassandra, Elasticsearch.",
        responsibilities: "Responsibilities: software architecture, unit testing, technical lead, team lead, FULLSTACK development, team training.",
        achievements: "Notable contributions:",
        achievementsList: [
          "Development since the beginning of the solution and active participation in software architecture.",
          "Transition from AngularJS to React due to breaking changes in version 2.",
          "Design and implementation of a planning tool based on genetic AI to optimize publications.",
          "Development of a CIR file on the genetic algorithm used."
        ]
      },
      oneCube: {
        title: "One Cube - Software Development Engineer",
        date: "Sept. 2011 - March 2015 — Aix-En-Provence Region",
        description: "Worked on various projects for ASF, CWI, and ITCE. Environments including ASP.NET MVC, Oracle, WCF, AngularJS, C#, Spring.NET, etc.",
        responsibilities: "Responsibilities: Microsoft technical reference, quality-oriented and reusable development, adherence to coding standards."
      },
      diverse: {
        title: "Various Experiences",
        description: "Experiments and personal projects on Raspberry Pi, Arduino, Robotics, and self-hosted servers."
      }
    },
    // Formation section
    formation: {
      catCommand: "cat education.txt",
      university: {
        name: "Aix-Marseille University",
        degree: "Master's Degree — Computer Technology / Information Systems Technology",
        years: "2009 - 2011"
      },
      highSchool: {
        name: "Bonaparte High School, Toulon",
        degree: "Higher Technical Certificate in Computer Science",
        years: "2006 - 2008"
      }
    },
    // Contact
    contact: {
      sendMessage: 'Send me a message!',
    },
    // Footer
    footer: {
      copyright: '© 2025 - Site created with React & CSS - Inspired by retro terminals',
    },
    // Language
    language: {
      current: 'Current language: English',
      switched: 'Language switched to English',
    }
  }
};

export default function TerminalWebsite() {
  const [command, setCommand] = useState('');
  const [language, setLanguage] = useState('fr'); // Default language is French
  const aboutRef = useRef(null);
  const skillsRef = useRef(null);
  const projectsRef = useRef(null);
  const contactRef = useRef(null);
  const formationRef = useRef(null);

  // Get translations based on current language
  const t = translations[language];

  const scrollToSection = (sectionId) => {
    const sectionRefs = {
      about: aboutRef,
      skills: skillsRef,
      projects: projectsRef,
      contact: contactRef,
      formation: formationRef
    };

    if (sectionRefs[sectionId] && sectionRefs[sectionId].current) {
      sectionRefs[sectionId].current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const changeLanguage = (lang) => {
    if (lang === 'fr' || lang === 'en') {
      setLanguage(lang);
      alert(translations[lang].language.switched);
    }
  };

  const handleCommand = (e) => {
    e.preventDefault();
    const inputCommand = command.toLowerCase().trim();
    const commandParts = inputCommand.split(' ');

    // Handle language command
    if (commandParts[0] === 'langue' || commandParts[0] === 'language') {
      if (commandParts[1] === 'fr' || commandParts[1] === 'en') {
        changeLanguage(commandParts[1]);
      } else {
        alert(t.commands.unknownCommand);
      }
    } 
    // Handle help command
    else if (inputCommand === 'help' || inputCommand === 'aide') {
      alert(t.commands.help);
    } 
    // Handle about command in both languages
    else if (inputCommand === 'a-propos' || inputCommand === 'about') {
      scrollToSection('about');
    } 
    // Handle skills command in both languages
    else if (inputCommand === 'competences' || inputCommand === 'skills') {
      scrollToSection('skills');
    } 
    // Handle projects command in both languages
    else if (inputCommand === 'projets' || inputCommand === 'projects') {
      scrollToSection('projects');
    } 
    // Handle contact command
    else if (inputCommand === 'contact') {
      scrollToSection('contact');
    } 
    // Handle formation/education command in both languages
    else if (inputCommand === 'formation' || inputCommand === 'education') {
      scrollToSection('formation');
    } 
    // Handle clear command
    else if (inputCommand === 'clear' || inputCommand === 'cls') {
      setCommand('');
      return;
    } 
    // Handle unknown command
    else {
      alert(t.commands.unknownCommand);
    }

    setCommand('');
  };

  return (
    <div className="terminal-body">
      <div className="container">
        {/* Header */}
        <header>
          <div className="terminal-line">
            <span className="prompt">$</span>
            <div className="typed-text">{t.header.connectionEstablished}</div>
          </div>

          <h1>{t.header.personalTerminal}<span className="blinking-cursor">_</span></h1>

          <form onSubmit={handleCommand} className="terminal-path">
            <span className="path-indicator">{t.header.terminalPath}</span>
            <input
              type="text"
              value={command}
              onChange={(e) => setCommand(e.target.value)}
              placeholder={t.header.enterCommand}
              className="path-input"
            />
          </form>
          
          {/* Language Selector */}
          {/* <div className="language-selector">
            <span>{t.language.current}</span>
            <button 
              onClick={() => changeLanguage('fr')} 
              className={`lang-btn ${language === 'fr' ? 'active' : ''}`}
            >
              FR
            </button>
            <button 
              onClick={() => changeLanguage('en')} 
              className={`lang-btn ${language === 'en' ? 'active' : ''}`}
            >
              EN
            </button>
          </div> */}
        </header>

        {/* Navigation Buttons */}
        <div className="nav-commands">
          <button
            onClick={() => scrollToSection('about')}
            className="command-btn"
          >
            ./{t.nav.about}
          </button>
          <button
            onClick={() => scrollToSection('skills')}
            className="command-btn"
          >
            ./{t.nav.skills}
          </button>
          <button
            onClick={() => scrollToSection('projects')}
            className="command-btn"
          >
            ./{t.nav.projects}
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            className="command-btn"
          >
            ./{t.nav.contact}
          </button>
          <button
            onClick={() => scrollToSection('formation')}
            className="command-btn"
          >
            ./{t.nav.formation}
          </button>
        </div>

        {/* A propos/About Section */}
        <section ref={aboutRef} id="about">
          <h2>&gt; {t.sections.about}</h2>
          <p>{t.about.passion}</p>
          <p>{t.about.curiosity}</p>
          <div className="terminal-line">
            <span className="prompt">$</span>
            <span>cat auto_hebergement.txt</span>
          </div>
          <p>{t.about.selfHosting}</p>
          <div className="terminal-line">
            <span className="prompt">$</span>
            <span>cat experience_lead.txt</span>
          </div>
          <p>{t.about.experience}</p>
          <div className="terminal-line">
            <span className="prompt">$</span>
            <span>kubectl get pods --high-load</span>
          </div>
          <p>{t.about.highLoad}</p>
        </section>

        {/* Compétences/Skills Section */}
        <section ref={skillsRef} id="skills">
          <h2>&gt; {t.sections.skills}</h2>
          <div className="terminal-line">
            <span className="prompt">$</span>
            <span>tree ./{t.nav.skills}</span>
          </div>

          <div className="skills-list">
            <h3>&gt; {t.skills.softSkills}</h3>
            <ul>
              <li>Communication technique</li>
              <li>Leadership / Mentorat</li>
              <li>Gestion d'équipe (Tech Lead / Team Lead)</li>
              <li>Autonomie & Curiosité</li>
              <li>Rigueur & sens de l'organisation</li>
            </ul>

            <h3>&gt; {t.skills.development}</h3>
            <ul>
              <li>JavaScript / TypeScript</li>
              <li>React / AngularJS</li>
              <li>HTML5 / CSS3 / LESS</li>
              <li>PHP 5.6 / 7 (Phalcon)</li>
              <li>C# / ASP.NET MVC</li>
              <li>Java / Spring boot</li>
              <li>Python</li>
              <li>SQL / MySQL</li>
              <li>Elasticsearch</li>
              <li>Redis</li>
              <li>Kafka / Google Queue</li>
            </ul>

            <h3>&gt; {t.skills.devops}</h3>
            <ul>
              <li>Ubuntu Server / Debian / Windows Server</li>
              <li>Auto-hébergement / Sécurité / Monitoring</li>
              <li>CI/CD</li>
              <li>Kubernetes / Docker</li>
              <li>NGINX / Apache</li>
              <li>Scalabilité & haute disponibilité</li>
            </ul>

            <h3>&gt; {t.skills.tools}</h3>
            <ul>
              <li>Git / GitHub</li>
              <li>Vitejs / Webpack</li>
              <li>Jest / Jasmine</li>
              <li>Spring.NET / Autofac</li>
              <li>Visual Studio / VS Code / IntelliJ</li>
              <li>Postman / Bruno</li>
              <li>Électronique : Raspberry Pi / Arduino</li>
            </ul>
          </div>
        </section>

        {/* Projets/Projects Section - Now with translations */}
        <section ref={projectsRef} id="projects">
          <h2>&gt; {t.sections.projects}</h2>
          <div className="terminal-line">
            <span className="prompt">$</span>
            <span>{t.projects.findCommand}</span>
          </div>
          <div className="project">
            <h3>{t.projects.echoes.title}</h3>
            <p>{t.projects.echoes.date}</p>
            <p>{t.projects.echoes.description}</p>
            <ul>
              {t.projects.echoes.responsibilities.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="project">
            <h3>{t.projects.nonli.title}</h3>
            <p>{t.projects.nonli.date}</p>
            <p>{t.projects.nonli.description} <a href="https://www.nonli.com" target="_blank" rel="noopener noreferrer">nonli.com</a></p>
            <p>{t.projects.nonli.stack}</p>
            <p>{t.projects.nonli.responsibilities}</p>
            <p>{t.projects.nonli.achievements}
              <ul>
                {t.projects.nonli.achievementsList.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </p>
          </div>

          <div className="project">
            <h3>{t.projects.oneCube.title}</h3>
            <p>{t.projects.oneCube.date}</p>
            <p>{t.projects.oneCube.description}</p>
            <p>{t.projects.oneCube.responsibilities}</p>
          </div>

          <div className="project">
            <h3>{t.projects.diverse.title}</h3>
            <p>{t.projects.diverse.description}</p>
          </div>
        </section>

        {/* Formation/Education Section - Now with translations */}
        <section ref={formationRef} id="formation">
          <h2>&gt; {t.sections.formation}</h2>
          <div className="terminal-line">
            <span className="prompt">$</span>
            <span>{t.formation.catCommand}</span>
          </div>

          <div className="education-list">
            <div className="education-item">
              <h3>{t.formation.university.name}</h3>
              <p>{t.formation.university.degree}</p>
              <p>{t.formation.university.years}</p>
            </div>

            <div className="education-item">
              <h3>{t.formation.highSchool.name}</h3>
              <p>{t.formation.highSchool.degree}</p>
              <p>{t.formation.highSchool.years}</p>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section ref={contactRef} id="contact">
          <h2>&gt; {t.sections.contact}</h2>
          <div className="terminal-line">
            <span className="prompt">$</span>
            <span>echo "{t.contact.sendMessage}" &gt; /dev/mail</span>
          </div>
          <p>
            Email: <a href="mailto:clement@quintard.me">clement@quintard.me</a><br />
            GitHub: <a href="https://github.com/clement83" target="_blank" rel="noopener noreferrer">https://github.com/clement83</a><br />
            LinkedIn: <a href="https://www.linkedin.com/in/cl%C3%A9ment-quintard/" target="_blank" rel="noopener noreferrer">
              https://www.linkedin.com/in/clément-quintard/
            </a>
          </p>
        </section>

        {/* Footer */}
        <footer>
          <p>{t.footer.copyright}</p>
          <div className="terminal-line">
            <span className="prompt">$</span>
            <span>exit</span>
          </div>
        </footer>
      </div>
    </div>
  );
}