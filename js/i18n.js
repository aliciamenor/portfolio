(() => {
  'use strict';

  const DICT = {
    'skip': { en: 'Skip to content', es: 'Saltar al contenido' },
    'nav.about': { en: 'about', es: 'sobre mí' },
    'nav.references': { en: 'references', es: 'referencias' },
    'nav.projects': { en: 'projects', es: 'proyectos' },
    'cta.letstalk': { en: "let's talk", es: 'hablemos' },

    'hero.h1': { en: "Hi, I'm Alicia", es: 'Hola, soy Alicia' },
    'hero.tagline': { en: 'Connecting business, customer and technology to create products with impact', es: 'Conectando negocio, cliente y tecnología para crear productos con impacto' },
    'hero.available': { en: 'Available now', es: 'Disponible ahora' },
    'hero.scroll': { en: 'SCROLL ↓', es: 'DESLIZA ↓' },
    'hero.contact': { en: 'Contact', es: 'Contactar' },
    'hero.flow': { en: 'From discovery to delivery.', es: 'De discovery → a delivery.' },
    'skill.mvp': { en: 'MVP', es: 'MVP' },
    'skill.dataDriven': { en: 'Data driven', es: 'Orientada a datos' },
    'skill.stakeholder': { en: 'Stakeholder management', es: 'Gestión de stakeholders' },
    'skill.aiBuilding': { en: 'AI Building', es: 'Construcción con IA' },
    'skill.backlog': { en: 'Product backlog', es: 'Product Backlog' },

    'marquee.label': { en: 'RECOGNITIONS', es: 'RECONOCIMIENTOS' },
    'marquee.list': {
      en: `<li>ESIC Excellence Award</li><li>ESIC Honor Roll</li><li>Banco Santander Top Talent 2021</li><li>NoCode4Culture Hackathon Winner 2025</li><li>2nd place · BYG Social Challenge 2023</li><li>2nd place · Hackathon Cabify 2026</li><li>Nova Talent Member</li>`,
      es: `<li>Premio a la Excelencia ESIC</li><li>Cuadro de Honor ESIC</li><li>Top Talent Banco Santander 2021</li><li>Ganadora Hackathon NoCode4Culture 2025</li><li>2º puesto · BYG Social Challenge 2023</li><li>2º puesto · Hackathon Cabify 2026</li><li>Miembro Nova Talent</li>`
    },
    'marquee.track': (() => {
      const build = (items) => {
        const group = `<div class="marquee-group">${items.map(t => `<span>${t}</span><span class="accent-star">✦</span>`).join('')}</div>`;
        return group + group;
      };
      return {
        en: build(['ESIC EXCELLENCE AWARD', 'ESIC HONOR ROLL', 'BANCO SANTANDER TOP TALENT 2021', 'NOCODE4CULTURE HACKATHON WINNER 2025', '2ND PLACE · BYG SOCIAL CHALLENGE 2023', '2ND PLACE · HACKATHON CABIFY 2026', 'NOVA TALENT MEMBER']),
        es: build(['PREMIO A LA EXCELENCIA ESIC', 'CUADRO DE HONOR ESIC', 'TOP TALENT BANCO SANTANDER 2021', 'GANADORA HACKATHON NOCODE4CULTURE 2025', '2º PUESTO · BYG SOCIAL CHALLENGE 2023', '2º PUESTO · HACKATHON CABIFY 2026', 'MIEMBRO NOVA TALENT'])
      };
    })(),

    'about.experience': { en: 'EXPERIENCE', es: 'EXPERIENCIA' },

    'about.email.draftLabel': { en: 'New message', es: 'Mensaje nuevo' },
    'about.email.toLabel': { en: 'To', es: 'Para' },
    'about.email.subjectLabel': { en: 'Subject', es: 'Asunto' },
    'about.email.to': { en: 'hiring@yourteam.com', es: 'rrhh@tuequipo.com' },
    'about.email.subject': { en: "Hi, I'm Alicia Menor", es: 'Hola, soy Alicia Menor' },

    'exp.generation': { en: 'Product Manager, Operations &amp; Marketing Specialist <span class="dim2">· Education &amp; employment</span>', es: 'Product Manager, especialista en Operaciones y Marketing <span class="dim2">· Educación y empleo</span>' },
    'exp.mahou': { en: 'Innovation Product Manager <span class="dim2">· FMCG · beverages</span>', es: 'Innovation Product Manager <span class="dim2">· Gran consumo · bebidas</span>' },
    'exp.omnicom': { en: 'Digital Marketing &amp; Comms Junior <span class="dim2">· Communications · PR</span>', es: 'Digital Marketing y Comunicación Junior <span class="dim2">· Comunicación · RRPP</span>' },
    'exp.ipmark': { en: 'Marketing Junior <span class="dim2">· Media · B2B events</span>', es: 'Marketing Junior <span class="dim2">· Medios · eventos B2B</span>' },

    'edu.label': { en: 'EDUCATION', es: 'EDUCACIÓN' },
    'edu.title1': { en: 'Double Degree in Advertising, PR & Marketing (bilingual)', es: 'Doble Grado en Publicidad, RRPP y Marketing (bilingüe)' },
    'edu.sub1': { en: 'ESIC University · 2018–2023 · GPA 9/10, Excellence Award + Honor Roll', es: 'Universidad ESIC · 2018–2023 · Nota media 9/10, Premio a la Excelencia + Cuadro de Honor' },
    'edu.sub2': { en: 'Vern University, Zagreb · 2021–2022', es: 'Universidad Vern, Zagreb · 2021–2022' },
    'edu.also': { en: 'ALSO', es: 'TAMBIÉN' },
    'edu.also1': { en: 'Product Management Mentorship (80h) <span class="dim2">· Paco Crespo, Head of Product at Exalt · 2025–2026</span>', es: 'Mentoría de Product Management (80h) <span class="dim2">· Paco Crespo, Head of Product en Exalt · 2025–2026</span>' },
    'edu.also2': { en: 'Growth Marketing Specialization <span class="dim2">· ESIC Business School · 2026</span>', es: 'Especialización en Growth Marketing <span class="dim2">· ESIC Business School · 2026</span>' },
    'edu.also3': { en: 'NoCode4CULTURE Incubation, MVP Development <span class="dim2">· Cink Venturing · 2025</span>', es: 'Incubadora NoCode4CULTURE, desarrollo de MVP <span class="dim2">· Cink Venturing · 2025</span>' },
    'edu.also4': { en: 'Advanced Agile Project Management (90h) <span class="dim2">· Infoser Technological Solutions · 2025</span>', es: 'Gestión Ágil de Proyectos Avanzada (90h) <span class="dim2">· Infoser Technological Solutions · 2025</span>' },

    'refs.eyebrow': { en: 'A< REFERENCES', es: 'A< REFERENCIAS' },
    'refs.h2': { en: 'What people say about working with me', es: 'Lo que dicen de trabajar conmigo' },
    'refs.miguel': { en: "Alicia stands out for her proactivity, positive attitude and eagerness to learn. Her creativity and strategic vision let her tackle challenges effectively and deliver innovative solutions. During her time on the Innovation team at Mahou San Miguel, she showed a strong ability to adapt to new challenges, collaborate effectively with teams, and add value to projects.", es: 'Alicia es una profesional que destaca por su proactividad, actitud positiva y ganas de aprender. Su creatividad y visión estratégica le permiten abordar retos de manera eficaz y ofrecer soluciones innovadoras. En su paso por el equipo de Innovación de Mahou San Miguel, ha demostrado una notable capacidad para adaptarse a nuevos desafíos, colaborar de forma efectiva con los equipos y aportar valor a los proyectos.' },
    'refs.lourdes': { en: "Alicia combines the best a young professional can offer with what you'd expect from someone with many years of experience. She's enthusiastic, curious and always eager to learn. At the same time, she adapts to her environment with maturity and responsibility. She's proactive, enjoys working with others, and doesn't shy away from complex challenges. I'd love to work with her again.", es: 'Alicia combina en su perfil lo mejor que una joven profesional puede ofrecer, con aquello que se espera de alguien con muchos años de experiencia. Es entusiasta, curiosa y tiene muchas ganas de aprender. Al mismo tiempo sabe adaptarse al entorno, con madurez y responsabilidad. Es proactiva, disfruta trabajando con otros y no se achanta ante retos complejos. Me encantaría volver a coincidir con ella.' },
    'refs.julio': {
      en: `<p>Alicia has been an essential member of the team on the projects she's taken part in over the past year. Despite her youth, she has shown exceptional responsibility, adaptability, initiative, proactivity and creativity.</p><p>She has always delivered her work on time and to an impeccable standard. Her commitment to excellence shows in every project she leads (product design, communication campaigns) or takes part in (e.g. stock management, procurement), always adapting to the needs of the Grifo Mahou en Casa project and to internal challenges.</p><p>She doesn't just anticipate needs — she proposes and executes innovative strategies that led to significant improvements in our processes and results. I'm convinced she'll be an outstanding asset to any team, and I recommend her without reservation.</p>`,
      es: `<p>Alicia ha sido un miembro imprescindible del equipo en los proyectos en los que ha participado durante el último año. Durante este tiempo, pese a su juventud, ha demostrado una excepcional responsabilidad, adaptabilidad, iniciativa, proactividad y creatividad.</p><p>Siempre ha cumplido con sus tareas a tiempo y con una calidad impecable. Su compromiso con la excelencia es evidente en cada proyecto que lidera (diseño de producto, campañas de comunicación) o en el que participa (p. ej. gestión de stocks, aprovisionamientos) y siempre con capacidad para adaptarse a las circunstancias del proyecto Grifo Mahou en Casa y a los desafíos internos.</p><p>No solo anticipa las necesidades, sino que también propone y ejecuta estrategias innovadoras que han resultado en mejoras significativas en nuestros procesos y resultados. Estoy convencido de que será un activo extraordinario para cualquier equipo y recomiendo a Alicia sin reservas.</p>`
    },
    'refs.more': { en: 'Read full recommendation +', es: 'Leer recomendación completa +' },
    'refs.less': { en: 'Show less −', es: 'Mostrar menos −' },
    'refs.linkedin': { en: 'See all recommendations on LinkedIn', es: 'Ver todas las recomendaciones en LinkedIn' },

    'projects.eyebrow': { en: 'A< PROJECTS', es: 'A< PROYECTOS' },
    'projects.h2': { en: "Where I've built product: inside a company, and on my own", es: 'Dónde he construido producto: dentro de una empresa, y por mi cuenta' },

    'case.challenge': { en: 'Challenge', es: 'Reto' },
    'case.role': { en: 'My role', es: 'Mi rol' },
    'case.whatIDid': { en: 'What I did', es: 'Qué hice' },
    'case.whatWeDid': { en: 'What we did', es: 'Qué hicimos' },
    'case.results': { en: 'Results', es: 'Resultados' },

    'case.mahou.category': { en: 'Intrapreneurship · Growth & go-to-market · B2C ecommerce', es: 'Intraemprendimiento · Growth y go-to-market · Ecommerce B2C' },
    'case.mahou.challenge': { en: 'Mahou San Miguel had launched a new home service to test a new business model. The goal was to grow it without breaking the experience, and to find out if adoption went beyond early users and if the operation could handle expansion.', es: 'Mahou San Miguel había lanzado un nuevo servicio a domicilio para testear un nuevo modelo de negocio. El objetivo era crecerlo sin romper la experiencia, y averiguar si la adopción iba más allá de los primeros usuarios y si la operativa podía soportar la expansión.' },
    'case.mahou.role': { en: 'I joined after launch and owned its growth: go-to-market, ecommerce, product backlog, and the partner network that made expansion possible.', es: 'Me incorporé después del lanzamiento y lideré su crecimiento: go-to-market, ecommerce, backlog de producto, y la red de partners que hizo posible la expansión.' },
    'case.mahou.whatIDid': {
      en: '<li>Defined user stories and prioritized the product backlog with the dev team, based on data and user research.</li><li>Iterated the value proposition, the service and the ICP from user feedback and market response, testing offers and messages to improve conversion.</li><li>Moved the media plan from awareness to performance: digital, influencers, email, OOH and in-store.</li><li>Standardized the service with 25 technical partners before opening new provinces, so the model was replicable.</li>',
      es: '<li>Definí historias de usuario y prioricé el backlog de producto con el equipo de desarrollo, basándome en datos e investigación de usuarios.</li><li>Iteré la propuesta de valor, el servicio y el ICP a partir del feedback de usuarios y la respuesta del mercado, testeando ofertas y mensajes para mejorar la conversión.</li><li>Llevé el plan de medios de awareness a performance: digital, influencers, email, OOH y punto de venta.</li><li>Estandaricé el servicio con 25 partners técnicos antes de abrir nuevas provincias, para que el modelo fuera replicable.</li>'
    },
    'case.mahou.stat1': { en: '8 to 20 provinces', es: 'De 8 a 20 provincias' },
    'case.mahou.stat2': { en: 'Digital sales x2 in six months', es: 'Ventas digitales x2 en seis meses' },
    'case.mahou.stat3': { en: '20% recurrence among existing customers', es: '20% de recurrencia entre clientes existentes' },
    'case.mahou.stat4': { en: '25 partners under one service standard', es: '25 partners bajo un mismo estándar de servicio' },

    'case.circulo.category': { en: '0-to-1 product · Discovery & validation · Go-to-market', es: 'Producto 0 a 1 · Discovery y validación · Go-to-market' },
    'case.circulo.challenge': { en: "NGOs don't lose grants for lack of calls, but for lack of a system to manage them: scattered calls, no central documents, missed deadlines. In 2024, Spain distributed over €41bn across 71,000+ calls. We identified this at CINK Venturing's hackathon (September 2025), won first prize, and got direct access to the NoCode4Culture incubation.", es: 'Las ONGs no pierden subvenciones por falta de convocatorias, sino por falta de un sistema para gestionarlas: convocatorias dispersas, sin documentación centralizada, plazos que se pasan. En 2024, España repartió más de 41.000M€ en más de 71.000 convocatorias. Identificamos esto en el hackathon de CINK Venturing (septiembre 2025), ganamos el primer premio, y conseguimos acceso directo a la incubadora NoCode4Culture.' },
    'case.circulo.role': { en: 'Co-founder (marketing, strategy, sales): problem research, NGO interviews, product definition, pitch and user validation.', es: 'Co-fundadora (marketing, estrategia, ventas): investigación del problema, entrevistas con ONGs, definición de producto, pitch y validación con usuarios.' },
    'case.circulo.whatWeDid': {
      en: '<li>Defined the value proposition from benchmark and interviews: grant search on autopilot.</li><li>Researched pricing and willingness to pay.</li><li>Built a functional prototype with three core features: grant explorer, status tracker, document manager.</li><li>Pitched at demo day and captured leads through Typeform.</li>',
      es: '<li>Definimos la propuesta de valor a partir de benchmark y entrevistas: búsqueda de subvenciones en piloto automático.</li><li>Investigamos pricing y disposición a pagar.</li><li>Construimos un prototipo funcional con tres funcionalidades clave: explorador de subvenciones, seguimiento de estado, gestor de documentos.</li><li>Hicimos pitch en el demo day y captamos leads a través de Typeform.</li>'
    },
    'case.circulo.results': { en: 'A functional prototype in three months, and NGOs interested in testing it.', es: 'Un prototipo funcional en tres meses, y ONGs interesadas en probarlo.' },
    'case.circulo.stageLabel': { en: 'Stage reached', es: 'Fase alcanzada' },
    'case.circulo.stage': { en: 'Discovery, value proposition and functional prototype, ready for beta. What was left to test with real users: whether NGOs understood the value proposition, were willing to use it, and whether it met their expectations of solving the problem.', es: 'Discovery, propuesta de valor y prototipo funcional, listo para beta. Lo que quedaba por testear con usuarios reales: si las ONGs entendían la propuesta de valor, si estaban dispuestas a usarla, y si cumplía sus expectativas de resolver el problema.' },

    'case.gaping.category': { en: 'Product thinking · Discovery · Self-directed go-to-market', es: 'Product thinking · Discovery · Go-to-market autodirigido' },
    'case.gaping.challenge': { en: 'From leading the growth of an ecommerce and developing new beverages at Mahou San Miguel, to creating my own professional development hypothesis. A year outside the office to explore, contribute and learn by experimenting in different contexts, turning experiences into new skills. With finite time and money I couldn’t do everything, so every choice meant discarding something.', es: 'De liderar el crecimiento de un ecommerce y desarrollar nuevas bebidas en Mahou San Miguel, a crear mi propia hipótesis de desarrollo profesional. Un año fuera de la oficina para explorar, aportar y aprender experimentando en distintos contextos, convirtiendo experiencias en nuevas skills. Con tiempo y dinero finitos no podía hacerlo todo, así que cada elección implicaba descartar algo.' },
    'case.gaping.whatIDid': {
      en: '<li>Validated the hypothesis before committing: does it solve something real, is it viable, is there demand for the profile.</li><li>Benchmarked over a dozen alternatives (volunteering, languages, travel and work, training, entrepreneurship) with online research and informal interviews.</li><li>Set one decision criterion: each experience had to create impact for others, take me out of my comfort zone, and teach me something new. Otherwise it stayed out of the roadmap.</li><li>Ran the experiences, each tied to a skill: Ruta Inti (adaptability), Camino de Santiago with two NGOs (user research), volunteering in Lithuania (project management), Cink Venturing incubator (MVP and validation).</li><li>Launched it as a product: defined the channels and the narrative, and built the site myself with Claude Code.</li>',
      es: '<li>Validé la hipótesis antes de comprometerme: si resolvía algo real, si era viable, si había demanda para el perfil.</li><li>Hice benchmark de más de una docena de alternativas (voluntariado, idiomas, viajar y trabajar, formación, emprendimiento) con investigación online y entrevistas informales.</li><li>Fijé un único criterio de decisión: cada experiencia tenía que generar impacto para otros, sacarme de mi zona de confort y enseñarme algo nuevo. Si no, se quedaba fuera del roadmap.</li><li>Ejecuté las experiencias, cada una ligada a una skill: Ruta Inti (adaptabilidad), Camino de Santiago con dos ONGs (investigación de usuarios), voluntariado en Lituania (gestión de proyectos), incubadora de Cink Venturing (MVP y validación).</li><li>Lo lancé como un producto: definí los canales y el relato, y construí la web yo misma con Claude Code.</li>'
    },
    'case.gaping.results': { en: 'I strengthened my skills and self-knowledge, contributed to others along the way, and prepared myself for the product manager role by combining soft skills with technical product skills and AI.', es: 'Reforcé mis skills y mi autoconocimiento, aporté valor a otros por el camino, y me preparé para el rol de product manager combinando soft skills con skills técnicas de producto e IA.' },
    'case.gaping.link': { en: 'See the full story and how I built it', es: 'Ver la historia completa y cómo la construí' },

    'contact.eyebrow': { en: 'A< CONTACT', es: 'A< CONTACTO' },
    'contact.h2': { en: 'Looking for a Product Manager for your team?', es: '¿Buscas una Product Manager para tu equipo?' },
    'contact.availability': { en: 'available immediately · madrid hybrid or remote', es: 'disponible de inmediato · madrid híbrido o remoto' },
    'contact.sendEmail': { en: 'send email', es: 'enviar email' },
    'contact.downloadCv': { en: 'download cv ↓', es: 'descargar cv ↓' },

    'terminal.termHtml': {
      en: [
        '<p><span class="email-lede email-emphasis">I’m a Product Manager</span> with three years of experience in digital environments, with a background in innovation and marketing.</p>',
        '<p>I started in marketing wondering why people get obsessed with certain products and not others, and I stayed in product for the real problems: <span class="email-emph-strong email-emphasis">talking to users and building solutions that actually work for them.</span></p>',
        '<p class="email-subhead email-emphasis">How do I work?</p>',
        '<ul class="email-list-dot">',
        '<li>I focus on driving business objectives through user-centered products.</li>',
        '<li>I start small: I turn ideas into MVPs, validate them with real users and iterate to deliver value incrementally and work in a more agile way.</li>',
        '<li>I work closely with stakeholders from requirements gathering onwards, so business needs, user needs and execution stay aligned.</li>',
        '<li>I bring an empathetic and assertive way of working, combining creativity, data analysis and prioritization with a strong focus on delivery.</li>',
        '<li><span class="email-emph-underline email-emphasis">I integrate AI tools to streamline processes, improve decision-making and build prototypes.</span></li>',
        '</ul>',
        '<p class="email-subhead email-emphasis">Achievements?</p>',
        '<ul class="email-list-arrow">',
        '<li>2× digital sales in 6 months, at Mahou San Miguel</li>',
        '<li>1st place, no-code + AI hackathon (Cink Venturing)</li>',
        '<li>2nd place, product + AI hackathon (Cabify)</li>',
        '<li>1 of 60 selected from 1,100+ applicants, at BYG</li>',
        '<li>Nova Member and Academic Excellence Award at ESIC University</li>',
        '</ul>',
        '<p class="email-sign">Best,<br>A<span class="accent">&lt;</span></p>'
      ].join(''),
      es: [
        '<p><span class="email-lede email-emphasis">Soy Product Manager</span> con tres años de experiencia en entornos digitales, con un perfil de innovación y marketing.</p>',
        '<p>Empecé en marketing preguntándome por qué la gente se obsesiona con ciertos productos y con otros no, y me quedé en producto por los problemas reales: <span class="email-emph-strong email-emphasis">hablar con los usuarios y construir soluciones que de verdad les funcionen.</span></p>',
        '<p class="email-subhead email-emphasis">¿Cómo trabajo?</p>',
        '<ul class="email-list-dot">',
        '<li>Impulso objetivos de negocio a través de productos centrados en el usuario.</li>',
        '<li>Empiezo en pequeño: convierto ideas en MVPs, las valido con usuarios reales e itero para entregar valor de forma incremental y más ágil.</li>',
        '<li>Trabajo de cerca con los stakeholders desde la toma de requisitos, para que negocio, usuario y ejecución vayan alineados.</li>',
        '<li>Aporto una forma de trabajar empática y asertiva, combinando creatividad, análisis de datos y priorización con foco en el delivery.</li>',
        '<li><span class="email-emph-underline email-emphasis">Integro herramientas de IA para agilizar procesos, mejorar la toma de decisiones y construir prototipos.</span></li>',
        '</ul>',
        '<p class="email-subhead email-emphasis">¿Logros?</p>',
        '<ul class="email-list-arrow">',
        '<li>2× las ventas digitales en 6 meses, en Mahou San Miguel</li>',
        '<li>1º en hackathon de no-code + IA (Cink Venturing)</li>',
        '<li>2ª en hackathon de producto + IA (Cabify)</li>',
        '<li>1 de 60 elegidas entre más de 1.100 candidaturas, en BYG</li>',
        '<li>Miembro Nova Talent y Premio a la Excelencia Académica en ESIC University</li>',
        '</ul>',
        '<p class="email-sign">Un saludo,<br>A<span class="accent">&lt;</span></p>'
      ].join('')
    }
  };

  let lang = 'en';

  function t(key) {
    const entry = DICT[key];
    if (!entry) return null;
    return entry[lang] != null ? entry[lang] : entry.en;
  }

  function applyLanguage(next) {
    lang = next === 'es' ? 'es' : 'en';
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const val = t(key);
      if (val != null) el.textContent = val;
    });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      const val = t(key);
      if (val != null) el.innerHTML = val;
    });
    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      const val = t(key);
      if (val != null) el.setAttribute('aria-label', val);
    });
    localStorage.setItem('lang', lang);
    document.dispatchEvent(new CustomEvent('langchange', { detail: { lang } }));
  }

  window.i18n = {
    t,
    applyLanguage,
    get lang() { return lang; }
  };

  const stored = localStorage.getItem('lang');
  const initial = stored === 'es' ? 'es' : (stored === 'en' ? 'en' : 'en');
  applyLanguage(initial);
})();
