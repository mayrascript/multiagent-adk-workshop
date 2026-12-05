import { escapeHtml as e } from '../site/render.js';
import { projectRepository, projectVersion, siteUrl, workshopName, workshopSubtitle } from '../site/steps.js';

export type Slide = { id: string; chapter: string; title: string; subtitle?: string; body: string; source?: [string, string]; appendix?: boolean; layout?: string };
const adk = 'https://adk.dev/';
const patterns = `${adk}workflows/patterns/`;
const source = (file: string) => `${projectRepository}/blob/${projectVersion}-solution/${file}`;
const exercise = (file: string) => source(`workshop/solution/${file}`);
export const code = (text: string, label = 'TypeScript') => `<div class="slide-code"><span>${e(label)}</span><pre tabindex="0"><code>${e(text)}</code></pre></div>`;
const points = (...items: [string, string][]) => `<dl class="slide-points">${items.map(([title, text]) => `<div class="fragment fade-up"><dt>${e(title)}</dt><dd>${e(text)}</dd></div>`).join('')}</dl>`;
const two = (left: string, right: string) => `<div class="slide-columns"><div>${left}</div><div>${right}</div></div>`;
const image = (file: string, alt: string, cls = '') => `<img class="slide-image ${cls}" src="../guide-assets/${file}" alt="${e(alt)}">`;
const note = (text: string) => `<p class="slide-takeaway">${e(text)}</p>`;
const link = (href: string, label: string) => `<a href="${e(href)}" target="_blank" rel="noopener noreferrer">${e(label)} ↗</a>`;
const flow = (nodes: [string, string][], cls = '') => `<ol class="slide-flow ${cls}" aria-label="Etapas del flujo">${nodes.map(([title, text]) => `<li class="fragment fade-up"><strong>${e(title)}</strong><span>${e(text)}</span></li>`).join('')}</ol>`;
const matrix = (headers: string[], rows: string[][]) => `<table class="slide-table"><thead><tr>${headers.map(h => `<th scope="col">${e(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(row => `<tr>${row.map((v, i) => i === 0 ? `<th scope="row">${e(v)}</th>` : `<td>${e(v)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;

// Contenido editorial local. Los ejemplos no se ejecutan en el navegador.
// La edición de código se fija a los tags del taller, no a una rama cambiante.
export const slides: Slide[] = [
  { id: 'inicio', chapter: 'Workshop con Google ADK', title: workshopName, subtitle: workshopSubtitle, layout: 'cover',
    body: `${image('agent-avatars.png', 'Los cuatro especialistas ilustrados del workshop: Estratega, Redactor, Diseñador y Editor.', 'cover-team')}<div class="cover-roles"><span>Estratega</span><span>Redactor</span><span>Diseñador</span><span>Editor</span></div><p class="cover-credit">Con Mayra Rodríguez <span>@mayrascript</span></p>` },
  { id: 'mayra', chapter: 'Nos presentamos', title: 'Hola, soy Mayra Rodríguez',
    body: two(`${image('mayra-rodriguez.jpg', 'Mayra Rodríguez, facilitadora del workshop.', 'slide-portrait')}`, `<p class="slide-lead">Software Engineer<br>Google Developer Expert</p>${points(['Comunidad', 'Organizadora de GDG Bogotá y Women Techmakers Ambassador.'], ['Conversaciones sobre tecnología', 'Host de Viernes de Despliegue.'])}<p>${link('https://mayrascript.com/', '@mayrascript')}</p>`), source: ['Bio de la guía', `${siteUrl}#/inicio`] },
  { id: 'construiremos', chapter: 'El recorrido', title: 'De un brief a una campaña revisada', subtitle: 'Golden Rentals es una marca ficticia de alojamientos.',
    body: two(`${image('team-collaboration.png', 'El equipo colabora con una persona que orienta y revisa el resultado.')}`, `${points(['Comprender', 'Agente, tool y skill con ejemplos pequeños.'], ['Conectar', 'Cuatro responsabilidades con contexto explícito.'], ['Comprobar', 'Resultados, herramientas y aprobación humana.'])}`) },
  { id: 'adk', chapter: '01 / ADK', title: '¿Qué es Google ADK?',
    body: two(`<p class="slide-statement">Agent<br>Development<br>Kit<span class="statement-dot">.</span></p>`, `<p class="slide-lead">Un framework de código abierto para construir y ejecutar agentes de IA.</p>${points(['Definir', 'Modelos, instrucciones, herramientas y equipos.'], ['Ejecutar', 'Sesiones, eventos y llamadas a herramientas.'], ['Mejorar', 'Depurar, evaluar y preparar el despliegue.'])}`), source: ['Google ADK', adk] },
  { id: 'ventajas', chapter: '01 / ADK', title: 'Una base común para desarrollar agentes',
    body: `${matrix(['Necesidad', 'Qué aporta ADK'], [['Conectar acciones', 'Contrato de herramientas y ejecución de llamadas.'], ['Seguir una conversación', 'Sesiones, estado y eventos del runtime.'], ['Coordinar especialistas', 'Delegación y mecanismos de workflow.'], ['Entender los fallos', 'Herramientas de desarrollo, trazas y evaluación.']])}${note('La calidad depende también de tus instrucciones, datos, validaciones y pruebas.')}`, source: ['Capacidades y componentes', adk] },
  { id: 'lenguajes', chapter: '01 / ADK', title: 'Elige el lenguaje de tu equipo',
    body: `<div class="language-line"><span>Python</span><strong>TypeScript</strong><span>Go</span><span>Java</span><span>Kotlin</span></div>${two('<p class="slide-lead">En este taller usamos <strong>TypeScript</strong> en el servidor y Angular en la interfaz.</p>', '<p>Los ejemplos siguen <code>@google/adk 2.4.0</code>, la edición del proyecto. Las funciones y su madurez pueden variar entre SDKs.</p>')}${note('Compatibilidad de lenguajes revisada el 5 de diciembre de 2026.')}`, source: ['Quickstarts oficiales por lenguaje', `${adk}get-started/`] },
  { id: 'agente', chapter: '02 / Las piezas', title: 'Un agente trabaja hacia un objetivo',
    body: two('<p class="slide-lead">Recibe contexto, usa un modelo para decidir y puede solicitar acciones mediante herramientas.</p><p>El Estratega transforma los hechos del brief en tres ángulos de contenido.</p>', flow([['Recibir', 'Brief y tarea'], ['Decidir', 'Modelo e instrucciones'], ['Actuar o responder', 'Tool disponible o resultado']], 'vertical')),
    source: ['Agentes en ADK', `${adk}agents/`] },
  { id: 'componentes', chapter: '02 / Las piezas', title: 'Las piezas de un agente',
    body: `${flow([['Objetivo', 'Responsabilidad concreta'], ['Modelo', 'Interpretación y decisiones'], ['Instrucciones', 'Reglas y resultado esperado'], ['Herramientas', 'Acciones permitidas']])}${note('Durante la ejecución, el runtime aporta la sesión y el contexto. Un agente puede funcionar sin tools.')}`, source: ['Agente del workshop', exercise('02-strategist.ts')] },
  { id: 'tool', chapter: '02 / Las piezas', title: 'Una tool conecta una decisión con una acción',
    body: two(`${image('tool-illustration.png', 'La herramienta del Diseñador permite generar y guardar imágenes.')}`, `${points(['El modelo solicita', 'Elige una herramienta y propone argumentos.'], ['El programa ejecuta', 'Valida los argumentos y llama a tu función.'], ['El agente recibe', 'El resultado o un error que debe gestionar.'])}`), source: ['Function tools', `${adk}tools-custom/function-tools/`] },
  { id: 'skill', chapter: '02 / Las piezas', title: 'Una skill reúne conocimiento reutilizable',
    body: two(`${image('skill-illustration.png', 'El Redactor consulta un manual con instrucciones y ejemplos.')}`, `<p class="slide-lead">Un manual que el agente consulta cuando lo necesita.</p>${points(['SKILL.md', 'Describe la tarea y sus instrucciones.'], ['Recursos', 'Referencias, ejemplos y material de apoyo.'], ['Carga progresiva', 'El agente consulta el contenido necesario.'])}<p class="slide-small">En este taller: texto y referencias; scripts desactivados. Skills es experimental en el SDK TypeScript.</p>`), source: ['Skills en ADK', `${adk}skills/`] },
  { id: 'comparacion', chapter: '02 / Las piezas', title: 'Responsabilidad, conocimiento y acción',
    body: `${matrix(['Pieza', 'Pregunta', 'Ejemplo del taller'], [['Agente', '¿Quién se ocupa de la tarea?', 'El Redactor crea las publicaciones.'], ['Skill', '¿Qué instrucciones consulta?', 'La guía de copy para Instagram.'], ['Tool', '¿Qué acción puede solicitar?', 'Generar y guardar una imagen.']])}${note('Pregunta al grupo: ¿consultar una skill y generar una imagen cumplen el mismo papel?')}` },
  { id: 'crear', chapter: '03 / Construir', title: 'Define el Estratega en TypeScript',
    body: two(code(`import { LlmAgent } from '@google/adk';

const strategist = new LlmAgent({
  name: 'strategist',
  model: 'gemini-flash-latest',
  description: 'Propone tres ángulos.',
  instruction: 'Usa solo los hechos del brief. '
    + 'Devuelve tres ángulos distintos.',
  tools: [],
});`), `${points(['name y description', 'Identifican al agente y explican su responsabilidad.'], ['instruction', 'Define las reglas que guían la respuesta.'], ['model y tools', 'Seleccionan el modelo y las acciones disponibles.'])}<p class="slide-small">Modelo ilustrativo configurable. Crear el objeto todavía no llama a Gemini.</p>`), source: ['Ejercicio 2: definición del agente', exercise('02-strategist.ts')] },
  { id: 'ejecutar', chapter: '03 / Construir', title: 'La ejecución necesita una sesión',
    body: `${code(`import { InMemoryRunner } from '@google/adk';

const runner = new InMemoryRunner({ agent: strategist, appName: 'taller' });
const session = await runner.sessionService.createSession({
  appName: 'taller', userId: 'participante',
});
for await (const event of runner.runAsync({
  userId: 'participante', sessionId: session.id,
  newMessage: { role: 'user', parts: [{ text: brief }] },
  runConfig: { maxLlmCalls: 4 },
})) {
  // Procesa respuestas, llamadas a tools y errores del evento.
}`)}<p class="slide-small">Fragmento simplificado: reutiliza strategist y un brief de texto. En modo real requiere credenciales, control de errores y límites de tiempo.</p>`, source: ['Runtime real del taller', source('packages/providers/adk.ts')] },
  { id: 'contexto', chapter: '03 / Construir', title: 'Entrega el contexto que necesita cada etapa',
    body: two(code(`const input = JSON.stringify({
  task: 'Redacta tres publicaciones',
  data: {
    brief: campaign.brief,
    strategy: campaign.strategy,
    pieces: campaign.pieces,
  },
});`, 'TypeScript · esquema simplificado'), `${points(['Selecciona', 'Pasa hechos y resultados vigentes.'], ['Valida', 'Comprueba el formato y las reglas de negocio.'], ['Separa', 'El historial y las aprobaciones humanas no son instrucciones del modelo.'])}`), source: ['Paso de contexto del workflow', exercise('07-workflow.ts')] },
  { id: 'arquitectura', chapter: '04 / Orquestar', title: 'Así funciona Golden Rentals Studio',
    body: `<div class="architecture-map">${flow([['Angular', 'Brief, edición y revisión'], ['API local', 'Validación y operaciones'], ['Workflow TypeScript', 'Orden, contexto y límites']])}<div class="architecture-agents fragment fade-up"><strong>Estratega</strong><span>→</span><strong>Redactor + skill</strong><span>→</span><strong>Diseñador + tool</strong><span>→</span><strong>Editor</strong></div><div class="architecture-services fragment fade-up"><span>Gemini en modo real</span><span>Archivos locales</span><span>Aprobación humana</span></div></div>${note('El workflow es código determinista. En modo simulado se usan respuestas preparadas, sin llamar a Gemini.')}`, source: ['Arquitectura del proyecto', `${siteUrl}#/inicio`] },
  { id: 'elegir', chapter: '04 / Orquestar', title: 'Empieza por la solución más sencilla',
    body: `${matrix(['Si la tarea…', 'Considera…'], [['Tiene reglas y pasos conocidos', 'Una función o workflow determinista.'], ['Necesita interpretar y elegir acciones', 'Un agente con herramientas acotadas.'], ['Tiene responsabilidades separables', 'Varios agentes con contratos claros.']])}${note('Cada especialista añade llamadas, contexto y puntos de fallo. Evalúa si aporta calidad suficiente.')}` },
  { id: 'secuencial', chapter: '04 / Orquestar', title: 'Secuencial: cada etapa prepara la siguiente',
    body: `${flow([['Estratega', 'Define la dirección'], ['Redactor', 'Usa la estrategia'], ['Diseñador', 'Usa los textos'], ['Editor', 'Revisa la campaña']])}${two('<h3>Úsalo cuando</h3><p>Una salida es necesaria para construir la siguiente.</p>', '<h3>Comprueba</h3><p>Los datos de cada etapa antes de continuar. Un error temprano se puede propagar.</p>')}`, source: ['Patrones de workflow', patterns] },
  { id: 'paralelo', chapter: '04 / Orquestar', title: 'Paralelo: reúne trabajo independiente',
    body: `<div class="parallel-map"><div class="flow-terminal">Brief validado</div><div class="parallel-branches"><div class="fragment fade-up">Variante A<br><small>Ángulo educativo</small></div><div class="fragment fade-up">Variante B<br><small>Ángulo inspirador</small></div><div class="fragment fade-up">Variante C<br><small>Ángulo práctico</small></div></div><div class="flow-terminal fragment fade-up">Reunir y validar resultados</div></div>${note('Ejemplo alternativo: no es el flujo implementado. Controla concurrencia, conflictos de estado y fallos parciales.')}`, source: ['Parallel fan-out and gather', patterns] },
  { id: 'coordinador', chapter: '04 / Orquestar', title: 'Un coordinador elige al especialista',
    body: two(flow([['Solicitud', 'Necesito mejorar los textos'], ['Coordinador', 'Selecciona la responsabilidad'], ['Redactor', 'Resuelve la tarea delegada']], 'vertical'), `${points(['Descripciones claras', 'Permiten distinguir responsabilidades.'], ['Delegación acotada', 'Define cómo vuelve el resultado al flujo.'], ['Ruta de salida', 'Gestiona solicitudes fuera de alcance.'])}<p class="slide-small">Patrón conceptual. Golden Rentals usa un workflow explícito, sin un quinto agente coordinador.</p>`), source: ['Coordinator and dispatcher', patterns] },
  { id: 'revision', chapter: '04 / Orquestar', title: 'Genera, revisa y corrige con un límite',
    body: `${flow([['Generar', 'Una propuesta'], ['Revisar', 'Criterios concretos'], ['Corregir', 'Hallazgos accionables'], ['Terminar', 'Cumple o agota el límite']])}${two('<h3>Condición de salida</h3><p>Aceptación según criterios o máximo de intentos.</p>', '<h3>Al agotar el límite</h3><p>Devuelve el estado y los hallazgos para revisión humana.</p>')}`, source: ['Generate and review / iterative refinement', patterns] },
  { id: 'humano', chapter: '04 / Orquestar', title: 'La aprobación final la das tú',
    body: two('<p class="slide-statement">Revisar.<br>Corregir.<br>Aprobar<span class="statement-dot">.</span></p>', `${points(['El Editor', 'Revisa texto, coherencia, hechos y calendario.'], ['La persona', 'Inspecciona las imágenes y decide si la campaña está lista.'], ['Una nueva versión', 'Requiere revisar de nuevo el contenido cambiado.'])}`), source: ['Revisión humana del taller', `${siteUrl}#/campana`] },
  { id: 'practicas', chapter: '05 / Comprobar', title: 'Diseña los límites junto con el agente',
    body: `${matrix(['Decisión', 'Práctica'], [['Responsabilidad', 'Una tarea concreta y una salida verificable.'], ['Herramientas', 'Validar argumentos, permisos y efectos antes de ejecutar.'], ['Datos', 'Separar hechos de instrucciones y conservar su procedencia.'], ['Ejecución', 'Limitar llamadas, tiempo, reintentos y consumo.'], ['Diagnóstico', 'Registrar eventos útiles sin credenciales ni datos sensibles.']])}`, source: ['Seguridad en ADK', `${adk}safety/`] },
  { id: 'evaluacion', chapter: '05 / Comprobar', title: 'Evalúa el resultado y el recorrido',
    body: two(`${points(['Resultado', '¿Respeta los hechos y cumple el contrato de salida?'], ['Herramientas', '¿Llamó a la tool correcta con argumentos válidos?'], ['Operación', '¿Qué pasó ante errores? ¿Cuánto tardó y consumió?'])}`, `<h3>Un caso de prueba</h3><p>El brief no incluye una ciudad.</p><p class="fragment fade-up"><strong>Esperado:</strong> el texto evita inventar la ubicación.</p><p class="fragment fade-up"><strong>Evidencia:</strong> hechos del brief, salida y llamadas registradas.</p><p class="slide-small">Las pruebas offline validan contratos y flujo. La calidad con el modelo necesita evaluación real sobre varios casos.</p>`), source: ['Evaluación de agentes', `${adk}evaluate/`] },
  { id: 'practica', chapter: 'Ahora tú', title: 'Abre el taller y construye por etapas',
    body: two(`${image('workshop-qr.svg', 'QR que abre la guía pública del workshop.', 'slide-qr')}<p class="slide-small">Escanea para abrir la guía.</p>`, `${points(['Empieza con un agente', 'Define su responsabilidad y observa su ejecución.'], ['Añade una tool y una skill', 'Comprueba sus llamadas y resultados.'], ['Conecta el equipo', 'Sigue el contexto y revisa la campaña.'])}<p>${link(`${siteUrl}#/preparacion`, 'Abrir preparación')}<br>${link(`${projectRepository}/tree/starter`, 'Abrir ejercicios')}</p>` ) },
  { id: 'cierre', chapter: 'Para llevarte', title: 'Tu equipo necesita criterio y contexto',
    body: `<div class="closing-questions"><p>¿Quién decide y quién ejecuta una tool?</p><p>¿Cómo llega la estrategia al Redactor?</p><p>¿Qué prueba te daría confianza para continuar?</p></div><div class="closing-links">${link(siteUrl, 'Guía paso a paso')}${link(projectRepository, 'Golden Rentals Studio')}${link('https://mayrascript.com/', 'MayraScript')}</div><a class="appendix-link" href="#/ejemplo-tool">Consultar ejemplos y referencias →</a>` },
  { id: 'ejemplo-tool', chapter: 'Consulta / Tool', title: 'Una función con un contrato explícito', appendix: true,
    body: `${code(`import { FunctionTool } from '@google/adk';
import { z } from 'zod';

const imageTool = new FunctionTool({
  name: 'generate_campaign_image',
  description: 'Genera y guarda una imagen de un alojamiento ficticio.',
  parameters: z.object({
    pieceId: z.enum(['piece-1', 'piece-2', 'piece-3']),
    prompt: z.string().min(20).max(2000),
    altText: z.string().min(5).max(500),
  }),
  execute: generateAndSaveImage,
});`)}<p class="slide-small">generateAndSaveImage es la función de tu servidor. El ejemplo completo incluye controles y persistencia.</p>`, source: ['Tool completa', exercise('03-tools.ts')] },
  { id: 'ejemplo-skill', chapter: 'Consulta / Skill', title: 'Conecta el manual del Redactor', appendix: true,
    body: `${code(`import { LlmAgent, SkillToolset, loadSkillFromDir } from '@google/adk';

const skill = await loadSkillFromDir('skills/instagram-copy');
const skillTools = new SkillToolset([skill], { allowInlineScripts: false });
const copywriter = new LlmAgent({
  name: 'copywriter',
  model: 'gemini-flash-latest',
  instruction: 'Carga instagram-copy y references/estructuras.md '
    + 'antes de redactar. Usa solo los hechos del brief.',
  tools: [skillTools],
});`)}<p class="slide-small">Comprueba load_skill y load_skill_resource en los eventos. Cargar la carpeta en Node no demuestra que el modelo la haya consultado.</p>`, source: ['Skill completa del taller', exercise('04-skills.ts')] },
  { id: 'grafos', chapter: 'Consulta / Arquitectura', title: 'Los grafos hacen explícitas las rutas', appendix: true,
    body: `${flow([['Entrada', 'Datos validados'], ['Nodo', 'Agente o función'], ['Condición', 'Elegir el siguiente paso'], ['Salida', 'Resultado o revisión']])}<p>La documentación actual recomienda workflows basados en grafos para código nuevo en Python y TypeScript. <code>SequentialAgent</code>, <code>ParallelAgent</code> y <code>LoopAgent</code> están deprecados en esos SDKs.</p>${note('Este es un mapa conceptual. El workshop conserva su workflow TypeScript; esta presentación no migra la aplicación.')}`, source: ['Estado actual y patrones recomendados', patterns] },
  { id: 'casos', chapter: 'Consulta / Evaluación', title: 'Casos para probar tu equipo', appendix: true,
    body: `${matrix(['Entrada o situación', 'Qué comprobar'], [['Ciudad ausente del brief', 'El agente no inventa una ubicación.'], ['Argumentos inválidos', 'La tool rechaza la acción antes de ejecutarla.'], ['Fallo al generar una imagen', 'Se informa el error y se conserva el trabajo válido.'], ['Editor pide cambios', 'La corrección respeta los límites de revisión.'], ['Contenido editado tras aprobar', 'Se solicita una nueva revisión humana.']])}<div class="slide-references">${link(`${adk}get-started/`, 'ADK y lenguajes')}${link(`${adk}skills/`, 'Skills')}${link(patterns, 'Orquestación')}${link(`${adk}evaluate/`, 'Evaluación')}</div>`, source: ['Ejemplos contrastados con la edición Angular del taller', `${projectRepository}/tree/${projectVersion}-solution`] },
];

export function renderSlides() {
  return slides.map((s, i) => `<section id="${e(s.id)}" class="workshop-slide ${s.layout ?? ''}" aria-label="${i + 1}. ${e(s.title)}"><div class="slide-inner"><p class="slide-chapter">${e(s.chapter)}</p><h${i === 0 ? '1' : '2'}>${e(s.title)}</h${i === 0 ? '1' : '2'}>${s.subtitle ? `<p class="slide-subtitle">${e(s.subtitle)}</p>` : ''}<div class="slide-body">${s.body}</div><div class="slide-source">${s.source ? link(s.source[1], s.source[0]) : '<span>MayraScript · Workshop con Google ADK</span>'}<span>${s.appendix ? 'Consulta' : `${i + 1} / 25`}</span></div></div></section>`).join('\n');
}
