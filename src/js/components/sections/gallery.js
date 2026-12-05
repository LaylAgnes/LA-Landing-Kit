
/**
 * LA Landing Kit
 * Componente reutilizável de galeria.
 *
 * Variações:
 * - grid
 * - masonry
 * - destaque
 */

function criarElemento(tag, classe, texto = '') {
  const elemento = document.createElement(tag);

  if (classe) elemento.className = classe;
  if (texto) elemento.textContent = texto;

  return elemento;
}

function criarImagem(item, indice) {
  const figura = criarElemento('figure', 'gallery__item');

  const imagem = document.createElement('img');

  imagem.src = item.imagem;
  imagem.alt = item.textoAlternativo || item.titulo || `Imagem ${indice + 1}`;
  imagem.loading = 'lazy';
  imagem.decoding = 'async';
  imagem.className = 'gallery__imagem';

  figura.appendChild(imagem);

  if (item.titulo || item.legenda) {
    const legenda = criarElemento('figcaption', 'gallery__legenda');

    if (item.titulo) {
      legenda.appendChild(
        criarElemento('strong', 'gallery__titulo', item.titulo)
      );
    }

    if (item.legenda) {
      legenda.appendChild(
        criarElemento('span', 'gallery__descricao', item.legenda)
      );
    }

    figura.appendChild(legenda);
  }

  return figura;
}

function criarCabecalho(configuracao) {
  const cabecalho = criarElemento('header', 'gallery__cabecalho');

  if (configuracao.etiqueta) {
    cabecalho.appendChild(
      criarElemento('span', 'gallery__etiqueta', configuracao.etiqueta)
    );
  }

  if (configuracao.titulo) {
    cabecalho.appendChild(
      criarElemento('h2', 'gallery__titulo-secao', configuracao.titulo)
    );
  }

  if (configuracao.descricao) {
    cabecalho.appendChild(
      criarElemento('p', 'gallery__descricao-secao', configuracao.descricao)
    );
  }

  return cabecalho;
}

function criarGrid(imagens, variacao) {
  const grade = criarElemento(
    'div',
    `gallery__grade gallery__grade--${variacao}`
  );

  imagens.forEach((item, indice) => {
    grade.appendChild(criarImagem(item, indice));
  });

  return grade;
}

function criarDestaque(imagens) {
  const destaque = criarElemento('div', 'gallery__destaque');

  if (!imagens.length) return destaque;

  const principal = criarElemento('div', 'gallery__principal');
  principal.appendChild(criarImagem(imagens[0], 0));

  const secundarias = criarElemento('div', 'gallery__secundarias');

  imagens.slice(1, 5).forEach((item, indice) => {
    secundarias.appendChild(criarImagem(item, indice + 1));
  });

  destaque.append(principal, secundarias);

  return destaque;
}

/**
 * Cria uma galeria de imagens configurável.
 */
export function criarGallery(configuracao = {}) {
  const variacao = configuracao.variacao || 'grid';

  const variacoesPermitidas = [
    'grid',
    'masonry',
    'destaque'
  ];

  if (!variacoesPermitidas.includes(variacao)) {
    console.warn(`Variação de Gallery inválida: ${variacao}`);

    return document.createElement('section');
  }

  const secao = criarElemento(
    'section',
    `gallery gallery--${variacao}`
  );

  if (configuracao.id) {
    secao.id = configuracao.id;
  }

  secao.setAttribute('aria-label', configuracao.ariaLabel || 'Galeria de imagens');

  const container = criarElemento('div', 'gallery__container');

  if (configuracao.titulo || configuracao.etiqueta || configuracao.descricao) {
    container.appendChild(criarCabecalho(configuracao));
  }

  const imagens = (configuracao.imagens || []).filter(
    (item) => item && typeof item.imagem === 'string' && item.imagem.trim()
  );

  if (variacao === 'destaque') {
    container.appendChild(criarDestaque(imagens));
  } else {
    container.appendChild(criarGrid(imagens, variacao));
  }

  secao.appendChild(container);

  return secao;
}
