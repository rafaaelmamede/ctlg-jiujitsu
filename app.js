const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
const parado = matchMedia("(prefers-reduced-motion: reduce)").matches;
const lugar = `${DADOS.endereco}, ${DADOS.bairro}`;

/* conteúdo, tudo vindo de dados.js */
$("#endereco").innerHTML = `${DADOS.endereco}<br>${DADOS.bairro}`;
$("#textoProfessor").textContent = DADOS.professor;
$("#insta").href = `https://www.instagram.com/${DADOS.instagram}/`;
$("#mapa").href = "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(lugar);
$(".rota-abre").href = $("#mapa").href;

// dia da semana em Teresina, em qualquer aparelho
const hoje = new Date(new Date().toLocaleString("en-US", { timeZone: "America/Fortaleza" })).getDay() - 1;
const TIPO = { kimono: "com kimono", nogi: "sem kimono" };
$("#semana").innerHTML = DADOS.horarios.map((d, i) => `<div class="dia" data-tipo="${d.tipo}"><h3>${d.dia}${i === hoje ? " <small>hoje</small>" : ""}</h3>${
  d.aulas.map((a) => `<a data-zap="Oi! Vim pelo site e quero fazer a aula experimental: ${d.dia.toLowerCase()}, ${a.hora}, ${TIPO[d.tipo]}, ${a.nivel.toLowerCase()}."><b>${a.hora}</b><span>até ${a.ate}<br>${a.nivel}</span></a>`).join("")}</div>`).join("");

$("#lista-planos").innerHTML = DADOS.planos.map((p) => `<div class="plano"><button class="abre" aria-expanded="false" aria-label="Plano ${p.nome}, R$ ${p.valor} por mês"></button>
  <h3>${p.nome}</h3><strong>R$ <span data-conta>${p.valor}</span></strong>por mês<p>${p.inclui}</p>
  <div class="mais"><div><i class="dias" aria-hidden="true">${[1, 2, 3, 4, 5].map((n) => `<u${n <= p.dias ? ' class="tem"' : ""}></u>`).join("")}</i><a class="botao" data-zap="Oi! Vim pelo site e quero o plano ${p.nome}.">Quero este plano</a></div></div></div>`).join("");
$("#particulares").innerHTML = DADOS.particulares.map((p) => `<a data-zap="Oi! Vim pelo site e quero saber da aula particular: ${p.nome.toLowerCase()}."><span>${p.nome}</span><b>R$ ${p.valor}${p.mes ? " <small>por mês</small>" : ""}</b></a>`).join("");

$("#graduados").innerHTML = DADOS.graduados.map((g) => `<li class="amarra">
  <div class="quadro"><img src="fotos/${g.foto}.webp" width="996" height="1186" loading="lazy" alt="${g.nome} ao lado do professor Lenilson"></div>
  <div class="tira" data-faixa="${g.faixa}"><i>${"<u></u>".repeat(g.grau)}</i></div>
  <b>${g.nome}</b><span>Faixa ${g.faixa}${g.grau ? `, ${g.grau}º grau` : ""}</span></li>`).join("");
$("#fotos-equipe").innerHTML = DADOS.equipe.map((f) => `<button type="button" aria-label="Ampliar: ${f.alt}"><img src="fotos/${f.foto}.webp" width="960" height="960" loading="lazy" alt="${f.alt}"></button>`).join("");
const seta = (d) => `<svg viewBox="0 0 24 24"><path d="${d}"/></svg>`;
$("#cartoes ul").innerHTML = DADOS.uniformes.map((u, i) => `<li class="cartao" data-preco="0">
  <div class="foto"><div class="vira"><img src="fotos/${u.foto}-frente-solta.webp" width="528" height="690" loading="lazy" alt="${u.nome}, frente"><img src="fotos/${u.foto}-costas-solta.webp" width="528" height="690" loading="lazy" alt="${u.nome}, costas com o logo da equipe"></div></div>
  <div class="resumo" aria-hidden="true"><b>${u.nome}</b></div>
  <div class="compra"><h3>${u.nome}</h3>
    <fieldset><legend class="oculto">Lado da peça</legend><label><input type="radio" name="lado${i}" value="frente" checked><span>Frente</span></label><label><input type="radio" name="lado${i}" value="costas"><span>Costas</span></label></fieldset>
    ${DADOS.botaoUniforme ? `<a class="adicionar" data-zap="Oi! Vim pelo site e quero saber sobre o uniforme: ${u.nome.toLowerCase()}.">Quero este</a>` : ""}</div>
  <button class="abrir" aria-label="Ver ${u.nome}"></button>
  <button class="seta antes" aria-label="Peça anterior">${seta("M15 5l-7 7 7 7")}</button><button class="seta depois" aria-label="Próxima peça">${seta("M9 5l7 7-7 7")}</button></li>`).join("");

