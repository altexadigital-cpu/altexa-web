import { createContext, Fragment, useContext, useEffect, useId, useRef, useState } from 'react'
import './App.css'

const IG_URL = 'https://www.instagram.com/altexa.digital2026/'
const TT_URL = 'https://www.tiktok.com/@ALTEXA.DIGITAL'
const PROJECT_URL = 'https://mar-azul-pagina-de-demostracion.vercel.app/'

/* ------------------------------------------------------------------
   Tipo de cambio de referencia para los precios en dólares (inglés).
   Cámbialo aquí cuando quieras actualizar los precios en USD.
------------------------------------------------------------------- */
const MXN_PER_USD = 17.5
const usd = (mxn) => Math.round(mxn / MXN_PER_USD / 5) * 5
const pEs = (n) => `$${n.toLocaleString('en-US')}`
const pEn = (n) => `$${usd(n).toLocaleString('en-US')}`

const T = {
  es: {
    title: 'ALTEXA — Agencia digital',
    desc: 'ALTEXA es una agencia digital de México: desarrollo web, identidad visual, redes sociales y diseño publicitario para pequeñas y medianas empresas.',
    nav: [['servicios', 'Servicios'], ['archivos', 'Entregables'], ['proyectos', 'Proyectos'], ['proceso', 'Proceso'], ['paquetes', 'Paquetes'], ['contacto', 'Contacto']],
    skip: 'Saltar al contenido', top: 'Volver arriba', navCta: 'Solicitar propuesta', menuOpen: 'Abrir menú', menuClose: 'Cerrar menú', mainNav: 'Principal', langLabel: 'Idioma',
    intro: { aria: 'Bienvenida a ALTEXA', top: 'ALTEXA / Agencia digital', sub: ['Diseño', 'Desarrollo', 'Identidad'], boot: [[6, 'Preparando identidad visual'], [38, 'Cargando interfaz'], [70, 'Optimizando experiencia'], [100, 'Sistema listo']], btn: 'Entrar al sitio', skip: 'Saltar' },
    hero: { tag: 'Agencia digital · México', l1: 'Diseñamos lo digital.', l2: 'Construimos lo que sigue', p: 'Desarrollo web, identidad visual y soluciones digitales para negocios que quieren avanzar.', c1: 'Explorar servicios', c2: 'Ver proyectos', stats: ['Áreas digitales', 'Etapas de trabajo', 'Para pymes de México'], chips: ['Web', 'Branding', 'Redes'] },
    about: { tag: 'Somos ALTEXA', big: 'Diseño con intención y comunicación clara. Ayudamos a pequeñas y medianas empresas de México a construir una presencia digital profesional.', mono: '01 / Nuestro enfoque', card: 'Escuchar primero, definir un alcance claro y crear herramientas digitales alineadas con lo que tu negocio necesita comunicar.' },
    svc: { tag: 'Servicios', title: 'Todo lo que tu negocio necesita para avanzar.', sub: 'Elige un servicio o combínalos según lo que tu proyecto requiere.' },
    services: [
      { icon: 'code', name: 'Desarrollo web', text: 'Presenta tus servicios con claridad en un sitio fácil de recorrer desde computadora, tablet o celular.', tags: ['Diseño adaptable', 'Contenido organizado'], wide: true },
      { icon: 'social', name: 'Gestión de redes sociales', text: 'Comunica qué ofrece tu negocio con una línea visual coherente y contenido planeado para tus redes.', tags: ['Planeación de contenido', 'Gestión de redes'] },
      { icon: 'ad', name: 'Publicidad y diseño', text: 'Explica una oferta o presenta un producto con piezas gráficas claras, cuidadas y listas para compartir.', tags: ['Diseño para plataformas', 'Comunicación visual'] },
      { icon: 'brand', name: 'Branding e identidad', text: 'Define una identidad reconocible para que tu negocio comunique con una voz visual consistente.', tags: ['Sistema visual', 'Identidad corporativa'] },
      { icon: 'catalog', name: 'Catálogos digitales', text: 'Ordena tus productos o servicios en un catálogo digital claro, práctico de consultar y sencillo de compartir.', tags: ['Presentación de productos', 'Formato digital'], wide: true },
    ],
    filesH: { path: '~/altexa/entregables', count: 'archivos', tag: 'Archivos y entregables', title: 'Abre los archivos y mira qué recibes.', sub: 'Haz clic en cada archivo para ver de qué trata. Puedes abrir varios y moverlos.' },
    files: [
      { name: 'servicios', ext: 'pdf', title: 'Servicios', text: 'Todo lo que ALTEXA puede hacer por tu negocio.', items: ['Desarrollo web', 'Gestión de redes sociales', 'Publicidad y diseño', 'Branding e identidad corporativa', 'Catálogos digitales'] },
      { name: 'paginas-web', ext: 'html', title: 'Páginas web', text: 'Un sitio claro y profesional para presentar tu negocio.', items: ['Diseño adaptable a celular, tablet y computadora', 'Contenido organizado'] },
      { name: 'branding', ext: 'fig', title: 'Branding', text: 'Una identidad visual que hace que tu negocio se recuerde.', items: ['Logotipo e identidad visual', 'Paleta de colores y tipografías', 'Piezas coherentes para tus redes'] },
      { name: 'redes', ext: 'psd', title: 'Redes sociales', text: 'Contenido para que tu perfil se vea profesional y constante.', items: ['Planeación de contenido', 'Diseño de publicaciones', 'Estilo visual consistente'] },
      { name: 'publicidad', ext: 'ai', title: 'Publicidad', text: 'Piezas gráficas claras, cuidadas y listas para compartir.', items: ['Diseño para plataformas', 'Piezas para campañas', 'Comunicación visual'] },
      { name: 'contacto', ext: 'txt', title: 'Contacto', text: 'Cuéntanos de tu negocio por mensaje y te decimos cómo ayudarte.', items: ['Instagram: @altexa.digital2026', 'TikTok: @ALTEXA.DIGITAL'] },
    ],
    winIg: 'Cotizar por Instagram', winTt: 'Cotizar por TikTok', closeFile: 'Cerrar archivo',
    project: { tag: 'Proyectos', title: 'Así se ve un proyecto ALTEXA.', sub: 'MAR AZUL es una demostración conceptual de un restaurante ficticio. No es un cliente real ni representa resultados.', aria: 'Abrir la demostración de MAR AZUL', alt: 'Portada de MAR AZUL con langostas frescas y el título El sabor del océano', copy: ['El sabor', 'del océano'], foot: 'Demostración conceptual · Sitio web de restaurante', btn: 'Visitar proyecto' },
    proc: { tag: 'Proceso', title: 'Un proceso claro, de principio a fin.' },
    steps: [
      { t: 'Análisis de necesidades', d: 'Conocemos tu negocio, tus objetivos y las necesidades de tu audiencia.' },
      { t: 'Planeación estratégica', d: 'Acordamos alcance, prioridades y propuesta antes de comenzar.' },
      { t: 'Desarrollo y diseño', d: 'Construimos la solución acordada y revisamos cada detalle contigo.' },
      { t: 'Entrega del proyecto', d: 'Te entregamos el proyecto listo para usar y los recursos definidos.' },
    ],
    pk: { tag: 'Paquetes y precios', title: 'Elige el servicio que tu negocio necesita.', sub: 'Todos los precios están en pesos mexicanos (MXN). Los servicios se limitan a los entregables descritos en cada paquete.', tablist: 'Categorías de servicios', featured: 'Destacado', quote: 'Cotizar', tabs: ['Desarrollo web', 'Redes sociales', 'Diseño publicitario'], u: { once: 'MXN · Pago único', month: 'MXN / mes', project: 'MXN · Por proyecto' }, price: pEs, val: (n) => n,
      bundle: { mono: 'Paquete integral', desc: 'Una solución integral para negocios que buscan reunir diferentes servicios digitales de ALTEXA en una sola propuesta.', cur: 'MXN', item: 'Sitio web empresarial de hasta 5 páginas', note: 'Los demás componentes, cantidades y duración del servicio se definen en tu propuesta.', btn: 'Cotizar paquete' },
      extrasT: 'Servicios adicionales', condT: 'Condiciones' },
    catalog: [
      { id: 'web', items: [
        { name: 'WEB STARTER', mxn: 3500, unit: 'once', desc: 'Ideal para pequeños negocios que desean comenzar a tener presencia profesional en internet con una página moderna, clara y adaptable a dispositivos móviles.', features: ['Landing page de hasta 5 secciones', 'Diseño adaptable a celulares, tablets y computadoras', 'Botón de contacto directo por WhatsApp', 'Formulario de contacto', 'Integración de redes sociales', 'Diseño personalizado de acuerdo con la identidad del negocio'] },
        { name: 'WEB BUSINESS', mxn: 7000, unit: 'once', featured: true, desc: 'Diseñado para negocios que necesitan una presencia digital más completa, con espacios para presentar sus servicios, mostrar sus proyectos y transmitir mayor confianza a sus clientes.', features: ['Sitio web de hasta 5 páginas', 'Diseño personalizado', 'Sección de servicios', 'Galería o portafolio', 'Integración de WhatsApp', 'Formulario de contacto', 'Integración de redes sociales', 'SEO básico'] },
        { name: 'WEB PREMIUM', mxn: 11000, unit: 'once', desc: 'Una solución web avanzada para empresas que buscan destacar mediante una experiencia digital más completa, una presentación visual de alto nivel y herramientas para mostrar sus productos o servicios.', features: ['Sitio web de hasta 8 páginas', 'Diseño visual avanzado y personalizado', 'Catálogo digital', 'Integración de WhatsApp', 'Formulario de contacto', 'Integración de redes sociales', 'SEO básico', 'Analítica básica'] },
      ] },
      { id: 'social', items: [
        { name: 'SOCIAL STARTER', mxn: 1500, unit: 'month', desc: 'Para negocios que desean mantener activas sus redes sociales y comenzar a construir una imagen digital profesional.', features: ['8 publicaciones mensuales', '4 historias mensuales', 'Calendario de contenido', 'Diseño gráfico de publicaciones', 'Adaptación visual a la identidad de marca'] },
        { name: 'SOCIAL GROWTH', mxn: 2500, unit: 'month', featured: true, desc: 'Pensado para negocios que buscan fortalecer su presencia digital mediante contenido constante, organizado y enfocado en comunicar mejor su propuesta de valor.', features: ['12 publicaciones mensuales', '8 historias mensuales', 'Calendario estratégico de contenido', 'Diseño gráfico personalizado', 'Redacción de textos para publicaciones', 'Programación de contenido'] },
        { name: 'SOCIAL PREMIUM', mxn: 3500, unit: 'month', desc: 'Una gestión más completa para marcas que buscan mantener una comunicación digital consistente y una identidad visual sólida en sus redes sociales.', features: ['16 publicaciones mensuales', '12 historias mensuales', 'Estrategia de contenido', 'Diseño gráfico personalizado', 'Redacción de textos', 'Programación de contenido', 'Informe de resultados'] },
      ] },
      { id: 'ads', items: [
        { name: 'AD STARTER', mxn: 1000, unit: 'project', desc: 'Una solución de diseño publicitario para negocios que necesitan comunicar promociones, productos o servicios mediante contenido visual atractivo para redes sociales.', features: ['8 diseños publicitarios', 'Diseños personalizados', 'Textos promocionales', 'Formatos para Instagram y Facebook'] },
      ] },
    ],
    extras: ['Branding e identidad corporativa', 'Catálogos digitales', 'Diseños gráficos adicionales', 'SEO básico (sin garantías de posicionamiento)'],
    conditions: ['Los proyectos web se entregan como archivos del proyecto.', 'No incluyen dominio, hosting ni publicación en internet.', 'El SEO es básico y no garantiza posiciones específicas en buscadores.', 'Los servicios se limitan a los entregables descritos en cada paquete.', 'Los servicios adicionales se cotizan por separado.'],
    faqH: { tag: 'Preguntas frecuentes', title: 'Lo que más nos preguntan.' },
    faqs: (p) => [
      { q: '¿Qué servicios ofrece ALTEXA?', a: 'Desarrollo web, gestión de redes sociales, diseño publicitario, branding e identidad corporativa, catálogos digitales, diseños gráficos adicionales y SEO básico (sin garantías de posicionamiento). Puedes elegir uno o combinar varios.' },
      { q: '¿Cuánto cuesta?', a: `Los precios están en pesos mexicanos: desarrollo web desde ${p(3500)} (pago único), gestión de redes sociales desde ${p(1500)} al mes, AD STARTER ${p(1000)} por proyecto y el paquete ALL IN ONE ${p(14500)}. Los proyectos web se entregan como archivos del proyecto y no incluyen dominio, hosting ni publicación en internet.` },
      { q: '¿Ofrecen automatización de mensajes o edición de video?', a: 'Por ahora no ofrecemos automatización de mensajes ni producción o edición de video.' },
      { q: '¿Cómo empezamos?', a: 'Escríbenos por mensaje en Instagram o TikTok. Primero conocemos tu negocio, después acordamos alcance y propuesta, y solo entonces comenzamos.' },
      { q: '¿Trabajan con negocios que aún no tienen página web?', a: 'Sí. ALTEXA está pensada para pequeñas y medianas empresas de México que quieren construir su presencia digital, incluso desde cero.' },
      { q: '¿Puedo ver un ejemplo de su trabajo?', a: 'En la sección de proyectos puedes visitar MAR AZUL, una demostración conceptual de un restaurante ficticio. No es un cliente real ni representa resultados.' },
    ],
    contact: { tag: 'Contacto', title: 'Cotiza tu proyecto por Instagram o TikTok.', p: 'Envíanos un mensaje directo con tu nombre, el servicio que te interesa y una breve descripción de tu proyecto. Con esa información podremos conversar sobre un alcance adecuado.', quote: 'Cotiza por' },
    footer: { tagline: 'Construimos tu presencia. Impulsamos tu crecimiento.', nav: 'Navegación', contact: 'Contacto', country: 'México' },
  },

  en: {
    title: 'ALTEXA — Digital agency',
    desc: 'ALTEXA is a digital agency in Mexico: web development, visual identity, social media and advertising design for small and medium-sized businesses.',
    nav: [['servicios', 'Services'], ['archivos', 'Deliverables'], ['proyectos', 'Projects'], ['proceso', 'Process'], ['paquetes', 'Packages'], ['contacto', 'Contact']],
    skip: 'Skip to content', top: 'Back to top', navCta: 'Request a proposal', menuOpen: 'Open menu', menuClose: 'Close menu', mainNav: 'Main', langLabel: 'Language',
    intro: { aria: 'Welcome to ALTEXA', top: 'ALTEXA / Digital agency', sub: ['Design', 'Development', 'Identity'], boot: [[6, 'Preparing visual identity'], [38, 'Loading interface'], [70, 'Optimizing experience'], [100, 'System ready']], btn: 'Enter site', skip: 'Skip' },
    hero: { tag: 'Digital agency · Mexico', l1: 'We design the digital.', l2: 'We build what’s next', p: 'Web development, visual identity and digital solutions for businesses that want to move forward.', c1: 'Explore services', c2: 'View projects', stats: ['Digital areas', 'Work stages', 'For Mexican SMBs'], chips: ['Web', 'Branding', 'Social'] },
    about: { tag: 'We are ALTEXA', big: 'Design with intent and clear communication. We help small and medium-sized businesses in Mexico build a professional digital presence.', mono: '01 / Our approach', card: 'Listen first, define a clear scope and create digital tools aligned with what your business needs to communicate.' },
    svc: { tag: 'Services', title: 'Everything your business needs to move forward.', sub: 'Choose one service or combine them according to what your project requires.' },
    services: [
      { icon: 'code', name: 'Web development', text: 'Present your services clearly on a site that’s easy to browse from a computer, tablet or phone.', tags: ['Responsive design', 'Organized content'], wide: true },
      { icon: 'social', name: 'Social media management', text: 'Communicate what your business offers with a consistent visual style and content planned for your networks.', tags: ['Content planning', 'Social media management'] },
      { icon: 'ad', name: 'Advertising & design', text: 'Explain an offer or present a product with clear, polished graphic pieces ready to share.', tags: ['Design for platforms', 'Visual communication'] },
      { icon: 'brand', name: 'Branding & identity', text: 'Define a recognizable identity so your business speaks with a consistent visual voice.', tags: ['Visual system', 'Corporate identity'] },
      { icon: 'catalog', name: 'Digital catalogs', text: 'Organize your products or services in a digital catalog that’s clear, practical to browse and easy to share.', tags: ['Product presentation', 'Digital format'], wide: true },
    ],
    filesH: { path: '~/altexa/deliverables', count: 'files', tag: 'Files & deliverables', title: 'Open the files and see what you get.', sub: 'Click each file to see what it covers. You can open several and move them around.' },
    files: [
      { name: 'services', ext: 'pdf', title: 'Services', text: 'Everything ALTEXA can do for your business.', items: ['Web development', 'Social media management', 'Advertising & design', 'Branding & corporate identity', 'Digital catalogs'] },
      { name: 'web-pages', ext: 'html', title: 'Web pages', text: 'A clear, professional site to present your business.', items: ['Design that adapts to phone, tablet and computer', 'Organized content'] },
      { name: 'branding', ext: 'fig', title: 'Branding', text: 'A visual identity that makes your business memorable.', items: ['Logo and visual identity', 'Color palette and typography', 'Consistent pieces for your networks'] },
      { name: 'social', ext: 'psd', title: 'Social media', text: 'Content so your profile looks professional and consistent.', items: ['Content planning', 'Post design', 'Consistent visual style'] },
      { name: 'advertising', ext: 'ai', title: 'Advertising', text: 'Clear, polished graphic pieces ready to share.', items: ['Design for platforms', 'Campaign pieces', 'Visual communication'] },
      { name: 'contact', ext: 'txt', title: 'Contact', text: 'Tell us about your business by message and we’ll tell you how we can help.', items: ['Instagram: @altexa.digital2026', 'TikTok: @ALTEXA.DIGITAL'] },
    ],
    winIg: 'Quote on Instagram', winTt: 'Quote on TikTok', closeFile: 'Close file',
    project: { tag: 'Projects', title: 'This is what an ALTEXA project looks like.', sub: 'MAR AZUL is a conceptual demo of a fictional restaurant. It is not a real client and does not represent results.', aria: 'Open the MAR AZUL demo', alt: 'MAR AZUL cover with fresh lobsters and the title The taste of the ocean', copy: ['The taste', 'of the ocean'], foot: 'Conceptual demo · Restaurant website', btn: 'Visit project' },
    proc: { tag: 'Process', title: 'A clear process, start to finish.' },
    steps: [
      { t: 'Needs analysis', d: 'We get to know your business, your goals and your audience’s needs.' },
      { t: 'Strategic planning', d: 'We agree on scope, priorities and a proposal before we start.' },
      { t: 'Development & design', d: 'We build the agreed solution and review every detail with you.' },
      { t: 'Project delivery', d: 'We deliver the project ready to use, along with the agreed resources.' },
    ],
    pk: { tag: 'Packages & pricing', title: 'Choose the service your business needs.', sub: 'All prices are in US dollars (USD), approximate equivalents of our prices in Mexican pesos. Services are limited to the deliverables described in each package.', tablist: 'Service categories', featured: 'Featured', quote: 'Get a quote', tabs: ['Web development', 'Social media', 'Advertising design'], u: { once: 'USD · One-time payment', month: 'USD / month', project: 'USD · Per project' }, price: pEn, val: usd,
      bundle: { mono: 'All-in-one package', desc: 'A comprehensive solution for businesses that want to bring several ALTEXA digital services together in a single proposal.', cur: 'USD', item: 'Business website of up to 5 pages', note: 'The remaining components, quantities and service duration are defined in your proposal.', btn: 'Quote package' },
      extrasT: 'Additional services', condT: 'Conditions' },
    catalog: [
      { id: 'web', items: [
        { name: 'WEB STARTER', mxn: 3500, unit: 'once', desc: 'Ideal for small businesses that want to start building a professional online presence with a modern, clear page that adapts to mobile devices.', features: ['Landing page of up to 5 sections', 'Design that adapts to phones, tablets and computers', 'Direct WhatsApp contact button', 'Contact form', 'Social media integration', 'Custom design matching the business identity'] },
        { name: 'WEB BUSINESS', mxn: 7000, unit: 'once', featured: true, desc: 'Designed for businesses that need a more complete digital presence, with space to present their services, show their projects and build more trust with their customers.', features: ['Website of up to 5 pages', 'Custom design', 'Services section', 'Gallery or portfolio', 'WhatsApp integration', 'Contact form', 'Social media integration', 'Basic SEO'] },
        { name: 'WEB PREMIUM', mxn: 11000, unit: 'once', desc: 'An advanced web solution for companies that want to stand out through a more complete digital experience, a high-level visual presentation and tools to showcase their products or services.', features: ['Website of up to 8 pages', 'Advanced, custom visual design', 'Digital catalog', 'WhatsApp integration', 'Contact form', 'Social media integration', 'Basic SEO', 'Basic analytics'] },
      ] },
      { id: 'social', items: [
        { name: 'SOCIAL STARTER', mxn: 1500, unit: 'month', desc: 'For businesses that want to keep their social networks active and start building a professional digital image.', features: ['8 posts per month', '4 stories per month', 'Content calendar', 'Graphic design of posts', 'Visual adaptation to the brand identity'] },
        { name: 'SOCIAL GROWTH', mxn: 2500, unit: 'month', featured: true, desc: 'Designed for businesses looking to strengthen their digital presence through consistent, organized content focused on communicating their value proposition better.', features: ['12 posts per month', '8 stories per month', 'Strategic content calendar', 'Custom graphic design', 'Copywriting for posts', 'Content scheduling'] },
        { name: 'SOCIAL PREMIUM', mxn: 3500, unit: 'month', desc: 'More complete management for brands that want consistent digital communication and a solid visual identity on their social networks.', features: ['16 posts per month', '12 stories per month', 'Content strategy', 'Custom graphic design', 'Copywriting', 'Content scheduling', 'Results report'] },
      ] },
      { id: 'ads', items: [
        { name: 'AD STARTER', mxn: 1000, unit: 'project', desc: 'An advertising design solution for businesses that need to communicate promotions, products or services through attractive visual content for social media.', features: ['8 advertising designs', 'Custom designs', 'Promotional copy', 'Formats for Instagram and Facebook'] },
      ] },
    ],
    extras: ['Branding & corporate identity', 'Digital catalogs', 'Additional graphic designs', 'Basic SEO (no ranking guarantees)'],
    conditions: ['Web projects are delivered as project files.', 'They do not include domain, hosting or publication on the internet.', 'SEO is basic and does not guarantee specific search engine positions.', 'Services are limited to the deliverables described in each package.', 'Additional services are quoted separately.'],
    faqH: { tag: 'FAQ', title: 'What people ask us most.' },
    faqs: (p) => [
      { q: 'What services does ALTEXA offer?', a: 'Web development, social media management, advertising design, branding and corporate identity, digital catalogs, additional graphic designs and basic SEO (no ranking guarantees). You can choose one or combine several.' },
      { q: 'How much does it cost?', a: `Prices are shown in US dollars as approximate equivalents: web development from ${p(3500)} (one-time payment), social media management from ${p(1500)} per month, AD STARTER ${p(1000)} per project and the ALL IN ONE package ${p(14500)}. Web projects are delivered as project files and do not include domain, hosting or publication on the internet.` },
      { q: 'Do you offer message automation or video editing?', a: 'For now we do not offer message automation or video production or editing.' },
      { q: 'How do we get started?', a: 'Send us a message on Instagram or TikTok. First we get to know your business, then we agree on scope and proposal, and only then do we start.' },
      { q: 'Do you work with businesses that don’t have a website yet?', a: 'Yes. ALTEXA is designed for small and medium-sized businesses in Mexico that want to build their digital presence, even from scratch.' },
      { q: 'Can I see an example of your work?', a: 'In the projects section you can visit MAR AZUL, a conceptual demo of a fictional restaurant. It is not a real client and does not represent results.' },
    ],
    contact: { tag: 'Contact', title: 'Quote your project on Instagram or TikTok.', p: 'Send us a direct message with your name, the service you’re interested in and a short description of your project. With that information we can discuss an appropriate scope.', quote: 'Quote on' },
    footer: { tagline: 'We build your presence. We drive your growth.', nav: 'Navigation', contact: 'Contact', country: 'Mexico' },
  },
}

