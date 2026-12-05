
/**
 * LA Landing Kit
 * Componente reutilizável da seção Sobre.
 *
 * Variações:
 * - institucional
 * - dividida
 * - editorial
 */

function criarElemento(tag, classe, texto = '') {
  const elemento = document.createElement(tag);

  if (classe) elemento.className = classe;
  if (texto) elemento.textContent = texto;

  return elemento;
}

function criarImagem(configuracao) {
  if (!configuracao.imagem) return null;

  const imagem = document.createElement('img');

  imagem.src = configuracao.imagem;
  imagem.alt = configuracao.textoAlternativo || '';
  imagem.loading = 'lazy';
  imagem.decoding = 'async';
  imagem.className = 'about__imagem';

  return imagem;
}

function criarConteudo(configuracao) {
  const conteudo = criarElemento('div', 'about__conteudo');

  if (configuracao.etiqueta) {
    conteudo.appendChild(
      criarElemento('span', 'about__etiqueta', configuracao.etiqueta)
    );
  }

  if (configuracao.titulo) {
    conteudo.appendChild(
      criarElemento('h2', 'about__titulo', configuracao.titulo)
    );
  }

  if (configuracao.descricao) {
    conteudo.appendChild(
      criarElemento('p', 'about__descricao', configuracao.descricao)
    );
  }

  if (configuracao.paragrafos?.length) {
    const textos = criarElemento('div', 'about__textos');

    configuracao.paragrafos.forEach((texto) => {
      textos.appendChild(
        criarElemento('p', 'about__texto', texto)
      );
    });

    conteudo.appendChild(textos);
  }

  if (configuracao.destaques?.length) {
    const lista = criarElemento('ul', 'about__destaques');

    configuracao.destaques.forEach((destaque) => {
      const item = criarElemento('li', 'about__destaque');

      if (destaque.icone) {
        const icone = criarElemento('i', `bi ${destaque.icone}`);

        icone.setAttribute('aria-hidden', 'true');
        item.appendChild(icone);
      }

      item.appendChild(
        criarElemento('span', '', destaque.texto)
      );

      lista.appendChild(item);
    });

    conteudo.appendChild(lista);
  }

  if (configuracao.botao) {
    const link = document.createElement('a');

    link.className = 'about__botao';
    link.href = configuracao.botao.href || '#';
    link.textContent = configuracao.botao.texto || 'Saiba mais';

    if (configuracao.botao.abrirNovaAba) {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    }

    conteudo.appendChild(link);
  }

  return conteudo;
}

/**
 * Cria uma seção Sobre configurável.
 */
export function criarAbout(configuracao = {}) {
  const variacao = configuracao.variacao || 'institucional';

  const variacoesPermitidas = [
    'institucional',
    'dividida',
    'editorial'
  ];

  if (!variacoesPermitidas.includes(variacao)) {
    console.warn(`Variação de About inválida: ${variacao}`);

    return document.createElement('section');
  }

  const secao = criarElemento(
    'section',
    `about about--${variacao}`
  );

  secao.setAttribute('aria-label', configuracao.ariaLabel || 'Sobre a empresa');

  if (configuracao.id) {
    secao.id = configuracao.id;
  }

  const container = criarElemento('div', 'about__container');
  const conteudo = criarConteudo(configuracao);

  if (variacao === 'institucional') {
    container.appendChild(conteudo);
  }

  if (variacao === 'dividida') {
    const imagem = criarImagem(configuracao);

    container.appendChild(conteudo);

    if (imagem) {
      const areaImagem = criarElemento('div', 'about__imagem-wrapper');
      areaImagem.appendChild(imagem);
      container.appendChild(areaImagem);
    }
  }

  if (variacao === 'editorial') {
    const cabecalho = criarElemento('div', 'about__editorial-header');

    if (configuracao.etiqueta) {
      cabecalho.appendChild(
        criarElemento('span', 'about__etiqueta', configuracao.etiqueta)
      );
    }

    if (configuracao.titulo) {
      cabecalho.appendChild(
        criarElemento('h2', 'about__titulo', configuracao.titulo)
      );
    }

    const corpo = criarElemento('div', 'about__editorial-body');

    const imagem = criarImagem(configuracao);

    if (imagem) {
      const areaImagem = criarElemento('div', 'about__imagem-wrapper');
      areaImagem.appendChild(imagem);
      corpo.appendChild(areaImagem);
    }

    const texto = criarElemento('div', 'about__editorial-texto');

    if (configuracao.descricao) {
      texto.appendChild(
        criarElemento('p', 'about__descricao', configuracao.descricao)
      );
    }

    (configuracao.paragrafos || []).forEach((paragrafo) => {
      texto.appendChild(
        criarElemento('p', 'about__texto', paragrafo)
      );
    });

    corpo.appendChild(texto);

    container.append(cabecalho, corpo);
  }

  if (variacao !== 'editorial') {
    // A imagem da variação dividida é criada separadamente.
    // A variação institucional utiliza apenas o conteúdo.
  }

  secao.appendChild(container);

  return secao;
}
