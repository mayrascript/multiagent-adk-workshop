import { expect, it } from 'vitest';
import { readFile } from 'node:fs/promises';
import { slides, renderSlides, code } from '../workshop/slides/deck.js';

it('mantiene un recorrido principal y un apéndice con enlaces únicos y válidos', () => {
  expect(slides.filter(s => !s.appendix)).toHaveLength(25);
  expect(slides.filter(s => s.appendix)).toHaveLength(4);
  const ids = slides.map(s => s.id);
  expect(new Set(ids).size).toBe(ids.length);
  for (const match of renderSlides().matchAll(/href="#\/([^"/]+)"/g)) expect(ids).toContain(match[1]);
  for (const id of ids) expect(id).toMatch(/^[a-z][a-z-]+$/);
});

it('renderiza ejemplos como texto y nunca ejecuta código de una slide', () => {
  const html = code('</code><script>alert("x")</script>');
  expect(html).not.toContain('<script>');
  expect(html).toContain('&lt;script&gt;');
  expect(html).toContain('&quot;x&quot;');
});

it('usa recursos locales existentes y referencias públicas de consulta', async () => {
  for (const match of renderSlides().matchAll(/src="\.\.\/guide-assets\/([^"]+)"/g)) {
    const data = await readFile(`docs/guide-assets/${match[1]}`);
    expect(data.byteLength).toBeGreaterThan(0);
  }
  for (const slide of slides) if (slide.source) expect(new URL(slide.source[1]).protocol).toBe('https:');
});

it('genera la presentación sin imports npm ni dependencias remotas en el navegador', async () => {
  const html = await readFile('docs/slides/index.html', 'utf8');
  expect(html).toContain('id="slide-index"');
  expect(html.match(/class="workshop-slide /g)).toHaveLength(29);
  const scriptPaths = [...html.matchAll(/<script[^>]+src="([^"]+)"/g)].map(m => m[1]);
  expect(scriptPaths).toHaveLength(2);
  for (const path of scriptPaths) {
    expect(path).not.toMatch(/^https?:/);
    const js = await readFile(`docs/slides/${path}`, 'utf8');
    expect(js).not.toContain("from 'reveal.js'");
  }
  const guide = await readFile('docs/index.html', 'utf8');
  expect(guide).toContain('href="./slides/"');
  expect(html).not.toContain('api.github.com');
});
