# Material de Estudio y Defensa — Avance de Tesis (Capítulos I y II)

- **Autor:** Cristofer Damian Paez Paredes
- **Tutora:** Ing. María Cristina Jiménez Hernández, Mg.
- **Carrera:** Ingeniería en Tecnologías de la Información — Universidad Indoamérica (Campus Quito)
- **Tema oficial:** *Actualización de un sitio web mediante diseño centrado en el usuario para mejorar la accesibilidad y la experiencia de personas con discapacidad*
- **Presentación interactiva:** `PRESENTACION_TESIS/index.html` (13 diapositivas · ~12–15 minutos)

---

## 1. Estrategia General para tu Exposición (Reglas de Oro)

1. **No leas las diapositivas:** usa las láminas como respaldo visual e interactivo; presiona la tecla **`N`** en tu teclado si deseas ver el guion del presentador, o **`R`** para el reloj de 15 minutos.
2. **Tu ventaja diferencial:** casi nadie lleva a una defensa de avance una presentación con **audio real (NVDA vs. IA)**, **capturas ampliables de auditoría real** y **dos demostraciones interactivas (visual + modo voz)**. Úsalas con calma y seguridad.
3. **Honestidad metodológica (punto muy valorado por tribunales):** deja siempre claro qué ya está **hecho y verificado** (auditoría real 6 rutas, 37 incidencias, prototipo Nivel 1 en `dev-facultad`), qué está **en curso en diciembre 2026** (remediación de las 37 incidencias + Nivel 2 RAG) y qué se ejecutará en **enero 2027** (re-auditoría y pruebas con $n = 5$ personas ciegas). Nunca presentes resultados futuros como si ya existieran.
4. **Control de tiempos (~13 min efectivos, dejando 2 min de colchón):**
   - Slides 1–3 (Inicio y motivación rápida): **1,5 min**
   - Slides 4–6 (Problemática + audio + Lighthouse + pregunta/objetivos): **3,5 min**
   - Slide 7 (Estado del Arte — opcional; puedes ocultarla con `M` si el tiempo apremia): **1 min**
   - Slide 8 (Metodología ISO 9241-210 y protocolo $n = 5$): **1,5 min**
   - Slides 9–12 (Arquitectura 4 capas + alcance + prueba visual + prueba voz): **4,5 min**
   - Slide 13 (Cierre): **1 min**

---

## 2. Datos y Cifras Exactas que Debes Memorizar ("Chuleta Mental")

