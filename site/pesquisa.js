// Pesquisa da homepage: sugestões ao escrever, Enter e "Perto de mim".
// Os dados vêm da página ([data-m-search-dados]) e as palavras a mais de scripts/data/pesquisa.js.
// O topo (window.Pesquisa) serve também a pesquisa do diretório, em mapa-diretorio.js.
(() => {
  "use strict";

  // ── Comum às duas pesquisas ─────────────────────────────────────────
  // «L'Oréal» → "loreal", «La Roche-Posay» → "la roche posay": o que se escreve e o que se procura ficam iguais.
  const norm = (s) => String(s || "").normalize("NFD").replace(/[\u0300-\u036f'’´`]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  const VAZIAS = new Set("a o as os e de da do das dos em no na nos nas um uma para por com que me mim ao aos perto melhor melhores".split(" "));
  const SALAO = /^(cabel[a-z]{0,5}eir[oa]s?|salao|saloes)$/; // também «cabeleleiro» e «cabelereiro»
  // «cabeleireiro porto», «salões de beleza em Braga»: o que sobra sem as palavras que só dizem «salão».
  const semSalao = (q) => q.split(" ").filter((x) => x && !SALAO.test(x) && !VAZIAS.has(x) && !/^(beleza|mulher(es)?|senhoras?|feminin[oa]s?)$/.test(x));
  const postal = (q) => (/^\d{4}( \d{0,3})?$/.test(q) ? q.slice(0, 4) : "");
  // Uma letra trocada, a mais ou a menos: «coinbra», «secadro». Só quando não se encontra nada.
  function quaseIgual(a, b) {
    if (Math.abs(a.length - b.length) > 1) return false;
    let i = 0, x = a.length, y = b.length;
    while (i < x && i < y && a[i] === b[i]) i++;
    while (x > i && y > i && a[x - 1] === b[y - 1]) { x--; y--; }
    return x - i <= 1 && y - i <= 1 || x - i === 2 && y - i === 2 && a[i] === b[i + 1] && a[i + 1] === b[i];
  }
  const corrige = (q, vocabulario, conhece) => q.split(" ").map((p) => (p.length < 5 || /\d/.test(p) || conhece(p) ? p : vocabulario.find((v) => v.length > 4 && quaseIgual(p, v)) || p)).join(" ");
  window.Pesquisa = { norm, VAZIAS, SALAO, semSalao, postal, corrige };

  const form = document.querySelector("[data-m-search]");
  const msg = document.querySelector("[data-m-search-msg]");
  const fonte = document.querySelector("[data-m-search-dados]");
  if (!form || !msg || !fonte) return;
  const input = form.querySelector("input");
  const lista = document.getElementById("m-q-sug");
  const dados = JSON.parse(fonte.textContent);

  // Singular e plural contam como a mesma palavra: «secadores» e «secador», «unhas» e «unha».
  const raiz = (p) => (p.length < 4 ? p : p.replace(/([rz])es$/, "$1").replace(/s$/, ""));
  const raizes = (q) => q.split(" ").map(raiz);

  // ── O que se pode encontrar ─────────────────────────────────────────
  const ORDEM = { cidade: 0, regiao: 1, terra: 2, guia: 3, categoria: 4, produto: 5, salao: 6, pagina: 7 };
  const opcoes = [];
  function junta(tipo, nome, sub, url, extra, descricao, exato) {
    const n = norm(nome), palavras = n.split(" ");
    const perto = palavras.concat(norm(sub + " " + (extra || "")).split(" "));
    const tudo = descricao ? perto.concat(norm(descricao).split(" ")) : perto;
    opcoes.push({ tipo, nome, sub, url, n, palavras, r: raizes(n), perto, tudo, texto: tudo.join(" "), exato: exato || "", i: opcoes.length });
  }
  dados.opcoes.forEach((o) => junta(...o));
  // Terras sem página: a sugestão é a cidade mais perto, e procura-se pelo nome da terra.
  for (const [terra, i, km] of dados.terras) {
    const cidade = dados.centros[i];
    junta("terra", cidade ? cidade.nome : "Todas as cidades", cidade ? "Cidade mais perto de " + terra : terra + " ainda não está no diretório", cidade ? cidade.url : dados.diretorio, "", "");
    const o = opcoes[opcoes.length - 1];
    o.n = norm(terra.replace(/ \(.*\)$/, "")); o.palavras = o.n.split(" "); o.r = raizes(o.n); o.terra = terra; o.km = km;
  }

  // ── Procura ─────────────────────────────────────────────────────────
  // Do mais certo para o menos certo: nome igual, começa por isso, palavras inteiras no nome, começo do nome,
  // começo das palavras do nome, pedaço do nome («caspa» em «anticaspa»), palavras a mais (tema, cidade), descrição e texto.
  function nivel(o, q, palavras) {
    const comeca = (onde) => palavras.every((p) => { const r = raiz(p); return onde.some((x) => x.startsWith(p) || x === r); });
    const qr = raizes(q).join(" "), nr = o.r.join(" ");
    if (nr === qr || o.exato === qr) return 0;
    if (q.length < 3) return o.n.startsWith(q) ? 3 : -1;
    const inteiras = palavras.every((p) => o.r.includes(raiz(p)));
    if (o.tipo === "terra") return q.length > 3 && inteiras ? 2 : q.length > 2 && o.n.startsWith(q) ? 9 : -1;
    if (nr.startsWith(qr + " ") && o.tipo !== "salao" || inteiras && o.tipo === "cidade") return 1;
    if (inteiras) return 2;
    if (o.n.startsWith(q)) return 3;
    if (comeca(o.palavras)) return 4;
    if (palavras.every((p) => p.length > 3 && o.n.includes(p))) return 5;
    if (comeca(o.perto)) return 6;
    if (comeca(o.tudo)) return 7;
    return palavras.every((p) => p.length > 2 && o.texto.includes(p)) ? 8 : -1;
  }
  const uteis = (q) => { const p = q.split(" ").filter((x) => !VAZIAS.has(x)); return p.length ? p : q.split(" "); };
  const troca = (q) => dados.sinonimos.reduce((s, [de, para]) => (" " + s + " ").replace(" " + de + " ", " " + para + " ").trim(), q);

  function encontra(q) {
    const formas = [...new Set([q, troca(q)])].map((f) => ({ q: f, p: uteis(f) }));
    // «cabeleireiro porto», «salões em Braga»: conta a terra; sem terra, abre-se o diretório.
    const resto = semSalao(q).join(" ");
    const pedeSalao = q.split(" ").some((x) => SALAO.test(x));
    const achados = [];
    for (const o of opcoes) {
      let melhor = -1;
      const tenta = (v) => { if (v >= 0 && (melhor < 0 || v < melhor)) melhor = v; };
      formas.forEach((f) => tenta(nivel(o, f.q, f.p)));
      if (pedeSalao && resto && /cidade|regiao|terra|salao/.test(o.tipo)) tenta(nivel(o, resto, resto.split(" ")));
      if (pedeSalao && !resto && o.url === dados.diretorio && o.tipo === "pagina") melhor = 0;
      if (melhor >= 0) achados.push({ o, nivel: melhor });
    }
    // Com uma cidade certa («porto»), as terras parecidas («Porto de Mós») passam para o fim.
    if (achados.some((a) => a.o.tipo === "cidade" && a.nivel < 3)) for (const a of achados) if (a.o.tipo === "terra" && a.nivel) a.nivel = 9;
    return achados.sort((a, b) => a.nivel - b.nivel || ORDEM[a.o.tipo] - ORDEM[b.o.tipo] || a.o.i - b.o.i);
  }

  let vocabulario = null;
  function outraForma(q) {
    if (!vocabulario) vocabulario = [...new Set(opcoes.slice().sort((a, b) => ORDEM[a.tipo] - ORDEM[b.tipo]).flatMap((o) => o.palavras))].filter((p) => p.length > 4);
    return corrige(q, vocabulario, (p) => vocabulario.some((v) => v.startsWith(p)));
  }

  function procura(q) {
    if (!q) return [];
    const cp = postal(q);
    if (cp) {
      const certo = dados.postais.filter(([p]) => cp.startsWith(p)).sort((a, b) => b[0].length - a[0].length)[0];
      const cidade = certo && opcoes.find((o) => o.tipo === "cidade" && o.url === dados.centros[certo[1]].url);
      return (cidade ? [{ o: cidade, nivel: 0 }] : []).concat(encontra(q));
    }
    const achados = encontra(q);
    if (achados.length) return achados;
    const outra = outraForma(q);
    return outra === q ? [] : encontra(outra);
  }

  // ── Lista de sugestões ──────────────────────────────────────────────
  let vistas = [], ativa = -1, espera = 0;
  function fecha() { lista.hidden = true; input.setAttribute("aria-expanded", "false"); input.removeAttribute("aria-activedescendant"); ativa = -1; }
  function marca(i) {
    ativa = i;
    [...lista.children].forEach((li, j) => li.setAttribute("aria-selected", String(j === i)));
    if (i >= 0) input.setAttribute("aria-activedescendant", "m-sug-" + i); else input.removeAttribute("aria-activedescendant");
  }
  function mostra(achados) {
    let terras = 0;
    vistas = achados.map((a) => a.o).filter((o) => o.tipo !== "terra" || ++terras < 3).slice(0, 8);
    lista.textContent = "";
    if (!vistas.length) { fecha(); return; }
    vistas.forEach((o, i) => {
      const li = document.createElement("li");
      li.id = "m-sug-" + i; li.setAttribute("role", "option"); li.setAttribute("aria-selected", "false");
      for (const [classe, texto] of [["m-suggest-nome", o.nome], ["m-suggest-tipo", o.sub]]) {
        const span = document.createElement("span");
        span.className = classe; span.textContent = texto; li.appendChild(span);
      }
      li.addEventListener("mousedown", (e) => { e.preventDefault(); location.href = o.url; });
      lista.appendChild(li);
    });
    lista.hidden = false; input.setAttribute("aria-expanded", "true"); marca(-1);
  }
  function escreve() {
    clearTimeout(espera);
    msg.textContent = "";
    const q = norm(input.value), achados = procura(q);
    mostra(achados);
    // Só depois de uma pausa, para não aparecer a meio de uma palavra; um código postal só se avalia completo.
    if (achados.length || q.length < 3 || /^\d{1,3}$/.test(q)) return;
    espera = setTimeout(() => {
      msg.textContent = postal(q) ? "Não encontrámos salões com esse código postal. Experimenta o nome da cidade."
        : "Não encontrámos sugestões. Experimenta outra cidade, marca ou produto.";
    }, 700);
  }
  input.addEventListener("input", escreve);
  input.addEventListener("focus", () => { if (input.value && lista.hidden) mostra(procura(norm(input.value))); });
  input.addEventListener("blur", () => setTimeout(() => { if (document.activeElement !== input) fecha(); }, 150));
  input.addEventListener("keydown", (e) => {
    if (lista.hidden) return;
    if (e.key === "ArrowDown") { e.preventDefault(); marca(ativa < vistas.length - 1 ? ativa + 1 : 0); }
    else if (e.key === "ArrowUp") { e.preventDefault(); marca(ativa > 0 ? ativa - 1 : vistas.length - 1); }
    else if (e.key === "Escape") { e.preventDefault(); fecha(); }
    else if (e.key === "Enter" && ativa >= 0) { e.preventDefault(); location.href = vistas[ativa].url; }
  });

  // ── Enter e botão "Procurar" ────────────────────────────────────────
  function aviso(texto, nome, url) {
    msg.textContent = texto;
    if (!url) return;
    const a = document.createElement("a");
    a.href = url; a.textContent = nome;
    msg.append(a, ".");
  }
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    clearTimeout(espera);
    const q = norm(input.value);
    if (!q) { msg.textContent = "Escreve uma cidade, um salão, um produto ou um guia."; input.focus(); return; }
    const achados = procura(q), [a, b] = achados;
    if (!a) {
      fecha();
      if (postal(q)) aviso("Não encontrámos salões com esse código postal. Experimenta o nome da cidade ou vê ", "todas as cidades", dados.diretorio);
      else aviso("Não encontrámos resultados para “" + input.value.trim() + "”. Experimenta outra palavra ou vê ", "todos os guias da revista", "revista/");
      return;
    }
    // Vários igualmente certos (oito produtos da mesma marca, três salões com o mesmo nome): escolhe a leitora.
    if (b && a.nivel === b.nivel && a.o.tipo === b.o.tipo) {
      input.focus();
      mostra(achados);
      marca(0);
      msg.textContent = "Encontrámos várias opções. Escolhe a que procuras.";
      return;
    }
    if (a.o.tipo === "terra") {
      fecha();
      if (a.o.km) aviso(a.o.terra + " ainda não está no diretório. A cidade mais perto onde já estamos é ", a.o.nome + " (a " + a.o.km + " km)", a.o.url);
      else aviso(a.o.terra + " ainda não está no diretório. Vê ", "todas as cidades", a.o.url);
      return;
    }
    location.href = a.o.url;
  });

  // ── "Perto de mim": a localização fica no browser; só se compara com o centro de cada cidade ──
  const perto = document.querySelector("[data-m-perto]");
  if (!perto || !("geolocation" in navigator)) return;
  perto.hidden = false;
  function distancia(a, b) {
    const r = Math.PI / 180, dLat = (b[0] - a[0]) * r, dLon = (b[1] - a[1]) * r;
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(dLon / 2) ** 2;
    return 12742 * Math.asin(Math.sqrt(h));
  }
  perto.addEventListener("click", () => {
    msg.textContent = "A procurar a cidade mais perto de ti…";
    navigator.geolocation.getCurrentPosition((pos) => {
      const aqui = [pos.coords.latitude, pos.coords.longitude];
      let melhor = null;
      for (const c of dados.centros) { const d = distancia(aqui, c.c); if (!melhor || d < melhor.d) melhor = { d, nome: c.nome, url: c.url }; }
      if (melhor && melhor.d <= 25) { location.href = melhor.url; return; }
      if (melhor) aviso("Ainda não temos salões perto de ti. A cidade mais perto onde já estamos é ", melhor.nome + " (a " + Math.round(melhor.d) + " km)", melhor.url);
    }, () => {
      msg.textContent = "Não conseguimos saber onde estás. Escreve o nome da tua cidade ou escolhe a tua região.";
    }, { enableHighAccuracy: false, timeout: 10000, maximumAge: 600000 });
  });
})();
