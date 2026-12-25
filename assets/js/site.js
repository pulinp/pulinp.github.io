// Behaviour shared by every page: menu, theme, pause motion, footer reveal, the Home
// figure, the Writing filters and the event lists. Each part runs only where its
// markup exists. window.SITE_BASE ('' or '../') is set in each page's <head>.
(function(){
  var root = document.documentElement, base = window.SITE_BASE || '';
  function $(s, el){ return (el || document).querySelector(s); }
  function $$(s, el){ return Array.prototype.slice.call((el || document).querySelectorAll(s)); }
  function save(k, v){ try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e){} }

  // ---- menu on small screens
  var nav = $('#siteNav'), menu = $('#menuBtn');
  function openMenu(on){
    nav.classList.toggle('open', on);
    menu.setAttribute('aria-expanded', on ? 'true' : 'false');
    menu.textContent = on ? 'Close' : 'Menu';
  }
  menu.addEventListener('click', function(){ openMenu(!nav.classList.contains('open')); });
  document.addEventListener('keydown', function(e){
    if (e.key === 'Escape' && nav.classList.contains('open')){ openMenu(false); menu.focus(); }
  });
  document.addEventListener('click', function(e){
    if (nav.classList.contains('open') && !e.target.closest('.top')) openMenu(false);
  });

  // ---- theme: a saved choice wins over the system setting
  var MOON = '<svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
  var SUN = '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M6.3 17.7l-1.4 1.4M19.1 4.9l-1.4 1.4"/></svg>';
  var themeBtn = $('#themeBtn'), sys = matchMedia('(prefers-color-scheme: dark)');
  function theme(){ return root.getAttribute('data-theme') || (sys.matches ? 'dark' : 'light'); }
  function paintTheme(){
    var dark = theme() === 'dark';
    themeBtn.innerHTML = dark ? SUN : MOON;
    themeBtn.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
  }
  themeBtn.addEventListener('click', function(){
    var next = theme() === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next); save('theme', next); paintTheme();
  });
  sys.addEventListener('change', function(){ paintTheme(); if (window.Covers) window.Covers.refresh(); });
  paintTheme();

  // ---- pause motion: covers.js and the Home figure both watch html[data-still]
  var PAUSE = '<svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="currentColor"><path d="M2 1h2.5v10H2zM7.5 1H10v10H7.5z"/></svg>';
  var PLAY = '<svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="currentColor"><path d="M3 1l8 5-8 5z"/></svg>';
  var stillBtn = $('#stillBtn');
  function paintStill(){
    var s = root.hasAttribute('data-still');
    stillBtn.innerHTML = s ? PLAY : PAUSE;
    stillBtn.setAttribute('aria-label', s ? 'Play the drawings' : 'Pause the drawings');
  }
  stillBtn.addEventListener('click', function(){
    var s = !root.hasAttribute('data-still');
    root.toggleAttribute('data-still', s); save('still', s ? '1' : null); paintStill();
  });
  paintStill();

  // ---- footer hands fade in when they arrive
  var foot = $('.site-footer');
  if ('IntersectionObserver' in window){
    var io = new IntersectionObserver(function(es){
      if (es.some(function(e){ return e.isIntersecting; })){ foot.classList.add('in'); io.disconnect(); }
    }, { threshold:.08 });
    io.observe(foot);
  } else foot.classList.add('in');

  // ---- switching between Human, Machine and Chat starts at the top
  var mode = 'site';
  document.addEventListener('viewmodechange', function(e){
    if (e.detail.mode === mode) return;
    mode = e.detail.mode; window.scrollTo(0, 0);
  });

  // ---- Home figure: the layers take turns, one full run of the signal each (6s, as .sig
  // in site.css). Waits while motion is paused, the figure is out of view, or someone is
  // pointing at it or tabbing through it. A click holds that layer for 5s.
  // The bar under the current layer fills as its time runs out.
  var fig = $('.fig'), tabs = $$('.stage-tabs button');
  if (fig && tabs.length){
    var TURN = 6000, STEP = 250, HOLD = 5000, total = TURN, left = TURN, layer = 0;
    var calm = matchMedia('(prefers-reduced-motion: reduce)'), mouse = matchMedia('(hover: hover)');
    var bar = $('.stage-tabs');
    var fill = function(n){ bar.style.setProperty('--fill', n); };
    var showLayer = function(i, time){
      layer = i; total = left = time; fill(0);
      tabs.forEach(function(o, n){ o.setAttribute('aria-pressed', n === i ? 'true' : 'false'); });
      $$('[data-stage]').forEach(function(el){ el.hidden = +el.dataset.stage !== i; });
    };
    tabs.forEach(function(b, i){
      b.addEventListener('click', function(){ showLayer(i, HOLD); });
    });
    fill(0);
    setInterval(function(){
      if (document.hidden || calm.matches || root.hasAttribute('data-still')) return;
      var r = fig.getBoundingClientRect();
      if (!r.height || r.bottom < 0 || r.top > innerHeight) return;
      if ((mouse.matches && fig.matches(':hover')) || $(':focus-visible', fig)) return;
      left -= STEP;
      if (left <= 0) showLayer((layer + 1) % tabs.length, TURN);
      else fill(1 - (left - STEP) / total);   // one step ahead: the bar takes a step to get there
    }, STEP);
  }

  // ---- Writing filters
  var list = $('#archiveList');
  if (list){
    var cards = $$('.card', list), chips = $$('.chip'), q = $('#q'), all = $('#showAll');
    var pick = '', open = false, FIRST = 9;
    var filter = function(){
      var t = q.value.trim().toLowerCase();
      var hit = cards.filter(function(c){ return (!pick || c.dataset.cat.split('|').indexOf(pick) > -1) && (!t || c.textContent.toLowerCase().indexOf(t) > -1); });
      var cut = !open && !pick && !t && hit.length > FIRST;
      cards.forEach(function(c){ c.hidden = true; });
      (cut ? hit.slice(0, FIRST) : hit).forEach(function(c){ c.hidden = false; });
      all.hidden = !cut; $('#noHit').hidden = hit.length > 0;
      $('#count').textContent = cut ? 'Showing ' + FIRST + ' of ' + cards.length : hit.length === 1 ? '1 piece' : hit.length + ' pieces';
    };
    chips.forEach(function(c){ c.addEventListener('click', function(){
      pick = c.dataset.cat; chips.forEach(function(o){ o.setAttribute('aria-pressed', o === c ? 'true' : 'false'); }); filter();
    }); });
    q.addEventListener('input', filter);
    all.addEventListener('click', function(){
      open = true; filter(); $('a', cards[FIRST]).focus({ preventScroll:true });
    });
    $$('[data-chapter]').forEach(function(a){ a.addEventListener('click', function(e){
      e.preventDefault(); q.value = '';
      chips.filter(function(c){ return c.dataset.cat === a.dataset.chapter; })[0].click();
      $('#archive').scrollIntoView({ block:'start' });
    }); });
    var type = new URLSearchParams(location.search).get('type');
    var wanted = type && chips.filter(function(c){ return c.dataset.cat.toLowerCase() === type.toLowerCase(); })[0];
    wanted ? wanted.click() : filter();
  }

  // ---- copy a bio
  $$('[data-copy]').forEach(function(b){
    b.addEventListener('click', function(){
      var text = $$('p', $('#' + b.dataset.copy)).map(function(p){ return p.textContent.trim(); }).join('\n\n');
      navigator.clipboard.writeText(text).then(
        function(){ b.textContent = 'Copied'; }, function(){ b.textContent = 'Your browser blocked the copy. Select the text instead.'; });
      setTimeout(function(){ b.textContent = b.dataset.label; }, 2500);
    });
  });

  // ---- talks and judging, from events.js. Entries with a [PLACEHOLDER] left in them are
  // drafts: shown and marked in the local preview, hidden everywhere else.
  var EV = window.EVENTS;
  if (!EV) return;
  var preview = /^(localhost|127\.0\.0\.1|)$/.test(location.hostname);
  function isDraft(v){ return /\[[^\]]+\]/.test(v || ''); }
  function show(v){ return v && (preview || !isDraft(v)); }
  function ready(list){ return list.filter(function(e){ return preview || !isDraft([e.date, e.kind, e.title, e.detail].join(' ')); }); }
  function put(node, text){
    node.textContent = '';
    String(text).split(/(\[[^\]]+\])/).forEach(function(t){
      if (!t) return;
      if (isDraft(t)){ var m = document.createElement('mark'); m.className = 'todo'; m.textContent = t; node.append(m); } else node.append(t);
    });
    return node;
  }
  function el(tag, cls, text){ var n = document.createElement(tag); if (cls) n.className = cls; if (text) put(n, text); return n; }
  function link(label, href, cls){
    var a = el('a', cls, label);
    if (isDraft(href)){ a.classList.add('todo'); a.title = href; return a; }
    a.href = href; if (/^https?:/.test(href)){ a.target = '_blank'; a.rel = 'noopener'; } return a;
  }
  function row(e){
    var li = el('li'), w = el('div', 'when'), b = el('div'), go = el('span', 'go');
    w.append(el('span', '', e.date), el('i', '', ', '), el('span', '', e.kind));
    b.append(el('h3', '', e.title), el('div', 'det', e.detail));
    if (e.link && show(e.link.href)) go.append(link(e.link.label, e.link.href));
    li.append(w, b, go); return li;
  }
  function next(items){ return items.filter(function(e){ return e.when === 'upcoming'; })[0]; }
  function fill(items, when, ul){
    if (!ul) return;
    items.filter(function(e){ return e.when === when; }).reverse().forEach(function(e){ ul.prepend(row(e)); });
    ul.parentElement.hidden = !ul.children.length;
  }
  function pictures(paths, box, ratio, alt){
    paths = paths.map(function(p){ return typeof p === 'string' ? { src: p, alt: alt } : p; }).filter(function(p){ return show(p.src); });
    if (!box || !paths.length) return false;
    paths.forEach(function(p){
      var i;
      if (isDraft(p.src)) i = el('div', 'photo slot', p.src.replace(/[\[\]]/g, ''));
      else { i = el('img', 'photo'); i.src = base + p.src; i.alt = p.alt; i.loading = 'lazy'; if (p.focus) i.style.objectPosition = p.focus; }
      i.style.aspectRatio = ratio; box.append(i);
    });
    box.hidden = false; return true;
  }
  var talks = ready(EV.talks), judging = ready(EV.judging), w = EV.webinar;
  $$('[data-next]').forEach(function(p){
    var e = next(p.dataset.next === 'talks' ? talks : judging);
    if (e){ put(p, 'Next: ' + e.title + ', ' + e.date + '.'); p.hidden = false; }
  });
  fill(talks, 'upcoming', $('#talksUpcoming')); fill(talks, 'past', $('#talksPast'));
  fill(judging, 'upcoming', $('#judgingUpcoming')); fill(judging, 'past', $('#judgingPast'));
  if ($('#talksHead') && next(talks)){
    $('#talksHead').textContent = 'Next talk, and talks so far';
    $('#talksPastLabel').hidden = false;
  }
  if ($('#panels')) $('#panels').hidden = !judging.length;
  if (judging.length){
    if ($('#judgingMore')) $('#judgingMore').textContent = 'Where I have judged, and what I ask';
    $$('[data-judging-link]').forEach(function(a){ a.hidden = false; });
  }
  if (pictures(EV.headshots, $('#headshots'), '4 / 5', 'Portrait of Pulin P Prabhu')){
    $('#kitBox').classList.add('split'); $('#kitHead').textContent = 'Three bios and headshots'; $('#kitLink').textContent = 'Get a bio and photos';
  }
  pictures(EV.judgingPhotos, $('#judgingPhotos'), '4 / 3', 'Pulin P Prabhu at a judging event');
  if (w && $('#webinar') && show([w.title, w.host, w.date, w.about].join(' '))){
    put($('#webinarTitle'), w.title);
    put($('#webinarAbout'), w.host + ', ' + w.date + '. ' + w.about);
    (w.points || []).forEach(function(t){ $('#webinarPoints').append(el('li', '', t)); });
    if (w.article) $('#webinarLinks').append(link('Read the written version', w.article, 'btn hot'));
    if (show(w.recording)) $('#webinarLinks').append(link('Watch the recording', w.recording, 'btn'));
    if (show(w.slides)) $('#webinarLinks').append(link('See the slides', w.slides, 'btn'));
    $('#webinar').hidden = false;
  }

  // ---- Leadership page
  var LD = EV.leadership;
  if (!LD) return;
  function whole(list, keys){ return list.filter(function(e){ return preview || !isDraft(keys.map(function(k){ return e[k]; }).join(' ')); }); }
  var base4 = ['date', 'org', 'title', 'detail'];
  var roles = whole(LD.roles, base4), evs = whole(LD.events, ['kind', 'title', 'date', 'place', 'detail', 'part', 'people']);
  if (preview || roles.length + evs.length >= 3) $$('[data-leadership-link]').forEach(function(a){ a.hidden = false; });
  if (!$('#roles')) return;
  function rows(list, id){
    list.forEach(function(e){ $('#' + id + 'List').append(row({ date:e.date, kind:e.org, title:e.title, detail:e.detail, link:e.link })); });
    $('#' + id).hidden = !list.length;
  }
  rows(roles, 'roles');
  // Several photos of one event: swipe, or use the numbered buttons.
  function reel(list, title){
    var box = el('div', 'reel'), strip = el('div', 'reel-strip'), nav = el('div', 'reel-nav');
    strip.tabIndex = 0; strip.setAttribute('role', 'group'); strip.setAttribute('aria-label', 'Photos: ' + title);
    list.forEach(function(p, i){
      var im = el('img', 'photo'), b = el('button', '', String(i + 1));
      im.src = base + p.src; im.alt = p.alt; im.loading = 'lazy'; im.style.aspectRatio = '3 / 2'; if (p.focus) im.style.objectPosition = p.focus; strip.append(im);
      b.type = 'button'; b.setAttribute('aria-label', 'Photo ' + (i + 1) + ' of ' + list.length); b.setAttribute('aria-pressed', i ? 'false' : 'true');
      b.addEventListener('click', function(){ strip.scrollTo({ left: i * strip.clientWidth, behavior: root.hasAttribute('data-still') || matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); });
      nav.append(b);
    });
    strip.addEventListener('scroll', function(){
      var at = Math.round(strip.scrollLeft / strip.clientWidth);
      $$('button', nav).forEach(function(b, i){ b.setAttribute('aria-pressed', i === at ? 'true' : 'false'); });
    }, { passive: true });
    box.append(strip); if (list.length > 1) box.append(nav); return box;
  }
  var kinds = [];
  evs.forEach(function(e){ if (kinds.indexOf(e.kind) < 0) kinds.push(e.kind); });
  kinds.forEach(function(k){
    var mine = evs.filter(function(e){ return e.kind === k; }), grid = el('div', 'event-grid' + (mine.length === 2 || mine.length === 4 ? ' two' : ''));
    mine.forEach(function(e){
      var a = el('article', 'event'), pic = el('div'), facts = el('p', 'event-facts');
      if (Array.isArray(e.photo)) a.append(reel(e.photo, e.title));
      else if (e.photo && pictures([e.photo], pic, '3 / 2', e.alt || e.title)) a.append(pic);
      put(facts, [e.date, e.place, e.people].filter(Boolean).join(', ') + '.');
      a.append(facts, el('h4', '', e.title), el('p', 'event-what', e.detail));
      if (e.part){ var m = el('p', 'event-part'); m.append(el('b', '', 'My part')); var t = el('span'); put(t, ' ' + e.part); m.append(t); a.append(m); }
      if (e.link && show(e.link.href)) a.append(link(e.link.label, e.link.href, 'more'));
      grid.append(a);
      var panel = e.more && $('#' + e.more.id);
      if (panel){
        var open = el('button', 'btn drop', e.more.label);
        open.type = 'button'; open.setAttribute('aria-expanded', 'false'); open.setAttribute('aria-controls', e.more.id);
        open.addEventListener('click', function(){
          panel.hidden = !panel.hidden; open.setAttribute('aria-expanded', panel.hidden ? 'false' : 'true');
        });
        a.append(open); grid.append(panel);
      }
    });
    $('#eventGroups').append(el('h3', 'group-name', k), grid);
  });
  $('#events').hidden = !evs.length;
})();
