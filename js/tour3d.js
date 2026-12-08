/* Rummofit · passeio 3D pela academia (low poly)
   FONTE do pacote js/tour3d.bundle.js (é o pacote que a página carrega). Para gerar o pacote de novo:
   esbuild js/tour3d.js --bundle --format=iife --minify --loader:.svg=text --outfile=js/tour3d.bundle.js
   Ambiente montado com as fotos da fachada e do salão, a descrição da planta feita pelo dono e vídeos do Instagram.
   Medidas estimadas; os aparelhos ainda não foram colocados. Unidades em metros.
   X: esquerda→direita, Z: fundo(-)→frente(+), Y: altura.
   A câmera não anda sozinha: cada pose vem da rolagem da página (js/tour3d.js, parte de baixo). */
import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { Reflector } from "three/addons/objects/Reflector.js";
// logos embutidas no pacote (js/tour3d.bundle.js), para funcionar até abrindo o site direto do computador
import SVG_SIMBOLO from "../img/logo/simbolo-solido.svg";
import SVG_LOGO from "../img/logo/logo-principal.svg";
import SVG_LOGO_SITE from "../img/logo/logo-site.svg";

export function criarTour(canvas, op = {}) {
const leve = !!op.leve;          // celular / nível leve: sem espelhos que refletem, sem brilho e sem sombras
const reduzido = !!op.reduzido;
// ---------- cores (paleta do site + o que aparece nas fotos) ----------
const C = {
  amarelo: 0xfcc706, grafite: 0x1f1f20, preto: 0x121213, cinza: 0x3a3a3d, branco: 0xf2f2f0,
  creme: 0xe9e1d0, madeira: 0xb98a55, madeiraClara: 0xc9a06c, vermelho: 0xc8231d, borracha: 0x2b2c2e,
  aco: 0x8d9096, concreto: 0x8a8c8e, tijolo: 0x9c4a32,
};

// ---------- base ----------
const palco = canvas.parentElement;
const renderer = new THREE.WebGLRenderer({ canvas, antialias: !leve, powerPreference: leve ? "low-power" : "high-performance" });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, leve ? 1.25 : 1.5));
renderer.shadowMap.enabled = !leve;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;

const cena = new THREE.Scene();
cena.background = new THREE.Color(0x0d0d0e);
cena.fog = new THREE.Fog(0x0d0d0e, 40, 80);

const camera = new THREE.PerspectiveCamera(42, palco.clientWidth / palco.clientHeight, 0.1, 200);

// ---------- utilidades ----------
const mats = {};
function mat(cor, o = {}) {
  const k = cor + JSON.stringify(o);
  if (!mats[k]) mats[k] = new THREE.MeshStandardMaterial(Object.assign({ color: cor, flatShading: true, roughness: 0.8, metalness: 0.05 }, o));
  return mats[k];
}
function caixa(w, h, d, m, x, y, z, pai = cena, sombra = true) {
  const g = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), typeof m === "number" ? mat(m) : m);
  g.position.set(x, y, z); g.castShadow = sombra; g.receiveShadow = true; pai.add(g); return g;
}
function cil(rt, rb, h, seg, m, x, y, z, pai = cena) {
  const g = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), typeof m === "number" ? mat(m) : m);
  g.position.set(x, y, z); g.castShadow = true; g.receiveShadow = true; pai.add(g); return g;
}
function grupo(x = 0, y = 0, z = 0, ry = 0, pai = cena) {
  const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; pai.add(g); return g;
}
function texturaCanvas(w, h, desenhar, rep) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  desenhar(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); }
  return t;
}
function rnd(s) { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function imagemSVG(url) {
  return new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(url); });
}
// LED: barra fina emissiva (o bloom faz o brilho)
const matLED = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.0, 0.86, 0.62).multiplyScalar(3.2) });
const matLEDRoxo = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.62, 0.22, 1.0).multiplyScalar(3.0) });
const matLEDFrio = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.92, 0.96, 1.0).multiplyScalar(2.6) });
const matLEDCiano = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.25, 0.85, 1.0).multiplyScalar(2.4) });
const matLEDAzul = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.25, 0.5, 1.0).multiplyScalar(3.0) });
const matLEDAmarelo = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.99, 0.78, 0.02).multiplyScalar(2.6) });
function led(comp, x, y, z, ang, m = matLED, esp = 0.05) {
  const g = new THREE.Mesh(new THREE.BoxGeometry(comp, 0.03, esp), m);
  g.position.set(x, y, z); g.rotation.y = ang; cena.add(g); return g;
}

// ---------- texturas (desenhadas em canvas, sem arquivos) ----------
const texMadeira = texturaCanvas(512, 512, (c, w, h) => {
  const linhas = 8;
  for (let i = 0; i < linhas; i++) {
    for (let j = 0; j < 3; j++) {
      const s = i * 7 + j, off = (i % 2) * 0.5;
      const tom = 0.88 + rnd(s) * 0.2;
      c.fillStyle = `rgb(${Math.round(196 * tom)},${Math.round(156 * tom)},${Math.round(104 * tom)})`;
      const x0 = ((j + off) / 3) * w;
      c.fillRect(x0, (i * h) / linhas, w / 3, h / linhas); c.fillRect(x0 - w, (i * h) / linhas, w / 3, h / linhas);
      c.strokeStyle = "rgba(70,40,15,.35)"; c.lineWidth = 2; c.strokeRect(x0, (i * h) / linhas, w / 3, h / linhas);
      for (let k = 0; k < 5; k++) { c.strokeStyle = "rgba(90,55,25,.12)"; c.beginPath(); const yy = (i + 0.15 + rnd(s + k) * 0.7) * h / linhas; c.moveTo(x0, yy); c.lineTo(x0 + w / 3, yy + (rnd(k + s) - .5) * 6); c.stroke(); }
    }
  }
}, [4, 4]);
const texBorracha = texturaCanvas(256, 256, (c, w, h) => {
  c.fillStyle = "#2a2b2d"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 1500; i++) { c.fillStyle = `rgba(${rnd(i) > .5 ? "255,255,255" : "0,0,0"},${0.05 + rnd(i + 3) * 0.06})`; c.fillRect(rnd(i + 1) * w, rnd(i + 2) * h, 2, 2); }
  c.strokeStyle = "rgba(0,0,0,.45)"; c.lineWidth = 3; c.strokeRect(0, 0, w, h);
}, [6, 4]);
const texMarmore = texturaCanvas(512, 512, (c, w, h) => {
  c.fillStyle = "#eeeeec"; c.fillRect(0, 0, w, h);
  for (let v = 0; v < 14; v++) {
    c.strokeStyle = `rgba(120,120,125,${0.12 + rnd(v) * 0.2})`; c.lineWidth = 1 + rnd(v + 9) * 2.2;
    c.beginPath(); let x = rnd(v + 1) * w, y = 0; c.moveTo(x, y);
    while (y < h) { x += (rnd(x + y) - 0.5) * 60; y += 30 + rnd(y + v) * 40; c.lineTo(x, y); }
    c.stroke();
  }
  c.strokeStyle = "rgba(150,150,150,.5)"; c.lineWidth = 2;
  c.beginPath(); c.moveTo(w / 2, 0); c.lineTo(w / 2, h); c.moveTo(0, h / 2); c.lineTo(w, h / 2); c.stroke();
}, [3, 2]);
const texTijolo = texturaCanvas(512, 256, (c, w, h) => {
  c.fillStyle = "#c9b8a6"; c.fillRect(0, 0, w, h);
  const bh = h / 8, bw = w / 4;
  for (let i = 0; i < 8; i++) for (let j = -1; j < 5; j++) {
    const s = i * 13 + j, tom = 0.8 + rnd(s) * 0.35;
    c.fillStyle = `rgb(${Math.round(168 * tom)},${Math.round(82 * tom)},${Math.round(56 * tom)})`;
    c.fillRect(j * bw + (i % 2) * bw / 2 + 3, i * bh + 3, bw - 6, bh - 6);
  }
}, [3, 2]);
const texConcreto = texturaCanvas(256, 256, (c, w, h) => {
  c.fillStyle = "#7f8284"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 2500; i++) { c.fillStyle = `rgba(${rnd(i) > .5 ? "255,255,255" : "0,0,0"},${rnd(i + 5) * 0.08})`; c.fillRect(rnd(i + 1) * w, rnd(i + 2) * h, 3, 3); }
}, [2, 1]);
const texRipado = texturaCanvas(512, 512, (c, w, h) => {
  const n = 16;
  for (let i = 0; i < n; i++) {
    const tom = 0.85 + rnd(i * 3) * 0.25;
    c.fillStyle = `rgb(${Math.round(190 * tom)},${Math.round(132 * tom)},${Math.round(80 * tom)})`;
    c.fillRect(0, (i * h) / n, w, h / n - 4);
    c.fillStyle = "rgba(40,22,8,.8)"; c.fillRect(0, ((i + 1) * h) / n - 4, w, 4);
  }
});


