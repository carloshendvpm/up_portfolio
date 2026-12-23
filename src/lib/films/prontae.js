// @ts-nocheck
import { asset } from '$app/paths';
import { SHAPES } from '../shapes';

// Badalada: balanço que morre aos poucos, usado no sino e na logo.
const ding = (t, t0) => (t < t0 ? 0 : Math.exp(-(t - t0) * 3.2) * Math.sin((t - t0) * 34) * 9);
const mark = (cls = '') => `<svg class="${cls}" viewBox="0 0 100 82" style="overflow:visible"><path d="${SHAPES.sino.d}" fill="currentColor"/></svg>`;
const rays = '<svg class="raios" viewBox="-100 -60 200 60" style="overflow:visible"><g fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round"><path pathLength="1" d="M-62-18-88-34"/><path pathLength="1" d="M-34-42-48-70"/><path pathLength="1" d="M0-52V-84"/><path pathLength="1" d="M34-42 48-70"/><path pathLength="1" d="M62-18 88-34"/></g></svg>';
const phone = (cls, imgs) => `<div class="fone ${cls}">${imgs.map((s) => `<img alt="" src="${asset(`telas/${s}.webp`)}">`).join('')}</div>`;
const drawRays = (el, t, t0) => {
  const p = Math.min(1, Math.max(0, (t - t0) / 0.5));
  el.style.opacity = t < t0 ? 0 : 1 - Math.max(0, (t - t0 - 0.25) / 0.35);
  el.querySelectorAll('path').forEach((r) => (r.style.strokeDasharray = `${p} 2`));
};

const plan = {
  scenes: [
    { id: 'hook', things: [{ at: [1500, 780, 1180, 968], color: 'mid', y: [[0, 860, 'outCubic'], [1.05, 780]] }] },
    { id: 'name', things: [{ at: [1560, 860, 1500, 1230], color: 'gold2', x: [[0, 1760, 'outCubic'], [1.05, 1560]] }] },
    { id: 'menu', things: [{ at: [420, 1010, 1100, 902], color: 'areia' }] },
    { id: 'panel', cam: { zoom: [[0, 1], [1.2, 1, 'inOutCubic'], [2.1, 1.9]], x: [[0, 0], [1.2, 0, 'inOutCubic'], [2.1, 20]], y: [[0, 0], [1.2, 0, 'inOutCubic'], [2.1, 40]] }, things: [{ at: [1700, 260, 900, 738], color: 'gold' }, { at: [130, 900, 800, 656], color: 'mid' }] },
    { id: 'cook', things: [{ at: [1650, 960, 1000, 820], color: 'noite2' }] },
    { id: 'ready', things: [{ at: [560, 760, 860, 705], color: 'ground', turn: (t) => ding(t, 0.5) * 0.8 }] },
    { id: 'end', things: [{ at: [960, 700, 1700, 1394], color: 'mid', size: [[0, 0.92, 'outCubic'], [1.05, 1]] }] }
  ]
};

const css = `#stage{--ground:#c2410c;--main:#fff3dc;--second:#fffaf0;--gold:#ffb938;--gold2:#f3a21c;--mid:#9c330a;--areia:#f6dfb4;--ink:#2a1008;--noite2:#46200f;color:var(--main);font-family:var(--sans)}
#stage *{box-sizing:border-box}h1,h2,p{margin:0}.ground{position:absolute;inset:0;background:var(--ground)}
.line{position:absolute;font-family:var(--display);font-weight:800;font-size:150px;line-height:1.02;letter-spacing:-.025em}
.fone{position:absolute;border-radius:62px;overflow:hidden;border:12px solid #17100d;background:#fff;box-shadow:0 60px 90px -30px rgb(42 16 8/.6)}.fone img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:top}
.raios{position:absolute}.tela{position:absolute;inset:0;transform-origin:50% 50%}
.nome{display:flex;align-items:center;justify-content:center;gap:44px;font-family:var(--display);font-weight:800;font-size:300px;line-height:1;letter-spacing:-.045em}`;

