/* ============================================================
   DATA.JS — Datos reales de la tesis (hasta Capítulo II)
   y guion del presentador para Cristofer Alexander Paez Caza
   ============================================================ */

window.THESIS_DATA = {
  title: 'Actualización accesible · Portal Facultad de Ingenierías',
  targetMinutes: 15,

  sections: [
    { id: 'intro', label: 'Inicio', slides: ['portada', 'agenda'] },
    { id: 'problema', label: 'Problema', slides: ['motivacion', 'problematica', 'linea-base', 'pregunta-objetivos'] },
    { id: 'marco', label: 'Marco', slides: ['estado-del-arte', 'metodologia-iso'] },
    { id: 'practica', label: 'Implementación', slides: ['arquitectura-ia', 'alcance-practico', 'demo-asistente', 'cierre'] }
  ],

  slidesMeta: {
    'portada': {
      title: 'Portada',
      section: 'Inicio',
      chapterNum: '01',
      optional: false,
      notes: 'Saludo al tribunal y tutora. Presentar el tema oficial sin modificarlo y aclarar desde el inicio que esta exposición cubre el avance consolidado hasta el Capítulo II, enfocado en personas ciegas y el Asistente de Navegación Accesible por IA para el portal de la Facultad de Ingenierías.'
    },
    'agenda': {
      title: 'Mapa de la exposición',
      section: 'Inicio',
      chapterNum: '01',
      optional: false,
      notes: 'Mostrar brevemente el recorrido en 5 bloques: motivación rápida, problemática con línea base real, estado del arte (opcional), metodología ISO 9241-210 y el diagrama completo de implementación práctica (cómo se está haciendo y hasta dónde llega).'
    },
    'motivacion': {
      title: 'Motivación rápida',
      section: 'Problema',
      chapterNum: '02',
      optional: false,
      notes: 'Bloque ágil (~30 segundos). Tres razones verificadas: más de 58.000 personas con discapacidad visual en Ecuador (~11.5 % CONADIS/MSP), la nueva Ley Orgánica de las Personas con Discapacidad (Registro Oficial N.° 73, julio 2025, Art. 74) junto con NTE INEN-ISO/IEC 40500 / RTE INEN 288, y el impacto humano: dar autonomía real sin depender de terceros.'
    },
    'problematica': {
      title: 'Problemática: lectura serial vs. IA',
      section: 'Problema',
      chapterNum: '02',
      optional: false,
      notes: 'Hacer clic en los botones del simulador para demostrar en vivo el contraste: la accesibilidad tradicional con NVDA obliga a escuchar página tras página de forma lineal y deja sin contexto fotos, figuras 3D o multimedia. Con el asistente IA (Alt+A o voz), el usuario pide exactamente lo que busca y NVDA lo anuncia vía aria-live.'
    },
    'linea-base': {
      title: 'Diagnóstico empírico (Lighthouse + NVDA)',
      section: 'Problema',
      chapterNum: '02',
      optional: false,
      notes: 'Recorrer 2 o 3 pestañas de las 6 rutas auditadas el 30 de noviembre de 2026 en dev-facultad.indoamericatech.com. Enfatizar la idea clave: un 94.83 en Lighthouse NO equivale a buena usabilidad para una persona ciega porque las herramientas automáticas solo cubren ~30-40 % de WCAG. Total exacto: 37 incidencias (24 contraste + 4 encabezados + 3 áreas táctiles + 6 footer__logo).'
    },
    'pregunta-objetivos': {
      title: 'Pregunta de investigación y objetivos',
      section: 'Problema',
      chapterNum: '02',
      optional: false,
      notes: 'Leer la pregunta de investigación con calma y resumir los 3 objetivos específicos. Destacar la coherencia de alcance: el título institucional es general, pero el estudio y la validación se centran exclusivamente en personas ciegas y las 3 carreras del campus Quito (TI, Industrial y Eléctrica).'
    },
    'estado-del-arte': {
      title: 'Estado del arte (Opcional)',
      section: 'Marco',
      chapterNum: '03',
      optional: true,
      notes: 'Diapositiva opcional (puede ocultarse desde Gestionar si el tiempo es ajustado). Resaltar el salto desde diagnósticos locales en Ecuador y el antecedente de Pradhan (2018, Alexa/Siri) hacia trabajos de 2023-2024 en ACM ASSETS y UIST sobre LLM para usuarios ciegos y control de alucinaciones (Alharbi et al., 2024).'
    },
    'metodologia-iso': {
      title: 'Metodología ISO 9241-210 y protocolo (n = 5)',
      section: 'Marco',
      chapterNum: '03',
      optional: false,
      notes: 'Explicar en qué fase está hoy el proyecto (Actividades 1 y 2 completadas, Actividad 3 en curso, Actividad 4 planificada para enero de 2027). Detallar el protocolo futuro: n = 5 personas ciegas (Nielsen y Landauer, 1993), reclutamiento vía FENCE y Bienestar Estudiantil, consentimiento informado accesible, métricas antes/después (tiempo, pulsaciones, éxito) y escala SUS de Bangor et al. (2009).'
    },
    'arquitectura-ia': {
      title: 'Diagrama de implementación práctica (4 capas)',
      section: 'Implementación',
      chapterNum: '04',
      optional: false,
      notes: 'Diapositiva clave de ingeniería. Hacer clic en cada una de las 4 capas para explicar al tribunal cómo se está construyendo: Astro 7 + Islas React 19 + Asistente Híbrido (Nivel 1 determinista local ya operativo y Nivel 2 LLM vía proxy + RAG ligero con grounding, T <= 0.2, privacidad LOPDP y análisis realista de costos) + site.ts como fuente única.'
    },
    'alcance-practico': {
      title: 'Cómo se está haciendo y hasta dónde llega',
      section: 'Implementación',
      chapterNum: '04',
      optional: false,
      notes: 'Explicar el flujo real GitHub -> GitHub Actions -> dev-facultad.indoamericatech.com sin alterar producción. Dejar muy claro el semáforo de qué está hecho hoy, qué se ejecuta en diciembre y qué va a enero de 2027, así como las exclusiones (no SGA, no pagos, no otras discapacidades).'
    },
    'demo-asistente': {
      title: 'Demo interactiva del prototipo (Nivel 1)',
      section: 'Implementación',
      chapterNum: '04',
      optional: false,
      notes: 'Probar 2 consultas rápidas en vivo aquí mismo (p. ej., "Léeme la malla de Industrial" y "Describe las fotos de laboratorios") señalando la barra negra inferior que simula lo que NVDA verbaliza automáticamente por aria-live="polite". Si hay internet, también puede abrirse dev-facultad.indoamericatech.com.'
    },
    'cierre': {
      title: 'Cierre y próximos hitos',
      section: 'Implementación',
      chapterNum: '04',
      optional: false,
      notes: 'Cerrar resumiendo los 3 aportes del avance, confirmar la hoja de ruta a enero de 2027 y abrir espacio para preguntas y sugerencias de la tutora y lectores.'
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

  /* Detalle interactivo de las 4 capas de arquitectura */
  archDetails: {
    user: {
      eyebrow: 'Capa de Interacción · Usuario Objetivo Exclusivo',
      title: 'Persona Ciega (NVDA + Teclado + Voz)',
      bullets: [
        'Atajo global Alt+A abre el asistente y traslada el foco directo al campo de consulta sin trampas de teclado (WCAG 2.1.2).',
        'Dictado por voz mediante Web Speech API (es-EC) con permiso explícito del navegador; cierre seguro con Escape.',
        'Salida automática vía región oculta aria-live="polite" para que NVDA verbalice cada respuesta sin navegar el DOM.',
        'Navegación estructural limpia con Tab y tecla H tras corregir los 4 saltos de encabezados.'
      ],
      foot: 'Estado: Atajo Alt+A, Escape, Web Speech API y aria-live ya implementados en AssistantWidget.tsx.'
    },
    web: {
      eyebrow: 'Capas 1 y 2 · Frontend Accesible',
      title: 'Astro 7 (Estático) + Islas React 19',
      bullets: [
        'Astro compila HTML5 semántico ligero (<header>, <main>, <nav>, <footer>) para las 6 rutas prioritarias.',
        'Remediación planificada de las 37 incidencias exactas (24 contraste ≥ 4.5:1, 4 encabezados, 3 controles ≥ 24×24 px, 6 footer__logo).',
        'Aislamiento semántico (aria-hidden="true") en figuras 3D (CareerFigure.astro) y arte ASCII decorativo.',
        'Islas React 19 hidratadas bajo demanda para buscador de trámites, acordeones ARIA y preferencias en localStorage.'
      ],
      foot: 'Estado: Estructura desplegada en dev-facultad.indoamericatech.com; remediación de 37 incidencias en curso (dic. 2026).'
    },
    ai: {
      eyebrow: 'Capa 3 · Arquitectura Híbrida de IA',
      title: 'Asistente Multimodal (Nivel 1 Local + Nivel 2 RAG)',
      bullets: [
        'Nivel 1 (Operativo): Motor determinista en navegador sobre base curada (0 ms, sin costo, fallback automático).',
        'Nivel 2 (Planificado dic. 2026): Endpoint serverless proxy -> LLM rápido (Gemini 2.5 Flash / GPT-4o-mini) con RAG ligero sobre archivos JSON/MD oficiales.',
        'Control de alucinaciones (Alharbi et al., 2024): grounding estricto, temperatura T ≤ 0.2, enlaces verificables y derivación a ingenierias@uti.edu.ec.',
        'Privacidad y costos: consultas anónimas sin datos del SGA ni audios guardados (LOPDP); free tier en pruebas y ~USD $5–$20/mes estimados en operación continua.'
      ],
      foot: 'Estado: Nivel 1 desplegado en dev; integración Nivel 2 proxy + RAG planificada para diciembre de 2026.'
    },
    data: {
      eyebrow: 'Capa 4 · Fuente Única de Verdad',
      title: 'Datos Institucionales Estructurados (site.ts + JSON/MD)',
      bullets: [
        'Unifica las 3 carreras oficiales de campus Quito: Ingeniería en TI (8 sem.), Industrial (9 sem.) y Eléctrica (9 sem.).',
        'Modela los 6 trámites prioritarios (matrículas, horarios, titulación, justificación de faltas en 72 h, prácticas 240 h y vinculación 160 h).',
        'Almacena descripciones semánticas curadas de fotografías, laboratorios y contenido audiovisual para personas ciegas.',
        'Versionado en GitHub: cualquier actualización de datos se propaga tanto al portal como al contexto del asistente.'
      ],
      foot: 'Estado: Base estructurada operativa en src/data/site.ts; ampliación de fichas documentales para RAG en curso.'
    }
  },

  /* Mini motor local idéntico al prototipo AssistantWidget.tsx para la demo en vivo */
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
  ]
};
