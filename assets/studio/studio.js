/* Shared Studio shell: one header for every page, built from the single LINKS list below. */

/* Loading indicator. Defined as soon as this script runs, so page scripts can use it straight away. */
window.StudioWave = {
  markup(label = 'Loading data', compact = false) {
    const safe = String(label).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    return '<span class="studio-wave' + (compact ? ' studio-wave--compact' : '') + '" role="status" aria-label="' + safe + '"><span></span><span></span><span></span><span></span><span></span></span>';
  },
  show(target, label = 'Loading data', compact = false) {
    const node = typeof target === 'string' ? document.querySelector(target) : target;
    if (node) node.innerHTML = this.markup(label, compact);
  }
};

/* Paste buttons. Reads an image from the clipboard and hands it over as a file.
   Ctrl+V is handled by each page; this is for phones, where there is no such key. */
window.StudioPaste = {
  async read() {
    if (!navigator.clipboard?.read) throw new Error('This browser cannot paste images from a button. Upload the image instead.');
    let items;
    try { items = await navigator.clipboard.read(); }
    catch (e) { throw new Error(e.name === 'NotAllowedError' ? 'The browser blocked the clipboard. Allow clipboard access for this site, then tap Paste again.' : 'The clipboard could not be read. Copy the image again, then tap Paste.'); }
    for (const item of items) {
      const type = item.types.find(t => t.startsWith('image/'));
      if (type) { const blob = await item.getType(type); return new File([blob], 'pasted-image.' + type.slice(6).replace(/\+.*/, ''), { type }); }
    }
    throw new Error('There is no image in the clipboard. Copy an image first, then tap Paste.');
  },
  button(target, use, say) {
    const b = typeof target === 'string' ? document.getElementById(target) : target;
    b.addEventListener('click', async () => {
      b.disabled = true;
      try { const file = await this.read(); b.disabled = false; await use(file); } catch (e) { say(e.message); } finally { b.disabled = false; }
    });
  }
};

/* Shared settings, read by every page. */
window.StudioSettings = {
  DEFAULT_API: 'https://newsroom-api.falsewinger.com',
  apiBase() { try { return (localStorage.getItem('tsz_newsroom_api') || this.DEFAULT_API).trim().replace(/\/$/, ''); } catch { return this.DEFAULT_API; } },
  writeKey() { try { return localStorage.getItem('tsz_studio_write_key') || ''; } catch { return ''; } }
};

