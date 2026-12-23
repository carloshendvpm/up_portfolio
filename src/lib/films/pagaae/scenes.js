// @ts-nocheck
// Cenas do vídeo "Pagaae: apresentação", do Carlos, tocadas direto no site.
export default (kit, W) => {
{
const { seg } = kit;
kit.scene('hook', {
  init(kit) {
    kit.css(`.hook-caixa{position:absolute;left:110px;top:440px;width:1290px;padding:74px 60px 74px 76px;display:flex;align-items:center;justify-content:space-between;gap:40px;background:var(--second);border-radius:84px 84px 84px 18px}
.hook-texto{font-size:104px;line-height:1.1;font-weight:600;letter-spacing:-.02em;color:var(--ink)}
.hook-cursor{display:inline-block;width:7px;height:100px;margin-left:8px;vertical-align:-16px;background:var(--mid);border-radius:4px}
.hook-enviar{flex:none;width:136px;height:136px;border-radius:50%;background:var(--mid);display:flex;align-items:center;justify-content:center}`);
    const g = kit.h(`<div class="ground"><div class="words" style="left:110px;top:150px;width:1300px"><h1 class="line" style="font-size:168px">Cobrar é chato.</h1></div>
<div class="hook-caixa" style="${W.sombra}"><div class="hook-texto"><span class="hook-letras">Oi! Tudo bem?</span><span class="hook-cursor"></span></div>
<div class="hook-enviar"><svg width="66" height="66" viewBox="0 0 24 24" fill="none" style="stroke:var(--second)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg></div></div></div>`);
    kit.stage.append(g);
    this.pinta = W.cena(kit, 'hook', g, 'ground', 'Parede verde');
    this.letras = g.querySelector('.hook-letras'); this.cursor = g.querySelector('.hook-cursor'); this.enviar = g.querySelector('.hook-enviar');
    this.a = 'Oi! E o aluguel…?'; this.b = this.letras.textContent;
    this.ta = kit.typist(this.a, -.35, 22); this.tb = kit.typist(this.b, 2.55, 20);
  },
  render(t) {
    this.pinta(t);
    let s;
    if (t < 1.9) s = this.a.slice(0, this.ta.count(t));
    else if (t < 2.55) s = this.a.slice(0, Math.round(this.a.length * (1 - seg(t, 1.9, 2.35))));
    else s = this.b.slice(0, this.tb.count(t));
    this.letras.textContent = s;
    const parado = (t > .6 && t < 1.9) || t > 3.3;
    this.cursor.style.opacity = parado && Math.floor(t / .53) % 2 ? 0 : 1;
    this.enviar.style.opacity = s.length ? 1 : .45;
  },
});

}
{
const { seg, eo, eio, eob } = kit;
kit.scene('name', {
  init(kit) {
    kit.css(`.name-logo{position:absolute;left:330px;top:260px;width:1260px} .name-logo svg{display:block;width:100%;overflow:visible}`);
    const g = kit.h(`<div class="ground" style="background:var(--main)"><div class="name-logo"></div>
<div class="words" style="left:160px;top:690px;width:1600px;text-align:center"><h2 class="line" style="color:var(--ink)">O Pagaae cobra por você.</h2></div></div>`);
    kit.stage.append(g);
    this.pinta = W.cena(kit, 'name', g, 'main', 'Parede amarela', { claro: .3, escuro: .06 });
    g.querySelector('.name-logo').append(kit.h(kit.module('logo-pecas.html')));
    const q = v => g.querySelector(`.name-logo [data-v="${v}"]`);
    this.balao = q('balao'); this.visto = q('visto'); this.nome = q('nome'); this.words = g.querySelector('.words');
    this.balao.style.transformOrigin = '35px 32px'; this.visto.setAttribute('pathLength', '1');
  },
  render(t) {
    this.pinta(t);
    const p = eio(seg(t, -.1, .75)), z = kit.lerp(5.2, 1, p);
    this.balao.style.transform = `translate(${(1 - p) * 95}px, ${(1 - p) * 14}px) scale(${z})`;
    const v = eo(seg(t, .72, 1.1));
    this.visto.style.strokeDasharray = `${v} 2`; this.visto.style.opacity = v > .01 ? 1 : 0;
    const n = eo(seg(t, .6, 1.05)); this.nome.style.opacity = n; this.nome.style.transform = `translateX(${(1 - n) * -14}px)`;
    W.sobe(kit, this.words, t, 1.0);
  },
});

}
{
const { seg, eo } = kit;
kit.scene('home', {
  init(kit) {
    kit.css(kit.module('app.css'));
    kit.css(`.home-janela{position:absolute;left:192px;top:60px;width:1536px;height:960px;border-radius:22px;overflow:hidden}
.home-janela .app{position:absolute;left:0;top:0;width:1280px;height:800px;overflow:hidden;transform:scale(1.2);transform-origin:0 0}
.home-marca{background-image:linear-gradient(var(--main),var(--main));background-repeat:no-repeat;background-position:0 82%}`);
    const g = kit.h(`<div class="ground"><div class="tela"><div class="home-janela" style="${W.sombra}"><div class="app"></div></div></div></div>`);
    kit.stage.append(g);
    this.pinta = W.cena(kit, 'home', g, 'ground', 'Parede verde');
    this.tela = g.querySelector('.tela'); this.janela = g.querySelector('.home-janela');
    const app = g.querySelector('.app'); app.append(kit.h(kit.module('app-home.html')));
    const falta = app.querySelector('[data-v="falta"]'), s = document.createElement('span');
    s.className = 'home-marca'; s.textContent = falta.textContent; falta.replaceChildren(s); this.marca = s;
  },
  render(t) {
    this.pinta(t);
    const cam = W.cam('home', t);
    this.tela.style.transform = `scale(${cam.zoom}) translate(${-cam.x}px, ${-cam.y}px) rotate(.06deg)`;
    const p = eo(seg(t, -.25, .55)); this.janela.style.transform = `translateY(${(1 - p) * 150}px)`;
    kit.count(this.marca, t, .1, 1.35);
    this.marca.style.backgroundSize = `${eo(seg(t, 2.36, 2.85)) * 100}% 34%`;
  },
});

}
{
const { seg, eo } = kit;
kit.scene('charge', {
  init(kit) {
    kit.css(kit.module('app.css'));
    kit.css(`.charge-cartao{position:absolute;left:74px;top:392px;width:1772px;height:304px;border-radius:30px;overflow:hidden}
.charge-cartao .app{position:absolute;left:0;top:0;width:958px;height:165px;padding-top:4px;background:#fff;transform:scale(1.85);transform-origin:0 0}
.charge-total{position:absolute;left:110px;top:770px;font-family:var(--display, var(--sans, sans-serif));font-weight:800;font-size:210px;line-height:1;letter-spacing:-.03em;color:var(--accent);font-variant-numeric:tabular-nums}`);
    const g = kit.h(`<div class="ground" style="background:var(--second)"><div class="words" style="left:110px;top:150px;width:1700px"><h2 class="line" style="color:var(--ground);font-size:136px">O atraso soma sozinho.</h2></div>
<div class="charge-cartao" style="${W.sombra}"><div class="app"></div></div><div class="charge-total">R$&nbsp;1.326,40</div></div>`);
    kit.stage.append(g);
    this.pinta = W.cena(kit, 'charge', g, 'second', 'Parede clara', { claro: .3, escuro: .07 });
    const app = g.querySelector('.app'); app.append(kit.h(kit.module('app-grupo.html')));
    const q = v => app.querySelector(`[data-v="${v}"]`);
    this.multa = q('multa'); this.juros = q('juros'); this.total = q('total'); this.botao = q('cobrar');
    this.grande = g.querySelector('.charge-total'); this.words = g.querySelector('.words'); this.cartao = g.querySelector('.charge-cartao');
    this.fim = this.total.textContent;
    const cur = this.cur = kit.cursor();
    cur.keys = [{ t: 1.9, at: [1720, 1000] }, { t: 3.15, at: kit.center(this.botao, 0, 6) }]; cur.clicks = [3.413]; cur.visible = t => seg(t, 1.85, 2.1);
  },
  render(t) {
    this.pinta(t);
    const p = eo(seg(t, -.35, .3)); this.cartao.style.transform = `translateY(${(1 - p) * 90}px)`;
    const m = seg(t, 1.05, 1.3), j = seg(t, 1.575, 1.825);
    this.multa.style.opacity = eo(m); this.juros.style.opacity = eo(j);
    const v = 1200 + 120 * eo(seg(t, 1.05, 1.45)) + 6.4 * eo(seg(t, 1.575, 1.9));
    const s = t >= 1.9 ? this.fim : 'R$\u00a0' + v.toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+,)/, '.');
    this.total.textContent = s; this.grande.textContent = s;
    const sobre = seg(t, 3.0, 3.15), aperta = t > 3.413 && t < 3.56;
    this.botao.style.backgroundColor = sobre > 0 ? `color-mix(in srgb, var(--main) ${sobre * 60}%, white)` : '';
    this.botao.style.transform = aperta ? 'scale(.95)' : '';
    this.cur.render(t);
  },
});

}
{
const { seg, eo, eob } = kit;
kit.scene('msg', {
  init(kit) {
    kit.css(`.msg-balao{position:absolute;left:230px;top:290px;width:1460px;padding:84px 96px 92px;background:var(--main);border-radius:96px 96px 96px 20px;transform-origin:0 100%}
.msg-texto{font-size:104px;line-height:1.14;font-weight:600;letter-spacing:-.02em;color:var(--ink)} .msg-texto b{font-weight:700;white-space:nowrap;background-image:linear-gradient(var(--second),var(--second));background-repeat:no-repeat;background-position:0 88%}`);
    const g = kit.h(`<div class="ground" style="background:var(--mid)"><div class="words" style="left:240px;top:150px;width:1400px"><p class="sub" style="font-size:60px">Lembrete no WhatsApp</p></div>
<div class="msg-balao" style="${W.sombra}"><p class="msg-texto">Rafael, o aluguel está 16 dias atrasado. Valor atualizado: <b>R$&nbsp;1.326,40</b>.</p></div></div>`);
    kit.stage.append(g);
    this.pinta = W.cena(kit, 'msg', g, 'mid', 'Parede verde clara');
    this.balao = g.querySelector('.msg-balao'); this.valor = g.querySelector('.msg-texto b');
  },
  render(t) {
    this.pinta(t);
    const p = seg(t, -.3, .3);
    this.balao.style.opacity = eo(seg(t, -.3, -.05)); this.balao.style.transform = `scale(${.72 + .28 * eob(p, 1.3)})`;
    this.valor.style.backgroundSize = `${eo(seg(t, 2.1, 2.6)) * 100}% 40%`;
  },
});

}
{
const { seg, eo, ei } = kit;
kit.scene('paid', {
  init(kit) {
    kit.css(kit.module('app.css'));
    kit.css(`.paid-modal{position:absolute;left:550px;top:90px;width:820px;height:900px;border-radius:26px}
.paid-modal .app{position:absolute;left:0;top:0;width:512px;transform:scale(1.6);transform-origin:0 0;background:transparent}
.paid-linha{position:absolute;left:74px;top:690px;width:1772px;height:178px;border-radius:30px;overflow:hidden}
.paid-linha .app{position:absolute;left:0;top:0;width:958px;height:97px;background:#fff;transform:scale(1.85);transform-origin:0 0}
.paid-carimbo{position:absolute;left:460px;top:170px;width:1000px;height:400px;display:flex;align-items:center;justify-content:center;border:26px solid var(--mid);border-radius:48px;color:var(--mid);font-family:var(--display, var(--sans, sans-serif));font-weight:800;font-size:300px;line-height:1;letter-spacing:.01em}`);
    const g = kit.h(`<div class="ground" style="background:var(--main)"><div class="paid-modal"><div class="app"></div></div>
<div class="paid-linha" style="${W.sombra}"><div class="app"></div></div><div class="paid-carimbo">PAGO</div></div>`);
    kit.stage.append(g);
    this.pinta = W.cena(kit, 'paid', g, 'main', 'Parede amarela', { claro: .3, escuro: .06 });
    this.modal = g.querySelector('.paid-modal'); this.linha = g.querySelector('.paid-linha'); this.selo = g.querySelector('.paid-carimbo');
    this.modal.firstElementChild.append(kit.h(kit.module('app-modal.html'))); this.linha.firstElementChild.append(kit.h(kit.module('app-pago.html')));
    this.botao = this.modal.querySelector('[data-v="registrar"]'); this.mini = this.linha.querySelector('[data-v="carimbo"]');
    const cur = this.cur = kit.cursor();
    cur.keys = [{ t: -.1, at: [1560, 700] }, { t: .85, at: kit.center(this.botao, 0, 6) }]; cur.clicks = [1.05]; cur.visible = t => 1 - seg(t, 1.3, 1.45);
  },
  render(t) {
    this.pinta(t);
    const sai = ei(seg(t, 1.3, 1.65)), entra = eo(seg(t, 1.5, 2.0));
    this.modal.style.transform = `translateY(${-sai * 1150}px)`;
    this.botao.style.transform = t > 1.05 && t < 1.2 ? 'scale(.96)' : '';
    this.linha.style.transform = `translateY(${(1 - entra) * 460}px)`;
    const k = ei(seg(t, 1.86, 2.1)), treme = t > 2.1 ? Math.exp(-(t - 2.1) * 11) * Math.sin((t - 2.1) * 42) : 0;
    this.selo.style.opacity = seg(t, 1.86, 1.96); this.selo.style.transform = `rotate(${-5 + treme * 1.2}deg) scale(${2.1 - 1.1 * k - treme * .03})`;
    this.mini.style.opacity = t > 2.1 ? 1 : 0;
    this.cur.render(t);
  },
});

}
{
const { seg, eo } = kit;
kit.scene('end', {
  init(kit) {
    kit.css(`.end-logo{position:absolute;left:360px;top:270px;width:1200px} .end-logo svg{display:block;width:100%;overflow:visible}`);
    const g = kit.h(`<div class="ground"><div class="end-logo"></div>
<div class="words" style="left:210px;top:660px;width:1500px;text-align:center"><p class="line" style="font-size:88px;font-weight:700;line-height:1.12">Quem deve, quanto deve<br>e quem já pagou.</p></div></div>`);
    kit.stage.append(g);
    this.pinta = W.cena(kit, 'end', g, 'ground', 'Parede verde');
    const l = this.logo = g.querySelector('.end-logo'); l.append(kit.h(kit.module('logo-branca.html')));
    this.words = g.querySelector('.words');
  },
  render(t) {
    this.pinta(t);
    const p = eo(seg(t, -.35, .35)); this.logo.style.opacity = p; this.logo.style.transform = `scale(${.94 + .06 * p})`;
    W.sobe(kit, this.words, t, .3);
  },
});

}
};