const LangCtx = createContext({ lang: 'es', setLang: () => {}, t: T.es })
const useLang = () => useContext(LangCtx)

function Icon({ name, size = 20 }) {
  const p = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }
  const d = {
    arrow: <><path d="M4.75 12h14.5" /><path d="m13 5.75 6.25 6.25L13 18.25" /></>,
    up: <><path d="M7 17 17 7" /><path d="M8 7h9v9" /></>,
    top: <path d="M12 19V5M5 12l7-7 7 7" />,
    plus: <path d="M12 5v14M5 12h14" />,
    check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
    code: <path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14" />,
    social: <><circle cx="6" cy="12" r="2.2" /><circle cx="18" cy="6" r="2.2" /><circle cx="18" cy="18" r="2.2" /><path d="m8 11 8-4M8 13l8 4" /></>,
    ad: <><path d="M4 10v4h3l7 4V6L7 10H4Z" /><path d="M17.5 9.5a4 4 0 0 1 0 5" /></>,
    brand: <><path d="M12 3 4 7.5v9L12 21l8-4.5v-9L12 3Z" /><path d="m12 12 8-4.5M12 12v9M12 12 4 7.5" /></>,
    catalog: <><rect x="4" y="4" width="7" height="7" rx="1" /><rect x="13" y="4" width="7" height="7" rx="1" /><rect x="4" y="13" width="7" height="7" rx="1" /><rect x="13" y="13" width="7" height="7" rx="1" /></>,
    instagram: <><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="3.5" /><path d="M17.5 6.75h.01" /></>,
    tiktok: <path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.5 2.5 2.2 4 5 4.2" />,
  }
  return <svg {...p}>{d[name]}</svg>
}

