<script lang="ts">
  import { onMount } from 'svelte';
  import { calm } from './motion';
  let { src, poster, label, play, pause }: { src: string; poster: string; label: string; play: string; pause: string } = $props();
  let video: HTMLVideoElement;
  let paused = $state(true);
  onMount(() => {
    let wants = !calm();
    toggle = () => { wants = video.paused; if (wants) video.play(); else video.pause(); };
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting && wants) video.play().catch(() => {}); else video.pause(); }, { threshold: 0.4 });
    io.observe(video);
    return () => io.disconnect();
  });
  let toggle: () => void = () => {};
</script>

<div>
  <video bind:this={video} bind:paused {src} {poster} aria-label={label} muted loop playsinline preload="none" width="720" height="1280"></video>
  <button class="btn quiet" onclick={() => toggle()}>{paused ? play : pause}</button>
</div>

<style>
  div { display: grid; justify-items: center; gap: 1rem; }
  video { display: block; width: min(100%, 21rem); height: auto; border-radius: 2rem; background: #f7f9f6; }
  .btn { min-width: 6.5rem; }
</style>
