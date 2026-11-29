// =========================================================
// PÁGINAS LEGAIS DA MILLA LASER
// Privacidade (LGPD), Termos de Uso, Cookies, Trocas e Reembolso,
// Acessibilidade. Os dados da empresa vêm do config.js.
// Texto escrito com base na legislação brasileira; recomenda-se a
// revisão de um advogado antes de a loja começar a vender.
// =========================================================

function paginaLegal(chave) {
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const v = x => (x ? esc(x) : `<span class="pendente">a informar</span>`);
  const L = LOJA;
  const contato = `${L.email ? `pelo e-mail <a href="mailto:${esc(L.email)}">${esc(L.email)}</a>` : `pelo e-mail ${v("")}`}${L.whatsapp ? ` ou pelo WhatsApp ${esc(L.whatsapp)}` : ""}`;
  const empresa = `<div class="dados-empresa">
      <p><strong>${esc(L.nomeFantasia)}</strong></p>
      <p>Nome empresarial: ${v(L.razaoSocial)}</p>
      <p>CNPJ: ${v(L.cnpj)}</p>
      <p>Endereço: ${v(L.endereco)}</p>
      <p>E-mail: ${v(L.email)}</p>
      ${L.whatsapp ? `<p>WhatsApp: ${esc(L.whatsapp)}</p>` : ""}
      ${L.horario ? `<p>Atendimento: ${esc(L.horario)}</p>` : ""}
    </div>`;
  const rev = `<p class="revisao">Última atualização: ${esc(L.revisaoLegal)}</p>`;
  const testes = L.ativa ? "" : `<div class="aviso-pag" role="note"><strong>Loja em fase de testes.</strong> Enquanto este aviso estiver aqui, os pedidos não são processados e os dados digitados no formulário de compra não são enviados nem guardados.</div>`;

  const paginas = {
    privacidade: {
      titulo: "Política de Privacidade",
      html: `${rev}${testes}
      <p>Esta política explica quais dados pessoais a ${esc(L.nomeFantasia)} trata, por que trata e quais são os seus direitos, de acordo com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018, a "LGPD").</p>

      <h2>1. Quem é o responsável pelos seus dados</h2>
      <p>O controlador dos dados é:</p>
      ${empresa}
      <p>Para qualquer assunto sobre seus dados pessoais, fale conosco ${contato}. Esse é o nosso canal de atendimento ao titular de dados.</p>

      <h2>2. Quais dados coletamos</h2>
      <p>Coletamos só o necessário para atender o seu pedido:</p>
      <ul>
        <li><strong>No formulário de compra:</strong> nome, WhatsApp, e-mail (opcional), endereço de entrega (só quando houver entrega) e as observações que você escrever.</li>
        <li><strong>Na personalização da peça:</strong> o texto que você pede para gravar (por exemplo, um nome ou uma data) e a arte que você enviar.</li>
        <li><strong>No pagamento (quando estiver disponível):</strong> os dados do pagamento são digitados diretamente no ambiente da empresa de pagamento. Não recebemos nem guardamos o número do seu cartão.</li>
      </ul>
      <p>Não pedimos CPF, data de nascimento ou outros dados que não sejam necessários. Se a emissão de nota fiscal exigir CPF ou CNPJ, ele será pedido só nesse momento e só para esse fim.</p>
      <p><strong>Navegação:</strong> o site não usa ferramentas de estatística, rastreamento ou publicidade. O carrinho fica guardado apenas no seu próprio navegador (veja a <a href="#/cookies">Política de Cookies</a>).</p>

      <h2>3. Para que usamos e com qual base legal</h2>
      <ul>
        <li><strong>Produzir, entregar e dar suporte ao seu pedido</strong>, incluindo combinar a arte, o pagamento e a entrega: execução de contrato (art. 7º, V, da LGPD).</li>
        <li><strong>Emitir nota fiscal e guardar registros exigidos por lei:</strong> cumprimento de obrigação legal (art. 7º, II).</li>
        <li><strong>Defender nossos direitos</strong> em caso de reclamação ou processo: exercício regular de direitos (art. 7º, VI).</li>
      </ul>
      <p>Não usamos seus dados para enviar propaganda, não vendemos e não alugamos seus dados.</p>

      <h2>4. Com quem compartilhamos</h2>
      <ul>
        <li><strong>Hospedagem do site:</strong> o site fica hospedado no GitHub Pages (GitHub, Inc., Estados Unidos). Como acontece com qualquer site, o servidor da hospedagem recebe o endereço IP e dados técnicos do navegador de quem acessa, para entregar as páginas e manter a segurança. O site não envia a essa empresa os dados do formulário.</li>
        <li><strong>Catálogo de produtos:</strong> a lista de produtos e preços fica numa planilha do Google Planilhas (Google LLC, Estados Unidos), que o site lê a cada visita. Para isso, o seu navegador busca a lista no Google, que recebe o endereço IP e dados técnicos do navegador. O site faz essa busca sem enviar cookies e sem informar de qual página você veio, e nunca envia ao Google os dados do formulário ou do carrinho.</li>
        <li><strong>Fotos dos produtos:</strong> algumas fotos podem ser carregadas de serviços de armazenamento de imagens (como o Google Drive). Ao abrir a foto, o serviço recebe o endereço IP e dados técnicos do navegador, como em qualquer imagem da internet, e pode usar cookies próprios conforme a política dele. O site não informa a esses serviços de qual página você veio.</li>
        <li><strong>Empresa de pagamento</strong> (quando o pagamento online estiver ligado), apenas para processar o pagamento.</li>
        <li><strong>Transportadora ou serviço de entrega</strong>, apenas nome, telefone e endereço, quando houver envio.</li>
        <li><strong>Contabilidade e autoridades públicas</strong>, quando a lei exigir.</li>
      </ul>
      <p><strong>WhatsApp:</strong> o botão de WhatsApp do site é apenas um link. Nada é enviado ao WhatsApp enquanto você navega. Se você clicar e conversar conosco por lá, a conversa também segue as regras de privacidade do WhatsApp (Meta).</p>

      <h2>5. Transferência internacional</h2>
      <p>Por causa da hospedagem no GitHub e do catálogo no Google Planilhas, dados técnicos de acesso (como o endereço IP) podem ser tratados nos Estados Unidos. Essa transferência é feita nas hipóteses permitidas pelo art. 33 da LGPD.</p>

      <h2>6. Por quanto tempo guardamos</h2>
      <ul>
        <li>Dados do pedido: pelo tempo do atendimento e, depois, por até 5 anos, prazo das obrigações fiscais e do prazo para reclamações previsto no Código de Defesa do Consumidor (art. 27).</li>
        <li>Arte e texto da personalização: até a entrega e o fim do prazo de troca. Depois disso, apagamos, a não ser que você peça para guardarmos para pedidos futuros.</li>
        <li>Carrinho: fica só no seu navegador, até você esvaziar o carrinho ou limpar os dados do site.</li>
      </ul>

      <h2>7. Seus direitos</h2>
      <p>Pelo art. 18 da LGPD, você pode pedir a qualquer momento:</p>
      <ul>
        <li>a confirmação de que tratamos seus dados e o acesso a eles;</li>
        <li>a correção de dados incompletos, inexatos ou desatualizados;</li>
        <li>a anonimização, o bloqueio ou a eliminação de dados desnecessários ou tratados em desconformidade com a lei;</li>
        <li>a portabilidade dos dados;</li>
        <li>a eliminação dos dados, ressalvados os casos em que a lei manda guardar;</li>
        <li>informações sobre com quem compartilhamos seus dados.</li>
      </ul>
      <p>Para exercer seus direitos, fale conosco ${contato}. Respondemos em até 15 dias. Você também pode reclamar à Autoridade Nacional de Proteção de Dados (ANPD), pelo site <a href="https://www.gov.br/anpd" rel="noopener noreferrer" target="_blank">gov.br/anpd<span class="sr-only"> (abre em nova aba)</span></a>.</p>

      <h2>8. Segurança</h2>
      <p>O site usa conexão segura (HTTPS). Os dados do pedido são acessados só por quem precisa deles para atender você. Nenhum sistema é 100% seguro, mas, se acontecer um incidente que possa trazer risco a você, avisaremos você e a ANPD, como manda a lei.</p>

      <h2>9. Crianças e adolescentes</h2>
      <p>A loja é voltada a maiores de 18 anos. Compras para crianças devem ser feitas pelos pais ou responsáveis. Se o texto da personalização tiver o nome de uma criança (por exemplo, num topo de bolo), ele é usado só para produzir a peça.</p>

      <h2>10. Mudanças nesta política</h2>
      <p>Podemos atualizar esta política. A data da última atualização fica no topo da página. Mudanças importantes serão destacadas no site.</p>`
    },

    termos: {
      titulo: "Termos de Uso",
      html: `${rev}${testes}
      <p>Estes termos explicam as regras de uso do site e de compra na loja ${esc(L.nomeFantasia)}. Eles não tiram nenhum direito garantido pelo Código de Defesa do Consumidor (Lei nº 8.078/1990): se alguma regra daqui entrar em conflito com a lei, vale a lei.</p>

      <h2>1. Quem somos</h2>
      ${empresa}

      <h2>2. Sobre os produtos</h2>
      <ul>
        <li>As peças são feitas sob encomenda, com corte e gravação a laser em MDF, compensado e outros materiais.</li>
        <li>As imagens dos produtos (desenhos ou fotos) servem para mostrar o modelo. A peça real pode ter pequenas diferenças.</li>
        <li>Madeira, MDF e compensado têm variações naturais de cor, veios e tonalidade, e a gravação a laser pode escurecer de forma diferente em cada chapa. Isso é próprio do material e não é defeito.</li>
        <li>As medidas informadas são aproximadas, com pequena variação de corte.</li>
      </ul>

      <h2>3. Personalização e arte enviada por você</h2>
      <ul>
        <li>Antes de produzir, mostramos a prévia da arte para você aprovar. A produção só começa depois da sua aprovação.</li>
        <li>Confira com atenção nomes, datas e a ortografia na prévia. Erros que estavam no texto que você aprovou não são considerados defeito de fabricação.</li>
        <li>Ao enviar um texto, logotipo, foto ou desenho, você declara que tem o direito de usá-lo. Não produzimos peças com marcas, personagens, logotipos ou obras de terceiros sem autorização do dono dos direitos.</li>
        <li>Podemos recusar pedidos com conteúdo ofensivo, discriminatório, ilegal ou que viole direitos de outras pessoas. Nesse caso, devolvemos integralmente qualquer valor pago.</li>
        <li>Sua arte é usada só para produzir o seu pedido. Não divulgamos fotos da sua peça personalizada (por exemplo, nas redes sociais) sem a sua autorização.</li>
      </ul>

      <h2>4. Preços e pagamento</h2>
      <ul>
        <li>Os preços estão em reais (R$). O valor que vale é o mostrado no momento em que você finaliza o pedido.</li>
        <li>O frete e o prazo de entrega são informados antes do pagamento.</li>
        <li>Se houver um erro evidente de preço ou de cadastro de um produto, entraremos em contato antes de produzir. Você poderá escolher entre seguir com o preço correto ou cancelar o pedido, com devolução integral do que tiver pago.</li>
      </ul>

      <h2>5. Prazo de produção e entrega</h2>
      <p>O prazo de produção começa depois da confirmação do pagamento e da aprovação da arte. O prazo e a forma de entrega são combinados e informados antes do pagamento. Se houver atraso, avisaremos você e você poderá cancelar o pedido, com devolução integral do valor pago.</p>

      <h2>6. Desistência, trocas e reembolso</h2>
      <p>As regras completas estão na página <a href="#/trocas">Trocas, Devoluções e Reembolso</a>.</p>

      <h2>7. Propriedade intelectual</h2>
      <p>A marca, o logotipo, os textos e as ilustrações deste site pertencem à ${esc(L.nomeFantasia)} e não podem ser copiados sem autorização. As artes enviadas pelos clientes continuam sendo dos próprios clientes (ou de quem tem os direitos sobre elas).</p>

      <h2>8. Uso do site</h2>
      <p>Não é permitido usar o site para fins ilegais, tentar invadir ou prejudicar o funcionamento do site, nem fazer pedidos em nome de outra pessoa sem autorização.</p>

      <h2>9. Privacidade</h2>
      <p>O uso dos seus dados segue a <a href="#/privacidade">Política de Privacidade</a> e a <a href="#/cookies">Política de Cookies</a>.</p>

      <h2>10. Atendimento</h2>
      <p>Para dúvidas, reclamações ou cancelamento, fale conosco ${contato}.</p>

      <h2>11. Lei aplicável e foro</h2>
      <p>Estes termos seguem as leis do Brasil, em especial o Código de Defesa do Consumidor, o Decreto nº 7.962/2013 (comércio eletrônico), o Marco Civil da Internet (Lei nº 12.965/2014) e a LGPD. Se você for consumidor, pode entrar com ação no foro do seu próprio domicílio (art. 101 do CDC).</p>`
    },

    cookies: {
      titulo: "Política de Cookies",
      html: `${rev}
      <p>Cookies e tecnologias parecidas (como o armazenamento local do navegador) são pequenos dados que um site guarda no seu aparelho.</p>

      <h2>O que este site usa</h2>
      <p>Usamos <strong>somente armazenamento essencial</strong>, necessário para o site funcionar. Ele fica apenas no seu navegador e não é enviado para nós nem para ninguém.</p>
      <div class="tabela-wrap">
      <table class="tabela">
        <caption class="sr-only">Armazenamento usado pelo site</caption>
        <thead><tr><th scope="col">Nome</th><th scope="col">Para que serve</th><th scope="col">Tipo</th><th scope="col">Duração</th></tr></thead>
        <tbody>
          <tr><td><code>millaCarrinho</code></td><td>Guarda os produtos que você colocou no carrinho.</td><td>Essencial</td><td>Até você esvaziar o carrinho ou limpar os dados do site</td></tr>
          <tr><td><code>millaCookies</code></td><td>Lembra que você já viu o aviso de cookies (e a sua escolha, se houver).</td><td>Essencial</td><td>12 meses</td></tr>
        </tbody>
      </table>
      </div>

      <h2>O que este site NÃO usa</h2>
      <ul>
        <li>Nenhuma ferramenta de estatística de visitas (analytics).</li>
        <li>Nenhum cookie de publicidade, de redes sociais ou de rastreamento.</li>
        <li>Nenhum conteúdo de terceiros embutido (vídeos, mapas, fontes ou botões de redes sociais carregados de outros sites). O botão de WhatsApp é um link simples: só abre o WhatsApp se você clicar.</li>
        <li>A lista de produtos é lida de uma planilha do Google sem enviar cookies. Se alguma foto de produto vier de um serviço de imagens (como o Google Drive), esse serviço pode usar cookies próprios, conforme a política de privacidade dele. Você pode bloquear cookies de terceiros nas configurações do navegador sem prejudicar a loja.</li>
      </ul>
      <p>A hospedagem (GitHub Pages) recebe o endereço IP de quem acessa para entregar as páginas, como acontece em qualquer site, mas não coloca cookies no seu navegador por meio deste site. Veja a <a href="#/privacidade">Política de Privacidade</a>.</p>

      <h2>Se isso mudar</h2>
      <p>Se um dia usarmos estatísticas de visitas ou outro recurso não essencial, ele só será ativado depois que você clicar em "Aceitar" no aviso de cookies. Recusar será tão fácil quanto aceitar, e esta página será atualizada antes.</p>

      <h2>Como controlar</h2>
      <p>Você pode rever o aviso a qualquer momento:</p>
      <p><button type="button" class="btn btn-borda" data-abrir-cookies>Rever aviso de cookies</button></p>
      <p>Também é possível apagar os dados deste site nas configurações do seu navegador. Se fizer isso, o carrinho será esvaziado.</p>`
    },

    trocas: {
      titulo: "Trocas, Devoluções e Reembolso",
      html: `${rev}${testes}
      <p>Esta página explica os seus direitos de desistência, troca e reembolso, de acordo com o Código de Defesa do Consumidor (CDC) e o Decreto nº 7.962/2013.</p>

      <h2>1. Direito de arrependimento (7 dias)</h2>
      <p>Nas compras feitas pela internet, você pode desistir da compra em até <strong>7 dias corridos</strong> a partir do recebimento do produto, sem precisar explicar o motivo (art. 49 do CDC).</p>
      <ul>
        <li>Para desistir, fale conosco ${contato}. Vamos confirmar na hora que recebemos o seu pedido de desistência.</li>
        <li>Devolvemos <strong>todo o valor pago, incluindo o frete</strong>.</li>
        <li>O custo de devolução do produto é por nossa conta. Combinamos com você a forma de envio.</li>
        <li>Se o pagamento foi no cartão, avisamos a operadora na hora para que a cobrança não seja lançada ou seja estornada. Se foi por Pix ou transferência, devolvemos o valor na mesma conta de origem.</li>
      </ul>
      <p>Peças personalizadas só são produzidas depois que você aprova a arte. Por isso, confira a prévia com cuidado antes de aprovar.</p>

      <h2>2. Produto com defeito</h2>
      <p>Se a peça chegar quebrada, com defeito de fabricação ou diferente do que foi combinado e aprovado, avise-nos em até <strong>90 dias</strong> a partir do recebimento. Se o defeito não podia ser percebido na entrega (defeito oculto), os 90 dias contam a partir de quando ele aparecer (art. 26 do CDC). Para ajudar, envie fotos do problema.</p>
      <p>Vamos resolver em até 30 dias, refazendo ou consertando a peça. Se não resolvermos nesse prazo, você escolhe entre (art. 18 do CDC):</p>
      <ul>
        <li>a troca por outra peça igual, em perfeitas condições;</li>
        <li>a devolução imediata do valor pago, corrigido;</li>
        <li>um abatimento proporcional no preço.</li>
      </ul>

      <h2>3. O que não é defeito</h2>
      <ul>
        <li>Variações naturais de cor, veios e tonalidade do MDF, do compensado ou da madeira.</li>
        <li>Pequena variação de medida própria do corte.</li>
        <li>Erros de texto ou de arte que estavam na prévia aprovada por você.</li>
        <li>Danos causados por mau uso, umidade, água ou quedas depois da entrega.</li>
      </ul>

      <h2>4. Pedido atrasado ou cancelado por nós</h2>
      <p>Se não conseguirmos produzir ou entregar no prazo combinado, ou se recusarmos uma personalização (veja os <a href="#/termos">Termos de Uso</a>), você pode cancelar e receber de volta todo o valor pago.</p>

      <h2>5. Como pedir</h2>
      <p>Fale conosco ${contato}, informando o seu nome e o pedido. Responderemos o mais rápido possível.</p>
      ${empresa}`
    },

    acessibilidade: {
      titulo: "Acessibilidade",
      html: `${rev}
      <p>Queremos que todas as pessoas consigam usar a loja, incluindo pessoas com deficiência, de acordo com a Lei Brasileira de Inclusão (Lei nº 13.146/2015). O site foi feito seguindo as diretrizes de acessibilidade WCAG 2.1, nível AA.</p>
      <h2>O que fizemos</h2>
      <ul>
        <li>Todo o site pode ser usado só com o teclado (Tab, Shift+Tab e Enter), com destaque visível no item selecionado.</li>
        <li>Link "Pular para o conteúdo" no início da página.</li>
        <li>Imagens com texto alternativo; ilustrações decorativas são ignoradas pelos leitores de tela.</li>
        <li>Cores com contraste suficiente para leitura.</li>
        <li>Campos de formulário com rótulos claros e indicação do que é obrigatório.</li>
        <li>Botões com nomes claros (por exemplo, "Adicionar ao carrinho" e "Remover do carrinho").</li>
        <li>O site funciona com zoom de até 200% e em telas de celular.</li>
        <li>Respeitamos a configuração de "reduzir movimento" do seu aparelho.</li>
      </ul>
      <h2>Encontrou alguma dificuldade?</h2>
      <p>Fale conosco ${contato}. Vamos ajudar você a concluir a compra e corrigir o problema.</p>`
    }
  };
  return paginas[chave];
}
