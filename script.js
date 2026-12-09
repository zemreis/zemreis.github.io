/* =========================================================
   José Miguel Reis — Portfólio
   Tema claro/escuro, português/inglês e pequenos detalhes de UI.
   ========================================================= */

"use strict";

const translations = {
    pt: {
        pageTitle: "José Miguel Reis | Portfólio",
        pageDescription: "Portfólio de José Miguel Reis, estudante de Informática na EST-IPCB, com interesse em cloud, inteligência artificial, IoT, segurança e desenvolvimento web.",
        skipLink: "Saltar para o conteúdo",

        navAbout: "Sobre",
        navEducation: "Formação",
        navExperience: "Experiência",
        navSkills: "Competências",
        navCertifications: "Certificações",
        navProjects: "Projetos",
        navContact: "Contacto",

        heroHello: "Olá, sou",
        heroRole: "Estudante de Informática · EST-IPCB",
        heroIntro: "Estudante de Informática no Instituto Politécnico de Castelo Branco, apaixonado por tecnologia e em constante aprendizagem. Interesses em computação em nuvem, inteligência artificial, IoT, segurança e desenvolvimento web.",
        heroChip: "Aberto a aprender e colaborar",
        heroContact: "Contacta-me",
        heroLinkedIn: "LinkedIn",

        aboutEyebrow: "01 / SOBRE",
        aboutTitle: "Um pouco sobre mim.",
        aboutP1: "Sou estudante de Informática no Instituto Politécnico de Castelo Branco (EST-IPCB), com interesse por tecnologia e pelo desenvolvimento de soluções que ligam pessoas e ideias.",
        aboutP2: "Antes e durante este percurso, trabalhei na restauração, em vários restaurantes e quiosques. Essa experiência deu-me competências que levo para a tecnologia: comunicação, trabalho em equipa, atendimento ao público e capacidade de adaptação.",
        aboutP3: "Tenho procurado complementar a formação com certificações em áreas como computação em nuvem, inteligência artificial, realidade aumentada, segurança, HTML5, IoT, design thinking, marketing digital e estratégia digital. Participei também em projetos voluntários, ações de formação e eventos de ciência e tecnologia.",
        aboutP4: "Procuro desafios que promovam o meu crescimento pessoal e profissional e que me permitam colaborar em equipas multidisciplinares e ambientes inovadores.",

        aboutCard1Title: "Formação",
        aboutCard1CourseLabel: "Curso:",
        aboutCard1Course: "Informática",
        aboutCard1SchoolLabel: "Instituição:",
        aboutCard1School: "EST-IPCB",
        aboutCard1StatusLabel: "Estado:",
        aboutCard1Status: "Em curso",

        aboutCard2Title: "Experiência",
        aboutCard2AreaLabel: "Área:",
        aboutCard2Area: "Restauração",
        aboutCard2RoleLabel: "Função:",
        aboutCard2Role: "Empregado de mesa",
        aboutCard2SkillsLabel: "Competências:",
        aboutCard2Skills: "Comunicação, trabalho em equipa e atendimento ao público.",

        aboutCard3Title: "Certificações",
        aboutCard3Text1: "Nove áreas certificadas.",
        aboutCard3Text2: "Cloud, IA, realidade aumentada, segurança, HTML5 e IoT.",
        aboutCard3Text3: "Design thinking, marketing digital e estratégia digital.",

        aboutCard4Title: "Interesses",
        aboutCard4Text1: "Tecnologia e inovação.",
        aboutCard4Text2: "Ciência e eventos de tecnologia.",
        aboutCard4Text3: "Voluntariado e formação contínua.",
        aboutCard4Text4: "Equipas multidisciplinares.",

        educationEyebrow: "02 / FORMAÇÃO",
        educationTitle: "Formação.",
        educationDate: "Em curso",
        educationCourse: "Informática",
        educationSchool: "Instituto Politécnico de Castelo Branco — EST-IPCB",
        educationNote: "Formação complementada por certificações tecnológicas.",
        educationItem1: "Computação em nuvem",
        educationItem2: "Inteligência artificial",
        educationItem3: "Realidade aumentada",
        educationItem4: "IoT — Internet das Coisas",
        educationItem5: "HTML5",
        educationItem6: "Segurança",
        educationItem7: "Design thinking",
        educationItem8: "Marketing digital e estratégia digital",

        experienceEyebrow: "03 / EXPERIÊNCIA",
        experienceTitle: "Experiência.",
        experienceDate: "Últimos anos",
        experienceRole: "Empregado de mesa",
        experienceCompany: "Restauração — vários restaurantes e quiosques",
        experienceLocation: "Portugal",
        experienceSummary: "Atendimento ao público em ambiente de elevado ritmo.",
        experienceItem1: "Atendimento ao público e apoio ao cliente.",
        experienceItem2: "Trabalho em equipa e coordenação com colegas.",
        experienceItem3: "Comunicação clara e resolução de situações do dia a dia.",
        experienceItem4: "Adaptação a diferentes espaços, horários e equipas.",

        skillsEyebrow: "04 / COMPETÊNCIAS",
        skillsTitle: "Competências.",
        skillCat1: "Tecnologias Web",
        skillCat1Desc: "Estrutura e boas práticas para páginas web.",
        skillCat1Item1: "HTML5",
        skillCat2: "Cloud & IoT",
        skillCat2Desc: "Fundamentos de serviços em nuvem e dispositivos conectados.",
        skillCat2Item1: "Computação em nuvem",
        skillCat2Item2: "Internet das Coisas (IoT)",
        skillCat3: "Inteligência Artificial",
        skillCat3Desc: "Introdução a sistemas inteligentes e experiências imersivas.",
        skillCat3Item1: "Inteligência artificial",
        skillCat3Item2: "Realidade aumentada",
        skillCat4: "Segurança",
        skillCat4Desc: "Noções de segurança digital.",
        skillCat4Item1: "Segurança",
        skillCat5: "Estratégia Digital",
        skillCat5Desc: "Pensamento estratégico e comunicação digital.",
        skillCat5Item1: "Design thinking",
        skillCat5Item2: "Marketing digital",
        skillCat5Item3: "Estratégia digital",
        skillCat6: "Soft Skills",
        skillCat6Desc: "Competências desenvolvidas na restauração e em trabalho de equipa.",
        skillCat6Item1: "Trabalho em equipa",
        skillCat6Item2: "Comunicação",
        skillCat6Item3: "Atendimento ao público",

        certificationsEyebrow: "05 / CERTIFICAÇÕES",
        certificationsTitle: "Certificações.",
        certificationsIntro: "Ao longo do percurso, concluí formações e certificações em diferentes áreas da tecnologia e da estratégia digital.",
        cert1: "Computação em Nuvem",
        cert2: "Inteligência Artificial",
        cert3: "Realidade Aumentada",
        cert4: "Internet das Coisas (IoT)",
        cert5: "HTML5",
        cert6: "Segurança",
        cert7: "Design Thinking",
        cert8: "Marketing Digital",
        cert9: "Estratégia Digital",
        certLabel: "Certificação",

        projectsEyebrow: "06 / PROJETOS",
        projectsTitle: "Projetos.",
        project1Title: "Portfólio Pessoal",
        project1Badge: "Em destaque",
        project1Desc: "Website responsivo criado para reunir o meu percurso, competências e certificações. Inclui tema claro/escuro, alternância entre português e inglês e um layout adaptado a telemóvel.",
        project1Item1: "Desenvolvido de raiz com HTML5, CSS3 e JavaScript.",
        project1Item2: "Tema claro e escuro com preferência guardada no navegador.",
        project1Item3: "Versões em português e inglês.",
        projectLive: "Ver online",
        projectGithub: "GitHub",
        project2Title: "ALVA Saúde e Terapias",
        project2Badge: "Projeto fictício",
        project2Desc: "Website responsivo para uma clínica multidisciplinar fictícia em Évora, com apresentação de serviços, equipa, contactos e pedidos de marcação.",
        project2Item1: "Apresentação de seis especialidades e da equipa clínica.",
        project2Item2: "Formulário de marcação preparado para envio por WhatsApp ou email.",
        project2Item3: "Interface responsiva com navegação adaptada a dispositivos móveis.",
        project3Title: "Próximos projetos",
        project3Desc: "Novos projetos estão em desenvolvimento. Esta secção vai crescer à medida que o percurso em Informática avança.",
        project3Label: "Em breve",

        contactEyebrow: "07 / CONTACTO",
        contactTitle: "Vamos conversar?",
        contactIntro: "Tens uma oportunidade, um projeto ou uma ideia para partilhar? Fala comigo.",
        contactEmailLabel: "Email",
        contactLinkedinLabel: "LinkedIn",
        contactGithubLabel: "GitHub",
        contactLocationLabel: "Localização",
        contactLocationValue: "Portugal",

        footerRights: "Todos os direitos reservados.",
        backToTop: "Voltar ao topo"
    },

    en: {
        pageTitle: "José Miguel Reis | Portfolio",
        pageDescription: "Portfolio of José Miguel Reis, Computer Science student at EST-IPCB, interested in cloud, artificial intelligence, IoT, security and web development.",
        skipLink: "Skip to content",

        navAbout: "About",
        navEducation: "Education",
        navExperience: "Experience",
        navSkills: "Skills",
        navCertifications: "Certifications",
        navProjects: "Projects",
        navContact: "Contact",

        heroHello: "Hello, I'm",
        heroRole: "Computer Science Student · EST-IPCB",
        heroIntro: "Computer Science student at the Polytechnic Institute of Castelo Branco, passionate about technology and always learning. Interested in cloud computing, artificial intelligence, IoT, security and web development.",
        heroChip: "Open to learning and collaborating",
        heroContact: "Contact me",
        heroLinkedIn: "LinkedIn",

        aboutEyebrow: "01 / ABOUT",
        aboutTitle: "A little about me.",
        aboutP1: "I am a Computer Science student at the Polytechnic Institute of Castelo Branco (EST-IPCB), interested in technology and in building solutions that connect people and ideas.",
        aboutP2: "Before and alongside this journey, I worked in hospitality, at several restaurants and kiosks. That experience gave me skills I bring into technology: communication, teamwork, customer service and adaptability.",
        aboutP3: "I have complemented my education with certifications in areas such as cloud computing, artificial intelligence, augmented reality, security, HTML5, IoT, design thinking, digital marketing and digital strategy. I have also taken part in volunteer projects, training sessions and science and technology events.",
        aboutP4: "I am looking for challenges that foster my personal and professional growth and allow me to collaborate in multidisciplinary teams and innovative environments.",

        aboutCard1Title: "Education",
        aboutCard1CourseLabel: "Course:",
        aboutCard1Course: "Computer Science",
        aboutCard1SchoolLabel: "Institution:",
        aboutCard1School: "EST-IPCB",
        aboutCard1StatusLabel: "Status:",
        aboutCard1Status: "In progress",

        aboutCard2Title: "Experience",
        aboutCard2AreaLabel: "Area:",
        aboutCard2Area: "Hospitality",
        aboutCard2RoleLabel: "Role:",
        aboutCard2Role: "Waiter",
        aboutCard2SkillsLabel: "Skills:",
        aboutCard2Skills: "Communication, teamwork and customer service.",

        aboutCard3Title: "Certifications",
        aboutCard3Text1: "Nine certified areas.",
        aboutCard3Text2: "Cloud, AI, augmented reality, security, HTML5 and IoT.",
        aboutCard3Text3: "Design thinking, digital marketing and digital strategy.",

        aboutCard4Title: "Interests",
        aboutCard4Text1: "Technology and innovation.",
        aboutCard4Text2: "Science and technology events.",
        aboutCard4Text3: "Volunteering and continuous learning.",
        aboutCard4Text4: "Multidisciplinary teams.",

        educationEyebrow: "02 / EDUCATION",
        educationTitle: "Education.",
        educationDate: "In progress",
        educationCourse: "Computer Science",
        educationSchool: "Polytechnic Institute of Castelo Branco — EST-IPCB",
        educationNote: "Education complemented by technology certifications.",
        educationItem1: "Cloud computing",
        educationItem2: "Artificial intelligence",
        educationItem3: "Augmented reality",
        educationItem4: "IoT — Internet of Things",
        educationItem5: "HTML5",
        educationItem6: "Security",
        educationItem7: "Design thinking",
        educationItem8: "Digital marketing and digital strategy",

        experienceEyebrow: "03 / EXPERIENCE",
        experienceTitle: "Experience.",
        experienceDate: "Recent years",
        experienceRole: "Waiter",
        experienceCompany: "Hospitality — several restaurants and kiosks",
        experienceLocation: "Portugal",
        experienceSummary: "Customer service in a fast-paced environment.",
        experienceItem1: "Customer service and guest support.",
        experienceItem2: "Teamwork and coordination with colleagues.",
        experienceItem3: "Clear communication and day-to-day problem solving.",
        experienceItem4: "Adapting to different venues, schedules and teams.",

        skillsEyebrow: "04 / SKILLS",
        skillsTitle: "Skills.",
        skillCat1: "Web Technologies",
        skillCat1Desc: "Structure and best practices for web pages.",
        skillCat1Item1: "HTML5",
        skillCat2: "Cloud & IoT",
        skillCat2Desc: "Fundamentals of cloud services and connected devices.",
        skillCat2Item1: "Cloud computing",
        skillCat2Item2: "Internet of Things (IoT)",
        skillCat3: "Artificial Intelligence",
        skillCat3Desc: "Introduction to intelligent systems and immersive experiences.",
        skillCat3Item1: "Artificial intelligence",
        skillCat3Item2: "Augmented reality",
        skillCat4: "Security",
        skillCat4Desc: "Fundamentals of digital security.",
        skillCat4Item1: "Security",
        skillCat5: "Digital Strategy",
        skillCat5Desc: "Strategic thinking and digital communication.",
        skillCat5Item1: "Design thinking",
        skillCat5Item2: "Digital marketing",
        skillCat5Item3: "Digital strategy",
        skillCat6: "Soft Skills",
        skillCat6Desc: "Skills developed in hospitality and teamwork.",
        skillCat6Item1: "Teamwork",
        skillCat6Item2: "Communication",
        skillCat6Item3: "Customer service",

        certificationsEyebrow: "05 / CERTIFICATIONS",
        certificationsTitle: "Certifications.",
        certificationsIntro: "Throughout my journey, I have completed courses and certifications in different areas of technology and digital strategy.",
        cert1: "Cloud Computing",
        cert2: "Artificial Intelligence",
        cert3: "Augmented Reality",
        cert4: "Internet of Things (IoT)",
        cert5: "HTML5",
        cert6: "Security",
        cert7: "Design Thinking",
        cert8: "Digital Marketing",
        cert9: "Digital Strategy",
        certLabel: "Certification",

        projectsEyebrow: "06 / PROJECTS",
        projectsTitle: "Projects.",
        project1Title: "Personal Portfolio",
        project1Badge: "Featured",
        project1Desc: "Responsive website built to bring together my journey, skills and certifications. It includes a light/dark theme, Portuguese/English switching and a mobile-friendly layout.",
        project1Item1: "Built from scratch with HTML5, CSS3 and JavaScript.",
        project1Item2: "Light and dark themes with the preference saved in the browser.",
        project1Item3: "Portuguese and English versions.",
        projectLive: "View online",
        projectGithub: "GitHub",
        project2Title: "ALVA Health & Therapies",
        project2Badge: "Fictional concept",
        project2Desc: "Responsive website for a fictional multidisciplinary clinic in Évora, showcasing its services, team, contact details and appointment requests.",
        project2Item1: "Showcases six specialties and the clinic team.",
        project2Item2: "Appointment request form prepared for WhatsApp or email.",
        project2Item3: "Responsive interface with mobile-friendly navigation.",
        project3Title: "Upcoming projects",
        project3Desc: "New projects are in development. This section will grow as my journey in Computer Science continues.",
        project3Label: "Coming soon",

        contactEyebrow: "07 / CONTACT",
        contactTitle: "Let's talk?",
        contactIntro: "Do you have an opportunity, a project or an idea to share? Get in touch.",
        contactEmailLabel: "Email",
        contactLinkedinLabel: "LinkedIn",
        contactGithubLabel: "GitHub",
        contactLocationLabel: "Location",
        contactLocationValue: "Portugal",

        footerRights: "All rights reserved.",
        backToTop: "Back to top"
    }
};

