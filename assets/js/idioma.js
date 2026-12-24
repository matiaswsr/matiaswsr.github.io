// Idioma del sitio. El español es el texto del HTML; acá está su versión en inglés.
// Un elemento con data-en usa ese texto en lugar del de esta lista (por ejemplo, si cambia el orden de las palabras).
// Si se cambia un texto en index.html hay que cambiar también su clave: lo que no figura queda en español.
const Idioma = (() => {
  const EN = {
    /* Título, descripción y atributos */
    'Matías Santos · Desarrollo Fullstack y Telecomunicaciones': 'Matías Santos · Full-Stack Development and Telecommunications',
    'Desarrollador fullstack, especialista en redes de telecomunicaciones y docente. Montevideo, Uruguay.': 'Full-stack developer, telecommunications network specialist and teacher. Montevideo, Uruguay.',
    'Foto de Matías Santos': 'Photo of Matías Santos',
    'Idioma': 'Language',

    /* Menú y títulos */
    'Menú': 'Menu',
    'Cerrar': 'Close',
    'Sobre mí': 'About me',
    'Experiencia': 'Experience',
    'Docencia': 'Teaching',
    'Habilidades': 'Skills',
    'Formación': 'Education',
    'Contacto': 'Contact',

    /* Apertura */
    'Desarrollador Fullstack': 'Full-Stack Developer',
    'Especialista en Redes de Telecomunicaciones': 'Telecommunications Network Specialist',
    'Docente': 'Teacher',
    'Contactarme': 'Contact me',
    'Ver experiencia': 'View experience',
    'Más de 20 años en ANTEL uniendo dos mundos: la operación del núcleo de la red móvil y el desarrollo de software que la hace más eficiente.': 'Over 20 years at ANTEL bridging two worlds: operating the mobile core network and developing the software that makes it more efficient.',
    '+20': '20+',
    'años en ANTEL': 'years at ANTEL',
    'por tarea automatizada': 'per automated task',
    'y VoLTE en el core móvil': 'and VoLTE in the mobile core',
    'guardia en producción': 'on-call in production',

    /* Sobre mí */
    'Soy Analista en Tecnologías de la Información, con un perfil amplio que combina desarrollo, telecomunicaciones y docencia. Busco integrar equipos o proyectos de desarrollo, y roles de especialista de redes o supervisión técnica en telecomunicaciones e infraestructura.': 'I’m an Information Technology Analyst with a broad profile that combines development, telecommunications and teaching. I’m looking to join development teams or projects, and to take on network specialist or technical supervision roles in telecommunications and infrastructure.',
    'Desarrollo Fullstack': 'Full-Stack Development',
    'Diseño y desarrollo APIs REST y aplicaciones web en Python (Django, Flask, FastAPI), y automatizo la operación de la red mediante scripts.': 'I design and develop REST APIs and web applications in Python (Django, Flask, FastAPI), and automate network operations with scripts.',
    'APIs REST': 'REST APIs',
    'Redes y Telecomunicaciones': 'Networks and Telecommunications',
    'Opero y mantengo el core de red móvil, doy soporte de roaming a operadores del exterior y coordino junto a Huawei y Ericsson upgrades y trabajos nocturnos.': 'I operate and maintain the mobile core network, provide roaming support to foreign operators, and coordinate upgrades and overnight work with Huawei and Ericsson.',
    'Core móvil': 'Mobile core',
    'Señalización': 'Signaling',

    /* Experiencia */
    'ANTEL · Administración Nacional de Telecomunicaciones · Setiembre 2005 – Actualidad': 'ANTEL · Uruguay’s national telecommunications company · September 2005 – Present',
    'Julio 2013 – Actualidad': 'July 2013 – Present',
    'Especialista Técnico de Red de Núcleo y Desarrollador': 'Core Network Technical Specialist and Developer',
    'Unidad Operaciones de Red de Núcleo': 'Core Network Operations Unit',
    'Automatización de tareas de red mediante generación de scripts: de más de 1 hora a unos 10 minutos por tarea.': 'Automation of network tasks through scripting: from over 1 hour to around 10 minutes per task.',
    'Diseño y desarrollo de APIs REST (Django, Flask, FastAPI) con interfaz web para la unidad: gestión de VPNs, registro de tareas y consulta de datos de operadores extranjeros (VLRs).': 'Design and development of REST APIs (Django, Flask, FastAPI) with a web interface for the unit: VPN management, task logging and lookup of foreign operator data (VLRs).',
    'Operación y mantenimiento del core móvil (2G/3G/4G/5G y VoLTE): EPC / Packet Core Huawei y seguimiento del core de circuitos Ericsson, con guardia 24/7.': 'Operation and maintenance of the mobile core (2G/3G/4G/5G and VoLTE): Huawei EPC / Packet Core and monitoring of the Ericsson circuit-switched core, with 24/7 on-call duty.',
    'Coordinación, junto a Huawei y Ericsson, de upgrades y trabajos nocturnos en toda la red, con ciclo mensual de actualización.': 'Coordination, together with Huawei and Ericsson, of network-wide upgrades and overnight work, on a monthly update cycle.',
    'Roaming IN/OUT: puesta en marcha de servicios con operadores extranjeros, pruebas de funcionalidades, supervisión de enlaces internacionales y reclamos.': 'Roaming IN/OUT: launch of services with foreign operators, feature testing, monitoring of international links and handling of complaints.',
    'Análisis de señalización con Wireshark para resolver incidencias de roaming y SMS Interworking.': 'Signaling analysis with Wireshark to resolve roaming and SMS Interworking incidents.',
    'Soporte de 3er nivel a call center y Reclamos; gestión de abonados en HLR/HSS.': 'Tier 3 support for the call center and Complaints teams; subscriber management in HLR/HSS.',
    'Operación de los gestores de equipos Huawei y monitoreo de los servicios de la red móvil.': 'Operation of Huawei equipment management systems and monitoring of mobile network services.',
    'Agosto 2011 – Julio 2013': 'August 2011 – July 2013',
    'Operación y soporte de servicios de valor agregado': 'Value-added services operation and support',
    'Unidad Servicios de Valor Agregado': 'Value-Added Services Unit',
    'Operación y soporte de 3er nivel de SMSC, MMSC, USSD, prepago de datos y transporte de SMS/MMS.': 'Operation and tier 3 support of SMSC, MMSC, USSD, prepaid data and SMS/MMS transport.',
    'Administración de la base de datos SQL y del sistema de gestión de reclamos de Antel Móvil.': 'Administration of the SQL database and the complaint management system of Antel Móvil.',
    'Interacción con socios de negocio y proveedores; documentación de servicios, manuales y diagramas.': 'Liaison with business partners and vendors; service documentation, manuals and diagrams.',
    'Setiembre 2005 – Agosto 2011': 'September 2005 – August 2011',
    'Soporte técnico a clientes y fuerza de ventas': 'Technical support for customers and sales force',
    'Unidad Apoyo Técnico': 'Technical Support Unit',
    'Configuración de terminales, módems y conexiones de datos 3G/GSM para clientes corporativos y fuerza de ventas.': 'Setup of handsets, modems and 3G/GSM data connections for corporate customers and the sales force.',
    'Elaboración de manuales de configuración y análisis de reclamos técnicos.': 'Writing of configuration manuals and analysis of technical complaints.',

    /* Docencia */
    'Agosto 2024 – Actualidad': 'August 2024 – Present',
    'Programación 1, 2 y 3': 'Programming 1, 2 and 3',
    'Universidad ORT': 'ORT University',
    'Python, POO, Flask y desarrollo de APIs': 'Python, OOP, Flask and API development',
    '2022 – Actualidad': '2022 – Present',
    'Diseño Web 1 y 2': 'Web Design 1 and 2',
    'HTML/CSS, Bootstrap, JavaScript y consumo de APIs': 'HTML/CSS, Bootstrap, JavaScript and API consumption',
    'Marzo 2023 – Agosto 2024': 'March 2023 – August 2024',
    'Programación 1 (Java)': 'Programming 1 (Java)',
    'Ánima · Bachillerato Tecnológico TIC': 'Ánima · ICT Technical High School',
    'Fundamentos de programación en Java': 'Programming fundamentals in Java',
    'Java y JavaScript': 'Java and JavaScript',
    'Centro de Capacitación de ANTEL': 'ANTEL Training Center',
    'Capacitación interna en programación': 'In-house programming training',

    /* Habilidades */
    'Todo': 'All',
    'Perfil TI': 'IT profile',
    'Telecomunicaciones': 'Telecommunications',
    'Backend y APIs': 'Backend and APIs',
    'Automatización': 'Automation',
    'Datos y otros lenguajes': 'Data and other languages',
    'Señalización y equipamiento': 'Signaling and equipment',
    'Sistemas y redes': 'Systems and networks',
    'Competencias': 'Core strengths',
    'Guardia 24/7': '24/7 on-call',
    'Coordinación con proveedores': 'Vendor coordination',
    'Documentación técnica': 'Technical documentation',
    'Comunicación': 'Communication',
    'En formación continua': 'Currently learning',
    'Arquitectura de software': 'Software architecture',
    'Inteligencia artificial': 'Artificial intelligence',

    /* Formación */
    'Universidad ORT Uruguay': 'ORT University Uruguay',
    'Analista en Tecnologías de la Información': 'Information Technology Analyst',
    'Analista Programador': 'Programmer Analyst',
    'Desarrollador Web': 'Web Developer',
    'Técnico en Sistemas Operativos y Redes': 'Operating Systems and Networks Technician',
    'Técnico en Electrónica Informática': 'Computer Electronics Technician',
    'Técnico en Soporte Informático': 'IT Support Technician',
    'Bachillerato en Ingeniería': 'High School Diploma, Engineering track',
    'Secundaria completa': 'Secondary education completed',
    'Certificaciones': 'Certifications',
    'Certificaciones técnicas Huawei y Ericsson en tecnologías de red de núcleo móvil.': 'Huawei and Ericsson technical certifications in mobile core network technologies.',
    'Idiomas': 'Languages',
    'Español · nativo': 'Spanish · native',
    'Portugués · intermedio': 'Portuguese · intermediate',
    'Inglés · básico': 'English · basic',

    /* Disponibilidad y contacto */
    'Abierto a': 'Open to',
    'oportunidades': 'opportunities',
    'Estoy disponible para oportunidades remotas y proyectos, tanto en Latinoamérica como en Europa.': 'I’m available for remote opportunities and projects, both in Latin America and in Europe.',
    'Trabajo remoto': 'Remote work',
    'Para integrar equipos de desarrollo o asumir roles técnicos en redes y telecomunicaciones a distancia.': 'To join development teams or take on technical roles in networks and telecommunications remotely.',
    'Supervisión técnica': 'Technical supervision',
    'Proyectos': 'Projects',
    'Para colaborar en desarrollo de APIs, aplicaciones web y automatización de tareas.': 'To collaborate on API development, web applications and task automation.',
    'Aplicaciones web': 'Web applications',
    '¿Conversamos?': 'Shall we talk?',
    'Estoy abierto a proyectos de desarrollo y a roles técnicos en redes y telecomunicaciones.': 'I’m open to development projects and to technical roles in networks and telecommunications.',
  };
  // Para volver al español: cada texto en inglés debe corresponder a uno solo en español
  const ES = Object.fromEntries(Object.entries(EN).map(([es, en]) => [en, es]));

  const raiz = document.documentElement;
  const CLAVE = 'idioma';
  // El almacenamiento puede estar bloqueado: en ese caso el sitio abre siempre en español
  const leer = () => { try { return localStorage.getItem(CLAVE); } catch { return null; } };
  const guardar = (idioma) => { try { localStorage.setItem(CLAVE, idioma); } catch { /* sin memoria */ } };

  // Reemplaza solo los textos: etiquetas, clases y estructura quedan intactas
  const aplicar = (idioma) => {
    const tabla = idioma === 'en' ? EN : ES;
    const pasar = (texto) => (Object.hasOwn(tabla, texto) ? tabla[texto] : texto);
    raiz.lang = idioma;
    document.title = pasar(document.title);
    const descripcion = document.querySelector('meta[name="description"]');
    descripcion.content = pasar(descripcion.content);
    document.querySelectorAll('img[alt]').forEach((i) => { i.alt = pasar(i.alt); });
    const selector = document.querySelector('.idiomas');
    selector.setAttribute('aria-label', pasar(selector.getAttribute('aria-label')));
    selector.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.idioma === idioma)));
    const textos = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (textos.nextNode()) {
      const nodo = textos.currentNode, texto = nodo.data.trim(), propio = nodo.parentElement.dataset;
      if (propio.en) {
        propio.es ??= texto;
        nodo.data = propio[idioma];
        continue;
      }
      const nuevo = pasar(texto);
      if (nuevo !== texto) nodo.data = nodo.data.replace(texto, () => nuevo);
    }
  };

  // Desde el <head>, para que el selector ya aparezca en su lugar
  if (leer() === 'en') raiz.lang = 'en';

  return {
    get actual() { return raiz.lang; },
    t: (es) => (raiz.lang === 'en' ? EN[es] ?? es : es),
    aplicar,
    guardar,
  };
})();
