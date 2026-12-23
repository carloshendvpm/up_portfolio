<script lang="ts">
  import { asset, resolve } from '$app/paths';
  import { scroll } from 'motion';
  import type { Attachment } from 'svelte/attachments';
  import { EMAIL, GITHUB, LINKEDIN, SITE, type Content } from './content';
  import { calm, sweep } from './motion';
  import { SHAPES } from './shapes';
  import Pins from './Pins.svelte';
  import Film from './Film.svelte';
  import Clip from './Clip.svelte';
  import Rare from './Rare.svelte';
  import CopyEmail from './CopyEmail.svelte';

  let { c }: { c: Content } = $props();
  const here = $derived(c.lang === 'pt' ? `${SITE}/` : `${SITE}/en`);
  const words = $derived(c.hero.title.split(' '));

  /** O celular desliza na frente da janela conforme a rolagem. */
  const drift: Attachment<HTMLElement> = (el) => {
    if (calm()) return;
    return scroll((p: number) => el.style.setProperty('--y', String(0.5 - p)), { target: el, offset: ['start end', 'end start'] });
  };
</script>

<svelte:head>
  <title>{c.title}</title>
  <meta name="description" content={c.description} />
  <meta property="og:title" content={c.title} />
  <meta property="og:description" content={c.description} />
  <meta property="og:type" content="website" />
  <meta property="og:url" content={here} />
  <meta property="og:image" content="{SITE}/compartilhar-{c.lang}.jpg" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  <link rel="canonical" href={here} />
  <link rel="alternate" hreflang="pt-BR" href="{SITE}/" />
  <link rel="alternate" hreflang="en" href="{SITE}/en" />
</svelte:head>

