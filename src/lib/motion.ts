import { inView, scroll } from 'motion';
import type { Attachment } from 'svelte/attachments';

export const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Acende o título conforme ele sobe na tela. */
export const sweep: Attachment<HTMLElement> = (el) => {
  if (calm()) return;
  return scroll((p: number) => el.style.setProperty('--lit', String(p)), {
    target: el,
    offset: ['start 0.95', 'end 0.55']
  });
};

/** Roda uma vez, quando a demo entra de verdade na tela. */
export const once = (fn: () => void, amount = 0.6): Attachment<HTMLElement> => (el) => {
  const stop = inView(el, () => { fn(); stop(); }, { amount });
  return stop;
};
