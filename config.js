// =========================================================
// DADOS DA EMPRESA E CONFIGURAÇÕES DA LOJA
// Preencha os campos vazios com os dados REAIS da Milla Laser.
// Campo vazio aparece no site como "a informar".
// A lei (Decreto 7.962/2013) exige nome empresarial, CNPJ (ou CPF),
// endereço físico e um contato eletrônico visíveis antes de vender.
// =========================================================

const LOJA = {
  // false = loja em testes: mostra o aviso no topo e o pedido NÃO é enviado.
  // Só mude para true quando o pagamento e o envio de pedidos estiverem ligados.
  ativa: false,

  nomeFantasia: "Milla Laser",
  razaoSocial: "",      // ex.: "Fulano de Tal Comércio Ltda" ou nome do MEI
  cnpj: "",             // ex.: "00.000.000/0001-00"
  endereco: "",         // endereço físico completo, com cidade, UF e CEP
  email: "",            // e-mail de atendimento (também usado para pedidos de privacidade)
  whatsapp: "(47) 99185-1655", // aparece no rodapé, nas páginas legais e no botão verde do canto
  horario: "",          // ex.: "Segunda a sexta, das 8h às 18h"

  // Planilha do Google com os produtos (aba "Produtos"). A cliente edita lá
  // e o site mostra sozinho. Vazio = usa a lista do produtos.js.
  // A planilha precisa estar compartilhada como "qualquer pessoa com o link: leitor".
  planilhaId: "17FuRXX6P1-Cd2Cj1uN0jRxjxMrdpmF7vtaGWf9fD3ss",

  // Data da última revisão das páginas legais (atualize quando mudar o texto)
  revisaoLegal: "29 de novembro de 2026",

  // Estatísticas de visitas (analytics). Vazio = nenhum rastreamento.
  // Se um dia colocar, informe o endereço do script aqui: ele SÓ carrega
  // depois que o visitante clicar em "Aceitar" no aviso de cookies.
  // Também é preciso citar a ferramenta na Política de Privacidade e de Cookies.
  analyticsScript: ""
};
