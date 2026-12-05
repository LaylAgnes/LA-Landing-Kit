
/**
 * LA Landing Kit
 * Componente reutilizável de etapas do processo.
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
  const cabecalho = criarElemento('div', 'process__cabecalho');

  if (configuracao.etiqueta) {
    cabecalho.appendChild(
      criarElemento('span', 'process__etiqueta', configuracao.etiqueta)
    );
  }

  if (configuracao.titulo) {
    cabecalho.appendChild(
      criarElemento('h2', 'process__titulo', configuracao.titulo)
    );
  }

  if (configuracao.descricao) {
    cabecalho.appendChild(
      criarElemento('p', 'process__descricao', configuracao.descricao)
    );
  }

  return cabecalho;
}

function criarNumero(numero) {
  return criarElemento(
    'span',
    'process__numero',
    String(numero).padStart(2, '0')
  );
}

function criarEtapa(etapa, indice, variacao) {
  const item = criarElemento(
    'article',
    `process__etapa process__etapa--${variacao}`
  );

  item.appendChild(criarNumero(indice + 1));

  if (etapa.icone) {
    const icone = criarElemento('i', `bi ${etapa.icone}`);
    icone.setAttribute('aria-hidden', 'true');
    item.appendChild(icone);
  }

  const conteudo = criarElemento('div', 'process__conteudo');

  conteudo.appendChild(
    criarElemento('h3', 'process__etapa-titulo', etapa.titulo)
  );

  if (etapa.descricao) {
    conteudo.appendChild(
      criarElemento('p', 'process__etapa-descricao', etapa.descricao)
    );
  }

  item.appendChild(conteudo);

  return item;
}

function criarLinhaDoTempo(etapas) {
  const lista = criarElemento('div', 'process__timeline');

  etapas.forEach((etapa, indice) => {
    lista.appendChild(criarEtapa(etapa, indice, 'timeline'));
  });

  return lista;
}

function criarCards(etapas) {
  const grade = criarElemento('div', 'process__grade');

  etapas.forEach((etapa, indice) => {
    grade.appendChild(criarEtapa(etapa, indice, 'card'));
  });

  return grade;
}

function criarPassoAPasso(etapas) {
  const lista = criarElemento('div', 'process__lista');

  etapas.forEach((etapa, indice) => {
    const item = criarEtapa(etapa, indice, 'lista');
    lista.appendChild(item);
  });

  return lista;
}

export function criarProcess(configuracao = {}) {
  const {
    variacao = 'timeline',
    id = 'processo',
    etiqueta = '',
    titulo = 'Como funciona nosso processo',
    descricao = '',
    etapas = []
  } = configuracao;

  const variacoes = ['timeline', 'cards', 'lista'];

  const variacaoValida = variacoes.includes(variacao)
    ? variacao
    : 'timeline';

  const secao = criarElemento(
    'section',
    `process process--${variacaoValida}`
  );

  secao.id = id;

  const container = criarElemento('div', 'container process__container');

  container.appendChild(
    criarCabecalho({
      etiqueta,
      titulo,
      descricao
    })
  );

  let conteudo;

  switch (variacaoValida) {
    case 'cards':
      conteudo = criarCards(etapas);
      break;

    case 'lista':
      conteudo = criarPassoAPasso(etapas);
      break;

    default:
      conteudo = criarLinhaDoTempo(etapas);
  }

  container.appendChild(conteudo);
  secao.appendChild(container);

  return secao;
}
