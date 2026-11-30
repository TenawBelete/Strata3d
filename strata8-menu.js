/* Eutopia4D — feature menus in the top bar.
   The buttons inside the menus are the app's own buttons (same ids, same click handlers in strata8.html);
   this file only opens and closes the menus, keeps them keyboard friendly, and lists the 3D captures
   from captures/index.json. */
(() => {
  'use strict';
  const menus = [...document.querySelectorAll('#top .menu')];
  if (!menus.length) return;

  // ---- open / close ---------------------------------------------------------
  const items = menu => [...menu.querySelectorAll('.menu-pop .mi, .menu-pop .menu-chips button')]
    .filter(el => !el.hidden && !el.classList.contains('hide') && el.offsetParent !== null);
  function close(menu, focusButton = false) {
    if (!menu || !menu.classList.contains('open')) return;
    menu.classList.remove('open');
    const btn = menu.querySelector('.menu-btn');
    btn.setAttribute('aria-expanded', 'false');
    if (focusButton) btn.focus();
  }
  const closeAll = except => menus.forEach(m => m !== except && close(m));
  function open(menu, focusFirst = false) {
    closeAll(menu);
    menu.classList.add('open');
    menu.querySelector('.menu-btn').setAttribute('aria-expanded', 'true');
    if (focusFirst) requestAnimationFrame(() => items(menu)[0]?.focus());
  }

  for (const menu of menus) {
    const btn = menu.querySelector('.menu-btn');
    btn.addEventListener('click', e => { e.stopPropagation(); menu.classList.contains('open') ? close(menu) : open(menu); });
    btn.addEventListener('keydown', e => {
      if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(menu, true); }
    });
    // choosing an item runs it (the app's own handler) and closes the menu
    menu.querySelector('.menu-pop').addEventListener('click', e => {
      if (e.target.closest('.mi, .menu-chips button')) requestAnimationFrame(() => close(menu));
    });
    menu.addEventListener('keydown', e => {
      if (!menu.classList.contains('open')) return;
      const list = items(menu), i = list.indexOf(document.activeElement);
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(menu, true); }
      else if (e.key === 'ArrowDown') { e.preventDefault(); list[(i + 1) % list.length]?.focus(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); list[(i - 1 + list.length) % list.length]?.focus(); }
      else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const next = menus[(menus.indexOf(menu) + (e.key === 'ArrowRight' ? 1 : -1) + menus.length) % menus.length];
        open(next, true);
      }
    });
  }
  document.addEventListener('pointerdown', e => { if (!e.target.closest('#top .menu')) closeAll(); }, true);
  window.addEventListener('blur', () => closeAll());

  // A menu whose items are all hidden (e.g. features not available here) is hidden too.
  const refreshEmpty = () => menus.forEach(m => {
    const any = m.querySelector('.menu-chips button, .menu-list a, .mi:not([hidden]):not(.hide)');
    if (m.hidden !== !any) m.hidden = !any;   // only on change, or the observer below would loop
  });
  new MutationObserver(refreshEmpty).observe(document.getElementById('top'), { subtree: true, attributes: true, attributeFilter: ['class', 'hidden'], childList: true });

  // ---- the 3D captures (Gaussian splats placed on the map) ------------------
  const list = document.getElementById('gs-list');
  const current = new URLSearchParams(location.search).get('gsplat');
  fetch('captures/index.json', { cache: 'no-store' })
    .then(r => r.ok ? r.json() : { captures: [] })
    .then(({ captures = [] }) => {
      list.textContent = '';
      if (!captures.length) { list.innerHTML = '<span class="mi-empty">No captures yet — see docs/capture-guide.md</span>'; return; }
      for (const c of captures) {
        const a = document.createElement('a');
        a.className = 'mi';
        a.setAttribute('role', 'menuitem');
        a.href = './strata8.html?gsplat=' + encodeURIComponent(c.name) + (c.query ? '&' + c.query : '');
        a.dataset.icon = c.kind === 'aerial' ? '🛩' : c.kind === 'route' ? '🎥' : '📸';
        a.dataset.desc = [c.place, c.date].filter(Boolean).join(' · ');
        a.textContent = c.title || c.name;
        if (c.name === current) { const b = document.createElement('span'); b.className = 'badge'; b.textContent = 'open'; a.appendChild(b); }
        list.appendChild(a);
      }
    })
    .catch(() => { list.innerHTML = '<span class="mi-empty">Captures list unavailable</span>'; })
    .finally(refreshEmpty);
  refreshEmpty();
})();
