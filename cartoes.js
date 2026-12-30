/* Cópia da skill cartoes-em-destaque, com o preço e o botão opcionais.
   Cartões em destaque. const c = criaCartoes(elemento, {inicial:1}); c.vai(2); c.indice
   Eventos no elemento: "destaque" {indice} e "adicionar" {produto, preco, opcoes}. */
function criaCartoes(raiz, { inicial = 0 } = {}) {
  const lista = raiz.querySelector('ul'), cartoes = [...lista.children], n = cartoes.length;
  const calmo = matchMedia('(prefers-reduced-motion:reduce)');
  const dinheiro = v => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: v % 1 ? 2 : 0 });
  let atual = -1, trilho = false, alvo = null, pausa = 0, pedido = 0;
  raiz.style.setProperty('--n', n);

  function destaca(i) {
    if (i === atual) return;
    atual = i; raiz.style.setProperty('--i', i);
    cartoes.forEach((c, k) => { c.classList.toggle('ativo', k === i); c.querySelector('.compra').inert = k !== i; });
    raiz.dispatchEvent(new CustomEvent('destaque', { detail: { indice: i } }));
  }
  const centro = i => cartoes[i].offsetLeft + cartoes[i].offsetWidth / 2 - lista.clientWidth / 2;
  function vai(i, foco) {
    i = (i + n) % n;
    if (trilho) {  // o cartão de destino ganha destaque já; os do caminho não piscam
      alvo = i; clearTimeout(pausa); pausa = setTimeout(() => alvo = null, 900);
      lista.scrollTo({ left: centro(i), behavior: calmo.matches ? 'instant' : 'smooth' });
    }
    destaca(i);
    if (foco) cartoes[i].querySelector('h3').focus({ preventScroll: true });
  }
  lista.addEventListener('scroll', () => {
    if (!trilho || pedido) return;
    pedido = requestAnimationFrame(() => {
      pedido = 0;
      let p = 0; for (let i = 1; i < n; i++) if (Math.abs(centro(i) - lista.scrollLeft) < Math.abs(centro(p) - lista.scrollLeft)) p = i;
      if (alvo === null) destaca(p); else if (p === alvo && Math.abs(centro(p) - lista.scrollLeft) < 2) alvo = null;
    });
  }, { passive: true });
  lista.addEventListener('pointerdown', () => alvo = null);

  cartoes.forEach((c, i) => {
    const nome = c.querySelector('h3'), valor = c.querySelector('.valor'), base = +c.dataset.preco;
    nome.tabIndex = -1;
    const marcadas = () => [...c.querySelectorAll('input:checked')];
    const preco = () => marcadas().reduce((s, o) => s + +(o.dataset.mais || 0), base);
    const mostra = () => { if (valor) valor.textContent = dinheiro(preco()); };
    c.querySelector('.abrir').addEventListener('click', e => vai(i, e.detail === 0));   // detail 0 = teclado
    c.querySelector('.antes').addEventListener('click', e => vai(i - 1, e.detail === 0));
    c.querySelector('.depois').addEventListener('click', e => vai(i + 1, e.detail === 0));
    c.addEventListener('change', mostra); mostra();
    c.querySelector('.adicionar')?.addEventListener('click', () => raiz.dispatchEvent(new CustomEvent('adicionar', {
      detail: { produto: nome.textContent, preco: preco(), opcoes: marcadas().map(o => o.value) } })));
  });

  // Lado a lado só quando todos cabem com 170 px; senão, trilho.
  let largura = 0;
  function mede() {
    if (raiz.clientWidth === largura) return;
    largura = raiz.clientWidth;
    trilho = largura < 360 + (n - 1) * 184; raiz.classList.toggle('trilho', trilho);
    ajusta();
    if (trilho && atual >= 0) lista.scrollLeft = centro(atual);
  }
  // Altura pelo maior conteúdo: nome comprido não empurra o botão para fora.
  function ajusta() {
    const maior = (sel, folga, minimo) => Math.max(minimo, ...cartoes.map(c => {
      const e = c.querySelector(sel); e.style.bottom = 'auto';
      const h = e.offsetTop + e.offsetHeight + folga; e.style.bottom = ''; return h;
    }));
    raiz.style.setProperty('--ha', maior('.compra', 0, 340) + 'px');
    if (!trilho) raiz.style.setProperty('--hp', maior('.resumo', 0, 232) + 'px');
  }
  document.fonts?.ready.then(ajusta);
  mede(); destaca(inicial); if (trilho) lista.scrollLeft = centro(inicial);
  new ResizeObserver(mede).observe(raiz);
  return { vai, get indice() { return atual; }, get trilho() { return trilho; } };
}