<a class="skip" href="#conteudo">{c.skip}</a>
<header>
  <div class="wrap bar">
    <a class="name" href="#topo">Carlos Henrique</a>
    <nav>
      {#each c.nav as n}<a class="sec" href={n.href}>{n.label}</a>{/each}
      <a href={resolve(c.other.href)} hreflang={c.other.hreflang} lang={c.other.hreflang}>{c.other.label}</a>
    </nav>
  </div>
</header>

<main id="conteudo">
  <section class="hero" id="topo">
    <div class="beam" aria-hidden="true"></div>
    <div class="wrap grid">
      <div class="say">
        <h1 aria-label={c.hero.title}>
          {#each words as w, i}<span aria-hidden="true" style:--i={i}>{w}</span>{' '}{/each}
        </h1>
        <p class="lead">{c.hero.lead}</p>
        <div class="acts">
          <a class="btn" href="#projetos">{c.hero.cta}</a>
          <CopyEmail c={c.copy} />
        </div>
      </div>
      <Pins c={c.pins} />
    </div>
  </section>

  <section class="wrap" id="projetos">
    <article class="project pagaae" id="pagaae">
      <div class="top">
        <h2><img class="logo" src={asset('pagaae.svg')} alt="Pagaae" width="265" height="61" /><span class="say2 sweep" {@attach sweep}>{c.pagaae.title}</span></h2>
        <div class="stack">{#each c.pagaae.body as p}<p>{p}</p>{/each}</div>
      </div>
      <Film film={() => import('./films/pagaae/index.js')} label={c.pagaae.film!.label} scenes={c.pagaae.film!.scenes} play={c.play} pause={c.pause} still={3} />
      <figure class="screens">
        <div class="duo" {@attach drift}>
          <img class="wide" src={asset(c.pagaae.wide.src)} alt={c.pagaae.wide.alt} width="1800" height="1125" loading="lazy" />
          <img class="phone" src={asset(c.pagaae.phone.src)} alt={c.pagaae.phone.alt} width="720" height="1558" loading="lazy" />
        </div>
        <figcaption>{c.demo}</figcaption>
      </figure>
    </article>

    <article class="project prontae" id="prontae">
      <div class="top">
        <h2>
          <span class="logo word"><svg viewBox={SHAPES.sino.box} aria-hidden="true"><path d={SHAPES.sino.d} /></svg>prontaê</span>
          <span class="say2 sweep" {@attach sweep}>{c.prontae.title}</span>
        </h2>
        <div class="stack">
          {#each c.prontae.body as p}<p>{p}</p>{/each}
          <p><a href={c.prontae.link!.href}>{c.prontae.link!.label}</a></p>
        </div>
      </div>
      <Film film={() => import('./films/prontae.js')} label={c.prontae.film!.label} scenes={c.prontae.film!.scenes} play={c.play} pause={c.pause} still={3.7} />
      <figure class="screens">
        <img class="wide" src={asset(c.prontae.wide.src)} alt={c.prontae.wide.alt} width="1800" height="1125" loading="lazy" />
        <h3 class="small">{c.prontae.pathTitle}</h3>
        <ol class="path">
          {#each c.prontae.path as s}
            <li><span>{s.t}</span><img class="phone" src={asset(s.src)} alt={s.alt} width="720" height="1558" loading="lazy" /></li>
          {/each}
        </ol>
        <figcaption>{c.demo}</figcaption>
      </figure>
    </article>

    <article class="project linkpilot" id="linkpilot">
      <div class="top">
        <h2>
          <span class="logo word"><svg viewBox="225 180 584 664" aria-hidden="true"><path d="M328 748V276M328 615C328 370 707 575 707 327" /><circle cx="328" cy="748" r="66" /><circle cx="328" cy="276" r="66" /><circle cx="707" cy="327" r="66" /></svg>LinkPilot</span>
          <span class="say2 sweep" {@attach sweep}>{c.linkpilot.title}</span>
        </h2>
        <div class="stack">
          {#each c.linkpilot.body as p}<p>{p}</p>{/each}
          <p class="links"><a href={c.linkpilot.link!.href}>{c.linkpilot.link!.label}</a><a href="{GITHUB}/LinkPilot">{c.linkpilot.code}</a></p>
        </div>
      </div>
      <Film film={() => import('./films/linkpilot.js').then((m) => ({ default: m.film(c.lang) }))} label={c.linkpilot.film!.label} scenes={c.linkpilot.film!.scenes} play={c.play} pause={c.pause} still={3.4} />
      <figure class="screens">
        <div class="duo" {@attach drift}>
          <img class="wide" src={asset(c.linkpilot.wide.src)} alt={c.linkpilot.wide.alt} width="1860" height="1536" loading="lazy" />
          <img class="pick" src={asset(c.linkpilot.pick.src)} alt={c.linkpilot.pick.alt} width="1060" height="1056" loading="lazy" />
        </div>
        <figcaption>{c.linkpilot.demo}</figcaption>
      </figure>
    </article>

    <article class="project listinha" id="listinha">
      <div class="stack">
        <h2>
          <span class="logo word"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8M2 7h20v5H2ZM12 22V7M12 7H7.500a2.500 2.500 0 1 1 0-5C11 2 12 7 12 7ZM12 7h4.500a2.500 2.500 0 1 0 0-5C13 2 12 7 12 7Z" /></svg>listinha</span>
          <span class="say2 sweep" {@attach sweep}>{c.listinha.title}</span>
        </h2>
        {#each c.listinha.body as p}<p>{p}</p>{/each}
        <p><a href={c.listinha.link!.href}>{c.listinha.link!.label}</a></p>
      </div>
      <Clip src={asset('video/listinha.mp4')} poster={asset('video/listinha.webp')} label={c.listinha.alt} play={c.play} pause={c.pause} />
    </article>

    <div class="others">
      <h2 class="small">{c.others.title}</h2>
      <ul class="apps">
        {#each c.others.items as a}
          <li>
            <h3>{a.name}</h3>
            <p>{a.d}</p>
            <span class="kind">{a.kind}</span>
            <span class="go">{#if a.href}<a href={a.href} aria-label="{a.link}: {a.name}">{a.link}</a>{/if}</span>
          </li>
        {/each}
      </ul>
    </div>
  </section>

  <section class="wrap me" id="sobre">
    <img src={asset('carlos.jpg')} alt={c.about.photoAlt} width="1050" height="1400" loading="lazy" />
    <div class="stack">
      <h2 class="sweep" {@attach sweep}>{c.about.title}</h2>
      {#each c.about.body as p}<p>{p}</p>{/each}
    </div>
    <div class="research">
      <div class="stack">
        <h3 class="small">{c.research.title}</h3>
        <p>{c.research.body}</p>
        <p><a href="{GITHUB}/learned-selection-imbalanced-regression">{c.research.link}</a></p>
      </div>
      <Rare c={c.research} />
    </div>
  </section>

  <section class="wrap">
    <article class="real stage">
      <div class="stack">
        <h2 class="small">{c.real.title}</h2>
        <p class="when">{c.real.when}</p>
        <p>{c.real.body}</p>
        <a class="btn" href={asset(c.real.cvHref)} download>{c.real.cv}</a>
      </div>
      <dl>
        {#each c.real.facts as f}<div><dt>{f.n}</dt><dd>{f.d}</dd></div>{/each}
      </dl>
    </article>
  </section>

  <section class="wrap end" id="contato">
    <h2 class="sweep" {@attach sweep}>{c.contact.title}</h2>
    <p>{c.contact.lead}</p>
    <div class="acts"><CopyEmail c={c.copy} primary /></div>
  </section>
</main>

<footer class="wrap">
  <a href="mailto:{EMAIL}">{EMAIL}</a>
  <a href={LINKEDIN}>LinkedIn</a>
  <a href={GITHUB}>GitHub</a>
</footer>

<style>
  .skip { position: fixed; top: -5rem; left: 1rem; z-index: 20; background: var(--ink); color: #000; padding: 0.75rem 1rem; border-radius: 0.5rem; }
  .skip:focus { top: 1rem; }
  header { position: fixed; inset: 0 0 auto; z-index: 10; }
  header::before { content: ''; position: absolute; inset: 0 0 -1.5rem; z-index: -1; background: linear-gradient(rgb(0 0 0 / 0.8), transparent); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); mask-image: linear-gradient(#000 55%, transparent); -webkit-mask-image: linear-gradient(#000 55%, transparent); pointer-events: none; }
  .bar { height: 4rem; display: flex; align-items: center; justify-content: space-between; }
  .bar a { text-decoration: none; color: var(--mute); font-size: 0.9375rem; padding: 0.6rem 0; transition: color 0.2s; }
  .bar a:hover { color: var(--ink); }
  .bar .name { font: 400 1.25rem/1 var(--display); color: var(--ink); }
  nav { display: flex; gap: 2rem; }

  .hero { position: relative; min-height: min(100svh, 60rem); display: grid; align-items: center; padding-top: 4rem; overflow: clip; }
  .beam { position: absolute; inset: 0; background: linear-gradient(112deg, transparent 47%, rgb(190 208 230 / 0.15) 60%, transparent 74%); mask-image: radial-gradient(75% 95% at 82% 0%, #000, transparent); -webkit-mask-image: radial-gradient(75% 95% at 82% 0%, #000, transparent); animation: beam 2.4s var(--out) both; }
  @keyframes beam { from { opacity: 0; transform: translateX(12%); } }
  .grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.08fr); align-items: center; gap: 1rem; }
  .say { position: relative; z-index: 1; }
  h1 { font-size: clamp(3.1rem, 6.900vw, 6rem); line-height: 1; letter-spacing: -0.02em; }
  h1 span { display: inline-block; color: #f4f5f6; animation: word 1.1s var(--out) calc(var(--i) * 90ms + 100ms) both; }
  @keyframes word { from { opacity: 0; filter: blur(14px); transform: translateY(0.35em); } }
  .lead { max-width: 33rem; margin-top: 1.5rem; font-size: 1.125rem; animation: soft 1s var(--out) 0.55s both; }
  .acts { display: flex; flex-wrap: wrap; gap: 0.75rem; margin-top: 2rem; }
  .say .acts { animation: soft 1s var(--out) 0.68s both; }
  @keyframes soft { from { opacity: 0; transform: translateY(14px); } }

  section:not(.hero) { padding-top: var(--gap); }
  .project + .project, .others { margin-top: var(--gap); }
  .pagaae { --brand: #0e4d36; --glow: #ffe066; }
  .prontae { --brand: #c2410c; --glow: #ff8a3d; }
  .linkpilot { --brand: #24345f; --glow: #9be4d8; }
  .top { display: grid; grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr); gap: 1.5rem clamp(2rem, 6vw, 5rem); align-items: end; margin-bottom: clamp(2rem, 4vw, 3.500rem); }
  .logo { display: block; height: 2.75rem; width: auto; margin-bottom: 1.75rem; }
  .word { display: flex; align-items: center; gap: 0.7rem; font: 800 2.6rem/1 'Gabarito Variable', var(--text); letter-spacing: -0.045em; }
  .word svg { height: 2.1rem; width: auto; fill: #ff6a1f; }
  .listinha .word { letter-spacing: -0.03em; font-weight: 700; }
  .listinha .word svg { fill: none; stroke: #54c9a9; stroke-width: 2.200; stroke-linejoin: round; }
  .linkpilot .word svg { fill: #fff; stroke: none; }
  .linkpilot .word path { fill: none; stroke: #9be4d8; stroke-width: 77; }
  .links { display: flex; flex-wrap: wrap; gap: 0.5rem 1.5rem; }
  .say2 { display: block; }
  .small { font-size: clamp(1.75rem, 3.200vw, 2.5rem); line-height: 1.15; font-family: var(--display); font-weight: 400; }

  .screens { margin: clamp(2.5rem, 6vw, 5rem) 0 0; }
  .screens .wide { width: 100%; height: auto; display: block; border-radius: clamp(0.6rem, 1.500vw, 1.25rem); }
  .phone { display: block; width: 100%; height: auto; border-radius: 9% / 4.200%; border: 0.4rem solid #1b1e22; background: #1b1e22; }
  .duo { position: relative; padding: 0 11% 5% 0; }
  .duo .phone { position: absolute; right: 0; bottom: 0; width: 21%; transform: translateY(calc(var(--y, 0) * 7rem)); box-shadow: 0 3rem 5rem -1rem #000; }
  .pick { position: absolute; right: 0; bottom: 0; width: 38%; height: auto; border-radius: clamp(0.5rem, 1.2vw, 1rem); transform: translateY(calc(var(--y, 0) * 7rem)); box-shadow: 0 3rem 5rem -1rem rgb(0 0 0 / 0.75), 0 0 0 1px rgb(0 0 0 / 0.12); }
  .screens figcaption { margin-top: 1.25rem; font-size: 0.9375rem; }
  .screens .small { margin: clamp(3rem, 7vw, 5rem) 0 1.75rem; }
  .path { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: clamp(1rem, 2.500vw, 2rem); }
  .path span { display: block; margin-bottom: 0.75rem; color: var(--ink); font-weight: 600; }

  .listinha { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); gap: 3rem clamp(2rem, 6vw, 5rem); align-items: center; }

  .others .small { margin-bottom: 2rem; }
  .apps li { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 2fr) 5rem 4rem; gap: 0.5rem 2rem; align-items: baseline; padding: 1.4rem 0; border-top: 1px solid var(--line); }
  .apps li:last-child { border-bottom: 1px solid var(--line); }
  .apps h3 { font: 400 clamp(1.5rem, 2.500vw, 1.9rem)/1.15 var(--display); }
  .kind { font-size: 0.9375rem; }
  .go { text-align: right; }
  .go a { padding-block: 0.6rem; }

  .me { display: grid; grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.200fr); gap: clamp(3rem, 7vw, 6rem) clamp(2rem, 6vw, 5.500rem); align-items: center; }
  .me > img { display: block; width: 100%; height: auto; border-radius: 1.25rem; filter: grayscale(1) contrast(1.05); }
  .research { grid-column: 1 / -1; display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.200fr); gap: 2.5rem clamp(2rem, 6vw, 5.500rem); align-items: center; }

  .real { display: grid; grid-template-columns: minmax(0, 1.200fr) minmax(0, 1fr); gap: 2.5rem clamp(2rem, 6vw, 5rem); padding: clamp(1.75rem, 5vw, 4rem); align-items: center; }
  .real .when { color: var(--ink); }
  .real .btn { justify-self: start; margin-top: 0.5rem; }
  dl { display: grid; gap: 1.5rem; }
  dt { font: 400 2rem/1.1 var(--display); color: var(--ink); }
  dd { margin-top: 0.3rem; }

  .end { text-align: center; padding-bottom: clamp(5rem, 10vw, 8rem); }
  .end h2 { font-size: clamp(3rem, 9vw, 7rem); line-height: 1.05; }
  .end p { max-width: 32rem; margin: 1.25rem auto 0; font-size: 1.125rem; }
  .end .acts { justify-content: center; }
  footer { display: flex; flex-wrap: wrap; gap: 0.5rem 2rem; padding-block: 2rem 3rem; font-size: 0.9375rem; }
  footer a { color: var(--mute); padding-block: 0.6rem; }
  footer a:first-child { margin-right: auto; }

  @media (max-width: 56rem) {
    .sec { display: none; }
    .hero { padding-top: 7rem; }
    .grid, .top, .listinha, .me, .research, .real { grid-template-columns: minmax(0, 1fr); }
    .grid { gap: 0; }
    .me > img { max-width: 20rem; }
    .apps li { grid-template-columns: 1fr auto; }
    .apps p { grid-column: 1 / -1; grid-row: 2; }
    .kind { grid-row: 3; }
    .go { grid-row: 1; grid-column: 2; }
  }
  @media (max-width: 40rem) {
    .duo { padding: 0 0 4rem; }
    .duo .phone { width: 36%; right: 0.5rem; transform: none; }
    .pick { width: 54%; right: 0; transform: none; }
    .path { display: flex; overflow-x: auto; scroll-snap-type: x mandatory; margin-inline: calc(var(--gutter) * -1); padding-inline: var(--gutter); scroll-padding-inline: var(--gutter); }
    .path li { flex: 0 0 62%; scroll-snap-align: start; }
  }
</style>
