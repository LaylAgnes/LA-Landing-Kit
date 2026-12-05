
/**
 * LA Landing Kit
 * Componente reutilizável de planos e preços.
 *
 * Variações:
 * - cards
 * - tabela
 * - destaque
 */

function criarElemento(tag, classe, texto = '') {
  const elemento = document.createElement(tag);

  if (classe) elemento.className = classe;
  if (texto !== undefined && texto !== null) {
    elemento.textContent = texto;
  }

  return elemento;
}

function criarBotao(botao) {
  if (!botao) return null;

  const link = document.createElement('a');

  link.className = 'pricing__botao';
  link.href = botao.href || '#';
  link.textContent = botao.texto || 'Contratar plano';

  if (botao.abrirNovaAba) {
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  }

  return link;
}

function criarCabecalho(configuracao) {
  const cabecalho = criarElemento('header', 'pricing__cabecalho');

  if (configuracao.etiqueta) {
    cabecalho.appendChild(
      criarElemento('span', 'pricing__etiqueta', configuracao.etiqueta)
    );
  }

  if (configuracao.titulo) {
    cabecalho.appendChild(
      criarElemento('h2', 'pricing__titulo-secao', configuracao.titulo)
    );
  }

  if (configuracao.descricao) {
    cabecalho.appendChild(
      criarElemento('p', 'pricing__descricao-secao', configuracao.descricao)
    );
  }

  return cabecalho;
}

function criarRecursos(recursos = []) {
  const lista = criarElemento('ul', 'pricing__recursos');

  recursos.forEach((recurso) => {
    const item = criarElemento('li', 'pricing__recurso');

    if (recurso.icone) {
      const icone = criarElemento('i', `bi ${recurso.icone}`);

      icone.setAttribute('aria-hidden', 'true');
      item.appendChild(icone);
    }

    item.appendChild(
      criarElemento('span', '', recurso.texto || recurso)
    );

    lista.appendChild(item);
  });

  return lista;
}

function criarPreco(plano) {
  const preco = criarElemento('div', 'pricing__preco');

  if (plano.precoAnterior) {
    preco.appendChild(
      criarElemento('del', 'pricing__preco-anterior', plano.precoAnterior)
    );
  }

  preco.appendChild(
    criarElemento('strong', 'pricing__valor', plano.preco || 'Consulte')
  );

  if (plano.periodo) {
    preco.appendChild(
      criarElemento('span', 'pricing__periodo', plano.periodo)
    );
  }

  return preco;
}

function criarCard(plano, indice) {
  const card = criarElemento('article', 'pricing__card');

  if (plano.destaque) {
    card.classList.add('pricing__card--destaque');
  }

  if (plano.id) {
    card.dataset.plano = plano.id;
  } else {
    card.dataset.plano = `plano-${indice + 1}`;
  }

  if (plano.selo) {
    card.appendChild(
      criarElemento('span', 'pricing__selo', plano.selo)
    );
  }

  card.appendChild(
    criarElemento('h3', 'pricing__nome', plano.nome || `Plano ${indice + 1}`)
  );

  if (plano.descricao) {
    card.appendChild(
      criarElemento('p', 'pricing__descricao', plano.descricao)
    );
  }

  card.appendChild(criarPreco(plano));

  if (plano.recursos?.length) {
    card.appendChild(criarRecursos(plano.recursos));
  }

  const botao = criarBotao(plano.botao);

  if (botao) card.appendChild(botao);

  return card;
}

function criarCards(planos) {
  const grade = criarElemento('div', 'pricing__grade');

  planos.forEach((plano, indice) => {
    grade.appendChild(criarCard(plano, indice));
  });

  return grade;
}