const scenes = (kit, W) => {
  const { seg, eo, ei, eio, eob, lerp } = kit;

  kit.scene('hook', {
    init() {
      kit.css(`.fala{position:absolute;left:110px;padding:34px 56px 40px;border-radius:64px 64px 64px 14px;background:var(--second);color:var(--ink);font-size:84px;font-weight:600;line-height:1.1;letter-spacing:-.02em;transform-origin:0 100%}`);
      const g = kit.h(`<div class="ground"><h1 class="line" style="left:110px;top:130px;font-size:168px">Esperar é chato.</h1>${['Tá pronto?', 'E agora?', 'Moço, e o meu?'].map((f, i) => `<div class="fala" style="top:${410 + i * 195}px;${W.sombra}">${f}</div>`).join('')}</div>`);
      kit.stage.append(g);
      this.pinta = W.cena(kit, 'hook', g, 'ground');
      this.falas = [...g.querySelectorAll('.fala')];
    },
    render(t) {
      this.pinta(t);
      this.falas.forEach((f, i) => {
        const p = seg(t, 0.35 + i * 0.85, 0.75 + i * 0.85);
        f.style.opacity = Math.min(1, p * 4);
        f.style.transform = `scale(${0.6 + 0.4 * eob(p, 1.6)})`;
      });
    }
  });

  kit.scene('name', {
    init() {
      const g = kit.h(`<div class="ground"><div class="nome" style="position:absolute;left:0;right:0;top:300px;color:var(--ink)"><span class="n-sino" style="position:relative;width:330px;color:var(--ground)">${mark()}<span style="position:absolute;left:50%;top:0">${rays}</span></span><span class="n-texto">prontaê</span></div>
<h2 class="line" style="left:0;width:1920px;text-align:center;top:760px;font-size:120px;color:var(--ink)">O Prontaê avisa a hora.</h2></div>`);
      kit.stage.append(g);
      this.pinta = W.cena(kit, 'name', g, 'gold');
      this.sino = g.querySelector('.n-sino > svg'); this.raios = g.querySelector('.raios'); this.texto = g.querySelector('.n-texto'); this.line = g.querySelector('.line');
      this.raios.style.cssText += 'width:330px;left:-165px;top:-110px';
      this.sino.style.transformOrigin = '50% 100%';
    },
    render(t) {
      this.pinta(t);
      const p = eio(seg(t, -0.1, 0.75));
      this.sino.style.transform = `translate(${(1 - p) * 460}px,${(1 - p) * 420}px) scale(${lerp(6, 1, p)}) rotate(${ding(t, 1)}deg)`;
      drawRays(this.raios, t, 1);
      const n = eo(seg(t, 0.6, 1.05));
      this.texto.style.opacity = n; this.texto.style.transform = `translateX(${(1 - n) * -40}px)`;
      W.sobe(kit, this.line, t, 1.25);
    }
  });

  kit.scene('menu', {
    init() {
      kit.css(`.prato{position:absolute;border-radius:50%;overflow:hidden;box-shadow:0 50px 70px -20px rgb(42 16 8/.5)}.prato img{position:absolute;inset:-12.500%;width:125%;height:125%}.toque{position:absolute;width:110px;height:110px;margin:-55px;border-radius:50%;background:rgb(42 16 8/.28);border:5px solid #fff}`);
      const g = kit.h(`<div class="ground"><h2 class="line" style="left:110px;top:130px;width:1050px;color:var(--ink)">O cliente pede pelo link.</h2>
<div class="prato" style="left:110px;top:560px;width:620px;height:620px"><img alt="" src="${asset('pratos/baiao.webp')}"></div><div class="prato" style="left:690px;top:640px;width:440px;height:440px"><img alt="" src="${asset('pratos/escondidinho.webp')}"></div>
${phone('m-fone', ['prontae-menu', 'prontae-carrinho'])}<div class="toque"></div></div>`);
      kit.stage.append(g);
      this.pinta = W.cena(kit, 'menu', g, 'main');
      this.fone = g.querySelector('.fone'); this.fone.style.cssText = 'left:1260px;top:60px;width:478px;height:1012px';
      this.depois = this.fone.lastElementChild; this.toque = g.querySelector('.toque'); this.pratos = [...g.querySelectorAll('.prato')];
    },
    render(t) {
      this.pinta(t);
      const p = eo(seg(t, -0.3, 0.5));
      this.fone.style.transform = `translateY(${(1 - p) * 260}px)`;
      this.pratos.forEach((el, i) => { const q = seg(t, 0.1 + i * 0.2, 0.75 + i * 0.2); el.style.transform = `translateY(${(1 - eo(q)) * 560}px) rotate(${-50 + eo(q) * 50 + t * 4}deg)`; });
      this.depois.style.clipPath = `inset(0 0 0 ${(1 - eio(seg(t, 1.95, 2.45))) * 100}%)`;
      this.toque.style.opacity = seg(t, 1.35, 1.55) - seg(t, 2, 2.2);
      this.toque.style.left = '1378px'; this.toque.style.top = '714px';
      this.toque.style.transform = `scale(${t > 1.75 && t < 1.95 ? 0.72 : 1 + (1 - eo(seg(t, 1.35, 1.7))) * 0.6})`;
    }
  });

  kit.scene('panel', {
    init() {
      kit.css(`.janela{position:absolute;left:192px;top:60px;width:1536px;height:960px;border-radius:22px;overflow:hidden}.janela img{width:100%;height:100%;display:block}.alvo{position:absolute;width:2px;height:2px;left:604px;top:638px}.selo{position:absolute;left:1000px;top:560px;padding:10px 60px 26px;border:24px solid var(--gold);border-radius:44px;background:var(--ink);color:var(--gold);font:800 210px/1 var(--display)}`);
      const g = kit.h(`<div class="ground"><div class="tela"><div class="janela" style="${W.sombra}"><img alt="" src="${asset('telas/prontae-painel.webp')}"><i class="alvo"></i></div></div><div class="selo">Aceito</div></div>`);
      kit.stage.append(g);
      this.pinta = W.cena(kit, 'panel', g, 'ground');
      this.tela = g.querySelector('.tela'); this.janela = g.querySelector('.janela'); this.selo = g.querySelector('.selo');
      const alvo = g.querySelector('.alvo'), cur = (this.cur = kit.cursor());
      cur.keys = [{ t: 1.7, at: [1700, 980] }, { t: 2.55, at: () => kit.center(alvo) }]; cur.clicks = [2.75]; cur.visible = (t) => seg(t, 1.7, 1.9) - seg(t, 3.1, 3.3);
    },
    render(t) {
      this.pinta(t);
      const c = W.cam('panel', t);
      this.tela.style.transform = `scale(${c.zoom}) translate(${-c.x}px,${-c.y}px)`;
      this.janela.style.transform = `translateY(${(1 - eo(seg(t, -0.25, 0.55))) * 150}px)`;
      const k = ei(seg(t, 2.85, 3.08)), treme = t > 3.08 ? Math.exp(-(t - 3.08) * 11) * Math.sin((t - 3.08) * 42) : 0;
      this.selo.style.opacity = seg(t, 2.85, 2.95);
      this.selo.style.transform = `rotate(${-6 + treme * 1.4}deg) scale(${2.1 - 1.1 * k - treme * 0.03})`;
      this.cur.render(t);
    }
  });

  kit.scene('cook', {
    init() {
      kit.css(`.c-prato{left:130px;top:130px;width:820px;height:820px}.anel{position:absolute;left:60px;top:60px;width:960px;height:960px;transform:rotate(-90deg)}.min{position:absolute;left:1120px;top:250px;font:800 250px/1 var(--display);letter-spacing:-.05em;white-space:nowrap;color:var(--gold)}.passos{position:absolute;left:1130px;top:650px;display:grid;gap:14px;font-size:60px;font-weight:600;line-height:1.15}`);
      const g = kit.h(`<div class="ground" style="background:var(--ink)"><div class="prato c-prato"><img alt="" src="${asset('pratos/carne.webp')}"></div>
<svg class="anel" viewBox="0 0 100 100"><circle cx="50" cy="50" r="47" fill="none" stroke="#ffffff1f" stroke-width="2.200"/><circle class="arco" pathLength="1" cx="50" cy="50" r="47" fill="none" stroke="var(--gold)" stroke-width="2.200" stroke-linecap="round"/></svg>
<p style="position:absolute;left:1130px;top:160px;font-size:60px;font-weight:600">Pronto em</p><div class="min">25 min</div><div class="passos"><span>Pedido aceito</span><span>Em preparo</span><span>Quase lá</span></div></div>`);
      kit.stage.append(g);
      this.pinta = W.cena(kit, 'cook', g, 'ink');
      this.arco = g.querySelector('.arco'); this.min = g.querySelector('.min'); this.prato = g.querySelector('.prato'); this.passos = [...g.querySelectorAll('.passos span')];
    },
    render(t) {
      this.pinta(t);
      const p = eio(seg(t, 0.3, 3.8));
      this.arco.style.strokeDasharray = `${Math.max(0.001, p)} 2`;
      this.min.textContent = `${Math.max(1, Math.round(25 - 24 * p))} min`;
      this.prato.style.transform = `rotate(${t * 9 - 20}deg) scale(${0.94 + 0.06 * eo(seg(t, -0.3, 0.4))})`;
      this.passos.forEach((s, i) => (s.style.opacity = 0.28 + 0.72 * eo(seg(p, i * 0.38, i * 0.38 + 0.08))));
    }
  });

  kit.scene('ready', {
    init() {
      const g = kit.h(`<div class="ground"><h2 class="line" style="left:110px;top:90px;font-size:200px;color:var(--ink)">Tá pronto!</h2><span style="position:absolute;left:560px;top:420px;color:var(--ink)">${rays}</span>${phone('r-fone', ['prontae-preparo', 'prontae-pronto'])}</div>`);
      kit.stage.append(g);
      this.pinta = W.cena(kit, 'ready', g, 'gold');
      this.raios = g.querySelector('.raios'); this.raios.style.cssText += 'width:760px;left:-380px;top:-130px';
      this.line = g.querySelector('.line'); this.fone = g.querySelector('.fone'); this.fone.style.cssText = 'left:1260px;top:60px;width:478px;height:1012px';
      this.pronto = this.fone.lastElementChild;
    },
    render(t) {
      this.pinta(t);
      drawRays(this.raios, t, 0.5);
      const p = seg(t, 0.5, 0.95);
      this.line.style.opacity = Math.min(1, p * 4); this.line.style.transformOrigin = '0 100%'; this.line.style.transform = `scale(${0.7 + 0.3 * eob(p, 1.5)})`;
      this.pronto.style.opacity = seg(t, 0.5, 0.62);
      const s = t > 0.5 ? Math.exp(-(t - 0.5) * 5) * Math.sin((t - 0.5) * 60) * 12 : 0;
      this.fone.style.transform = `translateX(${s}px) rotate(${2 + s * 0.08}deg)`;
    }
  });

  kit.scene('end', {
    init() {
      const g = kit.h(`<div class="ground"><div class="nome" style="position:absolute;left:0;right:0;top:270px"><span style="width:300px;color:var(--gold)">${mark()}</span><span>prontaê</span></div><p class="line" style="left:0;width:1920px;text-align:center;top:690px;font-size:92px;font-weight:700;line-height:1.12">Do pedido ao balcão,<br>sem ninguém perguntar.</p></div>`);
      kit.stage.append(g);
      this.pinta = W.cena(kit, 'end', g, 'ground');
      this.nome = g.querySelector('.nome'); this.line = g.querySelector('.line');
    },
    render(t) {
      this.pinta(t);
      const p = eo(seg(t, -0.35, 0.35));
      this.nome.style.opacity = p; this.nome.style.transform = `scale(${0.94 + 0.06 * p})`;
      W.sobe(kit, this.line, t, 0.3);
    }
  });
};

export default { shape: 'sino', plan, css, scenes, modules: {} };
