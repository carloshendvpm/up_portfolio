// @ts-nocheck
import { asset } from '$app/paths';
import { SHAPES } from '../shapes';

const TEXT = {
  pt: {
    work: 'Trabalho', home: 'Pessoal', wrong: 'O link abriu no perfil errado.', ask: 'Olha essa mudança?', denied: 'Você não tem acesso a esta página.',
    name: 'Cada link no seu lugar.', routes: 'Trabalho pra cá,<br>o resto pra lá.', doubt: 'Na dúvida, ele pergunta.', open: 'Abrindo em Trabalho',
    mac: 'Fica tudo no seu Mac.', none: ['Sem conta', 'Sem servidor', 'Sem histórico'], end: 'Um link. Um destino.', blog: 'github.com/meu-blog'
  },
  en: {
    work: 'Work', home: 'Personal', wrong: 'The link opened in the wrong profile.', ask: 'Can you check this?', denied: 'You don’t have access to this page.',
    name: 'Every link in its place.', routes: 'Work goes here,<br>the rest there.', doubt: 'When in doubt, it asks.', open: 'Opening in Work',
    mac: 'It all stays on your Mac.', none: ['No account', 'No server', 'No link history'], end: 'One link. One destination.', blog: 'github.com/my-blog'
  }
};

const plan = {
  scenes: [
    { id: 'hook', things: [{ at: [430, 860, 900, 1062], color: 'mid', y: [[0, 940, 'outCubic'], [1.05, 860]] }] },
    { id: 'name', things: [{ at: [1540, 700, 1080, 1274], color: 'mint2', x: [[0, 1700, 'outCubic'], [1.05, 1540]] }] },
    { id: 'routes', things: [] },
    { id: 'rules', things: [{ at: [130, 640, 900, 1062], color: 'mid' }, { at: [1820, 300, 700, 826], color: 'blue' }] },
    { id: 'ask', things: [{ at: [1500, 560, 1100, 1298], color: 'sky2' }] },
    { id: 'mac', things: [{ at: [1430, 600, 900, 1062], color: 'mid', y: [[0, 680, 'outCubic'], [1.05, 600]] }] },
    { id: 'end', things: [{ at: [960, 620, 1300, 1534], color: 'mid', size: [[0, 0.92, 'outCubic'], [1.05, 1]] }] }
  ]
};

const css = `#stage{--ground:#24345f;--main:#f3f6ff;--mint:#9be4d8;--mint2:#7fd3c6;--mid:#33487f;--blue:#3b59d9;--sky:#e6ebfb;--sky2:#cfd9f7;--orange:#ff9a4d;--ink:#111a36;color:var(--main);font-family:var(--sans)}
#stage *{box-sizing:border-box}h1,h2,p{margin:0}.ground{position:absolute;inset:0;background:var(--ground)}
.line{position:absolute;font-family:var(--display);font-weight:800;font-size:140px;line-height:1.02;letter-spacing:-.028em}
.nome{position:absolute;left:0;right:0;display:flex;align-items:center;justify-content:center;gap:52px;font-family:var(--display);font-weight:800;font-size:260px;line-height:1;letter-spacing:-.045em}
.nav{position:absolute;border-radius:26px;overflow:hidden;background:#fff;color:var(--ink)}
.barra{display:flex;align-items:center;gap:22px;height:92px;padding:0 28px;background:#e9edf8}.barra b{display:flex;align-items:center;gap:14px;padding:10px 26px 12px 18px;border-radius:40px;background:#fff;font-size:34px;font-weight:700;line-height:1.1}.barra b i{width:26px;height:26px;border-radius:50%;background:var(--c)}
.url{flex:1;padding:12px 26px 14px;border-radius:40px;background:#fff;color:#5a6485;font-size:28px;line-height:1.1;white-space:nowrap;overflow:hidden}
.pil{position:absolute;left:0;top:0;padding:16px 34px 20px;border-radius:50px;background:#fff;color:var(--ink);font-size:40px;font-weight:650;line-height:1.1;white-space:nowrap}
.tela{position:absolute;transform-origin:0 0}.tela img{display:block;width:100%;border-radius:20px}`;