$$("[data-zap]").forEach((a) => {
  a.href = DADOS.whatsapp ? `https://wa.me/${DADOS.whatsapp}?text=${encodeURIComponent(a.dataset.zap)}` : `https://ig.me/m/${DADOS.instagram}`;
  a.target = "_blank"; a.rel = "noopener";
});

/* aulas: passar o mouse mostra, clicar fixa */
let fixo = null;
const tipos = $$("#tipos button"), dias = $$(".dia");
const acende = (t) => {
  tipos.forEach((b) => { b.classList.toggle("ativo", b.dataset.tipo === t); b.setAttribute("aria-pressed", b.dataset.tipo === fixo); });
  $("#semana").classList.toggle("filtra", !!t);
  dias.forEach((d) => d.classList.toggle("aceso", d.dataset.tipo === t));
};
const mouse = matchMedia("(hover: hover)").matches;
tipos.forEach((b) => {
  b.onclick = () => { fixo = fixo === b.dataset.tipo ? null : b.dataset.tipo; acende(fixo); };
  if (mouse) { b.onmouseenter = () => acende(b.dataset.tipo); b.onmouseleave = () => acende(fixo); }
});

/* planos: o mouse abre enquanto está em cima; o clique deixa aberto */
const planos = $$(".plano"); let preso = -1, sobre = -1;
const abrePlano = () => {
  const i = sobre >= 0 ? sobre : preso;
  planos.forEach((p, k) => { p.classList.toggle("aberto", k === i); p.querySelector(".abre").setAttribute("aria-expanded", k === i); p.querySelector(".mais").inert = k !== i; });
};
planos.forEach((p, i) => {
  p.onpointerenter = (e) => { if (e.pointerType === "mouse") { sobre = i; abrePlano(); } };
  p.onpointerleave = () => { sobre = -1; abrePlano(); };
  p.querySelector(".abre").onclick = () => { preso = preso === i ? -1 : i; abrePlano();
    // empilhado (tablet e celular), o plano aberto não fica atrás do botão fixo
    if (preso === i && innerWidth <= 900) setTimeout(() => p.scrollIntoView({ block: "nearest", behavior: parado ? "auto" : "smooth" }), parado ? 0 : 500); };
});
abrePlano();
criaRota($("#rota"), parado);

/* uniforme: o círculo segue a peça escolhida, com a cor da faixa dela */
$("#cartoes").addEventListener("destaque", (e) => { $("#cartoes .halo").dataset.faixa = DADOS.uniformes[e.detail.indice].faixa; });
criaCartoes($("#cartoes"));

/* equipe: a foto sai do lugar dela, cresce e depois volta */
const janela = $("#ampliada"), grande = janela.querySelector("img");
let origem = null;
const voo = (volta) => {
  const a = origem.getBoundingClientRect(), b = grande.getBoundingClientRect();
  const longe = { transform: `translate(${a.left + a.width / 2 - b.left - b.width / 2}px,${a.top + a.height / 2 - b.top - b.height / 2}px) scale(${a.width / b.width})` };
  return grande.animate(volta ? [{ transform: "none" }, longe] : [longe, { transform: "none" }], { duration: parado ? 0 : volta ? 320 : 480, easing: "cubic-bezier(.2,.8,.2,1)" });
};
$("#fotos-equipe").onclick = (e) => {
  const b = e.target.closest("button"); if (!b) return;
  origem = b.querySelector("img"); grande.src = origem.src; grande.alt = origem.alt;
  janela.showModal(); voo(false);
};
const fecha = () => { voo(true).onfinish = () => janela.close(); };
janela.onclick = fecha;
janela.oncancel = (e) => { e.preventDefault(); fecha(); };

