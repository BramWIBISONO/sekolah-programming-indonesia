import React from 'react';

/**
 * Shown while a page's code is still arriving: a thin SPI-blue bar at the top and a calm skeleton of the page,
 * instead of an empty screen. Small on purpose, like the loaders in shopping apps.
 */
export const PageLoader: React.FC<{ label: string }> = ({ label }) => (
  <div className="min-h-[100svh]" role="status" aria-live="polite">
    <span className="sr-only">{label}</span>
    <div className="spi-loading-bar" aria-hidden="true" />
    <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 sm:pt-12" aria-hidden="true">
      <div className="spi-skeleton h-3 w-28 rounded-full" />
      <div className="spi-skeleton mt-4 h-8 w-4/5 max-w-xl rounded-xl sm:h-10" />
      <div className="spi-skeleton mt-3 h-8 w-3/5 max-w-md rounded-xl sm:h-10" />
      <div className="spi-skeleton mt-5 h-3 w-full max-w-lg rounded-full" />
      <div className="spi-skeleton mt-2 h-3 w-11/12 max-w-md rounded-full" />
      <div className="mt-6 flex gap-2">
        <div className="spi-skeleton h-11 w-36 rounded-2xl" />
        <div className="spi-skeleton h-11 w-28 rounded-2xl" />
      </div>
      <div className="mt-10 grid gap-3 sm:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="rounded-3xl bg-white p-4 ring-1 ring-slate-100 dark:bg-slate-900 dark:ring-slate-800">
            <div className="spi-skeleton aspect-[16/10] rounded-2xl" />
            <div className="spi-skeleton mt-4 h-4 w-2/3 rounded-full" />
            <div className="spi-skeleton mt-2 h-3 w-full rounded-full" />
            <div className="spi-skeleton mt-1.5 h-3 w-4/5 rounded-full" />
          </div>
        ))}
      </div>
    </div>
  </div>
);

/** A short blue sweep across the top of the screen on every page change. */
export const flashRouteProgress = () => {
  if (typeof document === 'undefined') return;
  let bar = document.getElementById('spi-route-progress');
  if (!bar) {
    bar = document.createElement('div');
    bar.id = 'spi-route-progress';
    bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);
  }
  bar.classList.remove('spi-progress-run');
  void bar.offsetWidth; // restart the animation
  bar.classList.add('spi-progress-run');
};