| Dato | Valor exacto | Dónde sale / Por qué importa |
|---|---|---|
| Discapacidad visual en Ecuador | **> 58.000 personas (~11,5 %)** | Registro Nacional de Discapacidades (CONADIS / MSP). |
| Ley vigente en Ecuador | **Ley Orgánica de las Personas con Discapacidad, Art. 74** | Publicada en **Registro Oficial N.° 73 (3 de julio de 2025)**; derogó la ley de 2012. |
| Normas técnicas ecuatorianas | **NTE INEN-ISO/IEC 40500:2014** (= WCAG 2.0) y **RTE INEN 288:2016** | Base mínima nacional; tu tesis eleva el estándar a **WCAG 2.2 Nivel AA** (+ mejora AAA opcional 7:1). |
| Carreras oficiales (Campus Quito) | **3 carreras:** Ingeniería en TI (8 sem.), Ingeniería Industrial (9 sem.), Ingeniería Eléctrica (9 sem.) | Son las 3 carreras reales del portal `dev-facultad.indoamericatech.com`. |
| Rutas prioritarias auditadas | **6 rutas:** Inicio (`/`), TI, Industrial, Eléctrica, Trámites y FAQ | Auditadas el **30 de noviembre de 2026** con **Google Lighthouse v13.6.0**. |
| Puntaje promedio de línea base | **94,83 / 100** | Inicio `94`, TI `95`, Industrial `95`, Eléctrica `95`, Trámites `94`, FAQ `96`. |
| Total de incidencias exactas | **37 incidencias acumuladas** | **24** de contraste (`1.4.3`) + **4** saltos de encabezado (`1.3.1`) + **3** áreas táctiles `< 24×24 px` (`2.5.8`) + **6** discrepancias en `a.footer__logo` (`2.5.3`). |
| Cobertura de Lighthouse | **~30–40 % de WCAG** | Solo valida reglas sintácticas; no mide esfuerzo serial ni experiencia real en NVDA. |
| Metodología | **ISO 9241-210:2019** (Diseño Centrado en el Humano) | Ciclo iterativo de 4 actividades (1 y 2 completadas, 3 en curso, 4 en enero 2027). |
| Muestra planificada | **$n = 5$ personas ciegas** (18–45 años, ceguera total, ≥ 1 año en NVDA) | Justificada por **Nielsen y Landauer (1993)** (~80–85 % de problemas de usabilidad). Reclutamiento vía **FENCE** y **Bienestar Estudiantil**. |
| Métricas antes / después | **Tiempo por tarea (s)**, **pulsaciones de teclado**, **tasa de éxito (%)** y **SUS** | Evaluadas sobre 3 tareas reales en el portal (sin asistente vs. portal actualizado + asistente). |
| Escala SUS (única) | **Bangor, Kortum y Miller (2009)** | `> 70` Aceptable · `71,4–85,4` Excelente · **Meta del proyecto: ≥ 80**. |
| Arquitectura IA Híbrida | **Nivel 1 (local determinista)** + **Nivel 2 (proxy serverless LLM + RAG ligero)** | Nivel 1 ya opera en `dev-facultad` (0 ms, sin costo); Nivel 2 se integra en diciembre 2026. |
| Control de alucinaciones | **Grounding estricto**, **$T \le 0,2$**, enlace oficial y derivación | Basado en **Alharbi et al. (2024)**. Si falta un dato, deriva a `ingenierias@uti.edu.ec`. |
| Privacidad y costos | **LOPDP** (consultas anónimas, sin SGA ni audios guardados) | Pruebas académicas en *free tier*; operación estimada **USD $5–$20/mes**. |

---

## 3. Guion de Estudio Diapositiva por Diapositiva

### Diapositiva 1 — Portada *(~20 s)*
- **Qué decir:** Saluda al tribunal y a tu tutora. Lee el título oficial tal cual y aclara de entrada: *"Esta exposición presenta el avance consolidado hasta el Capítulo II, enfocado en el portal de la Facultad de Ingenierías y en un Asistente de Navegación Accesible por IA."*
- **Clave:** Tono seguro, sin apresurarte.

### Diapositiva 2 — Mapa de la exposición *(~25 s)*
- **Qué decir:** Resume en una frase los 5 bloques del recorrido (motivación rápida, problemática con línea base real, estado del arte opcional, metodología ISO 9241-210 y el diagrama completo de implementación práctica).
- **Tip:** No leas cada sub-viñeta; solo menciona los 5 títulos.

### Diapositiva 3 — Motivación rápida *(~40 s)*
- **Qué decir:** Apóyate en los 3 números grandes:
  1. **Impacto social:** más de **58.000 personas** con discapacidad visual en Ecuador (~11,5 %).
  2. **Marco legal actual:** la nueva **Ley Orgánica de las Personas con Discapacidad** de julio 2025 (**Art. 74**) exige sitios web accesibles, y nosotros vamos más allá del mínimo INEN adoptando **WCAG 2.2 AA**.
  3. **Propósito real:** devolver **rapidez y autonomía** al consultar las 3 carreras y 6 trámites del campus Quito sin depender de terceros.

