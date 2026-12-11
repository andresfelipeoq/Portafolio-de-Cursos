(function () {
  'use strict';
  document.documentElement.classList.add('js');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var B = 'https://andresfelipeoq.github.io/';

  var CATS = {
    soft: { name: 'Software y redes', d: 'Curso que explica los fundamentos y la práctica del tema. Combina teoría clara con ejemplos aplicados. Se abre en una pestaña nueva.', items: [ ['Sodevweb', B + 'sodevweb/'],
      ['Arquitectura y Gestión del Software', B + 'Arquitectura-y-Gestion-del-Software/'],
      ['Ingeniería de Software 2027', B + 'Ingenieria-software-2027/'],
      ['Ingeniería de Software 2028', B + 'Ingenieria-software-2028/'],
      ['Programación y Desarrollo', B + 'Programacion-y-Desarrollo/'],
      ['Programación Creativa', B + 'Programacion-Creativa/'],
      ['Fundamentos de Redes', B + 'Fundamentos-de-Redes/'],
      ['Infraestructura y Redes', B + 'Infraestructura-y-Redes/'],
      ['Tecnología Digital', B + 'Tecnologia-Digital/'],
      ['Emprendimiento Digital', B + 'Emprendimiento-Digital/'],
      ['Startups Digitales', B + 'Startups-Digitales/'],
      ['Ética Digital', B + 'Etica-Digital/']] },
    web: { name: 'Web', d: 'Curso de la ruta de desarrollo web. Explica conceptos, buenas prácticas y ejercicios pensados para construir soluciones reales. Se abre en una pestaña nueva.', items: [
      ['Análisis y Diseño de Soluciones Web', B + 'Analisis-Diseno-Soluciones-Web/'],
      ['Diseño y Maquetación Web', B + 'Diseno-y-Maquetacion-Web/'],
      ['Programación Web Creativa', B + 'Programacion-Web-Creativa/'],
      ['Bases de Datos para Programación Web', B + 'Bases-de-datos-para-programacion-web/'],
      ['Gestión de Contenido Web I y II', B + 'Gestion-de-Contenido-Web-I-y-II/'],
      ['Seguridad en Aplicaciones Web', B + 'Seguridad-en-aplicaciones-web/'],
      ['Introducción a la IA para la Web', B + 'Introduccion-Inteligencia-Artificial-para-la-Web-/']] },
    mov: { name: 'Móvil', d: 'Curso de la ruta de aplicaciones móviles. Presenta los temas paso a paso, con enfoque práctico y pensando en pantallas pequeñas. Se abre en una pestaña nueva.', items: [
      ['Análisis y Diseño de Soluciones Móviles', B + 'Analisis-y-Diseno-de-Soluciones-Moviles/'],
      ['Arquitectura de Aplicaciones Móviles', B + 'Arquitectura-de-Aplicaciones-Moviles/'],
      ['Diseño Móvil', B + 'Diseno-Movil/'],
      ['Programación Móvil I', B + 'Programacion-Movil-I/'],
      ['Bases de Datos para Programación Móvil', B + 'Bases-de-Datos-para-Programacion-Movil/'],
      ['Seguridad en Aplicaciones Móviles', B + 'Seguridad-en-Aplicaciones-Moviles/'],
      ['Introducción a la IA para Móviles', B + 'Introduccion-IA-para-Moviles-/']] },
    dat: { name: 'Datos e IA', d: 'Curso de la ruta de datos e inteligencia artificial. Explica cómo se almacena, procesa y analiza la información para tomar decisiones. Se abre en una pestaña nueva.', items: [
      ['Fundamentos de Almacenamiento de Información', B + 'Fundamentos-de-Almacenamiento-de-informaci-n/'],
      ['Extracción, Transformación y Carga de Datos (ETL)', B + 'Extraccion-Transformacion-y-Carga-de-Datos-ETL-/'],
      ['Big Data', B + 'Big-Data/'],
      ['Visualización de Datos', B + 'Visualizacion-de-Datos/'],
      ['Inteligencia Artificial y Datos', B + 'Inteligencia-Artificial-y-Datos/']] },
    vid: { name: 'Videojuegos', d: 'Curso de la ruta de videojuegos. Recorre el diseño, la estructura y el desarrollo de un juego con ejemplos prácticos. Se abre en una pestaña nueva.', items: [
      ['Análisis y Diseño de Soluciones para Videojuegos', B + 'Analisis-y-Diseno-de-Soluciones-para-Videojuegos/'],
      ['Diseño Creativo de Videojuegos', B + 'Diseno-creativo-de-videojuegos/'],
      ['Arquitectura de Videojuegos', B + 'Arquitectura-de-videojuegos/'],
      ['Desarrollo de Videojuegos', B + 'Desarrollo-de-videojuegos-/'],
      ['Bases de Datos para Videojuegos', B + 'Bases-de-datos-para-videojuegos/']] }
  };
  var YT = 'https://www.youtube.com/@TecnicosUdeCaldas';

  /* ---------- Tarjetas de cursos ---------- */
  var total = 0;
  Object.keys(CATS).forEach(function (k) {
    var grid = $('#grid-' + k), c = CATS[k];
    c.items.forEach(function (it) {
      total++;
      var card = document.createElement('article');
      card.className = 'card';
      card.dataset.cat = k;
      card.dataset.name = it[0].toLowerCase();
      var h = document.createElement('h4'); h.textContent = it[0];
      var p = document.createElement('p'); p.textContent = c.d;
      var a = document.createElement('a');
      a.className = 'btn'; a.href = it[1]; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.textContent = 'Abrir curso';
      card.appendChild(h); card.appendChild(p); card.appendChild(a);
      grid.appendChild(card);
    });
  });
  $('#cCursos').setAttribute('data-count', total);

  /* ---------- Inclinación 3D y brillo ---------- */
  $$('.card').forEach(function (card) {
    card.addEventListener('mousemove', function (e) {
      if (reduce) return;
      var r = card.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      card.style.setProperty('--ry', ((x - 0.5) * 10).toFixed(2) + 'deg');
      card.style.setProperty('--rx', ((0.5 - y) * 10).toFixed(2) + 'deg');
      card.style.setProperty('--mx', (x * 100) + '%');
      card.style.setProperty('--my', (y * 100) + '%');
    });
    card.addEventListener('mouseleave', function () { card.style.setProperty('--rx', '0deg'); card.style.setProperty('--ry', '0deg'); });
  });

  /* ---------- Buscador y filtros ---------- */
  var filter = 'all', q = $('#q');
  function applyFilter() {
    var t = q.value.trim().toLowerCase(), shown = 0;
    $$('.card').forEach(function (c) {
      var ok = (filter === 'all' || c.dataset.cat === filter) && c.dataset.name.indexOf(t) !== -1;
      c.hidden = !ok; if (ok) shown++;
    });
    $$('section[data-cat]').forEach(function (s) {
      s.querySelector('.grid').parentNode.querySelectorAll('.demo').forEach(function (d) { d.hidden = !(filter === 'all' || s.dataset.cat === filter) || t !== ''; });
      var any = $$('.card', s).some(function (c) { return !c.hidden; });
      s.hidden = !any;
    });
    $('#empty').hidden = shown !== 0;
  }
  q.addEventListener('input', applyFilter);
  $('#filters').addEventListener('click', function (e) {
    var b = e.target.closest('.chip'); if (!b) return;
    $$('#filters .chip').forEach(function (x) { x.classList.toggle('on', x === b); });
    filter = b.dataset.f; applyFilter();
  });

  /* ---------- Menú móvil ---------- */
  var menuBtn = $('#menuBtn'), nav = $('#nav');
  menuBtn.addEventListener('click', function () {
    var o = nav.classList.toggle('open');
    menuBtn.classList.toggle('open', o); menuBtn.setAttribute('aria-expanded', o);
  });
  nav.addEventListener('click', function (e) { if (e.target.tagName === 'A') { nav.classList.remove('open'); menuBtn.classList.remove('open'); menuBtn.setAttribute('aria-expanded', false); } });

  /* ---------- Progreso, volver arriba ---------- */
  var bar = $('#progress'), toTop = $('#toTop');
  function onScroll() {
    var h = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (h > 0 ? window.scrollY / h * 100 : 0) + '%';
    toTop.classList.toggle('show', window.scrollY > 500);
  }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  toTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); });

  /* ---------- Aparición y contadores ---------- */
  function count(el) {
    var end = +el.getAttribute('data-count'), n = 0, step = Math.max(1, Math.ceil(end / 40));
    if (reduce) { el.textContent = end; return; }
    var iv = setInterval(function () { n = Math.min(end, n + step); el.textContent = n; if (n >= end) clearInterval(iv); }, 35);
  }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.08 });
    $$('.reveal').forEach(function (el) { io.observe(el); });
    var io2 = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { count(e.target); io2.unobserve(e.target); } });
    });
    $$('[data-count]').forEach(function (el) { io2.observe(el); });
  } else {
    $$('.reveal').forEach(function (el) { el.classList.add('in'); });
    $$('[data-count]').forEach(function (el) { el.textContent = el.getAttribute('data-count'); });
  }

  /* ---------- Máquina de escribir ---------- */
  var phrases = ['Ingeniero de Software', 'Docente universitario', 'Cursos, libro y manuales', 'Cofundador de Sodevweb'];
  var typed = $('#typed'), pi = 0, ci = 0, del = false;
  if (reduce) { typed.textContent = phrases.join(' / '); }
  else (function tick() {
    var w = phrases[pi];
    ci += del ? -1 : 1; typed.textContent = w.slice(0, ci);
    var d = del ? 35 : 80;
    if (!del && ci === w.length) { del = true; d = 1400; }
    else if (del && ci === 0) { del = false; pi = (pi + 1) % phrases.length; d = 400; }
    setTimeout(tick, d);
  })();

  /* ---------- Partículas ---------- */
  var cv = $('#bg'), cx = cv.getContext('2d'), W, H, pts = [], mouse = { x: -999, y: -999 };
  function size() { W = cv.width = window.innerWidth; H = cv.height = window.innerHeight; }
  size(); window.addEventListener('resize', size);
  window.addEventListener('mousemove', function (e) { mouse.x = e.clientX; mouse.y = e.clientY; });
  for (var i = 0; i < 70; i++) pts.push({ x: Math.random() * innerWidth, y: Math.random() * innerHeight, vx: (Math.random() - 0.5) * 0.5, vy: (Math.random() - 0.5) * 0.5 });
  function draw() {
    cx.clearRect(0, 0, W, H);
    pts.forEach(function (p, i) {
      if (!reduce) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1;
        var dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.sqrt(dx * dx + dy * dy);
        if (d < 120 && d > 0) { p.x += dx / d * 1.5; p.y += dy / d * 1.5; }
      }
      cx.fillStyle = 'rgba(56,189,248,.8)'; cx.beginPath(); cx.arc(p.x, p.y, 1.8, 0, 6.283); cx.fill();
      for (var j = i + 1; j < pts.length; j++) {
        var q2 = pts[j], ax = p.x - q2.x, ay = p.y - q2.y, dd = Math.sqrt(ax * ax + ay * ay);
        if (dd < 120) { cx.strokeStyle = 'rgba(56,189,248,' + (0.25 * (1 - dd / 120)) + ')'; cx.beginPath(); cx.moveTo(p.x, p.y); cx.lineTo(q2.x, q2.y); cx.stroke(); }
      }
    });
    if (!reduce) requestAnimationFrame(draw);
  }
  draw();

  /* ---------- Simulador de paquete ---------- */
  var pkt = $('#pkt'), log = $('#netLog'), netBtn = $('#netBtn');
  var steps = [[33, 'El router recibe el paquete y lee la dirección de destino.'], [66, 'El servidor DNS traduce el nombre en una dirección IP.'], [100, 'El servidor web recibe la solicitud y prepara la respuesta.']];
  netBtn.addEventListener('click', function () {
    netBtn.disabled = true; log.innerHTML = ''; pkt.style.transition = 'none'; pkt.style.left = '0%';
    void pkt.offsetWidth; pkt.style.transition = '';
    var li = document.createElement('li'); li.textContent = 'El cliente envía el paquete.'; log.appendChild(li);
    steps.forEach(function (s, i) {
      setTimeout(function () {
        pkt.style.left = s[0] + '%';
        var l = document.createElement('li'); l.textContent = s[1]; log.appendChild(l);
        if (i === steps.length - 1) netBtn.disabled = false;
      }, (i + 1) * (reduce ? 100 : 1100));
    });
  });

  /* ---------- Editor de botón ---------- */
  var bBtn = $('#bBtn'), bOut = $('#bOut');
  function btnUpdate() {
    var c = $('#bColor').value, r = $('#bRad').value, p = $('#bPad').value;
    bBtn.style.background = c; bBtn.style.borderRadius = r + 'px'; bBtn.style.padding = p + 'px ' + (p * 2) + 'px';
    bBtn.style.color = '#001018'; bBtn.style.border = '0'; bBtn.style.fontWeight = '700'; bBtn.style.cursor = 'pointer';
    bOut.textContent = '.boton {\n  background: ' + c + ';\n  border-radius: ' + r + 'px;\n  padding: ' + p + 'px ' + (p * 2) + 'px;\n}';
  }
  ['#bColor', '#bRad', '#bPad'].forEach(function (s) { $(s).addEventListener('input', btnUpdate); });
  btnUpdate();

  /* ---------- Maqueta de celular ---------- */
  var screens = [
    '<h5>Bienvenido</h5><div class="row">Hola, esta es la pantalla de inicio.</div><div class="row">Aquí van los accesos principales.</div>',
    '<h5>Mis tareas</h5><div class="row">Estudiar HTML</div><div class="row">Practicar CSS</div><div class="row">Probar JavaScript</div>',
    '<div class="avatar"></div><h5>Perfil</h5><div class="row">Nombre de usuario</div><div class="row">Ajustes de la cuenta</div>'];
  var ps = $('#phoneScreen');
  function showScreen(n) { ps.innerHTML = screens[n]; }
  showScreen(0);
  $('#phoneTabs').addEventListener('click', function (e) {
    var b = e.target.closest('.chip'); if (!b) return;
    $$('#phoneTabs .chip').forEach(function (x) { x.classList.toggle('on', x === b); });
    showScreen(+b.dataset.s);
  });

  /* ---------- Gráfico de barras ---------- */
  var chart = $('#chart'), labels = ['A', 'B', 'C', 'D', 'E', 'F'], vals = [];
  function rnd() { vals = labels.map(function () { return 10 + Math.floor(Math.random() * 90); }); }
  function renderChart(sorted) {
    var idx = vals.map(function (v, i) { return i; });
    if (sorted) idx.sort(function (a, b) { return vals[b] - vals[a]; });
    if (!chart.children.length) idx.forEach(function () { chart.appendChild(document.createElement('div')); });
    idx.forEach(function (i, pos) {
      var d = chart.children[pos]; d.className = 'bar'; d.style.height = vals[i] * 1.8 + 'px';
      d.innerHTML = '<b>' + vals[i] + '</b><i>' + labels[i] + '</i>';
    });
  }
  rnd(); renderChart(false);
  $('#chSort').addEventListener('click', function () { renderChart(true); });
  $('#chRand').addEventListener('click', function () { rnd(); renderChart(false); });

  /* ---------- Minijuego ---------- */
  var g = $('#game'), gx = g.getContext('2d'), px = 140, dir = 0, score = 0, lives = 3, blocks = [], tt = 0;
  var gs = $('#gScore'), gl = $('#gLives');
  function reset() { score = 0; lives = 3; blocks = []; gs.textContent = 0; gl.textContent = 3; }
  function loop() {
    tt++;
    px = Math.max(0, Math.min(g.width - 40, px + dir * 5));
    if (tt % 35 === 0) blocks.push({ x: Math.random() * (g.width - 16), y: -16 });
    gx.fillStyle = '#000'; gx.fillRect(0, 0, g.width, g.height);
    gx.fillStyle = '#38bdf8'; gx.fillRect(px, g.height - 14, 40, 10);
    for (var i = blocks.length - 1; i >= 0; i--) {
      var b = blocks[i]; b.y += 2.2 + score * 0.04;
      gx.fillStyle = '#fff'; gx.fillRect(b.x, b.y, 16, 16);
      if (b.y + 16 >= g.height - 14 && b.x + 16 > px && b.x < px + 40) { blocks.splice(i, 1); score++; gs.textContent = score; }
      else if (b.y > g.height) { blocks.splice(i, 1); lives--; gl.textContent = lives; if (lives <= 0) reset(); }
    }
    requestAnimationFrame(loop);
  }
  loop();
  window.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') { dir = -1; if (document.activeElement === document.body) e.preventDefault(); }
    if (e.key === 'ArrowRight') { dir = 1; if (document.activeElement === document.body) e.preventDefault(); }
  });
  window.addEventListener('keyup', function (e) { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') dir = 0; });
  [['#gL', -1], ['#gR', 1]].forEach(function (a) {
    var el = $(a[0]);
    el.addEventListener('pointerdown', function () { dir = a[1]; });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (ev) { el.addEventListener(ev, function () { dir = 0; }); });
  });
  g.addEventListener('pointermove', function (e) {
    if (e.buttons === 0 && e.pointerType === 'mouse') return;
    var r = g.getBoundingClientRect(); px = (e.clientX - r.left) / r.width * g.width - 20;
  });

  /* ---------- Terminal ---------- */
  var out = $('#termOut'), inp = $('#termIn'), term = $('#term');
  function say(t, cls) { var d = document.createElement('div'); d.className = cls || 'out'; d.textContent = t; out.appendChild(d); term.scrollTop = term.scrollHeight; }
  var cmds = {
    'ayuda': function () { say('Comandos: ayuda, cursos, libros, youtube, sobre-mi, limpiar'); },
    'cursos': function () { Object.keys(CATS).forEach(function (k) { say(CATS[k].name + ': ' + CATS[k].items.length + ' cursos'); }); say('Total: ' + total + ' cursos'); },
    'libros': function () { say('Libro: Nueva Nación VI: Crónica de un gobierno improbable'); say('Manuales: Software, Frontend, Backend, Datos y Marketing Digital Estratégico'); say('Todos están en Amazon, al final de la página.'); },
    'youtube': function () { say('Abriendo ' + YT); window.open(YT, '_blank', 'noopener,noreferrer'); },
    'sobre-mi': function () { say('Andrés Felipe Osorio Quintero, Ingeniero de Software y docente universitario. Cofundador de Sodevweb.'); },
    'limpiar': function () { out.innerHTML = ''; }
  };
  say('Bienvenido. Escribe "ayuda" para ver los comandos.');
  inp.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter') return;
    var c = inp.value.trim().toLowerCase(); inp.value = '';
    if (!c) return;
    say('> ' + c, 'cmd');
    if (cmds[c]) cmds[c](); else say('Comando no reconocido. Escribe "ayuda".');
  });
  term.addEventListener('click', function () { inp.focus(); });
})();
