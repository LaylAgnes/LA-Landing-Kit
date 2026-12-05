
/**
 * Componente de métricas
 * Exibe números e indicadores importantes do negócio.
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
  const cabecalho = criarElemento('div', 'stats__cabecalho');

  if (configuracao.etiqueta) {
    cabecalho.append(
      criarElemento('span', 'stats__etiqueta', configuracao.etiqueta)
    );
  }

  if (configuracao.titulo) {
    cabecalho.append(
      criarElemento('h2', 'stats__titulo', configuracao.titulo)
    );
  }

  if (configuracao.descricao) {
    cabecalho.append(
      criarElemento('p', 'stats__descricao', configuracao.descricao)
    );
  }

  return cabecalho;
}

function criarIcone(icone) {
  if (!icone) return null;

  const elemento = criarElemento('i', `bi ${icone}`);

  elemento.setAttribute('aria-hidden', 'true');

  return elemento;
}

function criarMetrica(metrica) {
  const item = criarElemento('article', 'stats__item');

  if (metrica.icone) {
    const icone = criarElemento('div', 'stats__icone');
    icone.append(criarIcone(metrica.icone));
    item.append(icone);
  }

  const valor = criarElemento('strong', 'stats__valor', metrica.valor ?? '0');
  item.append(valor);

  if (metrica.titulo) {
    item.append(
      criarElemento('h3', 'stats__nome', metrica.titulo)
    );
  }

  if (metrica.descricao) {
    item.append(
      criarElemento('p', 'stats__texto', metrica.descricao)
    );
  }

  return item;
}

function criarListaMetricas(metricas) {
  const lista = criarElemento('div', 'stats__lista');

  metricas.forEach((metrica) => {
    lista.append(criarMetrica(metrica));
  });

  return lista;
}

function criarCards(configuracao) {
  const secao = criarElemento('section', 'stats stats--cards');

  secao.append(criarCabecalho(configuracao));
  secao.append(criarListaMetricas(configuracao.metricas));

  return secao;
}

function criarFaixa(configuracao) {
  const secao = criarElemento('section', 'stats stats--faixa');

  secao.append(criarListaMetricas(configuracao.metricas));

  return secao;
}

function criarDestaque(configuracao) {
  const secao = criarElemento('section', 'stats stats--destaque');

  const destaque = configuracao.destaque;

  const conteudo = criarElemento('div', 'stats__principal');

  if (destaque.icone) {
    const icone = criarElemento('div', 'stats__icone');
    icone.append(criarIcone(destaque.icone));
    conteudo.append(icone);
  }

  conteudo.append(
    criarElemento('strong', 'stats__valor', destaque.valor ?? '0')
  );

  conteudo.append(
    criarElemento('h3', 'stats__nome', destaque.titulo)
  );

  if (destaque.descricao) {
    conteudo.append(
      criarElemento('p', 'stats__texto', destaque.descricao)
    );
  }

  secao.append(criarCabecalho(configuracao));
  secao.append(conteudo);

  if (configuracao.metricas?.length) {
    secao.append(criarListaMetricas(configuracao.metricas));
  }

  return secao;
}

/**
 * Cria uma seção de métricas.
 *
 * Variações:
 * - cards
 * - faixa
 * - destaque
 */
export function criarStats(configuracao = {}) {
  const variacao = configuracao.variacao || 'cards';

  let secao;

  switch (variacao) {
    case 'faixa':
      secao = criarFaixa(configuracao);
      break;

    case 'destaque':
      secao = criarDestaque(configuracao);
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
