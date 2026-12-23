<script lang="ts">
  import { onMount } from 'svelte';
  import { calm } from './motion';
  import type { Content } from './content';

  let { c }: { c: Content['pins'] } = $props();
  let canvas: HTMLCanvasElement;
  let at = $state(0);
  let ready = $state(false);
  let pick: (i: number) => void = (i) => (at = i);

  onMount(() => {
    let dead = false, cleanup = () => {};
    // Three.js só é baixado depois que o texto já está na tela.
    import('./pins').then(({ createPins }) => {
      if (dead) return;
      let art: ReturnType<typeof createPins>;
      try { art = createPins(canvas); } catch { return; }
      const still = calm();
      let frame = 0, last = 0, seen = true, auto = true, wait = 0;
      const show = (i: number) => { at = i; wait = 0; art.show(c.items[i].id); if (still) art.step(0, true); };
      pick = (i) => { auto = false; show(i); };
      const loop = (ms: number) => {
        const dt = Math.min(0.033, Math.max(0, ms - last) / 1000);
        last = ms; wait += dt;
        if (auto && wait > 4.2) show((at + 1) % c.items.length);
        art.step(dt);
        frame = seen ? requestAnimationFrame(loop) : 0;
      };
      const run = () => { if (!still && seen && !frame) { last = performance.now(); frame = requestAnimationFrame(loop); } };
      const move = (e: PointerEvent) => {
        art.look((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1);
        const r = canvas.getBoundingClientRect(), x = ((e.clientX - r.left) / r.width) * 2 - 1, y = 1 - ((e.clientY - r.top) / r.height) * 2;
        art.press(x, y, Math.abs(x) < 1 && Math.abs(y) < 1);
      };
      const ro = new ResizeObserver(() => { art.resize(); if (still) art.step(0, true); });
      ro.observe(canvas);
      const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; run(); });
      io.observe(canvas);
      if (!still) addEventListener('pointermove', move, { passive: true });
      art.resize();
      show(at);
      run();
      ready = true;
      cleanup = () => { cancelAnimationFrame(frame); ro.disconnect(); io.disconnect(); removeEventListener('pointermove', move); art.dispose(); };
    });
    return () => { dead = true; cleanup(); };
  });
</script>

<figure class={{ ready }}>
  <canvas bind:this={canvas}>{c.label}</canvas>
  <figcaption>
    <div class="picks" role="group" aria-label={c.pick}>
      {#each c.items as m, i}<button aria-pressed={at === i} onclick={() => pick(i)}>{m.name}</button>{/each}
    </div>
    <p>{c.items[at].why}</p>
  </figcaption>
</figure>

<style>
  figure { margin: 0; position: relative; }
  canvas { display: block; width: 100%; aspect-ratio: 1; opacity: 0; transition: opacity 0.8s; }
  .ready canvas { opacity: 1; }
  figcaption { text-align: center; }
  .picks { display: flex; flex-wrap: wrap; justify-content: center; gap: 0.25rem; }
  button { font: 500 0.9375rem/1 var(--text); color: var(--mute); background: none; border: 0; border-radius: 0.75rem; min-height: 2.75rem; padding: 0 0.8rem; cursor: pointer; transition: color 0.2s, background-color 0.2s; }
  button:hover { color: var(--ink); }
  button[aria-pressed='true'] { color: var(--ink); background: #1c2024; }
  p { margin-top: 0.5rem; min-height: 1.6em; }
</style>
