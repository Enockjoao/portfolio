// ==================== INTERNACIONALIZAÇÃO (i18n) ====================
const translations = {
    pt: {
        nav: {
            inicio: 'Início',
            sobre: 'Sobre',
            projetos: 'Projetos',
            skills: 'Habilidades',
            contato: 'Contato'
        },
        hero: {
            name: 'João Victor Enock Felix',
            subtitle: 'Desenvolvedor Full Stack | Especialista em Automação | Apaixonado por Tecnologia',
            description: 'Transformando ideias em código. Especializado em C#, .NET, Ruby on Rails, Python e automação inteligente.',
            viewProjects: 'Ver Projetos',
            contact: 'Entre em Contato'
        },
        about: {
            title: 'Sobre Mim',
            text1: 'Sou um desenvolvedor apaixonado por criar soluções inovadoras e eficientes. Conectando inteligência de dados e eficiência operacional, atuo fortemente com desenvolvimento full stack, automação de processos complexos e liderança técnica.',
            text2: 'Atualmente me especializo no ecossistema C# / .NET, no desenvolvimento de ferramentas avançadas de automação, fluxos inteligentes de RPA e análise automatizada de documentos complexos e jurídicos (LegalTech). Também atuo voluntariamente como líder e desenvolvedor técnico.',
            experience: 'Soluções Criadas',
            projects: 'Projetos Concluídos',
            dedication: 'Dedicação'
        },
        projects: {
            title: 'Projetos Destacados',
            p1Title: 'Igreja Ministério Promessa',
            p1Desc: 'Website completo da Igreja com gerenciamento de eventos, ministérios e integração com WhatsApp.',
            p2Title: 'PJE_AI_Processor',
            p2Desc: 'Suite de ferramentas para automação de processos jurídicos e análise de documentos com IA.',
            p3Title: 'The Root Room',
            p3Desc: 'Biblioteca de livros com tema literary mystery, integração com Bootstrap e Kaminari.',
            p4Title: 'Lead Intelligence API',
            p4Desc: 'API robusta para segmentação e qualificação inteligente de leads desenvolvida com .NET.',
            p5Title: 'Sistema de Automação RPA',
            p5Desc: 'Fluxos automatizados de ponta a ponta para otimização de processos operacionais e auditoria.',
            p6Title: 'Plataforma Comunitária',
            p6Desc: 'Ferramentas de gestão e captação técnica para projetos de impacto e treinamento social.'
        },
        skills: {
            title: 'Habilidades Técnicas',
            backend: 'Backend',
            frontend: 'Frontend',
            tools: 'Ferramentas',
            specializations: 'Especializações'
        },
        contact: {
            title: 'Entre em Contato',
            subtitle: 'Vamos conversar sobre seu próximo projeto!'
        },
        footer: 'All rights reserved.'
    },
    en: {
        nav: {
            inicio: 'Home',
            sobre: 'About',
            projetos: 'Projects',
            skills: 'Skills',
            contato: 'Contact'
        },
        hero: {
            name: 'João Victor Enock Felix',
            subtitle: 'Full Stack Developer | Automation Specialist | Technology Enthusiast',
            description: 'Transforming ideas into code. Specialized in C#, .NET, Ruby on Rails, Python and intelligent automation.',
            viewProjects: 'View Projects',
            contact: 'Get in Touch'
        },
        about: {
            title: 'About Me',
            text1: 'I am a developer passionate about creating innovative and efficient solutions. Combining data intelligence and operational efficiency, I focus heavily on full-stack development, complex process automation, and technical leadership.',
            text2: 'Currently, I specialize in the C# and .NET ecosystem, building advanced automation tools, intelligent RPA workflows, and automated analysis for complex legal documents (LegalTech). I also volunteer as a technical leader and developer.',
            experience: 'Solutions Created',
            projects: 'Projects Completed',
            dedication: 'Dedication'
        },
        projects: {
            title: 'Featured Projects',
            p1Title: 'Igreja Ministério Promessa',
            p1Desc: 'Complete Church website with event management, ministries and WhatsApp integration.',
            p2Title: 'PJE_AI_Processor',
            p2Desc: 'Suite of tools for automating legal processes and analyzing documents with AI.',
            p3Title: 'The Root Room',
            p3Desc: 'Library of books with literary mystery theme, integration with Bootstrap and Kaminari.',
            p4Title: 'Lead Intelligence API',
            p4Desc: 'Robust API for lead scoring and intelligent segmentation built with .NET.',
            p5Title: 'RPA Automation System',
            p5Desc: 'End-to-end automated workflows for operational optimization and data auditing.',
            p6Title: 'Community Platform',
            p6Desc: 'Management tools and technical empowerment for social impact and training projects.'
        },
        skills: {
            title: 'Technical Skills',
            backend: 'Backend',
            frontend: 'Frontend',
            tools: 'Tools',
            specializations: 'Specializations'
        },
        contact: {
            title: 'Get in Touch',
            subtitle: 'Let\'s talk about your next project!'
        },
        footer: 'All rights reserved.'
    },
    es: {
        nav: {
            inicio: 'Inicio',
            sobre: 'Acerca de',
            projetos: 'Proyectos',
            skills: 'Habilidades',
            contato: 'Contacto'
        },
        hero: {
            name: 'João Victor Enock Felix',
            subtitle: 'Desarrollador Full Stack | Especialista en Automatización | Apasidondado por la Tecnología',
            description: 'Transformando ideas en código. Especializado en C#, .NET, Ruby on Rails, Python y automatización inteligente.',
            viewProjects: 'Ver Proyectos',
            contact: 'Ponte en Contacto'
        },
        about: {
            title: 'Sobre Mí',
            text1: 'Soy un desarrollador apasionado por crear soluciones innovadoras y eficientes. Combinando inteligencia de datos y eficiencia operativa, me enfoco fuertemente en el desarrollo full stack, la automatización de procesos complejos y el liderazgo técnico.',
            text2: 'Actualmente me especializo en el ecosistema de C# y .NET, el desarrollo de herramientas avanzadas de automatización, flujos de RPA inteligentes y análisis automatizado de documentos legales complejos (LegalTech). También colaboro de forma voluntaria como líder técnico y desarrollador.',
            experience: 'Soluciones Creadas',
            projects: 'Proyectos Completados',
            dedication: 'Dedicación'
        },
        projects: {
            title: 'Proyectos Destacados',
            p1Title: 'Igreja Ministério Promessa',
            p1Desc: 'Sitio web completo de la Iglesia con gestión de eventos, ministerios e integración de WhatsApp.',
            p2Title: 'PJE_AI_Processor',
            p2Desc: 'Suite de herramientas para automatizar procesos legales y analizar documentos con IA.',
            p3Title: 'The Root Room',
            p3Desc: 'Biblioteca de libros con tema de misterio literario, integración con Bootstrap y Kaminari.',
            p4Title: 'Lead Intelligence API',
            p4Desc: 'API sólida para segmentación y calificación inteligente de leads desarrollada con .NET.',
            p5Title: 'Sistema de Automatización RPA',
            p5Desc: 'Flujos de trabajo automatizados de extremo a extremo para optimización operativa y auditoría.',
            p6Title: 'Plataforma Comunitaria',
            p6Desc: 'Herramientas de gestión y capacitación técnica para proyectos de impacto social.'
        },
        skills: {
            title: 'Habilidades Técnicas',
            backend: 'Backend',
            frontend: 'Frontend',
            tools: 'Herramientas',
            specializations: 'Especializaciones'
        },
        contact: {
            title: 'Ponte en Contacto',
            subtitle: '¡Hablemos sobre tu próximo proyecto!'
        },
        footer: 'Todos los derechos reservados.'
    }
};

