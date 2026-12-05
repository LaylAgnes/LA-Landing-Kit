
/**
 * LA Landing Kit
 * Componente reutilizável de benefícios.
 */

// Cria um ícone do Bootstrap Icons.
function criarIcone(nome) {
  const icone = document.createElement('i');

  icone.className = `bi bi-${nome}`;
  icone.setAttribute('aria-hidden', 'true');

  return icone;
}

// Cria o título e a descrição da seção.
function criarCabecalho(configuracao) {
  const cabecalho = document.createElement('div');
  cabecalho.className = 'benefits__header';

  if (configuracao.subtitulo) {
    const subtitulo = document.createElement('span');
    subtitulo.className = 'benefits__subtitle';
    subtitulo.textContent = configuracao.subtitulo;

    cabecalho.appendChild(subtitulo);
  }

  const titulo = document.createElement('h2');
  titulo.className = 'benefits__title';
  titulo.textContent = configuracao.titulo || 'Por que escolher nossos serviços?';

  cabecalho.appendChild(titulo);

  if (configuracao.descricao) {
    const descricao = document.createElement('p');
    descricao.className = 'benefits__description';
    descricao.textContent = configuracao.descricao;

    cabecalho.appendChild(descricao);
  }

  return cabecalho;
}

// Cria um benefício individual.
function criarBeneficio(beneficio, variacao) {
  const item = document.createElement('article');
  item.className = 'benefits__item';

  if (beneficio.icone) {
    const icone = criarIcone(beneficio.icone);
    icone.classList.add('benefits__icon');

    item.appendChild(icone);
  }

  const titulo = document.createElement('h3');
  titulo.className = 'benefits__item-title';
  titulo.textContent = beneficio.titulo;

  const descricao = document.createElement('p');
  descricao.className = 'benefits__item-description';
  descricao.textContent = beneficio.descricao;

  const conteudo = document.createElement('div');
  conteudo.className = 'benefits__item-content';

  conteudo.append(titulo, descricao);
  item.appendChild(conteudo);

  if (variacao === 'destaque' && beneficio.detalhe) {
    const detalhe = document.createElement('span');
    detalhe.className = 'benefits__detail';
    detalhe.textContent = beneficio.detalhe;

    item.appendChild(detalhe);
  }

  return item;
}

/**
 * Cria uma seção de benefícios.
 *
 * Variações disponíveis:
 * - cards
 * - lista
 * - destaque
 */
export function criarBenefits(configuracao = {}) {
  const {
    variacao = 'cards',
    titulo = 'Por que escolher nossos serviços?',
    subtitulo = '',
    descricao = '',
    beneficios = []
  } = configuracao;

  const variacoesValidas = ['cards', 'lista', 'destaque'];

  if (!variacoesValidas.includes(variacao)) {
    throw new Error(`Variação de benefícios inválida: ${variacao}`);
  }

  const secao = document.createElement('section');
  secao.className = `benefits benefits--${variacao}`;
  secao.id = configuracao.id || 'beneficios';

  const container = document.createElement('div');
  container.className = 'container benefits__container';

  const cabecalho = criarCabecalho({
    titulo,
    subtitulo,
    descricao
  });

  const grade = document.createElement('div');
  grade.className = 'benefits__grid';

  beneficios.forEach((beneficio) => {
    grade.appendChild(criarBeneficio(beneficio, variacao));
  });

  container.append(cabecalho, grade);
  secao.appendChild(container);

  return secao;
}
