// @ts-nocheck
import { SHAPES } from '../shapes';
// Motor dos filmes: cada cena é uma função pura do tempo, desenhada num palco de 1920 por 1080.
const clamp01 = (v) => Math.min(1, Math.max(0, v));
const seg = (t, a, b) => clamp01((t - a) / (b - a));
const lerp = (a, b, p) => a + (b - a) * p;
const eo = (x) => 1 - Math.pow(1 - x, 3);
const ei = (x) => x * x * x;
const eio = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const eob = (x, o = 1.4) => 1 + (o + 1) * Math.pow(x - 1, 3) + o * Math.pow(x - 1, 2);
const EASE = { outCubic: eo, inOutCubic: eio, outBack: eob };

/** Valor animado: número fixo ou lista de [tempo, valor, curva até o próximo]. */
const key = (k, t) => {
  if (!Array.isArray(k)) return k;
  let i = 0;
  while (i < k.length - 1 && t >= k[i + 1][0]) i++;
  if (i === k.length - 1 || t <= k[i][0]) return k[i][1];
  return lerp(k[i][1], k[i + 1][1], (EASE[k[i][2]] || eio)(seg(t, k[i][0], k[i + 1][0])));
};

export function createFilm(host, film) {
  const root = host.shadowRoot || host.attachShadow({ mode: 'open' });
  root.innerHTML = '';
  const style = document.createElement('style');
  const stage = document.createElement('div');
  stage.id = 'stage';
  root.append(style, stage);
  const css = new Set([
    `:host{display:block;position:relative;overflow:hidden}#stage{position:absolute;left:0;top:0;width:1920px;height:1080px;transform-origin:0 0;line-height:1.5;--sans:'Hanken Grotesk Variable',system-ui,sans-serif;--display:'Gabarito Variable',var(--sans)}.cena{position:absolute;inset:0;overflow:hidden}.fundo{position:absolute;inset:0;overflow:hidden}.fundo svg{position:absolute;left:0;top:0;overflow:visible;will-change:transform}.ground>:not(.fundo){z-index:1}`,
    film.css
  ]);
  const paint = () => (style.textContent = [...css].join('\n'));
  paint();

  let scale = 1, mounted = stage;
  const h = (html) => {
    const t = document.createElement('template');
    t.innerHTML = html.trim();
    if (t.content.childElementCount === 1) return t.content.firstElementChild;
    const d = document.createElement('div');
    d.style.display = 'contents';
    d.append(t.content);
    return d;
  };
  const center = (el, dx = 0, dy = 0) => {
    const r = el.getBoundingClientRect(), s = stage.getBoundingClientRect();
    return [(r.left + r.width / 2 - s.left) / scale + dx, (r.top + r.height / 2 - s.top) / scale + dy];
  };
  const scenes = {};
  const kit = {
    seg, lerp, eo, ei, eio, eob, h, center,
    get stage() { return mounted; },
    scene: (id, def) => (scenes[id] = def),
    css: (t) => css.add(t),
    module: (name) => film.modules[name],
    typist: (text, t0, cps) => ({ count: (t) => Math.max(0, Math.min(text.length, Math.floor((t - t0) * cps))) }),
    count(el, t, t0, t1) {
      const full = (el.dataset.full ??= el.textContent);
      const end = parseFloat(full.replace(/[^\d,]/g, '').replace(',', '.'));
      const p = eo(seg(t, t0, t1));
      el.textContent = p === 1 ? full : 'R$\u00a0' + (end * (0.5 + p / 2)).toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+,)/g, '.');
    },
    cursor() {
      const el = h('<svg width="76" height="76" viewBox="0 0 24 24" style="position:absolute;left:0;top:0;z-index:5;overflow:visible;filter:drop-shadow(0 8px 10px rgb(0 0 0/.35))"><circle cx="5" cy="4" r="9" fill="none" stroke="#fff" stroke-width="1.5"/><path d="M5 3v16l4.500-4.200 3 6.700 2.700-1.200-3-6.600H18Z" fill="#111" stroke="#fff" stroke-width="1.300" stroke-linejoin="round"/></svg>');
      mounted.append(el);
      const ring = el.firstElementChild, c = { keys: [], clicks: [], visible: () => 1 };
      c.render = (t) => {
        const ks = c.keys.map((k) => ({ t: k.t, at: typeof k.at === 'function' ? k.at() : k.at }));
        const [a, b] = [ks[0], ks[ks.length - 1]], p = eio(seg(t, a.t, b.t));
        const click = c.clicks.map((k) => t - k).find((d) => d >= 0 && d < 0.45);
        el.style.transform = `translate(${lerp(a.at[0], b.at[0], p) - 16}px,${lerp(a.at[1], b.at[1], p) - 12}px) scale(${click !== undefined && click < 0.14 ? 0.88 : 1})`;
        el.style.opacity = c.visible(t);
        ring.style.opacity = click === undefined ? 0 : 1 - click / 0.45;
        ring.setAttribute('r', click === undefined ? 1 : 3 + click * 26);
      };
      return c;
    }
  };

  const mix = (a, b, p) => `color-mix(in srgb, ${a} ${p}%, ${b})`;
  const W = {
    sombra: 'box-shadow:0 50px 90px -30px color-mix(in srgb, var(--ink) 55%, transparent), 0 10px 26px color-mix(in srgb, var(--ink) 16%, transparent)',
    cam: (id, t) => { const c = film.plan.scenes.find((s) => s.id === id).cam; return { zoom: key(c.zoom, t), x: key(c.x ?? 0, t), y: key(c.y ?? 0, t) }; },
    sobe: (_, el, t, t0, dy = 40) => { const p = eo(seg(t, t0, t0 + 0.45)); el.style.opacity = p; el.style.transform = `translateY(${(1 - p) * dy}px)`; },
    /** Parede com uma luz no alto e os objetos grandes do fundo. */
    cena(_, id, ground, chao) {
      const c = `var(--${chao})`, back = h('<div class="fundo"></div>');
      back.style.background = `radial-gradient(1100px 820px at 22% 6%, ${mix(c, '#fff', 84)}, transparent), linear-gradient(135deg, ${c}, ${mix(c, '#000', 86)})`;
      const things = film.plan.scenes.find((s) => s.id === id).things.map((th, i) => {
        const s = SHAPES[th.shape || film.shape], v = `var(--${th.color})`, g = `${id}-${i}`;
        const el = h(`<svg viewBox="${s.box}" preserveAspectRatio="none" width="${th.at[2]}" height="${th.at[3]}"><defs><radialGradient id="${g}" cx=".3" cy=".2" r="1"><stop offset="0" style="stop-color:${mix(v, '#fff', 78)}"/><stop offset=".45" style="stop-color:${v}"/><stop offset="1" style="stop-color:${mix(v, '#000', 72)}"/></radialGradient></defs><path d="${s.d}" fill="url(#${g})"/></svg>`);
        back.append(el);
        return { th, el };
      });
      ground.prepend(back);
      return (t) => things.forEach(({ th, el }) => {
        const z = key(th.size ?? 1, t), turn = th.turn ? th.turn(t) : 0;
        el.style.transform = `translate(${key(th.x ?? th.at[0], t) - th.at[2] / 2}px,${key(th.y ?? th.at[1], t) - th.at[3] / 2}px) scale(${z}) rotate(${turn}deg)`;
      });
    }
  };

  const fit = () => { scale = host.clientWidth / 1920; stage.style.transform = `scale(${scale})`; };
  fit();
  film.scenes(kit, W);
  const list = film.plan.scenes.map((s) => {
    mounted = h('<div class="cena"></div>');
    stage.append(mounted);
    const def = scenes[s.id];
    def.init(kit);
    paint();
    return { def, el: mounted };
  });

  const DUR = 4.2;
  let shown = -1;
  return {
    duration: DUR * list.length,
    fit,
    render(t) {
      const i = Math.min(list.length - 1, Math.floor(t / DUR));
      if (i !== shown) { list.forEach((s, j) => (s.el.style.display = i === j ? '' : 'none')); shown = i; }
      list[i].def.render(t - i * DUR);
    }
  };
}