function ventilador(x, y, z, ry, par) {
  const g = grupo(x, y, z, ry);
  const aro = new THREE.Mesh(new THREE.TorusGeometry(0.33, 0.015, 4, 20), mat(0x222222)); g.add(aro);
  const pas = grupo(0, 0, 0.04, 0, g);
  for (let i = 0; i < 3; i++) { const p = caixa(0.08, 0.28, 0.01, 0x333333, 0, 0.14, 0, pas, false); p.rotation.z = 0; const piv = grupo(0, 0, 0, 0, pas); piv.rotation.z = (i * Math.PI * 2) / 3; piv.add(p); }
  cil(0.05, 0.05, 0.1, 8, 0x222222, 0, 0, -0.06, g).rotation.x = Math.PI / 2;
  if (par) par.extras.push(g);
  return pas;
}


// ---------- texturas da fachada ----------
const texPedra = texturaCanvas(256, 512, (c, w, h) => {
  // pedra filete empilhada (coluna central da fachada)
  c.fillStyle = "#cbbfae"; c.fillRect(0, 0, w, h);
  let y = 0, k = 0;
  while (y < h) {
    const fh = 10 + rnd(k) * 14; let x = -rnd(k + 1) * 60;
    while (x < w) { const fw = 40 + rnd(k + x) * 90, tom = 0.82 + rnd(k * 3 + x) * 0.3;
      c.fillStyle = `rgb(${Math.round(222 * tom)},${Math.round(210 * tom)},${Math.round(192 * tom)})`;
      c.fillRect(x + 1, y + 1, fw - 2, fh - 2); x += fw; k++; }
    y += fh;
  }
}, [1, 2]);
const texTijoloClaro = texturaCanvas(512, 128, (c, w, h) => {
  c.fillStyle = "#d9cdb8"; c.fillRect(0, 0, w, h);
  const bh = h / 4, bw = w / 6;
  for (let i = 0; i < 4; i++) for (let j = -1; j < 7; j++) { const tom = 0.86 + rnd(i * 17 + j) * 0.22;
    c.fillStyle = `rgb(${Math.round(232 * tom)},${Math.round(196 * tom)},${Math.round(150 * tom)})`;
    c.fillRect(j * bw + (i % 2) * bw / 2 + 2, i * bh + 2, bw - 4, bh - 4); }
}, [3, 1]);
const texRipaPreta = texturaCanvas(256, 256, (c, w, h) => {
  const n = 8;
  for (let i = 0; i < n; i++) { c.fillStyle = i % 2 ? "#2b2c2f" : "#3a3c40"; c.fillRect(0, (i * h) / n, w, h / n);
    c.fillStyle = "rgba(255,255,255,.08)"; c.fillRect(0, (i * h) / n, w, 2); c.fillStyle = "rgba(0,0,0,.5)"; c.fillRect(0, ((i + 1) * h) / n - 3, w, 3); }
}, [4, 1]);
const texPortaAco = texturaCanvas(128, 256, (c, w, h) => {
  const n = 22;
  for (let i = 0; i < n; i++) { const g = 160 + (i % 2) * 18; c.fillStyle = `rgb(${g},${g + 3},${g + 6})`; c.fillRect(0, (i * h) / n, w, h / n);
    c.fillStyle = "rgba(0,0,0,.35)"; c.fillRect(0, ((i + 1) * h) / n - 2, w, 2); c.fillStyle = "rgba(255,255,255,.35)"; c.fillRect(0, (i * h) / n, w, 1); }
}, [1, 1]);
const texCalcada = texturaCanvas(256, 256, (c, w, h) => {
  c.fillStyle = "#a9a69d"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 2600; i++) { c.fillStyle = `rgba(${rnd(i) > .5 ? "255,255,255" : "40,40,40"},${rnd(i + 5) * 0.12})`; c.fillRect(rnd(i + 1) * w, rnd(i + 2) * h, 2 + rnd(i) * 3, 2); }
}, [4, 2]);

// ---------- dimensões (estimadas) ----------
const L = 8.4, P = 22, X0 = -L / 2, X1 = L / 2, Z0 = -P / 2, Z1 = P / 2;
const H1 = 3.2, LAJE = 0.25, HM = H1 + LAJE, HT = 6.9;      // térreo, laje, piso do 1º andar, cobertura
const ZMF = 4.0;      // borda do mezanino da frente (vai até o pé da escada da frente)
const ZEF = 8.6;      // topo da escada da frente (sobe em direção à fachada, por baixo do piso do 1º andar)
const ZMB = -1.4;     // borda do mezanino do fundo (vai até o pé da escada do fundo)
const ZEB = -6.0;     // topo da escada do fundo (sobe em direção ao fundo)
const LE = 1.2;       // largura do vão das escadas, junto à parede esquerda
const XC = -0.7, XC2 = 0.7;   // coluna central da fachada
const HAB = 2.75;     // altura das aberturas do térreo
const XB = X0 + 1.5, XCat = -1.6;   // balcão, catraca
const XCor = X0 + 1.2;   // 1º andar: largura do corredor dos banheiros (encostado na parede esquerda)

// ---------- pisos ----------
function pisoPlano(w, d, x, z, y, material) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), material);
  m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); m.receiveShadow = true; cena.add(m); return m;
}
const tMad = texMadeira.clone(); tMad.repeat.set(3, 2); tMad.needsUpdate = true;
// madeira (planta do dono): da entrada até a metade da escada da frente, e do meio do salão até o fim da escada do fundo
const ZMad1 = 6.4, ZMad2 = -0.8, ZMad3 = -6.0;   // a 2ª faixa de madeira ficou um pouco menor (pedido do dono)
const matMad = new THREE.MeshStandardMaterial({ map: tMad, roughness: 0.55 });
pisoPlano(L, Z1 - ZMad1, 0, (Z1 + ZMad1) / 2, 0.003, matMad);
const tMad2 = texMadeira.clone(); tMad2.repeat.set(3, 1.9); tMad2.needsUpdate = true;
pisoPlano(L, ZMad2 - ZMad3, 0, (ZMad2 + ZMad3) / 2, 0.003, new THREE.MeshStandardMaterial({ map: tMad2, roughness: 0.55 }));
const tBor = texBorracha.clone(); tBor.repeat.set(10, 26); tBor.needsUpdate = true;
pisoPlano(L, Z1 - Z0, 0, 0, 0, new THREE.MeshStandardMaterial({ map: tBor, roughness: 0.95 }));                   // borracha de base (aparece fora das faixas de madeira)
const base = new THREE.Mesh(new THREE.BoxGeometry(L + 0.6, 0.3, P + 0.3), mat(0x18181a)); base.position.set(0, -0.151, -0.15); base.receiveShadow = true; cena.add(base);
// calçada (só um trecho) e rua escura
const tCal = texCalcada.clone(); tCal.repeat.set(5, 1.5); tCal.needsUpdate = true;
const calcada = new THREE.Mesh(new THREE.BoxGeometry(L + 2, 0.12, 3.2), new THREE.MeshStandardMaterial({ map: tCal, roughness: 1 }));
calcada.position.set(0, -0.04, Z1 + 1.6); calcada.receiveShadow = true; cena.add(calcada);
caixa(L + 2, 0.06, 4, 0x1b1c1e, 0, -0.1, Z1 + 5.2, cena, false);

