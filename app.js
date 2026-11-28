// Loja Milla Laser: navegação, busca e carrinho (tudo no navegador)
(function () {
  const app = document.getElementById("app");
  const $ = (s, el = document) => el.querySelector(s);
  const brl = v => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const catNome = id => (CATEGORIAS.find(c => c.id === id) || {}).nome || "";
  const prod = id => PRODUTOS.find(p => p.id === id);

  // ---------- carrinho (salvo no navegador) ----------
  let carrinho = [];
  try { carrinho = JSON.parse(localStorage.getItem("millaCarrinho") || "[]"); } catch (e) { carrinho = []; }
  carrinho = carrinho.filter(i => prod(i.id));
  const salvar = () => { try { localStorage.setItem("millaCarrinho", JSON.stringify(carrinho)); } catch (e) {} contar(); };
  const contar = () => { $("#cartCount").textContent = carrinho.reduce((s, i) => s + i.qtd, 0); };
  const total = () => carrinho.reduce((s, i) => s + prod(i.id).preco * i.qtd, 0);
  function adicionar(id, qtd, pers) {
    const ex = carrinho.find(i => i.id === id && (i.pers || "") === (pers || ""));
    if (ex) ex.qtd += qtd; else carrinho.push({ id, qtd, pers: pers || "" });
    salvar();
  }

  let toastT;
  function toast(msg) {
    const t = $("#toast"); t.textContent = msg; t.classList.add("on");
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("on"), 2400);
  }

  // ---------- desenhos automáticos das peças ----------
  const M = "#d9b48a", M2 = "#c49a6c", G = "#6b4428";
  function desenho(tipo, txt) {
    const t = esc((txt || "").slice(0, 14));
    const wrap = inner => `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${inner}</svg>`;
    const veio = `<g stroke="${M2}" stroke-width="1" opacity=".5" fill="none"><path d="M30 70q40-6 80 0t60 0"/><path d="M30 120q50 6 90 0t50 2"/></g>`;
    switch (tipo) {
      case "placa":
        return wrap(`<rect x="22" y="62" width="156" height="76" rx="10" fill="${M}" stroke="${M2}" stroke-width="2"/>${veio}<circle cx="36" cy="100" r="4" fill="${G}" opacity=".5"/><circle cx="164" cy="100" r="4" fill="${G}" opacity=".5"/><text x="100" y="108" text-anchor="middle" font-family="Georgia,serif" font-size="24" font-style="italic" fill="${G}">${t || "Seu nome"}</text>`);
      case "caixa":
        return wrap(`<path d="M40 80l60-26 60 26-60 26z" fill="#e4c39c" stroke="${M2}" stroke-width="2"/><path d="M40 80v62l60 28V106z" fill="${M}" stroke="${M2}" stroke-width="2"/><path d="M160 80v62l-60 28V106z" fill="${M2}" stroke="${M2}" stroke-width="2"/><g fill="${G}" opacity=".6"><rect x="48" y="96" width="6" height="10"/><rect x="48" y="118" width="6" height="10"/><rect x="146" y="96" width="6" height="10"/><rect x="146" y="118" width="6" height="10"/></g><ellipse cx="100" cy="80" rx="22" ry="8" fill="none" stroke="${G}" stroke-width="1.5" opacity=".7"/>`);
      case "chaveiro":
        return wrap(`<circle cx="100" cy="40" r="14" fill="none" stroke="#9a9a9a" stroke-width="4"/><path d="M100 54v14" stroke="#9a9a9a" stroke-width="3"/><path d="M100 68c-30-28-62 8-34 38l34 32 34-32c28-30-4-66-34-38z" fill="${M}" stroke="${M2}" stroke-width="2"/><circle cx="100" cy="74" r="4" fill="#fff" stroke="${M2}"/><text x="100" y="112" text-anchor="middle" font-family="Georgia,serif" font-size="18" font-style="italic" fill="${G}">${t || "Ana"}</text>`);
      case "letra":
        return wrap(`<g transform="translate(6 6)"><text x="100" y="160" text-anchor="middle" font-family="Arial Black,Arial" font-weight="900" font-size="150" fill="${M2}">${t ? t[0].toUpperCase() : "M"}</text></g><text x="100" y="160" text-anchor="middle" font-family="Arial Black,Arial" font-weight="900" font-size="150" fill="${M}" stroke="${M2}" stroke-width="1">${t ? t[0].toUpperCase() : "M"}</text>`);
      case "mandala": {
        let p = "";
        for (let i = 0; i < 12; i++) p += `<ellipse cx="100" cy="52" rx="13" ry="30" transform="rotate(${i * 30} 100 100)" fill="none" stroke="${G}" stroke-width="2"/>`;
        for (let i = 0; i < 24; i++) p += `<circle cx="100" cy="18" r="4" transform="rotate(${i * 15} 100 100)" fill="${M}" stroke="${G}" stroke-width="1"/>`;
        return wrap(`<circle cx="100" cy="100" r="88" fill="none" stroke="${M2}" stroke-width="3"/>${p}<circle cx="100" cy="100" r="20" fill="${M}" stroke="${G}" stroke-width="2"/><circle cx="100" cy="100" r="8" fill="none" stroke="${G}" stroke-width="2"/>`);
      }
      case "porta-copos":
        return wrap(`<ellipse cx="112" cy="128" rx="62" ry="22" fill="${M2}"/><rect x="50" y="108" width="124" height="20" fill="${M2}"/><ellipse cx="112" cy="108" rx="62" ry="22" fill="${M}" stroke="${M2}" stroke-width="2"/><ellipse cx="88" cy="78" rx="58" ry="20" fill="${M}" stroke="${M2}" stroke-width="2"/><text x="88" y="85" text-anchor="middle" font-family="Georgia,serif" font-size="20" font-weight="700" fill="${G}">${t ? t.slice(0, 2).toUpperCase() : "ML"}</text>`);
      case "quadro":
        return wrap(`<rect x="42" y="30" width="116" height="144" rx="4" fill="${M}" stroke="${M2}" stroke-width="3"/>${veio}<path d="M100 14l-20 16M100 14l20 16" stroke="#999" stroke-width="2"/><text x="100" y="92" text-anchor="middle" font-family="Georgia,serif" font-size="17" font-style="italic" fill="${G}">${t || "Gratidão"}</text><path d="M66 108h68" stroke="${G}" stroke-width="1.5" opacity=".6"/><text x="100" y="130" text-anchor="middle" font-family="Arial" font-size="9" letter-spacing="2" fill="${G}">GRAVADO A LASER</text>`);
      case "topo-bolo":
        return wrap(`<path d="M86 150v34M114 150v34" stroke="${M2}" stroke-width="5" stroke-linecap="round"/><text x="100" y="110" text-anchor="middle" font-family="Brush Script MT,Georgia,serif" font-size="48" font-style="italic" font-weight="700" fill="${M}" stroke="${G}" stroke-width="1.5">${t || "Parabéns"}</text><path d="M60 128q40 26 80 0" fill="none" stroke="${G}" stroke-width="3"/><g fill="${G}"><path d="M48 62l4 9 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z"/><path d="M150 54l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z"/></g>`);
      case "organizador":
        return wrap(`<path d="M34 96h132v70H34z" fill="${M}" stroke="${M2}" stroke-width="2"/><path d="M34 96l22-18h132l-22 18z" fill="#e4c39c" stroke="${M2}" stroke-width="2"/><path d="M166 96l22-18v70l-22 18z" fill="${M2}"/><path d="M80 96v70M124 96v70" stroke="${M2}" stroke-width="2"/><g stroke-width="5" stroke-linecap="round"><path d="M52 92l-4-50" stroke="#333"/><path d="M62 92l6-44" stroke="${G}"/></g><rect x="134" y="52" width="22" height="40" rx="4" fill="#333"/><text x="56" y="140" text-anchor="middle" font-family="Arial" font-size="11" font-weight="700" fill="${G}">ML</text>`);
      default:
        return wrap(`<rect x="30" y="30" width="140" height="140" rx="12" fill="${M}"/>`);
    }
  }
  const imagem = (p, txt) => p.foto ? `<img src="${esc(p.foto)}" alt="${esc(p.nome)}" loading="lazy">` : desenho(p.desenho, txt);

  const icones = {
    decoracao: `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#8b5e3c" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 3v5M12 16v5M3 12h5M16 12h5"/></svg>`,
    personalizados: `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#8b5e3c" stroke-width="1.6"><path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/></svg>`,
    festas: `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#8b5e3c" stroke-width="1.6"><path d="M4 21h16M6 21v-7h12v7M8 14v-3h8v3M12 11V8"/><path d="M12 4c1 1 1 2 0 3-1-1-1-2 0-3z"/></svg>`,
    organizacao: `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#8b5e3c" stroke-width="1.6"><rect x="3" y="10" width="18" height="10" rx="1"/><path d="M9 10v10M15 10v10M7 10V4M11 10V6"/></svg>`,
    empresas: `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#8b5e3c" stroke-width="1.6"><rect x="4" y="3" width="16" height="18" rx="1"/><path d="M8 7h2M14 7h2M8 11h2M14 11h2M10 21v-4h4v4"/></svg>`,
    chapas: `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#8b5e3c" stroke-width="1.6"><path d="M3 8l9-4 9 4-9 4z"/><path d="M3 12l9 4 9-4M3 16l9 4 9-4"/></svg>`
  };

  // ---------- componentes ----------
  function precoHtml(p) {
    const reais = Math.floor(p.preco), cent = Math.round((p.preco - reais) * 100).toString().padStart(2, "0");
    const desc = p.precoAntigo ? Math.round((1 - p.preco / p.precoAntigo) * 100) : 0;
    return `${p.precoAntigo ? `<div class="preco-antigo">${brl(p.precoAntigo)}</div>` : ""}
      <div><span class="preco">R$ ${reais.toLocaleString("pt-BR")}<sup>${cent}</sup></span>${desc ? `<span class="desconto">${desc}% OFF</span>` : ""}</div>`;
  }
  function card(p) {
    return `<a class="card" href="#/produto/${p.id}">
      <div class="card-img">${imagem(p)}</div>
      <div class="card-body">
        <div class="card-nome">${esc(p.nome)}</div>
        ${precoHtml(p)}
        ${p.personalizavel ? `<div class="tag">Personalizável</div>` : ""}
        <div class="mat">${esc(p.material)}</div>
      </div></a>`;
  }
  const grade = lista => lista.length ? `<div class="grid">${lista.map(card).join("")}</div>` : `<div class="vazio"><p>Nenhum produto encontrado.</p><a class="btn btn-marrom" href="#/todos">Ver todos os produtos</a></div>`;

  // ---------- páginas ----------
  function home() {
    const destaques = PRODUTOS.filter(p => p.destaque);
    app.innerHTML = `
      <section class="hero">
        <div class="hero-txt">
          <small>Corte e gravação a laser</small>
          <h1>Peças em MDF feitas do seu jeito</h1>
          <p>Placas, caixas, chaveiros, decoração e brindes para empresas. Você escolhe o produto, manda o nome ou a arte e a gente grava.</p>
          <a class="btn btn-marrom" href="#/todos">Ver produtos</a>
          <a class="btn btn-borda" style="color:#fff;border-color:#444;margin-left:8px" href="#/sobre">Como funciona</a>
        </div>
        <div class="hero-art"><img src="img/logo-marrom.png" alt="" width="900" height="635"></div>
      </section>

      <section class="vantagens">
        ${[["Personalizado", "Nome, frase ou logotipo", `<path d="M4 20l4-1 11-11-3-3L5 16z"/>`],
           ["Corte preciso", "Laser em MDF e compensado", `<circle cx="12" cy="12" r="3"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5"/>`],
           ["Feito sob encomenda", "Produzido para você", `<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 12l3 3 5-6"/>`],
           ["Para empresas", "Brindes e placas em quantidade", `<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M9 21v-4h6v4"/>`]]
          .map(v => `<div class="vant"><div class="vant-ico"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8">${v[2]}</svg></div><div><b>${v[0]}</b><span>${v[1]}</span></div></div>`).join("")}
      </section>

      <section class="secao">
        <div class="secao-topo"><h2>Categorias</h2></div>
        <div class="cat-grid">${CATEGORIAS.map(c => `<a class="cat-card" href="#/categoria/${c.id}"><div class="cat-ico">${icones[c.id] || ""}</div><span>${c.nome}</span></a>`).join("")}</div>
      </section>

      <section class="secao">
        <div class="secao-topo"><h2>Mais procurados</h2><a href="#/todos">Ver todos</a></div>
        ${grade(destaques)}
      </section>

      <section class="secao">
        <div class="secao-topo"><h2>Ofertas</h2><a href="#/todos">Ver todos</a></div>
        ${grade(PRODUTOS.filter(p => p.precoAntigo))}
      </section>`;
  }

  function lista(titulo, itens, catAtiva) {
    app.innerHTML = `
      <h1 class="titulo-lista">${esc(titulo)}</h1>
      <p class="sub-lista">${itens.length} ${itens.length === 1 ? "resultado" : "resultados"}</p>
      <div class="filtros">
        <a class="chip ${!catAtiva ? "ativo" : ""}" href="#/todos">Todos</a>
        ${CATEGORIAS.map(c => `<a class="chip ${catAtiva === c.id ? "ativo" : ""}" href="#/categoria/${c.id}">${c.nome}</a>`).join("")}
      </div>
      ${grade(itens)}`;
  }

  function produto(id) {
    const p = prod(id);
    if (!p) return lista("Produto não encontrado", [], null);
    let qtd = 1;
    app.innerHTML = `
      <div class="migalha"><a href="#/">Início</a> › <a href="#/categoria/${p.categoria}">${catNome(p.categoria)}</a> › ${esc(p.nome)}</div>
      <div class="produto">
        <div class="produto-img" id="pImg">${imagem(p)}</div>
        <div class="produto-info">
          <div class="tag">${catNome(p.categoria)}${p.personalizavel ? " · Personalizável" : ""}</div>
          <h1>${esc(p.nome)}</h1>
          ${precoHtml(p)}
          ${p.personalizavel ? `<div class="campo"><label for="pers">Personalização</label>
            <input id="pers" maxlength="60" placeholder="Ex.: nome, frase ou data">
            <small>Se for logotipo ou arte, combinamos o envio depois da compra.</small></div>` : ""}
          <div class="campo"><label>Quantidade</label>
            <div class="qtd"><button type="button" id="menos" aria-label="Diminuir">−</button><span id="qtd">1</span><button type="button" id="mais" aria-label="Aumentar">+</button></div>
          </div>
          <div class="acoes">
            <button class="btn btn-marrom btn-full" id="comprar">Comprar agora</button>
            <button class="btn btn-claro btn-full" id="add">Adicionar ao carrinho</button>
          </div>
          <ul class="info-lista">
            <li><span>Material</span>${esc(p.material)}</li>
            <li><span>Medidas</span>${esc(p.medidas)}</li>
            <li><span>Produção</span>Sob encomenda</li>
          </ul>
        </div>
      </div>
      <div class="descricao"><h2>Descrição</h2><p>${esc(p.descricao)}</p></div>
      <section class="secao" style="margin-top:28px">
        <div class="secao-topo"><h2>Você também pode gostar</h2></div>
        ${grade(PRODUTOS.filter(x => x.categoria === p.categoria && x.id !== p.id).concat(PRODUTOS.filter(x => x.destaque && x.categoria !== p.categoria)).slice(0, 4))}
      </section>`;
    const pers = $("#pers");
    if (pers && !p.foto) pers.addEventListener("input", () => { $("#pImg").innerHTML = desenho(p.desenho, pers.value); });
    $("#menos").onclick = () => { qtd = Math.max(1, qtd - 1); $("#qtd").textContent = qtd; };
    $("#mais").onclick = () => { qtd = Math.min(999, qtd + 1); $("#qtd").textContent = qtd; };
    const pegar = () => (pers ? pers.value.trim() : "");
    $("#add").onclick = () => { adicionar(p.id, qtd, pegar()); toast("Adicionado ao carrinho"); };
    $("#comprar").onclick = () => { adicionar(p.id, qtd, pegar()); location.hash = "#/carrinho"; };
  }

  function itemHtml(i, idx, editavel) {
    const p = prod(i.id);
    return `<div class="item">
      <div class="item-img">${imagem(p, i.pers)}</div>
      <div>
        <a class="item-nome" href="#/produto/${p.id}">${esc(p.nome)}</a>
        ${i.pers ? `<div class="item-pers">Personalização: ${esc(i.pers)}</div>` : ""}
        ${editavel ? `<div class="item-ctrl">
          <div class="qtd"><button data-menos="${idx}" aria-label="Diminuir">−</button><span>${i.qtd}</span><button data-mais="${idx}" aria-label="Aumentar">+</button></div>
          <button class="link-rem" data-rem="${idx}">Excluir</button></div>` : `<div class="item-pers">Quantidade: ${i.qtd}</div>`}
      </div>
      <div class="item-preco">${brl(p.preco * i.qtd)}</div></div>`;
  }

  function verCarrinho() {
    if (!carrinho.length) {
      app.innerHTML = `<div class="caixa vazio"><h2>Seu carrinho está vazio</h2><p>Que tal dar uma olhada nos produtos?</p><a class="btn btn-marrom" href="#/todos">Ver produtos</a></div>`;
      return;
    }
    app.innerHTML = `
      <div class="carrinho">
        <div class="caixa"><h2>Carrinho (${carrinho.reduce((s, i) => s + i.qtd, 0)})</h2>${carrinho.map((i, k) => itemHtml(i, k, true)).join("")}</div>
        <div class="caixa">
          <h2>Resumo da compra</h2>
          <div class="resumo-linha"><span>Produtos</span><span>${brl(total())}</span></div>
          <div class="resumo-linha"><span>Entrega</span><span>A combinar</span></div>
          <div class="resumo-linha resumo-total"><span>Total</span><span>${brl(total())}</span></div>
          <a class="btn btn-marrom btn-full" style="margin-top:14px" href="#/checkout">Continuar a compra</a>
          <a class="btn btn-borda btn-full" style="margin-top:8px" href="#/todos">Continuar comprando</a>
        </div>
      </div>`;
    app.onclick = e => {
      const b = e.target.closest("button"); if (!b) return;
      if (b.dataset.mais) carrinho[b.dataset.mais].qtd++;
      else if (b.dataset.menos) carrinho[b.dataset.menos].qtd = Math.max(1, carrinho[b.dataset.menos].qtd - 1);
      else if (b.dataset.rem) carrinho.splice(b.dataset.rem, 1);
      else return;
      salvar(); verCarrinho();
    };
  }

  function checkout() {
    if (!carrinho.length) return verCarrinho();
    app.innerHTML = `
      <div class="migalha"><a href="#/carrinho">Carrinho</a> › Finalizar compra</div>
      <div class="carrinho">
        <form class="caixa" id="formPedido">
          <h2>Seus dados</h2>
          <div class="form-grid">
            <div class="campo full"><label for="fNome">Nome completo</label><input id="fNome" required autocomplete="name"></div>
            <div class="campo"><label for="fTel">WhatsApp</label><input id="fTel" required type="tel" autocomplete="tel" placeholder="(00) 00000-0000"></div>
            <div class="campo"><label for="fEmail">E-mail</label><input id="fEmail" type="email" autocomplete="email"></div>
            <div class="campo full"><label for="fEnd">Endereço de entrega</label><input id="fEnd" autocomplete="street-address" placeholder="Rua, número, bairro, cidade"></div>
            <div class="campo full"><label for="fObs">Observações</label><textarea id="fObs" rows="3" placeholder="Cores, prazo, detalhes da arte..."></textarea></div>
          </div>
          <h2 style="margin-top:8px">Pagamento</h2>
          <div class="pag-op">Pix <small>em breve</small></div>
          <div class="pag-op">Cartão de crédito <small>em breve</small></div>
          <div class="aviso-pag">O pagamento online está sendo configurado. Por enquanto, envie o pedido e a Milla Laser entra em contato para combinar o pagamento e a entrega.</div>
          <button class="btn btn-marrom btn-full" style="margin-top:16px" type="submit">Enviar pedido</button>
        </form>
        <div class="caixa"><h2>Seu pedido</h2>${carrinho.map((i, k) => itemHtml(i, k, false)).join("")}
          <div class="resumo-linha resumo-total"><span>Total</span><span>${brl(total())}</span></div></div>
      </div>`;
    $("#formPedido").onsubmit = e => {
      e.preventDefault();
      const nome = $("#fNome").value.trim().split(" ")[0];
      carrinho = []; salvar();
      app.innerHTML = `<div class="caixa vazio"><h2>Pedido recebido${nome ? ", " + esc(nome) : ""}!</h2><p>Esta é uma prévia da loja: o envio de pedidos e o pagamento online ainda serão ligados.</p><a class="btn btn-marrom" href="#/">Voltar para a loja</a></div>`;
      window.scrollTo(0, 0);
    };
  }

  function sobre() {
    app.innerHTML = `<div class="sobre">
      <h1>Como funciona</h1>
      <p>A Milla Laser trabalha com corte, gravação e personalização a laser em MDF, compensado e outros materiais. Cada peça é produzida sob encomenda.</p>
      <div class="passos">
        <div class="passo"><b>1</b>Escolha o produto na loja</div>
        <div class="passo"><b>2</b>Escreva a personalização (nome, frase ou data)</div>
        <div class="passo"><b>3</b>Finalize o pedido</div>
        <div class="passo"><b>4</b>A gente produz e combina a entrega</div>
      </div>
      <h2>Pedidos especiais</h2>
      <p>Precisa de uma peça que não está na loja, de uma quantidade maior ou de brindes com o logotipo da sua empresa? Escolha o produto mais parecido e descreva o que precisa no campo de observações ao finalizar o pedido.</p>
      <a class="btn btn-marrom" href="#/todos">Ver produtos</a></div>`;
  }

  // ---------- rotas ----------
  function rota() {
    app.onclick = null;
    $("#searchInput").value = "";
    const h = decodeURIComponent(location.hash.replace(/^#\/?/, ""));
    const [pag, arg] = h.split("/");
    document.querySelectorAll("#catNav a").forEach(a => a.classList.toggle("ativo", a.dataset.cat === (pag === "categoria" ? arg : pag)));
    if (pag === "produto") produto(arg);
    else if (pag === "categoria") lista(catNome(arg) || "Categoria", PRODUTOS.filter(p => p.categoria === arg), arg);
    else if (pag === "todos") lista("Todos os produtos", PRODUTOS, null);
    else if (pag === "busca") {
      const q = (arg || "").toLowerCase();
      const norm = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
      const nq = norm(q);
      lista(`Resultados para "${arg || ""}"`, PRODUTOS.filter(p => norm(p.nome + " " + p.material + " " + p.descricao + " " + catNome(p.categoria)).includes(nq)), null);
      $("#searchInput").value = arg || "";
    }
    else if (pag === "carrinho") verCarrinho();
    else if (pag === "checkout") checkout();
    else if (pag === "sobre") sobre();
    else home();
    window.scrollTo(0, 0);
  }

  $("#catNav").innerHTML = `<a href="#/todos" data-cat="todos">Todos</a>` + CATEGORIAS.map(c => `<a href="#/categoria/${c.id}" data-cat="${c.id}">${c.nome}</a>`).join("") + `<a href="#/sobre" data-cat="sobre">Como funciona</a>`;
  $("#footCats").innerHTML = CATEGORIAS.map(c => `<li><a href="#/categoria/${c.id}">${c.nome}</a></li>`).join("");
  $("#ano").textContent = new Date().getFullYear();
  $("#searchForm").onsubmit = e => { e.preventDefault(); const q = $("#searchInput").value.trim(); location.hash = q ? "#/busca/" + encodeURIComponent(q) : "#/todos"; };
  window.addEventListener("hashchange", rota);
  contar(); rota();
})();