### Diapositiva 4 — La barrera real: lectura serial vs. IA (CON AUDIO) *(~1 min 15 s)*
- **Acción en vivo:**
  1. Pulsa **«🔊 Escuchar NVDA convencional»** (déjalo sonar unos 8–12 segundos y pulsa **«⏹ Detener audio»** si prefieres no esperar al final, o déjalo completar). Explica: *"Así navega una persona ciega hoy: tecla por tecla, línea por línea, sufriendo saltos de encabezados e imágenes sin descripción."*
  2. Pulsa **«⚡ Escuchar consulta con Asistente IA»**. Explica: *"Con un comando de voz o `Alt+A`, obtiene en segundos un resumen verificado con el enlace oficial."*
- **Clave:** Esta es tu diapositiva más memorable para explicar el **porqué** de la IA multimodal (consultas, resúmenes de documentos extensos y descripción de fotos/videos).

### Diapositiva 5 — Auditoría real en 6 rutas (Lighthouse v13.6.0) *(~1 min)*
- **Acción en vivo:** Cambia entre 2 pestañas (por ejemplo **Inicio · 94** y **Trámites · 94**) y haz **clic en la captura** para mostrarla ampliada a pantalla completa; ciérrala con `Esc` o `✕`.
- **Qué decir:** *"Muchos creen que sacar 94,83 en Lighthouse significa que un sitio ya es accesible. Sin embargo, Lighthouse solo cubre entre el 30 y 40 % de WCAG. En nuestra auditoría real del 30 de noviembre detectamos exactamente **37 incidencias acumuladas** —y, más importante aún, Lighthouse no detecta la fatiga de la lectura serial en NVDA."*

### Diapositiva 6 — Pregunta de investigación y objetivos *(~50 s)*
- **Qué decir:** Lee la **pregunta de investigación** pausadamente (es obligatoria) y resume los 3 objetivos específicos con verbos claros:
  - **OE1 (Diagnosticar):** línea base real en 6 rutas + NVDA (ya completado).
  - **OE2 (Implementar):** corregir las 37 incidencias WCAG 2.2 AA + integrar el Asistente IA multimodal (en curso).
  - **OE3 (Evaluar en enero 2027):** re-auditoría + pruebas con $n = 5$ usuarios ciegos midiendo tiempo, pulsaciones, éxito y SUS.

### Diapositiva 7 — Aporte diferencial y Estado del Arte *(~50 s — Opcional)*
- **Qué decir:** Empieza por la **izquierda** (*«Qué aporta esta tesis»*): *"Nuestro aporte frente a trabajos previos es pasar de auditorías pasivas a una intervención real con IA controlada y validación con usuarios ciegos."*
- Luego cita rápidamente la **derecha** como respaldo:
  - Estudios en Ecuador (Acosta, Campoverde, Chiriboga): solo diagnostican.
  - HCI/NVDA (Borodin, Vigo, Binyamin): prueban la fatiga serial.
  - Voz (Pradhan 2018): demostró utilidad de la voz, aunque previo a los LLM web.
  - LLM 2023–2024 (Huh, Kodandaram, Adnin, Alharbi): muestran el potencial de LLM para ciegos, pero advierten el riesgo de **alucinaciones**, por eso diseñamos controles estrictos.

### Diapositiva 8 — Ciclo iterativo ISO 9241-210 y protocolo *(~1 min)*
- **Qué decir:** Recorre el diagrama de izquierda a derecha:
  - **Fases 1 y 2 (Completadas):** diagnóstico de 6 rutas + requisitos WCAG 2.2 AA y arquitectura IA.
  - **Fase 3 (En curso):** corrección de las 37 incidencias + conexión del Nivel 2 (RAG) durante diciembre.
  - **Fase 4 (Enero 2027):** validación empírica con **$n = 5$ personas ciegas** reclutadas vía FENCE y Bienestar Estudiantil, con consentimiento accesible por NVDA, anonimato `P01–P05` y escala **SUS de Bangor et al. (2009)** con meta $\ge 80$.
  - Señala la flecha curva inferior: *"Si los usuarios detectan fricciones, iteramos y corregimos antes del cierre."*

