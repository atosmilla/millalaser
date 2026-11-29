// =========================================================
// CATÁLOGO DA MILLA LASER (RESERVA)
// Os produtos agora vêm da planilha do Google (veja planilhaId no config.js).
// Esta lista só aparece se a planilha não carregar.
// Para lançar um produto novo, copie um bloco { ... } e mude os dados.
// "foto": coloque o nome do arquivo da foto (ex.: "fotos/porta-chaves.jpg").
//         Deixe vazio ("") para usar o desenho automático.
// "desenho": tipo do desenho automático: placa, caixa, chaveiro, letra,
//            mandala, porta-copos, quadro, topo-bolo, organizador
// Os preços abaixo são de EXEMPLO. Trocar pelos preços reais.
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

const PRODUTOS = [
  {
    id: "placa-porta-nome",
    nome: "Placa de porta com nome gravado",
    categoria: "personalizados",
    material: "MDF 6 mm",
    preco: 49.90,
    destaque: true,
    personalizavel: true,
    desenho: "placa",
    foto: "",
    descricao: "Placa para porta de quarto, escritório ou consultório, com nome ou frase gravados a laser. Acabamento cru ou pintado.",
    medidas: "30 x 12 cm"
  },
  {
    id: "chaveiro-personalizado",
    nome: "Chaveiro personalizado (kit com 10)",
    categoria: "personalizados",
    material: "MDF 3 mm",
    preco: 35.00,
    destaque: true,
    personalizavel: true,
    desenho: "chaveiro",
    foto: "",
    descricao: "Chaveiros cortados e gravados a laser com nome, logotipo ou data. Ótimo para lembrancinhas e brindes.",
    medidas: "5 x 5 cm cada"
  },
  {
    id: "caixa-presente",
    nome: "Caixa para presente com tampa gravada",
    categoria: "personalizados",
    material: "MDF 3 mm",
    preco: 64.90,
    destaque: true,
    personalizavel: true,
    desenho: "caixa",
    foto: "",
    descricao: "Caixa montada com encaixes cortados a laser e tampa com gravação personalizada. Ideal para kits de presente.",
    medidas: "20 x 15 x 8 cm"
  },
  {
    id: "letra-decorativa",
    nome: "Letra decorativa 3D",
    categoria: "decoracao",
    material: "MDF 15 mm",
    preco: 29.90,
    destaque: false,
    personalizavel: true,
    desenho: "letra",
    foto: "",
    descricao: "Letras em MDF grosso para montar nomes em quartos, festas e vitrines. Escolha a letra no campo de personalização.",
    medidas: "20 cm de altura"
  },
  {
    id: "mandala-parede",
    nome: "Mandala vazada para parede",
    categoria: "decoracao",
    material: "MDF 3 mm",
    preco: 79.90,
    destaque: true,
    personalizavel: false,
    desenho: "mandala",
    foto: "",
    descricao: "Mandala com recortes finos feitos a laser. Fica linda em cru, preta ou dourada.",
    medidas: "50 cm de diâmetro"
  },
  {
    id: "quadro-frase",
    nome: "Quadro com frase gravada",
    categoria: "decoracao",
    material: "Compensado 4 mm",
    preco: 54.90,
    destaque: false,
    personalizavel: true,
    desenho: "quadro",
    foto: "",
    descricao: "Quadro em compensado com a frase que você quiser gravada a laser. Pronto para pendurar.",
    medidas: "30 x 40 cm"
  },
  {
    id: "porta-copos",
    nome: "Porta-copos gravado (jogo com 6)",
    categoria: "organizacao",
    material: "MDF 3 mm",
    preco: 39.90,
    destaque: true,
    personalizavel: true,
    desenho: "porta-copos",
    foto: "",
    descricao: "Jogo de porta-copos com gravação de monograma, logotipo ou desenho. Com suporte.",
    medidas: "10 cm de diâmetro"
  },
  {
    id: "organizador-mesa",
    nome: "Organizador de mesa",
    categoria: "organizacao",
    material: "MDF 6 mm",
    preco: 69.90,
    destaque: false,
    personalizavel: true,
    desenho: "organizador",
    foto: "",
    descricao: "Organizador com divisórias para canetas, celular e papéis. Pode levar nome ou logotipo gravado.",
    medidas: "25 x 12 x 10 cm"
  },
  {
    id: "topo-de-bolo",
    nome: "Topo de bolo personalizado",
    categoria: "festas",
    material: "MDF 3 mm",
    preco: 24.90,
    destaque: true,
    personalizavel: true,
    desenho: "topo-bolo",
    foto: "",
    descricao: "Topo de bolo com nome e idade, cortado a laser. Pode ser pintado na cor da festa.",
    medidas: "15 cm de largura"
  },
  {
    id: "lembrancinha-festa",
    nome: "Lembrancinha de festa (kit com 20)",
    categoria: "festas",
    material: "MDF 3 mm",
    preco: 89.90,
    destaque: false,
    personalizavel: true,
    desenho: "chaveiro",
    foto: "",
    descricao: "Lembrancinhas com o tema e o nome do aniversariante. Combinamos o desenho antes de produzir. Personagens e marcas de terceiros só com licença do dono dos direitos.",
    medidas: "6 x 6 cm cada"
  },
  {
    id: "placa-empresa",
    nome: "Placa com logotipo da empresa",
    categoria: "empresas",
    material: "MDF 6 mm",
    preco: 149.90,
    destaque: true,
    personalizavel: true,
    desenho: "placa",
    foto: "",
    descricao: "Placa para recepção, fachada interna ou balcão, com o logotipo da sua empresa cortado ou gravado a laser.",
    medidas: "60 x 30 cm"
  },
  {
    id: "display-qrcode",
    nome: "Display de mesa com QR Code",
    categoria: "empresas",
    material: "MDF 3 mm",
    preco: 32.90,
    destaque: false,
    personalizavel: true,
    desenho: "quadro",
    foto: "",
    descricao: "Display de mesa com QR Code gravado (cardápio, Pix, Instagram). Muito usado em restaurantes e lojas.",
    medidas: "10 x 15 cm"
  },
  {
    id: "chapa-mdf-3mm",
    nome: "Chapa de MDF cru 3 mm",
    categoria: "chapas",
    material: "MDF 3 mm",
    preco: 18.90,
    destaque: false,
    personalizavel: false,
    desenho: "placa",
    foto: "",
    descricao: "Chapa de MDF cru cortada na medida, pronta para artesanato e projetos a laser.",
    medidas: "60 x 40 cm"
  },
  {
    id: "chapa-compensado",
    nome: "Chapa de compensado 4 mm",
    categoria: "chapas",
    material: "Compensado 4 mm",
    preco: 24.90,
    destaque: false,
    personalizavel: false,
    desenho: "quadro",
    foto: "",
    descricao: "Chapa de compensado cortada na medida, com boa resistência e acabamento natural.",
    medidas: "60 x 40 cm"
  }
];
