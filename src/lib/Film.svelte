<script lang="ts">
  import { onMount } from 'svelte';
  import { calm } from './motion';

  let { film, label, scenes, play, pause, still = 2 }: {
    film: () => Promise<{ default: any }>; label: string; scenes: string[]; play: string; pause: string; still?: number;
  } = $props();

  let host: HTMLElement;
  let now = $state(0);
  let playing = $state(false);
  let ready = $state(false);
  let seek: (i: number) => void = () => {};
  let toggle: () => void = () => {};
  const DUR = 4.2;
  const at = $derived(Math.min(scenes.length - 1, Math.floor(now / DUR)));

  onMount(() => {
    let dead = false, frame = 0, last = 0, seen = false, wants = !calm(), stop = () => {};
    let player: { duration: number; fit(): void; render(t: number): void } | undefined;
    const tick = (ms: number) => {
      now = (now + Math.min(0.1, Math.max(0, ms - last) / 1000)) % player!.duration;
      last = ms;
      player!.render(now);
      frame = requestAnimationFrame(tick);
    };
    const sync = () => {
      const go = !!player && wants && seen;
      if (go && !frame) { last = performance.now(); frame = requestAnimationFrame(tick); }
      if (!go && frame) { cancelAnimationFrame(frame); frame = 0; }
      playing = wants;
    };
    toggle = () => { wants = !wants; sync(); };
    seek = (i) => { now = i * DUR + (wants ? 0 : still); player?.render(now); };

    const load = async () => {
      const [{ createFilm }, f] = await Promise.all([import('./films/kit.js'), film(), document.fonts.load("800 40px 'Gabarito Variable'")]);
      if (dead) return;
      player = createFilm(host, f.default);
      now = wants ? 0 : still;
      player!.render(now);
      const ro = new ResizeObserver(() => player!.fit());
      ro.observe(host);
      stop = () => ro.disconnect();
      ready = true;
      sync();
    };
    let asked = false;
    const near = new IntersectionObserver(([e]) => { if (e.isIntersecting && !asked) { asked = true; load(); } }, { rootMargin: '600px' });
    const view = new IntersectionObserver(([e]) => { seen = e.isIntersecting; sync(); }, { threshold: 0.35 });
    near.observe(host);
    view.observe(host);
    return () => { dead = true; cancelAnimationFrame(frame); near.disconnect(); view.disconnect(); stop(); };
  });
</script>

<figure>
  <div class={['screen', { ready }]} bind:this={host} role="img" aria-label={label}></div>
  <figcaption>
    <button class="btn quiet" onclick={() => toggle()}>{playing ? pause : play}</button>
    <ol>
      {#each scenes as s, i}
        <li><button onclick={() => seek(i)} aria-label={s} title={s} aria-current={at === i}>
          <i style:--w={at > i ? 1 : at === i ? (now - i * DUR) / DUR : 0}></i>
        </button></li>
      {/each}
    </ol>
  </figcaption>
</figure>

<style>
  figure { margin: 0; }
  .screen { position: relative; aspect-ratio: 16 / 9; border-radius: clamp(0.75rem, 2vw, 1.5rem); overflow: hidden; background: var(--brand, #111); }
  figcaption { display: flex; align-items: center; gap: 1.25rem; margin-top: 1rem; }
  .btn { min-width: 6.5rem; }
  ol { flex: 1; display: flex; gap: 0.4rem; }
  li { flex: 1; }
  li button { display: block; width: 100%; padding: 1.2rem 0; border: 0; background: none; cursor: pointer; }
  i { display: block; height: 3px; border-radius: 2px; background: linear-gradient(var(--glow, var(--ink)) 0 0) no-repeat 0 0 / calc(var(--w) * 100%) 100% #2b3035; transition: background-color 0.2s; }
  li button:hover i { background-color: #555c63; }
</style>