// ---------- paredes (somem quando ficam entre a câmera e o interior) ----------
const paredes = [];
function parede(w, h, x, y, z, ry, material, normal) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.2), material);
  m.position.set(x, y, z); m.rotation.y = ry; m.receiveShadow = true; cena.add(m);
  const p = { m, normal: new THREE.Vector3(...normal), extras: [] }; paredes.push(p); return p;
}
// paredes pretas foscas (térreo e 1º andar)
const texFosco = texturaCanvas(256, 256, (c, w, h) => {
  c.fillStyle = "#1c1d1f"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 2200; i++) { c.fillStyle = `rgba(${rnd(i) > .5 ? "255,255,255" : "0,0,0"},${0.025 + rnd(i + 5) * 0.035})`; c.fillRect(rnd(i + 1) * w, rnd(i + 2) * h, 2, 2); }
}, [8, 3]);
const matBranco = new THREE.MeshStandardMaterial({ map: texFosco, roughness: 0.96, metalness: 0 });
const pEsq = parede(P, HT, X0 - 0.1, HT / 2, 0, Math.PI / 2, matBranco, [-1, 0, 0]);
const pDir = parede(P, HT, X1 + 0.1, HT / 2, 0, Math.PI / 2, matBranco, [1, 0, 0]);
const pFundo = parede(L, HT, 0, HT / 2, Z0 - 0.1, 0, matBranco, [0, 0, -1]);
function revestir(par, w, h, x, y, z, ry, material) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), material);
  m.position.set(x, y, z); m.rotation.y = ry; m.receiveShadow = true; cena.add(m); par.extras.push(m); return m;
}
const XE = X0 + 0.006, XD = X1 - 0.006, ZF = Z0 + 0.006;   // faces internas
const rE = Math.PI / 2, rD = -Math.PI / 2;

function novoEspelho(w, h, res) {
  if (leve) return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ color: 0x8f959c, metalness: 0.85, roughness: 0.12 }));
  return new Reflector(new THREE.PlaneGeometry(w, h), { textureWidth: res, textureHeight: Math.round(res * h / w), color: 0x9a9ea3, clipBias: 0.003 });
}
function espelhoParede(par, w, h, x, y, z, r, res = 640) {
  const e = novoEspelho(w, h, res);
  const dx = r === rD ? -0.035 : 0.035;
  e.position.set(x + dx, y, z); e.rotation.y = r; cena.add(e); par.extras.push(e);
  const mol = new THREE.Mesh(new THREE.BoxGeometry(0.02, h + 0.06, w + 0.06), mat(C.preto)); mol.position.set(x + dx / 2.5, y, z); cena.add(mol); par.extras.push(mol);
  return e;
}
function espelhoFundo(par, w, h, x, y, z, res = 900) {
  const e = novoEspelho(w, h, res);
  e.position.set(x, y, z + 0.035); cena.add(e); par.extras.push(e);
  const mol = new THREE.Mesh(new THREE.BoxGeometry(w + 0.06, h + 0.06, 0.02), mat(C.preto)); mol.position.set(x, y, z + 0.015); cena.add(mol); par.extras.push(mol);
  return e;
}
// esquerda: tijolinho aparente da frente até o começo da escada, do chão ao teto; concreto daí para o fundo, sem sobrepor
const ZTij = 3.15;
const tTijF = texTijolo.clone(); tTijF.repeat.set(5, 5); tTijF.needsUpdate = true;
revestir(pEsq, Z1 - ZTij, HT, XE, HT / 2, (Z1 + ZTij) / 2, rE, new THREE.MeshStandardMaterial({ map: tTijF, roughness: 0.9 }));
// fundo do térreo (embaixo do mezanino): espelho cobrindo quase toda a parede e neon roxo
// fundo do térreo: ripado de madeira com um neon em forma de batimento cardíaco (vídeo do treino)
const tRipF = texRipado.clone(); tRipF.repeat.set(1, 3); tRipF.needsUpdate = true;
revestir(pFundo, L, H1, 0, H1 / 2, ZF, 0, new THREE.MeshStandardMaterial({ map: tRipF, roughness: 0.6 }));
const matNeonBat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.0, 0.9, 0.5).multiplyScalar(3.2) });
const batimento = [[-3.9, 0], [-1.3, 0], [-1.05, 0.2], [-0.85, 0], [-0.55, 0], [-0.32, 0.9], [-0.06, -0.6], [0.14, 0], [0.55, 0], [0.85, 0.24], [1.15, 0], [3.9, 0]];
for (let i = 0; i < batimento.length - 1; i++) {
  const [xa, ya] = batimento[i], [xb, yb] = batimento[i + 1], comp = Math.hypot(xb - xa, yb - ya);
  const seg = new THREE.Mesh(new THREE.BoxGeometry(comp + 0.035, 0.035, 0.03), matNeonBat);
  seg.position.set((xa + xb) / 2, 1.75 + (ya + yb) / 2, ZF + 0.03); seg.rotation.z = Math.atan2(yb - ya, xb - xa); cena.add(seg); pFundo.extras.push(seg);
}
const luzBat = new THREE.PointLight(0xffe08a, 3.5, 6, 1.8); luzBat.position.set(0, 1.9, ZF + 0.8); cena.add(luzBat);
[[-1.8, -9.6], [1.8, -8.4]].forEach(([x, z]) => led(3.2, x, H1 - 0.01, z, 0.5, matLEDRoxo, 0.05));
// esquerda, fundo do térreo: parede branca com o símbolo em preto (o corredor branco do símbolo fica claro)
const paredeR = revestir(pEsq, ZEB - Z0, H1, XE, H1 / 2, (Z0 + ZEB) / 2, rE, mat(C.branco, { roughness: 0.95 }));
// direita, fundo do térreo: espelho também
espelhoParede(pDir, ZMB - Z0 - 0.6, 2.3, XD, 1.45, (Z0 + ZMB) / 2, rD, 640);
// 1º andar, fundo: parede preta (vídeo do dono no 1º andar)
const texPreta = texturaCanvas(512, 256, (c, w, h) => {
  c.fillStyle = "#26272a"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 1800; i++) { c.fillStyle = `rgba(${rnd(i) > .5 ? "255,255,255" : "0,0,0"},${rnd(i + 5) * 0.05})`; c.fillRect(rnd(i + 1) * w, rnd(i + 2) * h, 2, 2); }
  c.fillStyle = "rgba(0,0,0,.45)"; for (let x = 0; x < w; x += w / 4) c.fillRect(x, 0, 2, h);
}, [3, 1]);
revestir(pFundo, L, HT - HM, 0, (HM + HT) / 2, ZF, 0, new THREE.MeshStandardMaterial({ map: texPreta, roughness: 0.85 }));
// 1º andar, direita do alongamento: espelho grande (foto da aula de step)
espelhoParede(pDir, 4.6, 2.3, XD, HM + 1.3, -4.1, rD, 640);   // 1º andar: vidro só no espaço de treino, à frente da sala

// 1º andar da frente: parede da direita amarela (foto do salão olhando para a frente)

// ---------- cobertura (some quando a câmera está acima dela) ----------
// teto claro com fitas de LED em linha e sancas laterais rebaixadas com LED ciano (foto da aula de step)
const cobertura = caixa(L + 0.4, 0.2, P + 0.2, 0xd6d7d9, 0, HT + 0.1, 0, cena, false);
const ledsCobertura = [];
for (let z = Z0 + 1.2; z < Z1 - 0.8; z += 1.5) ledsCobertura.push(led(L - 2.2, 0, HT - 0.02, z, 0, matLEDFrio, 0.06));
[-1, 1].forEach((lado) => {
  const sanca = caixa(0.7, 0.3, P - 0.2, 0xe4e5e7, lado * (L / 2 - 0.35), HT - 0.15, 0, cena, false); ledsCobertura.push(sanca);
  ledsCobertura.push(led(P - 0.4, lado * (L / 2 - 0.72), HT - 0.04, 0, Math.PI / 2, matLEDCiano, 0.04));
});

