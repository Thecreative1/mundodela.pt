/* Mundo Dela — guias da revista (03/12): o índice do guia acompanha a leitura.
 *
 * - No computador o índice está fixo à esquerda: marca a secção que se está a ler (classe is-active e
 *   aria-current), sem mexer no scroll nem guardar nada.
 * - O índice abre-se no computador e fica dobrado no telemóvel (um script logo a seguir ao índice já o abre
 *   antes de a página aparecer; aqui só se acompanha a mudança de tamanho da janela).
 * - Sem JavaScript, o índice funciona como antes (links para as secções), só sem a marcação.
 */
(function () {
  "use strict";
  var box = document.querySelector(".rv-toc-box");
  if (!box) return;
  var links = [].slice.call(box.querySelectorAll('a[href^="#"]'));
  var alvos = links.map(function (a) { return document.getElementById(a.getAttribute("href").slice(1)); });

  var mq = window.matchMedia ? window.matchMedia("(min-width: 1100px)") : null;
  if (mq) {
    var abrir = function () { box.open = mq.matches; };
    if (mq.addEventListener) mq.addEventListener("change", abrir); else if (mq.addListener) mq.addListener(abrir);
  }
  // No telemóvel, escolher uma secção fecha o índice (fica o texto, não a lista).
  links.forEach(function (a) {
    a.addEventListener("click", function () { if (mq && !mq.matches) box.open = false; });
  });

  var atual = -1;
  function marca(i) {
    if (i === atual) return;
    if (atual >= 0) { links[atual].classList.remove("is-active"); links[atual].removeAttribute("aria-current"); }
    atual = i;
    if (i >= 0) { links[i].classList.add("is-active"); links[i].setAttribute("aria-current", "location"); }
  }
  // A secção atual é a última cujo topo já passou a linha a 30% da altura do ecrã.
  function calcula() {
    var linha = window.innerHeight * 0.3, i = -1;
    for (var k = 0; k < alvos.length; k++) {
      if (alvos[k] && alvos[k].getBoundingClientRect().top <= linha) i = k;
    }
    marca(i);
  }
  var pendente = false;
  window.addEventListener("scroll", function () {
    if (pendente) return;
    pendente = true;
    window.requestAnimationFrame(function () { pendente = false; calcula(); });
  }, { passive: true });
  calcula();
})();
