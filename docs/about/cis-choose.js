// The page about the CIS Controls Platform: a column of the chart opens its control on the sheet below. Without this script the column leads to the control in the platform.
(() => {
  const ways = [...document.querySelectorAll('.cols a')];
  const sheets = [...document.querySelectorAll('.one')];
  if (!sheets.length) return;
  sheets[0].parentElement.setAttribute('aria-live', 'polite');
  ways.forEach((way, i) => way.addEventListener('click', (e) => {
    if (e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;      // a new tab still opens the platform
    e.preventDefault();
    ways.forEach((w) => w.removeAttribute('aria-current'));
    way.setAttribute('aria-current', 'true');
    sheets.forEach((s, n) => { s.hidden = n !== i; });
    if (sheets[i].getBoundingClientRect().top > innerHeight * 0.72) sheets[i].scrollIntoView({ block: 'center' });
  }));
})();