### Diapositiva 9 — Arquitectura distribuida en 4 capas *(~1 min 15 s)*
- **Acción en vivo:** Haz clic en el bloque **Capa 3 · Motor IA** (o recorre brevemente Capa 0 → Capas 1–2 → Capa 3 → Capa 4).
- **Qué decir:** Explica el flujo de izquierda a derecha:
  - **Capa 0 (Usuario):** persona ciega interactuando por **voz** (Web Speech API) o **teclado** (`Alt+A`, `Tab`, `H`, `Esc`), recibiendo respuestas directas vía `aria-live="polite"`.
  - **Capas 1–2 (Web):** **Astro 7** genera HTML5 semántico limpio + **islas React 19**; además aislamos decoraciones 3D/ASCII con `aria-hidden="true"`.
  - **Capa 3 (Motor IA Híbrido):** **Nivel 1 local determinista** (ya operativo, 0 ms, sin costo, sirve como respaldo si falla internet/API) + **Nivel 2 proxy serverless con LLM rápido y RAG ligero** (diciembre 2026) con *grounding* estricto y $T \le 0,2$ para evitar alucinaciones, cumpliendo la **LOPDP**.
  - **Capa 4 (Datos):** fuente única de verdad (`site.ts` + JSON/MD) con carreras, trámites y descripciones semánticas curadas de fotos/videos.

### Diapositiva 10 — Flujo real de trabajo, progreso y límites del alcance *(~1 min)*
- **Qué decir:** *"Como no se puede presentar ni intervenir todo un ecosistema universitario en una sola tesis, definimos límites muy claros:"*
  - Muestra el pipeline real: `GitHub (main)` → `GitHub Actions` → `dev-facultad.indoamericatech.com` (sin alterar producción).
  - Resume el semáforo de estado real (qué está listo hoy, qué entra en diciembre y qué en enero).
  - Subraya las **exclusiones**: no intervenimos la base de datos del SGA, ni Aula Virtual, ni pagos/matrículas transaccionales.

### Diapositiva 11 — Prueba en vivo: Asistente IA *(~1 min)*
- **Acción en vivo:** Haz clic en 1 botón rápido (ej. **«Léeme la malla de Industrial»** o **«Describe las fotos del portal»**) para mostrar la respuesta concisa + el recuadro negro inferior de `NVDA (aria-live="polite")`. Opcionalmente haz clic en la captura derecha para ampliarla.
- **Qué decir:** *"Aquí vemos funcionando el prototipo Nivel 1 tal como se integra hoy en el entorno `dev-facultad`, devolviendo resúmenes verificados y enlaces oficiales."*

### Diapositiva 12 — ¿Cómo lo usa una persona ciega? 100 % por voz y audio *(~1 min 15 s)*
- **Acción en vivo:**
  1. Pulsa **«🕶️ Simular vista sin pantalla»** para oscurecer la vista lateral y que el jurado perciba la experiencia no visual.
  2. Pulsa 1 comando hablado (ej. **«Describe las fotos del campus»** o **«Léeme la malla de Industrial»**) — o usa el micrófono real si tienes buen audio en el aula — para que escuchen al asistente hablar.
  3. Vuelve a la vista normal y resume las **4 capacidades (`01` a `04`)**: acceso por voz directa estilo ChatGPT Voice, resumen de documentos, descripción de fotos/videos y cero alucinaciones.

### Diapositiva 13 — Cierre y preguntas *(~30 s)*
- **Qué decir:** Resume los 3 pilares (base verificada → ingeniería en curso → validación en enero 2027), agradece al tribunal y abre el espacio de preguntas.

---

## 4. Glosario de Palabras Clave de la Presentación (Qué Significan y Cómo Explicarlas)

Asegúrate de poder definir en 1–2 frases cualquiera de estos términos que aparecen en tus diapositivas:

