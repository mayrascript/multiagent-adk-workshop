import Reveal from 'reveal.js';

const host = document.querySelector<HTMLElement>('.reveal')!;
const sections = [...host.querySelectorAll<HTMLElement>('.workshop-slide')];
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const narrow = window.matchMedia('(max-width: 600px)');
const indexDialog = document.querySelector<HTMLDialogElement>('#slide-index')!;
const indexButton = document.querySelector<HTMLButtonElement>('#open-index')!;
const counter = document.querySelector<HTMLElement>('#slide-counter')!;
const announce = document.querySelector<HTMLElement>('#announcer')!;
const fullscreen = document.querySelector<HTMLButtonElement>('#fullscreen')!;
const previous = document.querySelector<HTMLButtonElement>('#slide-previous')!;
const next = document.querySelector<HTMLButtonElement>('#slide-next')!;

const size = () => narrow.matches ? { width: window.innerWidth, height: Math.max(400, window.innerHeight - 144) } : { width: 1280, height: 720 };
const deck = new Reveal(host, {
  ...size(), margin: 0, minScale: 0.15, maxScale: 1.8,
  embedded: true, hash: true, history: true, hashOneBasedIndex: false,
  controls: false, progress: false, slideNumber: false, center: false,
  transition: reducedMotion.matches ? 'none' : 'fade', transitionSpeed: 'fast',
  backgroundTransition: 'none', fragments: !reducedMotion.matches,
  autoSlide: 0, autoAnimate: false, overview: false, touch: true,
  scrollActivationWidth: null, view: 'slide',
  keyboardCondition: (event: KeyboardEvent) => !indexDialog.open && !['SELECT', 'INPUT', 'TEXTAREA', 'PRE'].includes(document.activeElement?.tagName ?? '') && !(['BUTTON', 'A'].includes(document.activeElement?.tagName ?? '') && [' ', 'Enter'].includes(event.key)),
});
function update() {
  const slide = deck.getCurrentSlide();
  const i = sections.indexOf(slide);
  counter.textContent = i < 25 ? `${i + 1} / 25` : `Consulta ${i - 24} / 4`;
  document.title = `${slide.querySelector('h1,h2')?.textContent} · MayraScript`;
  previous.disabled = deck.isFirstSlide() && !slide.querySelector('.fragment.visible');
  next.disabled = deck.isLastSlide() && !slide.querySelector('.fragment:not(.visible)');
  indexDialog.querySelectorAll('a').forEach(link => {
    if (link.hash === `#/${slide.id}`) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  announce.textContent = `${counter.textContent}. ${slide.querySelector('h1,h2')?.textContent}`;
}
function validRoute() {
  const id = location.hash.replace(/^#\//, '').split('/')[0];
  if (id && !sections.some(s => s.id === id)) history.replaceState(null, '', '#/inicio');
}
validRoute();
await deck.initialize();
document.body.classList.add('deck-ready');
deck.on('slidechanged', () => { update(); deck.getCurrentSlide().querySelector('.slide-inner')?.scrollTo(0, 0); });
deck.on('fragmentshown', update);
deck.on('fragmenthidden', update);
update();
window.addEventListener('hashchange', () => {
  validRoute();
  const id = location.hash.replace(/^#\//, '').split('/')[0];
  const i = sections.findIndex(s => s.id === id);
  if (i >= 0 && deck.getIndices().h !== i) deck.slide(i);
});
previous.addEventListener('click', () => { deck.prev(); update(); });
next.addEventListener('click', () => { deck.next(); update(); });
document.querySelector('.skip-link')!.addEventListener('click', event => {
  event.preventDefault();
  host.focus();
});
indexButton.addEventListener('click', () => indexDialog.showModal());
document.querySelector('#close-index')!.addEventListener('click', () => indexDialog.close());
indexDialog.addEventListener('close', () => indexButton.focus());
indexDialog.addEventListener('click', event => {
  const a = (event.target as HTMLElement).closest<HTMLAnchorElement>('a');
  if (!a) return;
  event.preventDefault();
  indexDialog.close();
  deck.slide(sections.findIndex(s => `#/${s.id}` === a.hash));
  update();
});
fullscreen.hidden = !document.fullscreenEnabled;
fullscreen.addEventListener('click', async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch { announce.textContent = 'La pantalla completa no está disponible. Puedes seguir navegando con las flechas.'; }
});
document.addEventListener('fullscreenchange', () => {
  fullscreen.textContent = document.fullscreenElement ? 'Salir de pantalla completa' : 'Pantalla completa';
  fullscreen.setAttribute('aria-pressed', String(Boolean(document.fullscreenElement)));
});
function configureLayout() { deck.configure(size()); deck.layout(); }
window.addEventListener('resize', configureLayout);
reducedMotion.addEventListener('change', () => {
  deck.configure({ transition: reducedMotion.matches ? 'none' : 'fade', fragments: !reducedMotion.matches });
  update();
});
