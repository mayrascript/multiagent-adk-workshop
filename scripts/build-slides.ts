import { mkdir, readFile, writeFile, copyFile, readdir, unlink } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { transpileModule, ScriptTarget, ModuleKind } from 'typescript';
import { slides, renderSlides } from '../workshop/slides/deck.js';
import { escapeHtml as e } from '../workshop/site/render.js';
import { workshopName } from '../workshop/site/steps.js';

export async function buildSlides({ cssName, themeName }: { cssName: string; themeName: string }) {
  const output = 'docs/slides';
  await mkdir(`${output}/assets`, { recursive: true });
  const revealDist = dirname(fileURLToPath(import.meta.resolve('reveal.js')));
  const revealModule = await readFile(join(revealDist, 'reveal.mjs'), 'utf8');
  const hash = (s: string) => createHash('sha256').update(s).digest('hex').slice(0, 12);
  const revealName = `reveal.${hash(revealModule)}.mjs`;
  const revealCss = await readFile(join(revealDist, 'reveal.css'), 'utf8');
  const revealCssName = `reveal.${hash(revealCss)}.css`;
  const client = transpileModule(await readFile('workshop/slides/client.ts', 'utf8'), {
    compilerOptions: { target: ScriptTarget.ES2022, module: ModuleKind.ES2022 },
  }).outputText.replace("from 'reveal.js'", `from './${revealName}'`);
  const clientName = `slides.${hash(client)}.js`;
  for (const name of await readdir(`${output}/assets`)) {
    if (/^(reveal|slides)\.[a-f0-9]+\.(mjs|js|css)$/.test(name) && ![revealName, revealCssName, clientName].includes(name)) await unlink(`${output}/assets/${name}`);
  }
  await writeFile(`${output}/assets/${revealName}`, revealModule);
  await writeFile(`${output}/assets/${revealCssName}`, revealCss);
  await writeFile(`${output}/assets/${clientName}`, client);
  await copyFile(join(revealDist, '../LICENSE'), `${output}/assets/reveal-LICENSE`);
  const index = slides.map((s, i) => `<li><a href="#/${e(s.id)}"><span>${s.appendix ? 'A' + (i - 24) : String(i + 1).padStart(2, '0')}</span>${e(s.title)}</a></li>`).join('');
  await writeFile(`${output}/index.html`, `<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#f9f6f0"><meta name="color-scheme" content="light dark"><title>${e(workshopName)} · Presentación</title>
<meta name="description" content="Presentación de MayraScript: agentes, tools, skills, arquitectura, orquestación y evaluación con Google ADK y TypeScript.">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; object-src 'none'; base-uri 'none'">
<script src="../guide-assets/${themeName}"></script><link rel="icon" href="../guide-assets/mayrascript-isotipo.png"><link rel="stylesheet" href="./assets/${revealCssName}"><link rel="stylesheet" href="../guide-assets/${cssName}"></head>
<body class="presentation"><a class="skip-link" href="#slide-stage">Saltar a las slides</a>
<header class="deck-toolbar"><a class="deck-brand" href="../" aria-label="MayraScript · Volver a la guía"><img src="../guide-assets/mayrascript-isotipo.png" width="34" height="34" alt=""><strong>MayraScript</strong></a><nav aria-label="Opciones de presentación"><a href="../" class="deck-back">Volver a la guía</a><button type="button" id="theme-toggle" aria-label="Modo oscuro" aria-pressed="false">◐<span class="sr-only"> Tema</span></button><button type="button" id="open-index" aria-haspopup="dialog">Índice</button><button type="button" id="fullscreen" aria-pressed="false">Pantalla completa</button></nav></header>
<main class="reveal" id="slide-stage" aria-label="Presentación del workshop" tabindex="-1"><div class="slides">${renderSlides()}</div></main>
<footer class="deck-controls"><span class="deck-hint">← → o espacio para avanzar</span><nav aria-label="Navegación de slides"><button id="slide-previous" type="button" aria-label="Slide o paso anterior">← Anterior</button><span id="slide-counter">1 / 25</span><button id="slide-next" type="button" aria-label="Slide o paso siguiente">Siguiente →</button></nav></footer>
<dialog id="slide-index" aria-labelledby="index-title"><div class="index-heading"><h2 id="index-title">El recorrido</h2><button type="button" id="close-index" aria-label="Cerrar índice">Cerrar ×</button></div><p>25 slides y 4 ejemplos de consulta</p><ol>${index}</ol></dialog>
<p class="sr-only" id="announcer" role="status" aria-live="polite"></p><noscript>Activa JavaScript para presentar con animaciones. También puedes <a href="../">leer la guía completa</a>.</noscript><script type="module" src="./assets/${clientName}"></script></body></html>`);
  console.log(`Presentación generada: ${slides.length} slides. Salida: ${output}/index.html`);
}
