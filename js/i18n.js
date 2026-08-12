/* ==========================================================================
   VEGA TURK — dil altyapısı
   --------------------------------------------------------------------------
   Türkçe HTML'in kendisinde yazılıdır; JavaScript kapalıysa site tam Türkçe
   çalışır. İngilizce aşağıdaki sözlükten gelir.

   >>> ÇEVİRMEN İÇİN: değeri "" (boş) olan satır henüz çevrilmemiştir ve
   >>> İngilizce'de Türkçe metni gösterir. Boş satırı doldurmanız yeterli.
   >>> Arayüz metinleri çevrildi; kurumsal düzyazı bilinçli olarak boş —
   >>> makine çevirisi kurumsal metin olmaz.
   ========================================================================== */
(function () {
  'use strict';

  var EN = {
    /* --- Arayüz: çevrildi --- */
    'top.since': 'Trading in textiles and plastics since 2004',

    'nav.sectors': 'Sectors',
    'nav.about': 'About Us',
    'nav.corporate': 'Corporate',
    'nav.multimedia': 'Multimedia',
    'nav.contact': 'Contact',

    'sec.plastik': 'Plastic Raw Material',
    'sec.tekstil': 'Textiles',
    'sec.tekstilmak': 'Textile Machinery',
    'sec.yedek': 'Spare Parts',
    'sec.sarf': 'Machine Consumables',
    'sec.konfeksiyon': 'Garment Machinery',

    'about.about': 'About Us',
    'about.hq': 'Head Office',
    'about.branches': 'Our Branches',
    'about.history': 'History',
    'about.hr': 'Human Resources',
    'about.goals': 'Goals and Principles',

    'corp.companies': 'Our Companies',
    'corp.brands': 'Brands',
    'corp.network': 'International Network',
    'corp.partners': 'Foreign Partners',
    'corp.projects': 'Projects',

    'cta.sectors': 'Explore our sectors',
    'cta.contact': 'Get in touch',
    'cta.catalog': 'Download E-Catalogue',
    'cta.send': 'Send',
    'cta.detail': 'View',
    'cta.more': 'Learn more',

    'form.name': 'Full name',
    'form.phone': 'Phone number',
    'form.email': 'E-mail',
    'form.message': 'How can we help you?',
    'form.namePlaceholder': 'Your full name',
    'form.phonePlaceholder': 'Your phone number',
    'form.emailPlaceholder': 'Your e-mail address',
    'form.messagePlaceholder': 'Write your message…',
    'form.errName': 'Please enter your full name.',
    'form.errPhone': 'Please enter a valid phone number.',

    'fx.title': 'Exchange Rates',

    'lbl.headOffice': 'Head Office',
    'lbl.region': 'Regional Office',
    'lbl.phone': 'Phone',
    'lbl.fax': 'Fax',
    'lbl.email': 'E-mail',
    'lbl.mobile': 'Mobile',
    'lbl.contactPerson': 'Contact',

    'm.years': 'Years in business',
    'm.sectors': 'Sectors',
    'm.offices': 'Offices in Türkiye',
    'm.countries': 'International representations',

    'about.badge': 'Years of experience',
    'net.all': 'All offices and representatives',
    'values.kicker': 'Our principles',
    'values.h2': 'Quality, mission and vision',

    'foot.rights': 'All rights reserved.',

    /* --- Kurumsal düzyazı: çevrilmedi, doldurulacak --- */
    'hero.kicker': '',
    'hero.title': '',
    'hero.lede': '',

    'about.kicker': '',
    'about.h2': '',
    'about.f1.h': '', 'about.f1.p': '',
    'about.f2.h': '', 'about.f2.p': '',
    'about.p1': '',

    'sectors.kicker': '', 'sectors.h2': '', 'sectors.lede': '',

    'why.kicker': '', 'why.h2': '',
    'why.1.h': '', 'why.1.p': '',
    'why.2.h': '', 'why.2.p': '',
    'why.3.h': '', 'why.3.p': '',
    'why.4.h': '', 'why.4.p': '',
    'why.5.h': '', 'why.5.p': '',
    'why.6.h': '', 'why.6.p': '',

    'net.kicker': '', 'net.h2': '',
    'news.kicker': '', 'news.h2': '',
    'catalog.title': '', 'catalog.lede': '',
    'callback.title': '',
    'callback.titleLead': 'Let us', 'callback.titleAction': 'call you',
    'callback.kicker': 'Contact',
    'callback.lede': 'We are here for your questions about our products, services or partnership opportunities. Leave your details and our team will get back to you.',
    'callback.emailLabel': 'E-mail', 'callback.phoneLabel': 'Phone',
    'callback.note': 'Your request will be forwarded to our team during business hours.',
    'callback.callCta': 'Call now', 'callback.submit': 'Send',

    'about.h1': '', 'about.lede': '',
    'about.quality.h': '', 'about.quality.p': '',
    'about.mission.h': '', 'about.mission.p': '',
    'about.vision.h': '', 'about.vision.p': '',

    'contact.h1': '', 'contact.lede': '',
    'contact.tr.title': '', 'contact.intl.title': ''
  };

  var STORE = 'vg-lang';
  var original = null;

  function nodes() { return document.querySelectorAll('[data-i18n], [data-i18n-attr]'); }

  function snapshot() {
    if (original) return;
    original = new Map();
    nodes().forEach(function (el) {
      var rec = { html: el.innerHTML, attrs: {} };
      var spec = el.getAttribute('data-i18n-attr');
      if (spec) {
        spec.split(',').forEach(function (pair) {
          var attr = pair.split(':')[0].trim();
          rec.attrs[attr] = el.getAttribute(attr);
        });
      }
      original.set(el, rec);
    });
  }

  function apply(lang) {
    snapshot();
    var dict = lang === 'en' ? EN : null;

    nodes().forEach(function (el) {
      var base = original.get(el);
      if (!base) return;

      var key = el.getAttribute('data-i18n');
      if (key) {
        var val = dict ? dict[key] : null;
        /* Boş veya eksik çeviri = Türkçe kalır. Asla boş kutu gösterme. */
        el.innerHTML = (val && val.length) ? val : base.html;
      }

      var spec = el.getAttribute('data-i18n-attr');
      if (spec) {
        spec.split(',').forEach(function (pair) {
          var bits = pair.split(':');
          var attr = bits[0].trim();
          var akey = bits[1] ? bits[1].trim() : '';
          var aval = dict ? dict[akey] : null;
          el.setAttribute(attr, (aval && aval.length) ? aval : base.attrs[attr]);
        });
      }
    });

    document.documentElement.setAttribute('lang', lang === 'en' ? 'en' : 'tr');
    document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-lang-btn') === lang));
    });
    document.dispatchEvent(new CustomEvent('vg:lang', { detail: { lang: lang } }));
  }

  function current() {
    try { return localStorage.getItem(STORE) || 'tr'; } catch (e) { return 'tr'; }
  }
  function set(lang) {
    try { localStorage.setItem(STORE, lang); } catch (e) {}
    apply(lang);
  }

  document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-lang-btn]');
    if (!btn) return;
    e.preventDefault();
    set(btn.getAttribute('data-lang-btn'));
  });

  window.VG_LANG = { get: current, set: set };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { apply(current()); });
  } else {
    apply(current());
  }
})();