// ---------- fachada ----------
const fachada = new THREE.Group(); cena.add(fachada);
function fc(w, h, d, m, x, y, z) { return caixa(w, h, d, m, x, y, z, fachada); }
const matReboco = mat(0xeae6dc, { roughness: 0.95 });
const ZFa = Z1 + 0.1;
// térreo: pilares das pontas, coluna de pedra, verga branca sobre as aberturas
fc(0.3, HAB, 0.3, matReboco, X0 + 0.15, HAB / 2, ZFa);
fc(0.3, HAB, 0.3, matReboco, X1 - 0.15, HAB / 2, ZFa);
const coluna = fc(XC2 - XC, HAB, 0.36, new THREE.MeshStandardMaterial({ map: texPedra, roughness: 0.95 }), 0, HAB / 2, ZFa + 0.03);
fc(L, 0.55, 0.3, matReboco, 0, HAB + 0.275, ZFa);
// medidor/caixa na coluna e plaquinha do número
fc(0.24, 0.34, 0.06, mat(0xb9a678, { roughness: 0.6 }), 0.05, 1.45, ZFa + 0.24);
fc(0.34, 0.12, 0.03, mat(0xd8d8d8), -0.3, 2.35, ZFa + 0.22);
// faixa preta ripada só onde fica a logo
const tRip = texRipaPreta.clone(); tRip.repeat.set(6, 1); tRip.needsUpdate = true;
fc(L + 0.1, 1.25, 0.34, new THREE.MeshStandardMaterial({ map: tRip, roughness: 0.6, metalness: 0.2 }), 0, HAB + 0.55 + 0.625, ZFa + 0.04);
const YFX = HAB + 0.55 + 0.625;
const logoFachada = new THREE.Mesh(new THREE.PlaneGeometry(3.3, 0.5), new THREE.MeshBasicMaterial({ transparent: true, color: 0xffffff }));
logoFachada.position.set(0, YFX + 0.2, ZFa + 0.22); fachada.add(logoFachada);
// 1º andar: parede clara com 3 janelas pivotantes (giram no eixo vertical)
const Y1 = HAB + 0.55 + 1.25;            // começo da parede do 1º andar
const JY0 = Y1 + 0.45, JH = 1.45, JW = 1.4, jx = [-2.6, 0, 2.6];
fc(L, JY0 - Y1, 0.24, matReboco, 0, (Y1 + JY0) / 2, ZFa);
fc(L, HT + 0.35 - (JY0 + JH), 0.24, matReboco, 0, (JY0 + JH + HT + 0.35) / 2, ZFa);
const cortes = [X0, ...jx.flatMap((x) => [x - JW / 2, x + JW / 2]), X1];
for (let i = 0; i < cortes.length; i += 2) { const a = cortes[i], b = cortes[i + 1]; fc(b - a, JH, 0.24, matReboco, (a + b) / 2, JY0 + JH / 2, ZFa); }
fc(L + 0.2, 0.08, 0.36, mat(0xd8d4ca), 0, HT + 0.39, ZFa);   // pingadeira do topo
(function () { const am = new THREE.MeshStandardMaterial({ map: texFosco, roughness: 0.96 }), zi = Z1 - 0.035;
  fc(L, JY0 - HM, 0.02, am, 0, (HM + JY0) / 2, zi); fc(L, HT - (JY0 + JH), 0.02, am, 0, (JY0 + JH + HT) / 2, zi);
  for (let i = 0; i < cortes.length; i += 2) { const a = cortes[i], b = cortes[i + 1]; fc(b - a, JH, 0.02, am, (a + b) / 2, JY0 + JH / 2, zi); } })();
const vidroMat = new THREE.MeshStandardMaterial({ color: 0x9fb4c2, roughness: 0.08, metalness: 0.3, transparent: true, opacity: 0.45 });
const janelas = [];
jx.forEach((x) => {
  const caixilho = new THREE.Group(); caixilho.position.set(x, JY0 + JH / 2, ZFa); fachada.add(caixilho);
  const al = mat(0x161617, { metalness: 0.3, roughness: 0.5 });
  caixa(JW + 0.12, 0.05, 0.34, 0x1a1a1b, 0, -JH / 2 - 0.02, 0.06, caixilho);   // peitoril de granito
  caixa(JW, 0.06, 0.26, al, 0, JH / 2 - 0.03, 0, caixilho); caixa(JW, 0.06, 0.26, al, 0, -JH / 2 + 0.03, 0, caixilho);
  caixa(0.06, JH, 0.26, al, -JW / 2 + 0.03, 0, 0, caixilho); caixa(0.06, JH, 0.26, al, JW / 2 - 0.03, 0, 0, caixilho);
  const folha = new THREE.Group(); folha.position.set(0, (JH - 0.14) / 2, 0.06); caixilho.add(folha);   // maxim-ar: dobradiça em cima
  const vidro = new THREE.Mesh(new THREE.BoxGeometry(JW - 0.14, JH - 0.14, 0.02), vidroMat); vidro.position.y = -(JH - 0.14) / 2; folha.add(vidro);
  caixa(JW - 0.12, 0.04, 0.05, al, 0, 0, 0, folha); caixa(JW - 0.12, 0.04, 0.05, al, 0, -(JH - 0.14), 0, folha);
  caixa(0.04, JH - 0.12, 0.05, al, -(JW - 0.14) / 2, -(JH - 0.14) / 2, 0, folha); caixa(0.04, JH - 0.12, 0.05, al, (JW - 0.14) / 2, -(JH - 0.14) / 2, 0, folha);
  folha.rotation.x = -0.42; janelas.push(folha);
});
// portas de enrolar (uma em cada abertura) com a caixa do rolo por dentro da verga
const portas = [];
[[X0 + 0.3, XC], [XC2, X1 - 0.3]].forEach(([a, b]) => {
  fc(b - a, 0.32, 0.36, mat(0x9ea2a6, { metalness: 0.5, roughness: 0.45 }), (a + b) / 2, HAB - 0.16, Z1 - 0.25);
  const t = texPortaAco.clone(); t.repeat.set(1, 1); t.needsUpdate = true;
  const pivo = new THREE.Group(); pivo.position.set((a + b) / 2, HAB - 0.3, Z1 - 0.12); fachada.add(pivo);
  const folha = new THREE.Mesh(new THREE.PlaneGeometry(b - a, HAB - 0.3), new THREE.MeshStandardMaterial({ map: t, roughness: 0.5, metalness: 0.45, side: THREE.DoubleSide }));
  folha.geometry.translate(0, -(HAB - 0.3) / 2, 0); pivo.add(folha); pivo.scale.y = 0.001; folha.castShadow = true;
  portas.push({ pivo, t });
});
// floreira de tijolinho na frente da abertura da direita, com plantas
const tTC = texTijoloClaro.clone(); tTC.needsUpdate = true;
fc(X1 - 0.3 - XC2, 0.62, 0.7, new THREE.MeshStandardMaterial({ map: tTC, roughness: 0.95 }), (XC2 + X1 - 0.3) / 2 + 0.0, 0.31, Z1 + 0.55);
for (let i = 0; i < 9; i++) {
  const x = XC2 + 0.3 + i * ((X1 - XC2 - 0.9) / 8), s = 0.17 + rnd(i) * 0.1;
  const m = new THREE.Mesh(new THREE.IcosahedronGeometry(s, 0), mat(i % 3 ? 0x3f7d3a : 0x2f6a31, { roughness: 0.9 }));
  m.position.set(x, 0.6 + s * 0.7, Z1 + 0.55 + (rnd(i + 3) - 0.5) * 0.2); m.rotation.set(rnd(i) * 3, rnd(i + 1) * 3, 0); m.castShadow = true; fachada.add(m);
  if (i % 2 === 0) for (let f = 0; f < 3; f++) { const fl = new THREE.Mesh(new THREE.IcosahedronGeometry(0.05, 0), mat(0xd23a2e)); fl.position.set(x + (rnd(f + i) - 0.5) * s, 0.7 + s + rnd(f * 7 + i) * 0.12, Z1 + 0.55 + (rnd(f + 2 * i) - 0.2) * s); fachada.add(fl); }
}
// travas de bicicleta na calçada, em frente à floreira
const trava = grupo(2.45, 0, Z1 + 1.55, 0);
caixa(3.0, 0.04, 0.06, C.preto, 0, 0.02, 0, trava);
for (let i = 0; i < 5; i++) { const u = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.022, 5, 14, Math.PI), mat(C.preto, { metalness: 0.4, roughness: 0.5 }));
  u.position.set(-1.3 + i * 0.65, 0.04, 0); u.rotation.y = Math.PI / 2; u.castShadow = true; trava.add(u);
  const p1 = cil(0.022, 0.022, 0.3, 5, C.preto, -1.3 + i * 0.65, 0.15, 0.28, trava); const p2 = cil(0.022, 0.022, 0.3, 5, C.preto, -1.3 + i * 0.65, 0.15, -0.28, trava); u.position.y = 0.3; }

