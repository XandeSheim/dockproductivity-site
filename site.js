// Dockelo: entrada das seções, tela que troca com o texto e aba ativa no menu.
(function () {
  var d = document;
  var raiz = d.currentScript ? d.currentScript.src.replace(/site\.js.*$/, '') : '';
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

  // Vídeo do topo: entra por cima da imagem quando está pronto e para fora da tela.
  // Com menos movimento ou economia de dados, só toca se a pessoa clicar no botão.
  var video = d.getElementById('video-topo');
  var botao = d.getElementById('botao-topo');
  if (video && botao) {
    var rede = navigator.connection;
    var quer = !matchMedia('(prefers-reduced-motion: reduce)').matches && !(rede && rede.saveData);
    var visivel = false;
    var fontes = matchMedia('(max-width: 700px)').matches
      ? [['img/promo-960.mp4', 'video/mp4']]
      : [['img/promo.webm', 'video/webm; codecs="av01.0.09M.08"'], ['img/promo.mp4', 'video/mp4']];
    fontes.forEach(function (f) {
      var s = d.createElement('source');
      s.src = raiz + f[0]; s.type = f[1];
      video.appendChild(s);
    });
    video.muted = true;
    var toca = function () {
      if (quer && visivel) {
        var p = video.play();
        if (p) p.catch(function () {});
      } else video.pause();
    };
    video.addEventListener('playing', function () { video.classList.add('toca'); });
    botao.hidden = quer;
    botao.addEventListener('click', function () {
      quer = !quer;
      botao.classList.toggle('on', quer);
      toca();
    });
    new IntersectionObserver(function (itens) {
      visivel = itens[itens.length - 1].isIntersecting;
      toca();
    }).observe(video);
  }
})();