const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const languageToggle = document.getElementById("languageToggle");
const themeColorMeta = document.querySelector('meta[name="theme-color"]');
const descriptionMeta = document.querySelector('meta[name="description"]');

const THEME_KEY = "portfolio-theme";
const LANGUAGE_KEY = "portfolio-language";

let currentLanguage = "pt";

/* ---------- Tema ---------- */
function updateThemeButton() {
    const theme = root.dataset.theme === "dark" ? "dark" : "light";

    if (themeToggle) {
        themeToggle.textContent = theme === "dark" ? "☼" : "☾";

        const label = theme === "dark"
            ? (currentLanguage === "pt" ? "Ativar tema claro" : "Switch to light theme")
            : (currentLanguage === "pt" ? "Ativar tema escuro" : "Switch to dark theme");

        themeToggle.setAttribute("aria-label", label);
        themeToggle.setAttribute("title", label);
    }

    if (themeColorMeta) {
        themeColorMeta.setAttribute("content", theme === "dark" ? "#0e0f17" : "#f7f7fb");
    }
}

function setTheme(theme) {
    root.dataset.theme = theme;
    updateThemeButton();

    try {
        localStorage.setItem(THEME_KEY, theme);
    } catch (e) {
        /* localStorage indisponível */
    }
}

/* ---------- Idioma ---------- */
function setLanguage(language) {
    if (!translations[language]) {
        return;
    }

    currentLanguage = language;
    root.lang = language;

    document.querySelectorAll("[data-translate]").forEach((element) => {
        const key = element.dataset.translate;
        const value = translations[language][key];

        if (typeof value === "string") {
            element.textContent = value;
        }
    });

    if (languageToggle) {
        languageToggle.textContent = language === "pt" ? "EN" : "PT";

        const label = language === "pt" ? "Mudar para inglês (EN)" : "Switch to Portuguese (PT)";
        languageToggle.setAttribute("aria-label", label);
        languageToggle.setAttribute("title", label);
    }

    document.title = translations[language].pageTitle;

    if (descriptionMeta) {
        descriptionMeta.setAttribute("content", translations[language].pageDescription);
    }

    updateThemeButton();

    try {
        localStorage.setItem(LANGUAGE_KEY, language);
    } catch (e) {
        /* localStorage indisponível */
    }
}

