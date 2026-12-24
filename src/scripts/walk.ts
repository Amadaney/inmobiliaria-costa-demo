// Caminar tierra adentro: el control cambia de parada y deja las huellas marcadas en la arena.
export function initWalk() {
  const walk = document.querySelector<HTMLElement>('[data-walk]');
  const input = walk?.querySelector<HTMLInputElement>('input[type="range"]');
  if (!walk || !input) return;
  const stops = [...walk.querySelectorAll<HTMLElement>('[data-stop]')];
  const far = walk.querySelector<HTMLElement>('[data-far]')!;
  const count = walk.querySelector<HTMLElement>('[data-steps]')!;
  walk.querySelector<HTMLElement>('[data-track]')!.hidden = false;

  const go = () => {
    const i = input.valueAsNumber;
    const now = stops[i];
    stops.forEach((s) => (s.hidden = s !== now));
    walk.style.setProperty('--p', String(i / (stops.length - 1)));
    far.textContent = now.dataset.far!;
    count.textContent = now.dataset.steps!;
    input.setAttribute('aria-valuetext', `${now.dataset.far}, ${now.dataset.steps}. ${now.querySelector('.stop-title')!.textContent}`);
  };
  input.addEventListener('input', go);
}
