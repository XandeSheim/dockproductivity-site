// Busca do blog: roda no navegador. O índice da língua só baixa quando a pessoa toca no campo.
(function (raiz) {
  var CJK = /[\u3400-\u9fff]/;
  function limpa(s) {
    return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  }
  // Troca expressões que querem dizer o mesmo ("barra superior" vira "barra do topo")
  function troca(s, frases) {
    frases.forEach(function (f) {
      f[0].forEach(function (de) {
        if (CJK.test(de)) s = s.split(de).join(f[1]);
        else s = (' ' + s + ' ').split(' ' + de + ' ').join(' ' + f[1] + ' ').trim();
      });
    });
    return s;
  }
  // Distância de digitação: troca, falta, sobra ou inversão de letras
  function dist(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return 9;
    var x = [], y = [], z, i, j;
    for (j = 0; j <= b.length; j++) y[j] = j;
    for (i = 1; i <= a.length; i++) {
      z = [i];
      for (j = 1; j <= b.length; j++) {
        z[j] = Math.min(y[j] + 1, z[j - 1] + 1, y[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) z[j] = Math.min(z[j], x[j - 2] + 1);
      }
      x = y; y = z;
    }
    return y[b.length];
  }
  // Mesma palavra com final diferente: ocultar, oculta, ocultando
  function parecida(a, b) {
    if (a === b) return 1;
    if (a.length < 3 || b.length < 3) return 0;
    if (b.indexOf(a) === 0) return b.length - a.length < 4 ? .9 : .7;
    var n = 0; while (n < a.length && a[n] === b[n]) n++;
    return n >= Math.max(4, a.length - 2) && b.length - n < 4 ? .75 : 0;
  }

  function prepara(d) {
    var asia = d.m.some(function (m) { return CJK.test(m[1]); });
    var palavras = {}, dicio = [];
    function campo(s) {
      s = troca(limpa(s), d.frases);
      if (asia) return s;
      var o = {}; s.split(' ').forEach(function (p) { o[p] = 1; palavras[p] = 1; }); return o;
    }
    var mats = d.m.map(function (m) { return campo(m[1] + ' ' + m[2]); });
    var tre = d.p.map(function (p) { return { m: p[0], id: p[1], sec: p[2], txt: p[3], t: campo(p[3]), s: campo(p[2]), a: mats[p[0]], f: 1 / (1 + p[3].length / (asia ? 160 : 420)) }; });
    if (asia) {
      d.sin.forEach(function (g) { dicio = dicio.concat(g); });
      d.frases.forEach(function (f) { if (f[1]) dicio.push(f[1]); });
      d.m.forEach(function (m) { dicio = dicio.concat(limpa(m[2]).split(' ')); });
      dicio.sort(function (a, b) { return b.length - a.length; });
    }
    palavras = Object.keys(palavras);

    function termos(q) {
      var s = troca(limpa(q), d.frases), todos = s.split(' ').filter(Boolean);
      var bons = todos.filter(function (p) { return d.para.indexOf(p) < 0; });
      if (!asia) return bons.length ? bons : todos;
      var r = [];
      (bons.length ? bons : todos).forEach(function (p) {
        if (!CJK.test(p)) { r.push(p); return; }
        dicio.forEach(function (w) { if (CJK.test(w) && p.indexOf(w) >= 0) { r.push(w); p = p.split(w).join(' '); } });
        p.split(' ').forEach(function (x) {
          if (x.length === 1 && !r.length) r.push(x);
          for (var i = 0; i + 1 < x.length; i++) r.push(x.slice(i, i + 2));
        });
      });
      return r.filter(function (x, i) { return r.indexOf(x) === i; });
    }
    // Para cada termo, as palavras do blog que servem e quanto cada uma vale
    function alvos(t) {
      var o = {}, iguais = [t];
      d.sin.forEach(function (g) { if (g.indexOf(t) >= 0) iguais = iguais.concat(g); });
      if (asia) { iguais.forEach(function (w, i) { o[w] = i ? Math.max(o[w] || 0, .65) : 1; }); return o; }
      function junta() {
        iguais.forEach(function (w, i) {
          palavras.forEach(function (p) { var v = parecida(w, p) * (i ? .65 : 1); if (v > (o[p] || 0)) o[p] = v; });
        });
      }
      junta();
      if (!Object.keys(o).length && t.length > 3) {
        var max = t.length > 8 ? 2 : 1, melhor = [];
        palavras.concat.apply(palavras, d.sin).forEach(function (p) {
          if (p.length > 3 && d.para.indexOf(p) < 0 && dist(t, p, max) <= max && melhor.indexOf(p) < 0) melhor.push(p);
        });
        melhor.forEach(function (p) { iguais.push(p); d.sin.forEach(function (g) { if (g.indexOf(p) >= 0) iguais = iguais.concat(g); }); });
        junta();
      }
      return o;
    }
    function vale(alvo, onde) {
      var v = 0;
      for (var p in alvo) if (alvo[p] > v && (asia ? onde.indexOf(p) >= 0 : onde[p] === 1)) v = alvo[p];
      return v;
    }
    return function (q) {
      var ts = termos(q); if (!ts.length) return null;
      var al = ts.map(alvos);
      var notas = tre.map(function (x) {
        return al.map(function (a) { var t = vale(a, x.t); var m = vale(a, x.a); return [t, Math.max(t, vale(a, x.s) * .6, m * .7), m]; });
      });
      // Palavra rara pesa mais que palavra que está em todo lugar
      var peso = al.map(function (_, i) {
        var n = notas.filter(function (x) { return x[i][1] > 0; }).length;
        return Math.log(1 + tre.length / (1 + n));
      });
      var total = peso.reduce(function (a, b) { return a + b; }, 0);
      var r = [];
      tre.forEach(function (x, k) {
        var s = 0, no = 0, tem = 0, tit = 0;
        notas[k].forEach(function (v, i) { s += (v[1] + v[2] * .7) * peso[i]; tit += v[2] * peso[i]; no += v[0]; if (v[1]) tem += peso[i]; });
        if (!s || (!no && x.id)) return;
        r.push({ x: x, n: s * Math.pow(tem / total, 1.5) * x.f * (x.id ? 1 : .9 + .5 * tit / total) });
      });
      r.sort(function (a, b) { return b.n - a.n; });
      var por = {}, fim = [];
      r.forEach(function (i) {
        if (i.n < r[0].n * .5 || fim.length > 7) return;
        por[i.x.m] = (por[i.x.m] || 0) + 1;
        if (por[i.x.m] < 4) fim.push(i.x);
      });
      var marca = {}; al.forEach(function (a) { for (var p in a) marca[p] = 1; });
      return { itens: fim, marca: marca, asia: asia };
    };
  }
  if (typeof module !== 'undefined') { module.exports = prepara; return; }

  var d = document;
  // Texto com as palavras encontradas em destaque
  function pinta(el, txt, r) {
    var re = /[\p{L}\p{N}]+/gu;
    if (r.asia) {
      var ms = Object.keys(r.marca).sort(function (a, b) { return b.length - a.length; })
        .map(function (s) { return s.replace(/[^\p{L}\p{N} ]/gu, ''); }).filter(Boolean);
      re = new RegExp(ms.join('|') || '$^', 'gi');
    }
    var i = 0, m;
    while ((m = re.exec(txt))) {
      if (!m[0]) break;
      if (!r.asia && !r.marca[limpa(m[0])]) continue;
      el.append(txt.slice(i, m.index));
      var b = d.createElement('mark'); b.textContent = m[0]; el.append(b);
      i = m.index + m[0].length;
    }
    el.append(txt.slice(i));
  }
  d.querySelectorAll('.busca').forEach(function (f) {
    var campo = f.querySelector('input'), caixa = f.querySelector('.achados'), conta = f.querySelector('.conta');
    var lista = f.querySelector('ul'), x = f.querySelector('.limpa'), T = JSON.parse(f.getAttribute('data-t'));
    var dados, busca, pedido, hora, quieto;
    function carrega() {
      if (!pedido) pedido = fetch(f.getAttribute('data-i')).then(function (r) { if (!r.ok) throw r; return r.json(); })
        .then(function (j) { dados = j; busca = prepara(j); }).catch(function (e) { pedido = null; throw e; });
      return pedido;
    }
    function fecha() { caixa.hidden = true; }
    function item(m, id, sec, txt, r) {
      var li = d.createElement('li'), a = d.createElement('a'), t = d.createElement('strong'), p = d.createElement('span');
      a.href = m[0] + (id ? '#' + id : ''); t.textContent = m[2] + (sec ? ' \u203a ' + sec : '');
      if (r) pinta(p, txt, r); else p.textContent = txt;
      a.append(t, p); li.append(a); lista.append(li);
    }
    function mostra() {
      var q = campo.value.trim(); x.hidden = !campo.value;
      if (limpa(q).length < (CJK.test(q) ? 1 : 2)) { fecha(); return; }
      carrega().then(function () {
        if (campo.value.trim() !== q) return;
        var r = busca(q); lista.textContent = '';
        if (r && r.itens.length) {
          conta.textContent = r.itens.length === 1 ? T.um : T.n.replace('{n}', r.itens.length);
          r.itens.forEach(function (i) { item(dados.m[i.m], i.id, i.sec, i.txt, r); });
        } else {
          conta.textContent = T.nada + ' "' + q + '". ' + T.tente;
          dados.d.forEach(function (n) { item(dados.m[n], '', '', dados.m[n][3]); });
          var li = d.createElement('li'), a = d.createElement('a'), t = d.createElement('strong');
          a.href = f.getAttribute('data-g'); a.target = '_blank'; a.rel = 'noopener'; t.textContent = T.grupo;
          a.append(t); li.append(a); lista.append(li);
        }
        // No celular, o campo sobe para os resultados caberem acima do teclado e do menu
        if (caixa.hidden && innerWidth < 641 && campo.getBoundingClientRect().top > 130) campo.scrollIntoView();
        caixa.hidden = false; caixa.scrollTop = 0;
      }).catch(function () { lista.textContent = ''; conta.textContent = T.erro; caixa.hidden = false; });
    }
    campo.addEventListener('focus', function () { carrega().catch(function () {}); if (campo.value && !quieto) mostra(); });
    campo.addEventListener('input', function () { x.hidden = !campo.value; clearTimeout(hora); hora = setTimeout(mostra, 90); });
    x.addEventListener('click', function () { campo.value = ''; x.hidden = true; fecha(); campo.focus(); });
    f.addEventListener('submit', function (e) {
      e.preventDefault(); clearTimeout(hora); mostra();
      if (pedido) pedido.then(function () { var a = busca && (busca(campo.value) || {}).itens; if (a && a.length) lista.querySelector('a').click(); }).catch(function () {});
    });
    f.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { if (!caixa.hidden) { e.preventDefault(); clearTimeout(hora); fecha(); quieto = true; campo.focus(); quieto = false; } return; }
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp' || caixa.hidden) return;
      var as = [campo].concat([].slice.call(lista.querySelectorAll('a'))), i = as.indexOf(d.activeElement);
      e.preventDefault(); as[Math.max(0, Math.min(as.length - 1, i + (e.key === 'ArrowDown' ? 1 : -1)))].focus();
    });
    lista.addEventListener('click', function (e) { if (e.target.closest('a')) setTimeout(fecha, 0); });
    d.addEventListener('pointerdown', function (e) { if (!f.contains(e.target)) fecha(); });
    f.addEventListener('focusout', function (e) { if (e.relatedTarget && !f.contains(e.relatedTarget)) fecha(); });
  });
})();
