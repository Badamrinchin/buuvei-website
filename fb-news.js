/* Бүүвэй брэнд: "Сүүлийн мэдээ" хэсэгт Facebook пэйжийн сүүлийн постуудыг харуулна.
   news-fb.json-г GitHub Actions 3 цаг тутам шинэчилнэ. Файл байхгүй бол хуучин мэдээ хэвээр үлдэнэ. */
(function () {
  var grid = document.getElementById('news-grid');
  if (!grid) return;
  var data = null;

  function lang() {
    try { return window.localStorage.getItem('site-language') === 'en' ? 'en' : 'mn'; } catch (e) { return 'mn'; }
  }

  function esc(v) {
    return String(v || '').replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function fmtDate(iso) {
    var d = new Date(iso);
    if (isNaN(d)) return '';
    var p = function (n) { return (n < 10 ? '0' : '') + n; };
    return d.getFullYear() + '.' + p(d.getMonth() + 1) + '.' + p(d.getDate());
  }

  function split(text) {
    var clean = String(text || '').replace(/#\S+/g, '').replace(/[ \t]+/g, ' ').trim();
    var lines = clean.split(/\n+/).map(function (l) { return l.trim(); }).filter(Boolean);
    var title = lines.shift() || '';
    var rest = lines.join(' ');
    if (title.length > 80) {
      rest = title.slice(80) + ' ' + rest;
      title = title.slice(0, 80).replace(/\s+\S*$/, '') + '…';
    }
    if (rest.length > 130) rest = rest.slice(0, 130).replace(/\s+\S*$/, '') + '…';
    return { title: title, summary: rest };
  }

  function render() {
    if (!data || !data.posts || !data.posts.length) return;
    var en = lang() === 'en';
    var more = en ? 'View on Facebook →' : 'Facebook-д үзэх →';
    var fallbackTitle = en ? 'Buuvei Brand' : 'Бүүвэй брэнд';
    grid.innerHTML = data.posts.map(function (p) {
      var s = split(p.text);
      var title = s.title || fallbackTitle;
      return '<article class="news-card fb-card">' +
        '<a class="fb-media" href="' + esc(p.link) + '" target="_blank" rel="noopener" aria-label="' + esc(title) + '">' +
          '<img src="' + esc(p.image) + '" alt="' + esc(title) + '" loading="lazy" onerror="this.onerror=null;this.src=\'images/nehii-olbog.jpg\'">' +
          (p.video ? '<span class="fb-play" aria-hidden="true"></span>' : '') +
        '</a>' +
        '<h3>' + esc(title) + '</h3>' +
        '<p class="date">' + esc(fmtDate(p.date)) + '</p>' +
        (s.summary ? '<p>' + esc(s.summary) + '</p>' : '') +
        '<a href="' + esc(p.link) + '" target="_blank" rel="noopener">' + more + '</a>' +
      '</article>';
    }).join('');
    grid.classList.add('fb-news-grid');
  }

  fetch('news-fb.json?t=' + Math.floor(Date.now() / 600000), { cache: 'no-store' })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (json) { data = json; render(); })
    .catch(function () { /* файл байхгүй бол хуучин мэдээ үлдэнэ */ });

  document.addEventListener('click', function (e) {
    if (e.target.closest('#lang-toggle')) setTimeout(render, 0);
  });
})();
