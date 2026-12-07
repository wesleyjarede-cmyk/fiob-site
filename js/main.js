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

  // Clientes: alternar entre celular e computador
  var vitrine = document.querySelector('.vitrine');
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
    });
  });

  // Sites: filtrar por tipo de negócio
  var filtros = document.querySelectorAll('.filtro');
  filtros.forEach(function (f) {
    f.addEventListener('click', function () {
      var tipo = f.dataset.tipo;
      filtros.forEach(function (x) { x.setAttribute('aria-pressed', String(x === f)); });
      vitrine.querySelectorAll('.caso').forEach(function (c) {
        c.hidden = tipo !== 'todos' && c.dataset.tipo !== tipo;
      });
    });
  });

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
