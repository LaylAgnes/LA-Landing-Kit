
/**
 * LA Landing Kit
 * Fábrica de seções de serviços.
 *
 * Variações:
 * - cards
 * - lista
 * - destaque
 */

/**
 * Cria um botão de ação.
 */
function criarBotaoServico(botao) {
  if (!botao?.texto || !botao?.href) {
    return null;
  }

  const ancora = document.createElement('a');

  ancora.classList.add('services__botao');
  ancora.href = botao.href;
  ancora.textContent = botao.texto;

  if (botao.abrirNovaAba) {
    ancora.target = '_blank';
    ancora.rel = 'noopener noreferrer';
  }

  return ancora;
}

/**
 * Cria o cabeçalho da seção.
 */
function criarCabecalhoServicos({
  subtitulo,
  titulo,
  descricao
}) {
  const cabecalho = document.createElement('div');

  cabecalho.classList.add('services__header');

  if (subtitulo) {
    const elementoSubtitulo = document.createElement('span');

    elementoSubtitulo.classList.add('services__subtitle');
    elementoSubtitulo.textContent = subtitulo;

    cabecalho.appendChild(elementoSubtitulo);
  }

  const elementoTitulo = document.createElement('h2');

  elementoTitulo.classList.add('services__title');
  elementoTitulo.textContent = titulo;

  cabecalho.appendChild(elementoTitulo);

  if (descricao) {
    const elementoDescricao = document.createElement('p');

    elementoDescricao.classList.add('services__description');
    elementoDescricao.textContent = descricao;

    cabecalho.appendChild(elementoDescricao);
  }

  return cabecalho;
}

/**
 * Cria o ícone de um serviço.
 */
function criarIconeServico(icone) {
  if (!icone) return null;

  const elementoIcone = document.createElement('i');

  elementoIcone.classList.add('bi', `bi-${icone}`);
  elementoIcone.setAttribute('aria-hidden', 'true');

  return elementoIcone;
}

/**
 * Cria uma imagem de serviço.
 */
function criarImagemServico(imagem, alt = '') {
  if (!imagem) return null;

  const elementoImagem = document.createElement('img');

  elementoImagem.classList.add('services__image');
  elementoImagem.src = imagem;
  elementoImagem.alt = alt;
  elementoImagem.loading = 'lazy';
  elementoImagem.decoding = 'async';

  return elementoImagem;
}

/**
 * Cria o conteúdo individual de um serviço.
 */
function criarConteudoServico(servico) {
  const conteudo = document.createElement('div');

  conteudo.classList.add('services__content');

  const icone = criarIconeServico(servico.icone);

  if (icone) {
    conteudo.appendChild(icone);
  }

  const titulo = document.createElement('h3');

  titulo.classList.add('services__item-title');
  titulo.textContent = servico.titulo;

  const descricao = document.createElement('p');

  descricao.classList.add('services__item-description');
  descricao.textContent = servico.descricao || '';

  conteudo.append(titulo, descricao);

  if (servico.preco) {
    const preco = document.createElement('span');

    preco.classList.add('services__price');
    preco.textContent = servico.preco;

    conteudo.appendChild(preco);
  }

  const botao = criarBotaoServico(servico.botao);

  if (botao) {
    conteudo.appendChild(botao);
  }

  return conteudo;
}

/**
 * Cria um serviço no formato de card.
 */
function criarCardServico(servico) {
  const card = document.createElement('article');

  card.classList.add('services__card');

  const imagem = criarImagemServico(
    servico.imagem,
    servico.textoAlternativo
  );

  if (imagem) {
    card.appendChild(imagem);
  }

  card.appendChild(criarConteudoServico(servico));

  return card;
}

/**
 * Cria um serviço no formato de lista.
 */
function criarItemLista(servico) {
  const item = document.createElement('article');

  item.classList.add('services__list-item');

  item.appendChild(criarConteudoServico(servico));

  return item;
}

/**
 * Cria um serviço em destaque.
 */
function criarServicoDestaque(servico) {
  const destaque = document.createElement('article');

  destaque.classList.add('services__featured');

  const imagem = criarImagemServico(
    servico.imagem,
    servico.textoAlternativo
  );

  if (imagem) {
    destaque.appendChild(imagem);
  }

  destaque.appendChild(criarConteudoServico(servico));

  return destaque;
}

/**
 * Cria a seção de serviços.
 */
export function criarServices(configuracao = {}) {
  const {
    variacao = 'cards',
    subtitulo = 'O que oferecemos',
    titulo = 'Nossos serviços',
    descricao = '',
    servicos = [],
    botaoGeral = null
  } = configuracao;

  const variacoesValidas = ['cards', 'lista', 'destaque'];

  if (!variacoesValidas.includes(variacao)) {
    throw new Error(`Variação de serviços inválida: ${variacao}`);
  }

  const secao = document.createElement('section');

  secao.classList.add(
    'services',
    `services--${variacao}`
  );

  secao.id = 'servicos';

  const container = document.createElement('div');

  container.classList.add('services__container');

  container.appendChild(
    criarCabecalhoServicos({
      subtitulo,
      titulo,
      descricao
    })
  );

  const grade = document.createElement('div');

  grade.classList.add('services__grid');

  servicos.forEach((servico) => {
    if (!servico.titulo) return;

    let elemento;

    if (variacao === 'cards') {
      elemento = criarCardServico(servico);
    }

    if (variacao === 'lista') {
      elemento = criarItemLista(servico);
    }

    if (variacao === 'destaque') {
      elemento = criarServicoDestaque(servico);
    }

    if (elemento) {
      grade.appendChild(elemento);
    }
  });

  container.appendChild(grade);

  const elementoBotaoGeral = criarBotaoServico(botaoGeral);

  if (elementoBotaoGeral) {
    const areaBotao = document.createElement('div');

    areaBotao.classList.add('services__footer');
    areaBotao.appendChild(elementoBotaoGeral);

    container.appendChild(areaBotao);
  }

  secao.appendChild(container);

  return secao;
}
