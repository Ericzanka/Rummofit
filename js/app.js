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
    marca.innerHTML = '<img class="marca__logo" src="' + esc(dados.logo) + '" alt="" width="264" height="40">';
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

  renderLista("lista-planos", dados.planos, function (p) {
    return '<article class="cartao' + (p.destaque ? " cartao--destaque" : "") + '"><h3>' + esc(p.nome) + "</h3>" +
      '<p class="plano__preco">' + esc(p.preco) + " <small>" + esc(p.periodo || "") + "</small></p>" +
      "<p>" + esc(p.descricao) + "</p>" +
      '<button type="button" class="botao botao--principal botao--largo" data-whatsapp="' +
      esc("Olá! Tenho interesse no plano " + p.nome + " da Rummofit.") + '">Quero este plano' + icone("bold", "arrow-right", "seta") + "</button></article>";
  }, "Tabela atualizada de planos e mensalidades, aguardando envio pela academia.");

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
    document.getElementById("rodape-endereco").textContent = dados.endereco;
  }
  document.getElementById("ano").textContent = new Date().getFullYear();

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

    if (!ok) {
      (form.querySelector('[aria-invalid="true"]') || form.querySelector('input[name="experiencia"]')).focus();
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
