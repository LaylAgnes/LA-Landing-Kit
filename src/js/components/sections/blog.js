
/**
 * Componente Blog / Artigos.
 * Exibe publicações, notícias e conteúdos.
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
  const cabecalho = criarElemento('div', 'blog__cabecalho');

  if (configuracao.etiqueta) {
    cabecalho.append(
      criarElemento('span', 'blog__etiqueta', configuracao.etiqueta)
    );
  }

  if (configuracao.titulo) {
    cabecalho.append(
      criarElemento('h2', 'blog__titulo', configuracao.titulo)
    );
  }

  if (configuracao.descricao) {
    cabecalho.append(
      criarElemento('p', 'blog__descricao', configuracao.descricao)
    );
  }

  return cabecalho;
}

function criarImagem(artigo) {
  if (!artigo.imagem) return null;

  const imagem = document.createElement('img');

  imagem.src = artigo.imagem;
  imagem.alt = artigo.textoAlternativo || artigo.titulo || 'Imagem do artigo';
  imagem.loading = 'lazy';
  imagem.decoding = 'async';

  return imagem;
}

function criarLink(artigo) {
  if (!artigo.href) return null;

  const link = criarElemento(
    'a',
    'blog__link',
    artigo.textoLink || 'Ler artigo'
  );

  link.href = artigo.href;

  if (artigo.href.startsWith('http')) {
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  }

  link.setAttribute(
    'aria-label',
    `Ler artigo: ${artigo.titulo || 'Saiba mais'}`
  );

  return link;
}

function criarConteudo(artigo) {
  const conteudo = criarElemento('div', 'blog__conteudo');

  if (artigo.categoria) {
    conteudo.append(
      criarElemento('span', 'blog__categoria', artigo.categoria)
    );
  }

  if (artigo.data) {
    const data = criarElemento('time', 'blog__data', artigo.data);

    if (artigo.dataISO) {
      data.dateTime = artigo.dataISO;
    }

    conteudo.append(data);
  }

  conteudo.append(
    criarElemento('h3', 'blog__artigo-titulo', artigo.titulo || 'Título do artigo')
  );

  if (artigo.resumo) {
    conteudo.append(
      criarElemento('p', 'blog__resumo', artigo.resumo)
    );
  }

  const link = criarLink(artigo);

  if (link) {
    conteudo.append(link);
  }

  return conteudo;
}

function criarCard(artigo) {
  const card = criarElemento('article', 'blog__card');

  const imagem = criarImagem(artigo);

  if (imagem) {
    const wrapper = criarElemento('div', 'blog__imagem');

    wrapper.append(imagem);
    card.append(wrapper);
  }

  card.append(criarConteudo(artigo));

  return card;
}

function criarListaArtigos(artigos) {
  const lista = criarElemento('div', 'blog__lista');

  artigos.forEach((artigo) => {
    lista.append(criarCard(artigo));
  });

  return lista;
}

function criarCards(configuracao) {
  const secao = criarElemento('section', 'blog blog--cards');

  secao.append(criarCabecalho(configuracao));
  secao.append(criarListaArtigos(configuracao.artigos || []));

  return secao;
}

function criarDestaque(configuracao) {
  const secao = criarElemento('section', 'blog blog--destaque');

  secao.append(criarCabecalho(configuracao));

  if (configuracao.artigoDestaque) {
    const destaque = criarElemento('div', 'blog__principal');

    destaque.append(criarCard(configuracao.artigoDestaque));
    secao.append(destaque);
  }

  if (configuracao.artigos?.length) {
    secao.append(criarListaArtigos(configuracao.artigos));
  }

  return secao;
}

function criarLista(configuracao) {
  const secao = criarElemento('section', 'blog blog--lista');

  secao.append(criarCabecalho(configuracao));
  secao.append(criarListaArtigos(configuracao.artigos || []));

  return secao;
}

/**
 * Cria uma seção de artigos.
 *
 * Variações:
 * - cards
 * - destaque
 * - lista
 */
export function criarBlog(configuracao = {}) {
  const variacao = configuracao.variacao || 'cards';

  let secao;

  switch (variacao) {
    case 'destaque':
      secao = criarDestaque(configuracao);
      break;

    case 'lista':
      secao = criarLista(configuracao);
      break;

    case 'cards':
    default:
      secao = criarCards(configuracao);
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
