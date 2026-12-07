(function () {
  'use strict';
  var cfg = window.FIOB_CONFIG || {};

  // WhatsApp: todos os botões "Quero o Fiob" usam o número do config.js
  var numero = String(cfg.whatsapp || '').replace(/\D/g, '');
  if (numero) {
    var url = 'https://wa.me/' + numero + '?text=' + encodeURIComponent(cfg.mensagem || '');
    document.querySelectorAll('.js-whats').forEach(function (a) {
      a.href = url; a.target = '_blank'; a.rel = 'noopener';
    });
  } else {
    // sem número: os botões levam ao fim da página e um aviso aparece lá
    var aviso = document.querySelector('.contato__aviso');
    if (aviso) aviso.hidden = false;
  }

  // Instagram: só aparece se estiver preenchido
  var insta = String(cfg.instagram || '').replace(/^@/, '').trim();
  document.querySelectorAll('.js-insta').forEach(function (a) {
    if (!insta) return;
    a.href = 'https://instagram.com/' + insta; a.target = '_blank'; a.rel = 'noopener'; a.hidden = false;
  });

  // Topo ganha uma linha ao rolar; botão fixo aparece depois da abertura (celular)
  var topo = document.getElementById('topo');
  var fixo = document.querySelector('.whats-fixo');
  var contato = document.getElementById('contato');
  function aoRolar() {
    var y = window.scrollY;
    topo.classList.toggle('rolou', y > 10);
    if (fixo) {
      var r = contato.getBoundingClientRect();
      var noContato = r.top < window.innerHeight && r.bottom > 0;
      fixo.classList.toggle('visivel', y > window.innerHeight * 0.7 && !noContato);
    }
  }
  window.addEventListener('scroll', aoRolar, { passive: true });
  aoRolar();

  // Sites: vitrine giratória (o do meio de frente, os dos lados virados, como numa arara de roupas)
  var vitrine = document.querySelector('.vitrine');
  var palco = document.querySelector('.palco');
  var pontos = document.querySelector('.pontos');
  var calmo = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var atual = 0, timer = null, pausado = false;

  function visiveis() { return Array.prototype.filter.call(vitrine.querySelectorAll('.caso'), function (c) { return !c.hidden; }); }

  function desenhar() {
    var itens = visiveis(), n = itens.length;
    if (!n) return;
    atual = ((atual % n) + n) % n;
    itens.forEach(function (c, k) {
      var d = k - atual;
      if (d > n / 2) d -= n;
      if (d < -n / 2) d += n;
      if (n === 2 && d === -1) d = 1;
      var w = c.offsetWidth, ad = Math.abs(d), lado = d < 0 ? -1 : 1;
      var x = ad === 0 ? 0 : lado * (ad === 1 ? w * 0.74 : w * 1.3);
      var giro = ad === 0 ? 0 : -lado * (ad === 1 ? 38 : 50);
      c.style.transform = 'translateX(' + x + 'px) translateZ(' + (-ad * 170) + 'px) rotateY(' + giro + 'deg)';
      c.style.zIndex = String(10 - ad);
      c.classList.toggle('ativo', ad === 0);
      c.classList.toggle('longe', ad > 2);
      c.setAttribute('aria-hidden', String(ad !== 0));
      var link = c.querySelector('a');
      if (ad === 0) link.removeAttribute('tabindex'); else link.setAttribute('tabindex', '-1');
    });
    Array.prototype.forEach.call(pontos.children, function (p, k) { p.setAttribute('aria-current', String(k === atual)); });
  }

  function montarPontos() {
    pontos.innerHTML = '';
    visiveis().forEach(function (c, k) {
      var b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-label', 'Ver ' + c.querySelector('h3').textContent);
      b.addEventListener('click', function () { ir(k); });
      pontos.appendChild(b);
    });
  }

  function ir(k) { atual = k; desenhar(); reiniciar(); }
  function passar(dir) { ir(atual + dir); }

  function reiniciar() {
    clearInterval(timer);
    if (calmo || visiveis().length < 2) return;
    timer = setInterval(function () { if (!pausado && !document.hidden) { atual += 1; desenhar(); } }, 3800);
  }

  document.querySelector('.js-vit-ant').addEventListener('click', function () { passar(-1); });
  document.querySelector('.js-vit-prox').addEventListener('click', function () { passar(1); });

  // clicar num site dos lados traz ele para o meio (só o do meio abre o link)
  vitrine.addEventListener('click', function (e) {
    var c = e.target.closest('.caso');
    if (!c || c.classList.contains('ativo')) return;
    e.preventDefault();
    ir(visiveis().indexOf(c));
  });

  // arrastar com o dedo ou o mouse
  var inicioX = null;
  vitrine.addEventListener('pointerdown', function (e) { inicioX = e.clientX; });
  vitrine.addEventListener('pointerup', function (e) {
    if (inicioX === null) return;
    var dx = e.clientX - inicioX; inicioX = null;
    if (Math.abs(dx) > 45) { passar(dx < 0 ? 1 : -1); vitrine.addEventListener('click', function bloquear(ev) { ev.preventDefault(); ev.stopPropagation(); }, { capture: true, once: true }); }
  });

  // teclado: setas do teclado quando a vitrine está em foco
  palco.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { passar(1); e.preventDefault(); }
    if (e.key === 'ArrowLeft') { passar(-1); e.preventDefault(); }
  });

  // para de girar enquanto a pessoa está olhando com o mouse ou o foco
  palco.addEventListener('mouseenter', function () { pausado = true; });
  palco.addEventListener('mouseleave', function () { pausado = false; });
  palco.addEventListener('focusin', function () { pausado = true; });
  palco.addEventListener('focusout', function () { pausado = false; });

  // celular ou computador
  var botoes = document.querySelectorAll('.alternar__b');
  botoes.forEach(function (b) {
    b.addEventListener('click', function () {
      var modo = b.dataset.modo;
      botoes.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      vitrine.dataset.modo = modo;
      vitrine.querySelectorAll('img').forEach(function (img) {
        img.src = img.dataset[modo];
        if (modo === 'computador') { img.width = 1280; img.height = 800; } else { img.width = 600; img.height = 1299; }
      });
      desenhar();
    });
  });

  // filtrar por tipo de negócio
  var filtros = document.querySelectorAll('.filtro');
  filtros.forEach(function (f) {
    f.addEventListener('click', function () {
      var tipo = f.dataset.tipo;
      filtros.forEach(function (x) { x.setAttribute('aria-pressed', String(x === f)); });
      vitrine.querySelectorAll('.caso').forEach(function (c) {
        c.hidden = tipo !== 'todos' && c.dataset.tipo !== tipo;
        c.style.transform = '';
      });
      atual = 0; montarPontos(); desenhar(); reiniciar();
    });
  });

  window.addEventListener('resize', desenhar);
  montarPontos(); desenhar(); reiniciar();

  // Benefícios: setas para passar os cartões
  var trilho = document.querySelector('.trilho');
  var ant = document.querySelector('.js-ant');
  var prox = document.querySelector('.js-prox');
  function passo() { var c = trilho.querySelector('.card'); return c ? c.getBoundingClientRect().width + 20 : 300; }
  function atualizar() {
    ant.disabled = trilho.scrollLeft < 8;
    prox.disabled = trilho.scrollLeft + trilho.clientWidth >= trilho.scrollWidth - 8;
  }
  ant.addEventListener('click', function () { trilho.scrollBy({ left: -passo(), behavior: 'smooth' }); });
  prox.addEventListener('click', function () { trilho.scrollBy({ left: passo(), behavior: 'smooth' }); });
  trilho.addEventListener('scroll', atualizar, { passive: true });
  window.addEventListener('resize', atualizar);
  atualizar();
})();

// Vídeo do painel: parado (com controles) para quem pede menos movimento
(function () {
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('.js-video').forEach(function (v) { v.removeAttribute('autoplay'); v.pause(); v.controls = true; });
})();
