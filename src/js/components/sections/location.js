
/**
 * Componente Location / Localização.
 * Apresenta endereço, mapa e informações de atendimento.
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
  const cabecalho = criarElemento('div', 'location__cabecalho');

  if (configuracao.etiqueta) {
    cabecalho.append(
      criarElemento('span', 'location__etiqueta', configuracao.etiqueta)
    );
  }

  if (configuracao.titulo) {
    cabecalho.append(
      criarElemento('h2', 'location__titulo', configuracao.titulo)
    );
  }

  if (configuracao.descricao) {
    cabecalho.append(
      criarElemento('p', 'location__descricao', configuracao.descricao)
    );
  }

  return cabecalho;
}

function criarLink(texto, href, classe = 'location__link') {
  if (!href) return null;

  const link = criarElemento('a', classe, texto);

  link.href = href;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';

  return link;
}

function criarMapa(configuracao) {
  const mapa = configuracao.mapa;

  if (!mapa?.src) return null;

  const container = criarElemento('div', 'location__mapa');

  const iframe = document.createElement('iframe');

  iframe.src = mapa.src;
  iframe.title = mapa.titulo || 'Mapa com a localização do estabelecimento';
  iframe.loading = 'lazy';
  iframe.referrerPolicy = 'strict-origin-when-cross-origin';

  iframe.setAttribute('allowfullscreen', '');
  iframe.setAttribute('aria-label', iframe.title);

  container.append(iframe);

  return container;
}

function criarInformacao(icone, titulo, valor) {
  if (!valor) return null;

  const item = criarElemento('div', 'location__informacao');

  const iconeElemento = criarElemento('span', 'location__icone');

  const iconeBootstrap = criarElemento('i', `bi ${icone}`);

  iconeBootstrap.setAttribute('aria-hidden', 'true');

  iconeElemento.append(iconeBootstrap);

  const conteudo = criarElemento('div', 'location__informacao-conteudo');

  conteudo.append(
    criarElemento('h3', 'location__informacao-titulo', titulo),
    criarElemento('p', 'location__informacao-valor', valor)
  );

  item.append(iconeElemento, conteudo);

  return item;
}

function criarInformacoes(configuracao) {
  const endereco = configuracao.endereco || {};
  const contato = configuracao.contato || {};

  const informacoes = criarElemento('div', 'location__informacoes');

  const itens = [
    criarInformacao('bi-geo-alt', 'Endereço', endereco.texto),
    criarInformacao('bi-telephone', 'Telefone', contato.telefone),
    criarInformacao('bi-clock', 'Funcionamento', configuracao.horario)
  ];

  itens.forEach((item) => {
    if (item) informacoes.append(item);
  });

  const rota = criarLink(
    configuracao.textoBotaoRota || 'Como chegar',
    configuracao.rota,
    'location__rota'
  );

  if (rota) {
    const icone = criarElemento('i', 'bi bi-arrow-up-right');
    icone.setAttribute('aria-hidden', 'true');
    rota.append(icone);

    informacoes.append(rota);
  }

  return informacoes;
}

function criarLayoutMapa(configuracao) {
  const secao = criarElemento('section', 'location location--mapa');

  secao.append(criarCabecalho(configuracao));

  const mapa = criarMapa(configuracao);

  if (mapa) {
    secao.append(mapa);
  }

  return secao;
}

function criarLayoutInformacoes(configuracao) {
  const secao = criarElemento('section', 'location location--informacoes');

  secao.append(criarCabecalho(configuracao));
  secao.append(criarInformacoes(configuracao));

  return secao;
}

function criarLayoutCombinado(configuracao) {
  const secao = criarElemento('section', 'location location--combinado');

  secao.append(criarCabecalho(configuracao));

  const conteudo = criarElemento('div', 'location__conteudo');

  const informacoes = criarInformacoes(configuracao);
  const mapa = criarMapa(configuracao);

  conteudo.append(informacoes);

  if (mapa) {
    conteudo.append(mapa);
  }

  secao.append(conteudo);

  return secao;
}

/**
 * Cria uma seção de localização.
 *
 * Variações:
 * - mapa
 * - informacoes
 * - combinado
 */
export function criarLocation(configuracao = {}) {
  const variacao = configuracao.variacao || 'combinado';

  let secao;

  switch (variacao) {
    case 'mapa':
      secao = criarLayoutMapa(configuracao);
      break;

    case 'informacoes':
      secao = criarLayoutInformacoes(configuracao);
      break;

    case 'combinado':
    default:
      secao = criarLayoutCombinado(configuracao);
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