- **DCU / ISO 9241-210:2019 (Diseño Centrado en el Humano):** Estándar internacional que guía el desarrollo de sistemas interactivos de forma iterativa poniendo al usuario real en el centro (entender contexto → requisitos → diseñar/construir → evaluar con usuarios y retroalimentar).
- **WCAG 2.2 Nivel AA:** Pautas de Accesibilidad para el Contenido Web del W3C (versión 2.2, nivel intermedio/estándar internacional). Garantizan que un sitio sea *Perceptible, Operable, Comprensible y Robusto* (POUR). Incluye criterios como contraste mínimo `4.5:1` (`1.4.3`), estructura de encabezados (`1.3.1`), área táctil mínima `24×24 px` (`2.5.8`) y coherencia nombre-etiqueta (`2.5.3`).
- **Mejora AAA opcional (`7:1`, criterio `1.4.6`):** Nivel superior de contraste que incorporaremos como mejora voluntaria sin comprometer la identidad visual; la meta obligatoria de la tesis es **Nivel AA**.
- **NTE INEN-ISO/IEC 40500:2014 y RTE INEN 288:2016:** Normativa técnica ecuatoriana de accesibilidad web (equivalente a WCAG 2.0). Cumplir WCAG 2.2 AA satisface y supera automáticamente la norma INEN.
- **NVDA (NonVisual Desktop Access):** Lector de pantalla gratuito y de código abierto para Windows, ampliamente usado por personas ciegas. Lee el árbol de accesibilidad del navegador mediante voz sintética y atajos (`Tab`, tecla `H` para encabezados, flechas).
- **Lectura serial / Carga de interacción:** Obligación de recorrer una página web de forma secuencial (elemento por elemento) cuando se navega sin visión. Multiplica las pulsaciones de teclado, el tiempo y la fatiga auditiva.
- **Google Lighthouse (v13.6.0):** Herramienta automatizada de auditoría web de Google basada en `axe-core`. Es útil para una línea base objetiva y reproducible, pero **solo cubre ~30–40 % de las barreras WCAG** (reglas sintácticas); no evalúa usabilidad real ni comprensión semántica.
- **Atributos ARIA (`aria-live="polite"`, `aria-hidden="true"`):** Estándar WAI-ARIA para comunicar estados dinámicos a lectores de pantalla:
  - `aria-live="polite"`: hace que NVDA lea automáticamente la respuesta del asistente apenas termine de hablar, sin mover ni romper el foco del usuario.
  - `aria-hidden="true"`: oculta al lector de pantalla elementos puramente decorativos (como ilustraciones 3D o arte ASCII) para que no generen "ruido" auditivo.
- **Skip Link (Enlace de salto):** Primer enlace oculto visualmente que aparece al pulsar `Tab` y permite saltar todo el menú de navegación directo al `<main>` (contenido principal).
- **Astro 7 + Islas React 19 (Islands Architecture):** Framework web moderno que compila páginas estáticas ultraligeras en HTML5 puro (rápidas y limpias para lectores de pantalla) e hidrata JavaScript interactivo únicamente en "islas" puntuales como el `AssistantWidget.tsx`.
- **Web Speech API:** Interfaz nativa del navegador que permite reconocimiento de voz (*SpeechRecognition*, dictar por micrófono en `es-EC`) y síntesis de voz (*SpeechSynthesis*, leer respuestas en voz alta) sin instalar software adicional.
- **Arquitectura Híbrida de IA (Nivel 1 + Nivel 2):**
  - **Nivel 1 (Local determinista):** motor basado en reglas/palabras clave sobre la base curada en el navegador (`0 ms`, costo `$0`, funciona como *fallback* automático si cae la API).
  - **Nivel 2 (Proxy serverless + LLM + RAG ligero):** microservicio intermediario que protege la API key en el servidor, inyecta contexto oficial de la facultad y consulta un modelo de lenguaje rápido (p. ej., Gemini 2.5 Flash o GPT-4o-mini).
