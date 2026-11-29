// =========================================================
// CATÁLOGO DA MILLA LASER (RESERVA)
// Os produtos agora vêm da planilha do Google (veja planilhaId no config.js).
// Esta lista só aparece se a planilha não carregar.
// Para lançar um produto novo, copie um bloco { ... } e mude os dados.
// "foto": coloque o nome do arquivo da foto (ex.: "fotos/porta-chaves.jpg").
//         Deixe vazio ("") para usar o desenho automático.
// "desenho": tipo do desenho automático: placa, caixa, chaveiro, letra,
//            mandala, porta-copos, quadro, topo-bolo, organizador
// "precoAntigo" (opcional): mostra "de R$ X por R$ Y". SÓ use se o produto
//    foi realmente vendido pelo preço antigo antes. Preço "de" inventado é
//    propaganda enganosa (art. 37 do CDC). Sem precoAntigo, não aparece desconto.
// Fotos: use só fotos tiradas pela própria Milla Laser (ou com autorização).
//    Não use fotos do Google, Pinterest ou de outras lojas.
// =========================================================

const CATEGORIAS = [
  { id: "decoracao",     nome: "Decoração" },
  { id: "personalizados", nome: "Personalizados" },
  { id: "festas",        nome: "Festas e eventos" },
  { id: "organizacao",   nome: "Organização" },
  { id: "empresas",      nome: "Para empresas" },
  { id: "chapas",        nome: "Chapas e materiais" }
];

// Lista vazia de propósito (2026-11-29): os produtos reais são cadastrados
// pela cliente na planilha do Google. Exemplo de bloco, se precisar:
// { id: "placa-porta", nome: "Placa de porta", categoria: "personalizados",
//   material: "MDF 6 mm", preco: 49.90, destaque: true, personalizavel: true,
//   desenho: "placa", foto: "", descricao: "...", medidas: "30 x 12 cm" }
const PRODUTOS = [];