// ---------- entrada: balcão em L, catraca biométrica, cerca de metal ----------
const recep = grupo(0, 0, 0);
caixa(0.6, 1.05, 3.0, C.preto, XB - 0.3, 0.525, 8.6, recep);                 // perna longa, paralela à parede
caixa(XB - X0, 1.05, 0.6, C.preto, (X0 + XB) / 2, 0.525, 9.8, recep);   // perna curta, fecha na frente; a equipe entra por trás, embaixo da escada
caixa(0.75, 0.05, 3.1, C.grafite, XB - 0.32, 1.08, 8.6, recep);
caixa(XB - X0 + 0.1, 0.05, 0.72, C.grafite, (X0 + XB) / 2, 1.08, 9.8, recep);
caixa(0.04, 0.32, 0.5, C.preto, XB - 0.45, 1.3, 9.1, recep);                 // monitor
caixa(0.55, 0.9, 0.55, C.cinza, X0 + 0.8, 0.45, 8.4, recep);                  // cadeira (bloco)
// painel preto com a placa redonda iluminada (atrás do balcão)
const painelPlaca = caixa(0.04, H1, 2.4, C.preto, XE + 0.03, H1 / 2, 9.4, cena, false); pEsq.extras.push(painelPlaca);
const placa = grupo(XE + 0.08, 1.95, 9.4, Math.PI / 2);
const disco = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.85, 0.05, 40), new THREE.MeshStandardMaterial({ color: 0x1b1b1c, roughness: 0.4, metalness: 0.2 })); disco.rotation.x = Math.PI / 2; placa.add(disco);
const anel = new THREE.Mesh(new THREE.TorusGeometry(0.86, 0.022, 6, 64), new THREE.MeshBasicMaterial({ color: new THREE.Color(1, 0.82, 0.45).multiplyScalar(3) })); anel.position.z = 0.03; placa.add(anel);
const logoPlaca = new THREE.Mesh(new THREE.PlaneGeometry(1.34, 0.85), new THREE.MeshBasicMaterial({ transparent: true, color: 0xffffff })); logoPlaca.position.z = 0.035; placa.add(logoPlaca);
pEsq.extras.push(placa);
// bandeira do Brasil na parede de tijolinho
const bandeira = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.77), new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: 0.9, map: texturaCanvas(300, 210, (c, w, h) => {
  c.fillStyle = "#009c3b"; c.fillRect(0, 0, w, h);
  c.fillStyle = "#ffdf00"; c.beginPath(); c.moveTo(w / 2, 18); c.lineTo(w - 22, h / 2); c.lineTo(w / 2, h - 18); c.lineTo(22, h / 2); c.closePath(); c.fill();
  c.fillStyle = "#002776"; c.beginPath(); c.arc(w / 2, h / 2, 52, 0, 7); c.fill();
}) }));
bandeira.position.set(XE + 0.02, 2.0, 6.3); bandeira.rotation.y = rE; cena.add(bandeira); pEsq.extras.push(bandeira);
// catraca biométrica (modelo da foto do dono): coluna preta alta, cabeça preta com acabamento prateado,
// tela e leitor de digital em cima, cubo cromado e três braços de inox. Encostada na lateral do balcão,
// com os braços virados para a direita, sobre a passagem.
const ZCat = 8.6;    // no meio do comprimento do balcão
const catraca = grupo(XB + 0.12, 0, ZCat, 0);
const pretoCat = mat(0x19191b, { metalness: 0.3, roughness: 0.55 });
const inox = mat(0xd3d6d9, { metalness: 0.55, roughness: 0.25 });
caixa(0.2, 0.86, 0.3, pretoCat, 0, 0.43, 0, catraca);                              // coluna
caixa(0.006, 0.7, 0.2, 0x2a2a2d, 0.101, 0.42, 0, catraca, false);                  // tampa lateral da coluna
caixa(0.34, 0.2, 0.42, pretoCat, 0.04, 1.0, 0, catraca);                           // cabeça
const chanfro = caixa(0.2, 0.14, 0.42, pretoCat, 0.13, 0.86, 0, catraca); chanfro.rotation.z = 0.75;   // parte de baixo inclinada da cabeça
[[0.21, 1.1], [-0.13, 1.1]].forEach(([x, y]) => caixa(0.012, 0.012, 0.42, 0x9fa3a8, x, y, 0, catraca, false));   // frisos prateados
caixa(0.34, 0.012, 0.012, 0x9fa3a8, 0.04, 1.1, 0.21, catraca, false); caixa(0.34, 0.012, 0.012, 0x9fa3a8, 0.04, 1.1, -0.21, catraca, false);
const tela = new THREE.Mesh(new THREE.PlaneGeometry(0.15, 0.1), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.25, 0.55, 1).multiplyScalar(1.6) }));
tela.rotation.x = -Math.PI / 2; tela.rotation.z = Math.PI / 2; tela.position.set(0.02, 1.101, -0.08); catraca.add(tela);
caixa(0.06, 0.02, 0.06, 0x0d0d0e, 0.06, 1.11, 0.12, catraca, false);                // leitor de digital
const luzLeitor = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.004, 0.035), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.3, 0.7, 1).multiplyScalar(2) }));
luzLeitor.position.set(0.06, 1.122, 0.12); catraca.add(luzLeitor);
// cubo cromado e braços: o eixo desce em diagonal para a passagem; um braço fica na horizontal, bloqueando
const centro = new THREE.Vector3(0.2, 0.86, 0);
const eixo = new THREE.Vector3(1, -1, 0).normalize();
const cubo = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.035, 0.1, 12), inox);
cubo.position.copy(centro); cubo.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), eixo.clone().negate()); cubo.castShadow = true; catraca.add(cubo);
for (let i = 0; i < 3; i++) {
  const dir = new THREE.Vector3(1, 0, 0).applyQuaternion(new THREE.Quaternion().setFromAxisAngle(eixo, (i * Math.PI * 2) / 3));
  const braco = new THREE.Mesh(new THREE.CylinderGeometry(0.019, 0.019, 0.52, 10), inox);
  braco.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir); braco.position.copy(centro).addScaledVector(dir, 0.29); braco.castShadow = true; catraca.add(braco);
  const ponta = new THREE.Mesh(new THREE.CylinderGeometry(0.021, 0.021, 0.02, 10), mat(0x111111)); ponta.quaternion.copy(braco.quaternion); ponta.position.copy(centro).addScaledVector(dir, 0.55); catraca.add(ponta);
}
// cerca de metal: fecha o corredor de entrada para só passar pela catraca
const matCerca = mat(0x141416, { metalness: 0.45, roughness: 0.45 });
function cerca(xa, za, xb, zb, h = 1.0) {
  const comp = Math.hypot(xb - xa, zb - za), ang = Math.atan2(xb - xa, zb - za);
  const g = grupo((xa + xb) / 2, 0, (za + zb) / 2, ang);
  const n = Math.max(1, Math.round(comp / 1.2));
  for (let i = 0; i <= n; i++) caixa(0.05, h, 0.05, matCerca, 0, h / 2, -comp / 2 + (i * comp) / n, g);
  caixa(0.06, 0.04, comp + 0.05, matCerca, 0, h, 0, g); caixa(0.03, 0.03, comp, matCerca, 0, 0.08, 0, g);
  const nb = Math.floor(comp / 0.11);
  for (let i = 1; i < nb; i++) caixa(0.014, h - 0.1, 0.014, matCerca, 0, (h + 0.06) / 2, -comp / 2 + (i * comp) / nb, g, false);
  return g;
}
cerca(XB + 0.82, ZCat, XC, ZCat);                  // da passagem da catraca até a linha da coluna
cerca(XC, ZCat, XC, Z1 - 0.35);                    // da coluna para dentro: separa o corredor da área de treino
cerca(XC2, Z1 - 0.35, X1 - 0.12, Z1 - 0.35);       // por dentro da fachada, atrás da floreira: a abertura das flores fica só para ventilação
cerca(XC, Z1 - 0.35, XC2, Z1 - 0.35);               // por dentro da coluna de pedra: fecha o trecho entre as duas cercas

