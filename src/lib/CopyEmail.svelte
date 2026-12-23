<script lang="ts">
  import { EMAIL, type Content } from './content';
  let { c, primary = false }: { c: Content['copy']; primary?: boolean } = $props();
  let label = $state<'idle' | 'done' | 'failed'>('idle');
  async function copy() {
    try { await navigator.clipboard.writeText(EMAIL); label = 'done'; }
    catch { label = 'failed'; return; } // sem permissão, mostra o endereço para copiar à mão
    setTimeout(() => (label = 'idle'), 2200);
  }
</script>

<button class={["btn", { quiet: !primary }]} onclick={copy}><span aria-live="polite">{c[label]}</span></button>