// ==================== THEME (Dark/Light) ====================
document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('themeToggle');
    const html = document.documentElement;

    // Verificar preferência salva ou sistema
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialTheme = savedTheme || (prefersDark ? 'dark' : 'light');

    // Definir tema inicial
    html.setAttribute('data-theme', initialTheme);
    console.log('Tema inicial:', initialTheme);

    // Toggle tema ao clicar
    if (themeToggle) {
        themeToggle.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            
            const currentTheme = html.getAttribute('data-theme');
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';
            
            console.log('Mudando de', currentTheme, 'para', newTheme);
            
            html.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
        });
        console.log('Theme toggle iniciado com sucesso!');
    } else {
        console.error('Botão de tema não encontrado!');
    }

    // Menu Hamburger
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.querySelector('.nav-links');

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // Fechar menu ao clicar em um link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });

    // Fechar menu ao clicar fora
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.navbar')) {
            navLinks.classList.remove('active');
        }
    });

    // Smooth scroll para âncoras
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // Animação ao scroll - fade in elementos
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observar cards de projetos
    document.querySelectorAll('.project-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });

    // Observar cards de skills
    document.querySelectorAll('.skill-category').forEach(skill => {
        skill.style.opacity = '0';
        skill.style.transform = 'translateY(20px)';
        skill.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(skill);
    });

    // Observar highlight items
    document.querySelectorAll('.highlight-item').forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(item);
    });

    // Efeito de navbar ao scroll
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
        }
        
        lastScroll = currentScroll;
    });

    // Contador de números (para a seção de destaque)
    const countUpAnimation = (element, target) => {
        let current = 0;
        const increment = target / 20;
        
        const counter = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target;
                clearInterval(counter);
            } else {
                element.textContent = Math.floor(current);
            }
        }, 50);
    };

    // Animar números ao chegar na seção about
    const aboutSection = document.querySelector('.about');
    let animated = false;

    const aboutObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animated) {
                animated = true;
                document.querySelectorAll('.highlight-item h3').forEach((item, index) => {
                    if (index === 0) countUpAnimation(item, 8);
                    if (index === 1) countUpAnimation(item, 15);
                    if (index === 2) countUpAnimation(item, 100);
                });
            }
        });
    }, { threshold: 0.5 });

    aboutObserver.observe(aboutSection);

    // Adicionar classe ativa ao link de navegação baseado no scroll
    window.addEventListener('scroll', () => {
        const sections = document.querySelectorAll('section');
        const navItems = document.querySelectorAll('.nav-links a');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (window.pageYOffset >= sectionTop - 200 && 
                window.pageYOffset < sectionTop + sectionHeight - 200) {
                navItems.forEach(item => item.style.color = 'var(--text-dark)');
                const activeLink = document.querySelector(`.nav-links a[href='#${section.id}']`);
                if (activeLink) {
                    activeLink.style.color = 'var(--primary-color)';
                }
            }
        });
    });

    // ==================== LANGUAGE SELECTOR ====================
    const savedLang = localStorage.getItem('language') || 'pt';
    let currentLang = savedLang;

    // Aplicar idioma ao carregar
    changeLanguage(currentLang);

    // Event listeners para botões de idioma
    document.querySelectorAll('.lang-btn').forEach(btn => {
        if (btn.dataset.lang === currentLang) {
            btn.classList.add('active');
        }
        btn.addEventListener('click', () => {
            changeLanguage(btn.dataset.lang);
            // Atualizar botão ativo
            document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });

    function changeLanguage(lang) {
        currentLang = lang;
        localStorage.setItem('language', lang);
        
        const t = translations[lang];
        
        // Navbar
        document.querySelectorAll('.nav-links a').forEach((link, i) => {
            const keys = ['inicio', 'sobre', 'projetos', 'skills', 'contato'];
            link.textContent = t.nav[keys[i]];
        });

        // Hero
        document.querySelector('.hero-content h1').textContent = t.hero.name;
        document.querySelector('.hero-content .subtitle').textContent = t.hero.subtitle;
        document.querySelector('.hero-content .description').textContent = t.hero.description;
        document.querySelectorAll('.cta-buttons a')[0].textContent = t.hero.viewProjects;
        document.querySelectorAll('.cta-buttons a')[1].textContent = t.hero.contact;

        // About
        document.querySelector('#sobre h2').textContent = t.about.title;
        document.querySelectorAll('.about-content p')[0].textContent = t.about.text1;
        document.querySelectorAll('.about-content p')[1].textContent = t.about.text2;
        
        // Highlights
        document.querySelectorAll('.highlight-item').forEach((item, i) => {
            const labels = ['experience', 'projects', 'dedication'];
            item.querySelector('p').textContent = t.about[labels[i]];
        });

        // Projects
        document.querySelector('#projetos h2').textContent = t.projects.title;
        document.querySelectorAll('.project-info h3')[0].textContent = t.projects.p1Title;
        document.querySelectorAll('.project-info p')[0].textContent = t.projects.p1Desc;
        document.querySelectorAll('.project-info h3')[1].textContent = t.projects.p2Title;
        document.querySelectorAll('.project-info p')[1].textContent = t.projects.p2Desc;
        document.querySelectorAll('.project-info h3')[2].textContent = t.projects.p3Title;
        document.querySelectorAll('.project-info p')[2].textContent = t.projects.p3Desc;

        // Skills
        document.querySelector('#skills h2').textContent = t.skills.title;
        document.querySelectorAll('.skill-category h3').forEach((title, i) => {
            const skillTitles = ['backend', 'frontend', 'tools', 'specializations'];
            title.textContent = t.skills[skillTitles[i]];
        });

        // Contact
        document.querySelector('#contato h2').textContent = t.contact.title;
        document.querySelector('.contact-subtitle').textContent = t.contact.subtitle;

        // Footer
        document.querySelector('.footer p').innerHTML = `&copy; <span id="copyright-year">${new Date().getFullYear()}</span> Developer Enock. ${t.footer}`;
    }

    // Parallax effect (leve)
    window.addEventListener('scroll', () => {
        const scrollPos = window.pageYOffset;
        const heroImage = document.querySelector('.hero-image');
        if (heroImage) {
            heroImage.style.transform = `translateY(${scrollPos * 0.2}px)`;
        }
    });

    console.log('Portfolio carregado com sucesso! 🚀');
});