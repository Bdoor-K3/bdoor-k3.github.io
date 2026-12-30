// Shows one project at a time from the address (#project-id). Without JavaScript every project is on the page.
{
  const $ = s => document.querySelector(s);
  const root = document.documentElement, title = document.title;
  let from = null;
  const route = first => {
    let el = null;
    const id = location.hash.slice(1);
    try { el = id && document.getElementById(id); } catch {}
    const detail = el && el.classList.contains('detail') ? el : null;
    const was = root.classList.contains('reading');
    if (detail && !was) from = document.activeElement;
    root.classList.toggle('reading', !!detail);
    document.querySelectorAll('.detail.open').forEach(d => d.classList.remove('open'));
    if (detail) {
      detail.classList.add('open');
      document.title = detail.querySelector('h1').textContent + ', Bdoor Alkathiri';
      scrollTo(0, 0);
      detail.focus({ preventScroll: true });
    } else {
      document.title = title;
      if (el && (was || first)) el.scrollIntoView();
      if (was && from?.isConnected && id === 'projects') from.focus({ preventScroll: false });
    }
  };
  addEventListener('hashchange', () => route(false));
  route(true);

  const say = t => { const s = $('#say'); s.textContent = t; clearTimeout(say.t); say.t = setTimeout(() => (s.textContent = ''), 4000); };
  $('#copy').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText('bdoor.k3@gmail.com'); say('Email address copied'); }
    catch { say('Copy is blocked here. The address is bdoor.k3@gmail.com'); }
  });

  // On claude.ai a plain download link is blocked, so the page asks the viewer to save the file instead.
  let saver = null;
  window.claude?.use?.('downloads').then(d => (saver = d)).catch(() => {});
  document.querySelectorAll('[data-cv]').forEach(a => a.addEventListener('click', async e => {
    if (!saver) return;
    e.preventDefault();
    try {
      const data = await (await fetch(a.getAttribute('href'))).blob();
      await saver.save({ filename: 'Bdoor_Alkathiri_Software_Engineer.pdf', data });
    } catch { say('The CV was not saved. Try again.'); }
  }));
}