// ---------- escada para o mezanino da frente (perto do balcão) ----------
const escF = grupo(X0 + 0.6, 0, 0);
const matConcEsc = mat(0x8c8e90, { roughness: 0.95 });
function escadaReta(g, zIni, zFim, larg, cheio) {
  const deg = 16, s = Math.sign(zFim - zIni), run = Math.abs(zFim - zIni);
  for (let i = 0; i < deg; i++) { const t = (i + 1) / deg, z = zIni + (zFim - zIni) * (i / deg) + (zFim - zIni) / deg / 2, y = HM * t;
    caixa(larg, 0.06, run / deg + 0.02, 0x9a9c9e, 0, y, z, g); caixa(larg, HM / deg, 0.04, matConcEsc, 0, y - HM / deg / 2, z - s * run / deg / 2, g, false); }
  const comp = Math.hypot(run, HM), incl = Math.atan2(HM, run) * -s;
  const longa = caixa(larg + 0.04, 0.14, comp, matConcEsc, 0, HM / 2 - 0.12, (zIni + zFim) / 2, g); longa.rotation.x = incl;
  // enchimento de concreto embaixo dos degraus, do pé até a fração "cheio" do comprimento
  const d = run * cheio, forma = new THREE.Shape([new THREE.Vector2(0, 0), new THREE.Vector2(d, 0), new THREE.Vector2(d, HM * cheio)]);
  const bloco = new THREE.Mesh(new THREE.ExtrudeGeometry(forma, { depth: larg, bevelEnabled: false }), matConcEsc);
  bloco.rotation.y = -s * Math.PI / 2; bloco.position.set(s * larg / 2, 0, zIni); bloco.castShadow = bloco.receiveShadow = true; g.add(bloco);
  if (cheio < 1) caixa(larg, HM * cheio, 0.14, matConcEsc, 0, HM * cheio / 2, zIni + s * (d - 0.07), g);   // parede onde o concreto termina
  const corr = caixa(0.04, 0.04, comp, 0xc9ccd0, larg / 2, HM / 2 + 0.92, (zIni + zFim) / 2, g); corr.rotation.x = incl;
  for (let i = 1; i < 6; i++) { const t = i / 6; cil(0.02, 0.02, 0.95, 5, 0xc9ccd0, larg / 2, HM * t + 0.45, zIni + (zFim - zIni) * t, g); }
}
escadaReta(escF, ZMF, ZEF, 1.1, 0.5);    // frente: concreto até a metade
const escB = grupo(X0 + 0.6, 0, 0);
escadaReta(escB, ZMB, ZEB, 1.1, 1);   // fundo: inteira de concreto; embaixo dela fica a despensa
// porta branca da despensa, na lateral de concreto da escada do fundo
const portaDesp = grupo(X0 + 0.6 + 0.56, 0, (ZMB + ZEB) / 2 - 1.0, Math.PI / 2);
caixa(0.8, 2.0, 0.04, 0xf4f4f2, 0, 1.0, 0, portaDesp, false); caixa(0.04, 0.04, 0.12, 0xbdbdbd, 0.3, 1.0, 0.04, portaDesp, false);
caixa(0.9, 2.08, 0.02, 0xdedede, 0, 1.04, -0.01, portaDesp, false);

