
/**
 * Componente Video.
 * Apresenta vídeos institucionais, promocionais e demonstrações.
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
  const cabecalho = criarElemento('div', 'video__cabecalho');

  if (configuracao.etiqueta) {
    cabecalho.append(
      criarElemento('span', 'video__etiqueta', configuracao.etiqueta)
    );
  }

  if (configuracao.titulo) {
    cabecalho.append(
      criarElemento('h2', 'video__titulo', configuracao.titulo)
    );
  }

  if (configuracao.descricao) {
    cabecalho.append(
      criarElemento('p', 'video__descricao', configuracao.descricao)
    );
  }

  return cabecalho;
}

function criarPlayerLocal(configuracao) {
  const player = document.createElement('video');

  player.className = 'video__player';
  player.controls = true;
  player.playsInline = true;
  player.preload = 'metadata';

  if (configuracao.poster) {
    player.poster = configuracao.poster;
  }

  if (configuracao.mudo) {
    player.muted = true;
  }

  if (configuracao.loop) {
    player.loop = true;
  }

  if (configuracao.autoplay) {
    player.autoplay = true;
    player.muted = true;
  }

  (configuracao.fontes || []).forEach((fonte) => {
    const source = document.createElement('source');

    source.src = fonte.src;
    source.type = fonte.tipo || 'video/mp4';

    player.append(source);
  });

  player.append(
    document.createTextNode(
      'Seu navegador não oferece suporte à reprodução deste vídeo.'
    )
  );

  return player;
}


function criarPlayerYoutube(configuracao) {
  if (!configuracao.videoId && !configuracao.url) return null;

  const entrada = configuracao.url || configuracao.videoId;

  let videoId = entrada;

  try {
    if (entrada.includes('youtube.com') || entrada.includes('youtu.be')) {
      const url = new URL(entrada);

      if (url.hostname === 'youtu.be') {
        videoId = url.pathname.split('/').filter(Boolean)[0];
      } else if (url.pathname === '/watch') {
        videoId = url.searchParams.get('v');
      } else if (url.pathname.startsWith('/embed/')) {
        videoId = url.pathname.split('/')[2];
      } else {
        return null;
      }
    }
  } catch {
    return null;
  }

  if (!videoId || !/^[a-zA-Z0-9_-]{11}$/.test(videoId)) {
    return null;
  }

  const iframe = document.createElement('iframe');

  const parametros = new URLSearchParams({
    rel: '0',
    modestbranding: '1'
  });

  iframe.src = `https://www.youtube-nocookie.com/embed/${videoId}?${parametros}`;
  iframe.title = configuracao.tituloVideo || 'Vídeo incorporado';
  iframe.loading = 'lazy';

  iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
  iframe.allowFullscreen = true;

  return iframe;
}


function criarPlayer(configuracao) {
  const container = criarElemento('div', 'video__container');

  let player;

  if (configuracao.tipo === 'youtube') {
    player = criarPlayerYoutube(configuracao);
  } else {
    player = criarPlayerLocal(configuracao);
  }

  if (player) {
    container.append(player);
  }

  return container;
}

function criarLayoutPlayer(configuracao) {
  const secao = criarElemento('section', 'video video--player');

  secao.append(criarCabecalho(configuracao));
  secao.append(criarPlayer(configuracao));

  return secao;
}

function criarLayoutDividido(configuracao) {
  const secao = criarElemento('section', 'video video--dividido');

  const conteudo = criarElemento('div', 'video__conteudo');

  if (configuracao.etiqueta) {
    conteudo.append(
      criarElemento('span', 'video__etiqueta', configuracao.etiqueta)
    );
  }

  if (configuracao.titulo) {
    conteudo.append(
      criarElemento('h2', 'video__titulo', configuracao.titulo)
    );
  }

  if (configuracao.descricao) {
    conteudo.append(
      criarElemento('p', 'video__descricao', configuracao.descricao)
    );
  }

  if (configuracao.textoBotao && configuracao.href) {
    const botao = criarElemento(
      'a',
      'video__botao',
      configuracao.textoBotao
    );

    botao.href = configuracao.href;

    if (configuracao.href.startsWith('http')) {
      botao.target = '_blank';
      botao.rel = 'noopener noreferrer';
    }

    conteudo.append(botao);
  }

  secao.append(conteudo);
  secao.append(criarPlayer(configuracao));

  return secao;
}

function criarLayoutImersivo(configuracao) {
  const secao = criarElemento('section', 'video video--imersivo');

  if (configuracao.imagemFundo) {
    secao.style.backgroundImage =
      `linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.65)), url("${configuracao.imagemFundo.replace(/\\/g, '\\\\').replace(/"/g, '\\"')}")`;
  }

  secao.append(criarCabecalho(configuracao));
  secao.append(criarPlayer(configuracao));

  return secao;
}

/**
 * Cria uma seção de vídeo.
 *
 * Variações:
 * - player
 * - dividido
 * - imersivo
 *
 * Tipos de vídeo:
 * - local
 * - youtube
 */
export function criarVideo(configuracao = {}) {
  const variacao = configuracao.variacao || 'player';

  let secao;

  switch (variacao) {
    case 'dividido':
      secao = criarLayoutDividido(configuracao);
      break;

    case 'imersivo':
      secao = criarLayoutImersivo(configuracao);
      break;

    case 'player':
    default:
      secao = criarLayoutPlayer(configuracao);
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