/* ---------- Inicialização ---------- */
const storedTheme = (() => {
    try {
        return localStorage.getItem(THEME_KEY);
    } catch (e) {
        return null;
    }
})();

const initialTheme = root.dataset.theme
    || storedTheme
    || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");

setTheme(initialTheme);

const storedLanguage = (() => {
    try {
        return localStorage.getItem(LANGUAGE_KEY);
    } catch (e) {
        return null;
    }
})();

const browserLanguage = (navigator.language || "pt").toLowerCase();
const initialLanguage = storedLanguage || (browserLanguage.startsWith("pt") ? "pt" : "en");

setLanguage(initialLanguage);

/* ---------- Ano no footer ---------- */
const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

/* ---------- Sombra do header ao fazer scroll ---------- */
const header = document.querySelector(".header");

if (header) {
    const updateHeader = () => {
        header.classList.toggle("is-scrolled", window.scrollY > 8);
    };

    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
}

/* ---------- Link ativo na navegação ---------- */
const navLinks = Array.from(document.querySelectorAll(".navigation nav a"));
const sections = Array.from(document.querySelectorAll("main section[id]"));

if ("IntersectionObserver" in window && navLinks.length && sections.length) {
    const setActiveLink = (id) => {
        navLinks.forEach((link) => {
            const isActive = link.getAttribute("href") === `#${id}`;

            link.classList.toggle("is-active", isActive);

            if (isActive) {
                link.setAttribute("aria-current", "location");
            } else {
                link.removeAttribute("aria-current");
            }
        });
    };

    const observer = new IntersectionObserver((entries) => {
        const visible = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]) {
            setActiveLink(visible[0].target.id);
        }
    }, {
        rootMargin: "-35% 0px -55% 0px",
        threshold: [0, 0.1, 0.5]
    });

    sections.forEach((section) => observer.observe(section));
}

/* ---------- Botões ---------- */
if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        setTheme(root.dataset.theme === "dark" ? "light" : "dark");
    });
}

if (languageToggle) {
    languageToggle.addEventListener("click", () => {
        setLanguage(currentLanguage === "pt" ? "en" : "pt");
    });
}
