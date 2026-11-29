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
  const salvar = () => { try { localStorage.setItem("millaCarrinho", JSON.stringify(carrinho)); } catch (e) {} contar(); };
  const contar = () => {
    const n = carrinho.reduce((s, i) => s + i.qtd, 0);
    $("#cartCount").textContent = n;
    $("#cartLink").setAttribute("aria-label", `Carrinho, ${n} ${n === 1 ? "item" : "itens"}`);
  };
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
  const imagem = (p, txt) => p.foto ? `<img src="${esc(p.foto)}" alt="${esc(p.nome)}" loading="lazy" referrerpolicy="no-referrer">` : desenho(p.desenho, txt);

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
    // Preço "de/por" só aparece se precoAntigo for maior que o preço atual (e precisa ser um preço REAL praticado antes)
    const temDe = p.precoAntigo && p.precoAntigo > p.preco;
    const desc = temDe ? Math.round((1 - p.preco / p.precoAntigo) * 100) : 0;
    return `${temDe ? `<div class="preco-antigo"><span class="sr-only">Preço anterior: </span>${brl(p.precoAntigo)}</div>` : ""}
      <div><span class="sr-only">Preço: ${brl(p.preco)}</span><span class="preco" aria-hidden="true">R$ ${reais.toLocaleString("pt-BR")}<sup>${cent}</sup></span>${desc ? `<span class="desconto">${desc}% de desconto</span>` : ""}</div>`;
  }
  const temOferta = p => p.precoAntigo && p.precoAntigo > p.preco;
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
  const lojaVazia = () => `<div class="vazio"><p>Ainda não há produtos cadastrados. Os produtos vão aparecer aqui em breve.</p><a class="btn btn-marrom" href="#/sobre">Como funciona</a></div>`;
  const grade = lista => lista.length ? `<div class="grid">${lista.map(card).join("")}</div>` : (PRODUTOS.length ? `<div class="vazio"><p>Nenhum produto encontrado.</p><a class="btn btn-marrom" href="#/todos">Ver todos os produtos</a></div>` : lojaVazia());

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
          <a class="btn btn-escuro" href="#/sobre">Como funciona</a>
        </div>
        <div class="hero-art"><img src="img/logo-marrom.png" alt="" width="900" height="635"></div>
      </section>

      <section class="vantagens">
        ${[["Personalizado", "Nome, frase ou logotipo", `<path d="M4 20l4-1 11-11-3-3L5 16z"/>`],
           ["Corte preciso", "Laser em MDF e compensado", `<circle cx="12" cy="12" r="3"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5"/>`],
           ["Feito sob encomenda", "Produzido para você", `<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 12l3 3 5-6"/>`],
           ["Para empresas", "Brindes e placas em quantidade", `<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M9 21v-4h6v4"/>`]]
          .map(v => `<div class="vant"><div class="vant-ico" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" focusable="false">${v[2]}</svg></div><div><b>${v[0]}</b><span>${v[1]}</span></div></div>`).join("")}
      </section>

      ${CATEGORIAS.length ? `<section class="secao" aria-labelledby="hCat">
        <div class="secao-topo"><h2 id="hCat">Categorias</h2></div>
        <div class="cat-grid">${CATEGORIAS.map(c => `<a class="cat-card" href="#/categoria/${c.id}"><div class="cat-ico" aria-hidden="true">${icones[c.id] || ""}</div><span>${esc(c.nome)}</span></a>`).join("")}</div>
      </section>` : ""}

      ${destaques.length ? `<section class="secao" aria-labelledby="hDest">
        <div class="secao-topo"><h2 id="hDest">Destaques</h2><a href="#/todos">Ver todos os produtos</a></div>
        ${grade(destaques)}
      </section>` : `<section class="secao" aria-labelledby="hDest">
        <div class="secao-topo"><h2 id="hDest">Produtos</h2></div>
        ${PRODUTOS.length ? `<a class="btn btn-marrom" href="#/todos">Ver todos os produtos</a>` : lojaVazia()}
      </section>`}
      ${PRODUTOS.some(temOferta) ? `
      <section class="secao" aria-labelledby="hOf">
        <div class="secao-topo"><h2 id="hOf">Ofertas</h2><a href="#/todos">Ver todos os produtos</a></div>
        ${grade(PRODUTOS.filter(temOferta))}
      </section>` : ""}`;
  }

  function lista(titulo, itens, catAtiva) {
    app.innerHTML = `
      <h1 class="titulo-lista">${esc(titulo)}</h1>
      <p class="sub-lista">${itens.length} ${itens.length === 1 ? "resultado" : "resultados"}</p>
      <div class="filtros">
        <a class="chip ${!catAtiva ? "ativo" : ""}" href="#/todos">Todos</a>
        ${CATEGORIAS.map(c => `<a class="chip ${catAtiva === c.id ? "ativo" : ""}" href="#/categoria/${c.id}">${esc(c.nome)}</a>`).join("")}
      </div>
      ${grade(itens)}`;
  }

  function produto(id) {
    const p = prod(id);
    if (!p) return lista("Produto não encontrado", [], null);
    let qtd = 1;
    app.innerHTML = `
      <div class="migalha"><a href="#/">Início</a> › <a href="#/categoria/${p.categoria}">${esc(catNome(p.categoria))}</a> › ${esc(p.nome)}</div>
      <div class="produto">
        <div class="produto-img" id="pImg" role="img" aria-label="Ilustração do produto: ${esc(p.nome)}">${imagem(p)}</div>
        <div class="produto-info">
          <div class="tag">${esc(catNome(p.categoria))}${p.personalizavel ? " · Personalizável" : ""}</div>
          <h1>${esc(p.nome)}</h1>
          ${precoHtml(p)}
          ${p.personalizavel ? `<div class="campo"><label for="pers">Personalização (opcional)</label>
            <input id="pers" maxlength="60" placeholder="Ex.: nome, frase ou data" aria-describedby="persAjuda">
            <small id="persAjuda">Até 60 caracteres. Se for logotipo ou arte, combinamos o envio depois. Você aprova a prévia antes da produção. Marcas e personagens de terceiros só com autorização do dono dos direitos.</small></div>` : ""}
          <div class="campo"><span class="rotulo" id="qtdRot">Quantidade</span>
            <div class="qtd" role="group" aria-labelledby="qtdRot"><button type="button" id="menos" aria-label="Diminuir quantidade">−</button><span id="qtd" aria-live="polite">1</span><button type="button" id="mais" aria-label="Aumentar quantidade">+</button></div>
          </div>
          <div class="acoes">
            <button type="button" class="btn btn-marrom btn-full" id="comprar">Comprar agora</button>
            <button type="button" class="btn btn-claro btn-full" id="add">Adicionar ao carrinho</button>
          </div>
          <ul class="info-lista">
            <li><span>Material</span>${esc(p.material)}</li>
            <li><span>Medidas (aproximadas)</span>${esc(p.medidas)}</li>
            <li><span>Produção</span>Sob encomenda</li>
          </ul>
          <p class="nota-produto">Imagem ilustrativa: a peça real pode ter variações naturais de cor e veios do material. Desistência em até 7 dias após o recebimento. <a href="#/trocas">Trocas e devoluções</a></p>
        </div>
      </div>
      <div class="descricao"><h2>Descrição</h2><p>${esc(p.descricao)}</p></div>
      <section class="secao" style="margin-top:28px" aria-labelledby="hRel">
        <div class="secao-topo"><h2 id="hRel">Você também pode gostar</h2></div>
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
    const nome = esc(p.nome);
    return `<div class="item">
      <div class="item-img" aria-hidden="true">${imagem(p, i.pers)}</div>
      <div>
        <a class="item-nome" href="#/produto/${p.id}">${nome}</a>
        ${i.pers ? `<div class="item-pers">Personalização: ${esc(i.pers)}</div>` : ""}
        ${editavel ? `<div class="item-ctrl">
          <div class="qtd" role="group" aria-label="Quantidade de ${nome}"><button type="button" data-menos="${idx}" aria-label="Diminuir quantidade de ${nome}">−</button><span>${i.qtd}</span><button type="button" data-mais="${idx}" aria-label="Aumentar quantidade de ${nome}">+</button></div>
          <button type="button" class="link-rem" data-rem="${idx}" aria-label="Remover ${nome} do carrinho">Remover</button></div>` : `<div class="item-pers">Quantidade: ${i.qtd}</div>`}
      </div>
      <div class="item-preco">${brl(p.preco * i.qtd)}</div></div>`;
  }

  function verCarrinho(foco) {
    if (!carrinho.length) {
      app.innerHTML = `<div class="caixa vazio"><h1 class="h-caixa">Seu carrinho está vazio</h1><p>Que tal dar uma olhada nos produtos?</p><a class="btn btn-marrom" href="#/todos">Ver produtos</a></div>`;
      return;
    }
    app.innerHTML = `
      <h1 class="sr-only">Carrinho</h1>
      <div class="carrinho">
        <section class="caixa" aria-labelledby="hItens"><h2 id="hItens">Carrinho (${carrinho.reduce((s, i) => s + i.qtd, 0)})</h2>${carrinho.map((i, k) => itemHtml(i, k, true)).join("")}</section>
        <section class="caixa" aria-labelledby="hRes">
          <h2 id="hRes">Resumo da compra</h2>
          <div class="resumo-linha"><span>Produtos</span><span>${brl(total())}</span></div>
          <div class="resumo-linha"><span>Entrega</span><span>A combinar</span></div>
          <div class="resumo-linha resumo-total"><span>Total</span><span>${brl(total())}</span></div>
          <a class="btn btn-marrom btn-full" style="margin-top:14px" href="#/checkout">Continuar a compra</a>
          <a class="btn btn-borda btn-full" style="margin-top:8px" href="#/todos">Continuar comprando</a>
        </section>
      </div>`;
    if (foco) { const b = app.querySelector(foco) || app.querySelector("#hItens"); if (b) { if (b.id === "hItens") b.tabIndex = -1; b.focus(); } }
    app.onclick = e => {
      const b = e.target.closest("button"); if (!b) return;
      let f;
      if (b.dataset.mais) { carrinho[b.dataset.mais].qtd++; f = `[data-mais="${b.dataset.mais}"]`; }
      else if (b.dataset.menos) { carrinho[b.dataset.menos].qtd = Math.max(1, carrinho[b.dataset.menos].qtd - 1); f = `[data-menos="${b.dataset.menos}"]`; }
      else if (b.dataset.rem) { const n = prod(carrinho[b.dataset.rem].id).nome; carrinho.splice(b.dataset.rem, 1); f = "#hItens"; toast(`${n} removido do carrinho`); }
      else return;
      salvar(); verCarrinho(f);
    };
  }

  function checkout() {
    if (!carrinho.length) return verCarrinho();
    const contatoLoja = LOJA.email || LOJA.whatsapp ? [LOJA.email, LOJA.whatsapp].filter(Boolean).map(esc).join(" ou ") : "os contatos no rodapé";
    app.innerHTML = `
      <nav class="migalha" aria-label="Você está em"><a href="#/carrinho">Carrinho</a> › Finalizar compra</nav>
      <h1 class="titulo-lista">Finalizar compra</h1>
      <div class="carrinho">
        <form class="caixa" id="formPedido" novalidate>
          <h2>Seus dados</h2>
          <p class="obrig-legenda">Campos com <span aria-hidden="true">*</span><span class="sr-only">asterisco</span> são obrigatórios. Pedimos só o necessário para fazer e entregar o seu pedido.</p>
          <div class="form-grid">
            <div class="campo full"><label for="fNome">Nome completo <span aria-hidden="true">*</span></label><input id="fNome" required maxlength="100" autocomplete="name" aria-describedby="eNome"><span class="erro" id="eNome"></span></div>
            <div class="campo"><label for="fTel">WhatsApp <span aria-hidden="true">*</span></label><input id="fTel" required type="tel" inputmode="tel" maxlength="20" autocomplete="tel" placeholder="(00) 00000-0000" aria-describedby="hTel eTel"><small id="hTel">Para combinar a arte, o pagamento e a entrega.</small><span class="erro" id="eTel"></span></div>
            <div class="campo"><label for="fEmail">E-mail (opcional)</label><input id="fEmail" type="email" maxlength="120" autocomplete="email" aria-describedby="eEmail"><span class="erro" id="eEmail"></span></div>
            <div class="campo full"><label for="fEnd">Endereço de entrega (opcional)</label><input id="fEnd" maxlength="200" autocomplete="street-address" placeholder="Rua, número, bairro, cidade" aria-describedby="hEnd"><small id="hEnd">Só se você quiser receber em casa. Se for retirar, deixe em branco.</small></div>
            <div class="campo full"><label for="fObs">Observações (opcional)</label><textarea id="fObs" rows="3" maxlength="500" placeholder="Cores, prazo, detalhes da arte..." aria-describedby="hObs"></textarea><small id="hObs">Não escreva aqui dados de cartão, senhas ou documentos.</small></div>
          </div>

          <h2 style="margin-top:8px">Pagamento</h2>
          <div class="pag-op" aria-disabled="true">Pix <small>em breve</small></div>
          <div class="pag-op" aria-disabled="true">Cartão de crédito <small>em breve</small></div>

          <section class="resumo-contrato" aria-labelledby="hContrato">
            <h2 id="hContrato">Antes de enviar, confira</h2>
            <ul>
              <li>Total dos produtos: <strong>${brl(total())}</strong>. O frete e o prazo de produção e entrega são combinados e informados antes do pagamento.</li>
              <li>Peças personalizadas só são produzidas depois que você aprova a prévia da arte.</li>
              <li>Você pode desistir em até 7 dias após o recebimento, com devolução de todo o valor pago, incluindo o frete (art. 49 do CDC).</li>
              <li>Defeitos podem ser reclamados em até 90 dias. Veja <a href="#/trocas">Trocas, devoluções e reembolso</a>.</li>
              <li>Atendimento: ${contatoLoja}.</li>
            </ul>
          </section>

          <div class="campo check">
            <input type="checkbox" id="fAceite" required aria-describedby="eAceite">
            <label for="fAceite">Li e concordo com os <a href="#/termos" target="_blank" rel="noopener">Termos de Uso<span class="sr-only"> (abre em nova aba)</span></a> e com a <a href="#/trocas" target="_blank" rel="noopener">política de trocas<span class="sr-only"> (abre em nova aba)</span></a>, e estou ciente de como meus dados são usados, conforme a <a href="#/privacidade" target="_blank" rel="noopener">Política de Privacidade<span class="sr-only"> (abre em nova aba)</span></a>. <span aria-hidden="true">*</span></label>
          </div>
          <span class="erro" id="eAceite"></span>

          ${LOJA.ativa ? "" : `<div class="aviso-pag" role="note"><strong>Loja em fase de testes:</strong> ao clicar no botão abaixo, nada é enviado nem guardado. Nenhum pedido é feito.</div>`}
          <button class="btn btn-marrom btn-full" style="margin-top:16px" type="submit">${LOJA.ativa ? "Enviar pedido" : "Enviar pedido (teste)"}</button>
        </form>
        <section class="caixa" aria-labelledby="hPed"><h2 id="hPed">Seu pedido</h2>${carrinho.map((i, k) => itemHtml(i, k, false)).join("")}
          <div class="resumo-linha resumo-total"><span>Total</span><span>${brl(total())}</span></div></section>
      </div>`;

    const f = $("#formPedido");
    const erro = (campo, idErro, msg) => {
      const el = $("#" + idErro); el.textContent = msg;
      campo.setAttribute("aria-invalid", msg ? "true" : "false");
      return !msg;
    };
    f.onsubmit = e => {
      e.preventDefault();
      const nome = $("#fNome"), tel = $("#fTel"), email = $("#fEmail"), aceite = $("#fAceite");
      const digitos = tel.value.replace(/\D/g, "");
      const ok = [
        erro(nome, "eNome", nome.value.trim().length < 3 ? "Escreva o seu nome completo." : ""),
        erro(tel, "eTel", digitos.length < 10 || digitos.length > 13 ? "Escreva um WhatsApp com DDD, por exemplo (47) 90000-0000." : ""),
        erro(email, "eEmail", email.value && !email.checkValidity() ? "Este e-mail não parece válido. Confira ou deixe em branco." : ""),
        erro(aceite, "eAceite", !aceite.checked ? "Para continuar, marque que leu e concorda com os termos." : "")
      ];
      if (ok.includes(false)) {
        const primeiro = f.querySelector('[aria-invalid="true"]');
        if (primeiro) primeiro.focus();
        return;
      }
      if (!LOJA.ativa) {
        // Loja em testes: nada é enviado nem guardado. Os campos são apagados.
        f.reset();
        app.innerHTML = `<div class="caixa vazio"><h1 class="h-caixa">Pedido não enviado: loja em testes</h1><p>Esta é uma prévia da loja. Nenhum dado foi enviado ou guardado e nenhum pedido foi feito. Os produtos continuam no seu carrinho.</p><a class="btn btn-marrom" href="#/">Voltar para a loja</a></div>`;
        focarTitulo(); return;
      }
      // Loja ativa: aqui entra o envio real do pedido (a ser ligado junto com o pagamento).
    };
  }

  function sobre() {
    app.innerHTML = `<div class="sobre">
      <h1>Como funciona</h1>
      <p>A Milla Laser trabalha com corte, gravação e personalização a laser em MDF, compensado e outros materiais. Cada peça é produzida sob encomenda.</p>
      <ol class="passos">
        <li class="passo"><b aria-hidden="true">1</b>Escolha o produto na loja</li>
        <li class="passo"><b aria-hidden="true">2</b>Escreva a personalização (nome, frase ou data)</li>
        <li class="passo"><b aria-hidden="true">3</b>Finalize o pedido e aprove a prévia da arte</li>
        <li class="passo"><b aria-hidden="true">4</b>A gente produz e combina a entrega</li>
      </ol>
      <h2>Pedidos especiais</h2>
      <p>Precisa de uma peça que não está na loja, de uma quantidade maior ou de brindes com o logotipo da sua empresa? Escolha o produto mais parecido e descreva o que precisa no campo de observações ao finalizar o pedido.</p>
      <p>Para peças com marcas, personagens ou logotipos de terceiros, é preciso ter autorização do dono dos direitos.</p>
      <a class="btn btn-marrom" href="#/todos">Ver produtos</a></div>`;
  }

  function legal(chave) {
    const pg = paginaLegal(chave);
    app.innerHTML = `<article class="sobre legal"><h1>${pg.titulo}</h1>${pg.html}</article>`;
    return pg.titulo;
  }

  // ---------- aviso de cookies (e analytics só com consentimento) ----------
  const COOKIE_KEY = "millaCookies", DOZE_MESES = 365 * 24 * 60 * 60 * 1000;
  const temAnalytics = !!LOJA.analyticsScript;
  function lerEscolha() {
    try {
      const c = JSON.parse(localStorage.getItem(COOKIE_KEY) || "null");
      if (c && Date.now() - c.data < DOZE_MESES) return c;
    } catch (e) {}
    return null;
  }
  function gravarEscolha(analytics) {
    try { localStorage.setItem(COOKIE_KEY, JSON.stringify({ data: Date.now(), analytics: !!analytics })); } catch (e) {}
  }
  let analyticsCarregado = false;
  function carregarAnalytics() {
    if (!temAnalytics || analyticsCarregado) return;
    const s = document.createElement("script");
    s.src = LOJA.analyticsScript; s.async = true;
    document.head.appendChild(s); analyticsCarregado = true;
  }
  function fecharAviso(analytics) {
    gravarEscolha(analytics);
    const av = $("#cookieAviso");
    if (av.contains(document.activeElement)) app.focus({ preventScroll: true });
    av.hidden = true; av.innerHTML = "";
    if (analytics) carregarAnalytics();
    else if (analyticsCarregado) location.reload(); // retirou o consentimento: recarrega sem o script
  }
  function mostrarAviso(focar) {
    const av = $("#cookieAviso");
    av.innerHTML = temAnalytics
      ? `<p><strong>Cookies:</strong> usamos armazenamento essencial para o carrinho funcionar. Com a sua permissão, também usamos estatísticas de visitas para melhorar o site. <a href="#/cookies">Política de Cookies</a></p>
         <div class="cookie-botoes"><button type="button" class="btn btn-claro" id="ckRecusar">Recusar</button><button type="button" class="btn btn-claro" id="ckAceitar">Aceitar</button></div>`
      : `<p><strong>Cookies:</strong> este site usa apenas armazenamento essencial no seu navegador, para o carrinho funcionar. Não usamos cookies de rastreamento nem de publicidade. <a href="#/cookies">Política de Cookies</a></p>
         <div class="cookie-botoes"><button type="button" class="btn btn-claro" id="ckOk">Entendi</button></div>`;
    av.hidden = false;
    const ok = $("#ckOk"), ac = $("#ckAceitar"), rc = $("#ckRecusar");
    if (ok) ok.onclick = () => fecharAviso(false);
    if (ac) ac.onclick = () => fecharAviso(true);
    if (rc) rc.onclick = () => fecharAviso(false);
    if (focar) (ok || rc).focus();
  }
  document.addEventListener("click", e => {
    if (e.target.closest("[data-abrir-cookies]")) mostrarAviso(true);
  });

  // ---------- rotas ----------
  function focarTitulo() {
    const h = app.querySelector("h1") || app;
    if (h !== app) h.tabIndex = -1;
    h.focus({ preventScroll: true });
  }
  let primeiraCarga = true;
  function rota() {
    app.onclick = null;
    $("#searchInput").value = "";
    const h = decodeURIComponent(location.hash.replace(/^#\/?/, ""));
    const [pag, arg] = h.split("/");
    document.querySelectorAll("#catNav a").forEach(a => {
      const ativo = a.dataset.cat === (pag === "categoria" ? arg : pag);
      a.classList.toggle("ativo", ativo);
      if (ativo) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    let titulo = "";
    if (pag === "produto") { produto(arg); titulo = (prod(arg) || {}).nome || "Produto não encontrado"; }
    else if (pag === "categoria") { titulo = catNome(arg) || "Categoria"; lista(titulo, PRODUTOS.filter(p => p.categoria === arg), arg); }
    else if (pag === "todos") { titulo = "Todos os produtos"; lista(titulo, PRODUTOS, null); }
    else if (pag === "busca") {
      const norm = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
      const nq = norm(arg || "");
      titulo = `Resultados para "${arg || ""}"`;
      lista(titulo, PRODUTOS.filter(p => norm(p.nome + " " + p.material + " " + p.descricao + " " + catNome(p.categoria)).includes(nq)), null);
      $("#searchInput").value = arg || "";
    }
    else if (pag === "carrinho") { titulo = "Carrinho"; verCarrinho(); }
    else if (pag === "checkout") { titulo = "Finalizar compra"; checkout(); }
    else if (pag === "sobre") { titulo = "Como funciona"; sobre(); }
    else if (["privacidade", "termos", "cookies", "trocas", "acessibilidade"].includes(pag)) titulo = legal(pag);
    else home();
    document.title = titulo ? `${titulo} | Milla Laser` : "Milla Laser | Corte e gravação a laser";
    window.scrollTo(0, 0);
    if (!primeiraCarga) focarTitulo();
    primeiraCarga = false;
  }

  // ---------- produtos vindos da planilha do Google ----------
  // A cliente edita a planilha; o site lê a aba "Produtos" a cada visita.
  // Se a planilha não responder, o site usa a lista do produtos.js.
  const semAcento = s => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").trim();
  const slug = s => semAcento(s).replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "item";
  const DESENHOS = ["placa", "caixa", "chaveiro", "letra", "mandala", "porta-copos", "quadro", "topo-bolo", "organizador"];

  function lerCSV(t) {
    const linhas = []; let linha = [], campo = "", aspas = false;
    for (let i = 0; i < t.length; i++) {
      const c = t[i];
      if (aspas) {
        if (c === '"') { if (t[i + 1] === '"') { campo += '"'; i++; } else aspas = false; }
        else campo += c;
      } else if (c === '"') aspas = true;
      else if (c === ",") { linha.push(campo); campo = ""; }
      else if (c === "\n" || c === "\r") {
        if (c === "\r" && t[i + 1] === "\n") i++;
        linha.push(campo); linhas.push(linha); linha = []; campo = "";
      } else campo += c;
    }
    if (campo !== "" || linha.length) { linha.push(campo); linhas.push(linha); }
    return linhas;
  }
  // aceita "49,90", "R$ 49,90", "49.9" e "1.234,56"
  function numero(v) {
    let s = String(v || "").replace(/[^\d,.]/g, "");
    if (!s) return NaN;
    if (s.includes(",")) s = s.replace(/\./g, "").replace(",", ".");
    else if (/^\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, "");
    return parseFloat(s);
  }
  const ehSim = v => /^(s|sim|x|1|true|verdadeiro)$/.test(semAcento(v));
  const ehNao = v => /^(n|nao|0|false|falso)$/.test(semAcento(v));
  // só fotos em https (links do Google Drive viram endereço de imagem) ou arquivos do próprio site
  function linkFoto(v) {
    const s = String(v || "").trim();
    if (!s) return "";
    const drive = s.match(/^https:\/\/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:export=\w+&)?id=)([\w-]{10,})/);
    if (drive) return `https://drive.google.com/thumbnail?id=${drive[1]}&sz=w1000`;
    if (/^https:\/\/[^\s"'<>]+$/i.test(s)) return s;
    if (/^[\w\-./]+\.(jpe?g|png|webp|gif|avif)$/i.test(s) && !s.includes("..") && !s.startsWith("/")) return s;
    return "";
  }

  function montarDaPlanilha(linhas) {
    const cab = (linhas.shift() || []).map(semAcento);
    const col = chave => cab.findIndex(chave);
    const ix = {
      ativo: col(h => h.startsWith("mostrar")),
      nome: col(h => h.startsWith("nome")),
      precoAntigo: col(h => h.startsWith("preco antigo")),
      preco: col(h => h.startsWith("preco") && !h.startsWith("preco antigo")),
      categoria: col(h => h.startsWith("categoria")),
      material: col(h => h.startsWith("material")),
      medidas: col(h => h.startsWith("medida")),
      descricao: col(h => h.startsWith("descri")),
      personalizavel: col(h => h.startsWith("personaliz")),
      destaque: col(h => h.startsWith("destaque")),
      foto: col(h => h.includes("foto")),
      desenho: col(h => h.startsWith("desenho"))
    };
    if (ix.nome < 0 || ix.preco < 0) return null;
    const pega = (l, k) => (ix[k] >= 0 ? String(l[ix[k]] || "").trim() : "");
    const conhecidas = CATEGORIAS.slice();
    const cats = [], ids = {}, prods = [];
    for (const l of linhas) {
      const nome = pega(l, "nome"), preco = numero(pega(l, "preco"));
      if (!nome || !(preco > 0) || ehNao(pega(l, "ativo"))) continue;
      const nomeCat = pega(l, "categoria") || "Outros";
      let cat = cats.find(c => semAcento(c.nome) === semAcento(nomeCat));
      if (!cat) {
        cat = conhecidas.find(c => semAcento(c.nome) === semAcento(nomeCat)) || { id: slug(nomeCat), nome: nomeCat };
        while (cats.some(c => c.id === cat.id)) cat = { id: cat.id + "-2", nome: cat.nome };
        cats.push(cat);
      }
      let id = slug(nome);
      if (ids[id]) { ids[id]++; id += "-" + ids[id]; } else ids[id] = 1;
      const antigo = numero(pega(l, "precoAntigo"));
      const desenho = semAcento(pega(l, "desenho"));
      const p = {
        id, nome, categoria: cat.id, preco: Math.round(preco * 100) / 100,
        material: pega(l, "material"), medidas: pega(l, "medidas"), descricao: pega(l, "descricao"),
        personalizavel: ehSim(pega(l, "personalizavel")), destaque: ehSim(pega(l, "destaque")),
        foto: linkFoto(pega(l, "foto")), desenho: DESENHOS.includes(desenho) ? desenho : "placa"
      };
      if (antigo > p.preco) p.precoAntigo = Math.round(antigo * 100) / 100;
      prods.push(p);
    }
    // categorias conhecidas na ordem de sempre; as novas vão no fim
    cats.sort((a, b) => {
      const ia = conhecidas.findIndex(c => c.id === a.id), ib = conhecidas.findIndex(c => c.id === b.id);
      return (ia < 0 ? 999 : ia) - (ib < 0 ? 999 : ib);
    });
    return { cats, prods };
  }

  async function carregarPlanilha() {
    if (!LOJA.planilhaId) return;
    const ctrl = new AbortController();
    const tempo = setTimeout(() => ctrl.abort(), 8000);
    try {
      const url = `https://docs.google.com/spreadsheets/d/${encodeURIComponent(LOJA.planilhaId)}/gviz/tq?tqx=out:csv&sheet=Produtos&headers=1`;
      const r = await fetch(url, { credentials: "omit", referrerPolicy: "no-referrer", cache: "no-store", signal: ctrl.signal });
      if (!r.ok) throw new Error("planilha " + r.status);
      const dados = montarDaPlanilha(lerCSV(await r.text()));
      if (!dados) throw new Error("planilha sem cabeçalho");
      CATEGORIAS.splice(0, CATEGORIAS.length, ...dados.cats);
      PRODUTOS.splice(0, PRODUTOS.length, ...dados.prods);
    } catch (e) {
      console.warn("Milla Laser: usando a lista do produtos.js (", e.message, ")");
    } finally { clearTimeout(tempo); }
  }

  function montarMenus() {
    $("#catNav").innerHTML = `<a href="#/todos" data-cat="todos">Todos</a>` + CATEGORIAS.map(c => `<a href="#/categoria/${esc(c.id)}" data-cat="${esc(c.id)}">${esc(c.nome)}</a>`).join("") + `<a href="#/sobre" data-cat="sobre">Como funciona</a>`;
    $("#footCats").innerHTML = CATEGORIAS.map(c => `<li><a href="#/categoria/${esc(c.id)}">${esc(c.nome)}</a></li>`).join("");
    $("#fCat").parentElement.hidden = !CATEGORIAS.length;
  }

  // ---------- início ----------
  $("#ano").textContent = new Date().getFullYear();
  const d = x => (x ? esc(x) : "a informar");
  $("#dadosEmpresa").innerHTML = `<p><strong>${esc(LOJA.nomeFantasia)}</strong> · Nome empresarial: ${d(LOJA.razaoSocial)} · CNPJ: ${d(LOJA.cnpj)} · Endereço: ${d(LOJA.endereco)} · E-mail: ${LOJA.email ? `<a href="mailto:${esc(LOJA.email)}">${esc(LOJA.email)}</a>` : "a informar"}${LOJA.whatsapp ? ` · WhatsApp: ${esc(LOJA.whatsapp)}` : ""}</p>`;
  if (!LOJA.ativa) $("#avisoTestes").hidden = false;
  // Botão do WhatsApp (igual aos outros sites): só aparece se o número estiver no config.js
  const zapNum = (LOJA.whatsapp || "").replace(/\D/g, "");
  if (zapNum) {
    const zap = $("#zap");
    zap.href = `https://wa.me/55${zapNum}?text=${encodeURIComponent(`Olá, ${LOJA.nomeFantasia}! Vim pelo site.`)}`;
    zap.setAttribute("aria-label", `Falar no WhatsApp: ${LOJA.whatsapp} (abre em nova aba)`);
    zap.hidden = false;
  }
  $("#searchForm").onsubmit = e => { e.preventDefault(); const q = $("#searchInput").value.trim(); location.hash = q ? "#/busca/" + encodeURIComponent(q) : "#/todos"; };
  contar();
  app.innerHTML = `<p class="carregando" role="status">Carregando produtos...</p>`;
  carregarPlanilha().then(() => {
    // só mostra categorias que têm produto
    const usadas = CATEGORIAS.filter(c => PRODUTOS.some(p => p.categoria === c.id));
    CATEGORIAS.splice(0, CATEGORIAS.length, ...usadas);
    carrinho = carrinho.filter(i => prod(i.id) && i.qtd > 0);
    salvar();
    montarMenus();
    window.addEventListener("hashchange", rota);
    rota();
  });
  const escolha = lerEscolha();
  if (!escolha) mostrarAviso(false);
  else if (escolha.analytics) carregarAnalytics();
})();
