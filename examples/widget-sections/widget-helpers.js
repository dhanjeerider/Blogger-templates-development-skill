(() => {
  'use strict';
  const toggle = document.querySelector('[data-theme-toggle]');
  if (toggle) {
    const key = 'blogger-widget-starter-mode';
    try {
      const saved = localStorage.getItem(key);
      if (saved === 'light' || saved === 'dark') document.documentElement.dataset.colorMode = saved;
    } catch (_) {}
    const dark = () => document.documentElement.dataset.colorMode
      ? document.documentElement.dataset.colorMode === 'dark'
      : window.matchMedia('(prefers-color-scheme: dark)').matches;
    const sync = () => toggle.setAttribute('aria-pressed', String(dark()));
    toggle.hidden = false;
    sync();
    toggle.addEventListener('click', () => {
      document.documentElement.dataset.colorMode = dark() ? 'light' : 'dark';
      try { localStorage.setItem(key, document.documentElement.dataset.colorMode); } catch (_) {}
      sync();
    });
  }

  const pageURL = new URL(location.href);
  const canonical = document.querySelector('link[rel="canonical"]');
  function sameBlogURL(value) {
    if (!value || typeof value !== 'string') return null;
    try {
      const url = new URL(value, pageURL.origin);
      return url.origin === pageURL.origin && /^https?:$/.test(url.protocol) ? url : null;
    } catch (_) { return null; }
  }
  const postPath = (sameBlogURL(canonical && canonical.href) || pageURL).pathname;
  function getLabel() {
    const labels = document.querySelectorAll('#Blog1 .post-labels a, #Blog1 a[rel~="tag"]');
    for (const link of labels) {
      const url = sameBlogURL(link.getAttribute('href'));
      const prefix = '/search/label/';
      if (!url || !url.pathname.startsWith(prefix)) continue;
      try {
        const label = decodeURIComponent(url.pathname.slice(prefix.length));
        if (label.trim()) return label;
      } catch (_) {}
    }
    return '';
  }
  async function fill(block) {
    const related = block.dataset.feedKind === 'related';
    const list = block.querySelector('[data-feed-list]');
    if (!list) return;
    const label = related ? getLabel() : '';
    if (related && !label) return;
    const endpoint = new URL('/feeds/posts/default' + (label ? '/-/' + encodeURIComponent(label) : ''), pageURL.origin);
    endpoint.searchParams.set('alt', 'json');
    endpoint.searchParams.set('max-results', related ? '7' : '5');
    try {
      const response = await fetch(endpoint.href, { credentials: 'same-origin' });
      if (!response.ok) return;
      const body = await response.json();
      const entries = body && body.feed && Array.isArray(body.feed.entry) ? body.feed.entry : [];
      const seen = new Set([postPath]);
      for (const item of entries) {
        if (!item || !Array.isArray(item.link)) continue;
        const alt = item.link.find(link => link && link.rel === 'alternate');
        const url = sameBlogURL(alt && alt.href);
        const title = item.title && typeof item.title.$t === 'string' ? item.title.$t.trim() : '';
        if (!url || !title || seen.has(url.pathname)) continue;
        seen.add(url.pathname);
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = url.href;
        a.textContent = title;
        li.append(a);
        list.append(li);
        if (list.children.length === 5) break;
      }
      block.hidden = !list.children.length;
    } catch (_) {
      // Leave the optional heading hidden when Blogger feeds are disabled or fail.
    }
  }
  document.querySelectorAll('[data-feed-kind]').forEach(block => { void fill(block); });
})();
