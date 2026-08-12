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
    'sec.plastik.p': 'Polymer granule supply for injection, extrusion, and film manufacturing.',

    'sec.tekstil': 'Textiles',
    'sec.tekstil.p': 'Exporting fabrics and textile products of Turkish manufacturers to global markets.',

    'sec.tekstilmak': 'Textile Machinery',
    'sec.tekstilmak.p': 'Machinery supply for spinning, weaving, and finishing lines.',

    'sec.yedek': 'Spare Parts',
    'sec.yedek.p': 'Original and equivalent spare parts supply to minimize machine downtime.',

    'sec.sarf': 'Machine Consumables',
    'sec.sarf.p': 'Consumable items continuously utilized across production lines.',

    'sec.konfeksiyon': 'Garment Machinery',
    'sec.konfeksiyon.p': 'Machinery and equipment for sewing and garment manufacturing lines.',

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
    'foot.desc': 'Trade in textiles, textile machinery, spare parts, and plastic raw materials since 2004.',

    /* --- Hero Section --- */
    'hero.kicker': 'ESTABLISHED IN 2004',
    'hero.title': 'Connecting Turkish Production with Global Markets',
    'hero.lede': 'Since 2004, VEGA TURK has been operating in textiles, textile machinery, spare parts, and plastic raw materials across domestic and international markets.',

    /* --- About Section (Ana Sayfa) --- */
    'about.kicker': 'ABOUT US',
    'about.h2': 'Connecting Producers with the Market',
    'about.f1.h': 'Export Focus',
    'about.f1.p': 'Promoting Turkish manufactured goods in global markets.',
    'about.f2.h': 'Six Industrial Sectors',
    'about.f2.p': 'From raw materials to machinery, spare parts, and consumables.',
    'about.p1': '<strong>VEGA TURK</strong> commenced operations at the beginning of 2004. Thanks to its experienced team in global markets, it serves customers in Türkiye and international export markets in textiles, textile machinery, and spare parts.',

    /* --- Sectors Section --- */
    'sectors.kicker': 'SECTORS',
    'sectors.h2': 'Supply & Export Across 6 Fields',
    'sectors.lede': 'We work in complementary industrial areas: raw materials, fabrics, machinery, spare parts, and consumables.',

    /* --- Why Us Section (Neden Vega Türk) --- */
    'why.kicker': 'WHY VEGA TURK',
    'why.h2': 'To enable trade, one must be present at both ends',
    'why.1.h': 'Operating Since 2004',
    'why.1.p': 'Continuous operations backed by an experienced team in the global market.',
    'why.2.h': 'Offices in 4 Regions',
    'why.2.p': 'Headquarters in Istanbul; regional offices in Bursa, Izmir, and Gaziantep.',
    'why.3.h': 'Representations in 3 Countries',
    'why.3.p': 'Sales offices and representative network in Germany, Türkiye, and India.',
    'why.4.h': 'Six Sectors Under One Roof',
    'why.4.p': 'Raw materials, textiles, machinery, spare parts, consumables, and garments.',
    'why.5.h': 'Pre-Sales & Post-Sales Support',
    'why.5.p': 'Commitment to quality, efficiency, and dedicated post-sales service.',
    'why.6.h': 'Contributing to Exports',
    'why.6.p': 'Promoting the manufacturing strength and quality of our nation in global markets.',

    /* --- Network & News Section --- */
    'net.kicker': 'OUR NETWORK',
    'net.h2': 'Headquarters & Regional Offices',
    'news.kicker': 'FAIRS & ANNOUNCEMENTS',
    'news.h2': 'Calendar & Sectoral Events',
    'news.lede': 'Follow major sectoral gatherings, regional developments, and Vega Türk announcements in Türkiye and around the world.',
    'news.label': 'Featured announcements',

    'news.1.date': 'December 02 – 05, 2026',
    'news.1.h': 'Plast Eurasia Istanbul 2026',
    'news.1.p': 'The meeting point of the plastics industry brings together sector professionals at Tuyap Fair and Congress Center.',

    'news.2.date': 'REGIONAL COVERAGE',
    'news.2.h': 'Local Service Across 4 Regions',
    'news.2.p': 'We offer closer, faster, and seamless service to manufacturers through our Istanbul headquarters and regional offices in Bursa, Izmir, and Gaziantep.',

    'news.3.date': 'June 09 – 12, 2026',
    'news.3.h': 'PLAST Milano 2026',
    'news.3.p': 'Fiera Milano Rho hosts the global agenda of the plastics and rubber industry, gathering over 1,000 exhibitors from 45 countries.',

    'news.4.date': 'INTERNATIONAL NETWORK',
    'news.4.h': 'Representations in 3 Countries',
    'news.4.p': 'We connect manufacturers to new markets and right business partners via sales offices in Germany, Türkiye, and India.',

    'news.fairTag': 'International Fair',
    'news.networkTag': 'Vega Turk Network',

    /* --- Catalog Section --- */
    'catalog.title': 'E-Catalogue',
    'catalog.lede': 'Explore our product lines and technical catalog.',

    /* --- Callback Form --- */
    'callback.title': 'Let us call you',
    'callback.titleLead': 'Let us', 'callback.titleAction': 'call you',
    'callback.kicker': 'Contact',
    'callback.lede': 'We are here for your questions about our products, services or partnership opportunities. Leave your details and our team will get back to you.',
    'callback.emailLabel': 'E-mail', 'callback.phoneLabel': 'Phone',
    'callback.note': 'Your request will be forwarded to our team during business hours.',
    'callback.callCta': 'Call now', 'callback.submit': 'Send',

    /* --- Hakkımızda & Corporate Pages --- */
    'about.h1': 'Corporate Overview & Values',
    'about.lede': 'Leading trade with integrity, innovation, and global partnership.',
    'about.quality.h': 'Our Quality Policy',
    'about.quality.p': 'VEGA TURK has consistently advanced since its founding. Thanks to its quality, efficiency, pre-sales and post-sales service, it has grown rapidly and aims to continue this upward trend in the coming years.',
    'about.mission.h': 'Our Mission',
    'about.mission.p': 'Our main goal as VEGA TURK is to market high-quality products from Turkish manufacturers in global markets, showcasing our country\'s manufacturing power worldwide and contributing to national exports.',
    'about.vision.h': 'Our Vision',
    'about.vision.p': 'To keep pace with developing technology with a professional team, present state-of-the-art tech to our clients, and create a competitive environment tailored to customer interests.',

    /* --- Contact Page --- */
    'contact.h1': 'Contact Us & Regional Branches',
    'contact.lede': 'Reach out to our Istanbul headquarters, regional branch offices, or international representatives.',
    'contact.tr.title': 'Offices in Türkiye',
    'contact.intl.title': 'International Representations',

    /* --- Coming Soon Page --- */
    'coming.tag': 'Under Construction',
    'coming.title': 'This section is under construction',
    'coming.desc': 'The content for this section is not yet published. Feel free to contact us directly for any inquiries.',
    'coming.home': 'Homepage'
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
