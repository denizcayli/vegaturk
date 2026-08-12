/* ==========================================================================
   VEGA TURK — davranış ve kaydırma etkileri
   Kütüphane yok; IntersectionObserver + requestAnimationFrame.
   İçerik varsayılan olarak görünürdür — JS çalışmazsa hiçbir şey kaybolmaz.
   ========================================================================== */
(function () {
  'use strict';

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Motion (motion.dev) varsa kullanılır, yoksa her yerde elle yazılmış
     karşılığı devreye girer. Site kütüphane olmadan da eksiksiz çalışır. */
  var M = window.Motion || null;

  /* ------------------------------------------------------------------ */
  /* 1. Başlık — kaydırınca küçülür                                      */
  /* ------------------------------------------------------------------ */
  var header = document.querySelector('.header');
  if (header) {
    var stick = function () { header.classList.toggle('is-stuck', window.scrollY > 40); };
    stick();
    window.addEventListener('scroll', stick, { passive: true });
  }

  /* ------------------------------------------------------------------ */
  /* 2. Masaüstü açılır menüler                                          */
  /* ------------------------------------------------------------------ */
  var items = document.querySelectorAll('.nav__item');

  function closeAll(except) {
    items.forEach(function (it) {
      if (it === except) return;
      it.classList.remove('is-open');
      var t = it.querySelector('.nav__link');
      if (t && t.tagName === 'BUTTON') t.setAttribute('aria-expanded', 'false');
    });
  }

  items.forEach(function (item) {
    var trigger = item.querySelector('.nav__link');
    var drop = item.querySelector('.drop');
    if (!trigger || !drop) return;

    var open = function () { closeAll(item); item.classList.add('is-open'); trigger.setAttribute('aria-expanded', 'true'); };
    var close = function () { item.classList.remove('is-open'); trigger.setAttribute('aria-expanded', 'false'); };

    item.addEventListener('mouseenter', open);
    item.addEventListener('mouseleave', close);
    trigger.addEventListener('click', function (e) {
      e.preventDefault();
      item.classList.contains('is-open') ? close() : open();
    });
    trigger.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') {
        e.preventDefault(); open();
        var first = drop.querySelector('.drop__link');
        if (first) first.focus();
      }
    });
    item.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { close(); trigger.focus(); }
    });
    item.addEventListener('focusout', function (e) {
      if (!item.contains(e.relatedTarget)) close();
    });
  });

  document.addEventListener('click', function (e) {
    if (!e.target.closest('.nav__item')) closeAll(null);
  });

  /* ------------------------------------------------------------------ */
  /* 3. Mobil panel                                                      */
  /* ------------------------------------------------------------------ */
  var burger = document.querySelector('.burger');
  var mobile = document.querySelector('.mobile');
  var mclose = document.querySelector('.mobile__close');

  function setMobile(open) {
    if (!mobile || !burger) return;
    mobile.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  if (burger && mobile) {
    burger.addEventListener('click', function () { setMobile(!mobile.classList.contains('is-open')); });
    if (mclose) mclose.addEventListener('click', function () { setMobile(false); });

    mobile.querySelectorAll('.mgroup__head[data-toggle]').forEach(function (head) {
      head.addEventListener('click', function () {
        var g = head.closest('.mgroup');
        head.setAttribute('aria-expanded', String(g.classList.toggle('is-open')));
      });
    });
    mobile.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { setMobile(false); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mobile.classList.contains('is-open')) setMobile(false);
    });
  }

  /* ------------------------------------------------------------------ */
  /* 4. Kaydırma açığa çıkışı                                            */
  /* ------------------------------------------------------------------ */
  var REVEAL = '.rv, .rv-l, .rv-r, .rv-img';

  if ('IntersectionObserver' in window && !reduced) {
    document.documentElement.classList.add('js-anim');

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var d = parseInt(el.getAttribute('data-delay') || '0', 10);
        setTimeout(function () { el.classList.add('is-in'); }, d);
        io.unobserve(el);
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.06 });

    document.querySelectorAll(REVEAL).forEach(function (el) { io.observe(el); });
  }

  /* ------------------------------------------------------------------ */
  /* 4B. Başlıklarda satır bazlı perde açılışı                           */
  /* ------------------------------------------------------------------ */
  if ('IntersectionObserver' in window && !reduced) {
    var blindIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-blind-in');
        blindIo.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.2 });

    function prepareBlindTitle(el) {
      if (el.querySelector('.blind-title__line')) return;

      blindIo.unobserve(el);
      el.classList.remove('is-blind-in');
      el.classList.toggle('blind-title--center', getComputedStyle(el).textAlign === 'center');

      var parts = el.innerHTML.split(/<br\s*\/?\s*>/i);
      el.innerHTML = '';
      parts.forEach(function (part, index) {
        var line = document.createElement('span');
        var text = document.createElement('span');
        var blind = document.createElement('span');

        line.className = 'blind-title__line';
        line.style.setProperty('--blind-i', index);
        text.className = 'blind-title__text';
        text.innerHTML = part;
        blind.className = 'blind-title__blind';
        blind.setAttribute('aria-hidden', 'true');

        line.appendChild(text);
        line.appendChild(blind);
        el.appendChild(line);
      });
      blindIo.observe(el);
    }

    function prepareBlindTitles() {
      document.querySelectorAll('.blind-title').forEach(prepareBlindTitle);
    }

    document.addEventListener('vg:lang', function () {
      requestAnimationFrame(prepareBlindTitles);
    });
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', prepareBlindTitles);
    } else {
      prepareBlindTitles();
    }
  }

  /* ------------------------------------------------------------------ */
  /* 4C. Ana başlıkta 09 Blur Rise                                      */
  /* ------------------------------------------------------------------ */
  if ('IntersectionObserver' in window && !reduced) {
    var blurIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var title = entry.target;
        window.setTimeout(function () { title.classList.add('is-blur-in'); }, 90);
        blurIo.unobserve(title);
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.22 });

    function prepareBlurTitle(el) {
      if (el.querySelector('.blur-rise__line')) return;

      blurIo.unobserve(el);
      el.classList.remove('is-blur-in', 'is-blur-ready');

      var parts = el.innerHTML.split(/<br\s*\/?\s*>/i);
      var label = parts.map(function (part) {
        var temp = document.createElement('span');
        temp.innerHTML = part;
        return temp.textContent || '';
      }).join(' ');
      el.innerHTML = '';
      el.setAttribute('aria-label', label.replace(/\s+/g, ' ').trim());

      parts.forEach(function (part, lineIndex) {
        var line = document.createElement('span');
        var text = document.createElement('span');
        line.className = 'blur-rise__line';
        line.setAttribute('aria-hidden', 'true');
        text.className = 'blur-rise__text';
        text.style.setProperty('--br-i', lineIndex);
        text.innerHTML = part;
        line.appendChild(text);
        el.appendChild(line);
      });

      el.classList.add('is-blur-ready');
      blurIo.observe(el);
    }

    function prepareBlurTitles() {
      document.querySelectorAll('.blur-rise').forEach(prepareBlurTitle);
    }

    document.addEventListener('vg:lang', function () {
      document.querySelectorAll('.blur-rise').forEach(function (el) {
        el.classList.remove('is-blur-ready', 'is-blur-in');
      });
      requestAnimationFrame(prepareBlurTitles);
    });
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', prepareBlurTitles);
    } else {
      prepareBlurTitles();
    }
  }

  /* ------------------------------------------------------------------ */
  /* 5. Hero videosu                                                     */
  /* Kaynak HTML'de değil burada takılıyor: indirmeye değip değmediğine  */
  /* önce karar veriyoruz. Değmiyorsa poster karesi zaten yerinde.       */
  /* ------------------------------------------------------------------ */
  var vid = document.querySelector('.hero__vid');
  if (vid) {
    var baglanti = navigator.connection || null;
    var tasarruf = !!(baglanti && (baglanti.saveData ||
      /^(slow-)?2g$/.test(baglanti.effectiveType || '')));

    if (reduced || tasarruf) {
      /* Video yok — poster duruyor, hero boş kalmıyor. */
      vid.removeAttribute('autoplay');
    } else {
      var dar = window.matchMedia('(max-width: 900px)').matches;
      vid.src = vid.getAttribute(dar ? 'data-video-sm' : 'data-video-lg');
      vid.load();

      /* Bazı tarayıcılar autoplay'i sessizce reddediyor; elle deneyip
         başarısız olursak poster'da kalıyoruz, konsola hata düşmüyor. */
      var oynat = vid.play();
      if (oynat && typeof oynat.catch === 'function') { oynat.catch(function () {}); }

      /* Hero ekrandan çıkınca duraklat: boşuna işlemci ve pil yakmasın. */
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (kayitlar) {
          kayitlar.forEach(function (k) {
            if (k.isIntersecting) {
              var p = vid.play();
              if (p && typeof p.catch === 'function') { p.catch(function () {}); }
            } else {
              vid.pause();
            }
          });
        }, { threshold: 0.01 }).observe(vid);
      }
    }
  }

  /* ------------------------------------------------------------------ */
  /* 6. Hero paralaksı                                                   */
  /* Görsel sayfadan daha yavaş kayar; hero görünürken hesaplanır.       */
  /* ------------------------------------------------------------------ */
  var px = document.querySelector('[data-parallax]');
  if (px && !reduced) {
    var hero = px.closest('.hero');

    if (hero && M && typeof M.scroll === 'function') {
      /* Motion sürüşü: ilerleme 0→1 arası, hero girerken/çıkarken. */
      M.scroll(
        function (ilerleme) {
          px.style.transform = 'translate3d(0,' + ((ilerleme - 0.5) * 110).toFixed(1) + 'px,0)';
        },
        { target: hero, offset: ['start end', 'end start'] }
      );
    } else {
      /* Motion yoksa elle: aynı etki, sıfır bağımlılık. */
      var ticking = false;
      var run = function () {
        ticking = false;
        if (!hero) return;
        var r = hero.getBoundingClientRect();
        if (r.bottom < 0 || r.top > window.innerHeight) return;
        px.style.transform = 'translate3d(0,' + (-r.top * 0.16).toFixed(1) + 'px,0)';
      };
      run();
      window.addEventListener('scroll', function () {
        if (!ticking) { ticking = true; requestAnimationFrame(run); }
      }, { passive: true });
    }
  }

  /* ------------------------------------------------------------------ */
  /* 7. Sayaçlar — yalnızca gerçek olgular                               */
  /* data-count-since="2004" her yıl kendini günceller.                  */
  /* ------------------------------------------------------------------ */
  function targetOf(el) {
    var since = el.getAttribute('data-count-since');
    if (since) return new Date().getFullYear() - parseInt(since, 10);
    return parseInt(el.getAttribute('data-count'), 10);
  }

  function countUp(el, to) {
    if (reduced) { el.textContent = String(to); return; }

    if (M && typeof M.animate === 'function') {
      M.animate(0, to, {
        duration: 2.2,
        ease: [0.16, 1, 0.3, 1],
        onUpdate: function (v) { el.textContent = String(Math.round(v)); }
      });
      return;
    }

    var dur = 2000, t0 = null;
    function step(ts) {
      if (t0 === null) t0 = ts;
      var p = Math.min((ts - t0) / dur, 1);
      el.textContent = String(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  var counters = document.querySelectorAll('[data-count], [data-count-since]');
  if (counters.length) {
    if ('IntersectionObserver' in window && !reduced) {
      var cio = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          countUp(entry.target, targetOf(entry.target));
          cio.unobserve(entry.target);
        });
      }, { threshold: 0.12 });
      counters.forEach(function (el) { el.textContent = '0'; cio.observe(el); });
    } else {
      counters.forEach(function (el) { el.textContent = String(targetOf(el)); });
    }
  }

  /* ------------------------------------------------------------------ */
  /* 6B. Basma geri bildirimi — Motion yay fiziği                        */
  /* CSS hover kalkmayı (--btn-lift), Motion basmayı (--btn-press)       */
  /* sürer; ikisi ayrı değişken olduğu için birbirini ezmez.             */
  /* ------------------------------------------------------------------ */
  if (M && typeof M.press === 'function' && !reduced) {
    M.press('.btn', function (el) {
      M.animate(el, { '--btn-press': 0.965 }, { type: 'spring', stiffness: 700, damping: 32 });
      return function () {
        M.animate(el, { '--btn-press': 1 }, { type: 'spring', stiffness: 420, damping: 18 });
      };
    });

    /* Kartlara Motion ile scale verilmiyor: kartın hover kalkması CSS
       transform'u kullanıyor, Motion aynı özelliği yazınca onu eziyor.
       Kartlar zaten kalkma + görsel zoom + amber şerit ile tepki veriyor. */
  }

  /* ------------------------------------------------------------------ */
  /* 5B. Bölüm başlıkları — kaydırdıkça soldan sağa dolma                */
  /* Başlık ekranın altından yukarı çıkarken 0 → %100 doluyor.           */
  /* Renklendirmeyi CSS yapıyor; burada sadece ilerleme yazılıyor.       */
  /* ------------------------------------------------------------------ */
  /* Aynı sürücü iki işi yapıyor: başlıkta --fill (yüzde), çerçevede --draw
     (0-1 oran). Ayırt etmek için elemanın sınıfına bakılıyor. */
  var basliklar = document.querySelectorAll('.fill-title, .draw-line');
  if (basliklar.length && !reduced) {
    var yaz = function (el, o) {
      var d = Math.max(0, Math.min(1, o));
      if (el.classList.contains('draw-line')) el.style.setProperty('--draw', d.toFixed(3));
      else el.style.setProperty('--fill', (d * 100).toFixed(1) + '%');
    };

    /* Aralık ne kadar genişse dolma o kadar yavaş akar. Önce
       0.92 → 0.55 idi; başlık ekranın küçük bir bölümünü geçerken bitiyor,
       göz efekti yakalayamıyordu. Aralık neredeyse tüm ekrana yayıldı. */
    var BAS = 1.0;   /* başlık ekranın en altına değdiğinde dolmaya başlar */
    var SON = 0.18;  /* neredeyse tepeye varınca tamamlanır               */

    if (M && typeof M.scroll === 'function') {
      basliklar.forEach(function (el) {
        M.scroll(function (o) { yaz(el, o); },
          { target: el, offset: ['start ' + BAS, 'end ' + SON] });
      });
    } else {
      /* Motion yoksa aynı aralık elle hesaplanıyor. */
      var hesapla = function () {
        var vy = window.innerHeight;
        basliklar.forEach(function (el) {
          var r = el.getBoundingClientRect();
          var bas = vy * BAS;                 /* dolmaya başladığı an */
          var son = vy * SON - r.height;      /* tamamen dolduğu an   */
          yaz(el, (bas - r.top) / Math.max(1, bas - son));
        });
      };
      var bekliyor = false;
      hesapla();
      window.addEventListener('scroll', function () {
        if (bekliyor) return;
        bekliyor = true;
        requestAnimationFrame(function () { bekliyor = false; hesapla(); });
      }, { passive: true });
      window.addEventListener('resize', hesapla);
    }
  }

  /* ------------------------------------------------------------------ */
  /* 6C. Buton hover dairesinin başlangıç noktası                        */
  /* Figma'daki efekt dairenin imlecin girdiği yerden açılmasına         */
  /* dayanıyor. Burada sadece merkez yazılıyor; büyütmeyi CSS yapıyor.   */
  /* Ayrılırken merkez güncellenmiyor — daire girdiği noktaya kapanıyor, */
  /* Figma'daki geri oynatma da böyle.                                   */
  /* ------------------------------------------------------------------ */
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll('.btn').forEach(function (btn) {
      btn.addEventListener('pointerenter', function (e) {
        var r = btn.getBoundingClientRect();
        if (!r.width || !r.height) return;
        btn.style.setProperty('--bx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%');
        btn.style.setProperty('--by', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%');
      });
    });
  }

  /* ------------------------------------------------------------------ */
  /* 8. Kartlarda imleç takipli ışık                                     */
  /* ------------------------------------------------------------------ */
  if (!reduced && window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
    document.querySelectorAll('.card').forEach(function (card) {
      var raf = null;
      card.addEventListener('mousemove', function (e) {
        if (raf) return;
        raf = requestAnimationFrame(function () {
          raf = null;
          var r = card.getBoundingClientRect();
          card.style.setProperty('--mx', (((e.clientX - r.left) / r.width) * 100).toFixed(1) + '%');
          card.style.setProperty('--my', (((e.clientY - r.top) / r.height) * 100).toFixed(1) + '%');
        });
      });
    });
  }

  /* ------------------------------------------------------------------ */
  /* 9. Haber şeridi okları                                              */
  /* ------------------------------------------------------------------ */
  function flowLeftOf(rail, card) {
    if (card.offsetParent === rail) return card.offsetLeft;
    if (card.offsetParent && card.offsetParent === rail.offsetParent) {
      return card.offsetLeft - rail.offsetLeft;
    }
    var railBox = rail.getBoundingClientRect();
    var cardBox = card.getBoundingClientRect();
    return rail.scrollLeft + cardBox.left - railBox.left;
  }

  function jumpRailTo(rail, card) {
    var oldBehavior = rail.style.scrollBehavior;
    var oldSnap = rail.style.scrollSnapType;
    rail.style.scrollBehavior = 'auto';
    rail.style.scrollSnapType = 'none';
    rail.scrollLeft = flowLeftOf(rail, card);
    requestAnimationFrame(function () {
      rail.style.scrollBehavior = oldBehavior;
      rail.style.scrollSnapType = oldSnap;
    });
  }

  function markCardFlow(rail, outgoing, incoming, direction) {
    window.clearTimeout(rail._vgFlowClassTimer);
    rail.querySelectorAll('.is-flow-in, .is-flow-out').forEach(function (card) {
      card.classList.remove('is-flow-in', 'is-flow-out');
    });
    rail.setAttribute('data-flow-dir', direction > 0 ? 'next' : 'prev');
    if (outgoing && outgoing !== incoming) outgoing.classList.add('is-flow-out');
    if (incoming) incoming.classList.add('is-flow-in');
    rail._vgFlowClassTimer = window.setTimeout(function () {
      rail.querySelectorAll('.is-flow-in, .is-flow-out').forEach(function (card) {
        card.classList.remove('is-flow-in', 'is-flow-out');
      });
    }, 820);
  }

  function glideRailTo(rail, card, done) {
    if (reduced) {
      jumpRailTo(rail, card);
      if (done) done();
      return;
    }

    if (rail._vgFlowFrame) cancelAnimationFrame(rail._vgFlowFrame);
    var start = rail.scrollLeft;
    var started = null;
    var duration = 780;
    rail.classList.add('is-card-flowing');
    rail.style.scrollSnapType = 'none';

    function frame(time) {
      if (started === null) started = time;
      var progress = Math.min((time - started) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 4);
      var target = flowLeftOf(rail, card);
      rail.scrollLeft = start + (target - start) * eased;

      if (progress < 1) {
        rail._vgFlowFrame = requestAnimationFrame(frame);
        return;
      }

      rail._vgFlowFrame = null;
      rail.scrollLeft = flowLeftOf(rail, card);
      rail.style.scrollSnapType = '';
      rail.classList.remove('is-card-flowing');
      if (done) done();
    }
    rail._vgFlowFrame = requestAnimationFrame(frame);
  }

  function loopRailTo(rail, card, done) {
    if (reduced) {
      jumpRailTo(rail, card);
      if (done) done();
      return;
    }
    window.clearTimeout(rail._vgLoopJumpTimer);
    window.clearTimeout(rail._vgLoopDoneTimer);
    rail.classList.add('is-card-flowing', 'is-loop-flowing');
    rail._vgLoopJumpTimer = window.setTimeout(function () { jumpRailTo(rail, card); }, 310);
    rail._vgLoopDoneTimer = window.setTimeout(function () {
      rail.classList.remove('is-card-flowing', 'is-loop-flowing');
      if (done) done();
    }, 700);
  }

  document.querySelectorAll('[data-sector-carousel]').forEach(function (carousel) {
    var cards = Array.prototype.slice.call(carousel.querySelectorAll('[data-sector-card]'));
    var section = carousel.closest('section');
    var prev = section && section.querySelector('[data-sector-prev]');
    var next = section && section.querySelector('[data-sector-next]');
    var status = section && section.querySelector('[data-sector-status]');
    var active = 0;
    var scrollTimer = null;
    var autoTimer = null;
    var autoPaused = false;
    var autoInView = !('IntersectionObserver' in window);
    var programmatic = false;
    if (!cards.length || !prev || !next) return;

    function pad(n) { return String(n).padStart(2, '0'); }

    function leftOf(card) {
      var railBox = carousel.getBoundingClientRect();
      var cardBox = card.getBoundingClientRect();
      return carousel.scrollLeft + cardBox.left - railBox.left;
    }

    function sync() {
      prev.disabled = false;
      next.disabled = false;
      if (status) status.textContent = pad(active + 1) + ' / ' + pad(cards.length);
    }

    function activate(index, align) {
      if (align) {
        programmatic = true;
        window.clearTimeout(scrollTimer);
      }
      var previous = active;
      var forwardWrap = align && previous === cards.length - 1 && index > previous;
      var backwardWrap = align && previous === 0 && index < previous;
      active = (index % cards.length + cards.length) % cards.length;
      cards.forEach(function (card, i) {
        var selected = i === active;
        card.classList.toggle('is-active', selected);
        if (selected) card.setAttribute('aria-current', 'true');
        else card.removeAttribute('aria-current');
      });
      sync();

      if (!align) return;
      var wrapped = forwardWrap || backwardWrap;
      var direction = index < previous ? -1 : 1;
      var targetCard = cards[active];
      markCardFlow(carousel, cards[previous], targetCard, direction);
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          var finish = function () {
            window.setTimeout(function () { programmatic = false; }, 120);
          };
          if (wrapped) loopRailTo(carousel, targetCard, finish);
          else glideRailTo(carousel, targetCard, finish);
        });
      });
    }

    function nearestCard() {
      var nearest = 0;
      var distance = Infinity;
      cards.forEach(function (card, i) {
        var d = Math.abs(leftOf(card) - carousel.scrollLeft);
        if (d < distance) { distance = d; nearest = i; }
      });
      return nearest;
    }

    function stopAuto() {
      window.clearTimeout(autoTimer);
      autoTimer = null;
    }

    function scheduleAuto() {
      stopAuto();
      if (reduced || autoPaused || !autoInView || document.hidden) return;
      autoTimer = window.setTimeout(function () {
        activate(active + 1, true);
        scheduleAuto();
      }, 4200);
    }

    function manualActivate(index) {
      activate(index, true);
      scheduleAuto();
    }

    prev.addEventListener('click', function () { manualActivate(active - 1); });
    next.addEventListener('click', function () { manualActivate(active + 1); });
    cards.forEach(function (card, i) {
      card.addEventListener('focus', function () { activate(i, true); });
    });
    carousel.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      e.preventDefault();
      manualActivate(active + (e.key === 'ArrowRight' ? 1 : -1));
    });
    carousel.addEventListener('scroll', function () {
      if (programmatic) return;
      window.clearTimeout(scrollTimer);
      scrollTimer = window.setTimeout(function () { activate(nearestCard(), true); }, 130);
    }, { passive: true });
    carousel.addEventListener('pointerenter', function () { autoPaused = true; stopAuto(); });
    carousel.addEventListener('pointerleave', function () { autoPaused = false; scheduleAuto(); });
    carousel.addEventListener('focusin', function () { autoPaused = true; stopAuto(); });
    carousel.addEventListener('focusout', function (e) {
      if (carousel.contains(e.relatedTarget)) return;
      autoPaused = false;
      scheduleAuto();
    });
    if ('IntersectionObserver' in window) {
      var autoObserver = new IntersectionObserver(function (entries) {
        autoInView = entries[0].isIntersecting;
        if (autoInView) scheduleAuto();
        else stopAuto();
      }, { threshold: 0.25 });
      autoObserver.observe(carousel);
    }
    document.addEventListener('visibilitychange', scheduleAuto);
    window.addEventListener('resize', function () { activate(active, false); });
    activate(0, false);
    programmatic = true;
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        jumpRailTo(carousel, cards[0]);
        window.setTimeout(function () { programmatic = false; }, 120);
      });
    });
    scheduleAuto();
  });

  document.querySelectorAll('[data-rail]').forEach(function (wrap) {
    var rail = wrap.querySelector('.rail');
    var prev = wrap.querySelector('[data-rail-prev]');
    var next = wrap.querySelector('[data-rail-next]');
    var currentEl = wrap.querySelector('[data-rail-current]');
    var totalEl = wrap.querySelector('[data-rail-total]');
    var progressEl = wrap.querySelector('[data-rail-progress]');
    var cards = rail ? Array.prototype.slice.call(rail.children) : [];
    var activeIndex = 0;
    if (!rail || !prev || !next) return;

    function indexLabel(n) { return String(n).padStart(2, '0'); }

    function sync() {
      prev.disabled = activeIndex === 0;
      next.disabled = activeIndex === cards.length - 1;
      cards.forEach(function (card, index) {
        var active = index === activeIndex;
        card.classList.toggle('is-active', active);
        if (active) card.setAttribute('aria-current', 'true');
        else card.removeAttribute('aria-current');
      });
      if (currentEl) currentEl.textContent = indexLabel(activeIndex + 1);
      if (totalEl) totalEl.textContent = indexLabel(cards.length);
      if (progressEl) progressEl.style.width = (((activeIndex + 1) / cards.length) * 100).toFixed(2) + '%';
    }

    function goTo(targetIndex, direction) {
      targetIndex = Math.max(0, Math.min(cards.length - 1, targetIndex));
      if (targetIndex === activeIndex && direction !== undefined) return;
      var previous = activeIndex;
      activeIndex = targetIndex;
      var dir = direction || (targetIndex > previous ? 1 : -1);
      markCardFlow(rail, cards[previous], cards[activeIndex], dir);
      glideRailTo(rail, cards[activeIndex], sync);
      sync();
    }

    prev.addEventListener('click', function () { goTo(activeIndex - 1, -1); });
    next.addEventListener('click', function () { goTo(activeIndex + 1, 1); });
    cards.forEach(function (card, index) {
      card.addEventListener('click', function (e) {
        if (index !== activeIndex) {
          e.preventDefault();
          goTo(index);
        }
      });
    });

    rail.addEventListener('scroll', function () {
      if (rail.classList.contains('is-card-flowing')) return;
      var nearestIndex = 0;
      var distance = Infinity;
      cards.forEach(function (card, index) {
        var d = Math.abs(flowLeftOf(rail, card) - rail.scrollLeft);
        if (d < distance) { distance = d; nearestIndex = index; }
      });
      if (nearestIndex !== activeIndex) {
        activeIndex = nearestIndex;
        sync();
      }
    }, { passive: true });

    window.addEventListener('resize', sync);
    sync();
  });

  /* ------------------------------------------------------------------ */
  /* 10. "Sizi Arayalım" formu                                            */
  /*                                                                     */
  /* Arka uç yok. Form sahte "gönderildi" mesajı GÖSTERMEZ: doğruladıktan */
  /* sonra e-posta programını önceden doldurulmuş bir mesajla açar.      */
  /*                                                                     */
  /* >>> GERÇEK GÖNDERİM İÇİN: ENDPOINT değişkenine bir adres yazın      */
  /* >>> (Formspree, kendi PHP dosyanız vb.). Dolu olduğunda form oraya   */
  /* >>> POST eder, başka değişiklik gerekmez.                            */
  /* ------------------------------------------------------------------ */
  var ENDPOINT = '';

  document.querySelectorAll('[data-callback-form]').forEach(function (form) {
    var result = form.querySelector('.form__result');
    var submit = form.querySelector('button[type="submit"]');

    function mark(field, bad) {
      field.closest('.field').classList.toggle('has-error', bad);
      if (bad) field.setAttribute('aria-invalid', 'true');
      else field.removeAttribute('aria-invalid');
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.querySelector('[name="ad"]');
      var phone = form.querySelector('[name="telefon"]');
      var email = form.querySelector('[name="eposta"]');
      var message = form.querySelector('[name="mesaj"]');

      var nameBad = name.value.trim().length < 3;
      var phoneBad = phone.value.replace(/\D/g, '').length < 10;
      mark(name, nameBad); mark(phone, phoneBad);
      if (nameBad) { name.focus(); return; }
      if (phoneBad) { phone.focus(); return; }

      if (ENDPOINT) {
        submit.disabled = true;
        fetch(ENDPOINT, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
          .then(function (r) {
            result.textContent = r.ok
              ? 'Talebiniz iletildi. En kısa sürede sizi arayacağız.'
              : 'Gönderilemedi. Lütfen +90 (212) 452 99 93 numaralı hattımızdan bize ulaşın.';
            if (r.ok) form.reset();
          })
          .catch(function () {
            result.textContent = 'Bağlantı kurulamadı. Lütfen +90 (212) 452 99 93 numaralı hattımızdan bize ulaşın.';
          })
          .finally(function () {
            result.classList.add('is-shown');
            submit.disabled = false;
          });
        return;
      }

      var subject = 'Geri arama talebi — ' + name.value.trim();
      var body = 'Ad Soyad: ' + name.value.trim() + '\nTelefon: ' + phone.value.trim();
      if (email && email.value.trim()) body += '\nE-posta: ' + email.value.trim();
      if (message && message.value.trim()) body += '\n\nMesaj:\n' + message.value.trim();
      body += '\n\nSizi Arayalım formundan gönderildi.';
      window.location.href = 'mailto:info@vegaturk.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);

      result.innerHTML = 'E-posta programınız talebinizle açıldı. Açılmadıysa doğrudan ' +
        '<a href="mailto:info@vegaturk.com">info@vegaturk.com</a> adresine yazabilir veya ' +
        '<a href="tel:+902124529993">+90 (212) 452 99 93</a> numarasını arayabilirsiniz.';
      result.classList.add('is-shown');
    });

    form.querySelectorAll('.input').forEach(function (input) {
      input.addEventListener('input', function () { mark(input, false); });
    });
  });

  /* ------------------------------------------------------------------ */
  /* 12. SOHub Digital Services Kart Kaydırma Kapatma Animasyonu        */
  /* ------------------------------------------------------------------ */
  function initSOHubCardAnimation() {
    var stack = document.querySelector('.offices--stack');
    var stickyWrap = document.querySelector('.offices-sticky-wrap');
    if (!stack || !stickyWrap) return;

    var cards = Array.from(stickyWrap.querySelectorAll('.office--sohub'));
    if (cards.length < 2) return;

    function updateSOHubCards() {
      if (window.innerWidth < 768) {
        cards.forEach(function (card) { card.style.transform = 'none'; });
        return;
      }

      var rect = stack.getBoundingClientRect();
      var totalScrollable = rect.height - window.innerHeight;
      if (totalScrollable <= 0) return;

      var currentScroll = -rect.top;
      var progress = Math.max(0, Math.min(1, currentScroll / totalScrollable));

      var numTransitions = cards.length - 1;
      var scaledProgress = progress * numTransitions;

      cards.forEach(function (card, index) {
        if (index === 0) {
          card.style.transform = 'translateY(0%)';
        } else {
          var cardProgress = Math.max(0, Math.min(1, scaledProgress - (index - 1)));
          var translateY = (1 - cardProgress) * 110;
          card.style.transform = 'translateY(' + translateY.toFixed(2) + '%)';
        }
      });
    }

    window.addEventListener('scroll', updateSOHubCards, { passive: true });
    window.addEventListener('resize', updateSOHubCards, { passive: true });
    updateSOHubCards();
  }
  initSOHubCardAnimation();

  /* ------------------------------------------------------------------ */
  /* 13. Bulunulan sayfayı menüde işaretle                               */
  /* ------------------------------------------------------------------ */
  var here = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav__link[href], .drop__link[href]').forEach(function (a) {
    if (a.getAttribute('href') === here) {
      a.classList.add('is-active');
      var owner = a.closest('.nav__item');
      if (owner) {
        var top = owner.querySelector('.nav__link');
        if (top) top.classList.add('is-active');
      }
    }
  });
})();
