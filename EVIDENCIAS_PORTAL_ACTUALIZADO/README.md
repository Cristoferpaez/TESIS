# Evidencias del Portal Web Actualizado y Auditorías Lighthouse

**Fecha de captura:** 30 de noviembre de 2026  
**Entorno auditado:** Entorno de Desarrollo Continuo Oficial  
**URL de prueba:** https://dev-facultad.indoamericatech.com  
**Herramienta de auditoría:** Google Lighthouse v13.6.0 (Motor Chromium Headless 157.0.0.0)  
**Autor:** Cristofer Alexander Paez Caza  

---

## 1. Resumen de Puntuaciones Reales de Accesibilidad (Lighthouse v13.6.0)

| Página / Módulo Auditado | URL Evaluada | Puntaje Lighthouse | Principales Observaciones Técnicas |
| :--- | :--- | :---: | :--- |
| **Inicio (Home)** | `https://dev-facultad.indoamericatech.com/` | **94 / 100** | Contrastes secundarios y espaciado de controles táctiles menores a 24px. |
| **Carrera Tecnologías de la Información** | `https://dev-facultad.indoamericatech.com/carreras/ingenieria-ti` | **95 / 100** | Contraste en insignias secundarias y salto en niveles de encabezados. |
| **Carrera Ingeniería Industrial** | `https://dev-facultad.indoamericatech.com/carreras/ingenieria-industrial` | **95 / 100** | Contraste en etiquetas de modalidad y secuencia de títulos. |
| **Carrera Ingeniería Eléctrica** | `https://dev-facultad.indoamericatech.com/carreras/ingenieria-electrica` | **95 / 100** | Contraste en elementos gráficos secundarios. |
| **Módulo de Trámites Estudiantiles** | `https://dev-facultad.indoamericatech.com/tramites` | **94 / 100** | Contrastes cromáticos en botones secundarios. |
| **Preguntas Frecuentes (FAQ)** | `https://dev-facultad.indoamericatech.com/faq` | **96 / 100** | Estructura semántica de acordeones con alta conformidad. |
| **PROMEDIO REAL DEV** | — | **94.83 / 100** | **Línea base empírica verificada para el entorno dev.** |

---

## 2. Catálogo de Capturas de Pantalla (Evidencias para Anexos)

### Vistas de Navegación del Portal Web
* `01_portal_inicio_home.png`: Portada principal con nueva maquetación accesible, acceso a carreras y botón flotante del asistente accesible.
* `02_portal_carreras_industrial.png`: Página de Ingeniería Industrial (malla curricular de 9 semestres, perfil profesional y campo laboral).
* `03_portal_carreras_ti.png`: Página de Tecnologías de la Información (malla curricular de 8 semestres, redes y ciberseguridad).
* `04_portal_carreras_electrica.png`: Página de Ingeniería Eléctrica (malla de 9 semestres, sistemas de potencia y energías renovables).
* `05_portal_tramites_estudiantiles.png`: Módulo general de trámites académicos y procesos estudiantiles.
* `06_portal_tramite_matriculas.png`: Trámite específico de matrículas ordinarias y extraordinarias con pasos detallados.
* `07_portal_preguntas_frecuentes_faq.png`: Sección de preguntas frecuentes con navegación por temas.

### Vistas del Asistente de Navegación Accesible por IA
* `08_portal_asistente_ia_abierto.png`: Interfaz del asistente abierta mediante atajo `Alt+A`, mostrando foco accesible en el campo de entrada y opciones guiadas.
* `09_portal_asistente_ia_respuesta_malla.png`: Interacción en lenguaje natural consultando *«léeme la malla curricular de la ingeniería industrial»*, mostrando el resumen conciso generado y transmitido al lector de pantalla mediante `aria-live="polite"`.
* `10_portal_asistente_ia_respuesta_horarios.png`: Interacción consultando *«qué horarios manejan»*, con respuesta directa de jornadas y enlace al módulo de horarios.

### Reportes de Auditoría Google Lighthouse v13.6.0
* `captura_lh_inicio.png`: Reporte oficial Lighthouse de la página de Inicio (Score 94).
* `captura_lh_carrera_ti.png`: Reporte oficial Lighthouse de la carrera de TI (Score 95).
* `captura_lh_carrera_industrial.png`: Reporte oficial Lighthouse de la carrera Industrial (Score 95).
* `captura_lh_carrera_electrica.png`: Reporte oficial Lighthouse de la carrera Eléctrica (Score 95).
* `captura_lh_tramites.png`: Reporte oficial Lighthouse de Trámites (Score 94).
* `captura_lh_faq.png`: Reporte oficial Lighthouse de FAQ (Score 96).

### Archivos Fuente de Auditoría
* Archivos `.report.html` y `.report.json` descargables e inspeccionables para cada auditoría ejecutada.

