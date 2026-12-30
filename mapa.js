/* Rota animada até a academia: a câmera sai da Ponte Estaiada, segue as ruas e para no CT.
   Desenho em canvas com os dados de rota.js. criaRota(elemento, parado) */
const NOMES_MAPA = { rio: [-4700, 162], ponte: [-5040, -370], avenida: [-2544, -347] };   // metros a partir do CT
function criaRota(raiz, parado) {
  const tela = raiz.querySelector("canvas"), c = tela.getContext("2d"), DURA = 8500;
  const pontos = (l) => { const p = [[l[0], l[1]]]; for (let i = 2; i < l.length; i += 2) { const u = p[p.length - 1]; p.push([u[0] + l[i], u[1] + l[i + 1]]); } return p; };
  const traco = (linhas) => { const d = new Path2D(); linhas.forEach((l) => pontos(l).forEach(([x, y], i) => i ? d.lineTo(x, y) : d.moveTo(x, y))); return d; };
  const agua = traco(MAPA.agua), verde = traco(MAPA.verde), ruas = MAPA.ruas.map(traco), rota = pontos(MAPA.rota), caminho = traco([MAPA.rota]);
  const soma = [0]; for (let i = 1; i < rota.length; i++) soma.push(soma[i - 1] + Math.hypot(rota[i][0] - rota[i - 1][0], rota[i][1] - rota[i - 1][1]));
  const total = soma[soma.length - 1], fim = rota[rota.length - 1];
  const em = (d) => {
    d = Math.max(0, Math.min(total, d)); let i = 1; while (i < soma.length - 1 && soma[i] < d) i++;
    const k = (d - soma[i - 1]) / (soma[i] - soma[i - 1] || 1), a = rota[i - 1], b = rota[i];
    return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
  };
  // a câmera olha a média do caminho em volta do ponto: não treme nas esquinas
  const olhar = (d) => { let x = 0, y = 0; for (let k = -4; k <= 4; k++) { const p = em(d + k * 70); x += p[0] / 9; y += p[1] / 9; } return [x, y]; };
  const suave = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
  const nomes = [["Rio Poti", ...NOMES_MAPA.rio, "#8fb0cf"], ["Ponte Estaiada", ...NOMES_MAPA.ponte, "#fff"], ["Av. Dom Severino", ...NOMES_MAPA.avenida, "#fff"], ["R. Farmacêutico João Carvalho", 0, 32, "#fff"]];
  let L = 0, A = 0, t = parado ? 1 : 0, quadro = 0;

  function desenha() {
    const dpr = Math.min(devicePixelRatio || 1, 2), d = total * suave(t / .9), chegada = suave((t - .72) / .28);
    // larguras de rua mostradas: 1100 m na saída, 1900 m no meio, 620 m na chegada
    const meio = Math.sin(Math.PI * Math.min(1, t / .85)), vista = (1100 + 800 * meio) * (1 - chegada) + 620 * chegada, s = Math.max(L, A * 1.2) / vista;
    const o = olhar(d), x = o[0] + (fim[0] - o[0]) * chegada, y = o[1] + (fim[1] - o[1]) * chegada;
    const risca = (p, cor, metros, px) => { c.strokeStyle = cor; c.lineWidth = Math.max(metros, px / s); c.stroke(p); };
    c.setTransform(dpr, 0, 0, dpr, 0, 0); c.fillStyle = "#1a1a1c"; c.fillRect(0, 0, L, A);
    c.setTransform(dpr * s, 0, 0, dpr * s, dpr * (L / 2 - x * s), dpr * (A / 2 - y * s)); c.lineCap = c.lineJoin = "round";
    c.fillStyle = "#20261f"; c.fill(verde); c.fillStyle = "#1c2b3a"; c.fill(agua);
    risca(ruas[0], "#303035", 7, .8); risca(ruas[1], "#424249", 11, 1.4); risca(ruas[2], "#55555e", 15, 2);
    c.setLineDash([d, total * 2]); risca(caminho, "#c8151d59", 34, 13); risca(caminho, "#f0323a", 13, 5); c.setLineDash([]);
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    const na = (p) => [L / 2 + (p[0] - x) * s, A / 2 + (p[1] - y) * s];
    c.font = "600 16px Archivo,system-ui,sans-serif"; c.textAlign = "center"; c.lineWidth = 5; c.strokeStyle = "#1a1a1c";
    nomes.forEach(([nome, nx, ny, cor]) => { const p = na([nx, ny]); c.strokeText(nome, ...p); c.fillStyle = cor; c.fillText(nome, ...p); });
    if (t < 1) { const p = na(em(d)); c.beginPath(); c.arc(...p, 9, 0, 7); c.fillStyle = "#fff"; c.fill(); c.beginPath(); c.arc(...p, 5, 0, 7); c.fillStyle = "#c8151d"; c.fill(); }
    raiz.classList.toggle("chegou", t >= .9);
  }
  function mede() { const dpr = Math.min(devicePixelRatio || 1, 2); L = tela.clientWidth; A = tela.clientHeight; tela.width = L * dpr; tela.height = A * dpr; desenha(); }
  function anda() {
    cancelAnimationFrame(quadro); let t0 = 0;
    const passo = (agora) => { t0 ||= agora; t = Math.min(1, (agora - t0) / DURA); desenha(); if (t < 1) quadro = requestAnimationFrame(passo); };
    quadro = requestAnimationFrame(passo);
  }
  new ResizeObserver(mede).observe(tela); document.fonts?.ready.then(() => { if (L) desenha(); });
  const denovo = raiz.querySelector("button");
  if (parado) { denovo.hidden = true; return; }
  denovo.onclick = anda;
  const olho = new IntersectionObserver(([e]) => { if (e.isIntersecting) { olho.disconnect(); anda(); } }, { threshold: .55 });
  olho.observe(tela);
}
