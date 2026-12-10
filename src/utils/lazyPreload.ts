import { lazy, type ComponentType } from 'react';

type Mod<T> = { default: T };
const loaders: Array<() => Promise<unknown>> = [];

/**
 * React.lazy with a preload. Once a page's code has arrived, the component renders on the spot instead of
 * suspending for a frame, so a page change can cross-fade (View Transitions) without a loading flash in between.
 * The trick: when the module is already loaded, lazy() gets a thenable that resolves synchronously.
 */
export function lazyPreload<T extends ComponentType<any>>(factory: () => Promise<Mod<T>>, { preload = true } = {}) {
  let mod: Mod<T> | undefined;
  let pending: Promise<Mod<T>> | undefined;
  const load = () =>
    (pending ??= factory().then(
      (m) => (mod = m),
      (error) => { pending = undefined; throw error; },
    ));
  if (preload) loaders.push(load);
  return lazy(() => (mod ? ({ then: (resolve: (m: Mod<T>) => void) => resolve(mod!) } as unknown as Promise<Mod<T>>) : load()));
}

/** After the first page has settled, quietly fetch the other pages' code, one at a time, on good connections only. */
export function preloadPagesWhenIdle(): void {
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  if (conn?.saveData || /(^|-)2g$/.test(conn?.effectiveType ?? '')) return;
  const idle = (cb: () => void) => {
    if (typeof window.requestIdleCallback === 'function') window.requestIdleCallback(cb, { timeout: 4000 });
    else setTimeout(cb, 1200);
  };
  const queue = [...loaders];
  const next = () => {
    const load = queue.shift();
    if (!load) return;
    load().catch(() => undefined).finally(() => idle(next));
  };
  window.setTimeout(() => idle(next), 3500);
}