/* Marca ALTEXA: una "A" sin travesaño con una flecha azul hacia arriba (elevar) */
const MARK_OUT = '4,43 24,4 44,43 36,43 24,19.6 12,43'
const MARK_IN = '15,37 24,24 33,37 28.4,37 24,30.64 19.6,37'

function Logo({ size = 28, className = '' }) {
  const id = useId()
  return (
    <svg className={`logo ${className}`} width={size} height={size} viewBox="2 2 44 44" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7DB2FF" />
          <stop offset="1" stopColor="#247BFF" />
        </linearGradient>
      </defs>
      <polygon className="logo__o" points={MARK_OUT} fill="currentColor" />
      <polygon className="logo__i" points={MARK_IN} fill={`url(#${id})`} />
    </svg>
  )
}

const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7DB2FF"/><stop offset="1" stop-color="#247BFF"/></linearGradient></defs><rect width="48" height="48" rx="11" fill="#0D1119"/><g transform="translate(7.2 7.5) scale(.7)"><polygon points="${MARK_OUT}" fill="#fff"/><polygon points="${MARK_IN}" fill="url(#g)"/></g></svg>`

function LangSwitch() {
  const { lang, setLang, t } = useLang()
  return (
    <div className="lang" role="group" aria-label={t.langLabel}>
      {['es', 'en'].map((l) => (
        <button key={l} type="button" className={lang === l ? 'is-active' : ''} aria-pressed={lang === l} onClick={() => setLang(l)}>{l.toUpperCase()}</button>
      ))}
    </div>
  )
}

