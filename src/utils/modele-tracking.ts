import { track, type AnalyticsProperties } from './analytics';

/** Durée d'affichage cumulée à partir de laquelle la démonstration compte comme regardée. */
const VIEW_DELAY_MS = 5000;
const TICK_MS = 500;

/** La démonstration occupe au moins la moitié de l'écran, ou est visible à moitié. */
function isMostlyVisible(element: HTMLElement): boolean {
  const rect = element.getBoundingClientRect();
  if (!rect.height) return false; // version masquée à cette largeur d'écran
  const visible = Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0);
  return visible >= Math.min(rect.height, window.innerHeight) / 2;
}

/** Signale à Umami les modèles réellement regardés sur `/modeles/<slug>/`. */
export function initModeleTracking(): void {
  document.querySelectorAll<HTMLElement>('[data-modele-demo]').forEach((demo) => {
    const properties: AnalyticsProperties = {
      modele: demo.dataset.modeleDemo,
      support: demo.dataset.modeleSupport as AnalyticsProperties['support'],
    };

    let visibleMs = 0;
    const timer = window.setInterval(() => {
      if (document.visibilityState !== 'visible' || !isMostlyVisible(demo)) return;
      visibleMs += TICK_MS;
      // Si Umami n'est pas encore chargé, l'envoi est retenté au passage suivant.
      if (visibleMs >= VIEW_DELAY_MS && track('modele_demo_view', properties, 'modele_demo_view')) {
        window.clearInterval(timer);
      }
    }, TICK_MS);

    // Les clics dans un cadre d'un autre domaine sont invisibles d'ici : on repère
    // le moment où le cadre prend le focus.
    const frame = demo.querySelector('iframe');
    if (!frame) return;
    window.addEventListener('blur', () => {
      window.setTimeout(() => {
        if (document.activeElement === frame) {
          track('modele_demo_interact', properties, 'modele_demo_interact');
        }
      });
    });
  });
}
