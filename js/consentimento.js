/*
 * Rummofit — aviso de cookies e preferências
 * ------------------------------------------------------------
 * Ao abrir o site, só o essencial funciona. Nada que dependa de permissão
 * (hoje: o mapa do Google, que pode gravar cookies do Google) carrega
 * antes de a pessoa escolher.
 *
 * Primeiro nível: aviso no rodapé da tela com três botões do mesmo tamanho e destaque
 * (Recusar não necessários, Aceitar todos, Configurar), como orienta o guia da ANPD.
 * Segundo nível: janela com cada categoria; a não essencial começa desligada.
 * A escolha fica guardada no próprio navegador ("rummofit-consentimento") e pode ser
 * mudada a qualquer momento pelo link "Preferências de cookies" do rodapé.
 *
 * Outros scripts usam: window.RummofitConsentimento.obter().terceiros
 *                      window.RummofitConsentimento.aoMudar(function (escolha) { … })
 *                      window.RummofitConsentimento.definir({ terceiros: true })
 */
(function () {
  var CHAVE = "rummofit-consentimento";
  var VERSAO = 1;
  var memoria = null;            // se o navegador bloquear o armazenamento, a escolha vale só nesta visita
  var ouvintes = [];

  function ler() {
    try {
      var bruto = window.localStorage.getItem(CHAVE);
      if (bruto) {
        var v = JSON.parse(bruto);
        if (v && v.versao === VERSAO) return v;
      }
    } catch (e) { /* armazenamento indisponível */ }
    return memoria;
  }

  function gravar(escolha) {
    memoria = escolha;
    try { window.localStorage.setItem(CHAVE, JSON.stringify(escolha)); } catch (e) { /* fica só em memória */ }
  }

  var API = {
    obter: function () {
      var v = ler();
      return { escolhido: !!v, terceiros: !!(v && v.terceiros) };
    },
    definir: function (opcoes) {
      var escolha = { versao: VERSAO, terceiros: !!opcoes.terceiros, data: new Date().toISOString() };
      gravar(escolha);
      fecharAviso();
      var estado = API.obter();
      ouvintes.forEach(function (fn) { try { fn(estado); } catch (e) { /* um ouvinte com erro não trava os outros */ } });
    },
    aoMudar: function (fn) { ouvintes.push(fn); },
    abrirPreferencias: function () { abrirJanela(); }
  };
  window.RummofitConsentimento = API;

  /* ---------- Aviso (primeiro nível) ---------- */
  var aviso, janela, ultimoFoco;

  function montarAviso() {
    aviso = document.createElement("section");
    aviso.className = "cookies";
    aviso.setAttribute("aria-labelledby", "cookies-titulo");
    aviso.innerHTML =
      '<div class="cookies__texto">' +
        '<h2 class="cookies__titulo" id="cookies-titulo">Cookies neste site</h2>' +
        "<p>Só o essencial está ligado. O mapa do Google pode gravar cookies dele e só carrega se você permitir. " +
        'Sem cookies de anúncio ou de audiência. <a href="cookies.html">Política de cookies</a></p>' +
      "</div>" +
      '<div class="cookies__acoes">' +
        '<button type="button" class="botao botao--cookies" data-cookies="recusar">Recusar não necessários</button>' +
        '<button type="button" class="botao botao--cookies" data-cookies="aceitar">Aceitar todos</button>' +
        '<button type="button" class="botao botao--cookies" data-cookies="configurar">Configurar</button>' +
      "</div>";
    document.body.appendChild(aviso);
    document.documentElement.classList.add("com-aviso-cookies");
  }

  function fecharAviso() {
    if (aviso) { aviso.remove(); aviso = null; }
    document.documentElement.classList.remove("com-aviso-cookies");
  }

  /* ---------- Preferências (segundo nível) ---------- */
  function montarJanela() {
    janela = document.createElement("dialog");
    janela.className = "cookies-janela";
    janela.setAttribute("aria-labelledby", "cookies-janela-titulo");
    janela.setAttribute("data-lenis-prevent", "");
    janela.innerHTML =
      '<form method="dialog" class="cookies-janela__corpo">' +
        '<h2 id="cookies-janela-titulo">Preferências de cookies</h2>' +
        "<p>Escolha o que pode funcionar neste site. Você pode mudar quando quiser pelo link no rodapé.</p>" +
        '<div class="cookies-categoria">' +
          '<label class="cookies-categoria__linha"><input type="checkbox" checked disabled>' +
          "<span><strong>Essenciais</strong> <em>Sempre ligados</em></span></label>" +
          "<p>Guardam a sua escolha sobre cookies e carregam fontes e partes do site. Sem eles o site não funciona. Não identificam você e não servem para anúncios.</p>" +
        "</div>" +
        '<div class="cookies-categoria">' +
          '<label class="cookies-categoria__linha"><input type="checkbox" id="cookies-terceiros" name="terceiros">' +
          "<span><strong>Conteúdo de terceiros</strong> <em>Precisa da sua permissão</em></span></label>" +
          "<p>Mapa do Google Maps na seção de localização. O Google pode gravar cookies dele. Desligado, o mapa não carrega, mas os botões para abrir o endereço no Google Maps continuam funcionando.</p>" +
        "</div>" +
        '<div class="cookies-janela__acoes">' +
          '<button type="button" class="botao botao--cookies" data-cookies="recusar">Recusar não necessários</button>' +
          '<button type="button" class="botao botao--cookies" data-cookies="aceitar">Aceitar todos</button>' +
          '<button type="button" class="botao botao--cookies" data-cookies="salvar">Salvar escolhas</button>' +
        "</div>" +
        '<button type="button" class="cookies-janela__fechar" data-cookies="fechar" aria-label="Fechar sem mudar">×</button>' +
      "</form>";
    document.body.appendChild(janela);
    janela.addEventListener("close", function () {
      if (ultimoFoco && document.contains(ultimoFoco)) ultimoFoco.focus();
    });
  }

  function abrirJanela() {
    if (!janela) montarJanela();
    ultimoFoco = document.activeElement;
    janela.querySelector("#cookies-terceiros").checked = API.obter().terceiros;
    if (typeof janela.showModal === "function") janela.showModal();
    else janela.setAttribute("open", "");
    janela.querySelector("#cookies-terceiros").focus();
  }

  function fecharJanela() {
    if (!janela) return;
    if (typeof janela.close === "function" && janela.open) janela.close();
    else janela.removeAttribute("open");
  }

  /* ---------- Cliques ---------- */
  document.addEventListener("click", function (e) {
    var pref = e.target.closest("[data-preferencias-cookies]");
    if (pref) { e.preventDefault(); abrirJanela(); return; }
    var b = e.target.closest("[data-cookies]");
    if (!b) return;
    var acao = b.getAttribute("data-cookies");
    if (acao === "recusar") { API.definir({ terceiros: false }); fecharJanela(); }
    else if (acao === "aceitar") { API.definir({ terceiros: true }); fecharJanela(); }
    else if (acao === "salvar") { API.definir({ terceiros: janela.querySelector("#cookies-terceiros").checked }); fecharJanela(); }
    else if (acao === "configurar") { abrirJanela(); }
    else if (acao === "fechar") { fecharJanela(); }
  });

  function iniciar() { if (!API.obter().escolhido) montarAviso(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar);
  else iniciar();
})();
