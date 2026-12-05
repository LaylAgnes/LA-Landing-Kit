
/**
 * LA Landing Kit
 * Fábrica de seções Hero.
 */

const VARIACOES_VALIDAS = [
  'centralizada',
  'dividida',
  'imersiva',
  'editorial',
  'cinematografica'
];

const ALTURAS_VALIDAS = [
  'compacta',
  'media',
  'grande',
  'tela-cheia'
];

/**
 * Cria um botão de conversão.
 */
function criarBotaoHero(botao, tipo = 'primary') {
  if (!botao?.texto || !botao?.href) {
    return null;
  }

  const ancora = document.createElement('a');

  ancora.classList.add('hero__botao', `hero__botao--${tipo}`);
  ancora.href = botao.href;
  ancora.textContent = botao.texto;

  if (botao.abrirNovaAba) {
    ancora.target = '_blank';
    ancora.rel = 'noopener noreferrer';
  }

  return ancora;
}

/**
 * Cria os elementos de texto.
 */
function criarConteudoHero({
  subtitulo,
  titulo,
  descricao,
  botoes = []
}) {
  const conteudo = document.createElement('div');
  conteudo.classList.add('hero__conteudo');

  if (subtitulo) {
    const elementoSubtitulo = document.createElement('span');
    elementoSubtitulo.classList.add('hero__subtitulo');
    elementoSubtitulo.textContent = subtitulo;
    conteudo.appendChild(elementoSubtitulo);
  }

  const elementoTitulo = document.createElement('h1');
  elementoTitulo.classList.add('hero__titulo');
  elementoTitulo.textContent = titulo;
  conteudo.appendChild(elementoTitulo);

  if (descricao) {
    const elementoDescricao = document.createElement('p');
    elementoDescricao.classList.add('hero__descricao');
    elementoDescricao.textContent = descricao;
    conteudo.appendChild(elementoDescricao);
  }

  if (botoes.length) {
    const grupoBotoes = document.createElement('div');
    grupoBotoes.classList.add('hero__botoes');

    botoes.forEach((botao, indice) => {
      const elementoBotao = criarBotaoHero(
        botao,
        indice === 0 ? 'primary' : 'secondary'
      );

      if (elementoBotao) {
        grupoBotoes.appendChild(elementoBotao);
      }
    });

    if (grupoBotoes.children.length) {
      conteudo.appendChild(grupoBotoes);
    }
  }

  return conteudo;
}

/**
 * Cria uma imagem de conteúdo.
 */
function criarImagemHero(imagem, alt = '') {
  if (!imagem) return null;

  const elementoImagem = document.createElement('img');

  elementoImagem.classList.add('hero__imagem');
  elementoImagem.src = imagem;
  elementoImagem.alt = alt;
  elementoImagem.loading = 'eager';
  elementoImagem.decoding = 'async';

  return elementoImagem;
}

/**
 * Configura uma imagem como plano de fundo.
 */
function configurarImagemFundo(secao, imagem) {
  if (!imagem) return;

  secao.style.backgroundImage = `url("${imagem}")`;
}

/**
 * Cria o vídeo de fundo cinematográfico.
 */
function criarVideoHero({
  video,
  poster,
  videoMobile
}) {
  if (!video) return null;

  const elementoVideo = document.createElement('video');

  elementoVideo.classList.add('hero__video');

  elementoVideo.autoplay = true;
  elementoVideo.muted = true;
  elementoVideo.loop = true;
  elementoVideo.playsInline = true;
  elementoVideo.preload = 'metadata';

  if (poster) {
    elementoVideo.poster = poster;
  }

  elementoVideo.setAttribute('aria-hidden', 'true');
  elementoVideo.tabIndex = -1;

  const fonteVideo = document.createElement('source');

  fonteVideo.src = video;
  fonteVideo.type = video.endsWith('.webm')
    ? 'video/webm'
    : 'video/mp4';

  elementoVideo.appendChild(fonteVideo);

  if (videoMobile) {
    const fonteMobile = document.createElement('source');

    fonteMobile.src = videoMobile;
    fonteMobile.type = videoMobile.endsWith('.webm')
      ? 'video/webm'
      : 'video/mp4';

    elementoVideo.appendChild(fonteMobile);
  }

  // Respeita a preferência de redução de movimento.
const prefereMovimentoReduzido = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
);

if (prefereMovimentoReduzido.matches) {
  elementoVideo.autoplay = false;
  elementoVideo.removeAttribute('autoplay');
  elementoVideo.pause();
}

// Interrompe a reprodução quando a página fica oculta.
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    elementoVideo.pause();
    return;
  }

  if (!prefereMovimentoReduzido.matches) {
    elementoVideo.play().catch(() => {
      // O navegador pode impedir a reprodução automática.
    });
  }
});

    // Reage a mudanças na preferência do sistema.
    prefereMovimentoReduzido.addEventListener('change', (evento) => {
    if (evento.matches) {
        elementoVideo.pause();
    } else if (!document.hidden) {
        elementoVideo.play().catch(() => {
        // Mantém o poster caso a reprodução seja bloqueada.
        });
    }
    });

    // Trata falhas no carregamento do vídeo.
    elementoVideo.addEventListener('error', () => {
    elementoVideo.pause();
    elementoVideo.style.display = 'none';
    });

  return elementoVideo;
}

/**
 * Cria a seção Hero.
 */
export function criarHero(configuracao = {}) {
  const {
    variacao = 'centralizada',
    subtitulo = '',
    titulo = 'Seu título principal',
    descricao = '',
    imagem = '',
    textoAlternativo = '',
    botoes = [],
    altura = 'grande',
    video = '',
    videoMobile = '',
    poster = ''
  } = configuracao;

  if (!VARIACOES_VALIDAS.includes(variacao)) {
    throw new Error(`Variação de Hero inválida: ${variacao}`);
  }

  if (!ALTURAS_VALIDAS.includes(altura)) {
    throw new Error(`Altura de Hero inválida: ${altura}`);
  }

  const secao = document.createElement('section');

  secao.classList.add(
    'hero',
    `hero--${variacao}`,
    `hero--${altura}`
  );

  secao.id = 'inicio';

  const container = document.createElement('div');
  container.classList.add('hero__container');

  const conteudo = criarConteudoHero({
    subtitulo,
    titulo,
    descricao,
    botoes
  });

  if (variacao === 'imersiva') {
    configurarImagemFundo(secao, imagem);
    container.appendChild(conteudo);
  }

  else if (variacao === 'cinematografica') {
    const elementoVideo = criarVideoHero({
      video,
      poster,
      videoMobile
    });

    if (elementoVideo) {
      secao.appendChild(elementoVideo);
    } else {
      configurarImagemFundo(secao, poster || imagem);
    }

    container.appendChild(conteudo);
  }

  else if (variacao === 'dividida' || variacao === 'editorial') {
    const elementoImagem = criarImagemHero(
      imagem,
      textoAlternativo
    );

    if (elementoImagem) {
      const areaImagem = document.createElement('div');

      areaImagem.classList.add('hero__area-imagem');
      areaImagem.appendChild(elementoImagem);

      container.append(conteudo, areaImagem);
    } else {
      container.appendChild(conteudo);
    }
  }

  else {
    container.appendChild(conteudo);
  }

  secao.appendChild(container);

  return secao;
}