const stroke = (cls, w) => `<g class="${cls}" fill="none" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"><path pathLength="1" d="M328 748V276"/><path pathLength="1" d="M328 615C328 370 707 575 707 327"/></g>`;
/** O ícone do app: duas rotas que saem do mesmo ponto. */
const icon = (tile) => `<svg viewBox="${tile ? '61 61 902 902' : '225 180 584 664'}" style="display:block;width:100%;overflow:visible">${tile ? '<rect x="61" y="61" width="902" height="902" rx="205" fill="var(--ground)"/>' : ''}<g stroke="var(--mint)">${stroke('rota', 77)}</g><g fill="#fff"><circle cx="328" cy="748" r="66"/><circle cx="328" cy="276" r="66"/><circle cx="707" cy="327" r="66"/></g></svg>`;
const browser = (who, color, url, body, style) => `<div class="nav" style="--c:var(--${color});${style}"><div class="barra"><b><i></i>${who}</b><span class="url">${url}</span></div>${body}</div>`;

const scenesFor = (lang) => (kit, W) => {
  const { seg, eo, eio, eob, lerp } = kit;
  const T = TEXT[lang];

  kit.scene('hook', {
    init() {
      kit.css(`.fala{position:absolute;left:110px;top:650px;padding:36px 54px 44px;border-radius:60px 60px 60px 14px;background:var(--sky);color:var(--ink);font-size:58px;font-weight:600;line-height:1.3}.fala u{color:var(--blue);text-underline-offset:9px}.erro{padding:70px 60px;font-size:46px;font-weight:600;line-height:1.25;color:#5a6485}.erro b{display:block;margin-bottom:18px;color:var(--ink);font:800 230px/1 var(--display);letter-spacing:-.05em}`);
      const g = kit.h(`<div class="ground"><h1 class="line" style="left:110px;top:100px;width:860px">${T.wrong}</h1><div class="fala" style="${W.sombra}">${T.ask}<br><u>github.com/acme/site</u></div>
${browser(T.home, 'orange', 'github.com/acme/site', `<div class="erro"><b>404</b>${T.denied}</div>`, `left:1040px;top:210px;width:790px;height:640px;${W.sombra}`)}</div>`);
      kit.stage.append(g);
      this.pinta = W.cena(kit, 'hook', g, 'ground');
      this.fala = g.querySelector('.fala'); this.nav = g.querySelector('.nav'); this.nav.style.transformOrigin = '0 90%';
      const cur = (this.cur = kit.cursor());
      cur.keys = [{ t: 0.45, at: [900, 1010] }, { t: 1.2, at: [470, 800] }]; cur.clicks = [1.4]; cur.visible = (t) => seg(t, 0.45, 0.65);
    },
    render(t) {
      this.pinta(t);
      W.sobe(kit, this.fala, t, 0.05, 50);
      const p = seg(t, 1.55, 2);
      this.nav.style.opacity = Math.min(1, p * 4);
      this.nav.style.transform = `translate(${(1 - eo(p)) * -260}px,${(1 - eo(p)) * 120}px) scale(${0.5 + 0.5 * eob(p, 1.1)})`;
      this.cur.render(t);
    }
  });

  kit.scene('name', {
    init() {
      const g = kit.h(`<div class="ground"><div class="nome" style="top:270px;color:var(--ink)"><span class="ic" style="width:330px">${icon(true)}</span><span class="tx">LinkPilot</span></div><h2 class="line" style="left:0;width:1920px;text-align:center;top:720px;font-size:112px;color:var(--ink)">${T.name}</h2></div>`);
      kit.stage.append(g);
      this.pinta = W.cena(kit, 'name', g, 'mint');
      this.ic = g.querySelector('.ic'); this.tx = g.querySelector('.tx'); this.line = g.querySelector('.line');
      this.rota = [...g.querySelectorAll('.rota path')]; this.nos = [...g.querySelectorAll('.ic circle')];
    },
    render(t) {
      this.pinta(t);
      const p = eio(seg(t, -0.1, 0.7));
      this.ic.style.transform = `translateX(${(1 - p) * 480}px) scale(${lerp(3.4, 1, p)})`;
      this.rota.forEach((r, i) => (r.style.strokeDasharray = `${eio(seg(t, 0.05 + i * 0.3, 0.6 + i * 0.35))} 2`));
      this.nos.forEach((n, i) => { const q = seg(t, [0, 0.5, 0.9][i], [0.2, 0.75, 1.15][i]); n.style.transformOrigin = 'center'; n.style.transformBox = 'fill-box'; n.style.transform = `scale(${q ? eob(q, 1.8) : 0})`; });
      const n = eo(seg(t, 0.55, 1));
      this.tx.style.opacity = n; this.tx.style.transform = `translateX(${(1 - n) * -40}px)`;
      W.sobe(kit, this.line, t, 1.2);
    }
  });

  kit.scene('routes', {
    init() {
      kit.css(`.item{margin:26px 30px 0;padding:20px 28px 24px;border-radius:18px;background:#f1f4fc;font-size:38px;font-weight:600;line-height:1.1}`);
      const win = (who, color, links, top) => browser(who, color, '', links.map((l) => `<div class="item">${l}</div>`).join(''), `left:1210px;top:${top}px;width:610px;height:386px;${W.sombra}`);
      const g = kit.h(`<div class="ground"><svg viewBox="0 0 1920 1080" style="position:absolute;inset:0"><g fill="none" stroke="var(--mint)" stroke-width="58" stroke-linecap="round"><path class="via" pathLength="1" d="M-60 860H420C840 860 720 300 1240 300"/><path class="via" pathLength="1" d="M-60 860H420C800 860 860 780 1240 780"/></g></svg>
<h2 class="line" style="left:110px;top:90px;width:900px;font-size:120px">${T.routes}</h2>${['github.com/acme', 'youtube.com', 'figma.com', T.blog].map((l) => `<div class="pil" style="${W.sombra}">${l}</div>`).join('')}
${win(T.work, 'blue', ['github.com/acme', 'figma.com'], 100)}${win(T.home, 'orange', ['youtube.com', T.blog], 588)}</div>`);
      kit.stage.append(g);
      this.pinta = W.cena(kit, 'routes', g, 'ground');
      this.vias = [...g.querySelectorAll('.via')]; this.pils = [...g.querySelectorAll('.pil')];
      const it = [...g.querySelectorAll('.item')]; this.itens = [it[0], it[2], it[1], it[3]];
      this.len = this.vias.map((v) => v.getTotalLength());
    },
    render(t) {
      this.pinta(t);
      this.vias.forEach((v) => (v.style.strokeDasharray = `${eio(seg(t, -0.2, 0.55))} 2`));
      this.pils.forEach((el, i) => {
        const a = 0.2 + i * 0.62, p = eio(seg(t, a, a + 1.35)), v = this.vias[i % 2];
        const at = v.getPointAtLength(this.len[i % 2] * p);
        el.style.opacity = t < a ? 0 : 1 - seg(p, 0.93, 1);
        el.style.transform = `translate(${at.x}px,${at.y}px) translate(-50%,-50%) scale(${1 - 0.25 * seg(p, 0.85, 1)})`;
        const q = seg(t, a + 1.2, a + 1.5);
        this.itens[i].style.opacity = q; this.itens[i].style.transform = `translateX(${(1 - eo(q)) * -60}px)`;
      });
    }
  });

  kit.scene('rules', {
    init() {
      kit.css(`.foco{position:absolute;border-radius:16px;border:7px solid var(--blue)}`);
      const g = kit.h(`<div class="ground"><div class="tela" style="left:0;top:0;width:930px"><img alt="" style="${W.sombra}" src="${asset(`telas/linkpilot-simulador-${lang}.webp`)}"><i class="foco" style="left:213px;top:389px;width:690px;height:64px"></i><i class="foco" style="left:228px;top:828px;width:660px;height:60px"></i></div></div>`);
      kit.stage.append(g);
      this.pinta = W.cena(kit, 'rules', g, 'ground');
      this.tela = g.querySelector('.tela'); this.foco = [...g.querySelectorAll('.foco')];
    },
    render(t) {
      this.pinta(t);
      // Câmera: a janela inteira, a primeira regra e o simulador, que mostra o destino.
      const a = eio(seg(t, 0.7, 1.5)), b = eio(seg(t, 2.1, 2.9));
      const z = lerp(1.45, 2.15, a), x = lerp(465, 558, a), y = lerp(lerp(345, 440, a), 800, b);
      this.tela.style.transform = `translate(${960 - x * z}px,${540 - y * z + (1 - eo(seg(t, -0.25, 0.5))) * 160}px) scale(${z})`;
      this.foco.forEach((f, i) => { const p = eo(seg(t, [1.45, 2.95][i], [1.75, 3.25][i])); f.style.opacity = p; f.style.transform = `scale(${1.08 - 0.08 * p})`; });
    }
  });

  kit.scene('ask', {
    init() {
      kit.css(`.tecla{position:absolute;left:116px;top:560px;width:250px;height:250px;border-radius:44px;background:#fff;color:var(--ink);display:grid;place-items:center;font:800 150px/1 var(--display)}.abre{position:absolute;left:408px;top:646px;font-size:54px;font-weight:650;line-height:1.1;color:var(--blue)}`);
      const g = kit.h(`<div class="ground"><h2 class="line" style="left:110px;top:130px;width:860px;font-size:130px;color:var(--ink)">${T.doubt}</h2><div class="tecla">3</div><p class="abre">${T.open}</p><div class="tela" style="left:1010px;top:130px;width:820px"><img alt="" style="${W.sombra}" src="${asset(`telas/linkpilot-escolha-${lang}.webp`)}"><i class="foco" style="left:5.2%;top:62.700%;width:89.700%;height:12.400%"></i></div></div>`);
      kit.stage.append(g);
      this.pinta = W.cena(kit, 'ask', g, 'sky');
      this.tela = g.querySelector('.tela'); this.tecla = g.querySelector('.tecla'); this.abre = g.querySelector('.abre'); this.foco = g.querySelector('.foco');
    },
    render(t) {
      this.pinta(t);
      this.tela.style.transform = `translateY(${(1 - eo(seg(t, -0.25, 0.5))) * 200}px)`;
      const e = seg(t, 0.7, 1.05), down = seg(t, 1.8, 1.88) - seg(t, 2.02, 2.2);
      this.tecla.style.opacity = Math.min(1, e * 4);
      this.tecla.style.transform = `translateY(${down * 16}px) scale(${0.7 + 0.3 * eob(e, 1.5)})`;
      this.tecla.style.boxShadow = `0 ${22 - down * 17}px 0 #aebbe6, 0 ${50 - down * 25}px 60px -20px rgb(17 26 54/.45)`;
      this.foco.style.opacity = seg(t, 1.86, 1.96);
      W.sobe(kit, this.abre, t, 2, 24);
    }
  });

  kit.scene('mac', {
    init() {
      const g = kit.h(`<div class="ground"><h2 class="line" style="left:110px;top:120px;width:1500px;font-size:150px">${T.mac}</h2>${T.none.map((n, i) => `<p class="line nao" style="left:116px;top:${510 + i * 145}px;font-size:112px;font-weight:700;color:var(--mint)">${n}</p>`).join('')}</div>`);
      kit.stage.append(g);
      this.pinta = W.cena(kit, 'mac', g, 'ink');
      this.nao = [...g.querySelectorAll('.nao')];
    },
    render(t) { this.pinta(t); this.nao.forEach((n, i) => W.sobe(kit, n, t, 0.45 + i * 0.5, 50)); }
  });

  kit.scene('end', {
    init() {
      const g = kit.h(`<div class="ground"><div class="nome" style="top:300px"><span style="width:230px">${icon(false)}</span><span>LinkPilot</span></div><p class="line" style="left:0;width:1920px;text-align:center;top:720px;font-size:100px;font-weight:700">${T.end}</p></div>`);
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

export const film = (lang) => ({ shape: 'desvio', plan, css, scenes: scenesFor(lang), modules: {} });