function Intro({ onEnter }) {
  const { t } = useLang()
  const [count, setCount] = useState(0)
  const [out, setOut] = useState(false)
  const [gone, setGone] = useState(false)
  const ready = count >= 100

  useEffect(() => {
    document.documentElement.classList.add('is-locked')
    const id = setInterval(() => setCount((c) => Math.min(100, c + 2)), 44)
    return () => clearInterval(id)
  }, [])

  const enter = () => {
    if (!ready || out) return
    setOut(true)
    setTimeout(() => onEnter?.(), 350)
    setTimeout(() => document.documentElement.classList.remove('is-locked'), 300)
    setTimeout(() => setGone(true), 1600)
  }

  useEffect(() => {
    const k = (e) => {
      if (e.key !== 'Enter' && e.key !== 'Escape') return
      if (ready) enter()
      else setCount(100)
    }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  })

  if (gone) return null
  const current = [...t.intro.boot].reverse().find(([at]) => count >= at)
  return (
    <div className={`intro${out ? ' is-out' : ''}`} role="dialog" aria-label={t.intro.aria}>
      <div className="intro__half intro__half--t" />
      <div className="intro__half intro__half--b" />
      <div className="intro__ui">
        <div className="intro__glow" aria-hidden="true" />
        <i className="c c--tl" /><i className="c c--tr" /><i className="c c--bl" /><i className="c c--br" />
        <div className="intro__top"><span>{t.intro.top}</span><div className="intro__tr"><span>MX — {new Date().getFullYear()}</span><LangSwitch /></div></div>

        <div className="intro__center">
          <Logo size={96} className="intro__mark" />
          <h1 aria-label="ALTEXA">{'ALTEXA'.split('').map((c, i) => <span key={i} style={{ '--i': i }}>{c}</span>)}</h1>
          <p className="intro__sub"><span>{t.intro.sub[0]}</span><i /><span>{t.intro.sub[1]}</span><i /><span>{t.intro.sub[2]}</span></p>
        </div>

        <div className="intro__bottom">
          <div className="intro__left"><div className="intro__count"><b>{String(count).padStart(3, '0')}</b><span>%</span></div>{!ready && <button type="button" className="intro__skip" onClick={() => setCount(100)}>{t.intro.skip} ›</button>}</div>
          <div className="intro__log" aria-live="polite"><span key={current?.[1]}>› {current?.[1]}{ready ? ' ✓' : '…'}</span></div>
          <button type="button" className={`btn btn--primary intro__btn${ready ? ' is-ready' : ''}`} onClick={enter} disabled={!ready}>{t.intro.btn} <Icon name="arrow" size={16} /></button>
        </div>
        <div className="intro__line"><i style={{ width: `${count}%` }} /></div>
      </div>
    </div>
  )
}

