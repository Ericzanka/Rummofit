/* Rummofit — comportamento da página */
(function () {
  "use strict";

  var dados = window.RUMMOFIT || {};
  var vazio = function (v) { return v == null || v === "" || (Array.isArray(v) && v.length === 0); };

  function esc(t) {
    return String(t == null ? "" : t)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  /* Ícone Phosphor embutido (o conjunto fica no início do index.html) */
  function icone(peso, nome, extra) {
    return '<i class="ph-' + peso + " ph-" + nome + (extra ? " " + extra : "") + '" aria-hidden="true"><svg focusable="false"><use href="#ph-' + peso + "-" + nome + '"/></svg></i>';
  }

  function pendente(titulo, texto) {
    return '<div class="pendente"><strong>Pendente</strong><p>' + esc(titulo) +
      (texto ? " " + esc(texto) : "") + "</p></div>";
  }

  /* ---------- Menu mobile ---------- */
  var botaoMenu = document.getElementById("menu-botao");
  var menu = document.getElementById("menu");
  botaoMenu.addEventListener("click", function () {
    var aberto = botaoMenu.getAttribute("aria-expanded") === "true";
    botaoMenu.setAttribute("aria-expanded", String(!aberto));
    menu.classList.toggle("aberto", !aberto);
  });
  menu.addEventListener("click", function (e) {
    if (e.target.closest("a")) {
      botaoMenu.setAttribute("aria-expanded", "false");
      menu.classList.remove("aberto");
    }
  });

  /* ---------- Logotipo ---------- */
  if (!vazio(dados.logo)) {
    var marca = document.getElementById("marca");
    var imgMarca = marca.querySelector(".marca__logo");   // troca só a imagem: o lema em movimento fica
    if (imgMarca) imgMarca.src = dados.logo;
    else marca.insertAdjacentHTML("afterbegin", '<img class="marca__logo" src="' + esc(dados.logo) + '" alt="" width="264" height="40">');
  }

  /* ---------- Listas de conteúdo ---------- */
  function renderLista(id, itens, montar, msgPendente) {
    var alvo = document.getElementById(id);
    if (!alvo) return;
    alvo.innerHTML = vazio(itens) ? pendente(msgPendente) : itens.map(montar).join("");
  }

  renderLista("lista-modalidades", dados.modalidades, function (m) {
    return '<article class="cartao"><h3>' + esc(m.nome) + "</h3><p>" + esc(m.descricao) + "</p></article>";
  }, "Lista de modalidades e protocolos de treino, aguardando envio pela academia.");

  renderLista("lista-equipe", dados.equipe, function (p) {
    return '<article class="cartao">' +
      (p.foto ? '<img class="cartao__foto" src="' + esc(p.foto) + '" alt="Foto de ' + esc(p.nome) + '" loading="lazy">' : "") +
      "<h3>" + esc(p.nome) + '</h3><p class="cartao__meta">' + esc(p.funcao) + "</p><p>" + esc(p.qualificacoes) + "</p></article>";
  }, "Nomes, funções e qualificações dos professores e da equipe, aguardando envio pela academia.");

  /* Planos: valor no Pix e no cartão separados, e o valor da renovação sempre à vista */
  function valorPlano(v, oque) {
    return vazio(v) ? '<span class="texto-pendente">Pendente: ' + oque + "</span>" : esc(v);
  }
  renderLista("lista-planos", dados.planos, function (p) {
    var periodo = p.periodo ? " <small>" + esc(p.periodo) + "</small>" : "";
    return '<article class="cartao plano' + (p.destaque ? " cartao--destaque" : "") + '"><h3>' + esc(p.nome) + "</h3>" +
      '<dl class="plano__valores">' +
        '<div class="plano__valor"><dt>No Pix</dt><dd class="plano__preco">' + valorPlano(p.precoPix, "valor no Pix") + (vazio(p.precoPix) ? "" : periodo) + "</dd></div>" +
        '<div class="plano__valor"><dt>No cartão' + (p.parcelas ? " <small>" + esc(p.parcelas) + "</small>" : "") + '</dt><dd class="plano__preco plano__preco--cartao">' + valorPlano(p.precoCartao, "valor no cartão") + (vazio(p.precoCartao) ? "" : periodo) + "</dd></div>" +
        '<div class="plano__linha"><dt>Renovação</dt><dd>' + valorPlano(p.renovacao, "valor da renovação") + "</dd></div>" +
        '<div class="plano__linha"><dt>Fidelidade</dt><dd>' + valorPlano(p.fidelidade, "informar se tem fidelidade") + "</dd></div>" +
      "</dl>" +
      (p.descricao ? "<p>" + esc(p.descricao) + "</p>" : "") +
      '<button type="button" class="botao botao--principal botao--largo" data-whatsapp="' +
      esc("Olá! Tenho interesse no plano " + p.nome + " da Rummofit.") + '">Quero este plano' + icone("bold", "arrow-right", "seta") + "</button>" +
      '<a class="plano__cancelar" href="#cancelamento">Como cancelar e pedir reembolso</a></article>';
  }, "Tabela de planos aguardando envio pela academia. Cada plano vai mostrar o valor no Pix, o valor no cartão (com as parcelas), o valor da renovação e se tem fidelidade.");

  if (vazio(dados.promocoes)) {
    document.getElementById("bloco-promocoes").hidden = true; // sem promoções informadas: a seção não aparece
  } else {
    renderLista("lista-promocoes", dados.promocoes, function (p) {
      return '<article class="cartao"><h3>' + esc(p.titulo) + "</h3><p>" + esc(p.descricao) + "</p>" +
        (p.validade ? '<p class="cartao__meta">' + esc(p.validade) + "</p>" : "") + "</article>";
    });
  }

  renderLista("lista-eventos", dados.eventos, function (ev) {
    return '<article class="cartao">' +
      (ev.foto ? '<img class="cartao__foto" src="' + esc(ev.foto) + '" alt="" loading="lazy">' : "") +
      "<h3>" + esc(ev.titulo) + '</h3><p class="cartao__meta">' + esc(ev.data) + "</p><p>" + esc(ev.descricao) + "</p></article>";
  }, "Eventos realizados pela academia, aguardando informações e fotos.");

  /* Horários e endereço */
  var infoHorarios = document.getElementById("info-horarios");
  infoHorarios.innerHTML = vazio(dados.horarios)
    ? '<p class="texto-pendente">Pendente: horários de funcionamento.</p>'
    : '<ul class="lista-horarios">' + dados.horarios.map(function (h) {
        return "<li><span>" + esc(h.dias) + "</span><strong>" + esc(h.horario) + "</strong></li>";
      }).join("") + "</ul>";

  var infoEndereco = document.getElementById("info-endereco");
  if (vazio(dados.endereco)) {
    infoEndereco.innerHTML = '<p class="texto-pendente">Pendente: endereço da academia.</p>';
  } else {
    infoEndereco.innerHTML = "<p>" + esc(dados.endereco) + "</p>" +
      (dados.mapaUrl ? '<a class="botao botao--secundario" href="' + esc(dados.mapaUrl) + '" target="_blank" rel="noopener">Abrir no mapa' + icone("bold", "arrow-up-right") + "</a>" : "");
  }

  /* Mapa da localização */
  var moldura = document.getElementById("mapa-moldura");
  if (moldura) {
    var mapaEnd = document.getElementById("mapa-endereco");
    if (mapaEnd) mapaEnd.textContent = vazio(dados.endereco) ? "Pendente: endereço da academia." : dados.endereco;
    /* O mapa do Google pode gravar cookies do Google: só carrega com permissão (js/consentimento.js) */
    var consent = window.RummofitConsentimento;
    var avisoMapa = document.getElementById("mapa-aviso");
    var botaoMapa = document.getElementById("mapa-permitir");
    function mostrarMapa(permitido) {
      var atual = moldura.querySelector("iframe");
      if (!permitido) { if (atual) atual.remove(); avisoMapa.hidden = false; return; }
      if (atual || !dados.mapaIncorporado) return;
      if (navigator.onLine === false) {   // sem internet fica o aviso e os botões
        document.getElementById("mapa-aviso-texto").textContent = "Mapa indisponível sem internet. Use o botão abaixo para abrir no Google Maps.";
        botaoMapa.hidden = true;
        return;
      }
      var quadro = document.createElement("iframe");
      quadro.src = dados.mapaIncorporado;
      quadro.title = "Mapa com a localização da Rummofit" + (vazio(dados.endereco) ? "" : ": " + dados.endereco);
      quadro.loading = "lazy";
      quadro.referrerPolicy = "no-referrer-when-downgrade";
      quadro.setAttribute("allowfullscreen", "");
      moldura.appendChild(quadro);
      avisoMapa.hidden = true;
    }
    if (!dados.mapaIncorporado) botaoMapa.hidden = true;
    mostrarMapa(consent ? consent.obter().terceiros : false);
    if (consent) {
      consent.aoMudar(function (e) { mostrarMapa(e.terceiros); });
      botaoMapa.addEventListener("click", function () { consent.definir({ terceiros: true }); });
    }
    var mapaAcoes = document.getElementById("mapa-acoes");
    if (mapaAcoes) {
      mapaAcoes.innerHTML =
        (dados.mapaRota ? '<a class="botao botao--principal" href="' + esc(dados.mapaRota) + '" target="_blank" rel="noopener">' + icone("fill", "map-pin") + "Como chegar</a>" : "") +
        (dados.mapaUrl ? '<a class="botao botao--secundario" href="' + esc(dados.mapaUrl) + '" target="_blank" rel="noopener">Abrir no Google Maps' + icone("bold", "arrow-up-right") + "</a>" : "");
    }
  }

  /* Perguntas frequentes: a resposta pode ser texto ou uma lista de blocos (ver js/config.js) */
  var botoesFaq = {
    cancelar: '<a class="botao botao--secundario botao--pequeno" href="termos.html#cancelamento" data-pedido="cancelar">' + icone("bold", "x") + "Cancelar meu plano</a>",
    reembolso: '<a class="botao botao--secundario botao--pequeno" href="termos.html#reembolso" data-pedido="reembolso">Pedir reembolso' + icone("bold", "arrow-right", "seta") + "</a>"
  };
  function blocoFaq(b) {
    if (typeof b === "string") return "<p>" + esc(b) + "</p>";
    if (b.lista) return '<ol class="faq__passos">' + b.lista.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ol>";
    if (b.regra) return '<p data-regra="' + esc(b.regra) + '"></p>';   // preenchido por js/legal.js
    if (b.botoes) return '<p class="faq__acoes">' + b.botoes.map(function (k) { return botoesFaq[k] || ""; }).join("") + "</p>";
    if (b.link) return '<p><a href="' + esc(b.link) + '">' + esc(b.texto || b.link) + "</a></p>";
    return "";
  }

  /* Perguntas frequentes */
  var listaFaq = document.getElementById("lista-faq");
  if (listaFaq) {
    listaFaq.innerHTML = vazio(dados.faq) ? pendente("Perguntas frequentes.") : dados.faq.map(function (item) {
      var corpo;
      if (item.usar === "horarios" && !vazio(dados.horarios)) {
        corpo = '<ul class="lista-horarios">' + dados.horarios.map(function (h) {
          return "<li><span>" + esc(h.dias) + "</span><strong>" + esc(h.horario) + "</strong></li>";
        }).join("") + "</ul>";
      } else if (item.usar === "endereco" && !vazio(dados.endereco)) {
        corpo = "<p>" + esc(dados.endereco) + "</p>" +
          (dados.mapaUrl ? '<p><a href="' + esc(dados.mapaUrl) + '" target="_blank" rel="noopener">Ver no mapa</a></p>' : "");
      } else if (Array.isArray(item.resposta) && item.resposta.length) {
        corpo = item.resposta.map(blocoFaq).join("");
      } else if (!vazio(item.resposta)) {
        corpo = "<p>" + esc(item.resposta) + "</p>";
      } else {
        corpo = '<p class="texto-pendente">Resposta pendente: será preenchida pela academia.</p>';
      }
      return '<details class="faq__item"><summary>' + esc(item.pergunta) + icone("bold", "plus") + '</summary><div class="faq__resposta">' + corpo + "</div></details>";
    }).join("");
  }

  /* ---------- Carrosséis ----------
     Navegação: arrastar (toque e mouse), setas do teclado, clique na foto vizinha e a barra de
     séries (linhas de velocidade): cada traço leva a uma foto e enche de amarelo como uma carga.
     Com a GSAP carregada, a passagem usa a curva da marca; sem ela, rolagem nativa. */
  var mqMov = window.matchMedia("(prefers-reduced-motion: reduce)");
  function dois(n) { return (n < 10 ? "0" : "") + n; }
  /* ---------- Pista horizontal de fotos (Estrutura e ambiente) ----------
     Monta as fotos em uma faixa; o movimento lateral ligado à rolagem fica no js/home.js.
     Cada foto tem um rótulo curto acima (como "Estrutura · 01") e o selo "Foto de referência". */
  document.querySelectorAll("[data-pista-fotos]").forEach(function (grupo) {
    var fotos = dados[grupo.getAttribute("data-pista-fotos")] || [];
    var nome = grupo.getAttribute("data-nome") || "";
    var rotuloPendente = grupo.getAttribute("data-pendente") || "Fotos";
    grupo.innerHTML = (fotos.length ? fotos : [null, null, null]).map(function (f, i) {
      var legenda = '<figcaption class="pista__legenda"><span>' + esc(nome) + " · " + dois(i + 1) + "</span>" +
        (f && f.legenda ? '<span class="pista__selo">' + esc(f.legenda) + "</span>" : "") +
        (f && f.amostra ? '<span class="pista__amostra">Amostra provisória</span>' : "") + "</figcaption>";
      var corpo = f
        ? '<div class="pista__foto"><img src="' + esc(f.src) + '" alt="' + esc(f.alt || f.legenda || "") + '" draggable="false" decoding="async"></div>'
        : '<div class="pista__foto pista__foto--pendente"><strong>Pendente</strong><p>' + esc(rotuloPendente) + " (espaço " + (i + 1) + ")</p></div>";
      return '<figure class="pista__quadro">' + legenda + corpo + "</figure>";
    }).join("");
  });

  /* ---------- Tour 3D: plano B ----------
     O passeio é um módulo (js/tour3d.js). Se ele não carregar (por exemplo, abrindo o arquivo direto do
     computador, sem servidor, ou sem internet para o Three.js), os cartões aparecem em sequência com as imagens paradas. */
  var secTour = document.querySelector("[data-tour]");
  if (secTour) window.addEventListener("load", function () {
    setTimeout(function () { if (!secTour.dataset.tourCarregado) secTour.classList.add("tour--estatico"); }, 1500);
  });

  /* ---------- Letras que rolam (inspirado no site do Lando Norris) ----------
     No menu e nos botões: ao passar o mouse (ou focar pelo teclado), cada letra sobe e a mesma
     palavra entra por baixo, letra por letra. O texto real fica para leitores de tela;
     as letras animadas ficam escondidas deles. Movimento reduzido: nada se move (regra no CSS). */
  function rolarTexto(alvo) {
    if (alvo.classList.contains("rola-alvo")) return;
    Array.prototype.slice.call(alvo.childNodes).forEach(function (no) {
      if (no.nodeType !== 3 || !no.nodeValue.trim()) return;
      var texto = no.nodeValue.trim(), n = 0;
      var caixa = document.createElement("span");
      caixa.className = "rola";
      caixa.innerHTML = '<span class="sr-only">' + esc(texto) + '</span><span class="rola__linha" aria-hidden="true">' +
        texto.split(/\s+/).map(function (palavra) {          // cada palavra recorta as próprias letras e pode quebrar linha
          return '<span class="rola__p">' + palavra.split("").map(function (c) {
            return '<span class="rola__c" style="--i:' + (n++) + '">' + esc(c) + "</span>";
          }).join("") + "</span>";
        }).join(" ") + "</span>";
      alvo.replaceChild(caixa, no);
    });
    if (alvo.querySelector(".rola")) alvo.classList.add("rola-alvo");
  }
  document.querySelectorAll(".menu a, .botao").forEach(rolarTexto);

  /* ---------- Galerias com corte diagonal (Estrutura e ambiente) ----------
     Uma foto por vez. A troca acontece só quando a pessoa age sobre a foto:
     - mouse sobre a foto + roda: troca (para baixo = próxima, para cima = anterior). Fora da foto,
       a roda só rola a página. Na primeira/última foto, a roda volta a rolar a página;
     - clique com o botão esquerdo: próxima (da última volta para a primeira);
     - toque: deslizar para os lados troca; tocar passa para a próxima; deslizar para cima/baixo rola a página;
     - teclado: com o foco na foto, ← → (ou Enter/Espaço para a próxima); os traços levam a cada foto.
     A nova foto entra por uma borda inclinada de 8° que atravessa o quadro, com fio amarelo;
     as fotos não se movem, só a máscara. Movimento reduzido: troca imediata. Sem JS: fotos em lista. */
  document.querySelectorAll("[data-sequencia]").forEach(function (raiz) {
    var fotos = dados[raiz.getAttribute("data-sequencia")] || [];
    var rotuloPendente = raiz.getAttribute("data-pendente");
    var n = fotos.length || 3;
    var nome = raiz.getAttribute("aria-label") || "Fotos";
    var quadros = (fotos.length ? fotos : [1, 2, 3]).map(function (f, i) {
      var rot = 'role="group" aria-roledescription="foto" aria-label="Foto ' + (i + 1) + " de " + n + '"';
      if (!fotos.length) return '<div class="sequencia__quadro sequencia__quadro--pendente" ' + rot + "><strong>Pendente</strong><p>" + esc(rotuloPendente) + " (espaço " + f + ")</p></div>";
      return '<figure class="sequencia__quadro" ' + rot + '><img src="' + esc(f.src) + '" alt="' + esc(f.alt || f.legenda || "") + '" loading="lazy" draggable="false">' +
        (f.amostra ? '<span class="provisorio carrossel__selo">Amostra provisória</span>' : "") +
        (f.legenda ? '<figcaption class="carrossel__legenda">' + esc(f.legenda) + "</figcaption>" : "") + "</figure>";
    });
    raiz.innerHTML =
      '<div class="sequencia__palco" tabindex="0" data-lenis-prevent aria-label="' + esc(nome) + ': role sobre a foto, clique ou use as setas para trocar">' +
        quadros.join("") + '<span class="sequencia__linha" aria-hidden="true"></span></div>' +
      '<div class="carrossel__controles sequencia__controles">' +
        '<p class="carrossel__contador" aria-live="polite"><span class="carrossel__n">01</span><span class="carrossel__de">/ ' + dois(n) + "</span></p>" +
        '<div class="carrossel__series" role="group" aria-label="Escolher a foto">' + quadros.map(function (_, i) {
          return '<button type="button" class="carrossel__ponto carrossel__serie" aria-label="Ver a foto ' + (i + 1) + " de " + n + '"><span class="carrossel__carga"></span></button>';
        }).join("") + "</div>" +
        '<p class="carrossel__dica" aria-hidden="true"><span class="linhas-velocidade linhas-velocidade--mini"><span></span><span></span><span></span></span>' +
          '<span class="dica-mouse">Role sobre a foto ou clique para trocar</span><span class="dica-toque">Deslize ou toque na foto para trocar</span></p>' +
      "</div>";
    raiz.classList.add("sequencia--galeria");

    var palco = raiz.querySelector(".sequencia__palco");
    var itens = raiz.querySelectorAll(".sequencia__quadro");
    var linha = raiz.querySelector(".sequencia__linha");
    var pontos = raiz.querySelectorAll(".carrossel__ponto");
    var numero = raiz.querySelector(".carrossel__n");
    var mqRed = window.matchMedia("(prefers-reduced-motion: reduce)");
    var atual = 0, animando = false, acumulado = 0, ultimaTroca = 0;

    function mascara(el, y1, y2, de) {   // de cima (true) ou de baixo: área visível da foto
      el.style.clipPath = de
        ? "polygon(0 0, 100% 0, 100% " + y2.toFixed(1) + "px, 0 " + y1.toFixed(1) + "px)"
        : "polygon(0 " + y1.toFixed(1) + "px, 100% " + y2.toFixed(1) + "px, 100% 100%, 0 100%)";
    }
    function marcar() {
      pontos.forEach(function (p, j) { p.setAttribute("aria-current", String(j === atual)); p.classList.toggle("carrossel__ponto--feito", j < atual); });
      numero.textContent = dois(atual + 1);
      itens.forEach(function (q, j) {
        q.classList.toggle("sequencia__quadro--atual", j === atual);
        q.setAttribute("aria-hidden", String(j !== atual));
      });
    }
    function ir(alvo) {
      alvo = Math.max(0, Math.min(n - 1, alvo));
      if (alvo === atual || animando) return false;
      var novo = itens[alvo], frente = alvo > atual;
      itens.forEach(function (q) { q.style.zIndex = ""; });
      itens[atual].style.zIndex = "1"; novo.style.zIndex = "2";
      var antigo = atual;
      atual = alvo; marcar();
      if (mqRed.matches) { novo.style.clipPath = "none"; itens[antigo].style.zIndex = ""; return true; }
      var W = palco.clientWidth, H = palco.clientHeight, queda = W * Math.tan(8 * Math.PI / 180);
      var t0 = performance.now(), dur = 720;
      animando = true; linha.style.opacity = "1";
      (function passo(t) {
        var k = Math.min(1, (t - t0) / dur);
        var e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
        var y1, y2;
        if (frente) {           // a próxima sobe de baixo para cima
          y1 = (1 - e) * (H + queda); y2 = y1 - queda;
          mascara(novo, y1, y2, false);
        } else {                // a anterior desce de cima para baixo
          y2 = e * (H + queda); y1 = y2 - queda;
          mascara(novo, y1, y2, true);
        }
        linha.style.clipPath = "polygon(0 " + (y1 - 2).toFixed(1) + "px, 100% " + (y2 - 2).toFixed(1) + "px, 100% " + (y2 + 2).toFixed(1) + "px, 0 " + (y1 + 2).toFixed(1) + "px)";
        if (k < 1) requestAnimationFrame(passo);
        else { novo.style.clipPath = "none"; itens[antigo].style.zIndex = ""; linha.style.opacity = "0"; animando = false; ultimaTroca = performance.now(); }
      })(t0);
      return true;
    }

    /* Roda do mouse: só sobre a foto. Nas pontas, deixa a página rolar. */
    palco.addEventListener("wheel", function (e) {
      if (e.ctrlKey) return;                                    // zoom do navegador
      var dir = e.deltaY > 0 ? 1 : e.deltaY < 0 ? -1 : 0;
      if (!dir) return;
      var temPara = dir > 0 ? atual < n - 1 : atual > 0;
      if (!temPara && !animando) return;                         // fim da galeria: rola a página
      e.preventDefault();
      if (animando || performance.now() - ultimaTroca < 250) { acumulado = 0; return; }
      acumulado += e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
      if (Math.abs(acumulado) >= 40) { acumulado = 0; ir(atual + dir); }
    }, { passive: false });
    palco.addEventListener("mouseleave", function () { acumulado = 0; });

    /* Clique (botão esquerdo) e toque */
    var inicio = null;
    palco.addEventListener("pointerdown", function (e) { if (e.button === 0) inicio = { x: e.clientX, y: e.clientY, tipo: e.pointerType }; });
    palco.addEventListener("pointerup", function (e) {
      if (!inicio || e.button !== 0) return;
      var dx = e.clientX - inicio.x, dy = e.clientY - inicio.y, tipo = inicio.tipo; inicio = null;
      if (tipo === "touch" && Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) { ir(atual + (dx < 0 ? 1 : -1)); return; }
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) ir(atual < n - 1 ? atual + 1 : 0);
    });
    palco.addEventListener("pointercancel", function () { inicio = null; });

    /* Teclado */
    palco.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); ir(atual + 1); }
      else if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); ir(atual - 1); }
      else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); ir(atual < n - 1 ? atual + 1 : 0); }
      else if (e.key === "Home") { e.preventDefault(); ir(0); }
      else if (e.key === "End") { e.preventDefault(); ir(n - 1); }
    });
    pontos.forEach(function (p, j) { p.addEventListener("click", function () { ir(j); }); });
    marcar();
  });

  document.querySelectorAll("[data-carrossel]").forEach(function (raiz) {
    var fotos = dados[raiz.getAttribute("data-carrossel")] || [];
    var rotuloPendente = raiz.getAttribute("data-pendente");
    var total = fotos.length || 3;
    var slides = fotos.length
      ? fotos.map(function (f, i) {
          return '<figure class="carrossel__slide" role="group" aria-roledescription="slide" aria-label="Foto ' + (i + 1) + " de " + total + '">' +
            '<img src="' + esc(f.src) + '" alt="' + esc(f.alt || f.legenda || "") + '" loading="lazy" draggable="false">' +
            (f.amostra ? '<span class="provisorio carrossel__selo">Amostra provisória</span>' : "") +
            (f.legenda ? '<figcaption class="carrossel__legenda">' + esc(f.legenda) + "</figcaption>" : "") + "</figure>";
        })
      : [1, 2, 3].map(function (n) {
          return '<div class="carrossel__slide carrossel__slide--pendente" role="group" aria-roledescription="slide">' +
            "<strong>Pendente</strong><p>" + esc(rotuloPendente) + " (espaço " + n + ")</p></div>";
        });

    raiz.innerHTML =
      '<div class="carrossel__trilho" tabindex="0" aria-label="' + esc(raiz.getAttribute("aria-label") || "Fotos") + ': use as setas do teclado para passar">' + slides.join("") + "</div>" +
      '<div class="carrossel__controles">' +
        '<p class="carrossel__contador" aria-live="polite"><span class="carrossel__n">01</span><span class="carrossel__de">/ ' + dois(total) + "</span></p>" +
        '<div class="carrossel__series" role="group" aria-label="Escolher a foto">' + slides.map(function (_, i) {
          return '<button type="button" class="carrossel__ponto carrossel__serie" aria-label="Ver a foto ' + (i + 1) + " de " + total + '"><span class="carrossel__carga"></span></button>';
        }).join("") + "</div>" +
        '<p class="carrossel__dica" aria-hidden="true"><span class="linhas-velocidade linhas-velocidade--mini"><span></span><span></span><span></span></span>Arraste para ver mais</p>' +
      "</div>";

    var trilho = raiz.querySelector(".carrossel__trilho");
    var itens = raiz.querySelectorAll(".carrossel__slide");
    var pontos = raiz.querySelectorAll(".carrossel__ponto");
    var numero = raiz.querySelector(".carrossel__n");
    var indice = -1;

    function noFim() { return trilho.scrollLeft + trilho.clientWidth >= trilho.scrollWidth - 2; }
    function atual() {
      if (noFim() && trilho.scrollLeft > 2) return itens.length - 1;
      var esq = trilho.scrollLeft, melhor = 0, dist = Infinity;
      itens.forEach(function (s, i) {
        var d = Math.abs(s.offsetLeft - trilho.offsetLeft - esq);
        if (d < dist) { dist = d; melhor = i; }
      });
      return melhor;
    }
    function posicao(i) { return Math.min(itens[i].offsetLeft - trilho.offsetLeft, trilho.scrollWidth - trilho.clientWidth); }
    function irPara(i) {
      i = Math.max(0, Math.min(itens.length - 1, i));
      var x = posicao(i);
      if (window.gsap && !mqMov.matches) {
        trilho.style.scrollSnapType = "none";
        window.gsap.killTweensOf(trilho);
        window.gsap.to(trilho, { scrollLeft: x, duration: 0.7, ease: "power3.out", onComplete: function () { trilho.style.scrollSnapType = ""; atualizar(); } });
      } else {
        trilho.scrollTo({ left: x, behavior: mqMov.matches ? "auto" : "smooth" });
      }
    }
    function atualizar() {
      var i = atual();
      if (i === indice) return;
      indice = i;
      pontos.forEach(function (p, j) {
        p.setAttribute("aria-current", String(j === i));
        p.classList.toggle("carrossel__ponto--feito", j < i);
      });
      itens.forEach(function (s, j) { s.classList.toggle("carrossel__slide--atual", j === i); });
      numero.textContent = dois(i + 1);
    }
    pontos.forEach(function (p, j) { p.addEventListener("click", function () { irPara(j); }); });
    trilho.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); irPara(atual() + 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); irPara(atual() - 1); }
    });

    /* Arrastar com o mouse (no toque, a rolagem nativa já arrasta) */
    var arrasto = null, moveu = false;
    trilho.addEventListener("pointerdown", function (e) {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      if (window.gsap) window.gsap.killTweensOf(trilho);
      arrasto = { x: e.clientX, esq: trilho.scrollLeft, de: atual() }; moveu = false;
      trilho.style.scrollSnapType = "none"; trilho.classList.add("carrossel__trilho--arrastando");
    });
    window.addEventListener("pointermove", function (e) {
      if (!arrasto) return;
      var dx = e.clientX - arrasto.x;
      if (Math.abs(dx) > 6) moveu = true;
      trilho.scrollLeft = arrasto.esq - dx;
    });
    window.addEventListener("pointerup", function (e) {
      if (!arrasto) return;
      var dx = e.clientX - arrasto.x, de = arrasto.de;
      arrasto = null; trilho.classList.remove("carrossel__trilho--arrastando");
      if (!moveu) { trilho.style.scrollSnapType = ""; return; }
      irPara(dx < -40 ? de + 1 : dx > 40 ? de - 1 : de);
    });
    /* Clique na foto vizinha: passa para ela */
    itens.forEach(function (s, j) {
      s.addEventListener("click", function (e) {
        if (moveu) { e.preventDefault(); moveu = false; return; }
        if (j !== atual()) irPara(j);
      });
    });

    var t;
    trilho.addEventListener("scroll", function () { clearTimeout(t); t = setTimeout(atualizar, 60); }, { passive: true });
    window.addEventListener("resize", function () { indice = -1; atualizar(); });
    atualizar();
  });

  /* ---------- WhatsApp ---------- */
  var numero = String(dados.whatsapp || "").replace(/\D/g, "");
  var aviso = document.getElementById("aviso-flutuante");
  var timerAviso;

  function mostrarAviso(texto) {
    aviso.textContent = texto;
    aviso.hidden = false;
    clearTimeout(timerAviso);
    timerAviso = setTimeout(function () { aviso.hidden = true; }, 5000);
  }

  function linkWhatsapp(mensagem) {
    return "https://wa.me/" + numero + "?text=" + encodeURIComponent(mensagem);
  }

  function abrirWhatsapp(mensagem) {
    if (!numero) {
      mostrarAviso("Pendente: o número do WhatsApp da recepção ainda não foi informado. Quando for configurado, este botão abre a conversa.");
      return false;
    }
    window.open(linkWhatsapp(mensagem), "_blank", "noopener");
    return true;
  }

  document.addEventListener("click", function (e) {
    var alvo = e.target.closest("[data-whatsapp]");
    if (alvo) abrirWhatsapp(alvo.getAttribute("data-whatsapp"));
  });

  /* ---------- Aula experimental (ação principal) ---------- */
  var form = document.getElementById("form-aula");
  var resultado = document.getElementById("resultado-aula");

  function erro(id, msg) {
    var el = document.getElementById("erro-" + id);
    if (el) el.textContent = msg || "";
  }

  form.aceite.addEventListener("change", function () {
    if (form.aceite.checked) { erro("aceite"); form.aceite.removeAttribute("aria-invalid"); }
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var nome = form.nome.value.trim();
    var exp = form.querySelector('input[name="experiencia"]:checked');
    var periodo = form.querySelector('input[name="periodo"]:checked');
    var obs = form.obs.value.trim();
    var ok = true;

    if (!nome) { erro("nome", "Informe seu nome."); form.nome.setAttribute("aria-invalid", "true"); ok = false; }
    else { erro("nome"); form.nome.removeAttribute("aria-invalid"); }
    if (!exp) { erro("experiencia", "Escolha uma opção."); ok = false; } else { erro("experiencia"); }
    if (!form.aceite.checked) { erro("aceite", "Para enviar, marque que leu a Política de privacidade e autoriza o uso dos dados."); form.aceite.setAttribute("aria-invalid", "true"); ok = false; }
    else { erro("aceite"); form.aceite.removeAttribute("aria-invalid"); }

    if (!ok) {
      (form.querySelector('#nome[aria-invalid="true"]') || (!exp && form.querySelector('input[name="experiencia"]')) || form.aceite).focus();
      return;
    }

    var linhas = [
      "Olá! Quero agendar uma aula experimental na Rummofit.",
      "",
      "Nome: " + nome,
      "Experiência: " + exp.value
    ];
    if (periodo) linhas.push("Período preferido: " + periodo.value);
    if (obs) linhas.push("Observação: " + obs);
    var mensagem = linhas.join("\n");

    if (abrirWhatsapp(mensagem)) {
      resultado.setAttribute("data-estado", "ok");
      resultado.innerHTML = icone("fill", "check-circle") + " <strong>Pronto!</strong> Abrimos o WhatsApp da recepção com o seu pedido. Agora é só enviar a mensagem por lá. " +
        'Se a janela não abriu, <a href="' + esc(linkWhatsapp(mensagem)) + '" target="_blank" rel="noopener">clique aqui</a>.';
    } else {
      resultado.setAttribute("data-estado", "pendente");
      resultado.innerHTML = icone("bold", "info") + " <strong>Pendente:</strong> o número do WhatsApp da recepção ainda não foi configurado. " +
        "Esta é a mensagem que seria enviada:<pre>" + esc(mensagem) + "</pre>";
    }
    resultado.hidden = false;
  });
})();