(() => {
  const LINKS = [['Newsroom', '/newsroom/'], ['Create', '/create/'], ['Thumbnail', '/thumbnail/'], ['Viral', '/viral/'], ['All Sizes', '/sizes/'], ['Cut-out', '/cutout/'], ['Short Link', '/share/']];
  const THEMES = ['system', 'light', 'dark'];
  const root = document.documentElement;

  const getChoice = () => { try { const v = localStorage.getItem('studio-theme'); return THEMES.includes(v) ? v : 'system'; } catch { return 'system'; } };
  const setChoice = value => { try { localStorage.setItem('studio-theme', value); } catch {} };
  const systemTheme = () => window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';

  function applyTheme(choice) {
    const mode = choice === 'system' ? systemTheme() : choice;
    const mark = '/brand/mascot.png';
    root.setAttribute('data-studio-theme', mode);
    root.setAttribute('data-studio-theme-choice', choice);
    document.querySelector('.studio-global-brand img')?.setAttribute('src', mark);
    document.querySelector('link[rel~="icon"]')?.setAttribute('href', mark);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', mode === 'dark' ? '#0B0B0D' : '#F5F6F2');
    const button = document.querySelector('.studio-theme-toggle');
    if (button) {
      button.textContent = choice[0].toUpperCase() + choice.slice(1);
      button.setAttribute('aria-label', 'Colour theme: ' + choice + '. Change theme');
    }
  }

  function init() {
    // The demo page keeps its own in-page header; every other page gets the shared one.
    let header = document.querySelector('.studio-global-header');
    const isDemo = !!header;
    if (!header) {
      const path = location.pathname;
      header = document.createElement('header');
      header.className = 'studio-global-header';
      header.innerHTML = '<a class="studio-global-brand" href="/" aria-label="Studio home"><img class="studio-brand-mark" alt="" src="/brand/mascot.png"><span class="studio-brand-word">Studio</span></a>'
        + '<nav class="studio-global-nav" aria-label="Primary navigation">'
        + LINKS.map(([name, url]) => '<a href="' + url + '"' + (path.startsWith(url.slice(0, -1)) ? ' aria-current="page"' : '') + '>' + name + '</a>').join('')
        + '</nav><div class="studio-global-actions"></div>';
      document.body.insertBefore(header, document.body.firstChild);
      // On narrow phones the menu scrolls sideways; keep the current page in view.
      const nav = header.querySelector('.studio-global-nav'), here = nav.querySelector('[aria-current]');
      if (here && nav.scrollWidth > nav.clientWidth) nav.scrollLeft = here.offsetLeft - (nav.clientWidth - here.offsetWidth) / 2;
    }
    const actions = header.querySelector('.studio-global-actions');

    // Page-specific controls (#studio-page-controls) move into the header. Items inside a page's
    // .settings-panel join the shared settings menu; other controls get their own group.
    const pageControls = document.getElementById('studio-page-controls');
    const pagePanel = pageControls?.querySelector('.settings-panel');
    if (pageControls && actions) {
      const pageMenu = pageControls.querySelector('.settings-menu');
      const context = document.createElement('div');
      context.className = 'studio-context-actions';
      [...pageControls.children].forEach(group => {
        if (group === pageMenu) return;
        if (group.matches('a,button')) context.appendChild(group);
        else [...group.children].forEach(node => context.appendChild(node));
      });
      if (context.children.length) actions.appendChild(context);
    }
    if (actions && !isDemo) actions.appendChild(buildSettings(pagePanel));
    pageControls?.remove();

    if (actions) {
      const theme = document.createElement('button');
      theme.type = 'button';
      theme.className = 'studio-theme-toggle';
      theme.addEventListener('click', () => {
        const next = THEMES[(THEMES.indexOf(getChoice()) + 1) % THEMES.length];
        setChoice(next);
        applyTheme(next);
      });
      actions.appendChild(theme);
    }
    applyTheme(getChoice());
    window.matchMedia?.('(prefers-color-scheme: dark)').addEventListener?.('change', () => { if (getChoice() === 'system') applyTheme('system'); });
  }

  // One settings menu on every page: API URL and Studio write key, saved in this browser.
  // Pages listen for the "studio:settings-saved" event to reconnect.
  function buildSettings(pagePanel) {
    const menu = document.createElement('details');
    menu.className = 'studio-settings-menu';
    menu.innerHTML = '<summary aria-label="Settings" title="Settings">⚙</summary><div class="studio-settings-panel">'
      + '<label for="studioApiUrl">Newsroom API URL</label><input id="studioApiUrl" type="url" autocomplete="off">'
      + '<label for="studioWriteKey">Studio write key</label><input id="studioWriteKey" type="password" autocomplete="off" placeholder="Needed to save, shorten links and post">'
      + '<button type="button" class="studio-settings-save">Save</button><p class="studio-settings-status" role="status"></p></div>';
    const panel = menu.querySelector('.studio-settings-panel');
    const api = menu.querySelector('#studioApiUrl'), key = menu.querySelector('#studioWriteKey'), status = menu.querySelector('.studio-settings-status');
    api.value = window.StudioSettings.apiBase();
    key.value = window.StudioSettings.writeKey();
    status.textContent = key.value ? 'Write key saved in this browser.' : 'No write key in this browser yet.';
    menu.querySelector('.studio-settings-save').addEventListener('click', () => {
      const base = api.value.trim().replace(/\/$/, '') || window.StudioSettings.DEFAULT_API;
      const k = key.value.trim();
      try {
        localStorage.setItem('tsz_newsroom_api', base);
        if (k) localStorage.setItem('tsz_studio_write_key', k); else localStorage.removeItem('tsz_studio_write_key');
        status.textContent = k ? 'Saved. Write key is set in this browser.' : 'Saved. No write key set.';
      } catch { status.textContent = 'This browser blocked saving settings.'; }
      window.dispatchEvent(new CustomEvent('studio:settings-saved'));
    });
    if (pagePanel && pagePanel.children.length) {
      const extra = document.createElement('div');
      extra.className = 'studio-settings-extra';
      [...pagePanel.children].forEach(node => extra.appendChild(node));
      panel.appendChild(extra);
    }
    document.addEventListener('click', event => { if (menu.open && !menu.contains(event.target)) menu.open = false; });
    // Pages can open the menu at the write-key field, e.g. from a "needs the write key" message.
    window.StudioSettings.openWriteKey = () => { menu.open = true; menu.scrollIntoView?.({ block: 'nearest' }); setTimeout(() => key.focus(), 0); };
    return menu;
  }

  applyTheme(getChoice());
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
