(function () {
  'use strict';

  /* Tema claro/escuro */
  var preferenciaSistema = window.matchMedia('(prefers-color-scheme: dark)');

  function temaAtual() {
    return document.documentElement.getAttribute('data-bs-theme');
  }

  function aplicarTema(tema, salvar) {
    document.documentElement.setAttribute('data-bs-theme', tema);

    var icone = document.getElementById('icone-tema');
    var botao = document.getElementById('btn-tema');
    if (icone) icone.className = tema === 'dark' ? 'bx bx-sun' : 'bx bx-moon';
    if (botao) {
      botao.setAttribute('aria-label',
        tema === 'dark' ? 'Mudar para tema claro' : 'Mudar para tema escuro');
    }

    if (salvar) {
      try { localStorage.setItem('tema', tema); } catch (e) {}
    }
  }

  var botaoTema = document.getElementById('btn-tema');
  if (botaoTema) {
    botaoTema.addEventListener('click', function () {
      aplicarTema(temaAtual() === 'dark' ? 'light' : 'dark', true);
    });
  }

  // enquanto o user não escolheu nada, acompanha o sistema operacional
  var suportaObservador = typeof preferenciaSistema.addEventListener === 'function';
  if (suportaObservador) {
    preferenciaSistema.addEventListener('change', function (evento) {
      var escolhido = null;
      try { escolhido = localStorage.getItem('tema'); } catch (e) {}
      if (!escolhido) {
        aplicarTema(evento.matches ? 'dark' : 'light', false);
      }
    });
  }

  /* Fecha o menu depois de clicar num link(mobile) */
  var menu = document.getElementById('menu-itens');
  if (menu && typeof bootstrap !== 'undefined') {
    menu.addEventListener('click', function (evento) {
      if (evento.target.closest('a')) {
        var instancia = bootstrap.Collapse.getInstance(menu);
        if (instancia) instancia.hide();
      }
    });
  }

  var ano = document.getElementById('ano');
  if (ano) ano.textContent = new Date().getFullYear();

  /* Botão "voltar ao topo" */
  var botaoTopo = document.getElementById('btn-topo');
  if (botaoTopo) {
    var alternarVisibilidade = function () {
      botaoTopo.classList.toggle('visivel', window.scrollY > 400);
    };
    window.addEventListener('scroll', alternarVisibilidade, { passive: true });
    alternarVisibilidade();

    botaoTopo.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
})();
