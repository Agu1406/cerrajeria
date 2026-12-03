/** Sincroniza la altura del breadcrumb premium para el min-height del hero en móvil. */
export function syncBarrioPremiumCrumbH() {
  const crumb = document.querySelector('.barrio-premium-hero-breadcrumb');
  document.documentElement.style.setProperty(
    '--barrio-premium-crumb-h',
    crumb instanceof HTMLElement ? `${crumb.offsetHeight}px` : '0px'
  );
}

export function initBarrioPremiumCrumbSync() {
  if (typeof document === 'undefined') return;
  syncBarrioPremiumCrumbH();
  if (typeof ResizeObserver !== 'undefined') {
    const crumb = document.querySelector('.barrio-premium-hero-breadcrumb');
    if (crumb instanceof HTMLElement) {
      new ResizeObserver(syncBarrioPremiumCrumbH).observe(crumb);
    }
  }
  window.addEventListener('resize', syncBarrioPremiumCrumbH);
}
