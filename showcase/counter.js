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

/* TTJ Blog コメント機能（自前方式 / Cloudflare Worker + KV）
 *
 * ブログ記事ページ（/showcase/blog/<slug>/）でのみ、フッターの直前にコメント欄を差し込む。
 * ブログ部屋トップとショーケース本体では動作しない。
 * 投稿先は気象サイトと共用の Worker（ttj-weather-comments）。
 * 記事ごとに ?board=<slug> で掲示板を分ける。ログイン不要・即時公開。
 * 読み込みや投稿に失敗しても、ページの表示には影響しない。 */
(function () {
  'use strict';

  var API = 'https://ttj-weather-comments.ttj-tokyo.workers.dev';

  function isArticlePage() {
    return /\/blog\/[^\/]+\/?$/.test(location.pathname);
  }

  function slug() {
    var m = location.pathname.match(/\/blog\/([^\/]+)\/?$/);
    return m ? m[1] : '';
  }

  function bi(jaText, enText) {
    var wrap = document.createElement('span');
    var ja = document.createElement('span');
    ja.className = 'ja';
    ja.textContent = jaText;
    var en = document.createElement('span');
    en.className = 'en';
    en.textContent = enText;
    wrap.appendChild(ja);
    wrap.appendChild(en);
    return wrap;
  }

  function decodeEntities(s) {
    var ta = document.createElement('textarea');
    ta.innerHTML = String(s == null ? '' : s);
    return ta.value;
  }

  function fmtTime(ts) {
    try {
      return new Date(ts).toLocaleString('ja-JP', {
        timeZone: 'Asia/Tokyo', month: 'numeric', day: 'numeric',
        hour: '2-digit', minute: '2-digit'
      });
    } catch (e) { return ''; }
  }

  function start() {
    if (!/^https?:$/.test(location.protocol)) return;
    if (/^(localhost|127\.0\.0\.1|\[::1\]|0\.0\.0\.0)$/.test(location.hostname)) return;
    if (!isArticlePage()) return;
    if (!window.fetch) return;
    var footer = document.querySelector('footer');
    if (!footer || document.querySelector('.ttj-comments')) return;
    var board = slug();
    if (!board) return;
    var endpoint = API + '/comments?board=' + encodeURIComponent(board);

    var section = document.createElement('section');
    section.className = 'ttj-comments';
    section.setAttribute('aria-label', 'Comments');
    section.style.cssText = 'max-width:820px;margin:2.5em auto 0;padding:0 20px';

    var h = document.createElement('h2');
    h.style.cssText = 'font-size:1.25rem;margin:0 0 .6em';
    h.appendChild(bi('コメント', 'Comments'));
    section.appendChild(h);

    var note = document.createElement('p');
    note.style.cssText = 'font-size:.85rem;color:var(--mut,#5a6a7d);margin:0 0 1em;line-height:1.7';
    note.appendChild(bi('ログイン不要で、そのまま書き込めます（即時公開）。本文は500文字まで、リンク（URL）は書き込めません。',
      'No sign-in needed — your comment appears immediately. Up to 500 characters; links (URLs) are not allowed.'));
    section.appendChild(note);

    var form = document.createElement('form');
    form.style.cssText = 'display:block;margin:0 0 1.2em';
    var inputCss = 'width:100%;box-sizing:border-box;padding:10px 12px;margin:0 0 10px;border:1px solid var(--line,#ddd5bd);border-radius:8px;background:var(--card,#fff);color:var(--ink,#1c2733);font:inherit;font-size:.95rem';

    var nameInput = document.createElement('input');
    nameInput.type = 'text';
    nameInput.maxLength = 20;
    nameInput.placeholder = '名前（任意） / Name (optional)';
    nameInput.style.cssText = inputCss;
    form.appendChild(nameInput);

    var textArea = document.createElement('textarea');
    textArea.rows = 4;
    textArea.maxLength = 500;
    textArea.placeholder = 'コメントを書く / Write a comment';
    textArea.style.cssText = inputCss + ';resize:vertical';
    form.appendChild(textArea);

    var honey = document.createElement('input');
    honey.type = 'text';
    honey.name = 'website';
    honey.tabIndex = -1;
    honey.autocomplete = 'off';
    honey.style.cssText = 'display:none';
    form.appendChild(honey);

    var btn = document.createElement('button');
    btn.type = 'submit';
    btn.style.cssText = 'font:inherit;font-weight:700;padding:9px 26px;border:none;border-radius:999px;background:var(--gold,#C9A227);color:#0B1F3A;cursor:pointer';
    btn.appendChild(bi('投稿する', 'Post'));
    form.appendChild(btn);

    var status = document.createElement('p');
    status.style.cssText = 'font-size:.88rem;margin:.7em 0 0;min-height:1.2em';
    form.appendChild(status);
    section.appendChild(form);

    var list = document.createElement('div');
    section.appendChild(list);

    footer.parentNode.insertBefore(section, footer);

    function setStatus(jaText, enText, isError) {
      status.innerHTML = '';
      if (jaText) status.appendChild(bi(jaText, enText || jaText));
      status.style.color = isError ? '#B3402A' : 'var(--mut,#5a6a7d)';
    }

    function render(comments) {
      list.innerHTML = '';
      if (!comments.length) {
        var div = document.createElement('div');
        div.style.cssText = 'color:var(--mut,#5a6a7d);font-size:.92rem';
        div.appendChild(bi('まだコメントはありません。最初のコメントをどうぞ。', 'No comments yet — be the first.'));
        list.appendChild(div);
        return;
      }
      comments.forEach(function (c) {
        var item = document.createElement('div');
        item.style.cssText = 'border:1px solid var(--line,#ddd5bd);background:var(--card,#fff);border-radius:10px;padding:12px 16px;margin:0 0 10px';
        var head = document.createElement('div');
        head.style.cssText = 'font-size:.85rem;margin:0 0 4px';
        var nm = document.createElement('strong');
        nm.textContent = decodeEntities(c.name) || '名無しさん';
        var tm = document.createElement('span');
        tm.style.cssText = 'color:var(--mut,#5a6a7d);margin-left:.8em';
        tm.textContent = fmtTime(c.ts);
        head.appendChild(nm);
        head.appendChild(tm);
        var tx = document.createElement('div');
        tx.style.cssText = 'white-space:pre-wrap;word-break:break-word;line-height:1.8';
        tx.textContent = decodeEntities(c.text);
        item.appendChild(head);
        item.appendChild(tx);
        list.appendChild(item);
      });
    }

    function load() {
      return fetch(endpoint)
        .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
        .then(function (d) { render(Array.isArray(d.comments) ? d.comments : []); return true; })
        .catch(function () {
          list.innerHTML = '';
          var div = document.createElement('div');
          div.style.cssText = 'color:#B3402A;font-size:.92rem';
          div.appendChild(bi('コメントを読み込めませんでした。時間をおいて、ページを開き直してください。',
            'Could not load comments. Please reload the page later.'));
          list.appendChild(div);
          return false;
        });
    }

    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var text = textArea.value.trim();
      if (!text) {
        setStatus('本文を入力してください。', 'Please write a comment first.', true);
        textArea.focus();
        return;
      }
      btn.disabled = true;
      setStatus('投稿しています…', 'Posting…', false);
      fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: nameInput.value.trim(), text: text, website: honey.value })
      })
        .then(function (r) {
          return r.json().catch(function () { return {}; }).then(function (d) {
            if (!r.ok) throw new Error(d.error || '投稿できませんでした。');
            return d;
          });
        })
        .then(function () {
          textArea.value = '';
          setStatus('投稿しました。ありがとうございます。', 'Posted — thank you!', false);
          load();
        })
        .catch(function (e) {
          setStatus(e.message || '投稿できませんでした。時間をおいて再度お試しください。',
            'Could not post. Please try again later.', true);
        })
        .finally(function () { btn.disabled = false; });
    });

    load();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
