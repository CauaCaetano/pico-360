import './calma.js';
import { semMovimento, entra } from './viva.js';
const topo = document.querySelector('.topo'), cheio = () => topo.classList.toggle('cheio', scrollY > innerWidth * .06); addEventListener('scroll', cheio, { passive: true }); cheio();
if (!semMovimento) { const r = document.documentElement.classList; r.add('gira', 'abre'); setTimeout(() => r.remove('abre'), 2900); }
entra('.p-s, .p-roda, .p-cartas figure, .p-lugar section', '0px 0px -12% 0px');
// A volta: um ponto dourado anda pelo caminho de lajes de 0° a 360°, primeiro sozinho e depois junto com a rolagem.
const g = document.querySelector('.p-gira');
if (g) {
  const trilho = g.querySelector('.trilho'), feito = g.querySelector('.feito'), ponto = g.querySelector('circle'), marcas = [...g.querySelectorAll('text')], total = trilho.getTotalLength(), onde = { 0: 0, 180: .56, 270: .9, 360: 1 };
  const poe = p => { const q = trilho.getPointAtLength(total * p); ponto.setAttribute('cx', q.x); ponto.setAttribute('cy', q.y); feito.style.strokeDashoffset = 1 - p; for (const m of marcas) m.classList.toggle('luz', p >= onde[m.dataset.g] - .015); };
  if (semMovimento) poe(1); else {
    let pronto = 0; const t0 = performance.now() + 700, abre = t => { const p = Math.min(1, Math.max(0, (t - t0) / 3400)); poe(p < .5 ? 2 * p * p : 1 - (2 - 2 * p) ** 2 / 2); p < 1 ? requestAnimationFrame(abre) : pronto = 1; }; poe(0); requestAnimationFrame(abre);
    let pede = 0; addEventListener('scroll', () => { if (pronto && !pede) pede = requestAnimationFrame(() => { pede = 0; poe(1 - Math.min(1, scrollY / (g.clientHeight * .8 || 1))); }); }, { passive: true });
  }
}
