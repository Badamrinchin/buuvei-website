/* Бүүвэй брэнд: захиалгын товч ба хөвөгч холбоо барих товч.
   Facebook-ийн хуучин Customer Chat plugin 2024 онд зогссон тул түүний оронд ашиглана. */
(function () {
  var PHONE = '72884488';
  var WHATSAPP = '97688862144';
  var MESSENGER = 'https://m.me/buuveibrand';

  function lang() {
    try { return window.localStorage.getItem('site-language') === 'en' ? 'en' : 'mn'; } catch (e) { return 'mn'; }
  }

  var T = {
    mn: {
      orderTitle: 'Захиалах',
      orderNote: 'Сонгосон хэмжээ, өнгө, хээ тань захиалгын мессежид автоматаар орно.',
      soldOutNote: 'Энэ бүтээгдэхүүн одоогоор дууссан. Дахин хэзээ ирэхийг асуугаарай.',
      messenger: 'Messenger-ээр захиалах',
      whatsapp: 'WhatsApp-аар захиалах',
      call: 'Залгах: ' + PHONE,
      askMessenger: 'Messenger-ээр асуух',
      copied: 'Захиалгын мэдээлэл хуулагдлаа. Messenger-ийн чатанд буулгаад (paste) илгээнэ үү.',
      greet: 'Сайн байна уу? Дараах бүтээгдэхүүнийг захиалмаар байна:',
      greetSold: 'Сайн байна уу? Дараах бүтээгдэхүүн хэзээ ирэх вэ?',
      product: 'Бүтээгдэхүүн', price: 'Үнэ', size: 'Хэмжээ', color: 'Өнгө', pattern: 'Хээ', link: 'Холбоос',
      fab: 'Холбогдох', fabClose: 'Хаах',
      info: [
        ['truck', 'Хүргэлт', 'Захиалсны дараа өдөртөө багтааж хүргэнэ. УБ хот дотор 8,000₮.'],
        ['bolt', 'Яаралтай хүргэлт', 'Яаралтай бол UBCab таксигаар хүргүүлж болно.'],
        ['back', 'Буцаалт', '48 цагийн дотор буцаах боломжтой. Бүтээгдэхүүний чанар, үзэмж алдагдаагүй байх ёстой.']
      ]
    },
    en: {
      orderTitle: 'Order',
      orderNote: 'Your selected size, color and pattern are added to the order message automatically.',
      soldOutNote: 'This item is currently sold out. Ask us when it will be back.',
      messenger: 'Order via Messenger',
      whatsapp: 'Order via WhatsApp',
      call: 'Call: ' + PHONE,
      askMessenger: 'Ask via Messenger',
      copied: 'Order details copied. Paste them into the Messenger chat and send.',
      greet: 'Hello! I would like to order:',
      greetSold: 'Hello! When will this item be back in stock?',
      product: 'Product', price: 'Price', size: 'Size', color: 'Color', pattern: 'Pattern', link: 'Link',
      fab: 'Contact us', fabClose: 'Close',
      info: [
        ['truck', 'Delivery', 'Delivered by the next day. 8,000₮ within Ulaanbaatar.'],
        ['bolt', 'Express delivery', 'Need it fast? We can send it by UBCab taxi.'],
        ['back', 'Returns', 'Returns accepted within 48 hours if the product is undamaged and in its original condition.']
      ]
    }
  };

  var css = [
    '.bv-order{margin-top:18px;padding:16px;border-radius:14px;background:#2f261d;color:#f7efe3}',
    '.bv-order h3{margin:0 0 6px;font-size:18px;color:#fff}',
    '.bv-order p{margin:0 0 12px;font-size:13.5px;line-height:1.5;color:#e7dccb}',
    '.bv-order-btns{display:grid;gap:8px}',
    '.bv-btn{display:flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0 16px;border-radius:999px;border:0;font:600 15px/1 inherit;font-family:inherit;text-decoration:none;cursor:pointer;transition:transform .15s ease,filter .15s ease}',
    '.bv-btn:hover{filter:brightness(1.08);transform:translateY(-1px)}',
    '.bv-btn svg{width:19px;height:19px;fill:currentColor;flex:none}',
    '.bv-btn-msg{background:#0866ff;color:#fff}',
    '.bv-btn-wa{background:#25d366;color:#08311a}',
    '.bv-btn-call{background:#f7efe3;color:#2f261d}',
    '.bv-toast{position:fixed;left:50%;bottom:92px;transform:translateX(-50%);max-width:min(92vw,420px);padding:12px 16px;border-radius:12px;background:#1d1712;color:#fff;font-size:14px;line-height:1.45;box-shadow:0 10px 30px rgba(0,0,0,.25);z-index:10001;opacity:0;transition:opacity .2s ease;pointer-events:none}',
    '.bv-toast.show{opacity:1}',
    '.bv-fab{position:fixed;right:18px;bottom:18px;z-index:10000;display:flex;flex-direction:column;align-items:flex-end;gap:10px;font-family:inherit}',
    '.bv-fab-menu{display:none;flex-direction:column;gap:8px;align-items:stretch;min-width:220px}',
    '.bv-fab.open .bv-fab-menu{display:flex}',
    '.bv-fab-menu .bv-btn{box-shadow:0 6px 18px rgba(0,0,0,.18)}',
    '.bv-fab-toggle{display:flex;align-items:center;gap:8px;height:52px;padding:0 20px;border:0;border-radius:999px;background:#2a2119;color:#f6efe4;font:600 15px/1 inherit;font-family:inherit;cursor:pointer;box-shadow:0 10px 28px rgba(42,33,25,.28);border:1px solid rgba(233,200,156,.35)}',
    '.bv-fab-toggle svg{width:20px;height:20px;fill:currentColor}',
    '@media (max-width:560px){.bv-fab{right:14px;bottom:16px}.bv-fab-toggle{width:52px;height:52px;padding:0;justify-content:center}.bv-fab-toggle span{display:none}.bv-fab.open .bv-fab-toggle span{display:none}}',
    '.bv-info{list-style:none;margin:14px 0 0;padding:14px 0 0;border-top:1px solid rgba(255,255,255,.14);display:grid;gap:10px}',
    '.bv-info li{display:grid;grid-template-columns:20px 1fr;gap:10px;font-size:13.5px;line-height:1.45;color:#e7dccb}',
    '.bv-info svg{width:18px;height:18px;fill:#e9c89c;margin-top:1px}',
    '.bv-info strong{display:block;color:#fff;font-size:14px;margin-bottom:1px}',
    'body.bv-has-order .bv-fab{display:none}',
    'body:not(.bv-has-order){padding-bottom:76px}'
  ].join('');

  var ICON = {
    msg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2C6.4 2 2 6.1 2 11.6c0 2.9 1.2 5.4 3.2 7.1V22l3-1.6c1.2.3 2.4.5 3.8.5 5.6 0 10-4.1 10-9.4S17.6 2 12 2zm1 12.6-2.6-2.7-5 2.7 5.5-5.8 2.6 2.7 4.9-2.7-5.4 5.8z"/></svg>',
    wa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.7 14.9L2 22l5.3-1.4A10 10 0 1 0 12 2zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-3.1.8.8-3-.2-.3A8 8 0 1 1 12 20zm4.4-5.7c-.2-.1-1.3-.6-1.5-.7-.2-.1-.4-.1-.5.1-.2.2-.6.7-.7.8-.1.1-.3.1-.5 0-1.2-.6-2.1-1.5-2.6-2.6-.1-.2 0-.3.1-.4l.4-.5.2-.4c.1-.1 0-.3 0-.4l-.7-1.6c-.2-.4-.4-.4-.5-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 1.9s.8 2.1 1 2.2c.1.2 1.6 2.4 3.8 3.3 2.2.9 2.2.6 2.6.6.4-.1 1.3-.5 1.5-1 .2-.5.2-1 .1-1.1l-.5-.3z"/></svg>',
    call: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z"/></svg>',
    truck: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h11v9h1.2l1.6-4H21l2 3v4h-2a3 3 0 0 1-6 0H9a3 3 0 0 1-6 0H1V7a2 2 0 0 1 2-2zm15 10.2a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6zm-12 0a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6zM17.8 12l-.8 2h4.2l-1.3-2h-2.1z"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2 4 14h6l-1 8 9-12h-6l1-8z"/></svg>',
    back: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5V1L6 6l6 5V7a6 6 0 1 1-6 6H4a8 8 0 1 0 8-8z"/></svg>',
    chat: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H8l-4 4V6a2 2 0 0 1 2-2zm3 5v2h10V9H7zm0 4v2h7v-2H7z"/></svg>'
  };

  function addStyle() {
    var s = document.createElement('style');
    s.textContent = css;
    document.head.appendChild(s);
  }

  var toastTimer;
  function toast(text) {
    var el = document.querySelector('.bv-toast');
    if (!el) {
      el = document.createElement('div');
      el.className = 'bv-toast';
      el.setAttribute('role', 'status');
      document.body.appendChild(el);
    }
    el.textContent = text;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 4500);
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(function () { fallbackCopy(text); });
    }
    fallbackCopy(text);
    return Promise.resolve();
  }

  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) { /* ignore */ }
    document.body.removeChild(ta);
  }

  function activeText(containerId) {
    var box = document.getElementById(containerId);
    if (!box || box.closest('.hidden')) return '';
    var active = box.querySelector('.active');
    if (!active) return '';
    return (active.getAttribute('title') || active.textContent || '').trim();
  }

  function textOf(id) {
    var el = document.getElementById(id);
    return el && !el.classList.contains('hidden') ? (el.textContent || '').trim() : '';
  }

  function isSoldOut() {
    var params = new URLSearchParams(window.location.search);
    var catalog = window.PRODUCT_CATALOG || {};
    var cat = catalog[params.get('cat') || ''];
    if (!cat || !Array.isArray(cat.items)) return false;
    var item = cat.items.find(function (i) { return i.id === params.get('item'); });
    return !!(item && item.soldOut);
  }

  function buildMessage(t, soldOut) {
    var showcase = document.getElementById('showcase-layout');
    var useShowcase = showcase && !showcase.classList.contains('hidden');
    var name = useShowcase ? textOf('showcase-product-name') : textOf('detail-name');
    var lines = [soldOut ? t.greetSold : t.greet, ''];
    if (name) lines.push(t.product + ': ' + name);
    if (useShowcase) {
      var price = textOf('showcase-price').replace(/\s*\n\s*/g, '; ');
      var size = activeText('showcase-sizes');
      var color = activeText('showcase-colors');
      var pattern = activeText('showcase-patterns');
      if (price) lines.push(t.price + ': ' + price);
      if (size) lines.push(t.size + ': ' + size);
      if (color) lines.push(t.color + ': ' + color);
      if (pattern) lines.push(t.pattern + ': ' + pattern);
    }
    lines.push(t.link + ': ' + window.location.href);
    return lines.join('\n');
  }

  function orderBox() {
    var t = T[lang()];
    var soldOut = isSoldOut();
    var box = document.createElement('div');
    box.className = 'bv-order';
    box.innerHTML =
      '<h3>' + t.orderTitle + '</h3>' +
      '<p>' + (soldOut ? t.soldOutNote : t.orderNote) + '</p>' +
      '<div class="bv-order-btns">' +
        '<a class="bv-btn bv-btn-msg" data-act="msg" href="' + MESSENGER + '" target="_blank" rel="noopener">' + ICON.msg + (soldOut ? t.askMessenger : t.messenger) + '</a>' +
        '<a class="bv-btn bv-btn-wa" data-act="wa" href="https://wa.me/' + WHATSAPP + '" target="_blank" rel="noopener">' + ICON.wa + t.whatsapp + '</a>' +
        '<a class="bv-btn bv-btn-call" data-act="call" href="tel:' + PHONE + '">' + ICON.call + t.call + '</a>' +
      '</div>' +
      '<ul class="bv-info">' + t.info.map(function (r) {
        return '<li>' + ICON[r[0]] + '<span><strong>' + r[1] + '</strong>' + r[2] + '</span></li>';
      }).join('') + '</ul>';

    box.addEventListener('click', function (e) {
      var a = e.target.closest('a[data-act]');
      if (!a) return;
      var tt = T[lang()];
      var msg = buildMessage(tt, soldOut);
      var act = a.getAttribute('data-act');
      if (act === 'wa') {
        a.href = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(msg);
      } else if (act === 'msg') {
        copyText(msg);
        toast(tt.copied);
      }
      if (typeof window.gtag === 'function') {
        window.gtag('event', 'order_click', { method: act, item: (new URLSearchParams(location.search)).get('item') || '' });
      }
    });
    return box;
  }

  function mountOrderBoxes() {
    var targets = [
      document.querySelector('.showcase-info .installment-note'),
      document.querySelector('.detail-content .installment-note')
    ];
    var mounted = false;
    targets.forEach(function (anchor) {
      if (!anchor) return;
      var old = anchor.parentNode.querySelector('.bv-order');
      if (old) old.remove();
      anchor.parentNode.insertBefore(orderBox(), anchor);
      mounted = true;
    });
    if (mounted) document.body.classList.add('bv-has-order');
  }

  function mountFab() {
    var t = T[lang()];
    var old = document.querySelector('.bv-fab');
    if (old) old.remove();
    var fab = document.createElement('div');
    fab.className = 'bv-fab';
    fab.innerHTML =
      '<div class="bv-fab-menu" id="bv-fab-menu">' +
        '<a class="bv-btn bv-btn-msg" href="' + MESSENGER + '" target="_blank" rel="noopener">' + ICON.msg + 'Messenger</a>' +
        '<a class="bv-btn bv-btn-wa" href="https://wa.me/' + WHATSAPP + '" target="_blank" rel="noopener">' + ICON.wa + 'WhatsApp</a>' +
        '<a class="bv-btn bv-btn-call" href="tel:' + PHONE + '">' + ICON.call + PHONE + '</a>' +
      '</div>' +
      '<button class="bv-fab-toggle" type="button" aria-expanded="false" aria-controls="bv-fab-menu">' + ICON.chat + '<span>' + t.fab + '</span></button>';
    var btn = fab.querySelector('.bv-fab-toggle');
    btn.addEventListener('click', function () {
      var open = fab.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.querySelector('span').textContent = open ? T[lang()].fabClose : T[lang()].fab;
    });
    document.body.appendChild(fab);
  }

  function init() {
    addStyle();
    mountFab();
    mountOrderBoxes();
    // Хэл солигдоход бичвэрийг шинэчилнэ.
    document.addEventListener('click', function (e) {
      if (e.target.closest('#page-lang-toggle, #lang-toggle')) {
        setTimeout(function () { mountFab(); mountOrderBoxes(); }, 0);
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
