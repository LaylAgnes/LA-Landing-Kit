
/**
 * LA Landing Kit
 * Componente reutilizável de Call to Action.
 */

// Cria um botão de ação.
function criarBotao(configuracao) {
  if (!configuracao?.texto || !configuracao?.href) {
    return null;
  }

  const botao = document.createElement('a');

  botao.className = 'cta__button';
  botao.href = configuracao.href;
  botao.textContent = configuracao.texto;

  if (configuracao.abrirNovaAba) {
    botao.target = '_blank';
    botao.rel = 'noopener noreferrer';
  }

  if (configuracao.ariaLabel) {
    botao.setAttribute('aria-label', configuracao.ariaLabel);
  }

  return botao;
}

// Cria o conteúdo textual.
function criarConteudo(configuracao) {
  const conteudo = document.createElement('div');
  conteudo.className = 'cta__content';

  if (configuracao.subtitulo) {
    const subtitulo = document.createElement('span');
    subtitulo.className = 'cta__subtitle';
    subtitulo.textContent = configuracao.subtitulo;

    conteudo.appendChild(subtitulo);
  }

  const titulo = document.createElement('h2');
  titulo.className = 'cta__title';
  titulo.textContent = configuracao.titulo || 'Vamos começar?';

  conteudo.appendChild(titulo);

  if (configuracao.descricao) {
    const descricao = document.createElement('p');
    descricao.className = 'cta__description';
    descricao.textContent = configuracao.descricao;

    conteudo.appendChild(descricao);
  }

  return conteudo;
}

// Cria a seção CTA.
export function criarCTA(configuracao = {}) {
  const {
    variacao = 'centralizado',
    titulo = 'Vamos começar?',
    subtitulo = '',
    descricao = '',
    botao = {}
  } = configuracao;

  const variacoesValidas = [
    'centralizado',
    'dividido',
    'imersivo'
  ];

  if (!variacoesValidas.includes(variacao)) {
    throw new Error(`Variação de CTA inválida: ${variacao}`);
  }

  const secao = document.createElement('section');

  secao.className = `cta cta--${variacao}`;
  secao.id = configuracao.id || 'cta';

  const container = document.createElement('div');
  container.className = 'container cta__container';

  const conteudo = criarConteudo({
    titulo,
    subtitulo,
    descricao
  });

  const acao = criarBotao(botao);

  container.appendChild(conteudo);

  if (acao) {
    const areaAcao = document.createElement('div');
    areaAcao.className = 'cta__action';
    areaAcao.appendChild(acao);

    container.appendChild(areaAcao);
  }

  if (variacao === 'imersivo' && configuracao.imagem) {
    secao.style.backgroundImage = `
      linear-gradient(rgba(12, 12, 15, 0.78), rgba(12, 12, 15, 0.88)),
      url("${configuracao.imagem}")
    `;
  }

  secao.appendChild(container);

  return secao;
}
