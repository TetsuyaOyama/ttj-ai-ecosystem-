/* TTJ Showcase 累計閲覧数カウンター（Cloudflare Worker + KV）の表示
 *
 * Worker（https://ttj-counter.ttj-tokyo.workers.dev）が数えた累計を、フッターに小さく出す。
 * 数が 100 を超えるまでは表示しない（公開直後の小さな数字を見せないため）。
 * 取得に失敗しても、ページの表示には影響しない。
 * localhost やファイルを直接開いたときは数えず、Do Not Track の閲覧者も数えない（analytics.js と同じ方針）。 */
(function () {
  'use strict';

  var ENDPOINT = 'https://ttj-counter.ttj-tokyo.workers.dev/';
  var SHOW_OVER = 100; // この数を超えたら表示する

  function dnt() {
    var v = navigator.doNotTrack || window.doNotTrack || navigator.msDoNotTrack;
    return v === '1' || v === 'yes' || v === true;
  }

  function start() {
    if (!/^https?:$/.test(location.protocol)) return;
    if (/^(localhost|127\.0\.0\.1|\[::1\]|0\.0\.0\.0)$/.test(location.hostname)) return;
    if (dnt()) return;
    if (!window.fetch) return;
    fetch(ENDPOINT, { credentials: 'include' })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (!d || typeof d.total !== 'number' || d.total <= SHOW_OVER) return;
        var el = document.querySelector('[data-view-counter]');
        if (!el) return;
        el.textContent = '累計の閲覧数: ' + d.total.toLocaleString('ja-JP');
        el.style.cssText = 'margin:.5em 0 0;font-size:.82em;line-height:1.6;opacity:.9';
        el.hidden = false;
      })
      .catch(function () { /* カウンターが止まってもページには影響しない */ });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();

/* TTJ Blog コメント機能（giscus / GitHub Discussions）
 *
 * ブログ記事ページ（/showcase/blog/<slug>/）でのみ、フッターの直前にコメント欄を差し込む。
 * ブログ部屋トップとショーケース本体では動作しない。
 * giscus 側の読み込みに失敗しても、ページの表示には影響しない。 */
(function () {
  'use strict';

  var REPO = 'TetsuyaOyama/ttj-ai-ecosystem-';
  var REPO_ID = 'R_kgDOVoIWvQ';
  var CATEGORY = 'Blog Comments';
  var CATEGORY_ID = 'DIC_kwDOVoIWvc4DMhQ2';

  function isArticlePage() {
    // /showcase/blog/<slug>/ の形のときだけ true（ブログ部屋トップ /blog/ は除く）
    return /\/blog\/[^\/]+\/?$/.test(location.pathname);
  }

  function slug() {
    var m = location.pathname.match(/\/blog\/([^\/]+)\/?$/);
    return m ? m[1] : location.pathname;
  }

  function currentTheme() {
    return (document.body && document.body.dataset && document.body.dataset.theme === 'dark') ? 'dark' : 'light';
  }

  function syncTheme() {
    var frame = document.querySelector('iframe.giscus-frame');
    if (frame && frame.contentWindow) {
      frame.contentWindow.postMessage(
        { giscus: { setConfig: { theme: currentTheme() } } },
        'https://giscus.app'
      );
    }
  }

  function start() {
    if (!/^https?:$/.test(location.protocol)) return;
    if (/^(localhost|127\.0\.0\.1|\[::1\]|0\.0\.0\.0)$/.test(location.hostname)) return;
    if (!isArticlePage()) return;
    var footer = document.querySelector('footer');
    if (!footer || document.querySelector('.ttj-comments')) return;

    var section = document.createElement('section');
    section.className = 'ttj-comments';
    section.setAttribute('aria-label', 'Comments');
    section.style.cssText = 'max-width:820px;margin:2.5em auto 0;padding:0 20px';

    var h = document.createElement('h2');
    h.style.cssText = 'font-size:1.25rem;margin:0 0 .8em';
    var ja = document.createElement('span');
    ja.className = 'ja';
    ja.textContent = 'コメント';
    var en = document.createElement('span');
    en.className = 'en';
    en.textContent = 'Comments';
    h.appendChild(ja);
    h.appendChild(en);
    section.appendChild(h);

    var box = document.createElement('div');
    box.className = 'giscus';
    section.appendChild(box);
    footer.parentNode.insertBefore(section, footer);

    var s = document.createElement('script');
    s.src = 'https://giscus.app/client.js';
    s.async = true;
    s.crossOrigin = 'anonymous';
    s.setAttribute('data-repo', REPO);
    s.setAttribute('data-repo-id', REPO_ID);
    s.setAttribute('data-category', CATEGORY);
    s.setAttribute('data-category-id', CATEGORY_ID);
    s.setAttribute('data-mapping', 'specific');
    s.setAttribute('data-term', slug());
    s.setAttribute('data-strict', '0');
    s.setAttribute('data-reactions-enabled', '1');
    s.setAttribute('data-emit-metadata', '0');
    s.setAttribute('data-input-position', 'bottom');
    s.setAttribute('data-theme', currentTheme());
    s.setAttribute('data-lang', 'ja');
    box.appendChild(s);

    // テーマ切替にコメント欄も追従させる
    if (window.MutationObserver && document.body) {
      new MutationObserver(syncTheme).observe(document.body, { attributes: true, attributeFilter: ['data-theme'] });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