- **RAG (Retrieval-Augmented Generation / Generación Aumentada por Recuperación):** Técnica en la que el modelo de IA **no responde de memoria**, sino únicamente leyendo los fragmentos oficiales recuperados de la base documental de la facultad (`site.ts`, JSON/MD).
- **Grounding (Anclaje factual) y Temperatura $T \le 0,2$:** Mecanismos para evitar **alucinaciones** (datos inventados por la IA). El *grounding* obliga a responder solo con fuentes oficiales citando el enlace; la temperatura baja ($T \le 0,2$) vuelve las respuestas deterministas y precisas en lugar de creativas.
- **LOPDP (Ley Orgánica de Protección de Datos Personales de Ecuador):** Ley ecuatoriana que regula el tratamiento de datos personales. Nuestro asistente cumple la LOPDP porque opera con **consultas anónimas**, no accede a datos privados del SGA ni almacena grabaciones de voz.
- **Escala SUS (System Usability Scale) — Bangor, Kortum y Miller (2009):** Cuestionario estándar de 10 ítems (escala 0–100) para medir usabilidad percibida. Según Bangor et al. (2009), `> 70` es aceptable, `71,4–85,4` es excelente y nuestra meta es **$\ge 80$**.
- **CI/CD con GitHub Actions:** Flujo de integración y despliegue continuo: cada cambio en la rama `main` del repositorio compila automáticamente el sitio Astro (`npm run build`) y lo publica en el entorno de pruebas `dev-facultad.indoamericatech.com` sin tocar producción.

---

## 5. Preguntas Probables del Tribunal (Basadas en tu Presentación) y Cómo Responderlas

### A. Sobre la Problemática y la Auditoría (Slides 3–5)

**1. «Si el portal ya saca 94,83/100 en Google Lighthouse, ¿realmente existe un problema grave que justifique una tesis?»**
> **Respuesta modelo:** «Sí, y justo ese es uno de los hallazgos metodológicos más importantes del diagnóstico. La literatura especializada demuestra que los validadores automáticos como Lighthouse solo detectan entre el 30 % y el 40 % de los criterios WCAG, porque evalúan sintaxis y no comprensión real. Incluso con ese 94,83 encontramos 37 incidencias técnicas exactas en 6 rutas —como 4 saltos de encabezados que rompen la navegación por tecla `H` en NVDA y 6 fallos en el pie de página— y, sobre todo, Lighthouse no mide la carga cognitiva de la lectura serial ni la inaccesibilidad de fotografías o documentos extensos para una persona ciega.»

**2. «En tu tabla de Lighthouse aparecen 24 incidencias de contraste y 3 de área táctil, pero dices que tu usuario objetivo son personas ciegas. ¿Por qué corregir contraste si una persona ciega no ve colores?»**
> **Respuesta modelo:** «Porque el proyecto combina dos niveles complementarios: primero, el cumplimiento técnico integral de **WCAG 2.2 Nivel AA** exigido por la Ley Orgánica de las Personas con Discapacidad (Art. 74) y las normas INEN para el portal institucional en su conjunto; y segundo, la validación empírica de usabilidad acotada estrictamente a **personas ciegas** con lector NVDA, que son quienes más sufren las barreras de estructura semántica, lectura serial y falta de mediación visual.»

**3. «¿Por qué elegiste solo 6 rutas y 3 carreras y no todo el sitio de la universidad?»**
> **Respuesta modelo:** «Por viabilidad técnica y rigor experimental dentro del periodo octubre 2026 – enero 2027. Las 3 carreras (TI, Industrial y Eléctrica) corresponden a la oferta real de la Facultad de Ingenierías en el campus Quito, y las 6 rutas prioritarias (Inicio, las 3 carreras, Trámites y FAQ) concentran los flujos de consulta informativa más frecuentes del estudiante, excluyendo sistemas transaccionales externos como el SGA o el Aula Virtual.»

---

### B. Sobre Metodología y Pruebas con Usuarios (Slide 8)

