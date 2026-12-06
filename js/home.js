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

  var CORTE = { o: 0 };   // sobreposição (px) entre o Início e a Estrutura; definida pelo corte que atravessa



  /* ---------- Topo sobre a capa: transparente enquanto a capa está atrás dele ---------- */
  var capaTopo = document.getElementById("inicio");
  var topo = document.getElementById("topo");
  function atualizarTopo() {
    if (!capaTopo || !topo) return;
    // Transparente só no alto da página; ao começar a rolar ganha fundo, para o texto da capa
    // não passar por baixo dos links do menu
    var sobre = window.scrollY < 24;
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
    window.rummofitLenis = lenis;   // a sequência de fotos usa para pular até uma foto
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


  /* ---------- Corte diagonal que atravessa a tela: passagem Início → Estrutura ----------
     A Estrutura fica por baixo do fim da capa, e uma máscara (clip-path) com a borda inclinada
     sobe pela tela conforme a rolagem: as fotos e os textos não se movem, só o corte passa.
     Sequência: capa estável → o corte atravessa o quadro → a Estrutura se estabelece.
     Usa a rolagem nativa (com ou sem Lenis): não prende a roda, não fixa a seção na tela.
     Movimento reduzido ou tela baixa: os dois capítulos seguem um depois do outro, sem sobreposição. */
  var secCorte = document.getElementById("estrutura");
  var focoNoCorte = false, pedidoCorte = false;
  function corteBase() { var w = window.innerWidth; return w <= 760 ? 40 : Math.min(110, Math.max(36, w * 0.07)); }
  function modoCorte() {
    if (!secCorte || !capa) return;
    var cabe = window.innerHeight >= 540;
    var vivo = NIVEL !== "minimo" && !mqReduzido.matches && cabe;
    raiz.classList.toggle("corte-vivo", vivo);
    raiz.classList.toggle("corte-fluxo", !vivo);
    var vh = window.innerHeight;
    CORTE.o = vivo ? Math.round(Math.min(480, Math.max(240, vh * (window.innerWidth <= 760 ? 0.38 : 0.45)))) : 0;
    raiz.style.setProperty("--corte-o", CORTE.o + "px");
    atualizarCorte();
  }
  function atualizarCorte() {
    pedidoCorte = false;
    if (!raiz.classList.contains("corte-vivo")) { secCorte.style.removeProperty("--corte-l"); secCorte.style.removeProperty("--corte-r"); return; }
    var vh = window.innerHeight, c = corteBase(), o = CORTE.o;
    var fimDaCapa = secCorte.getBoundingClientRect().top + o;           // onde a capa termina, na tela
    var curso = Math.max(200, vh - 90 - o);                             // termina quando a Estrutura encosta no topo
    var p = Math.min(1, Math.max(0, (vh - fimDaCapa) / curso));         // 0: capa estável · 1: Estrutura estabelecida
    if (focoNoCorte) p = 1;                                             // teclado: nada fica escondido sob o corte
    var e = 1 - Math.pow(1 - p, 3);                                     // entra rápido e assenta (curva da marca)
    // Borda: começa no fim da capa, mais inclinada (muda de direção), e termina no corte de 8° do guia
    var l = c + (o - c) * (1 - e);
    var r = 0 + (o - c * 2.6) * (1 - e);
    secCorte.style.setProperty("--corte-l", l.toFixed(1) + "px");
    secCorte.style.setProperty("--corte-r", Math.max(0, r).toFixed(1) + "px");
    secCorte.style.setProperty("--corte-linha", p > 0.02 && p < 0.985 ? "1" : "0");
  }
  if (secCorte && capa) {
    modoCorte();
    window.addEventListener("scroll", function () { if (!pedidoCorte) { pedidoCorte = true; requestAnimationFrame(atualizarCorte); } }, { passive: true });
    window.addEventListener("resize", modoCorte);
    if (mqReduzido.addEventListener) mqReduzido.addEventListener("change", modoCorte);
    secCorte.addEventListener("focusin", function () { focoNoCorte = true; atualizarCorte(); });
    secCorte.addEventListener("focusout", function (ev) { if (!secCorte.contains(ev.relatedTarget)) { focoNoCorte = false; atualizarCorte(); } });
  }


  /* ---------- Pista horizontal (Estrutura e ambiente) ----------
     Ao chegar nas fotos, a faixa fica presa na tela e a rolagem para baixo vira movimento lateral
     (as fotos passam da direita para a esquerda; para cima, voltam). Quando a última foto entra,
     a página volta a descer. Tudo vem da rolagem nativa (roda, toque, teclado, barra de rolagem):
     nada captura a roda. Movimento reduzido, nível mínimo ou tela baixa: faixa com rolagem lateral comum. */
  var pista = document.querySelector("[data-pista]");
  if (pista) {
    var pVisor = pista.querySelector(".pista__visor"), pTrilha = pista.querySelector(".pista__trilha"), pBarra = pista.querySelector(".pista__barra");
    var pDist = 0, pRaf = 0;
    var moverPista = function () {
      pRaf = 0;
      if (!pista.classList.contains("pista--viva")) return;
      var topo = parseFloat(getComputedStyle(pVisor).top) || 0;
      var p = pDist ? Math.max(0, Math.min(1, (topo - pista.getBoundingClientRect().top) / pDist)) : 0;
      pTrilha.style.transform = "translate3d(" + (-p * pDist).toFixed(1) + "px, 0, 0)";
      if (pBarra) pBarra.style.setProperty("--p", p.toFixed(4));
    };
    var modoPista = function () {
      var viva = NIVEL !== "minimo" && !mqReduzido.matches && window.innerHeight >= 500;
      pista.classList.toggle("pista--viva", viva);
      if (viva) {
        pVisor.removeAttribute("tabindex");
        pVisor.scrollLeft = 0;
        pDist = Math.max(0, pTrilha.scrollWidth - pVisor.clientWidth);
        pista.style.height = (pVisor.offsetHeight + pDist) + "px";   // cada pixel lateral = um pixel de rolagem
      } else {
        pVisor.setAttribute("tabindex", "0");                         // setas do teclado rolam a faixa
        pDist = 0; pista.style.height = ""; pTrilha.style.transform = "";
      }
      moverPista();
    };
    modoPista();
    window.addEventListener("scroll", function () { if (!pRaf) pRaf = requestAnimationFrame(moverPista); }, { passive: true });
    window.addEventListener("resize", modoPista);
    window.addEventListener("load", modoPista);
    if (mqReduzido.addEventListener) mqReduzido.addEventListener("change", modoPista);
  }

  /* ---------- Fotos que seguem o mouse (galerias da Estrutura) ----------
     Com o mouse sobre a foto, o quadro se inclina em 3D na direção do cursor e escorrega um pouco
     para o mesmo lado; a foto por dentro aproxima e vai para o lado oposto, dando profundidade.
     O movimento é suavizado e volta ao centro quando o mouse sai. Só com mouse (não no toque),
     fora do movimento reduzido e do nível mínimo. Não interfere na troca de fotos. */
  if (NIVEL !== "minimo" && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    document.querySelectorAll(".sequencia__palco, .pista__foto").forEach(function (palco) {
      var alvo = { x: 0, y: 0, s: 0 }, pos = { x: 0, y: 0, s: 0 }, raf = 0;
      function aplicar() {
        palco.style.transform = "translate3d(" + (pos.x * 1.6).toFixed(3) + "%, " + (pos.y * 1.6).toFixed(3) + "%, 0) " +
          "rotateX(" + (-pos.y * 3.5).toFixed(3) + "deg) rotateY(" + (pos.x * 5).toFixed(3) + "deg)";
        palco.querySelectorAll("img").forEach(function (im) {
          im.style.transform = "translate3d(" + (-pos.x * 2).toFixed(3) + "%, " + (-pos.y * 2).toFixed(3) + "%, 0) scale(" + (1 + 0.08 * pos.s).toFixed(4) + ")";
        });
      }
      function passo() {
        pos.x += (alvo.x - pos.x) * 0.1; pos.y += (alvo.y - pos.y) * 0.1; pos.s += (alvo.s - pos.s) * 0.1;
        aplicar();
        var parado = Math.abs(alvo.x - pos.x) < 0.001 && Math.abs(alvo.y - pos.y) < 0.001 && Math.abs(alvo.s - pos.s) < 0.001;
        if (parado) {
          raf = 0;
          if (!alvo.s) { palco.style.transform = ""; palco.querySelectorAll("img").forEach(function (im) { im.style.transform = ""; }); }
        } else raf = requestAnimationFrame(passo);
      }
      function iniciar() { if (!raf) raf = requestAnimationFrame(passo); }
      palco.addEventListener("pointermove", function (e) {
        if (e.pointerType !== "mouse" || mqReduzido.matches) return;
        var r = palco.getBoundingClientRect();
        alvo.x = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2));
        alvo.y = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - 0.5) * 2));
        alvo.s = 1; palco.classList.add("sequencia__palco--solto"); iniciar();
      });
      palco.addEventListener("pointerleave", function () { alvo.x = 0; alvo.y = 0; alvo.s = 0; palco.classList.remove("sequencia__palco--solto"); iniciar(); });
    });
  }

  /* ---------- Fundo em linhas de nível (WebGL nativo, sem biblioteca) ----------
     Inspirado no fundo do site do Lando Norris: um relevo de linhas de contorno atrás da página.
     Identidade Rummofit: as linhas andam devagar e acompanham a rolagem (mais devagar que a página);
     o cursor levanta um relevo, acende as linhas próximas em amarelo e solta, de tempos em tempos,
     um pulso duplo como um batimento ("Direction in Health"). No toque, o pulso sai de onde se toca.
     Nível leve: menos resolução e quadros. Movimento reduzido (nível mínimo): um quadro parado.
     Sem WebGL2: fica o fundo grafite de sempre. */
  (function fundoOndas() {
    var tela = document.getElementById("fundo-ondas");
    if (!tela) return;
    var gl = null;
    try { gl = tela.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, powerPreference: "low-power" }); } catch (e) {}
    if (!gl) { tela.remove(); return; }

    var VS = "#version 300 es\nin vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
    var FS = "#version 300 es\nprecision highp float;\n" +
      "uniform vec2 uRes;uniform float uTempo;uniform vec2 uMouse;uniform float uMouseOn;uniform float uRolagem;uniform vec2 uPulso;uniform vec2 uCentro;\n" +
      "out vec4 cor;\n" +
      // ruído simplex 2D (Ashima Arts / Stefan Gustavson, licença MIT)
      "vec3 m289(vec3 x){return x-floor(x*(1./289.))*289.;}vec2 m289(vec2 x){return x-floor(x*(1./289.))*289.;}vec3 perm(vec3 x){return m289(((x*34.)+1.)*x);}\n" +
      "float snoise(vec2 v){const vec4 C=vec4(.211324865405187,.366025403784439,-.577350269189626,.024390243902439);" +
      "vec2 i=floor(v+dot(v,C.yy));vec2 x0=v-i+dot(i,C.xx);vec2 i1=(x0.x>x0.y)?vec2(1.,0.):vec2(0.,1.);vec4 x12=x0.xyxy+C.xxzz;x12.xy-=i1;i=m289(i);" +
      "vec3 p=perm(perm(i.y+vec3(0.,i1.y,1.))+i.x+vec3(0.,i1.x,1.));vec3 m=max(.5-vec3(dot(x0,x0),dot(x12.xy,x12.xy),dot(x12.zw,x12.zw)),0.);m=m*m;m=m*m;" +
      "vec3 x=2.*fract(p*C.www)-1.;vec3 h=abs(x)-.5;vec3 ox=floor(x+.5);vec3 a0=x-ox;m*=1.79284291400159-.85373472095314*(a0*a0+h*h);" +
      "vec3 g;g.x=a0.x*x0.x+h.x*x0.y;g.yz=a0.yz*x12.xz+h.yz*x12.yw;return 130.*dot(m,g);}\n" +
      "float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*snoise(p);p=p*2.02+vec2(17.1,9.2);a*=.5;}return s;}\n" +
      "void main(){\n" +
      "  vec2 uv=gl_FragCoord.xy/uRes.y;\n" +
      "  float t=uTempo*.025;\n" +
      "  vec2 q=uv*.9+vec2(0.,uRolagem*.3);\n" +
      "  float h=fbm(q+vec2(t,t*.55))+.35*snoise(q*.5-vec2(t*.6,0.));\n" +
      "  vec2 m=uMouse/uRes.y;float d=length(uv-m);\n" +
      "  float colina=uMouseOn*exp(-d*d/.02);\n" +
      "  h+=.42*colina;\n" +
      "  float dp=length(uv-uCentro/uRes.y);\n" +
      "  float a1=exp(-pow((dp-uPulso.x*.62)/.03,2.))*exp(-uPulso.x*1.6)*step(0.,uPulso.x);\n" +
      "  float a2=exp(-pow((dp-uPulso.y*.62)/.03,2.))*exp(-uPulso.y*1.6)*step(0.,uPulso.y);\n" +
      "  float anel=a1+.7*a2;\n" +
      "  h+=.09*anel;\n" +
      "  float v=h*7.;\n" +
      "  float fw=fwidth(v);\n" +
      "  float g=abs(fract(v+.5)-.5);\n" +
      "  float linha=1.-smoothstep(fw*.5,fw*1.5,g);\n" +
      "  float idx=floor(v+.5);\n" +
      "  float mestra=step(abs(mod(idx,5.)),.5);\n" +
      "  float brilho=clamp(colina*.9+anel*1.6,0.,1.);\n" +
      "  vec3 cinza=vec3(.62,.62,.66);vec3 amarelo=vec3(.988,.78,.024);\n" +
      "  vec3 c=mix(cinza,amarelo,brilho);\n" +
      "  float alfa=linha*(mix(.16,.30,mestra)+.55*brilho);\n" +
      "  cor=vec4(c*alfa,alfa);\n" +
      "}";
    function compilar(tipo, src) {
      var sh = gl.createShader(tipo); gl.shaderSource(sh, src); gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) { console.warn("fundo-ondas:", gl.getShaderInfoLog(sh)); return null; }
      return sh;
    }
    var vs = compilar(gl.VERTEX_SHADER, VS), fs = compilar(gl.FRAGMENT_SHADER, FS);
    if (!vs || !fs) { tela.remove(); return; }
    var prog = gl.createProgram(); gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { tela.remove(); return; }
    gl.useProgram(prog);
    var buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    var locP = gl.getAttribLocation(prog, "p"); gl.enableVertexAttribArray(locP); gl.vertexAttribPointer(locP, 2, gl.FLOAT, false, 0, 0);
    var U = {};
    ["uRes", "uTempo", "uMouse", "uMouseOn", "uRolagem", "uPulso", "uCentro"].forEach(function (n) { U[n] = gl.getUniformLocation(prog, n); });

    var parado = NIVEL === "minimo";                 // movimento reduzido: um quadro só
    var leve = NIVEL === "leve" || window.matchMedia("(max-width: 760px)").matches;
    var escala = 1;
    var mouse = { x: -9999, y: -9999, on: 0, alvoOn: 0, ax: -9999, ay: -9999 };
    var pulso = { t0: -99, cx: 0, cy: 0 }, proximoBatimento = 0;
    var inicio = performance.now(), ultimo = 0, raf = 0;

    function medir() {
      var dpr = Math.min(window.devicePixelRatio || 1, leve ? 1 : 1.5);
      escala = dpr;
      var w = Math.round(window.innerWidth * dpr), h = Math.round(window.innerHeight * dpr);
      if (tela.width !== w || tela.height !== h) { tela.width = w; tela.height = h; }
      gl.viewport(0, 0, w, h);
    }
    function desenhar(agora) {
      var seg = (agora - inicio) / 1000;
      // suavização do cursor
      mouse.on += (mouse.alvoOn - mouse.on) * 0.06;
      if (mouse.ax < -9000) { mouse.ax = mouse.x; mouse.ay = mouse.y; }
      mouse.ax += (mouse.x - mouse.ax) * 0.12; mouse.ay += (mouse.y - mouse.ay) * 0.12;
      // batimento automático a partir do cursor (a cada ~2,8 s, se o mouse estiver na página)
      if (!parado && mouse.alvoOn && seg > proximoBatimento) { pulso.t0 = seg; pulso.cx = mouse.ax; pulso.cy = mouse.ay; proximoBatimento = seg + 2.8; }
      var dt = seg - pulso.t0;
      gl.uniform2f(U.uRes, tela.width, tela.height);
      gl.uniform1f(U.uTempo, parado ? 40 : seg);
      gl.uniform2f(U.uMouse, mouse.ax * escala, tela.height - mouse.ay * escala);
      gl.uniform1f(U.uMouseOn, parado ? 0 : mouse.on);
      gl.uniform1f(U.uRolagem, parado ? 0 : window.scrollY / Math.max(1, window.innerHeight));
      gl.uniform2f(U.uPulso, parado ? -1 : dt, parado ? -1 : dt - 0.26);
      gl.uniform2f(U.uCentro, pulso.cx * escala, tela.height - pulso.cy * escala);
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    function laco(agora) {
      raf = requestAnimationFrame(laco);
      if (leve && agora - ultimo < 40) return;     // ~25 quadros por segundo no nível leve e no celular
      ultimo = agora;
      desenhar(agora);
    }
    medir();
    if (parado) { desenhar(performance.now()); }
    else raf = requestAnimationFrame(laco);
    window.addEventListener("resize", function () { medir(); if (parado) desenhar(performance.now()); });
    document.addEventListener("visibilitychange", function () {
      if (parado) return;
      if (document.hidden) { cancelAnimationFrame(raf); raf = 0; }
      else if (!raf) raf = requestAnimationFrame(laco);
    });
    window.addEventListener("pointermove", function (e) {
      if (e.pointerType !== "mouse") return;
      mouse.x = e.clientX; mouse.y = e.clientY; mouse.alvoOn = 1;
    }, { passive: true });
    document.addEventListener("mouseleave", function () { mouse.alvoOn = 0; });
    window.addEventListener("pointerdown", function (e) {
      if (parado || e.pointerType === "mouse") return;         // toque: um batimento onde se tocou
      pulso.t0 = (performance.now() - inicio) / 1000; pulso.cx = e.clientX; pulso.cy = e.clientY;
    }, { passive: true });
    if (mqReduzido.addEventListener) mqReduzido.addEventListener("change", function (ev) {
      parado = ev.matches; cancelAnimationFrame(raf); raf = 0;
      if (parado) desenhar(performance.now()); else raf = requestAnimationFrame(laco);
    });
  })();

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