/* títulos em palavras, para cada uma subir por trás de uma linha */
$$("[data-palavras]").forEach((t) => {
  t.innerHTML = t.textContent.split(" ").map((p, i) => `<span class="palavra"><span style="--i:${i}">${p}</span></span>`).join(" ");
});

/* rolagem: no celular a foto passeia pela turma, as faixas se esticam e o menu se recolhe */
const abertura = $(".abertura"), turma = $(".turma"), topo = $(".topo"), cintos = $$(".cinto");
const entre = (x) => Math.min(1, Math.max(0, x));
let antes = scrollY, pedido = 0;
const rola = () => {
  pedido = 0;
  const y = scrollY, h = innerHeight;
  topo.classList.toggle("cheio", y > Math.max(abertura.offsetHeight - h, h * .6));
  if (Math.abs(y - antes) > 6) { topo.classList.toggle("some", y > antes && y > h * .5); antes = y; }
  // no celular, o botão fixo sai quando o botão final aparece
  $(".fixo").classList.toggle("some", $(".final").getBoundingClientRect().top < h - 60);
  if (parado) return;
  turma.style.setProperty("--p", entre(y / Math.max(1, abertura.offsetHeight - h)).toFixed(4));
  const fim = y + h >= document.documentElement.scrollHeight - 4;
  cintos.forEach((c) => {
    const r = c.getBoundingClientRect(); if (r.top > h * 1.2 || r.bottom < -h) return;
    c.style.setProperty("--p", fim ? 1 : entre((h - r.top) / (c.matches(".final") ? r.height * .9 : h * .55)).toFixed(4));
  });
};
addEventListener("scroll", () => { pedido ||= requestAnimationFrame(rola); }, { passive: true });
addEventListener("resize", rola);

/* parte atual marcada no menu */
const menu = Object.fromEntries($$(".topo nav a").map((a) => [a.hash.slice(1), a]));
const atual = new IntersectionObserver((es) => es.forEach((e) => {
  const a = menu[e.target.id]; if (!a) return;
  e.isIntersecting ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current");
}), { rootMargin: "-45% 0px -54% 0px" });
$$("main > section").forEach((s) => atual.observe(s));

/* entradas ao rolar; quem pede menos movimento vê tudo pronto */
if (!parado) {
  document.documentElement.classList.add("anim");
  const conta = (el) => {
    const fim = +el.textContent, t0 = performance.now();
    const passo = (t) => { const x = entre((t - t0) / 1000); el.textContent = Math.round(fim * (1 - (1 - x) ** 3)); if (x < 1) requestAnimationFrame(passo); };
    requestAnimationFrame(passo);
  };
  [["surge", ".dia,.plano,.nota,.professor p,.professor h3,.particulares a,.cartoes ul,.endereco,.links,.rota"], ["revela", ".tipos button,.professor .quadro,.graduados .quadro,.equipe button"]]
    .forEach(([classe, quais]) => $$(quais).forEach((e) => {
      e.classList.add(classe);
      const irmaos = classe === "revela" && e.closest("li") ? [...e.closest("ul").children].indexOf(e.closest("li")) : [...e.parentNode.children].indexOf(e);
      e.style.setProperty("--i", irmaos % 5);
    }));
  $$(".amarra").forEach((e, i) => e.style.setProperty("--i", i % 4));
  const olho = new IntersectionObserver((es) => es.forEach(({ isIntersecting, target: e }) => {
    if (!isIntersecting) return;
    olho.unobserve(e); e.classList.add("visto");
    e.querySelectorAll("[data-conta]").forEach(conta);
    // depois da entrada, tira as classes para não brigar com o efeito do mouse
    setTimeout(() => e.classList.remove("surge", "revela", "amarra"), 1700);
  }), { rootMargin: "0px 0px -8% 0px" });
  $$(".surge,.revela,.amarra,[data-palavras]").forEach((e) => olho.observe(e));
}
rola();
