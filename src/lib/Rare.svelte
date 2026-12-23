<script lang="ts">
  import type { Content } from './content';
  import { once } from './motion';

  let { c }: { c: Content['research'] } = $props();
  let on = $state(false);

  // Ilustração, não dado real: forma log-normal com alguns valores extremos no fim.
  const bars = Array.from({ length: 56 }, (_, i) => {
    const x = (i + 1) / 9;
    const body = Math.exp(-Math.pow(Math.log(x / 1.15), 2) / 0.42);
    const rare = [41, 46, 47, 53].includes(i);
    return { h: rare ? 0.035 + (i % 3) * 0.012 : body, rare };
  });
</script>

<figure {@attach once(() => (on = true), 0.4)} class={{ on }}>
  <div class="plot" role="img" aria-label={c.alt}>
    {#each bars as b, i}<i class={{ rare: b.rare }} style:--h={b.h} style:--d="{b.rare ? 900 + (i - 40) * 45 : i * 12}ms"></i>{/each}
  </div>
  <figcaption aria-hidden="true"><span>{c.common}</span><span class="r">{c.rare}</span></figcaption>
</figure>

<style>
  figure { margin: 0; }
  .plot { height: clamp(14rem, 30vw, 22rem); display: flex; align-items: flex-end; gap: 2px; border-bottom: 1px solid #343a40; }
  i { flex: 1; height: calc(var(--h) * 100%); background: linear-gradient(#a7aeb5, #3d4349); transform-origin: bottom; }
  i.rare { background: var(--few); box-shadow: 0 0 28px 4px rgb(255 184 115 / 0.45); }
  @media (scripting: enabled) and (prefers-reduced-motion: no-preference) {
    i { transform: scaleY(0); }
    .on i { transform: none; transition: transform 0.9s var(--out) var(--d); }
  }
  figcaption { display: flex; justify-content: space-between; margin-top: 0.75rem; font-size: 0.875rem; }
  .r { color: var(--few); }
</style>
