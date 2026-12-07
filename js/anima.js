// Animações ao rolar a página (desligadas para quem pede "reduzir movimento").
(function () {
  'use strict';
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  document.documentElement.classList.add('anima');

  // título da abertura: uma palavra de cada vez
  document.querySelectorAll('.js-palavras').forEach(function (h) {
    var palavras = h.textContent.trim().split(/\s+/);
    h.setAttribute('aria-label', h.textContent.trim());
    h.innerHTML = palavras.map(function (p, i) { return '<span class="p" aria-hidden="true" style="--i:' + i + '">' + p + '</span>'; }).join(' ');
  });
  document.querySelectorAll('.chips li').forEach(function (li, i) { li.style.setProperty('--i', i); });

  // perguntas: três pontinhos de "digitando" antes da resposta
  document.querySelectorAll('.duvidas details p').forEach(function (p) {
    var d = document.createElement('span'); d.className = 'digitando'; d.setAttribute('aria-hidden', 'true'); d.innerHTML = '<i></i><i></i><i></i>';
    p.parentNode.insertBefore(d, p);
  });

  // o que surge ao rolar (itens de uma mesma lista entram um depois do outro)
  var grupos = ['.secao h2', '.clientes__cab p', '.beneficios__cab p', '.recurso__lead', '.zap__lead',
    '.dores__lista > li', '.trilho > .card', '.lista-ok > li', '.painel', '.linha-tempo > li', '.zap__extra > div',
    '.tabela tbody tr', '.seguranca__lista > li', '.passos__lista > li', '.duvidas__lista > details', '.contato h2', '.contato p', '.contato .botao'];
  var vistos = [];
  grupos.forEach(function (sel) {
    var porPai = new Map();
    document.querySelectorAll(sel).forEach(function (el) {
      var n = porPai.get(el.parentNode) || 0; porPai.set(el.parentNode, n + 1);
      el.classList.add('surge'); el.style.setProperty('--i', Math.min(n, 6)); vistos.push(el);
    });
  });
  document.querySelectorAll('.linha-tempo, .mini--caixa').forEach(function (el) { vistos.push(el); });

  // valor em reais que conta até o total
  function contar(el) {
    var alvo = parseFloat(el.textContent.replace(/[^\d,]/g, '').replace(',', '.'));
    if (!alvo) return;
    var t0 = null, dur = 1400;
    function passo(t) {
      if (!t0) t0 = t;
      var k = Math.min(1, (t - t0) / dur), v = alvo * (1 - Math.pow(1 - k, 3));
      el.textContent = 'R$ ' + v.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
      if (k < 1) requestAnimationFrame(passo);
    }
    requestAnimationFrame(passo);
  }

  var obs = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('visto');
      var total = e.target.querySelector && e.target.querySelector('.painel__total');
      if (total) contar(total);
      obs.unobserve(e.target);
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
  vistos.forEach(function (el) { obs.observe(el); });
})();
