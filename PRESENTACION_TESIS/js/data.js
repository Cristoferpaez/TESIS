/* ============================================================
   DATA.JS — Datos reales de la tesis (hasta Capítulo II)
   y guion del presentador para Cristofer Damian Paez Paredes
   ============================================================ */

window.THESIS_DATA = {
  title: 'Actualización accesible · Portal Facultad de Ingenierías',
  targetMinutes: 15,

  sections: [
    { id: 'intro', label: 'Inicio', slides: ['portada', 'agenda'] },
    { id: 'problema', label: 'Problema', slides: ['motivacion', 'problematica', 'linea-base', 'pregunta-objetivos'] },
    { id: 'marco', label: 'Marco', slides: ['estado-del-arte', 'metodologia-iso'] },
    { id: 'practica', label: 'Implementación', slides: ['arquitectura-ia', 'alcance-practico', 'demo-visual', 'demo-voz-ciegos', 'cierre'] }
  ],

  slidesMeta: {
    'portada': {
      title: 'Portada',
      section: 'Inicio',
      optional: false,
      notes: 'Saludo al tribunal y tutora. Presentar el tema oficial sin modificarlo y aclarar que esta exposición cubre el avance consolidado hasta el Capítulo II, centrado en el portal de la Facultad de Ingenierías y el Asistente de Navegación Accesible por IA.'
    },
    'agenda': {
      title: 'Mapa de la exposición',
      section: 'Inicio',
      optional: false,
      notes: 'Mostrar brevemente el recorrido en 5 bloques: motivación rápida, problemática con línea base real, estado del arte (opcional), metodología ISO 9241-210 y el diagrama completo de implementación práctica (cómo se está haciendo y hasta dónde llega).'
    },
    'motivacion': {
      title: 'Motivación rápida',
      section: 'Problema',
      optional: false,
      notes: 'Bloque ágil (~30 segundos). Tres razones verificadas: más de 58.000 personas con discapacidad visual en Ecuador (~11,5 % CONADIS/MSP), la nueva Ley Orgánica de las Personas con Discapacidad (Registro Oficial N.° 73, julio 2025, Art. 74) junto con NTE INEN-ISO/IEC 40500 / RTE INEN 288, y devolver autonomía real sin depender de terceros.'
    },
    'problematica': {
      title: 'Problemática: lectura serial vs. IA (con audio)',
      section: 'Problema',
      optional: false,
      notes: 'Pulsa primero "Escuchar simulación NVDA convencional" para que el tribunal oiga la lectura lineal saturada; luego pulsa "Escuchar consulta con Asistente IA" para contrastar cómo la persona ciega obtiene en segundos una respuesta concisa y verificada.'
    },
    'linea-base': {
      title: 'Diagnóstico empírico (Lighthouse + NVDA)',
      section: 'Problema',
      optional: false,
      notes: 'Recorrer 2 o 3 pestañas de las 6 rutas auditadas el 30 nov. 2026 y hacer clic en la captura para ampliarla a pantalla completa. Recalcar que un 94,83 en Lighthouse solo cubre ~30–40 % de WCAG y oculta 37 incidencias exactas (24 contraste + 4 encabezados + 3 áreas táctiles + 6 footer__logo).'
    },
    'pregunta-objetivos': {
      title: 'Pregunta de investigación y objetivos',
      section: 'Problema',
      optional: false,
      notes: 'Leer la pregunta de investigación y resumir los 3 objetivos específicos. Destacar las 3 carreras del campus Quito (TI, Industrial y Eléctrica) y la muestra focalizada en personas ciegas.'
    },
    'estado-del-arte': {
      title: 'Estado del arte (Opcional)',
      section: 'Marco',
      optional: true,
      notes: 'Diapositiva opcional (ocultable desde Gestionar). Empezar por el panel izquierdo ("Qué aporta esta tesis") para dejar claro el diferencial, y luego respaldarlo brevemente con los antecedentes de la derecha (Ecuador, NVDA, Pradhan 2018 matizado y LLM 2023–2024).'
    },
    'metodologia-iso': {
      title: 'Ciclo iterativo ISO 9241-210 y protocolo (n = 5)',
      section: 'Marco',
      optional: false,
      notes: 'Recorrer visualmente el ciclo circular de ISO 9241-210 mostrando el estado real (Actividades 1 y 2 completadas, 3 en curso, 4 planificada para enero de 2027) y resumir el protocolo futuro: n = 5 personas ciegas, FENCE/Bienestar, consentimiento accesible, métricas de tiempo/pulsaciones/éxito y SUS (Bangor et al., 2009).'
    },
    'arquitectura-ia': {
      title: 'Arquitectura distribuida en 4 capas',
      section: 'Implementación',
      optional: false,
      notes: 'Recorrer de izquierda a derecha las 4 columnas (Usuario Ciego -> Frontend Astro/React -> Asistente IA Híbrido Nivel 1/Nivel 2 RAG -> Datos site.ts). Hacer clic en la columna de IA para detallar control de alucinaciones (T <= 0,2), privacidad LOPDP y costos reales.'
    },
    'alcance-practico': {
      title: 'Cómo se está haciendo y hasta dónde llega',
      section: 'Implementación',
      optional: false,
      notes: 'Explicar el flujo GitHub -> GitHub Actions -> dev-facultad.indoamericatech.com sin tocar producción. Mostrar el semáforo de qué está hecho hoy, qué se hace en diciembre y qué pasa a enero de 2027, junto con las exclusiones claras.'
    },
    'demo-visual': {
      title: 'Prueba en vivo: Asistente IA',
      section: 'Implementación',
      optional: false,
      notes: 'Mostrar primero la prueba en vivo del prototipo Nivel 1 del Asistente IA: haz clic en un botón rápido o escribe una consulta para ver la respuesta estructurada con enlace verificable y el espejo técnico aria-live, junto con la captura ampliable del widget integrado en dev-facultad.indoamericatech.com.'
    },
    'demo-voz-ciegos': {
      title: '¿Cómo lo usa una persona ciega? (Modo voz)',
      section: 'Implementación',
      optional: false,
      notes: 'Contrastar inmediatamente con la experiencia real de la persona ciega: NO necesita mirar el chat visual, sino interactuar 100 % por voz y audio (estilo ChatGPT Voice). Pulsa "Simular vista sin pantalla" y ejecuta 1 o 2 comandos hablados para que el tribunal escuche al asistente responder en vivo.'
    },
    'cierre': {
      title: 'Cierre y próximos hitos',
      section: 'Implementación',
      optional: false,
      notes: 'Resumir los 3 pilares del avance hasta el Capítulo II, confirmar la hoja de ruta a enero de 2027 y abrir preguntas.'
    }
  },

  /* Guiones de audio real para Slide 4 (Web Speech Synthesis) */
  simAudioScripts: {
    serial: {
      rate: 1.38,
      pitch: 0.92,
      caption: 'Reproduciendo simulación de lector NVDA tradicional: lectura lineal, saltos de encabezado y carga auditiva...',
      text: 'Enlace inicio. Navegación principal, doce elementos. Botón explorar carreras. Encabezado nivel uno, Facultad de Ingenierías. Imagen sin descripción contextual. Saltando de encabezado dos a encabezado cuatro. Abriendo documento de malla curricular, página uno de cincuenta: código asignatura cero uno, créditos tres, prerrequisito ninguno... Como se escucha, la accesibilidad convencional obliga a recorrer todo en línea recta, generando fatiga auditiva y pérdida de tiempo.'
    },
    ai: {
      rate: 1.02,
      pitch: 1.05,
      caption: 'Reproduciendo consulta asistida por IA (Alt+V / voz): respuesta concisa y directa anunciada por aria-live...',
      text: 'Comando de voz del usuario: Léeme la malla curricular de Ingeniería Industrial. Respuesta inmediata del asistente por aria-live: Ingeniería Industrial dura nueve semestres en modalidad presencial y semipresencial en campus Quito. Sus áreas clave son Lean manufacturing, investigación de operaciones, logística y gestión de calidad. Enlace oficial disponible a la página de la carrera.'
    }
  },

  /* Datos reales extraídos de los 6 reportes JSON de Lighthouse (30 nov 2026) */
  lighthouseRoutes: [
    {
      id: 'inicio',
      label: 'Inicio (/)',
      url: 'https://dev-facultad.indoamericatech.com/',
      score: 94,
      contrast: 6,
      headings: 0,
      target: 3,
      nameMismatch: 1,
      total: 10,
      img: 'assets/captura_lh_inicio.png',
      issues: [
        '6 incidencias de contraste (WCAG 1.4.3): .section-index, .bento__step y pie de trámites.',
        '3 controles < 24×24 px (WCAG 2.5.8): botones de pestañas button.panel__pip.',
        '1 discrepancia nombre-etiqueta (WCAG 2.5.3): a.footer__logo (aria-label="Inicio" vs texto visible).'
      ]
    },
    {
      id: 'ti',
      label: 'Carrera TI',
      url: 'https://dev-facultad.indoamericatech.com/carreras/ingenieria-ti',
      score: 95,
      contrast: 3,
      headings: 1,
      target: 0,
      nameMismatch: 1,
      total: 5,
      img: 'assets/captura_lh_carrera_ti.png',
      issues: [
        '3 incidencias de contraste (WCAG 1.4.3): .badge-orange y dos títulos h3.col__title.',
        '1 salto de encabezado (WCAG 1.3.1): h4 en .skills-grid saltando nivel h3 (rompe tecla H en NVDA).',
        '1 discrepancia nombre-etiqueta (WCAG 2.5.3): componente compartido a.footer__logo.'
      ]
    },
    {
      id: 'industrial',
      label: 'Industrial',
      url: 'https://dev-facultad.indoamericatech.com/carreras/ingenieria-industrial',
      score: 95,
      contrast: 3,
      headings: 1,
      target: 0,
      nameMismatch: 1,
      total: 5,
      img: 'assets/captura_lh_carrera_industrial.png',
      issues: [
        '3 incidencias de contraste (WCAG 1.4.3): insignia de modalidad .badge-orange y h3.col__title.',
        '1 salto de encabezado (WCAG 1.3.1): h4 en cuadrícula de competencias sin h3 previo.',
        '1 discrepancia nombre-etiqueta (WCAG 2.5.3): componente compartido a.footer__logo.'
      ]
    },
    {
      id: 'electrica',
      label: 'Eléctrica',
      url: 'https://dev-facultad.indoamericatech.com/carreras/ingenieria-electrica',
      score: 95,
      contrast: 3,
      headings: 1,
      target: 0,
      nameMismatch: 1,
      total: 5,
      img: 'assets/captura_lh_carrera_electrica.png',
      issues: [
        '3 incidencias de contraste (WCAG 1.4.3): insignia .badge-orange y encabezados secundarios.',
        '1 salto de encabezado (WCAG 1.3.1): h4 en .skills-grid sin nivel intermedio h3.',
        '1 discrepancia nombre-etiqueta (WCAG 2.5.3): componente compartido a.footer__logo.'
      ]
    },
    {
      id: 'tramites',
      label: 'Trámites',
      url: 'https://dev-facultad.indoamericatech.com/tramites',
      score: 94,
      contrast: 8,
      headings: 1,
      target: 0,
      nameMismatch: 1,
      total: 10,
      img: 'assets/captura_lh_tramites.png',
      issues: [
        '8 incidencias de contraste (WCAG 1.4.3): .section-index, .filter-btn.active y 6 enlaces .card-link.',
        '1 salto de encabezado (WCAG 1.3.1): h3 en tarjetas de trámites saltando nivel h2.',
        '1 discrepancia nombre-etiqueta (WCAG 2.5.3): componente compartido a.footer__logo.'
      ]
    },
    {
      id: 'faq',
      label: 'FAQ',
      url: 'https://dev-facultad.indoamericatech.com/faq',
      score: 96,
      contrast: 1,
      headings: 0,
      target: 0,
      nameMismatch: 1,
      total: 2,
      img: 'assets/captura_lh_faq.png',
      issues: [
        '1 incidencia de contraste (WCAG 1.4.3): índice numérico .section-index.',
        '0 saltos de encabezados y 0 fallos de área táctil.',
        '1 discrepancia nombre-etiqueta (WCAG 2.5.3): componente compartido a.footer__logo.'
      ]
    }
  ],

  /* Detalle interactivo de las 4 capas (formato visual en 3 tarjetas por capa) */
  archDetails: {
    user: {
      eyebrow: 'Capa 0 · Interacción No Visual',
      title: 'Persona Ciega (Voz + Teclado + NVDA)',
      status: 'Operativo en dev · Atajos Alt+V (voz), Alt+A (chat), Escape, Web Speech API y aria-live activos',
      cards: [
        { tag: 'Entrada directa', text: 'Atajo global Alt+V (modo voz) / Alt+A (chat) y dictado por voz (Web Speech API) sin trampas de teclado.' },
        { tag: 'Salida auditiva', text: 'Región aria-live="polite" y síntesis de voz inmediata sin explorar visualmente.' },
        { tag: 'Navegación limpia', text: 'Recorrido fluido por teclado (Tab y tecla H) tras corregir los 4 saltos de encabezados.' }
      ]
    },
    web: {
      eyebrow: 'Capas 1 y 2 · Frontend Accesible',
      title: 'Astro 7 Estático + Islas React 19',
      status: 'En curso (Dic. 2026) · Remediación de las 37 incidencias sobre las 6 rutas',
      cards: [
        { tag: 'HTML5 semántico', text: '6 rutas estáticas ultraligeras con landmarks claros, Skip Link y jerarquía h1–h3.' },
        { tag: 'WCAG 2.2 AA', text: 'Corrección de 24 contrastes, 4 encabezados, 3 áreas táctiles ≥ 24 px y 6 footer__logo.' },
        { tag: 'Aislamiento ARIA', text: 'Figuras 3D y arte ASCII ocultos a NVDA (aria-hidden="true") + islas React bajo demanda.' }
      ]
    },
    ai: {
      eyebrow: 'Capa 3 · Motor Híbrido de IA',
      title: 'Asistente Multimodal (Nivel 1 Local + Nivel 2 RAG)',
      status: 'Nivel 1 desplegado en dev · Nivel 2 proxy serverless + RAG en diciembre 2026',
      cards: [
        { tag: 'Doble nivel seguro', text: 'Nivel 1 local (0 ms, $0, fallback automático) + Nivel 2 proxy serverless LLM con RAG ligero.' },
        { tag: 'Cero alucinaciones', text: 'Grounding estricto, temperatura T ≤ 0,2, enlaces verificables y derivación a secretaría.' },
        { tag: 'LOPDP y costos', text: 'Consultas anónimas sin SGA ni audios guardados · free tier en pruebas y ~$5–$20/mes.' }
      ]
    },
    data: {
      eyebrow: 'Capa 4 · Fuente Única de Verdad',
      title: 'Base Institucional (site.ts + JSON / MD)',
      status: 'Activa en repositorio GitHub · Ampliación de fichas documentales en ejecución',
      cards: [
        { tag: 'Oferta oficial Quito', text: '3 carreras (TI 8 sem., Industrial 9 sem., Eléctrica 9 sem.), 6 trámites y FAQ.' },
        { tag: 'Mediación visual', text: 'Descripciones semánticas curadas de fotos, laboratorios y material audiovisual.' },
        { tag: 'Sincronización única', text: 'Versionada en GitHub: cada cambio actualiza el portal y el contexto del asistente.' }
      ]
    }
  },

  /* Pasos de la animación "Simular flujo de una consulta" en Slide 9 */
  archFlowSteps: [
    { layer: 'user', arrows: [], dir: 'fwd', msg: 'Paso 1/5 · Usuario ciego pulsa Alt+V y pregunta por voz: «Léeme la malla de Industrial».' },
    { layer: 'web',  arrows: ['1'], dir: 'fwd', msg: 'Paso 2/5 · Astro 7 + React 19 capturan el comando sin mover el foco ni generar ruido en NVDA.' },
    { layer: 'ai',   arrows: ['2'], dir: 'fwd', msg: 'Paso 3/5 · Motor IA Híbrido procesa la consulta (Nivel 1 local o Nivel 2 RAG con T ≤ 0,2).' },
    { layer: 'data', arrows: ['3'], dir: 'fwd', msg: 'Paso 4/5 · Fuente única (site.ts + JSON) entrega la malla verificada y su enlace oficial.' },
    { layer: 'user', arrows: ['1','2','3'], dir: 'back', msg: 'Paso 5/5 · La respuesta resumida regresa al usuario y se anuncia al instante por voz y aria-live.' }
  ],

  /* Mini motor local idéntico al prototipo AssistantWidget.tsx para Slide 11 (interfaz visual) */
  demoTopics: [
    {
      keys: ['industrial', 'malla industrial', 'leeme la malla'],
      userLabel: 'Léeme la malla de Industrial',
      answer: 'Resumen de la malla: Ingeniería Industrial (9 semestres, presencial y semipresencial, campus Quito) forma en optimización de procesos productivos, Lean manufacturing, investigación de operaciones, logística y calidad.',
      link: '/carreras/ingenieria-industrial'
    },
    {
      keys: ['ti', 'tecnologias', 'sistemas', 'ciberseguridad'],
      userLabel: 'Resumen malla de TI',
      answer: 'Resumen de la malla: Ingeniería en Tecnologías de la Información (8 semestres, presencial, campus Quito) abarca redes de datos, ciberseguridad, ciencia de datos y desarrollo de software.',
      link: '/carreras/ingenieria-ti'
    },
    {
      keys: ['horario', 'horarios', 'clases'],
      userLabel: '¿Qué horarios manejan?',
      answer: 'Los horarios se publican por carrera, nivel y paralelo al inicio de cada periodo académico. Ante cruces de materias puedes solicitar ajuste antes del cierre de matrículas.',
      link: '/tramites/horarios'
    },
    {
      keys: ['foto', 'fotos', 'laboratorio', 'imagenes', 'visual'],
      userLabel: 'Describe las fotos del portal',
      answer: 'Descripción semántica: El portal muestra fotografías de estudiantes de la Facultad de Ingenierías en actividades académicas, laboratorios de cómputo y redes, talleres de automatización industrial e ilustraciones 3D representativas de cada carrera.',
      link: '/carreras'
    },
    {
      keys: ['titulacion', 'titularme', 'grado', 'tesis'],
      userLabel: 'Requisitos de titulación',
      answer: 'Existen tres modalidades de titulación: Trabajo de Integración Curricular, Examen Complexivo y Artículo Científico. El proceso dura aproximadamente un periodo académico desde su registro.',
      link: '/tramites/titulacion'
    },
    {
      keys: ['falta', 'faltas', 'justificar', '72'],
      userLabel: 'Justificar una falta',
      answer: 'Dispones de 72 horas hábiles desde la inasistencia para presentar la solicitud oficial junto con el respaldo (certificado médico o calamidad).',
      link: '/tramites/justificacion-faltas'
    }
  ],

  /* Comandos de voz interactivos para Slide 12 (experiencia ChatGPT Voice) */
  voiceDemoTopics: [
    {
      id: 'industrial',
      keys: ['industrial', 'malla'],
      label: '🎙️ «Léeme la malla de Industrial»',
      spokenPrompt: 'Léeme la malla curricular de Ingeniería Industrial.',
      answer: 'Ingeniería Industrial dura nueve semestres en campus Quito, en modalidad presencial y semipresencial. Resume tres ejes principales: optimización de procesos productivos con Lean manufacturing, investigación de operaciones y gestión de calidad. Te dejo el enlace directo a la página oficial de la carrera.',
      source: '/carreras/ingenieria-industrial'
    },
    {
      id: 'horarios',
      keys: ['horario', 'horarios', 'clases'],
      label: '🎙️ «¿Qué horarios manejan?»',
      spokenPrompt: '¿Qué horarios manejan en la facultad?',
      answer: 'Los horarios se publican por carrera, nivel y paralelo al inicio de cada periodo académico. Si tienes un cruce de asignaturas, puedes solicitar el ajuste directamente antes del cierre de matrículas.',
      source: '/tramites/horarios'
    },
    {
      id: 'fotos',
      keys: ['foto', 'fotos', 'laboratorio', 'imagen', 'visual', 'campus'],
      label: '🎙️ «Describe las fotos del campus»',
      spokenPrompt: 'Describe las fotografías y elementos visuales del portal.',
      answer: 'Descripción semántica para navegación no visual: el portal muestra fotografías de estudiantes de la Facultad de Ingenierías en actividades académicas, laboratorios de cómputo y redes, talleres de automatización industrial e ilustraciones tridimensionales representativas de cada carrera.',
      source: '/carreras'
    },
    {
      id: 'titulacion',
      keys: ['titulacion', 'titularme', 'grado', 'tesis'],
      label: '🎙️ «Requisitos de titulación»',
      spokenPrompt: '¿Cuáles son las modalidades y requisitos para titularme?',
      answer: 'Existen tres modalidades de titulación: Trabajo de Integración Curricular, Examen Complexivo y Artículo Científico. El trámite dura aproximadamente un periodo académico desde su registro oficial.',
      source: '/tramites/titulacion'
    }
  ]
};
