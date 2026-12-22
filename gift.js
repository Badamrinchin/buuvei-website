/* Бүүвэй брэнд: Цагаан сарын бэлгийн хэсэг (нүүр хуудас).
   Бүтээгдэхүүн, үнийг product-data.js-ээс автоматаар авна. */
(function () {
  var root = document.getElementById('gift-guide');
  if (!root || !window.PRODUCT_CATALOG) return;

  var TIERS = [
    { max: 100000, mn: '100,000₮ хүртэл', en: 'Under 100,000₮' },
    { max: 300000, mn: '100–300,000₮', en: '100–300,000₮' },
    { max: Infinity, mn: '300,000₮-өөс дээш', en: 'Over 300,000₮' }
  ];

  var T = {
    mn: {
      eyebrow: 'Бэлгийн санаа',
      title: 'Цагаан сарын бэлэг',
      sub: 'Ахмадууд, хамт олон, ойр дотныхондоо дулаан, удаан эдлэгдэх бэлэг барина уу.',
      from: '-өөс эхлэн',
      corpTitle: 'Байгууллагын бэлэг',
      corpText: 'Хамт олон, харилцагчдадаа олноор нь бэлэг авах бол үнийн санал илгээнэ.',
      corpMsg: 'Үнийн санал авах',
      corpCall: 'Залгах'
    },
    en: {
      eyebrow: 'Gift ideas',
      title: 'Tsagaan Sar gifts',
      sub: 'Warm, long-lasting gifts for elders, colleagues and loved ones.',
      from: 'from ',
      corpTitle: 'Corporate gifts',
      corpText: 'Buying gifts in bulk for your team or partners? We will send you a quote.',
      corpMsg: 'Get a quote',
      corpCall: 'Call'
    }
  };

  function lang() {
    try { return window.localStorage.getItem('site-language') === 'en' ? 'en' : 'mn'; } catch (e) { return 'mn'; }
  }

  function esc(v) {
    return String(v || '').replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function minPrice(item) {
    var nums = [];
    String(item.price || '').replace(/(\d[\d,]*)\s*(₮|төг|MNT)/gi, function (m, n) {
      var v = parseInt(n.replace(/,/g, ''), 10);
      if (!isNaN(v)) nums.push(v);
      return m;
    });
    if (!nums.length) return null;
    return { value: Math.min.apply(null, nums), many: nums.length > 1 };
  }

  function collect() {
    var out = [];
    Object.keys(window.PRODUCT_CATALOG).forEach(function (slug) {
      var cat = window.PRODUCT_CATALOG[slug];
      (cat.items || []).forEach(function (item) {
        if (item.soldOut) return;
        if (!item.image || /placeholder/.test(item.image)) return;
        var p = minPrice(item);
        if (!p) return;
        out.push({ slug: slug, item: item, price: p });
      });
    });
    return out.sort(function (a, b) { return a.price.value - b.price.value; });
  }

  var products = collect();
  var tier = 0;

  function render() {
    var L = lang();
    var t = T[L];
    var lo = tier === 0 ? 0 : TIERS[tier - 1].max;
    var hi = TIERS[tier].max;
    var list = products.filter(function (p) { return p.price.value >= lo && p.price.value < hi; });

    root.innerHTML =
      '<div class="gift-head">' +
        '<p class="gift-eyebrow">' + t.eyebrow + '</p>' +
        '<h2>' + t.title + '</h2>' +
        '<p class="gift-sub">' + t.sub + '</p>' +
        '<div class="gift-tabs" role="tablist">' +
          TIERS.map(function (x, i) {
            return '<button type="button" role="tab" aria-selected="' + (i === tier) + '" class="gift-tab' + (i === tier ? ' active' : '') + '" data-tier="' + i + '">' + x[L] + '</button>';
          }).join('') +
        '</div>' +
      '</div>' +
      '<div class="gift-row">' +
        list.map(function (p) {
          var name = L === 'en' ? (p.item.name_en || p.item.name) : p.item.name;
          var price = p.price.value.toLocaleString('en-US') + '₮';
          if (p.price.many) price = L === 'en' ? t.from + price : price + t.from;
          var href = 'product-detail.html?cat=' + encodeURIComponent(p.slug) + '&item=' + encodeURIComponent(p.item.id);
          return '<a class="gift-card" href="' + href + '">' +
            '<span class="gift-img"><img src="' + esc(p.item.image) + '" alt="' + esc(name) + '" loading="lazy"></span>' +
            '<span class="gift-name">' + esc(name) + '</span>' +
            '<span class="gift-price">' + esc(price) + '</span>' +
          '</a>';
        }).join('') +
      '</div>' +
      '<div class="gift-corp">' +
        '<div><strong>' + t.corpTitle + '</strong><span>' + t.corpText + '</span></div>' +
        '<div class="gift-corp-btns">' +
          '<a class="gift-corp-btn primary" href="https://m.me/buuveibrand" target="_blank" rel="noopener">' + t.corpMsg + '</a>' +
          '<a class="gift-corp-btn" href="tel:72884488">' + t.corpCall + ': 72884488</a>' +
        '</div>' +
      '</div>';
  }

  root.addEventListener('click', function (e) {
    var b = e.target.closest('.gift-tab');
    if (!b) return;
    tier = parseInt(b.getAttribute('data-tier'), 10) || 0;
    render();
  });

  document.addEventListener('click', function (e) {
    if (e.target.closest('#lang-toggle')) setTimeout(render, 0);
  });

  render();
})();
