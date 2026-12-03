/**
 * Smoothly scroll to an in-page section (CSS handles smooth vs reduced-motion
 * and the sticky-header offset via scroll-padding-top), update the URL hash
 * without a jump, and move keyboard focus to the section.
 */
export function scrollToSection(id: string) {
  const target = document.getElementById(id);
  if (!target) return;

  target.scrollIntoView({ block: 'start' });
  history.replaceState(null, '', id === 'home' ? location.pathname + location.search : `#${id}`);

  if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
  target.focus({ preventScroll: true });
}