// ---------- mezaninos ----------
const texCimento = texturaCanvas(512, 512, (c, w, h) => {
  c.fillStyle = "#9c9d9b"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 40; i++) { const g = c.createRadialGradient(rnd(i) * w, rnd(i + 1) * h, 0, rnd(i) * w, rnd(i + 1) * h, 40 + rnd(i + 2) * 90); g.addColorStop(0, `rgba(${rnd(i + 3) > .5 ? "255,255,255" : "40,40,40"},${0.05 + rnd(i + 4) * 0.06})`); g.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = g; c.fillRect(0, 0, w, h); }
  c.strokeStyle = "rgba(60,60,60,.25)"; c.lineWidth = 1.5; c.strokeRect(0, 0, w, h);
}, [3, 2]);
function mezanino(pecas, cor) {
  const mp = new THREE.MeshStandardMaterial({ map: texCimento, roughness: 0.45, metalness: 0.05 });
  pecas.forEach(([xa, xb, za, zb]) => { caixa(xb - xa, LAJE, zb - za, cor, (xa + xb) / 2, H1 + LAJE / 2, (za + zb) / 2); pisoPlano(xb - xa, zb - za, (xa + xb) / 2, (za + zb) / 2, HM + 0.005, mp); });
}
// frente (cardio): vão sobre a escada até o topo dela; embaixo, forro claro (foto do salão olhando para a frente)
mezanino([[X0 + LE, X1, ZMF, ZEF], [X0, X1, ZEF, Z1 - 0.1]], 0xd9dadb);
// fundo (alongamento e banheiros): idem, com o vão sobre a escada do fundo
mezanino([[X0 + LE, X1, ZEB, ZMB], [X0, X1, Z0 + 0.1, ZEB]], C.preto);
// mezanino da frente: fechado por uma parede cinza com corrimão por cima; o vão da escada fica aberto
// testeira do mezanino da frente: igual à do fundo
caixa(L - LE, 0.95, 0.14, C.branco, X0 + LE + (L - LE) / 2, H1 - 0.35, ZMF - 0.07, cena, false);
const luzParede = new THREE.PointLight(0xfff1de, 5, 9, 1.4); luzParede.position.set(0.5, 3.4, 1.2); cena.add(luzParede);
// testeira do mezanino do fundo: viga branca alta (foto do salão)
caixa(L - LE, 0.95, 0.14, C.branco, X0 + LE + (L - LE) / 2, H1 - 0.35, ZMB + 0.07, cena, false);
// guarda-corpos: mureta branca baixa com tubos brancos por cima (foto da aula de step)
const matTubo = mat(0xf0f0ee, { metalness: 0.25, roughness: 0.4 });
function guardaCorpo(xa, xb, z) {
  const g = grupo(0, HM, z, 0);
  caixa(xb - xa + 0.1, 0.5, 0.1, C.branco, (xa + xb) / 2, 0.25, 0, g);
  const n = Math.max(1, Math.round((xb - xa) / 1.3));
  for (let i = 0; i <= n; i++) cil(0.022, 0.022, 0.58, 6, matTubo, xa + (i * (xb - xa)) / n, 0.79, 0, g);
  [1.07, 0.8].forEach((y) => { const t = cil(0.022, 0.022, xb - xa, 6, matTubo, (xa + xb) / 2, y, 0, g); t.rotation.z = Math.PI / 2; });
  return g;
}
// os dois mezaninos: mureta branca com tubos na borda e no lado do vão da escada,
// encontrando-se num poste de canto (sem um tubo passar do outro)
const XC0 = X0 + LE + 0.05;
guardaCorpo(XC0, X1 - 0.1, ZMF + 0.05);                                                    // frente: borda
const gcVaoF = guardaCorpo(0, ZEF - (ZMF + 0.05), 0); gcVaoF.position.set(XC0, HM, ZMF + 0.05); gcVaoF.rotation.y = -Math.PI / 2;   // frente: vão da escada
guardaCorpo(XC0, X1 - 0.1, ZMB - 0.05);                                                    // fundo: borda
const gcVao = guardaCorpo(0, (ZMB - 0.05) - ZEB, 0); gcVao.position.set(XC0, HM, ZMB - 0.05); gcVao.rotation.y = Math.PI / 2;      // fundo: vão da escada
// ---------- 1º andar do fundo: corredor dos banheiros no canto esquerdo e área de alongamento ----------
const HP = HT - HM;
// cobogó e respiros no alto da parede esquerda, perto do corredor (foto da aula de step)
const texCobogo = texturaCanvas(512, 128, (c, w, h) => {
  c.fillStyle = "#efefed"; c.fillRect(0, 0, w, h); c.fillStyle = "#3a3b3e";
  for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) c.fillRect(60 + i * 30, 30 + j * 24, 22, 14);
  for (let i = 0; i < 4; i++) { c.fillRect(280 + i * 44, 26, 34, 12); c.fillRect(280 + i * 44, 52, 34, 12); }
});
revestir(pEsq, 3.0, 0.75, XE + 0.002, HM + 2.75, ZEB + 2.6, rE, new THREE.MeshStandardMaterial({ map: texCobogo, roughness: 0.95 }));
// banheiros (paredes brancas): masculino junto à parede do fundo; feminino logo à frente dele, quase quadrado
const ZFem = Z0 + 4.0, ZMas = Z0 + 1.4, XFem = XCor + 2.8;
caixa(XFem - X0, HP, 0.14, C.branco, (X0 + XFem) / 2, HM + HP / 2, ZMas);                 // frente do masculino
caixa(XFem - XCor, HP, 0.14, C.branco, (XCor + XFem) / 2, HM + HP / 2, ZFem);            // frente do feminino ("Nós somos Rummo")
caixa(0.14, HP, ZFem - ZMas, C.branco, XCor, HM + HP / 2, (ZMas + ZFem) / 2);            // lado do corredor (porta do feminino)
caixa(0.14, HP, ZFem - Z0, C.branco, XFem, HM + HP / 2, (Z0 + ZFem) / 2);                // divisa com a sala
const paredeNos = new THREE.Mesh(new THREE.PlaneGeometry(XFem - XCor - 0.08, HP), mat(C.preto)); paredeNos.position.set((XCor + XFem) / 2, HM + HP / 2, ZFem + 0.075); cena.add(paredeNos);
// sala de avaliação física (paredes pretas): ocupa o lado direito do fundo, em L, com a porta no degrau da parede
const ZSalaA = Z0 + 3.3, ZSalaB = Z0 + 4.4, XDeg = XFem + 1.8;
const matSala = new THREE.MeshStandardMaterial({ map: texPreta, roughness: 0.85 });
caixa(XDeg - XFem, HP, 0.14, matSala, (XFem + XDeg) / 2, HM + HP / 2, ZSalaA);
caixa(0.14, HP, ZSalaB - ZSalaA + 0.14, matSala, XDeg, HM + HP / 2, (ZSalaA + ZSalaB) / 2);
caixa(X1 - XDeg, HP, 0.14, matSala, (XDeg + X1) / 2, HM + HP / 2, ZSalaB);
const facePreta = new THREE.Mesh(new THREE.PlaneGeometry(ZSalaA - Z0, HP), matSala); facePreta.position.set(XFem + 0.075, HM + HP / 2, (Z0 + ZSalaA) / 2); facePreta.rotation.y = rE; cena.add(facePreta);
function porta(x, z, ry, simbolo) {
  const g = grupo(x, HM, z, ry);
  caixa(0.8, 2.1, 0.05, 0x6b4a2f, 0, 1.05, 0, g, false);
  caixa(0.04, 0.04, 0.14, 0xcfcfcf, 0.3, 1.0, 0.05, g, false);
  const pl = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.2), new THREE.MeshBasicMaterial({ map: texturaCanvas(64, 64, (c, w, h) => { c.fillStyle = "#121213"; c.fillRect(0, 0, w, h); c.fillStyle = "#FCC706"; c.font = "bold 46px sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(simbolo, w / 2, h / 2 + 2); }) }));
  pl.position.set(0, 1.7, 0.03); g.add(pl);
  return g;
}
porta(XCor - 0.08, (ZMas + ZFem) / 2, -Math.PI / 2, "♀");     // feminino: na lateral, dando para o corredor
porta((X0 + XCor) / 2, ZMas + 0.08, 0, "♂");                   // masculino: no fim do corredor
const portaSala = porta(XDeg - 0.08, (ZSalaA + ZSalaB) / 2, -Math.PI / 2, ""); portaSala.children[2].visible = false;   // sala: porta no degrau da parede
const ventDiv = ventilador(XE + 0.12, HM + 2.3, ZFem + 0.9, Math.PI / 2, pEsq);   // na parede perto do corredor dos banheiros

// teto preto com LEDs embaixo dos dois mezaninos

// ventiladores de parede (aparecem em várias fotos)
const pasVent = [];
[[pEsq, XE + 0.12, 2.3, Math.PI / 2], [pDir, XD - 0.12, -4.0, -Math.PI / 2], [pDir, XD - 0.12, 4.6, -Math.PI / 2]].forEach(([par, x, z, r]) => pasVent.push(ventilador(x, 2.75, z, r, par)));
pasVent.push(ventDiv);

// bebedouro de inox (três torneiras e bandeja), logo depois da escada do fundo, com as costas no fim da escada
// e as torneiras viradas para o fundo da academia (seta da planta do dono)
(function () {
  const inoxB = mat(0xc9ccd0, { metalness: 0.75, roughness: 0.3 });
  const g = grupo(X0 + 0.6, 0, ZEB - 0.3, Math.PI);   // frente voltada para o fundo
  caixa(0.55, 1.2, 0.48, inoxB, 0, 0.2 + 0.6, 0, g);
  caixa(0.57, 0.02, 0.5, inoxB, 0, 1.41, 0, g);
  [[-0.22, -0.18], [0.22, -0.18], [-0.22, 0.18], [0.22, 0.18]].forEach(([x, z]) => { cil(0.03, 0.04, 0.18, 6, 0xdadada, x, 0.11, z, g); cil(0.04, 0.04, 0.03, 6, 0x111111, x, 0.015, z, g); });
  const bandeja = caixa(0.55, 0.04, 0.2, inoxB, 0, 0.88, 0.34, g); caixa(0.55, 0.08, 0.02, inoxB, 0, 0.91, 0.44, g);
  [-0.16, 0, 0.16].forEach((x) => { cil(0.012, 0.012, 0.08, 6, 0xe6e6e6, x, 1.1, 0.28, g).rotation.x = Math.PI / 2; cil(0.01, 0.01, 0.06, 6, 0xe6e6e6, x, 1.07, 0.31, g); caixa(0.06, 0.015, 0.015, 0xe6e6e6, x, 1.15, 0.26, g); });
})();

// ---------- logos e textos ----------
const prontoLogos = Promise.all([imagemSVG(SVG_SIMBOLO), imagemSVG(SVG_LOGO), imagemSVG(SVG_LOGO_SITE)]).then(([simb, logo, site]) => {
  if (site) {
    // letreiro: como na foto da fachada, o símbolo fica branco (RUMMO branco, FIT amarelo)
    const t = texturaCanvas(1484, 225, (c, w, h) => {
      c.drawImage(site, 0, 0, w, h);
      const lim = Math.round(w * 0.19), d = c.getImageData(0, 0, lim, h), px = d.data;
      for (let i = 0; i < px.length; i += 4) if (px[i] > 180 && px[i + 1] > 130 && px[i + 2] < 90) { px[i] = px[i + 1] = px[i + 2] = 245; }
      c.putImageData(d, 0, 0);
    });
    logoFachada.material.map = t; logoFachada.material.needsUpdate = true;
    logoFachada.material.color = new THREE.Color(1.6, 1.6, 1.6);        // letreiro iluminado
  }
  if (logo) { logoPlaca.material.map = texturaCanvas(1024, 650, (c, w, h) => c.drawImage(logo, 0, 0, w, h)); logoPlaca.material.needsUpdate = true; }
  if (simb) {
    paredeR.material = new THREE.MeshStandardMaterial({ roughness: 0.95, map: texturaCanvas(1500, 960, (c, w, h) => {
      c.fillStyle = "#efefed"; c.fillRect(0, 0, w, h);
      const o = document.createElement("canvas"); o.width = 800; o.height = 630; const oc = o.getContext("2d");
      oc.drawImage(simb, 0, 0, 800, 630); oc.globalCompositeOperation = "source-in"; oc.fillStyle = "#151515"; oc.fillRect(0, 0, 800, 630);
      c.drawImage(o, 380, 70, 1040, 820);
    }) });
  }
  paredeNos.material = new THREE.MeshStandardMaterial({ roughness: 0.9, map: texturaCanvas(1280, 1380, (c, w, h) => {
    c.fillStyle = "#1b1c1e"; c.fillRect(0, 0, w, h);
    c.fillStyle = "#f2f2f0"; c.font = "900 150px 'Arial Black', Arial, sans-serif"; c.textBaseline = "top";
    c.fillText("NÓS", 100, 440); c.fillText("SOMOS", 100, 610); c.font = "900 165px 'Arial Black', Arial, sans-serif"; c.fillText("RUMMO", 100, 780);
    if (simb) { const o = document.createElement("canvas"); o.width = 380; o.height = 300; const oc = o.getContext("2d"); oc.drawImage(simb, 0, 0, 380, 300); oc.globalCompositeOperation = "source-in"; oc.fillStyle = "#f2f2f0"; oc.fillRect(0, 0, 380, 300); c.drawImage(o, 860, 450, 380, 300); }
  }) });
});

// ---------- luz ----------
cena.add(new THREE.HemisphereLight(0xfff4e2, 0x2a2420, 0.85));
const sol = new THREE.DirectionalLight(0xfff1dc, 1.5);
sol.position.set(8, 16, 22); sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048);
Object.assign(sol.shadow.camera, { left: -16, right: 16, top: 16, bottom: -16, near: 1, far: 60 }); sol.shadow.bias = -0.0004;
cena.add(sol);
[[0, 7.5, H1 - 0.4], [0, -6.0, H1 - 0.4], [0, 3.5, HT - 0.8], [0, -2.0, HT - 0.8], [0, 9.4, HM + 2.4], [0, -8.6, HM + 2.4]].forEach(([x, z, y]) => { const l = new THREE.PointLight(0xffe2b8, 6, 9, 1.5); l.position.set(x, y, z); cena.add(l); });
const luzPlaca = new THREE.PointLight(0xffc870, 2.2, 4, 2); luzPlaca.position.set(XE + 0.6, 2.0, 9.4); cena.add(luzPlaca);
const luzLetreiro = new THREE.PointLight(0xfff0d0, 3, 5, 2); luzLetreiro.position.set(0, YFX, Z1 + 1.4); cena.add(luzLetreiro);
const luzRoxa = new THREE.PointLight(0x9a4dff, 4, 7, 1.6); luzRoxa.position.set(0, 2.4, Z0 + 1.2); cena.add(luzRoxa);
[[-1, 6.0], [2, 8.8]].forEach(([x, z]) => led(2.6, x, H1 - 0.01, z, 0, matLEDFrio, 0.06));

// ---------- pós-processamento ----------
let composer = null, bloom = null;
if (!leve) {
  composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(cena, camera));
  bloom = new UnrealBloomPass(new THREE.Vector2(Math.max(1, palco.clientWidth), Math.max(1, palco.clientHeight)), 0.5, 0.5, 0.92);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());
}

