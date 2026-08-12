/* ==========================================================================
   VEGA TURK — döviz modülü
   --------------------------------------------------------------------------
   Kaynak: frankfurter.app (Avrupa Merkez Bankası günlük referans kurları).
   Anahtar gerektirmez, ücretsizdir, CORS açıktır — file:// üzerinden de çalışır.

   DÜRÜSTLÜK NOTU: Bu kurlar anlık piyasa değil, ECB'nin günlük referans
   kurudur. Arayüz de öyle yazar. Eski sitede panel "Kurlar IMKB'den anlık"
   diyip hiçbir şey gösteremiyordu; burada gösterilen şey neyse o söylenir.

   Bağlantı kurulamazsa: aşağıdaki son bilinen kurlar, tarihiyle birlikte ve
   "bağlantı yok" durumu açıkça belirtilerek gösterilir. Panel asla boş veya
   bozuk görünmez.
   ========================================================================== */
(function () {
  'use strict';

  /* Son bilinen kurlar — 11.08.2026 tarihinde ECB verisinden alındı.
     Yalnızca bağlantı kurulamadığında gösterilir. */
  var FALLBACK = {
    date: '2026-08-11',
    rates: { USD: 47.7267, EUR: 55.0766, GBP: 64.4299 },
    prev:  { USD: null, EUR: null, GBP: null }
  };

  var NAMES = { USD: 'Amerikan Doları', EUR: 'Euro', GBP: 'İngiliz Sterlini' };

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var root = document.querySelector('[data-fx]');
  if (!root) return;

  var rowsEl = root.querySelector('.fx');
  var statusEl = root.querySelector('.fx__status');

  function fmt(n) {
    return n.toLocaleString('tr-TR', { minimumFractionDigits: 4, maximumFractionDigits: 4 });
  }

  /* Sayma animasyonu — brief'in istediği akıcı geçiş. */
  function animate(el, to) {
    if (reduced) { el.textContent = fmt(to); return; }
    var from = 0, dur = 480, t0 = null;
    function step(ts) {
      if (t0 === null) t0 = ts;
      var p = Math.min((ts - t0) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 4);
      el.textContent = fmt(from + (to - from) * eased);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function render(data, live) {
    rowsEl.classList.remove('is-loading');
    rowsEl.innerHTML = '';

    ['USD', 'EUR', 'GBP'].forEach(function (code) {
      var value = data.rates[code];
      var prev = data.prev ? data.prev[code] : null;

      var row = document.createElement('div');
      row.className = 'fx__row';

      var trendTxt = '—', trendCls = '';
      if (prev && isFinite(prev) && prev > 0) {
        var pct = ((value - prev) / prev) * 100;
        if (Math.abs(pct) >= 0.005) {
          trendCls = pct > 0 ? 'is-up' : 'is-down';
          trendTxt = (pct > 0 ? '▲ ' : '▼ ') + Math.abs(pct).toFixed(2) + '%';
        } else {
          trendTxt = '0,00%';
        }
      }

      row.innerHTML =
        '<span class="fx__code"><i aria-hidden="true"></i>' + code +
        ' <span class="fx__name">' + NAMES[code] + '</span></span>' +
        '<span class="fx__value num">0,0000</span>' +
        '<span class="fx__trend ' + trendCls + '">' + trendTxt + '</span>';

      rowsEl.appendChild(row);
      animate(row.querySelector('.fx__value'), value);
    });

    var d = data.date.split('-');
    var pretty = d[2] + '.' + d[1] + '.' + d[0];

    statusEl.className = 'fx__status ' + (live ? 'is-live' : 'is-stale');
    statusEl.innerHTML = '<i aria-hidden="true"></i><span>' +
      (live
        ? 'ECB günlük referans kuru · ' + pretty
        : 'Bağlantı kurulamadı — son bilinen kur · ' + pretty) +
      '</span>';
  }

  /* Son 12 günün serisini tek istekte al: hem güncel kur hem değişim yönü.
     ADRES NOTU: api.frankfurter.dev/v1 kullanılır. Eski api.frankfurter.app
     adresi tarayıcıdan çağrıldığında CORS başlığı döndürmüyor ve istek
     engelleniyor; sunucu tarafından test ederken bu görünmez. Bitiş tarihi
     de mutlaka yazılır, açık uçlu "start.." biçimi kullanılmaz. */
  var iso = function (d) { return new Date(d).toISOString().slice(0, 10); };
  var start = iso(Date.now() - 12 * 864e5);
  var end = iso(Date.now());
  var url = 'https://api.frankfurter.dev/v1/' + start + '..' + end + '?base=EUR&symbols=TRY,USD,GBP';

  var timeout = setTimeout(function () { render(FALLBACK, false); }, 2500);
  var done = false;

  fetch(url, { mode: 'cors' })
    .then(function (r) {
      if (!r.ok) throw new Error('http ' + r.status);
      return r.json();
    })
    .then(function (json) {
      var dates = Object.keys(json.rates || {}).sort();
      if (dates.length === 0) throw new Error('boş seri');

      function toTry(day) {
        var x = json.rates[day];
        if (!x || !x.TRY) return null;
        return {
          USD: x.TRY / x.USD,
          EUR: x.TRY,
          GBP: x.TRY / x.GBP
        };
      }

      var last = dates[dates.length - 1];
      var before = dates.length > 1 ? dates[dates.length - 2] : null;

      var rates = toTry(last);
      if (!rates) throw new Error('TRY yok');

      clearTimeout(timeout);
      done = true;
      render({ date: last, rates: rates, prev: before ? toTry(before) : null }, true);
    })
    .catch(function () {
      if (done) return;
      clearTimeout(timeout);
      render(FALLBACK, false);
    });
})();