**4. «¿No son muy pocos 5 participantes ciegos ($n = 5$)? ¿Tus resultados van a ser estadísticamente significativos?»**
> **Respuesta modelo:** «Esta es una evaluación formativa de usabilidad centrada en el usuario, no una encuesta poblacional. Nos respaldamos en el modelo clásico de **Nielsen y Landauer (1993)**, que demuestra que con 5 usuarios representativos de un perfil homogéneo (en nuestro caso, ceguera total y experiencia $\ge 1$ año en NVDA) se identifica aproximadamente entre el 80 % y el 85 % de los problemas de usabilidad. Además, no dependemos solo de percepción subjetiva (SUS): medimos variables objetivas antes y después por cada participante —tiempo en segundos, número de pulsaciones de teclado y tasa de éxito—.»

**5. «¿Ya realizaron las pruebas con las personas ciegas? ¿Cómo van a conseguir a los participantes y cuidar la ética?»**
> **Respuesta modelo:** «Aún no se ejecutan; tal como indica el cronograma de la Fase 4, están planificadas para **enero de 2027**, una vez completada la remediación técnica y el Nivel 2 del asistente en diciembre. El reclutamiento se coordinará mediante la **FENCE** (Federación Nacional de Ciegos del Ecuador) y **Bienestar Estudiantil**. En la parte ética, el consentimiento informado se entregará en formato digital 100 % accesible para NVDA y los registros serán anonimizados con códigos `P01` a `P05` (detallado en el Anexo B).»

**6. «¿Por qué elegiste ISO 9241-210 y no Scrum o cascada?»**
> **Respuesta modelo:** «Porque el problema central es de **accesibilidad y experiencia de usuario**, no solo de entrega de software. ISO 9241-210:2019 exige iniciar comprendiendo el contexto real de uso (navegación no visual con NVDA) y cerrar con evaluación empírica real que retroalimenta el diseño de forma iterativa. Es totalmente compatible con desarrollo incremental en GitHub.»

---

### C. Sobre el Asistente IA, Alucinaciones, Privacidad y Costos (Slides 9, 11 y 12)

**7. «¿Qué pasa si la Inteligencia Artificial inventa un requisito de titulación o una fecha falsa y perjudica a un estudiante ciego?»**
> **Respuesta modelo:** «Ese es justamente el riesgo documentado por **Alharbi et al. (2024)** que abordamos en la arquitectura. Aplicamos cuatro salvaguardas simultáneas: (1) **RAG con *grounding* estricto**, el modelo solo puede responder usando la fuente oficial (`site.ts` y documentos JSON/MD curados); (2) **temperatura baja ($T \le 0,2$)** para eliminar respuestas creativas; (3) **citas con enlace verificable** a la página oficial de cada dato; y (4) **derivación obligatoria** a `ingenierias@uti.edu.ec` cuando una consulta no exista en la base verificada.»

**8. «Si la universidad tiene que pagar APIs de IA (OpenAI/Gemini), ¿es sostenible económicamente o el proyecto muere cuando termines tu tesis?»**
> **Respuesta modelo:** «Justamente por sostenibilidad diseñamos una **arquitectura híbrida en dos niveles**. El **Nivel 1** es determinista y corre localmente en el navegador a **costo cero**; si la universidad decide no pagar cuota de API o si el servicio externo falla, el portal hace *fallback* automático al Nivel 1 sin quedarse sin asistente. Para el **Nivel 2**, usando modelos rápidos y económicos (como Gemini 2.5 Flash o GPT-4o-mini), las pruebas académicas entran en capa gratuita (*free tier*) y en producción para una facultad el costo estimado es de apenas **USD $5 a $20 mensuales**.»

**9. «¿Por qué un proxy serverless en lugar de llamar a la API de IA directo desde el frontend en React?»**
> **Respuesta modelo:** «Por seguridad informática. Si colocáramos la clave de API (API key) en el código React del navegador, cualquier persona podría extraerla inspeccionando el sitio. El proxy serverless mantiene las credenciales ocultas en el servidor, aplica límites de uso (*rate limiting*) e inyecta el *prompt* del sistema con las reglas antialucinación.»

