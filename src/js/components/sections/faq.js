
/**
 * LA Landing Kit
 * Componente reutilizável de perguntas frequentes.
 */

// Cria o cabeçalho da seção.
function criarCabecalho(configuracao) {
  const cabecalho = document.createElement('div');
  cabecalho.className = 'faq__header';

  if (configuracao.subtitulo) {
    const subtitulo = document.createElement('span');
    subtitulo.className = 'faq__subtitle';
    subtitulo.textContent = configuracao.subtitulo;

    cabecalho.appendChild(subtitulo);
  }

  const titulo = document.createElement('h2');
  titulo.className = 'faq__title';
  titulo.textContent = configuracao.titulo || 'Perguntas frequentes';

  cabecalho.appendChild(titulo);

  if (configuracao.descricao) {
    const descricao = document.createElement('p');
    descricao.className = 'faq__description';
    descricao.textContent = configuracao.descricao;

    cabecalho.appendChild(descricao);
  }

  return cabecalho;
}

// Cria uma pergunta no formato accordion.
function criarAccordionItem(pergunta, indice, grupoId) {
  const item = document.createElement('div');
  item.className = 'accordion-item faq__accordion-item';

  const titulo = document.createElement('h3');
  titulo.className = 'accordion-header';

  const botao = document.createElement('button');
  botao.className = 'accordion-button collapsed';
  botao.type = 'button';
  botao.textContent = pergunta.pergunta;
  botao.setAttribute('data-bs-toggle', 'collapse');
  botao.setAttribute('data-bs-target', `#${grupoId}-resposta-${indice}`);
  botao.setAttribute('aria-expanded', 'false');
  botao.setAttribute('aria-controls', `${grupoId}-resposta-${indice}`);

  const resposta = document.createElement('div');
  resposta.id = `${grupoId}-resposta-${indice}`;
  resposta.className = 'accordion-collapse collapse';
  resposta.setAttribute('data-bs-parent', `#${grupoId}`);

  const conteudo = document.createElement('div');
  conteudo.className = 'accordion-body faq__answer';
  conteudo.textContent = pergunta.resposta;

  resposta.appendChild(conteudo);
  titulo.appendChild(botao);
  item.append(titulo, resposta);

  return item;
}

// Cria uma pergunta com resposta sempre visível.
function criarListaItem(pergunta) {
  const item = document.createElement('article');
  item.className = 'faq__item';

  const titulo = document.createElement('h3');
  titulo.className = 'faq__question';
  titulo.textContent = pergunta.pergunta;

  const resposta = document.createElement('p');
  resposta.className = 'faq__answer';
  resposta.textContent = pergunta.resposta;

  item.append(titulo, resposta);

  return item;
}

// Cria uma pergunta no estilo minimalista.
function criarMinimalistaItem(pergunta, indice) {
  const item = document.createElement('article');
  item.className = 'faq__minimal-item';

  const numero = document.createElement('span');
  numero.className = 'faq__number';
  numero.textContent = String(indice + 1).padStart(2, '0');

  const conteudo = document.createElement('div');
  conteudo.className = 'faq__minimal-content';

  const titulo = document.createElement('h3');
  titulo.className = 'faq__question';
  titulo.textContent = pergunta.pergunta;

  const resposta = document.createElement('p');
  resposta.className = 'faq__answer';
  resposta.textContent = pergunta.resposta;

  conteudo.append(titulo, resposta);
  item.append(numero, conteudo);

  return item;
}

/**
 * Cria uma seção de perguntas frequentes.
 *
 * Variações:
 * - accordion
 * - lista
 * - minimalista
 */
export function criarFAQ(configuracao = {}) {
  const {
    variacao = 'accordion',
    titulo = 'Perguntas frequentes',
    subtitulo = '',
    descricao = '',
    perguntas = []
  } = configuracao;

  const variacoesValidas = ['accordion', 'lista', 'minimalista'];

  if (!variacoesValidas.includes(variacao)) {
    throw new Error(`Variação de FAQ inválida: ${variacao}`);
  }

  const secao = document.createElement('section');
  secao.className = `faq faq--${variacao}`;
  secao.id = configuracao.id || 'faq';

  const container = document.createElement('div');
  container.className = 'container faq__container';

  const cabecalho = criarCabecalho({
    titulo,
    subtitulo,
    descricao
  });

  const conteudo = document.createElement('div');
  conteudo.className = 'faq__content';

  if (variacao === 'accordion') {
    const accordion = document.createElement('div');
    accordion.className = 'accordion faq__accordion';

    const grupoId = `faq-accordion-${Math.random().toString(36).slice(2, 10)}`;
    accordion.id = grupoId;

    perguntas.forEach((pergunta, indice) => {
      accordion.appendChild(
        criarAccordionItem(pergunta, indice, grupoId)
      );
    });

    conteudo.appendChild(accordion);
  }

  if (variacao === 'lista') {
    const lista = document.createElement('div');
    lista.className = 'faq__list';

    perguntas.forEach((pergunta) => {
      lista.appendChild(criarListaItem(pergunta));
    });

    conteudo.appendChild(lista);
  }

  if (variacao === 'minimalista') {
    const lista = document.createElement('div');
    lista.className = 'faq__minimal-list';

    perguntas.forEach((pergunta, indice) => {
      lista.appendChild(criarMinimalistaItem(pergunta, indice));
    });

    conteudo.appendChild(lista);
  }

  container.append(cabecalho, conteudo);
  secao.appendChild(container);

  return secao;
}
