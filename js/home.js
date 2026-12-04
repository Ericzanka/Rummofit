/* Rummofit — página inicial: níveis, roteiro de rolagem, título que carrega,
 * pó de magnésio, trilho de séries, Lenis, GSAP + ScrollTrigger e Three.js.
 * Regras: styleguide.html, seções 07, 10 e 11. Tudo funciona sem as bibliotecas:
 * sem GSAP o roteiro usa JavaScript simples; sem Three.js o halter fica em SVG.
 * Os links de "Agendar aula" e o WhatsApp não dependem deste arquivo.
 */
(function () {
  "use strict";

  var raiz = document.documentElement;
  var mqReduzido = window.matchMedia("(prefers-reduced-motion: reduce)");
  var temIO = "IntersectionObserver" in window;
  var libs = { gsap: !!window.gsap, st: !!window.ScrollTrigger, lenis: !!window.Lenis };
  var URL_THREE = "https://cdn.jsdelivr.net/npm/three@0.187.0/build/three.module.min.js";

  function temWebGL() {
    try { var c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); }
    catch (e) { return false; }
  }

  /* ---------- Nível do aparelho (seção 11) ---------- */
  function nivel() {
    if (mqReduzido.matches) return "minimo";
    var c = navigator.connection;
    if (c && (c.saveData || /2g$/.test(c.effectiveType || ""))) return "leve";
    if (navigator.deviceMemory && navigator.deviceMemory <= 2) return "leve";
    if (!temWebGL()) return "leve";
    return "completo";
  }
  var NIVEL = nivel();
  raiz.dataset.nivel = NIVEL;
  if (NIVEL !== "minimo") raiz.classList.add("anima");

  /* ---------- Entradas dos capítulos (séries, descanso, finalização) ---------- */
  var entradas = document.querySelectorAll(".entra, .grade");
  function prepararGrade(g) {
    Array.prototype.forEach.call(g.children, function (filho, i) { filho.style.setProperty("--i", String(Math.min(i, 6))); });
  }
  document.querySelectorAll(".grade").forEach(prepararGrade);
  if (NIVEL === "minimo" || !temIO) {
    entradas.forEach(function (e) { e.classList.add("visivel"); });
  } else {
    /* As entradas se repetem: entram ao descer, voltam ao sair da tela (subindo ou descendo)
       e entram de novo a cada passagem. Não some o que estiver com o foco do teclado. */
    var ioE = new IntersectionObserver(function (lista) {
      lista.forEach(function (e) {
        if (e.isIntersecting) e.target.classList.add("visivel");
        else if (!e.target.contains(document.activeElement)) e.target.classList.remove("visivel");
      });
    }, { rootMargin: "0px 0px -12% 0px", threshold: 0.08 });
    entradas.forEach(function (e) { ioE.observe(e); });
  }

  /* ---------- Título que carrega + rastro (seção 10, efeito 1) ---------- */
  var titulos = document.querySelectorAll(".titulo-carga");
  if (NIVEL === "minimo" || !temIO) {
    titulos.forEach(function (t) { t.classList.add("carregado"); });
  } else {
    /* O título enche ao entrar e esvazia ao sair, a cada passagem */
    var ioT = new IntersectionObserver(function (lista) {
      lista.forEach(function (e) { e.target.classList.toggle("carregado", e.isIntersecting); });
    }, { threshold: 0.5 });
    titulos.forEach(function (t) { ioT.observe(t); });
  }
  function rastro(el) {
    if (NIVEL === "minimo") return;
    var r = el.querySelector(".rastro"); if (!r) return;
    r.classList.remove("ativo"); void r.offsetWidth; r.classList.add("ativo");
    clearTimeout(r._t); r._t = setTimeout(function () { r.classList.remove("ativo"); }, 1000);
  }
  if (window.matchMedia("(hover: hover)").matches) {
    titulos.forEach(function (t) { t.addEventListener("mouseenter", function () { rastro(t); }); });
  }

  /* ---------- Topo sobre a capa: transparente enquanto a capa está atrás dele ---------- */
  var capaTopo = document.getElementById("inicio");
  var topo = document.getElementById("topo");
  function atualizarTopo() {
    if (!capaTopo || !topo) return;
    var sobre = capaTopo.getBoundingClientRect().bottom > topo.offsetHeight + 60;
    raiz.classList.toggle("topo-sobre", sobre);
  }
  atualizarTopo();

  /* ---------- Trilho de séries e progresso fino ---------- */
  var linksTrilho = document.querySelectorAll("#trilho a");
  var barra = document.getElementById("progresso-pagina");
  function marcarCapitulo(nome) {
    linksTrilho.forEach(function (a) { a.setAttribute("aria-current", String(a.dataset.capitulo === nome)); });
  }
  if (temIO) {
    var ioC = new IntersectionObserver(function (lista) {
      lista.forEach(function (e) { if (e.isIntersecting) marcarCapitulo(e.target.dataset.capitulo); });
    }, { rootMargin: "-45% 0px -45% 0px" });
    document.querySelectorAll("[data-capitulo].capitulo").forEach(function (c) { ioC.observe(c); });
  }
  var pedidoP = false;
  function progresso() {
    pedidoP = false;
    atualizarTopo();
    var total = document.documentElement.scrollHeight - window.innerHeight;
    var p = total > 0 ? Math.min(1, Math.max(0, window.scrollY / total)) : 0;
    if (barra) barra.style.transform = "scaleX(" + p.toFixed(4) + ")";
  }
  window.addEventListener("scroll", function () { if (!pedidoP) { pedidoP = true; requestAnimationFrame(progresso); } }, { passive: true });
  progresso();

  /* ---------- Pó de magnésio (seção 10, efeito 3): só no nível completo ---------- */
  var cv = document.getElementById("po-magnesio");
  if (cv && NIVEL === "completo") {
    var ctx = cv.getContext("2d"), parts = [], rodando = false, visivelP = true, rafP = 0, ultimoP = 0;
    var dimensionar = function () {
      var r = cv.getBoundingClientRect(), d = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.max(1, r.width * d); cv.height = Math.max(1, r.height * d); ctx.setTransform(d, 0, 0, d, 0, 0);
    };
    var criar = function () {
      var r = cv.getBoundingClientRect(), n = r.width < 600 ? 20 : 40; parts = [];
      for (var i = 0; i < n; i++) parts.push({ x: Math.random() * r.width, y: Math.random() * r.height, s: 1 + Math.random() * 1.5, v: 6 + Math.random() * 12, d: (Math.random() - 0.5) * 6, a: 0.25 + Math.random() * 0.45, am: Math.random() < 0.15 });
    };
    var desenhar = function () {
      var r = cv.getBoundingClientRect(); ctx.clearRect(0, 0, r.width, r.height);
      parts.forEach(function (p) { ctx.beginPath(); ctx.fillStyle = p.am ? "rgba(252,199,6," + p.a + ")" : "rgba(245,245,245," + p.a + ")"; ctx.arc(p.x, p.y, p.s, 0, Math.PI * 2); ctx.fill(); });
    };
    var passoP = function (t) {
      if (!rodando) return;
      var dt = ultimoP ? Math.min((t - ultimoP) / 1000, 0.05) : 0; ultimoP = t;
      var r = cv.getBoundingClientRect();
      parts.forEach(function (p) { p.y -= p.v * dt; p.x += p.d * dt; if (p.y < -4) { p.y = r.height + 4; p.x = Math.random() * r.width; } });
      desenhar(); rafP = requestAnimationFrame(passoP);
    };
    var iniciarP = function () {
      cancelAnimationFrame(rafP); rodando = false; ultimoP = 0;
      if (visivelP) { rodando = true; rafP = requestAnimationFrame(passoP); }
    };
    dimensionar(); criar(); desenhar(); iniciarP();
    window.addEventListener("resize", function () { dimensionar(); criar(); desenhar(); });
    if (temIO) new IntersectionObserver(function (l) { visivelP = l[0].isIntersecting; iniciarP(); }).observe(cv);
  } else if (cv) {
    cv.hidden = true;
  }

  /* ---------- Lenis: rolagem suave só no nível completo ---------- */
  var lenis = null;
  function rafLenis(t) { if (lenis) lenis.raf(t * 1000); }
  if (NIVEL === "completo" && libs.lenis) {
    document.querySelectorAll(".menu, .carrossel__trilho, textarea, pre").forEach(function (e) { e.setAttribute("data-lenis-prevent", ""); });
    lenis = new window.Lenis({ lerp: 0.1, anchors: { offset: -80 }, autoRaf: !libs.gsap });
    if (libs.gsap) {
      if (libs.st) lenis.on("scroll", window.ScrollTrigger.update);
      window.gsap.ticker.add(rafLenis);
      window.gsap.ticker.lagSmoothing(0);
    }
  }

  /* ---------- Fase 1 (aquecimento): o halter da capa gira devagar e sobe ---------- */
  var capa = document.getElementById("inicio");
  var halter = document.getElementById("capa-halter");
  var foto = document.getElementById("capa-foto");
  var estado = { incl: -8, sobe: 0, escala: 1, giro: 0 };   // incl em graus; sobe em % da altura do objeto
  var r3 = null;
  function desenharHalter() {
    if (r3) return;
    if (halter) halter.style.transform = "translateY(" + (-estado.sobe) + "%) rotate(" + estado.incl.toFixed(2) + "deg) scale(" + estado.escala.toFixed(3) + ")";
  }
  function progressoCapa() {
    var r = capa.getBoundingClientRect(), total = r.height;
    return total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0;
  }
  function aplicarCapa(p) {
    estado.incl = -8 - 12 * p;      // de 8° para 20°
    estado.sobe = 40 * p;
    estado.escala = 1 + 0.12 * p;
    estado.giro = p * 1.6;
    if (foto) foto.style.transform = "translateY(" + (p * 10).toFixed(2) + "%) scale(1.08)";   // a foto desce mais devagar que o texto
    desenharHalter();
  }
  if (capa && NIVEL !== "minimo") {
    if (libs.gsap && libs.st) {
      window.gsap.registerPlugin(window.ScrollTrigger);
      var alvo = { p: 0 };
      window.gsap.to(alvo, {
        p: 1, ease: "none",
        scrollTrigger: { trigger: capa, start: "top top", end: "bottom top", scrub: 0.8 },
        onUpdate: function () { aplicarCapa(alvo.p); }
      });
    } else {
      var pedidoC = false;
      window.addEventListener("scroll", function () {
        if (pedidoC) return; pedidoC = true;
        requestAnimationFrame(function () { pedidoC = false; aplicarCapa(progressoCapa()); });
      }, { passive: true });
    }
    aplicarCapa(progressoCapa());
  }

  /* ---------- Three.js: halter 3D na capa, só no nível completo ---------- */
  function iniciar3D() {
    var canvas = document.getElementById("capa-3d");
    if (!canvas || !capa) return;
    import(URL_THREE).then(function (THREE) {
      var renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      var cena = new THREE.Scene();
      var cam = new THREE.PerspectiveCamera(35, 1, 0.1, 100); cam.position.set(0, 0, 9);
      cena.add(new THREE.HemisphereLight(0xffffff, 0x222222, 1.1));
      var chave = new THREE.DirectionalLight(0xffffff, 2.2); chave.position.set(-3, 4, 5); cena.add(chave);
      var recorte = new THREE.DirectionalLight(0xFCC706, 3.4); recorte.position.set(5, 1, -2); cena.add(recorte);
      var metal = new THREE.MeshStandardMaterial({ color: 0x3a3a3e, metalness: 0.7, roughness: 0.4 });
      var cromo = new THREE.MeshStandardMaterial({ color: 0xcfcfd4, metalness: 1, roughness: 0.3 });
      var filete = new THREE.MeshStandardMaterial({ color: 0xFCC706, emissive: 0xFCC706, emissiveIntensity: 0.6 });
      var g = new THREE.Group();
      function cil(r, h, m, x) { var me = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 48), m); me.rotation.z = Math.PI / 2; me.position.x = x; g.add(me); }
      cil(0.12, 6, cromo, 0);
      [-1, 1].forEach(function (l) {
        cil(1.1, 0.35, metal, l * 1.75); cil(0.8, 0.25, metal, l * 1.35); cil(0.22, 0.2, cromo, l * 1.08);
        var anel = new THREE.Mesh(new THREE.TorusGeometry(1.06, 0.025, 8, 64), filete); anel.rotation.y = Math.PI / 2; anel.position.x = l * 1.93; g.add(anel);
      });
      cena.add(g);
      function ajustar() {
        var w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
        renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
        var estreito = w < 520; g.scale.setScalar(estreito ? 0.62 : 0.78);
      }
      var ocioso = 0, ultimo = 0, visivel = true, raf = 0;
      function quadro(t) {
        var dt = ultimo ? Math.min((t - ultimo) / 1000, 0.05) : 0; ultimo = t;
        ocioso += dt * 0.25;
        g.rotation.set(0.35, ocioso + estado.giro, estado.incl * Math.PI / 180);
        g.position.y = estado.sobe * 0.02;
        renderer.render(cena, cam);
        if (visivel) raf = requestAnimationFrame(quadro);
      }
      if ("ResizeObserver" in window) new ResizeObserver(ajustar).observe(canvas);
      raiz.classList.add("com-3d");
      r3 = true;
      ajustar();
      if (temIO) new IntersectionObserver(function (l) {
        visivel = l[0].isIntersecting; cancelAnimationFrame(raf); ultimo = 0;
        if (visivel) raf = requestAnimationFrame(quadro);
      }).observe(capa);
      raf = requestAnimationFrame(quadro);
    }).catch(function () { /* sem internet ou bloqueado: continua o halter em SVG */ });
  }
  if (NIVEL === "completo") {
    var depois = function () { ("requestIdleCallback" in window) ? window.requestIdleCallback(iniciar3D, { timeout: 2500 }) : setTimeout(iniciar3D, 1200); };
    if (document.readyState === "complete") depois(); else window.addEventListener("load", depois);
  }

  /* Se o aparelho passar a pedir movimento reduzido, a página se aquieta na próxima visita;
     nesta, ao menos os títulos e as entradas ficam completos. */
  if (mqReduzido.addEventListener) mqReduzido.addEventListener("change", function () {
    if (mqReduzido.matches) {
      titulos.forEach(function (t) { t.classList.add("carregado"); });
      entradas.forEach(function (e) { e.classList.add("visivel"); });
      raiz.classList.remove("anima");
    }
  });
})();
