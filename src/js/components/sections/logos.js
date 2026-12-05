
/**
 * Componente de logos e parceiros.
 * Exibe marcas, clientes e parceiros comerciais.
 */

function criarElemento(tag, classe, texto = '') {
  const elemento = document.createElement(tag);

  if (classe) {
    elemento.className = classe;
  }

  if (texto) {
    elemento.textContent = texto;
  }

  return elemento;
}

function criarCabecalho(configuracao) {
  const cabecalho = criarElemento('div', 'logos__cabecalho');

  if (configuracao.etiqueta) {
    cabecalho.append(
      criarElemento('span', 'logos__etiqueta', configuracao.etiqueta)
    );
  }

  if (configuracao.titulo) {
    cabecalho.append(
      criarElemento('h2', 'logos__titulo', configuracao.titulo)
    );
  }

  if (configuracao.descricao) {
    cabecalho.append(
      criarElemento('p', 'logos__descricao', configuracao.descricao)
    );
  }

  return cabecalho;
}

function criarImagem(marca) {
  const imagem = document.createElement('img');

  imagem.src = marca.imagem;
  imagem.alt = marca.textoAlternativo || marca.nome || 'Logotipo';
  imagem.loading = 'lazy';
  imagem.decoding = 'async';

  return imagem;
}

function criarMarca(marca) {
  const elemento = marca.href
    ? document.createElement('a')
    : document.createElement('div');

  elemento.className = 'logos__marca';

  if (marca.href) {
    elemento.href = marca.href;
    elemento.setAttribute('aria-label', marca.ariaLabel || marca.nome || 'Acessar site');

    if (marca.href.startsWith('http')) {
      elemento.target = '_blank';
      elemento.rel = 'noopener noreferrer';
    }
  }

  if (marca.imagem) {
    elemento.append(criarImagem(marca));
  } else {
    elemento.append(
      criarElemento('span', 'logos__nome', marca.nome || 'Marca')
    );
  }

  return elemento;
}

function criarListaMarcas(marcas) {
  const lista = criarElemento('div', 'logos__lista');

  marcas.forEach((marca) => {
    lista.append(criarMarca(marca));
  });

  return lista;
}

function criarGrade(configuracao) {
  const secao = criarElemento('section', 'logos logos--grade');

  secao.append(criarCabecalho(configuracao));
  secao.append(criarListaMarcas(configuracao.marcas));

  return secao;
}

function criarFaixa(configuracao) {
  const secao = criarElemento('section', 'logos logos--faixa');

  secao.append(criarCabecalho(configuracao));
  secao.append(criarListaMarcas(configuracao.marcas));

  return secao;
}

function criarDestaque(configuracao) {
  const secao = criarElemento('section', 'logos logos--destaque');

  secao.append(criarCabecalho(configuracao));

  const destaque = criarElemento('div', 'logos__principal');

  if (configuracao.marcaDestaque) {
    destaque.append(criarMarca(configuracao.marcaDestaque));
  }

  secao.append(destaque);

  if (configuracao.marcas?.length) {
    secao.append(criarListaMarcas(configuracao.marcas));
  }

  return secao;
}

/**
 * Cria uma seção de logotipos.
 *
 * Variações:
 * - grade
 * - faixa
 * - destaque
 */
export function criarLogos(configuracao = {}) {
  const variacao = configuracao.variacao || 'grade';

  let secao;

  switch (variacao) {
    case 'faixa':
      secao = criarFaixa(configuracao);
      break;

    case 'destaque':
      secao = criarDestaque(configuracao);
      break;

    case 'grade':
    default:
      secao = criarGrade(configuracao);
      break;
  }

  if (configuracao.id) {
    secao.id = configuracao.id;
  }

  if (configuracao.ariaLabel) {
    secao.setAttribute('aria-label', configuracao.ariaLabel);
  }

  return secao;
}
