/* Mundo Dela — guias da revista: teste de 2 perguntas (02/12).
 *
 * - O HTML (scripts/build.js, testeHtml) já traz as perguntas e todos os resultados, escondidos.
 *   Aqui só se mostra o resultado da primeira regra que bate com as respostas.
 * - Nada se guarda: sem cookies, sem localStorage, nada sai do browser além do evento
 *   teste/article/<guia>/<produto> no GoatCounter (sem dados pessoais).
 * - Sem JavaScript o teste fica escondido e a "Resposta rápida" faz o mesmo papel.
 */
(function () {
  "use strict";
  var quiz = document.querySelector("[data-quiz]");
  if (!quiz) return;
  var regras;
  try { regras = JSON.parse(quiz.getAttribute("data-quiz")); } catch (e) { return; }

  var form = quiz.querySelector("form");
  var perguntas = [].slice.call(quiz.querySelectorAll("fieldset[data-q]"));
  var resultados = [].slice.call(quiz.querySelectorAll("[data-r]"));
  var recomecar = quiz.querySelector("[data-quiz-reset]");
  var slug = document.body.getAttribute("data-slug") || "";
  var suave = !(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  var contados = {};

  function respostas() {
    var r = {};
    perguntas.forEach(function (f) {
      var c = f.querySelector("input:checked");
      if (c) r[f.getAttribute("data-q")] = c.value;
    });
    return r;
  }

  function regraPara(r) {
    for (var i = 0; i < regras.length; i++) {
      var se = regras[i], bate = true;
      for (var k in se) if (Object.prototype.hasOwnProperty.call(se, k) && se[k] !== r[k]) bate = false;
      if (bate) return i;
    }
    return -1;
  }

  function contar(el) {
    var caminho = "teste/article/" + slug + "/" + el.getAttribute("data-produto");
    if (contados[caminho]) return;
    contados[caminho] = true;
    if (window.goatcounter && window.goatcounter.count) {
      window.goatcounter.count({ path: caminho, title: "Teste: " + el.getAttribute("data-produto"), event: true });
    }
  }

  function mostrarSeFora(el) {
    var caixa = el.getBoundingClientRect();
    if (caixa.bottom > window.innerHeight || caixa.top < 0) {
      el.scrollIntoView({ behavior: suave ? "smooth" : "auto", block: "nearest" });
    }
  }

  function atualizar(ev) {
    var r = respostas();
    // Cada pergunta abre quando as anteriores têm resposta.
    var anteriores = true;
    perguntas.forEach(function (f) {
      f.disabled = !anteriores;
      if (!r[f.getAttribute("data-q")]) anteriores = false;
    });
    var completo = perguntas.every(function (f) { return r[f.getAttribute("data-q")]; });
    var idx = completo ? regraPara(r) : -1;
    resultados.forEach(function (el, i) { el.hidden = i !== idx; });
    if (recomecar) recomecar.hidden = !Object.keys(r).length;
    if (!ev) return;
    if (idx >= 0) {
      contar(resultados[idx]);
      mostrarSeFora(resultados[idx]);
    } else {
      // Respondeu a uma pergunta: a seguinte fica à vista (no telemóvel está por baixo do ecrã).
      var seguinte = perguntas.filter(function (f) { return !r[f.getAttribute("data-q")]; })[0];
      if (seguinte) mostrarSeFora(seguinte);
    }
  }

  form.addEventListener("change", atualizar);
  form.addEventListener("submit", function (e) { e.preventDefault(); });
  if (recomecar) {
    recomecar.addEventListener("click", function () {
      form.reset();
      atualizar();
      var primeiro = perguntas[0] && perguntas[0].querySelector("input");
      if (primeiro) primeiro.focus();
    });
  }
  quiz.hidden = false;
  atualizar();
})();