function Count({ to, ready }) {
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!ready) return
    let raf
    let t0
    const step = (t) => {
      if (t0 === undefined) t0 = t
      const p = Math.min(1, (t - t0) / 1500)
      setV(Math.round((1 - Math.pow(1 - p, 3)) * to))
      if (p < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [ready, to])
  return String(v).padStart(2, '0')
}

function Heading({ n, tag, title, sub }) {
  return (
    <div className="heading" data-reveal>
      <span className="tag"><i />{n && <b>{n}</b>}{tag}</span>
      <h2><Words text={title} /></h2>
      {sub && <p>{sub}</p>}
    </div>
  )
}

function HeroMock() {
  return (
    <div className="mock" aria-hidden="true">
      <div className="mock__bar"><i /><i /><i /><span>tunegocio.mx</span></div>
      <div className="mock__body">
        <div className="mock__nav"><b /><span /><span /><span /></div>
        <div className="mock__hero">
          <div className="ln l1" /><div className="ln l2" /><div className="ln l3" />
          <div className="mock__pill" />
        </div>
        <div className="mock__cards">
          <div className="mc mc--bars"><i /><i /><i /><i /><i /></div>
          <div className="mc mc--ring"><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="13" /><circle className="arc" cx="18" cy="18" r="13" /></svg></div>
          <div className="mc mc--lines"><b /><b /><b /></div>
        </div>
      </div>
      <span className="mock__cursor" />
    </div>
  )
}

function Win({ file, slot, z, onFront, onClose }) {
  const { t } = useLang()
  const mobile = window.innerWidth < 640
  const [pos, setPos] = useState(() => {
    const w = Math.min(440, window.innerWidth - 24)
    return { x: Math.max(12, window.innerWidth / 2 - w / 2 + (slot - 2.5) * 30), y: Math.max(90, window.innerHeight / 2 - 190 + (slot - 2.5) * 28) }
  })
  const drag = (e) => {
    if (mobile || e.target.closest('.win__x')) return
    const bar = e.currentTarget
    const dx = e.clientX - pos.x
    const dy = e.clientY - pos.y
    bar.setPointerCapture(e.pointerId)
    const move = (ev) => setPos({ x: Math.min(window.innerWidth - 60, ev.clientX - dx), y: Math.max(0, ev.clientY - dy) })
    const up = () => { bar.removeEventListener('pointermove', move); bar.removeEventListener('pointerup', up) }
    bar.addEventListener('pointermove', move)
    bar.addEventListener('pointerup', up)
  }
  return (
    <div className={`win${mobile ? ' win--sheet' : ''}`} style={mobile ? { zIndex: z } : { left: pos.x, top: pos.y, zIndex: z }} onPointerDown={onFront} role="dialog" aria-label={`${file.name}.${file.ext}`}>
      <div className="win__bar" onPointerDown={drag}>
        <button type="button" className="win__x" aria-label={t.closeFile} onClick={onClose}><Icon name="plus" size={14} /></button>
        <span>{file.name}.{file.ext}</span>
        <em>{file.ext}</em>
      </div>
      <div className="win__body">
        <h3>{file.title}</h3>
        <p>{file.text}</p>
        <ul>{file.items.map((i) => <li key={i}><Icon name="check" size={15} />{i}</li>)}</ul>
        <div className="win__cta">
          <a className="btn btn--primary" href={IG_URL} target="_blank" rel="noopener noreferrer">{t.winIg} <Icon name="arrow" size={15} /></a>
          <a className="btn btn--ghost" href={TT_URL} target="_blank" rel="noopener noreferrer">{t.winTt}</a>
        </div>
      </div>
    </div>
  )
}

function Files() {
  const { t } = useLang()
  const [wins, setWins] = useState([])
  const z = useRef(500)
  const id = useRef(0)
  const open = (i) => setWins((w) => {
    const ex = w.find((x) => x.i === i)
    if (ex) return w.map((x) => (x.i === i ? { ...x, z: ++z.current } : x))
    return [...w.filter(() => window.innerWidth >= 640), { i, id: id.current++, z: ++z.current, slot: w.length % 6 }]
  })
  useEffect(() => {
    const k = (e) => {
      if (e.key !== 'Escape') return
      setWins((w) => (w.length ? w.filter((x) => x.i !== w.reduce((a, b) => (a.z > b.z ? a : b)).i) : w))
    }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [])
  return (
    <>
      <div className="files__bar"><span><i />{t.filesH.path}</span><span>{t.files.length} {t.filesH.count}</span></div>
      <div className="files">
        {t.files.map((f, i) => (
          <button key={f.ext} type="button" className={`file tilt${wins.some((w) => w.i === i) ? ' is-open' : ''}`} onClick={() => open(i)} data-reveal>
            <span className="file__ext">{f.ext}</span>
            <span className="file__name">{f.name}.{f.ext}</span>
            <small>{f.title}</small>
            <Icon name="up" size={16} />
          </button>
        ))}
      </div>
      {wins.map((w) => (
        <Win key={w.id} file={t.files[w.i]} slot={w.slot} z={w.z} onFront={() => setWins((l) => l.map((x) => (x.i === w.i ? { ...x, z: ++z.current } : x)))} onClose={() => setWins((l) => l.filter((x) => x.i !== w.i))} />
      ))}
    </>
  )
}


function Words({ text }) {
  return text.split(' ').map((w, i, a) => (
    <Fragment key={i}><span className="w"><span className="wi" style={{ '--i': i }}>{w}</span></span>{i < a.length - 1 ? ' ' : ''}</Fragment>
  ))
}

function SplitText({ text, base = 0 }) {
  let n = base
  return text.split(' ').map((w, i, a) => (
    <Fragment key={i}>
      <span className="sw">{[...w].map((c, j) => <span className="ch" key={j} style={{ '--n': n++ }}>{c}</span>)}</span>
      {i < a.length - 1 ? ' ' : ''}
    </Fragment>
  ))
}

function Num({ to }) {
  const ref = useRef(null)
  const [v, setV] = useState(to)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    setV(to)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf
    const run = () => {
      const t0 = performance.now()
      const step = (t) => {
        const p = Math.min(1, (t - t0) / 1000)
        setV(Math.round((1 - Math.pow(1 - p, 3)) * to))
        if (p < 1) raf = requestAnimationFrame(step)
      }
      raf = requestAnimationFrame(step)
    }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); run() } }, { threshold: 0.4 })
    io.observe(el)
    return () => { io.disconnect(); cancelAnimationFrame(raf) }
  }, [to])
  return <span ref={ref}>{`$${v.toLocaleString('en-US')}`}</span>
}