function criarTabela(planos) {
  const wrapper = criarElemento('div', 'pricing__tabela-wrapper');
  const tabela = document.createElement('table');

  tabela.className = 'pricing__tabela';

  const cabecalho = document.createElement('thead');
  const linhaCabecalho = document.createElement('tr');

  linhaCabecalho.appendChild(
    criarElemento('th', '', 'Recursos')
  );

  planos.forEach((plano) => {
    const th = criarElemento(
      'th',
      plano.destaque ? 'pricing__coluna-destaque' : '',
      plano.nome || 'Plano'
    );

    th.scope = 'col';
    linhaCabecalho.appendChild(th);
  });

  cabecalho.appendChild(linhaCabecalho);
  tabela.appendChild(cabecalho);

  const corpo = document.createElement('tbody');

  // Linha de preços.
  const linhaPreco = document.createElement('tr');

  linhaPreco.appendChild(
    criarElemento('th', '', 'Preço')
  );

  linhaPreco.firstElementChild.scope = 'row';

  planos.forEach((plano) => {
    const celula = document.createElement('td');
    celula.appendChild(criarPreco(plano));
    linhaPreco.appendChild(celula);
  });

  corpo.appendChild(linhaPreco);

  // Reúne todos os recursos disponíveis.
  const recursosUnicos = [
    ...new Set(
      planos.flatMap((plano) =>
        (plano.recursos || []).map((recurso) =>
          typeof recurso === 'string' ? recurso : recurso.texto
        )
      )
    )
  ];

  recursosUnicos.forEach((recurso) => {
    const linha = document.createElement('tr');

    const titulo = criarElemento('th', '', recurso);
    titulo.scope = 'row';

    linha.appendChild(titulo);

    planos.forEach((plano) => {
      const celula = document.createElement('td');

      const possuiRecurso = (plano.recursos || []).some(
        (item) => (typeof item === 'string' ? item : item.texto) === recurso
      );

      const indicador = criarElemento(
        'span',
        possuiRecurso ? 'pricing__disponivel' : 'pricing__indisponivel',
        possuiRecurso ? 'Sim' : 'Não'
      );

      indicador.setAttribute('aria-label', possuiRecurso ? 'Disponível' : 'Não disponível');

      celula.appendChild(indicador);
      linha.appendChild(celula);
    });

    corpo.appendChild(linha);
  });

  // Botões de contratação.
  const linhaBotoes = document.createElement('tr');

  linhaBotoes.appendChild(
    criarElemento('th', '', 'Contratação')
  );

  planos.forEach((plano) => {
    const celula = document.createElement('td');
    const botao = criarBotao(plano.botao);

    if (botao) celula.appendChild(botao);

    linhaBotoes.appendChild(celula);
  });

  corpo.appendChild(linhaBotoes);
  tabela.appendChild(corpo);
  wrapper.appendChild(tabela);

  return wrapper;
}

function criarDestaque(planos) {
  const principal = planos.find((plano) => plano.destaque) || planos[0];

  if (!principal) return criarElemento('div', 'pricing__destaque');

  const container = criarElemento('div', 'pricing__destaque');

  const card = criarCard(principal, 0);
  card.classList.add('pricing__card--principal');

  container.appendChild(card);

  const complementares = planos.filter((plano) => plano !== principal);

  if (complementares.length) {
    const laterais = criarElemento('div', 'pricing__alternativas');

    complementares.forEach((plano, indice) => {
      laterais.appendChild(criarCard(plano, indice + 1));
    });

    container.appendChild(laterais);
  }

  return container;
}

/**
 * Cria uma seção de preços configurável.
 */
export function criarPricing(configuracao = {}) {
  const variacao = configuracao.variacao || 'cards';

  const variacoesPermitidas = [
    'cards',
    'tabela',
    'destaque'
  ];

  if (!variacoesPermitidas.includes(variacao)) {
    console.warn(`Variação de Pricing inválida: ${variacao}`);

    return document.createElement('section');
  }

  const secao = criarElemento(
    'section',
    `pricing pricing--${variacao}`
  );

  if (configuracao.id) {
    secao.id = configuracao.id;
  }

  const container = criarElemento('div', 'pricing__container');

  if (configuracao.titulo || configuracao.etiqueta || configuracao.descricao) {
    container.appendChild(criarCabecalho(configuracao));
  }

  const planos = configuracao.planos || [];

  if (variacao === 'cards') {
    container.appendChild(criarCards(planos));
  }

  if (variacao === 'tabela') {
    container.appendChild(criarTabela(planos));
  }

  if (variacao === 'destaque') {
    container.appendChild(criarDestaque(planos));
  }

  if (configuracao.observacao) {
    container.appendChild(
      criarElemento('p', 'pricing__observacao', configuracao.observacao)
    );
  }

  secao.appendChild(container);

  return secao;
}
