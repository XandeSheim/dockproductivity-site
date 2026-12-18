// Dockelo: entrada das seções, tela que troca com o texto e aba ativa no menu.
(function () {
  var d = document;
  d.documentElement.classList.add('js');
  if (!('IntersectionObserver' in window)) {
    d.querySelectorAll('.revela').forEach(function (el) { el.classList.add('in'); });
    return;
  }

  // Seções aparecem ao entrar na tela
  var ver = new IntersectionObserver(function (itens) {
    itens.forEach(function (it) {
      if (it.isIntersecting) { it.target.classList.add('in'); ver.unobserve(it.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  d.querySelectorAll('.revela').forEach(function (el) { ver.observe(el); });

  // Camadas: o capítulo no meio da tela escolhe a imagem do palco
  var caps = d.querySelectorAll('.cap');
  var imgs = d.querySelectorAll('.palco-tela img');
  var pontos = d.querySelectorAll('.palco-pontos i');
  function mostra(i) {
    caps.forEach(function (c, k) { c.classList.toggle('on', k === i); });
    imgs.forEach(function (c, k) { c.classList.toggle('on', k === i); });
    pontos.forEach(function (c, k) { c.classList.toggle('on', k === i); });
  }
  var meio = new IntersectionObserver(function (itens) {
    itens.forEach(function (it) {
      if (it.isIntersecting) mostra(+it.target.getAttribute('data-i'));
    });
  }, { rootMargin: '-45% 0px -45% 0px' });
  caps.forEach(function (c) { meio.observe(c); });
  // As imagens do palco carregam junto, para a troca não piscar
  imgs.forEach(function (im) { im.loading = 'eager'; });

  // Aba do menu da seção atual
  var abas = d.querySelectorAll('.abas a');
  var secs = [];
  abas.forEach(function (a) {
    var h = a.getAttribute('href');
    if (h.charAt(0) !== '#') return;
    var s = d.querySelector(h);
    if (s) secs.push([s, a]);
  });
  var aba = new IntersectionObserver(function (itens) {
    itens.forEach(function (it) {
      if (!it.isIntersecting) return;
      abas.forEach(function (a) { a.classList.remove('on'); });
      secs.forEach(function (p) { if (p[0] === it.target) p[1].classList.add('on'); });
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  secs.forEach(function (p) { aba.observe(p[0]); });
})();
