import { InjectionToken, TransferState, inject, makeStateKey } from '@angular/core';

const KEY = makeStateKey<number>('now');

/** Momentul prezent, în ani (2026.5 = mijlocul lui 2026). Fixat la build, ca pagina din browser să coincidă cu HTML-ul generat. */
export const NOW = new InjectionToken<number>('NOW', {
  providedIn: 'root',
  factory: () => {
    const state = inject(TransferState);
    const today = new Date();
    const year = today.getFullYear();
    const start = Date.UTC(year, 0, 1);
    const part = (today.getTime() - start) / (Date.UTC(year + 1, 0, 1) - start);
    const now = state.get(KEY, year + part);
    state.set(KEY, now);
    return now;
  },
});
