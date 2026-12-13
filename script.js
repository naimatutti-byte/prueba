/* =========================================================
   CONECTA EMPLEO — LÓGICA INTERACTIVA, ESTADO LOCAL E IA SIMULADA
   ========================================================= */

(function () {
  'use strict';

  /* ---------------------------------------------------------
     1. DATOS FICTICIOS REALISTAS (CONTEXTO PERÚ · S/)
     --------------------------------------------------------- */

  function getFutureDateISO(daysFromNow) {
    const d = new Date();
    d.setDate(d.getDate() + daysFromNow);
    return d.toISOString().split('T')[0];
  }

  function formatDatePE(isoDate) {
    const parts = isoDate.split('-');
    if (parts.length !== 3) return isoDate;
    return `${parts[2]}/${parts[1]}/${parts[0]}`;
  }

  function daysUntil(isoDate) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const target = new Date(`${isoDate}T00:00:00`);
    return Math.ceil((target - today) / (1000 * 60 * 60 * 24));
  }

  function formatDaysLabel(days) {
    if (days <= 0) return 'hoy';
    return days === 1 ? '1 día' : `${days} días`;
  }

  // Ofertas para Pantalla 1 (Estudiantes y recién egresados)
  const ENTRY_JOBS = [
    {
      id: 'job-1',
      title: 'Practicante de análisis de datos',
      company: 'Andina Analytics SAC',
      area: 'Datos',
      location: 'Lima',
      salary: 'S/ 1,350',
      modality: 'Híbrida',
      experience: 'Sin experiencia',
      deadline: getFutureDateISO(3),
      mandatory: ['Estudiante de últimos ciclos o recién egresado en Estadística, Ingeniería o afines', 'Excel intermedio y tablas dinámicas', 'Conocimientos básicos de SQL'],
      desirable: ['Power BI básico', 'Python introductorio'],
      skills: ['Excel', 'SQL', 'Python'],
      description: 'Apoyarás en la limpieza de bases de datos comerciales, actualización de tableros de indicadores y elaboración de reportes semanales para el equipo de negocio.',
      privacyReceiver: 'Área de Talento Humano de Andina Analytics SAC (simulación local, no se envían archivos a servidores externos).'
    },
    {
      id: 'job-2',
      title: 'Practicante de desarrollo web',
      company: 'Kipu Soluciones Digitales',
      area: 'Tecnología',
      location: 'Perú (Remoto)',
      salary: 'S/ 1,400',
      modality: 'Remota',
      experience: '0 a 6 meses',
      deadline: getFutureDateISO(10),
      mandatory: ['Conocimientos sólidos de HTML5, CSS3 y JavaScript', 'Manejo básico de Git y GitHub', 'Disponibilidad de 30 horas semanales'],
      desirable: ['Nociones de accesibilidad web', 'Consumo de APIs REST'],
      skills: ['HTML/CSS', 'JavaScript'],
      description: 'Participarás en el desarrollo de interfaces accesibles y responsivas junto a desarrolladores frontend senior, con sesiones semanales de mentoría técnica.',
      privacyReceiver: 'Equipo de Ingeniería y Selección de Kipu Soluciones Digitales (simulación local).'
    },
    {
      id: 'job-3',
      title: 'Asistente de marketing digital',
      company: 'Impulsa Perú E-commerce',
      area: 'Marketing',
      location: 'Lima',
      salary: 'S/ 1,650',
      modality: 'Híbrida',
      experience: '0 a 6 meses',
      deadline: getFutureDateISO(2),
      mandatory: ['Egresado técnico o universitario de Marketing o Comunicaciones', 'Redacción clara y ortografía impecable', 'Manejo de redes sociales y calendario editorial'],
      desirable: ['Meta Ads básico', 'Google Analytics'],
      skills: ['Redes sociales', 'Comunicación', 'Excel'],
      description: 'Colaborarás en la planificación de campañas digitales, seguimiento de métricas de alcance y coordinación de contenidos con diseño.',
      privacyReceiver: 'Gerencia de Marketing de Impulsa Perú E-commerce (simulación local).'
    },
    {
      id: 'job-4',
      title: 'Practicante de recursos humanos',
      company: 'Grupo Empresarial del Sur',
      area: 'Recursos Humanos',
      location: 'Arequipa',
      salary: 'S/ 1,200',
      modality: 'Presencial',
      experience: 'Sin experiencia',
      deadline: getFutureDateISO(14),
      mandatory: ['Estudiante de Psicología, Administración o Ingeniería Industrial', 'Excel básico a intermedio', 'Comunicación asertiva y organización'],
      desirable: ['Experiencia en voluntariado o proyectos estudiantiles', 'Conocimiento de entrevistas por competencias'],
      skills: ['Comunicación', 'Excel'],
      description: 'Brindarás soporte en la publicación de convocatorias, filtro curricular inicial, programación de entrevistas y actividades de clima laboral.',
      privacyReceiver: 'Área de Gestión Humana de Grupo Empresarial del Sur (simulación local).'
    },
    {
      id: 'job-5',
      title: 'Asistente administrativo',
      company: 'Logística Norteña S.A.',
      area: 'Administración',
      location: 'Trujillo',
      salary: 'S/ 1,550',
      modality: 'Presencial',
      experience: '6 a 12 meses',
      deadline: getFutureDateISO(5),
      mandatory: ['Egresado de Administración, Contabilidad o afines', 'Dominio de Excel (fórmulas y reportes)', 'Gestión documental y seguimiento de proveedores'],
      desirable: ['Manejo de ERP básico', 'Atención al cliente'],
      skills: ['Excel', 'Comunicación'],
      description: 'Gestionarás órdenes de compra, control de facturas, archivo digital y coordinación administrativa con proveedores locales.',
      privacyReceiver: 'Jefatura de Administración de Logística Norteña S.A. (simulación local).'
    },
    {
      id: 'job-6',
      title: 'Practicante de diseño UX/UI',
      company: 'Estudio Prisma Digital',
      area: 'Diseño',
      location: 'Perú (Remoto)',
      salary: 'S/ 1,300',
      modality: 'Remota',
      experience: 'Sin experiencia',
      deadline: getFutureDateISO(7),
      mandatory: ['Manejo intermedio de Figma', 'Portafolio académico o proyectos propios', 'Conocimientos de diseño centrado en el usuario'],
      desirable: ['Pruebas de usabilidad básicas', 'Nociones de HTML y CSS'],
      skills: ['Figma', 'HTML/CSS', 'Comunicación'],
      description: 'Crearás wireframes, prototipos interactivos y componentes accesibles en Figma, participando en pruebas con usuarios reales.',
      privacyReceiver: 'Dirección de Diseño de Estudio Prisma Digital (simulación local).'
    }
  ];

  const AI_INTEREST_OPTIONS = ['Datos', 'Tecnología', 'Marketing', 'Recursos Humanos', 'Administración', 'Diseño'];
  const AI_SKILL_OPTIONS = ['Excel', 'SQL', 'Python', 'HTML/CSS', 'JavaScript', 'Figma', 'Redes sociales', 'Comunicación'];

  // Ofertas para Pantalla 2 (Profesionales con experiencia)
  const PRO_OFFERS = [
    {
      id: 'pro-1',
      title: 'Analista de Datos',
      company: 'DataCorp Perú',
      salary: 3500,
      salaryText: 'S/ 3,500',
      modality: 'Híbrida',
      modalityScore: 2,
      location: 'Lima (San Isidro)',
      proximityScore: 3,
      benefits: 'Seguro privado EPS al 80%, bono por desempeño',
      benefitsScore: 3,
      experience: '2 años en análisis de datos o BI',
      growth: 'Programa de mentoría técnica y evaluación semestral',
      growthScore: 3,
      requirements: {
        mandatory: ['2 años analizando datos comerciales o financieros', 'SQL avanzado y modelado relacional', 'Power BI o Tableau'],
        desirable: ['Python para automatización', 'Experiencia en nube (GCP o AWS)'],
        minExperience: '2 años',
        education: 'Bachiller en Ingeniería, Estadística, Economía o afines',
        technical: ['SQL', 'Power BI', 'ETL', 'KPIs comerciales'],
        glossary: [
          { term: 'ETL', meaning: 'Proceso de extraer datos de distintas fuentes, limpiarlos/transformarlos y cargarlos en una base central.' },
          { term: 'SQL', meaning: 'Lenguaje estándar para consultar, filtrar y combinar información guardada en bases de datos.' },
          { term: 'KPI', meaning: 'Indicador clave que mide si un objetivo del negocio se está cumpliendo.' }
        ]
      }
    },
    {
      id: 'pro-2',
      title: 'Analista de Inteligencia de Negocios',
      company: 'FinTech Andina',
      salary: 3200,
      salaryText: 'S/ 3,200',
      modality: 'Remota',
      modalityScore: 3,
      location: 'Perú (100% Remoto)',
      proximityScore: 3,
      benefits: 'Cursos financiados, bono mensual de internet y horario flexible',
      benefitsScore: 2,
      experience: '1 a 2 años en reportes y BI',
      growth: 'Línea de carrera definida hacia Senior BI en 12 meses',
      growthScore: 4,
      requirements: {
        mandatory: ['Experiencia construyendo tableros de gestión', 'SQL intermedio', 'Comunicación de hallazgos a gerencia'],
        desirable: ['Looker Studio', 'Conocimiento del sector financiero'],
        minExperience: '1 año',
        education: 'Egresado o bachiller en Ingeniería Industrial, Sistemas o Administración',
        technical: ['SQL', 'BI', 'Storytelling con datos', 'Excel avanzado'],
        glossary: [
          { term: 'BI (Business Intelligence)', meaning: 'Conjunto de herramientas y prácticas para convertir datos en reportes claros que apoyan decisiones.' },
          { term: 'Storytelling con datos', meaning: 'Habilidad de explicar gráficos y cifras de forma sencilla para que cualquier equipo entienda qué acción tomar.' }
        ]
      }
    },
    {
      id: 'pro-3',
      title: 'Especialista en Producto Digital',
      company: 'RetailTech Lima',
      salary: 4200,
      salaryText: 'S/ 4,200',
      modality: 'Híbrida',
      modalityScore: 2,
      location: 'Lima (Miraflores)',
      proximityScore: 3,
      benefits: 'EPS cubierta al 100%, utilidades anuales y viernes corto',
      benefitsScore: 4,
      experience: '3 años en productos digitales o UX',
      growth: 'Plan de liderazgo de squad y capacitación internacional',
      growthScore: 4,
      requirements: {
        mandatory: ['Gestión de backlog y priorización de funcionalidades', 'Coordinación con equipos de diseño y desarrollo', 'Análisis de métricas de adopción'],
        desirable: ['Certificación Scrum Product Owner', 'Investigación con usuarios'],
        minExperience: '3 años',
        education: 'Titulado o bachiller en Ingeniería, Diseño, Marketing o afines',
        technical: ['Backlog', 'Scrum', 'Analítica de producto', 'OKRs'],
        glossary: [
          { term: 'Backlog', meaning: 'Lista ordenada de mejoras y tareas pendientes que el equipo construirá en un producto digital.' },
          { term: 'Scrum', meaning: 'Forma de trabajo colaborativo en ciclos cortos (sprints) para entregar mejoras frecuentes.' },
          { term: 'OKR', meaning: 'Método para definir objetivos claros y resultados medibles por trimestre.' }
        ]
      }
    },
    {
      id: 'pro-4',
      title: 'Coordinador de Marketing Growth',
      company: 'Impulsa Digital Perú',
      salary: 3600,
      salaryText: 'S/ 3,600',
      modality: 'Remota',
      modalityScore: 3,
      location: 'Perú (100% Remoto)',
      proximityScore: 3,
      benefits: 'Días libres por cumpleaños, bono de capacitación y equipamiento',
      benefitsScore: 3,
      experience: '2 años en marketing digital y performance',
      growth: 'Posibilidad de liderar cuentas regionales',
      growthScore: 3,
      requirements: {
        mandatory: ['Gestión de campañas pagadas y embudos de conversión', 'Google Analytics 4', 'Pruebas A/B'],
        desirable: ['CRM y automatización de correos', 'SQL básico'],
        minExperience: '2 años',
        education: 'Bachiller en Marketing, Publicidad o Comunicaciones',
        technical: ['GA4', 'Pruebas A/B', 'CAC y LTV', 'CRM'],
        glossary: [
          { term: 'Pruebas A/B', meaning: 'Comparar dos versiones de un mensaje o pantalla para comprobar con datos cuál funciona mejor.' },
          { term: 'CRM', meaning: 'Sistema donde una empresa organiza la relación y seguimiento con sus clientes.' }
        ]
      }
    },
    {
      id: 'pro-5',
      title: 'Ingeniero de Datos Junior',
      company: 'Banco Pacífico Sur',
      salary: 4000,
      salaryText: 'S/ 4,000',
      modality: 'Presencial',
      modalityScore: 1,
      location: 'Lima (San Isidro)',
      proximityScore: 2,
      benefits: 'EPS al 100%, utilidades, bono anual y comedor subvencionado',
      benefitsScore: 4,
      experience: '2 años en bases de datos o Python',
      growth: 'Escuela técnica interna y certificaciones cloud pagadas',
      growthScore: 4,
      requirements: {
        mandatory: ['Python y SQL avanzado', 'Diseño de pipelines de datos', 'Buenas prácticas de calidad de datos'],
        desirable: ['Apache Airflow', 'Spark básico'],
        minExperience: '2 años',
        education: 'Bachiller en Ciencias de la Computación o Ingeniería de Sistemas',
        technical: ['Python', 'SQL', 'Pipelines', 'Data Warehouse'],
        glossary: [
          { term: 'Pipeline de datos', meaning: 'Flujo automatizado que mueve y prepara datos desde su origen hasta donde se analizan.' },
          { term: 'Data Warehouse', meaning: 'Repositorio central diseñado para almacenar grandes volúmenes de datos históricos listos para análisis.' }
        ]
      }
    }
  ];

  // Seguimiento de postulaciones (Pantalla 2)
  const TRACKING_PROCESSES = [
    {
      id: 'trk-1',
      company: 'DataCorp Perú',
      role: 'Analista de Datos',
      appliedDate: '02/12/2026',
      stageIndex: 2,
      status: 'Entrevista',
      lastUpdate: '10/12/2026',
      nextStep: 'Entrevista técnica con la líder de analítica el 16/12 a las 10:00 a. m.',
      history: [
        '02/12/2026 — Postulación registrada correctamente.',
        '05/12/2026 — Tu perfil superó la revisión curricular.',
        '10/12/2026 — Invitación confirmada a entrevista técnica virtual.'
      ]
    },
    {
      id: 'trk-2',
      company: 'FinTech Andina',
      role: 'Analista de Inteligencia de Negocios',
      appliedDate: '06/12/2026',
      stageIndex: 1,
      status: 'En evaluación',
      lastUpdate: '11/12/2026',
      nextStep: 'El equipo revisa tu prueba práctica de SQL. Respuesta estimada en 3 días.',
      history: [
        '06/12/2026 — Postulación recibida.',
        '11/12/2026 — Prueba técnica enviada y marcada en revisión.'
      ]
    },
    {
      id: 'trk-3',
      company: 'RetailTech Lima',
      role: 'Especialista en Producto Digital',
      appliedDate: '12/12/2026',
      stageIndex: 0,
      status: 'Postulación enviada',
      lastUpdate: '12/12/2026',
      nextStep: 'Validación inicial por el área de selección (plazo habitual: 5 días hábiles).',
      history: [
        '12/12/2026 — Postulación enviada y confirmada en plataforma.'
      ]
    },
    {
      id: 'trk-4',
      company: 'Impulsa Digital Perú',
      role: 'Coordinador de Marketing Growth',
      appliedDate: '18/11/2026',
      stageIndex: 3,
      status: 'Resultado final',
      lastUpdate: '09/12/2026',
      nextStep: 'Oferta formal recibida. Tienes hasta el 18/12 para revisar y responder.',
      history: [
        '18/11/2026 — Postulación registrada.',
        '24/11/2026 — Evaluación de portafolio aprobada.',
        '02/12/2026 — Entrevista final con gerencia completada.',
        '09/12/2026 — Resultado final: seleccionado con propuesta económica.'
      ]
    }
  ];

  const TRACKING_STAGES = ['Postulación enviada', 'En evaluación', 'Entrevista', 'Resultado final'];

  // Datos para Pantalla 3 (Cambiar de sector)
  const ALL_SKILLS = [
    'Excel',
    'Python',
    'SQL',
    'Comunicación',
    'Liderazgo',
    'Marketing',
    'Ventas',
    'Diseño',
    'Gestión de proyectos',
    'Análisis de datos'
  ];

  const TARGET_ROLES = [
    {
      id: 'role-comercial',
      title: 'Analista comercial',
      sector: 'Negocios y Comercial',
      requiredSkills: ['Excel', 'Ventas', 'SQL'],
      description: 'Evalúa el desempeño de ventas, identifica oportunidades de crecimiento y prepara reportes para la toma de decisiones comerciales.'
    },
    {
      id: 'role-datos',
      title: 'Analista de datos',
      sector: 'Tecnología y Datos',
      requiredSkills: ['Excel', 'SQL', 'Python', 'Análisis de datos'],
      description: 'Transforma datos en tableros claros y hallazgos accionables para optimizar procesos y productos.'
    },
    {
      id: 'role-ux',
      title: 'Diseñador UX/UI',
      sector: 'Diseño y Producto',
      requiredSkills: ['Diseño', 'Comunicación', 'Análisis de datos'],
      description: 'Investiga necesidades de las personas, diseña prototipos accesibles y valida soluciones digitales.'
    },
    {
      id: 'role-marketing',
      title: 'Asistente de marketing digital',
      sector: 'Marketing y Comunicación',
      requiredSkills: ['Marketing', 'Comunicación', 'Análisis de datos'],
      description: 'Ejecuta campañas digitales, analiza métricas de conversión y redacta contenidos orientados al público objetivo.'
    },
    {
      id: 'role-proyectos',
      title: 'Coordinador de proyectos',
      sector: 'Operaciones y Proyectos',
      requiredSkills: ['Gestión de proyectos', 'Liderazgo', 'Comunicación', 'Excel'],
      description: 'Planifica cronogramas, coordina equipos multidisciplinarios y asegura el cumplimiento de entregables.'
    }
  ];

  const COURSES_CATALOG = [
    {
      id: 'crs-sql',
      title: 'SQL práctico para análisis de negocios',
      institution: 'Academia PerúTech',
      duration: '4 semanas (16 h)',
      level: 'Inicial',
      modality: 'Virtual en vivo',
      skill: 'SQL',
      details: 'Aprende a consultar bases de datos reales, unir tablas, crear indicadores y automatizar reportes sin experiencia previa en programación.'
    },
    {
      id: 'crs-python',
      title: 'Python desde cero para análisis de datos',
      institution: 'Instituto Digital Andino',
      duration: '6 semanas (24 h)',
      level: 'Inicial',
      modality: 'Virtual asincrónica',
      skill: 'Python',
      details: 'Domina fundamentos de Python, limpieza de tablas con Pandas y visualización básica aplicada a casos laborales en Perú.'
    },
    {
      id: 'crs-excel',
      title: 'Excel intermedio y tableros ejecutivos',
      institution: 'Escuela de Negocios Pacífico',
      duration: '3 semanas (12 h)',
      level: 'Intermedio',
      modality: 'Virtual en vivo',
      skill: 'Excel',
      details: 'Fórmulas lógicas, búsqueda avanzada, tablas dinámicas y diseño de reportes claros para áreas comerciales y administrativas.'
    },
    {
      id: 'crs-datos',
      title: 'Fundamentos de análisis de datos y KPIs',
      institution: 'Centro de Innovación Laboral',
      duration: '4 semanas (16 h)',
      level: 'Inicial',
      modality: 'Híbrida (Lima / Online)',
      skill: 'Análisis de datos',
      details: 'Interpreta métricas clave, evita sesgos en reportes y presenta conclusiones accionables frente a equipos no técnicos.'
    },
    {
      id: 'crs-diseno',
      title: 'Diseño de interfaces y experiencia de usuario',
      institution: 'Laboratorio Creativo Lima',
      duration: '6 semanas (24 h)',
      level: 'Inicial',
      modality: 'Virtual en vivo',
      skill: 'Diseño',
      details: 'Arquitectura de información, prototipado en Figma, diseño accesible y pruebas con usuarios.'
    },
    {
      id: 'crs-marketing',
      title: 'Certificación en marketing digital aplicado',
      institution: 'Academia Impulsa Perú',
      duration: '5 semanas (20 h)',
      level: 'Inicial',
      modality: 'Virtual asincrónica',
      skill: 'Marketing',
      details: 'Planificación de campañas, segmentación de audiencias, embudos de conversión y analítica digital.'
    },
    {
      id: 'crs-proyectos',
      title: 'Gestión ágil y tradicional de proyectos',
      institution: 'Escuela de Negocios Pacífico',
      duration: '5 semanas (20 h)',
      level: 'Intermedio',
      modality: 'Virtual en vivo',
      skill: 'Gestión de proyectos',
      details: 'Cronogramas, gestión de riesgos, tableros Kanban y seguimiento de equipos con herramientas colaborativas.'
    },
    {
      id: 'crs-liderazgo',
      title: 'Mentoría en liderazgo y coordinación de equipos',
      institution: 'Red de Mentores Conecta',
      duration: '4 sesiones (8 h)',
      level: 'Intermedio',
      modality: 'Mentoría virtual',
      skill: 'Liderazgo',
      details: 'Acompañamiento práctico para conducir reuniones efectivas, delegar tareas y dar retroalimentación constructiva.'
    },
    {
      id: 'crs-comunicacion',
      title: 'Comunicación profesional y presentaciones efectivas',
      institution: 'Centro de Innovación Laboral',
      duration: '3 semanas (10 h)',
      level: 'Inicial',
      modality: 'Virtual en vivo',
      skill: 'Comunicación',
      details: 'Estructura mensajes claros para entrevistas, informes ejecutivos y coordinación con clientes internos.'
    },
    {
      id: 'crs-ventas',
      title: 'Estrategias comerciales y gestión de clientes',
      institution: 'Academia Impulsa Perú',
      duration: '4 semanas (16 h)',
      level: 'Inicial',
      modality: 'Virtual asincrónica',
      skill: 'Ventas',
      details: 'Prospección consultiva, seguimiento de oportunidades y métricas de conversión comercial.'
    }
  ];

  /* ---------------------------------------------------------
     2. ESTADO DE LA APLICACIÓN Y LOCALSTORAGE
     --------------------------------------------------------- */
  const STORAGE_KEYS = {
    savedJobs: 'ce_saved_jobs_v1',
    appliedJobs: 'ce_applied_jobs_v1',
    aiPrefs: 'ce_ai_prefs_v1',
    userSkills: 'ce_user_skills_v1',
    learningPath: 'ce_learning_path_v1',
    largeText: 'ce_large_text_v1'
  };

  function loadStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function saveStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      // Si el navegador bloquea localStorage, la app continúa funcionando en memoria
    }
  }

  const state = {
    currentRoute: 'buscar',
    activeTab: 'ofertas',
    savedJobIds: loadStorage(STORAGE_KEYS.savedJobs, []),
    appliedJobs: loadStorage(STORAGE_KEYS.appliedJobs, []),
    aiPrefs: loadStorage(STORAGE_KEYS.aiPrefs, {
      interests: ['Datos', 'Tecnología'],
      skills: ['Excel', 'SQL'],
      modality: 'Cualquiera'
    }),
    dismissedRecIds: [],
    showAiPrefs: false,
    applyingJobId: null,
    pendingApplication: null,

    // Pantalla 2
    offerAId: 'pro-1',
    offerBId: 'pro-2',
    comparePriority: 'remuneracion',
    compareDismissed: false,
    compareShowExplain: false,
    manualChosenOfferId: null,

    // Pantalla 3
    userSkills: loadStorage(STORAGE_KEYS.userSkills, ['Excel', 'Ventas']),
    selectedSector: '',
    selectedTargetRoleId: 'role-comercial',
    learningPath: loadStorage(STORAGE_KEYS.learningPath, []),
    careerDismissed: false,
    careerShowExplain: false,
    lastFocusedElement: null,
    activeModalId: null
  };

  /* ---------------------------------------------------------
     3. UTILIDADES DE INTERFAZ Y ACCESIBILIDAD
     --------------------------------------------------------- */
  const liveStatus = document.getElementById('live-status');

  function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    liveStatus.appendChild(toast);
    setTimeout(() => {
      toast.remove();
    }, 4200);
  }

  function getFocusableElements(container) {
    return Array.from(
      container.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')
    ).filter((el) => el.offsetParent !== null);
  }

  function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    state.lastFocusedElement = document.activeElement;
    state.activeModalId = modalId;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    const focusables = getFocusableElements(modal);
    if (focusables.length > 0) focusables[0].focus();
  }

  function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    modal.hidden = true;
    state.activeModalId = null;
    document.body.style.overflow = '';
    if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === 'function') {
      state.lastFocusedElement.focus();
    }
  }

  function initAccessibilityAndModals() {
    // Texto grande persistente
    const btnTextSize = document.getElementById('btn-text-size');
    const isLarge = loadStorage(STORAGE_KEYS.largeText, false);
    if (isLarge) {
      document.documentElement.classList.add('large-text');
      btnTextSize.setAttribute('aria-pressed', 'true');
    }

    btnTextSize.addEventListener('click', () => {
      const enabled = document.documentElement.classList.toggle('large-text');
      btnTextSize.setAttribute('aria-pressed', String(enabled));
      saveStorage(STORAGE_KEYS.largeText, enabled);
      showToast(enabled ? 'Tamaño de texto ampliado activado.' : 'Tamaño de texto estándar restaurado.');
    });

    // Cerrar modales con botón o clic fuera
    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => closeModal(btn.getAttribute('data-close-modal')));
    });

    document.querySelectorAll('.modal-overlay').forEach((overlay) => {
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeModal(overlay.id);
      });
    });

    // Tecla Escape y atrapamiento de foco (Focus Trap) en modales
    document.addEventListener('keydown', (e) => {
      if (!state.activeModalId) return;
      const modal = document.getElementById(state.activeModalId);
      if (!modal || modal.hidden) return;

      if (e.key === 'Escape') {
        closeModal(state.activeModalId);
        return;
      }

      if (e.key === 'Tab') {
        const focusables = getFocusableElements(modal);
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  /* ---------------------------------------------------------
     4. NAVEGACIÓN POR HASH (#buscar, #comparar, #aprendizaje)
     --------------------------------------------------------- */
  function initNavigation() {
    const menuToggle = document.getElementById('menu-toggle');
    const mainNav = document.getElementById('main-nav');
    const navLinks = document.querySelectorAll('.nav-link');

    menuToggle.addEventListener('click', () => {
      const open = mainNav.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.setAttribute('aria-label', open ? 'Cerrar menú de navegación' : 'Abrir menú de navegación');
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        if (mainNav.classList.contains('is-open')) {
          mainNav.classList.remove('is-open');
          menuToggle.setAttribute('aria-expanded', 'false');
        }
      });
    });

    function handleRouteChange() {
      const rawHash = window.location.hash.replace('#', '');
      const validRoutes = ['buscar', 'comparar', 'aprendizaje'];
      const route = validRoutes.includes(rawHash) ? rawHash : 'buscar';
      state.currentRoute = route;

      if (!validRoutes.includes(rawHash)) {
        window.history.replaceState(null, '', '#buscar');
      }

      document.querySelectorAll('.view-section').forEach((sec) => {
        const isCurrent = sec.id === route;
        sec.classList.toggle('is-visible', isCurrent);
        sec.hidden = !isCurrent;
      });

      navLinks.forEach((link) => {
        const active = link.getAttribute('data-route') === route;
        link.classList.toggle('is-active', active);
        if (active) {
          link.setAttribute('aria-current', 'page');
        } else {
          link.removeAttribute('aria-current');
        }
      });

      window.scrollTo({ top: 0, behavior: 'auto' });
    }

    window.addEventListener('hashchange', handleRouteChange);
    handleRouteChange();
  }

  /* ---------------------------------------------------------
     5. PANTALLA 1: BUSCAR EMPLEO, GUARDADAS, POSTULACIONES E IA
     --------------------------------------------------------- */
  function isJobApplied(jobId) {
    return state.appliedJobs.some((item) => item.jobId === jobId);
  }

  function isJobSaved(jobId) {
    return state.savedJobIds.includes(jobId);
  }

  function getFilteredJobs() {
    const keyword = document.getElementById('search-keyword').value.trim().toLowerCase();
    const area = document.getElementById('filter-area').value;
    const modality = document.getElementById('filter-modality').value;
    const location = document.getElementById('filter-location').value;
    const experience = document.getElementById('filter-experience').value;

    return ENTRY_JOBS.filter((job) => {
      const matchKeyword = !keyword ||
        job.title.toLowerCase().includes(keyword) ||
        job.company.toLowerCase().includes(keyword) ||
        job.skills.some((s) => s.toLowerCase().includes(keyword));
      const matchArea = !area || job.area === area;
      const matchModality = !modality || job.modality === modality;
      const matchLocation = !location || job.location === location;
      const matchExp = !experience || job.experience === experience;
      return matchKeyword && matchArea && matchModality && matchLocation && matchExp;
    });
  }

  function renderJobCard(job) {
    const saved = isJobSaved(job.id);
    const applied = isJobApplied(job.id);
    const remaining = daysUntil(job.deadline);
    const urgentTag = remaining <= 5
      ? `<span class="tag tag-warning">Próxima a vencer (${formatDaysLabel(remaining)})</span>`
      : '';

    return `
      <article class="job-card" data-job-id="${job.id}">
        <div class="job-card-top">
          <div>
            <h3 class="job-title">${job.title}</h3>
            <p class="job-company">${job.company}</p>
          </div>
          <span class="job-salary">${job.salary} / mes</span>
        </div>

        <div class="job-meta">
          <span class="tag">${job.area}</span>
          <span class="tag tag-teal">${job.modality}</span>
          <span class="tag">${job.location}</span>
          <span class="tag">Experiencia: ${job.experience}</span>
        </div>

        <div class="job-req-grid">
          <div>
            <h4>Requisitos obligatorios</h4>
            <ul class="clean-list">
              ${job.mandatory.slice(0, 2).map((req) => `<li>${req}</li>`).join('')}
            </ul>
          </div>
          <div>
            <h4>Requisitos deseables</h4>
            <ul class="clean-list">
              ${job.desirable.map((req) => `<li>${req}</li>`).join('')}
            </ul>
          </div>
        </div>

        <div class="job-card-footer">
          <div class="deadline-text">
            <span>Fecha límite: <strong>${formatDatePE(job.deadline)}</strong></span>
            ${urgentTag}
          </div>
          <div class="card-actions">
            <button type="button" class="btn btn-outline btn-sm" data-action="details" data-id="${job.id}">Ver detalles</button>
            <button type="button" class="btn ${saved ? 'btn-saved' : 'btn-outline'} btn-sm" data-action="save" data-id="${job.id}" aria-pressed="${saved}">
              ${saved ? 'Guardada' : 'Guardar'}
            </button>
            <button type="button" class="btn ${applied ? 'btn-applied' : 'btn-primary'} btn-sm" data-action="apply" data-id="${job.id}" ${applied ? 'disabled' : ''}>
              ${applied ? 'Postulación enviada' : 'Postular'}
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function renderJobsList() {
    const filtered = getFilteredJobs();
    const container = document.getElementById('jobs-list');
    const countEl = document.getElementById('results-count');
    const badgeEl = document.getElementById('badge-ofertas');

    countEl.textContent = `Mostrando ${filtered.length} de ${ENTRY_JOBS.length} ofertas encontradas`;
    badgeEl.textContent = String(filtered.length);

    if (filtered.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <h3>No encontramos ofertas con esos filtros</h3>
          <p>Prueba quitando algún filtro o cambiando las palabras de búsqueda.</p>
          <button type="button" class="btn btn-outline btn-sm" id="btn-empty-reset">Limpiar filtros</button>
        </div>
      `;
      const resetBtn = document.getElementById('btn-empty-reset');
      if (resetBtn) resetBtn.addEventListener('click', clearJobFilters);
      return;
    }

    container.innerHTML = filtered.map(renderJobCard).join('');
  }

  function renderSavedJobs() {
    const container = document.getElementById('saved-jobs-list');
    const summaryEl = document.getElementById('saved-summary');
    const badgeEl = document.getElementById('badge-guardadas');

    const savedJobs = ENTRY_JOBS.filter((j) => state.savedJobIds.includes(j.id));
    badgeEl.textContent = String(savedJobs.length);
    summaryEl.textContent = `${savedJobs.length} ${savedJobs.length === 1 ? 'oferta guardada' : 'ofertas guardadas'}`;

    if (savedJobs.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <h3>Aún no tienes ofertas guardadas</h3>
          <p>Guarda las convocatorias que te interesen para revisar sus fechas límite y postular después.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = savedJobs.map((job) => {
      const remaining = daysUntil(job.deadline);
      const applied = isJobApplied(job.id);
      const urgent = remaining <= 5
        ? `<span class="tag tag-warning">Próxima a vencer (${formatDaysLabel(remaining)})</span>`
        : `<span class="tag">Vence en ${formatDaysLabel(remaining)}</span>`;

      return `
        <article class="job-card">
          <div class="job-card-top">
            <div>
              <h3 class="job-title">${job.title}</h3>
              <p class="job-company">${job.company} · ${job.location} · ${job.modality}</p>
            </div>
            <span class="job-salary">${job.salary} / mes</span>
          </div>
          <div class="job-card-footer">
            <div class="deadline-text">
              <span>Vencimiento: <strong>${formatDatePE(job.deadline)}</strong></span>
              ${urgent}
            </div>
            <div class="card-actions">
              <button type="button" class="btn btn-outline btn-sm" data-action="remove-saved" data-id="${job.id}">Eliminar</button>
              <button type="button" class="btn ${applied ? 'btn-applied' : 'btn-primary'} btn-sm" data-action="apply" data-id="${job.id}" ${applied ? 'disabled' : ''}>
                ${applied ? 'Postulación enviada' : 'Postular ahora'}
              </button>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  function renderAppliedJobs() {
    const container = document.getElementById('applied-jobs-list');
    const badgeEl = document.getElementById('badge-postulaciones');
    badgeEl.textContent = String(state.appliedJobs.length);

    if (state.appliedJobs.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <h3>Todavía no has enviado postulaciones</h3>
          <p>Cuando postules a una oferta, aparecerá aquí con su fecha de envío y estado para tu tranquilidad.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = state.appliedJobs.map((app) => `
      <article class="job-card">
        <div class="job-card-top">
          <div>
            <h3 class="job-title">${app.jobTitle}</h3>
            <p class="job-company">${app.company}</p>
          </div>
          <span class="tag tag-teal">${app.status}</span>
        </div>
        <p class="muted-text">
          Fecha de postulación: <strong>${app.date}</strong> · Postulante: ${app.applicantName} · Documento: ${app.cvName}
        </p>
      </article>
    `).join('');
  }

  function openJobDetailsModal(jobId) {
    const job = ENTRY_JOBS.find((j) => j.id === jobId);
    if (!job) return;

    document.getElementById('detail-modal-title').textContent = job.title;
    document.getElementById('detail-modal-body').innerHTML = `
      <div class="apply-job-banner">
        <strong>${job.company}</strong> · ${job.location} · ${job.modality} · <strong>${job.salary} / mes</strong>
      </div>
      <p>${job.description}</p>
      <div>
        <h3>Requisitos obligatorios</h3>
        <ul class="clean-list">${job.mandatory.map((r) => `<li>${r}</li>`).join('')}</ul>
      </div>
      <div>
        <h3>Requisitos deseables</h3>
        <ul class="clean-list">${job.desirable.map((r) => `<li>${r}</li>`).join('')}</ul>
      </div>
      <p class="muted-text"><strong>Experiencia requerida:</strong> ${job.experience} · <strong>Fecha límite:</strong> ${formatDatePE(job.deadline)}</p>
    `;
    openModal('detail-modal');
  }

  function toggleSaveJob(jobId) {
    const idx = state.savedJobIds.indexOf(jobId);
    if (idx >= 0) {
      state.savedJobIds.splice(idx, 1);
      showToast('Oferta eliminada de Mis guardadas.');
    } else {
      state.savedJobIds.push(jobId);
      showToast('Oferta guardada en Mis guardadas.');
    }
    saveStorage(STORAGE_KEYS.savedJobs, state.savedJobIds);
    renderJobsList();
    renderSavedJobs();
  }

  function openApplyModal(jobId) {
    if (isJobApplied(jobId)) {
      showToast('Ya enviaste una postulación para esta oferta.');
      return;
    }
    const job = ENTRY_JOBS.find((j) => j.id === jobId);
    if (!job) return;

    state.applyingJobId = jobId;
    state.pendingApplication = null;

    document.getElementById('apply-modal-title').textContent = `Postular: ${job.title}`;
    document.getElementById('apply-job-summary').innerHTML = `
      <strong>${job.title}</strong> en <strong>${job.company}</strong> (${job.modality} · ${job.salary})
    `;
    document.getElementById('apply-mandatory-list').innerHTML = job.mandatory.map((r) => `<li>${r}</li>`).join('');
    document.getElementById('apply-privacy-text').textContent = job.privacyReceiver;

    const form = document.getElementById('apply-form');
    form.reset();
    form.hidden = false;
    document.getElementById('apply-review-step').hidden = true;
    ['error-applicant-name', 'error-applicant-email', 'error-applicant-cv', 'error-applicant-confirm'].forEach((id) => {
      document.getElementById(id).textContent = '';
    });

    openModal('apply-modal');
  }

  function initApplyModalEvents() {
    const form = document.getElementById('apply-form');
    const reviewStep = document.getElementById('apply-review-step');

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('applicant-name').value.trim();
      const email = document.getElementById('applicant-email').value.trim();
      const cv = document.getElementById('applicant-cv').value;
      const confirmed = document.getElementById('applicant-confirm').checked;

      let valid = true;
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      document.getElementById('error-applicant-name').textContent = name.length >= 3 ? '' : 'Ingresa tu nombre completo (mínimo 3 caracteres).';
      if (name.length < 3) valid = false;

      document.getElementById('error-applicant-email').textContent = emailRegex.test(email) ? '' : 'Ingresa un correo electrónico válido.';
      if (!emailRegex.test(email)) valid = false;

      document.getElementById('error-applicant-cv').textContent = cv ? '' : 'Selecciona un currículum de demostración.';
      if (!cv) valid = false;

      document.getElementById('error-applicant-confirm').textContent = confirmed ? '' : 'Debes confirmar que revisaste los requisitos y autorizas la simulación.';
      if (!confirmed) valid = false;

      if (!valid) return;

      const job = ENTRY_JOBS.find((j) => j.id === state.applyingJobId);
      state.pendingApplication = {
        jobId: job.id,
        jobTitle: job.title,
        company: job.company,
        applicantName: name,
        applicantEmail: email,
        cvName: cv,
        date: new Date().toLocaleDateString('es-PE'),
        status: 'Postulación enviada'
      };

      document.getElementById('apply-review-summary').innerHTML = `
        <dt>Puesto y empresa</dt>
        <dd>${job.title} — ${job.company}</dd>
        <dt>Nombre completo</dt>
        <dd>${name}</dd>
        <dt>Correo electrónico</dt>
        <dd>${email}</dd>
        <dt>Currículum adjunto (simulado)</dt>
        <dd>${cv}</dd>
      `;

      form.hidden = true;
      reviewStep.hidden = false;
      document.getElementById('btn-apply-confirm').focus();
    });

    document.getElementById('btn-apply-back').addEventListener('click', () => {
      reviewStep.hidden = true;
      form.hidden = false;
      document.getElementById('applicant-name').focus();
    });

    document.getElementById('btn-apply-confirm').addEventListener('click', () => {
      if (!state.pendingApplication) return;
      if (isJobApplied(state.pendingApplication.jobId)) {
        closeModal('apply-modal');
        return;
      }

      state.appliedJobs.unshift(state.pendingApplication);
      saveStorage(STORAGE_KEYS.appliedJobs, state.appliedJobs);
      closeModal('apply-modal');
      renderJobsList();
      renderSavedJobs();
      renderAppliedJobs();
      renderAiJobRecommendations();
      showToast(`Postulación enviada a ${state.pendingApplication.company}. Registrada en Mis postulaciones.`);
    });
  }

  function clearJobFilters() {
    document.getElementById('search-keyword').value = '';
    document.getElementById('filter-area').value = '';
    document.getElementById('filter-modality').value = '';
    document.getElementById('filter-location').value = '';
    document.getElementById('filter-experience').value = '';
    renderJobsList();
    showToast('Filtros restablecidos.');
  }

  function switchSearchTab(tabName) {
    state.activeTab = tabName;
    const tabs = [
      { key: 'ofertas', tabId: 'tab-ofertas', panelId: 'panel-ofertas' },
      { key: 'guardadas', tabId: 'tab-guardadas', panelId: 'panel-guardadas' },
      { key: 'postulaciones', tabId: 'tab-postulaciones', panelId: 'panel-postulaciones' }
    ];

    tabs.forEach((t) => {
      const active = t.key === tabName;
      const tabEl = document.getElementById(t.tabId);
      const panelEl = document.getElementById(t.panelId);
      tabEl.classList.toggle('is-active', active);
      tabEl.setAttribute('aria-selected', String(active));
      panelEl.classList.toggle('is-active', active);
      panelEl.hidden = !active;
    });
  }

  // IA Simulada 1: Recomendador de oportunidades
  function renderAiPrefsControls() {
    const interestsGroup = document.getElementById('ai-interests-group');
    const skillsGroup = document.getElementById('ai-skills-group');
    const modalitySelect = document.getElementById('ai-modality-pref');

    interestsGroup.innerHTML = AI_INTEREST_OPTIONS.map((item) => {
      const checked = state.aiPrefs.interests.includes(item) ? 'checked' : '';
      const id = `ai-int-${item.replace(/\s+/g, '-')}`;
      return `
        <div class="chip-option">
          <input type="checkbox" id="${id}" value="${item}" data-pref="interests" ${checked}>
          <label for="${id}">${item}</label>
        </div>
      `;
    }).join('');

    skillsGroup.innerHTML = AI_SKILL_OPTIONS.map((item) => {
      const checked = state.aiPrefs.skills.includes(item) ? 'checked' : '';
      const id = `ai-sk-${item.replace(/[^a-zA-Z0-9]/g, '-')}`;
      return `
        <div class="chip-option">
          <input type="checkbox" id="${id}" value="${item}" data-pref="skills" ${checked}>
          <label for="${id}">${item}</label>
        </div>
      `;
    }).join('');

    modalitySelect.value = state.aiPrefs.modality;
    document.getElementById('ai-prefs-editor').hidden = !state.showAiPrefs;
  }

  function renderAiJobRecommendations() {
    const output = document.getElementById('ai-rec-output');

    const scored = ENTRY_JOBS
      .filter((job) => !state.dismissedRecIds.includes(job.id))
      .map((job) => {
        let score = 0;
        const reasons = [];
        const matchedSkills = job.skills.filter((s) => state.aiPrefs.skills.includes(s));

        if (state.aiPrefs.interests.includes(job.area)) {
          score += 40;
          reasons.push(`coincide con tu interés en ${job.area}`);
        }
        if (matchedSkills.length > 0) {
          score += matchedSkills.length * 25;
          reasons.push(`aprovecha tus habilidades en ${matchedSkills.join(', ')}`);
        }
        if (state.aiPrefs.modality !== 'Cualquiera' && job.modality === state.aiPrefs.modality) {
          score += 20;
          reasons.push(`ofrece la modalidad ${job.modality.toLowerCase()} que prefieres`);
        }

        return { job, score, matchedSkills, reasons };
      })
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score);

    if (scored.length === 0) {
      output.innerHTML = `
        <div class="ai-rec-card">
          <p class="muted-text">No hay recomendaciones activas con tus preferencias actuales o descartaste las sugerencias.</p>
          <button type="button" class="btn btn-outline btn-sm" id="btn-ai-restore-recs">Restaurar sugerencias</button>
        </div>
      `;
      const restoreBtn = document.getElementById('btn-ai-restore-recs');
      if (restoreBtn) {
        restoreBtn.addEventListener('click', () => {
          state.dismissedRecIds = [];
          renderAiJobRecommendations();
        });
      }
      return;
    }

    const top = scored.slice(0, 2);
    output.innerHTML = top.map((item) => {
      const applied = isJobApplied(item.job.id);
      const motiveText = item.reasons.length > 0
        ? `Te sugerimos este puesto porque ${item.reasons.join(' y ')}.`
        : 'Compatible con tu perfil inicial.';

      return `
        <div class="ai-rec-card" data-rec-id="${item.job.id}">
          <h3>${item.job.title}</h3>
          <p class="muted-text">${item.job.company} · ${item.job.modality} · ${item.job.salary}</p>
          <p>${motiveText}</p>
          <p class="muted-text"><strong>Habilidades coincidentes:</strong> ${item.matchedSkills.length ? item.matchedSkills.join(', ') : 'Ajustable según formación'}</p>
          <div class="ai-explanation-box" id="explain-${item.job.id}" hidden>
            <strong>Criterios aplicados (reglas locales):</strong> Interés en ${item.job.area} (${state.aiPrefs.interests.includes(item.job.area) ? 'Sí' : 'No'}), ${item.matchedSkills.length} habilidad(es) coincidente(s) y modalidad ${item.job.modality}.
          </div>
          <div class="card-actions" style="margin-top: 10px;">
            <button type="button" class="btn btn-outline btn-sm" data-ai-action="explain" data-id="${item.job.id}">¿Por qué esta recomendación?</button>
            <button type="button" class="btn btn-ghost btn-sm" data-ai-action="dismiss" data-id="${item.job.id}">Descartar</button>
            <button type="button" class="btn ${applied ? 'btn-applied' : 'btn-primary'} btn-sm" data-action="apply" data-id="${item.job.id}" ${applied ? 'disabled' : ''}>
              ${applied ? 'Postulación enviada' : 'Postular'}
            </button>
          </div>
        </div>
      `;
    }).join('');
  }

  function initScreen1() {
    renderJobsList();
    renderSavedJobs();
    renderAppliedJobs();
    renderAiPrefsControls();
    renderAiJobRecommendations();
    initApplyModalEvents();

    // Búsqueda y filtros
    document.getElementById('job-search-form').addEventListener('submit', (e) => {
      e.preventDefault();
      switchSearchTab('ofertas');
      renderJobsList();
    });

    document.getElementById('search-keyword').addEventListener('search', () => {
      switchSearchTab('ofertas');
      renderJobsList();
    });

    ['filter-area', 'filter-modality', 'filter-location', 'filter-experience'].forEach((id) => {
      document.getElementById(id).addEventListener('change', () => {
        switchSearchTab('ofertas');
        renderJobsList();
      });
    });

    document.getElementById('btn-clear-filters').addEventListener('click', clearJobFilters);

    // Pestañas
    document.getElementById('tab-ofertas').addEventListener('click', () => switchSearchTab('ofertas'));
    document.getElementById('tab-guardadas').addEventListener('click', () => switchSearchTab('guardadas'));
    document.getElementById('tab-postulaciones').addEventListener('click', () => switchSearchTab('postulaciones'));

    // Delegación de eventos en tarjetas de Pantalla 1 y panel IA
    document.getElementById('buscar').addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-action], button[data-ai-action]');
      if (!btn) return;

      const action = btn.getAttribute('data-action');
      const aiAction = btn.getAttribute('data-ai-action');
      const id = btn.getAttribute('data-id');

      if (action === 'details') openJobDetailsModal(id);
      if (action === 'save' || action === 'remove-saved') toggleSaveJob(id);
      if (action === 'apply') openApplyModal(id);

      if (aiAction === 'explain') {
        const box = document.getElementById(`explain-${id}`);
        if (box) box.hidden = !box.hidden;
      }
      if (aiAction === 'dismiss') {
        state.dismissedRecIds.push(id);
        renderAiJobRecommendations();
        showToast('Recomendación descartada.');
      }
    });

    // Preferencias de IA
    document.getElementById('ai-prefs-editor').addEventListener('change', (e) => {
      const target = e.target;
      if (target.id === 'ai-modality-pref') {
        state.aiPrefs.modality = target.value;
      } else if (target.dataset.pref === 'interests') {
        const checked = Array.from(document.querySelectorAll('#ai-interests-group input:checked')).map((i) => i.value);
        state.aiPrefs.interests = checked;
      } else if (target.dataset.pref === 'skills') {
        const checked = Array.from(document.querySelectorAll('#ai-skills-group input:checked')).map((i) => i.value);
        state.aiPrefs.skills = checked;
      }
      saveStorage(STORAGE_KEYS.aiPrefs, state.aiPrefs);
      renderAiJobRecommendations();
    });

    document.getElementById('btn-ai-toggle-prefs').addEventListener('click', () => {
      state.showAiPrefs = !state.showAiPrefs;
      const editor = document.getElementById('ai-prefs-editor');
      editor.hidden = !state.showAiPrefs;
      document.getElementById('btn-ai-toggle-prefs').textContent = state.showAiPrefs ? 'Ocultar preferencias' : 'Modificar preferencias';
    });

    document.getElementById('btn-ai-see-all').addEventListener('click', () => {
      clearJobFilters();
      switchSearchTab('ofertas');
      document.getElementById('panel-ofertas').scrollIntoView({ behavior: 'smooth' });
    });
  }

  /* ---------------------------------------------------------
     6. PANTALLA 2: COMPARADOR, REQUISITOS, SEGUIMIENTO E IA
     --------------------------------------------------------- */
  function populateCompareSelects() {
    const selectA = document.getElementById('select-offer-a');
    const selectB = document.getElementById('select-offer-b');

    selectA.innerHTML = PRO_OFFERS.map((o) => `
      <option value="${o.id}" ${o.id === state.offerAId ? 'selected' : ''} ${o.id === state.offerBId ? 'disabled' : ''}>
        ${o.title} — ${o.company} (${o.salaryText})
      </option>
    `).join('');

    selectB.innerHTML = PRO_OFFERS.map((o) => `
      <option value="${o.id}" ${o.id === state.offerBId ? 'selected' : ''} ${o.id === state.offerAId ? 'disabled' : ''}>
        ${o.title} — ${o.company} (${o.salaryText})
      </option>
    `).join('');
  }

  function syncManualChoiceBanner() {
    if (
      state.manualChosenOfferId &&
      state.manualChosenOfferId !== state.offerAId &&
      state.manualChosenOfferId !== state.offerBId
    ) {
      state.manualChosenOfferId = null;
      const banner = document.getElementById('compare-choice-banner');
      banner.hidden = true;
      banner.textContent = '';
    }
  }

  function renderComparisonTable() {
    const offerA = PRO_OFFERS.find((o) => o.id === state.offerAId);
    const offerB = PRO_OFFERS.find((o) => o.id === state.offerBId);
    if (!offerA || !offerB) return;

    document.getElementById('th-offer-a').textContent = `Oferta A: ${offerA.title}`;
    document.getElementById('th-offer-b').textContent = `Oferta B: ${offerB.title}`;

    const rows = [
      { label: 'Nombre del puesto', a: offerA.title, b: offerB.title },
      { label: 'Empresa', a: offerA.company, b: offerB.company },
      {
        label: 'Remuneración mensual',
        a: offerA.salaryText,
        b: offerB.salaryText,
        winA: offerA.salary > offerB.salary,
        winB: offerB.salary > offerA.salary
      },
      {
        label: 'Modalidad de trabajo',
        a: offerA.modality,
        b: offerB.modality,
        winA: offerA.modality === 'Remota' && offerB.modality !== 'Remota',
        winB: offerB.modality === 'Remota' && offerA.modality !== 'Remota'
      },
      { label: 'Ubicación', a: offerA.location, b: offerB.location },
      { label: 'Beneficios', a: offerA.benefits, b: offerB.benefits },
      { label: 'Experiencia requerida', a: offerA.experience, b: offerB.experience },
      { label: 'Crecimiento profesional', a: offerA.growth, b: offerB.growth }
    ];

    const tbody = document.getElementById('comparison-tbody');
    tbody.innerHTML = rows.map((row) => `
      <tr>
        <th scope="row">${row.label}</th>
        <td data-offer-label="Oferta A (${offerA.title})" class="${row.winA ? 'is-highlight' : ''}">${row.a}</td>
        <td data-offer-label="Oferta B (${offerB.title})" class="${row.winB ? 'is-highlight' : ''}">${row.b}</td>
      </tr>
    `).join('');
  }

  function openOfferRequirementsModal(offerId) {
    const offer = PRO_OFFERS.find((o) => o.id === offerId);
    if (!offer) return;
    const req = offer.requirements;

    document.getElementById('detail-modal-title').textContent = `Requisitos: ${offer.title}`;
    document.getElementById('detail-modal-body').innerHTML = `
      <div class="apply-job-banner">
        <strong>${offer.company}</strong> · ${offer.salaryText} · ${offer.modality}
      </div>
      <div>
        <h3>Requisitos indispensables</h3>
        <ul class="clean-list">${req.mandatory.map((r) => `<li>${r}</li>`).join('')}</ul>
      </div>
      <div>
        <h3>Requisitos deseables</h3>
        <ul class="clean-list">${req.desirable.map((r) => `<li>${r}</li>`).join('')}</ul>
      </div>
      <p><strong>Experiencia mínima:</strong> ${req.minExperience}<br>
         <strong>Formación académica:</strong> ${req.education}<br>
         <strong>Competencias técnicas:</strong> ${req.technical.join(', ')}</p>
      <div class="glossary-box">
        <h3>Explicación sencilla de términos técnicos</h3>
        <dl>
          ${req.glossary.map((g) => `<dt>${g.term}</dt><dd>${g.meaning}</dd>`).join('')}
        </dl>
      </div>
    `;
    openModal('detail-modal');
  }

  // IA Simulada 2: Asistente de comparación laboral
  function renderAiComparison() {
    const output = document.getElementById('ai-compare-output');
    const offerA = PRO_OFFERS.find((o) => o.id === state.offerAId);
    const offerB = PRO_OFFERS.find((o) => o.id === state.offerBId);
    if (!offerA || !offerB) return;

    if (state.compareDismissed) {
      output.innerHTML = `
        <div class="ai-rec-card">
          <p class="muted-text">Sugerencia descartada. Puedes comparar libremente en la tabla o restaurar el análisis cuando quieras.</p>
          <button type="button" class="btn btn-outline btn-sm" id="btn-compare-restore">Mostrar sugerencia nuevamente</button>
        </div>
      `;
      document.getElementById('btn-compare-restore').addEventListener('click', () => {
        state.compareDismissed = false;
        renderAiComparison();
      });
      return;
    }

    let summary = '';
    let explanation = '';

    switch (state.comparePriority) {
      case 'remuneracion': {
        const diff = Math.abs(offerA.salary - offerB.salary);
        if (offerA.salary > offerB.salary) {
          summary = `Te recomendamos la Oferta A (${offerA.title}) porque ofrece S/ ${diff.toLocaleString('es-PE')} adicionales de remuneración mensual respecto a la Oferta B.`;
        } else if (offerB.salary > offerA.salary) {
          summary = `Te recomendamos la Oferta B (${offerB.title}) porque ofrece S/ ${diff.toLocaleString('es-PE')} adicionales de remuneración mensual respecto a la Oferta A.`;
        } else {
          summary = 'Ambas ofertas presentan la misma remuneración mensual. Te sugerimos evaluar beneficios o modalidad para desempatar.';
        }
        explanation = `Comparación directa: Oferta A (${offerA.salaryText}) vs. Oferta B (${offerB.salaryText}).`;
        break;
      }
      case 'remoto': {
        if (offerA.modalityScore > offerB.modalityScore) {
          summary = `Te recomendamos la Oferta A (${offerA.title}) porque su modalidad ${offerA.modality.toLowerCase()} brinda mayor flexibilidad que la modalidad ${offerB.modality.toLowerCase()} de la Oferta B.`;
        } else if (offerB.modalityScore > offerA.modalityScore) {
          summary = `Te recomendamos la Oferta B (${offerB.title}) porque su modalidad ${offerB.modality.toLowerCase()} brinda mayor flexibilidad que la modalidad ${offerA.modality.toLowerCase()} de la Oferta A.`;
        } else {
          summary = `Empate en modalidad: ambas ofertas son ${offerA.modality.toLowerCase()}. Puedes revisar remuneración o crecimiento para decidir.`;
        }
        explanation = `Prioridad en trabajo remoto: Remota > Híbrida > Presencial. Oferta A: ${offerA.modality} · Oferta B: ${offerB.modality}.`;
        break;
      }
      case 'beneficios': {
        if (offerA.benefitsScore > offerB.benefitsScore) {
          summary = `Te recomendamos la Oferta A (${offerA.title}) por su paquete de beneficios más completo: ${offerA.benefits}.`;
        } else if (offerB.benefitsScore > offerA.benefitsScore) {
          summary = `Te recomendamos la Oferta B (${offerB.title}) por su paquete de beneficios más completo: ${offerB.benefits}.`;
        } else {
          summary = 'Ambas ofertas ofrecen beneficios equivalentes en alcance. Revisa cuál se ajusta mejor a tu situación personal.';
        }
        explanation = `Beneficios A: ${offerA.benefits}. Beneficios B: ${offerB.benefits}.`;
        break;
      }
      case 'crecimiento': {
        if (offerA.growthScore > offerB.growthScore) {
          summary = `Te recomendamos la Oferta A (${offerA.title}) porque plantea una proyección más estructurada: ${offerA.growth}.`;
        } else if (offerB.growthScore > offerA.growthScore) {
          summary = `Te recomendamos la Oferta B (${offerB.title}) porque plantea una proyección más estructurada: ${offerB.growth}.`;
        } else {
          summary = 'Empate en crecimiento profesional: ambas incluyen planes claros de desarrollo. Revisa cuál se alinea con tu meta a 1 año.';
        }
        explanation = `Crecimiento A: ${offerA.growth}. Crecimiento B: ${offerB.growth}.`;
        break;
      }
      case 'cercania': {
        if (offerA.proximityScore > offerB.proximityScore) {
          summary = `Te recomendamos la Oferta A (${offerA.title}) por menor desplazamiento (${offerA.location}, modalidad ${offerA.modality}).`;
        } else if (offerB.proximityScore > offerA.proximityScore) {
          summary = `Te recomendamos la Oferta B (${offerB.title}) por menor desplazamiento (${offerB.location}, modalidad ${offerB.modality}).`;
        } else {
          summary = `Empate en ubicación y accesibilidad: Oferta A (${offerA.location}) y Oferta B (${offerB.location}) ofrecen condiciones similares.`;
        }
        explanation = `Se evalúa ubicación y necesidad de traslado: Oferta A (${offerA.location} · ${offerA.modality}) vs. Oferta B (${offerB.location} · ${offerB.modality}).`;
        break;
      }
    }

    output.innerHTML = `
      <div class="ai-rec-card">
        <p><strong>${summary}</strong></p>
        <div class="ai-explanation-box" ${state.compareShowExplain ? '' : 'hidden'}>
          <strong>Cómo se calculó (reglas locales):</strong> ${explanation}
        </div>
      </div>
    `;
  }

  function renderTrackingSection() {
    const container = document.getElementById('tracking-list');
    container.innerHTML = TRACKING_PROCESSES.map((proc) => `
      <article class="tracking-card">
        <div class="tracking-header">
          <div>
            <h3>${proc.role}</h3>
            <p class="job-company">${proc.company}</p>
          </div>
          <span class="tag tag-teal">${proc.status}</span>
        </div>

        <ol class="stepper" aria-label="Progreso de postulación en ${proc.company}">
          ${TRACKING_STAGES.map((stage, idx) => {
            const cls = idx < proc.stageIndex ? 'is-done' : (idx === proc.stageIndex ? 'is-current' : '');
            return `
              <li class="stepper-item ${cls}">
                <span class="stepper-dot" aria-hidden="true">${idx + 1}</span>
                <span>${stage}</span>
              </li>
            `;
          }).join('')}
        </ol>

        <div class="tracking-meta">
          <span><strong>Postulación:</strong> ${proc.appliedDate} · <strong>Última actualización:</strong> ${proc.lastUpdate}</span>
          <span><strong>Siguiente paso:</strong> ${proc.nextStep}</span>
        </div>

        <button type="button" class="btn btn-outline btn-sm" data-track-detail="${proc.id}">Consultar detalle del proceso</button>
      </article>
    `).join('');
  }

  function initScreen2() {
    populateCompareSelects();
    renderComparisonTable();
    renderAiComparison();
    renderTrackingSection();

    document.getElementById('select-offer-a').addEventListener('change', (e) => {
      if (e.target.value === state.offerBId) {
        showToast('Selecciona dos ofertas diferentes para comparar.');
        populateCompareSelects();
        return;
      }
      state.offerAId = e.target.value;
      state.compareDismissed = false;
      syncManualChoiceBanner();
      populateCompareSelects();
      renderComparisonTable();
      renderAiComparison();
    });

    document.getElementById('select-offer-b').addEventListener('change', (e) => {
      if (e.target.value === state.offerAId) {
        showToast('Selecciona dos ofertas diferentes para comparar.');
        populateCompareSelects();
        return;
      }
      state.offerBId = e.target.value;
      state.compareDismissed = false;
      syncManualChoiceBanner();
      populateCompareSelects();
      renderComparisonTable();
      renderAiComparison();
    });

    document.getElementById('btn-req-a').addEventListener('click', () => openOfferRequirementsModal(state.offerAId));
    document.getElementById('btn-req-b').addEventListener('click', () => openOfferRequirementsModal(state.offerBId));

    document.getElementById('compare-priority').addEventListener('change', (e) => {
      state.comparePriority = e.target.value;
      state.compareDismissed = false;
      renderAiComparison();
    });

    document.getElementById('btn-change-priority').addEventListener('click', () => {
      const sel = document.getElementById('compare-priority');
      sel.focus();
    });

    document.getElementById('btn-compare-explain').addEventListener('click', () => {
      state.compareShowExplain = !state.compareShowExplain;
      renderAiComparison();
    });

    document.getElementById('btn-compare-dismiss').addEventListener('click', () => {
      state.compareDismissed = true;
      renderAiComparison();
      showToast('Sugerencia del asistente descartada.');
    });

    function selectManualOffer(offerId, label) {
      const offer = PRO_OFFERS.find((o) => o.id === offerId);
      if (!offer) return;
      state.manualChosenOfferId = offerId;
      const banner = document.getElementById('compare-choice-banner');
      banner.hidden = false;
      banner.textContent = `Tu elección actual: ${label} — ${offer.title} en ${offer.company} (${offer.salaryText}, ${offer.modality}). Puedes cambiar esta selección en cualquier momento.`;
      showToast(`Elegiste manualmente ${offer.title}.`);
    }

    document.getElementById('btn-choose-a').addEventListener('click', () => selectManualOffer(state.offerAId, 'Oferta A'));
    document.getElementById('btn-choose-b').addEventListener('click', () => selectManualOffer(state.offerBId, 'Oferta B'));

    document.getElementById('tracking-list').addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-track-detail]');
      if (!btn) return;
      const proc = TRACKING_PROCESSES.find((p) => p.id === btn.getAttribute('data-track-detail'));
      if (!proc) return;

      document.getElementById('detail-modal-title').textContent = `Detalle del proceso: ${proc.role}`;
      document.getElementById('detail-modal-body').innerHTML = `
        <div class="apply-job-banner">
          <strong>${proc.company}</strong> · Estado actual: <strong>${proc.status}</strong>
        </div>
        <p><strong>Siguiente paso:</strong> ${proc.nextStep}</p>
        <div>
          <h3>Historial de actualizaciones</h3>
          <ul class="clean-list">${proc.history.map((h) => `<li>${h}</li>`).join('')}</ul>
        </div>
      `;
      openModal('detail-modal');
    });
  }

  /* ---------------------------------------------------------
     7. PANTALLA 3: CAMBIAR DE SECTOR, BRECHAS, RUTAS E IA
     --------------------------------------------------------- */
  function calculateRoleMatch(role) {
    const acquired = role.requiredSkills.filter((s) => state.userSkills.includes(s));
    const pending = role.requiredSkills.filter((s) => !state.userSkills.includes(s));
    const percentage = Math.round((acquired.length / role.requiredSkills.length) * 100);
    return { acquired, pending, percentage };
  }

  function renderSkillsSelector() {
    const grid = document.getElementById('skills-checkbox-grid');
    grid.innerHTML = ALL_SKILLS.map((skill) => {
      const checked = state.userSkills.includes(skill) ? 'checked' : '';
      const id = `skill-chk-${skill.replace(/\s+/g, '-')}`;
      return `
        <div class="chip-option">
          <input type="checkbox" id="${id}" value="${skill}" ${checked}>
          <label for="${id}">${skill}</label>
        </div>
      `;
    }).join('');
  }

  function getFilteredTargetRoles() {
    return TARGET_ROLES.filter((r) => !state.selectedSector || r.sector === state.selectedSector);
  }

  function renderRolesAndGap() {
    const roles = getFilteredTargetRoles();
    if (!roles.some((r) => r.id === state.selectedTargetRoleId) && roles.length > 0) {
      state.selectedTargetRoleId = roles[0].id;
    }

    const selectEl = document.getElementById('select-target-role');
    selectEl.innerHTML = roles.map((r) => `
      <option value="${r.id}" ${r.id === state.selectedTargetRoleId ? 'selected' : ''}>${r.title} (${r.sector})</option>
    `).join('');

    const miniGrid = document.getElementById('compatible-roles-list');
    miniGrid.innerHTML = roles.map((role) => {
      const match = calculateRoleMatch(role);
      const selected = role.id === state.selectedTargetRoleId;
      return `
        <button type="button" class="role-mini-card ${selected ? 'is-selected' : ''}" data-role-id="${role.id}" aria-pressed="${selected}">
          <span class="role-mini-title">${role.title}</span>
          <span class="role-mini-sector">${role.sector}</span>
          <span class="role-mini-match">${match.percentage}% de compatibilidad</span>
        </button>
      `;
    }).join('');

    const targetRole = TARGET_ROLES.find((r) => r.id === state.selectedTargetRoleId);
    if (!targetRole) return;

    const { acquired, pending, percentage } = calculateRoleMatch(targetRole);
    const gapPanel = document.getElementById('gap-analysis-panel');
    gapPanel.innerHTML = `
      <div class="gap-header">
        <div>
          <h3>Puesto objetivo: ${targetRole.title}</h3>
          <p class="muted-text" style="margin-bottom: 0;">${targetRole.description}</p>
        </div>
        <span class="gap-percent">${percentage}% de cumplimiento</span>
      </div>

      <div class="progress-track" role="progressbar" aria-valuenow="${percentage}" aria-valuemin="0" aria-valuemax="100" aria-label="Porcentaje de cumplimiento para ${targetRole.title}">
        <div class="progress-fill" style="width: ${percentage}%;"></div>
      </div>

      <p class="muted-text"><strong>Tus habilidades actuales seleccionadas:</strong> ${state.userSkills.length ? state.userSkills.join(', ') : 'Ninguna marcada aún'}</p>
      <p class="muted-text"><strong>Habilidades requeridas por el puesto (${targetRole.requiredSkills.length}):</strong> ${targetRole.requiredSkills.join(', ')}</p>

      <div class="gap-columns">
        <div class="gap-box">
          <h4>Competencias adquiridas (${acquired.length})</h4>
          <div class="job-meta" style="margin-bottom: 0;">
            ${acquired.length ? acquired.map((s) => `<span class="tag tag-teal">${s}</span>`).join('') : '<span class="muted-text">Aún no coinciden habilidades para este puesto.</span>'}
          </div>
        </div>
        <div class="gap-box">
          <h4>Competencias pendientes (${pending.length})</h4>
          <div class="job-meta" style="margin-bottom: 0;">
            ${pending.length ? pending.map((s) => `<span class="tag tag-warning">${s}</span>`).join('') : '<span class="tag tag-teal">¡Cumples todas las competencias requeridas!</span>'}
          </div>
        </div>
      </div>
    `;

    renderRecommendedCourses(pending, targetRole.title);
  }

  function renderRecommendedCourses(pendingSkills, roleTitle) {
    const container = document.getElementById('recommended-courses-list');
    const subtitle = document.getElementById('courses-subtitle');

    let courses = COURSES_CATALOG.filter((c) => pendingSkills.includes(c.skill));
    if (courses.length === 0) {
      subtitle.textContent = `Ya cubres las competencias base de ${roleTitle}. Te mostramos cursos complementarios para potenciar tu perfil.`;
      courses = COURSES_CATALOG.slice(0, 4);
    } else {
      subtitle.textContent = `Programas recomendados para cerrar tus brechas en: ${pendingSkills.join(', ')}.`;
    }

    container.innerHTML = courses.map((course) => {
      const inPath = state.learningPath.some((item) => item.id === course.id);
      return `
        <article class="course-card">
          <div>
            <h3>${course.title}</h3>
            <p class="course-inst">${course.institution}</p>
            <div class="job-meta">
              <span class="tag tag-teal">Desarrolla: ${course.skill}</span>
              <span class="tag">${course.duration}</span>
              <span class="tag">Nivel: ${course.level}</span>
              <span class="tag">${course.modality}</span>
            </div>
          </div>
          <div class="card-actions">
            <button type="button" class="btn btn-outline btn-sm" data-course-detail="${course.id}">Ver detalles</button>
            <button type="button" class="btn ${inPath ? 'btn-applied' : 'btn-primary'} btn-sm" data-course-add="${course.id}" ${inPath ? 'disabled' : ''}>
              ${inPath ? 'Añadido a tu ruta' : 'Añadir a mi ruta'}
            </button>
          </div>
        </article>
      `;
    }).join('');
  }

  function renderLearningPath() {
    const container = document.getElementById('my-learning-path-list');
    const total = state.learningPath.length;
    const completed = state.learningPath.filter((c) => c.completed).length;
    const pct = total > 0 ? Math.round((completed / total) * 100) : 0;

    document.getElementById('path-progress-text').textContent = `${completed} de ${total} cursos completados (${pct}%)`;
    const bar = document.getElementById('path-progress-bar');
    bar.setAttribute('aria-valuenow', String(pct));
    document.getElementById('path-progress-fill').style.width = `${pct}%`;

    if (total === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <p>Tu ruta de aprendizaje está vacía. Agrega cursos desde las recomendaciones para organizar tu avance.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = state.learningPath.map((item) => `
      <div class="path-item ${item.completed ? 'is-completed' : ''}">
        <div class="path-item-info">
          <input type="checkbox" id="path-chk-${item.id}" data-path-toggle="${item.id}" ${item.completed ? 'checked' : ''} aria-label="Marcar ${item.title} como completado">
          <div>
            <label for="path-chk-${item.id}" style="cursor: pointer;">${item.title}</label>
            <p class="muted-text" style="margin: 2px 0 0;">${item.institution} · Competencia: ${item.skill} · ${item.duration}</p>
          </div>
        </div>
        <button type="button" class="btn btn-outline btn-sm" data-path-remove="${item.id}">Eliminar</button>
      </div>
    `).join('');
  }

  function addCourseToPath(courseId, silentIfDuplicate) {
    if (state.learningPath.some((c) => c.id === courseId)) {
      if (!silentIfDuplicate) {
        showToast('Este curso ya se encuentra en Mi ruta de aprendizaje.');
      }
      return false;
    }
    const course = COURSES_CATALOG.find((c) => c.id === courseId);
    if (!course) return false;
    state.learningPath.push({ ...course, completed: false });
    saveStorage(STORAGE_KEYS.learningPath, state.learningPath);
    renderLearningPath();
    renderRolesAndGap();
    showToast(`"${course.title}" añadido a Mi ruta de aprendizaje.`);
    return true;
  }

  // IA Simulada 3: Orientador profesional
  function getBestCareerRecommendation() {
    const ranked = TARGET_ROLES.map((role) => ({
      role,
      match: calculateRoleMatch(role)
    })).sort((a, b) => b.match.percentage - a.match.percentage);

    const best = ranked[0];
    const suggestedCourse = best.match.pending.length > 0
      ? COURSES_CATALOG.find((c) => c.skill === best.match.pending[0])
      : null;

    return { best, suggestedCourse };
  }

  function renderAiCareerAdvisor() {
    const output = document.getElementById('ai-career-output');

    if (state.careerDismissed) {
      output.innerHTML = `
        <div class="ai-rec-card">
          <p class="muted-text">Sugerencia descartada. Puedes explorar manualmente cualquier puesto o restaurar al orientador.</p>
          <button type="button" class="btn btn-outline btn-sm" id="btn-career-restore">Mostrar recomendación nuevamente</button>
        </div>
      `;
      document.getElementById('btn-career-restore').addEventListener('click', () => {
        state.careerDismissed = false;
        renderAiCareerAdvisor();
      });
      return;
    }

    if (state.userSkills.length === 0) {
      output.innerHTML = `
        <div class="ai-rec-card">
          <p>Selecciona al menos una habilidad actual para identificar puestos compatibles y sugerirte cursos personalizados.</p>
        </div>
      `;
      return;
    }

    const { best, suggestedCourse } = getBestCareerRecommendation();
    const acquiredText = best.match.acquired.length ? best.match.acquired.join(' y ') : state.userSkills.slice(0, 2).join(' y ');
    let message = '';

    if (best.match.pending.length > 0) {
      message = `Gracias a tus conocimientos en ${acquiredText}, podrías desarrollarte como ${best.role.title} (${best.match.percentage}% de compatibilidad). Te recomendamos aprender ${best.match.pending.join(' y ')} para completar los requisitos del puesto.`;
    } else {
      message = `¡Excelente perfil! Con tus habilidades en ${acquiredText} cumples el 100% de las competencias clave para ${best.role.title}.`;
    }

    output.innerHTML = `
      <div class="ai-rec-card">
        <p><strong>${message}</strong></p>
        ${suggestedCourse ? `<p class="muted-text" style="margin-bottom: 0;">Curso sugerido: <strong>${suggestedCourse.title}</strong> (${suggestedCourse.institution})</p>` : ''}
        <div class="ai-explanation-box" ${state.careerShowExplain ? '' : 'hidden'}>
          <strong>Regla aplicada:</strong> Se compararon tus ${state.userSkills.length} habilidades seleccionadas con los 5 puestos objetivo. <strong>${best.role.title}</strong> obtuvo el mayor porcentaje de coincidencia (${best.match.acquired.length} de ${best.role.requiredSkills.length} competencias requeridas).
        </div>
      </div>
    `;
  }

  function initScreen3() {
    renderSkillsSelector();
    renderRolesAndGap();
    renderLearningPath();
    renderAiCareerAdvisor();

    // Cambio de habilidades
    document.getElementById('skills-checkbox-grid').addEventListener('change', () => {
      state.userSkills = Array.from(document.querySelectorAll('#skills-checkbox-grid input:checked')).map((i) => i.value);
      state.careerDismissed = false;
      saveStorage(STORAGE_KEYS.userSkills, state.userSkills);
      renderRolesAndGap();
      renderAiCareerAdvisor();
    });

    // Filtro de sector
    document.getElementById('sector-filter').addEventListener('change', (e) => {
      state.selectedSector = e.target.value;
      renderRolesAndGap();
    });

    // Selector de puesto objetivo (select y tarjetas)
    document.getElementById('select-target-role').addEventListener('change', (e) => {
      state.selectedTargetRoleId = e.target.value;
      renderRolesAndGap();
    });

    document.getElementById('compatible-roles-list').addEventListener('click', (e) => {
      const card = e.target.closest('button[data-role-id]');
      if (!card) return;
      state.selectedTargetRoleId = card.getAttribute('data-role-id');
      renderRolesAndGap();
    });

    // Acciones en cursos recomendados
    document.getElementById('recommended-courses-list').addEventListener('click', (e) => {
      const detailBtn = e.target.closest('button[data-course-detail]');
      if (detailBtn) {
        const course = COURSES_CATALOG.find((c) => c.id === detailBtn.getAttribute('data-course-detail'));
        if (!course) return;
        document.getElementById('detail-modal-title').textContent = course.title;
        document.getElementById('detail-modal-body').innerHTML = `
          <div class="apply-job-banner">
            <strong>${course.institution}</strong> · ${course.duration} · Nivel ${course.level} · ${course.modality}
          </div>
          <p><strong>Competencia que desarrolla:</strong> ${course.skill}</p>
          <p>${course.details}</p>
        `;
        openModal('detail-modal');
        return;
      }

      const addBtn = e.target.closest('button[data-course-add]');
      if (addBtn) {
        addCourseToPath(addBtn.getAttribute('data-course-add'), false);
      }
    });

    // Acciones en Mi ruta de aprendizaje
    document.getElementById('my-learning-path-list').addEventListener('change', (e) => {
      const chk = e.target.closest('input[data-path-toggle]');
      if (!chk) return;
      const id = chk.getAttribute('data-path-toggle');
      const item = state.learningPath.find((c) => c.id === id);
      if (item) {
        item.completed = chk.checked;
        saveStorage(STORAGE_KEYS.learningPath, state.learningPath);
        renderLearningPath();
        showToast(item.completed ? 'Curso marcado como completado.' : 'Curso marcado como pendiente.');
      }
    });

    document.getElementById('my-learning-path-list').addEventListener('click', (e) => {
      const remBtn = e.target.closest('button[data-path-remove]');
      if (!remBtn) return;
      const id = remBtn.getAttribute('data-path-remove');
      state.learningPath = state.learningPath.filter((c) => c.id !== id);
      saveStorage(STORAGE_KEYS.learningPath, state.learningPath);
      renderLearningPath();
      renderRolesAndGap();
      showToast('Curso eliminado de Mi ruta de aprendizaje.');
    });

    // Botones del Orientador IA
    document.getElementById('btn-career-explain').addEventListener('click', () => {
      state.careerShowExplain = !state.careerShowExplain;
      renderAiCareerAdvisor();
    });

    document.getElementById('btn-career-edit-skills').addEventListener('click', () => {
      document.getElementById('skills-selector-box').scrollIntoView({ behavior: 'smooth' });
    });

    document.getElementById('btn-career-explore').addEventListener('click', () => {
      const sel = document.getElementById('select-target-role');
      sel.scrollIntoView({ behavior: 'smooth' });
      sel.focus();
    });

    document.getElementById('btn-career-dismiss').addEventListener('click', () => {
      state.careerDismissed = true;
      renderAiCareerAdvisor();
      showToast('Sugerencia del orientador descartada.');
    });

    document.getElementById('btn-career-accept').addEventListener('click', () => {
      if (state.userSkills.length === 0) {
        showToast('Selecciona al menos una habilidad antes de aceptar una recomendación.');
        return;
      }
      const { best, suggestedCourse } = getBestCareerRecommendation();
      state.selectedSector = '';
      document.getElementById('sector-filter').value = '';
      state.selectedTargetRoleId = best.role.id;
      renderRolesAndGap();

      if (suggestedCourse) {
        const added = addCourseToPath(suggestedCourse.id, true);
        if (!added) {
          showToast(`Puesto objetivo actualizado a ${best.role.title}. El curso sugerido ya está en tu ruta.`);
        }
      } else {
        showToast(`Puesto objetivo actualizado a ${best.role.title}.`);
      }
    });
  }

  /* ---------------------------------------------------------
     8. INICIALIZACIÓN GLOBAL
     --------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', () => {
    initAccessibilityAndModals();
    initNavigation();
    initScreen1();
    initScreen2();
    initScreen3();
  });
})();