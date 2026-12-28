import { InjectionToken, TransferState, inject, makeStateKey } from '@angular/core';

const KEY = makeStateKey<number>('now');

/** Now as a decimal year (2026.5 = mid 2026), fixed at build time so hydration matches the prerendered HTML. */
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