function Marquee({ items }) {
  const track = useRef(null)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let x = 0
    let raf
    let last = window.scrollY
    let v = 0
    let visible = true
    let half = 0
    const measure = () => { half = (track.current?.scrollWidth || 0) / 2 }
    measure()
    window.addEventListener('resize', measure)
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting })
    if (track.current) io.observe(track.current.parentElement)
    const loop = () => {
      const y = window.scrollY
      v += ((y - last) - v) * 0.1
      last = y
      const el = track.current
      if (el && visible) {
        x -= 0.55 + Math.min(Math.abs(v), 40) * 0.12
        if (half && -x >= half) x += half
        el.style.transform = `translate3d(${x}px,0,0)`
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(raf); io.disconnect(); window.removeEventListener('resize', measure) }
  }, [])
  const row = (k) => <ul key={k}>{[...items, ...items].map((n, i) => <li key={i}>{n}<i /></li>)}</ul>
  return <div className="marquee" aria-hidden="true"><div className="marquee__track" ref={track}>{[0, 1].map(row)}</div></div>
}

function Cursor() {
  const ring = useRef(null)
  useEffect(() => {
    if (!window.matchMedia('(hover:hover) and (pointer:fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let x = 0
    let y = 0
    let tx = 0
    let ty = 0
    let raf = 0
    let running = false
    const loop = () => {
      x += (tx - x) * 0.6
      y += (ty - y) * 0.6
      if (ring.current) ring.current.style.transform = `translate3d(${x}px,${y}px,0)`
      if (Math.abs(tx - x) > 0.15 || Math.abs(ty - y) > 0.15) raf = requestAnimationFrame(loop)
      else running = false
    }
    const mv = (e) => {
      tx = e.clientX
      ty = e.clientY
      ring.current?.classList.add('is-on')
      if (!running) { running = true; raf = requestAnimationFrame(loop) }
    }
    const over = (e) => {
      const el = ring.current
      if (!el) return
      const view = !!e.target.closest?.('.project')
      el.classList.toggle('is-view', view)
      el.classList.toggle('is-hover', !view && !!e.target.closest?.('a,button,summary,input,select,textarea'))
    }
    const lv = () => ring.current?.classList.remove('is-on')
    window.addEventListener('pointermove', mv, { passive: true })
    window.addEventListener('pointerover', over, { passive: true })
    document.addEventListener('mouseleave', lv)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('pointermove', mv); window.removeEventListener('pointerover', over); document.removeEventListener('mouseleave', lv) }
  }, [])
  return <div className="cursor" ref={ring} aria-hidden="true"><i><em>↗</em></i></div>
}

function Site() {
  const { t } = useLang()
  const [active, setActive] = useState('')
  const [menu, setMenu] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [showTop, setShowTop] = useState(false)
  const [ready, setReady] = useState(false)
  const [tab, setTab] = useState(0)

  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { const el = e.target; el.classList.add('is-in'); setTimeout(() => el.classList.add('is-settled'), 1500); io.unobserve(el) } }), { threshold: 0.1, rootMargin: '0px 0px -5% 0px' })
    const watch = () => document.querySelectorAll('[data-reveal]:not(.is-in)').forEach((el) => io.observe(el))
    watch()
    const so = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setActive(e.target.id === 'inicio' ? '' : e.target.id) }), { rootMargin: '-45% 0px -50% 0px' })
    ;['inicio', 'servicios', 'archivos', 'proyectos', 'proceso', 'paquetes', 'contacto'].forEach((id) => { const el = document.getElementById(id); if (el) so.observe(el) })

    /* ---- scroll: una sola lectura por fotograma ---- */
    let lastY = 0
    let lock = 0
    let sraf = 0
    const progress = document.querySelector('.progress span')
    const onClick = (e) => { if (e.target.closest?.('a[href^="#"]')) lock = Date.now() + 1600 }
    document.addEventListener('click', onClick)
    const scrollFrame = () => {
      sraf = 0
      const h = document.documentElement
      const y = h.scrollTop
      if (progress) progress.style.transform = `scaleX(${y / Math.max(1, h.scrollHeight - h.clientHeight)})`
      setScrolled(y > 24)
      if (Date.now() < lock) setHidden(false)
      else if (y > lastY + 6 && y > 520) setHidden(true)
      else if (y < lastY - 6) setHidden(false)
      setShowTop(y > 900)
      lastY = y
      const pr = document.querySelector('.project')
      if (pr) { const r = pr.getBoundingClientRect(); if (r.bottom > -200 && r.top < window.innerHeight + 200) pr.style.setProperty('--py', `${((r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight) * -60}px`) }
    }
    const onScroll = () => { if (!sraf) sraf = requestAnimationFrame(scrollFrame) }

    /* ---- mouse: se procesa una vez por fotograma ---- */
    let pe = null
    let praf = 0
    const spot = document.querySelector('.hero__spot')
    const visual = document.querySelector('.hero__visual')
    const pointerFrame = () => {
      praf = 0
      const e = pe
      if (!e) return
      const tg = e.target
      const card = tg.closest?.('.card,.svc,.file,.box,.plan')
      const tl = tg.closest?.('.tilt')
      const fb = tg.closest?.('.footer__big')
      const b = tg.closest?.('.btn')
      const hero = spot ? document.getElementById('inicio') : null
      // lecturas
      const rc = card?.getBoundingClientRect()
      const rt = tl && tl !== card ? tl.getBoundingClientRect() : rc && tl ? rc : null
      const rf = fb?.getBoundingClientRect()
      const rb = b && !b.disabled ? b.getBoundingClientRect() : null
      const rh = hero?.getBoundingClientRect()
      // escrituras
      if (card && rc) { card.style.setProperty('--mx', `${e.clientX - rc.left}px`); card.style.setProperty('--my', `${e.clientY - rc.top}px`) }
      if (tl && rt) {
        const px = (e.clientX - rt.left) / rt.width - 0.5
        const py = (e.clientY - rt.top) / rt.height - 0.5
        tl.style.setProperty('--ax', String(-py))
        tl.style.setProperty('--ay', String(px))
        tl.style.setProperty('--ang', `${Math.min(7, Math.hypot(px, py) * 12)}deg`)
      }
      if (rh && e.clientY >= rh.top && e.clientY <= rh.bottom) {
        spot.style.transform = `translate3d(${e.clientX - rh.left}px,${e.clientY - rh.top}px,0)`
        if (visual) { visual.style.setProperty('--px', ((e.clientX - rh.left) / rh.width - 0.5).toFixed(3)); visual.style.setProperty('--py', ((e.clientY - rh.top) / rh.height - 0.5).toFixed(3)) }
      }
      if (fb && rf) { fb.style.setProperty('--fx', `${e.clientX - rf.left}px`); fb.style.setProperty('--fy', `${e.clientY - rf.top}px`) }
      if (b && rb) b.style.transform = `translate(${(e.clientX - rb.left - rb.width / 2) * 0.16}px,${(e.clientY - rb.top - rb.height / 2) * 0.26}px)`
    }
    const move = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return
      pe = e
      if (!praf) praf = requestAnimationFrame(pointerFrame)
    }
    const out = (e) => {
      const tl = e.target.closest?.('.tilt')
      if (tl) tl.style.setProperty('--ang', '0deg')
      const b = e.target.closest?.('.btn')
      if (b) b.style.transform = ''
    }
    scrollFrame()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerout', out)
    let mraf = 0
    const mo = new MutationObserver(() => { if (!mraf) mraf = requestAnimationFrame(() => { mraf = 0; watch() }) })
    mo.observe(document.getElementById('root') || document.body, { childList: true, subtree: true })
    return () => { io.disconnect(); so.disconnect(); mo.disconnect(); cancelAnimationFrame(sraf); cancelAnimationFrame(praf); window.removeEventListener('scroll', onScroll); document.removeEventListener('click', onClick); window.removeEventListener('pointermove', move); window.removeEventListener('pointerout', out) }
  }, [])

  useEffect(() => { document.documentElement.classList.toggle('is-locked', menu) }, [menu])
  useEffect(() => {
    const k = (e) => { if (e.key === 'Escape') setMenu(false) }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [])
  const onTabKey = (e) => {
    const n = t.catalog.length
    const map = { ArrowRight: (tab + 1) % n, ArrowLeft: (tab - 1 + n) % n, Home: 0, End: n - 1 }
    if (!(e.key in map)) return
    e.preventDefault()
    setTab(map[e.key])
    requestAnimationFrame(() => document.getElementById(`tab-${t.catalog[map[e.key]].id}`)?.focus())
  }

  const group = t.catalog[tab]
  const faqs = t.faqs(t.pk.price)

  return (
    <>
      <a className="skip" href="#servicios">{t.skip}</a>
      <Intro onEnter={() => setReady(true)} />
      <Cursor />
      <div className="progress" aria-hidden="true"><span /></div>

      <header className={`nav${scrolled ? ' is-scrolled' : ''}${hidden && !menu ? ' is-hidden' : ''}`}>
        <div className="shell nav__in">
          <a className="brand" href="#inicio" onClick={() => setMenu(false)}><Logo /><span>ALTEXA</span></a>
          <nav className={`nav__links${menu ? ' is-open' : ''}`} aria-label={t.mainNav}>
            {t.nav.map(([id, label]) => <a key={id} href={`#${id}`} className={active === id ? 'is-active' : ''} onClick={() => setMenu(false)}>{label}</a>)}
            <a className="btn btn--primary nav__cta-m" href="#contacto" onClick={() => setMenu(false)}>{t.navCta}</a>
          </nav>
          <div className="nav__right">
            <LangSwitch />
            <a className="btn btn--primary nav__cta" href="#contacto">{t.navCta}</a>
          </div>
          <button type="button" className={`burger${menu ? ' is-open' : ''}`} aria-label={menu ? t.menuClose : t.menuOpen} aria-expanded={menu} onClick={() => setMenu((m) => !m)}><i /><i /></button>
        </div>
      </header>

      <main>
        <section className={`hero${ready ? ' is-ready' : ''}`} id="inicio">
          <div className="hero__bg" aria-hidden="true" />
          <div className="hero__spot" aria-hidden="true" />
          <svg className="hero__wm" viewBox="2 2 44 44" aria-hidden="true"><polygon points={MARK_OUT} /><polygon points={MARK_IN} /></svg>
          <div className="shell hero__in">
            <div className="hero__head">
              <span className="tag rise" style={{ '--d': 0 }}><i />{t.hero.tag}</span>
              <h1 className="hero__title">
                <span className="line"><SplitText text={t.hero.l1} /></span>
                <span className="line soft"><SplitText text={t.hero.l2} base={t.hero.l1.length} /><b>.</b></span>
              </h1>
            </div>
            <div className="hero__copy">
              <p className="rise" style={{ '--d': 360 }}>{t.hero.p}</p>
              <div className="hero__cta rise" style={{ '--d': 480 }}>
                <a className="btn btn--primary" href="#servicios">{t.hero.c1} <Icon name="arrow" size={16} /></a>
                <a className="btn btn--ghost" href="#proyectos">{t.hero.c2}</a>
              </div>
            </div>
            <div className="hero__visual rise" style={{ '--d': 400 }}>
              <HeroMock />
              <span className="chip chip--a"><Icon name="code" size={14} />{t.hero.chips[0]}</span>
              <span className="chip chip--b"><Icon name="brand" size={14} />{t.hero.chips[1]}</span>
              <span className="chip chip--c"><Icon name="social" size={14} />{t.hero.chips[2]}</span>
            </div>
          </div>
          <div className="shell hero__stats rise" style={{ '--d': 620 }}>
            <div><strong><Count to={5} ready={ready} /></strong><span>{t.hero.stats[0]}</span></div>
            <div><strong><Count to={4} ready={ready} /></strong><span>{t.hero.stats[1]}</span></div>
            <div><strong>MX</strong><span>{t.hero.stats[2]}</span></div>
          </div>
        </section>

        <Marquee items={t.services.map((x) => x.name)} />

        <section className="section section--alt" id="nosotros">
          <div className="shell about">
            <div data-reveal>
              <span className="tag"><i />{t.about.tag}</span>
              <p className="about__big"><Words text={t.about.big} /></p>
            </div>
            <div className="about__card card" data-reveal>
              <span className="mono">{t.about.mono}</span>
              <p>{t.about.card}</p>
            </div>
          </div>
        </section>

        <section className="section" id="servicios">
          <div className="shell">
            <Heading n="01" tag={t.svc.tag} title={t.svc.title} sub={t.svc.sub} />
            <div className="bento">
              {t.services.map((s, i) => (
                <article className={`svc tilt${s.wide ? ' svc--wide' : ''}`} key={s.icon} data-reveal style={{ '--i': i }}>
                  <span className="svc__ghost" aria-hidden="true"><Icon name={s.icon} size={150} /></span>
                  <div className="svc__top"><span className="svc__icon"><Icon name={s.icon} size={22} /></span><span className="mono">0{i + 1}</span></div>
                  <h3>{s.name}</h3>
                  <p>{s.text}</p>
                  <ul>{s.tags.map((g) => <li key={g}>{g}</li>)}</ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section--alt" id="archivos">
          <div className="shell">
            <Heading n="02" tag={t.filesH.tag} title={t.filesH.title} sub={t.filesH.sub} />
            <Files />
          </div>
        </section>

        <section className="section" id="proyectos">
          <div className="shell">
            <Heading n="03" tag={t.project.tag} title={t.project.title} sub={t.project.sub} />
            <a className="project" href={PROJECT_URL} target="_blank" rel="noopener noreferrer" data-reveal aria-label={t.project.aria}>
              <div className="project__chrome"><i /><i /><i /><span>mar-azul-pagina-de-demostracion.vercel.app</span><Icon name="up" size={15} /></div>
              <div className="project__media">
                <img src="/images/mar-azul-portada.jpg" alt={t.project.alt} loading="lazy" onError={(e) => { e.currentTarget.style.display = 'none' }} />
                <span className="project__veil" />
                <span className="project__copy">{t.project.copy[0]}<br />{t.project.copy[1]}</span>
              </div>
              <div className="project__foot">
                <div><b>MAR AZUL</b><span>{t.project.foot}</span></div>
                <span className="btn btn--primary">{t.project.btn} <Icon name="up" size={15} /></span>
              </div>
            </a>
          </div>
        </section>

        <section className="section section--alt" id="proceso">
          <div className="shell">
            <Heading n="04" tag={t.proc.tag} title={t.proc.title} />
            <ol className="steps">
              {t.steps.map((s, i) => (
                <li className="step" key={i} data-reveal style={{ '--i': i }}>
                  <span className="step__n mono">0{i + 1}</span>
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section" id="paquetes">
          <div className="shell">
            <Heading n="05" tag={t.pk.tag} title={t.pk.title} sub={t.pk.sub} />
            <div className="tabs" role="tablist" aria-label={t.pk.tablist} onKeyDown={onTabKey} data-reveal>
              {t.catalog.map((g, i) => (
                <button key={g.id} id={`tab-${g.id}`} type="button" role="tab" aria-selected={tab === i} aria-controls={`panel-${g.id}`} tabIndex={tab === i ? 0 : -1} className={tab === i ? 'is-active' : ''} onClick={() => setTab(i)}>{t.pk.tabs[i]}</button>
              ))}
            </div>
            <div className="plans-wrap" key={group.id} id={`panel-${group.id}`} role="tabpanel" aria-labelledby={`tab-${group.id}`}>
              <div className={`plans${group.items.length === 1 ? ' plans--solo' : ''}`}>
                {group.items.map((it) => (
                  <article key={it.name} className={`plan tilt${it.featured ? ' plan--feat' : ''}`}>
                    <div className="plan__top"><span className="mono">{it.name}</span>{it.featured && <em>{t.pk.featured}</em>}</div>
                    <div className="plan__price"><strong><Num to={t.pk.val(it.mxn)} /></strong><span>{t.pk.u[it.unit]}</span></div>
                    <p className="plan__desc">{it.desc}</p>
                    <ul className="plan__list">{it.features.map((f, k) => <li key={f} style={{ '--k': k }}><Icon name="check" size={15} />{f}</li>)}</ul>
                    <a className={`btn plan__btn ${it.featured ? 'btn--primary' : 'btn--ghost'}`} href="#contacto">{t.pk.quote} <Icon name="arrow" size={15} /></a>
                  </article>
                ))}
              </div>
            </div>

            <div className="bundle" data-reveal>
              <div className="bundle__main">
                <span className="mono">{t.pk.bundle.mono}</span>
                <h3>ALL IN ONE</h3>
                <p>{t.pk.bundle.desc}</p>
              </div>
              <div className="bundle__side">
                <div className="bundle__price"><strong><Num to={t.pk.val(14500)} /></strong><span>{t.pk.bundle.cur}</span></div>
                <ul><li><Icon name="check" size={15} />{t.pk.bundle.item}</li></ul>
                <p className="bundle__note">{t.pk.bundle.note}</p>
                <a className="btn btn--primary" href="#contacto">{t.pk.bundle.btn} <Icon name="arrow" size={15} /></a>
              </div>
            </div>

            <div className="boxes">
              <div className="box" data-reveal><span className="mono">{t.pk.extrasT}</span><ul>{t.extras.map((x) => <li key={x}><Icon name="check" size={15} />{x}</li>)}</ul></div>
              <div className="box" data-reveal><span className="mono">{t.pk.condT}</span><ul>{t.conditions.map((x) => <li key={x}><Icon name="check" size={15} />{x}</li>)}</ul></div>
            </div>
          </div>
        </section>

        <section className="section section--alt" id="preguntas">
          <div className="shell faq">
            <Heading n="06" tag={t.faqH.tag} title={t.faqH.title} />
            <div className="faq__list">
              {faqs.map((f) => (
                <details className="faq__item" key={f.q} data-reveal><summary>{f.q}<Icon name="plus" size={18} /></summary><p>{f.a}</p></details>
              ))}
            </div>
          </div>
        </section>

        <section className="section contact" id="contacto">
          <div className="shell contact__in">
            <div data-reveal>
              <span className="tag"><i /><b>07</b>{t.contact.tag}</span>
              <h2>{t.contact.title}</h2>
              <p>{t.contact.p}</p>
            </div>
            <div className="cta-cards" data-reveal style={{ '--i': 1 }}>
              <a className="cta-card" href={IG_URL} target="_blank" rel="noopener noreferrer">
                <span className="cta-card__icon"><Icon name="instagram" size={24} /></span>
                <div><small>{t.contact.quote}</small><b>Instagram</b><em>@altexa.digital2026</em></div>
                <Icon name="up" size={20} />
              </a>
              <a className="cta-card" href={TT_URL} target="_blank" rel="noopener noreferrer">
                <span className="cta-card__icon"><Icon name="tiktok" size={24} /></span>
                <div><small>{t.contact.quote}</small><b>TikTok</b><em>@ALTEXA.DIGITAL</em></div>
                <Icon name="up" size={20} />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="shell">
          <div className="footer__grid">
            <div className="footer__brand"><a className="brand" href="#inicio"><Logo /><span>ALTEXA</span></a><p>{t.footer.tagline}</p></div>
            <div><span className="mono">{t.footer.nav}</span>{t.nav.map(([id, l]) => <a key={id} href={`#${id}`}>{l}</a>)}</div>
            <div><span className="mono">{t.footer.contact}</span><a href={IG_URL} target="_blank" rel="noopener noreferrer">Instagram</a><a href={TT_URL} target="_blank" rel="noopener noreferrer">TikTok</a></div>
          </div>
          <div className="footer__big" aria-hidden="true">ALTEXA</div>
          <div className="footer__bottom"><span>© {new Date().getFullYear()} ALTEXA Digital Agency</span><span>{t.footer.country}</span></div>
        </div>
      </footer>

      <button type="button" className={`totop${showTop && !menu ? ' is-on' : ''}`} aria-label={t.top} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}><Icon name="top" size={20} /></button>
    </>
  )
}

export default function App() {
  const [lang, setLangState] = useState(() => {
    try { return localStorage.getItem('altexa-lang') === 'en' ? 'en' : 'es' } catch { return 'es' }
  })
  const setLang = (l) => {
    setLangState(l)
    try { localStorage.setItem('altexa-lang', l) } catch { /* sin almacenamiento */ }
  }
  useEffect(() => {
    document.documentElement.lang = lang
    document.title = T[lang].title
    const meta = (name, content) => {
      let m = document.querySelector(`meta[name="${name}"]`)
      if (!m) { m = document.createElement('meta'); m.setAttribute('name', name); document.head.appendChild(m) }
      m.setAttribute('content', content)
    }
    meta('description', T[lang].desc)
    meta('theme-color', '#090B10')
    let icon = document.querySelector('link[rel="icon"]')
    if (!icon) { icon = document.createElement('link'); icon.setAttribute('rel', 'icon'); document.head.appendChild(icon) }
    icon.setAttribute('type', 'image/svg+xml')
    icon.setAttribute('href', `data:image/svg+xml,${encodeURIComponent(faviconSvg)}`)
  }, [lang])
  return (
    <LangCtx.Provider value={{ lang, setLang, t: T[lang] }}>
      <Site />
    </LangCtx.Provider>
  )
}