// ---------- o que some conforme a câmera ----------
const tmp = new THREE.Vector3();
function atualizarVisibilidade() {
  for (const p of paredes) { tmp.copy(camera.position).sub(p.m.position); const fora = tmp.dot(p.normal) > 0.3; p.m.visible = !fora; p.extras.forEach((e) => (e.visible = !fora)); }
  const c = camera.position;
  fachada.visible = c.z < Z1 || c.y < 9.5;                  // da rua aparece; na vista de cima vira maquete aberta
  const debaixoDoTeto = c.y < HT;
  cobertura.visible = debaixoDoTeto; ledsCobertura.forEach((l) => (l.visible = debaixoDoTeto));
}

// ---------- interface para a página ----------
const alvoCam = new THREE.Vector3();
const relogio = new THREE.Timer();
function pose(pos, alvo) { camera.position.set(pos[0], pos[1], pos[2]); alvoCam.set(alvo[0], alvo[1], alvo[2]); camera.lookAt(alvoCam); }
function redimensionar() {
  const w = palco.clientWidth, h = palco.clientHeight; if (!w || !h) return;
  const asp = w / h;
  camera.aspect = asp; camera.fov = asp < 0.8 ? 64 : asp < 1.25 ? 52 : 42;   // tela em pé: lente mais aberta
  camera.updateProjectionMatrix();
  renderer.setSize(w, h, false);
  if (composer) { composer.setSize(w, h); bloom.setSize(w, h); }
}
function render() {
  relogio.update(); const dt = Math.min(relogio.getDelta(), 0.05);
  if (!reduzido && !leve) pasVent.forEach((p, i) => (p.rotation.z += dt * (12 + i)));
  atualizarVisibilidade();
  if (composer) composer.render(); else renderer.render(cena, camera);
}
redimensionar();
return { pose, render, redimensionar, pronto: prontoLogos };
}

/* ---------- passeio guiado pela rolagem ----------
   A seção [data-tour] tem um palco preso na tela (canvas) e, por cima, um cartão por espaço da academia.
   Conforme a página desce, a câmera vai de um espaço ao outro; ela para em cada espaço enquanto o cartão
   está no meio da tela. Nada captura a roda nem o toque: é a rolagem normal da página.
   Movimento reduzido, nível mínimo ou sem WebGL: os cartões aparecem em sequência, cada um com uma imagem
   parada do mesmo ponto de vista (img/tour/*.jpg). */
const HM = 3.45;
const POSES = {
  fachada:     { pos: [0.6, 2.2, 21.5],  alvo: [0, 3.5, 11] },
  entrada:     { pos: [-2.0, 1.7, 13.2], alvo: [-2.6, 1.2, 6.0] },
  recepcao:    { pos: [1.4, 1.6, 2.6],   alvo: [-3.6, 1.6, 8.0] },
  salao:       { pos: [0.4, 1.8, 3.4],   alvo: [0, 3.4, -11] },
  fundo:       { pos: [0.8, 1.6, -0.4],  alvo: [-0.6, 1.45, -11] },
  cardio:      { pos: [2.6, HM + 1.6, 4.8], alvo: [-1.0, HM + 1.0, 10.8], via: [1.6, HM + 1.9, 1.2] },
  alongamento: { pos: [-1.8, HM + 1.7, -1.7], alvo: [4.2, HM + 0.9, -4.8], via: [0.6, HM + 2.0, 0.8] },
  banheiros:   { pos: [-1.0, HM + 1.65, -2.8], alvo: [-2.6, HM + 1.2, -8.4] },
  geral:       { pos: [10.5, 11.5, 16.5], alvo: [0, 2.4, 0] },
};
export { POSES };

function temWebGL() { try { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); } catch (e) { return false; } }
const lerp = (a, b, t) => a + (b - a) * t;
const suave = (t) => t * t * (3 - 2 * t);
function ponto(a, b, via, t) {
  if (!via) return [0, 1, 2].map((k) => lerp(a[k], b[k], t));
  const u = 1 - t; return [0, 1, 2].map((k) => u * u * a[k] + 2 * u * t * via[k] + t * t * b[k]);   // curva passando por cima dos guarda-corpos
}

function iniciarPasseio(sec) {
  sec.dataset.tourCarregado = "1";   // avisa o js/app.js que o módulo carregou
  const raiz = document.documentElement;
  const nivel = raiz.dataset.nivel || "completo";
  const mqRed = window.matchMedia("(prefers-reduced-motion: reduce)");
  const etapas = Array.prototype.slice.call(sec.querySelectorAll(".tour__etapa"));
  const botoes = Array.prototype.slice.call(sec.querySelectorAll(".tour__mapa button"));
  const tela = sec.querySelector(".tour__tela");
  const n = etapas.length;
  let tour = null, visivel = false, raf = 0, ativo = -1;

  botoes.forEach((b, i) => b.addEventListener("click", () => {
    const r = etapas[i].getBoundingClientRect();
    const y = window.scrollY + r.top + r.height / 2 - window.innerHeight / 2;
    if (window.rummofitLenis && !mqRed.matches) window.rummofitLenis.scrollTo(y, { duration: 1.4 });
    else window.scrollTo({ top: y, behavior: mqRed.matches ? "auto" : "smooth" });
  }));
  function marcar(i) {
    if (i === ativo) return; ativo = i;
    etapas.forEach((e, k) => e.classList.toggle("ativa", k === i));
    botoes.forEach((b, k) => { if (k === i) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current"); });
  }
  function progresso() {
    const c = window.innerHeight / 2;
    const m = etapas.map((e) => { const r = e.getBoundingClientRect(); return r.top + r.height / 2; });
    if (c <= m[0]) return 0;
    for (let i = 0; i < n - 1; i++) if (c < m[i + 1]) return i + (c - m[i]) / (m[i + 1] - m[i]);
    return n - 1;
  }
  function aplicar() {
    const t = progresso();
    marcar(Math.round(t));
    if (!tour) return;
    const i = Math.min(n - 2, Math.floor(t)), f = suave(Math.min(1, Math.max(0, (t - i - 0.22) / 0.56)));   // para em cada espaço
    const A = POSES[etapas[i].dataset.vista], B = POSES[etapas[i + 1].dataset.vista];
    tour.pose(ponto(A.pos, B.pos, B.via, f), ponto(A.alvo, B.alvo, null, f));
    tour.render();
  }
  function quadro() { raf = 0; if (visivel) aplicar(); }
  function pedir() { if (!raf) raf = requestAnimationFrame(quadro); }

  const estatico = nivel === "minimo" || mqRed.matches || !temWebGL() || !tela;
  if (estatico) { sec.classList.add("tour--estatico"); window.addEventListener("scroll", () => { visivel = true; pedir(); }, { passive: true }); return; }

  function criar() {
    try {
      const leve = nivel === "leve" || window.matchMedia("(max-width: 760px), (pointer: coarse)").matches;
      tour = criarTour(tela, { leve, reduzido: mqRed.matches });
      tour.pronto.then(() => { pedir(); });
      sec.classList.add("tour--vivo");
      pedir();
    } catch (e) {
      console.warn("tour 3D:", e); sec.classList.add("tour--estatico");
    }
  }
  const io = new IntersectionObserver((l) => {
    visivel = l[0].isIntersecting;
    if (visivel && !tour) criar();
    if (visivel) pedir();
  }, { rootMargin: "300px 0px" });
  io.observe(sec);
  window.addEventListener("scroll", pedir, { passive: true });
  window.addEventListener("resize", () => { if (tour) tour.redimensionar(); pedir(); });
  mqRed.addEventListener && mqRed.addEventListener("change", (e) => { if (e.matches) sec.classList.add("tour--estatico"); });
}
const secTour = document.querySelector("[data-tour]");
if (secTour) iniciarPasseio(secTour);