**10. «¿Cómo garantizas la privacidad de la voz y los datos del usuario según la LOPDP?»**
> **Respuesta modelo:** «El asistente está diseñado bajo privacidad por defecto: el reconocimiento de voz se procesa en la sesión del navegador sin grabar ni almacenar archivos de audio en servidores propios, las consultas son completamente **anónimas** (no piden cédula, nombre ni credenciales) y no existe conexión alguna con bases de datos sensibles como el SGA.»

**11. «¿Por qué una interfaz de voz estilo ChatGPT Voice si la persona ciega ya usa NVDA?»**
> **Respuesta modelo:** «NVDA es excelente para leer lo que existe en pantalla, pero sigue siendo un lector **secuencial**: para encontrar un dato puntual en una malla de 9 semestres o entender qué muestra una foto de laboratorio, el usuario debe pulsar decenas de teclas. La interfaz de voz complementa a NVDA —no lo reemplaza— permitiendo que con `Alt+A` el usuario pregunte en lenguaje natural y reciba en pocos segundos un resumen o descripción semántica directa vía `aria-live="polite"`.»

**12. «¿Cómo describe el asistente una fotografía o un video? ¿Analiza las imágenes en tiempo real?»**
> **Respuesta modelo:** «En nuestro enfoque priorizamos confiabilidad sobre improvisación: para el material visual institucional del portal (fotografías de laboratorios, eventos e ilustraciones 3D) almacenamos **descripciones semánticas curadas** en la fuente única de verdad (`site.ts`/JSON) que el asistente entrega en lenguaje natural al ser consultado, evitando interpretaciones erróneas de modelos de visión y manteniéndolo auditable por la facultad.»

---

### D. Sobre el Alcance e Implementación Práctica (Slide 10)

**13. «¿Qué tienes realmente programado hoy y qué falta por hacer?»**
> **Respuesta modelo:** «Al corte de hoy (avance hasta Capítulo II) tenemos: (1) el entorno de pruebas real desplegado con CI/CD en `dev-facultad.indoamericatech.com`, (2) la auditoría empírica completa de las 6 rutas con sus evidencias JSON/HTML/PNG y las 37 incidencias mapeadas línea por línea, y (3) el **prototipo funcional del Asistente Nivel 1** (`AssistantWidget.tsx`) con atajo `Alt+A`, Web Speech API y `aria-live`. En diciembre corregimos las 37 incidencias WCAG 2.2 AA e integramos el Nivel 2 (proxy + RAG), y en enero 2027 ejecutamos la re-auditoría y las pruebas con los 5 usuarios ciegos.»

**14. «¿Por qué usas `dev-facultad.indoamericatech.com` y no el portal oficial `facultad.indoamericatech.com`?»**
> **Respuesta modelo:** «Por buenas prácticas de ingeniería de software y gestión de riesgos. `dev-facultad` es una réplica exacta desplegada automáticamente desde GitHub Actions que nos permite desarrollar, auditar y probar con total seguridad sin interrumpir ni alterar el portal en producción hasta contar con la validación final y la aprobación institucional.»

---

## 6. Checklist Rápido 10 Minutos Antes de Exponer (Jueves)

- [ ] Abrir `PRESENTACION_TESIS/index.html` en **Google Chrome** (mejor soporte de `speechSynthesis` y `SpeechRecognition` en español).
- [ ] Verificar el **volumen del aula / parlantes** probando 3 segundos el audio de la Slide 4 antes de empezar.
- [ ] Pulsar **`F`** para pantalla completa y **`H`** si deseas ocultar los botones superiores del HUD para una vista más limpia.
- [ ] Recordar los 4 atajos clave: **`←` / `→`** avanzar, **`Esc`** silenciar audio o cerrar imagen ampliada, **`M`** ocultar Slide 7 si te piden ir más rápido, **`L`** puntero láser.
- [ ] Respirar hondo: **conoces el código, hiciste la auditoría real y tienes una demostración viva.**
