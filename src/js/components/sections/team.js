
/**
 * LA Landing Kit
 * Componente reutilizável de apresentação de equipe.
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
  const cabecalho = criarElemento('div', 'team__cabecalho');

  if (configuracao.etiqueta) {
    cabecalho.appendChild(
      criarElemento('span', 'team__etiqueta', configuracao.etiqueta)
    );
  }

  if (configuracao.titulo) {
    cabecalho.appendChild(
      criarElemento('h2', 'team__titulo', configuracao.titulo)
    );
  }

  if (configuracao.descricao) {
    cabecalho.appendChild(
      criarElemento('p', 'team__descricao', configuracao.descricao)
    );
  }

  return cabecalho;
}

function criarRedesSociais(redes = []) {
  const lista = criarElemento('div', 'team__redes');

  redes.forEach((rede) => {
    if (!rede.href || !rede.icone) return;

    const link = criarElemento('a', 'team__rede');

    link.href = rede.href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.setAttribute(
      'aria-label',
      rede.ariaLabel || rede.nome || 'Rede social'
    );

    const icone = criarElemento('i', `bi ${rede.icone}`);
    icone.setAttribute('aria-hidden', 'true');

    link.appendChild(icone);
    lista.appendChild(link);
  });

  return lista;
}

function criarImagem(membro) {
  if (!membro.imagem) return null;

  const imagem = criarElemento('img', 'team__imagem');

  imagem.src = membro.imagem;
  imagem.alt = membro.textoAlternativo || `Foto de ${membro.nome}`;
  imagem.loading = 'lazy';
  imagem.decoding = 'async';

  return imagem;
}

function criarConteudo(membro) {
  const conteudo = criarElemento('div', 'team__conteudo');

  conteudo.appendChild(
    criarElemento('h3', 'team__nome', membro.nome)
  );

  if (membro.cargo) {
    conteudo.appendChild(
      criarElemento('span', 'team__cargo', membro.cargo)
    );
  }

  if (membro.descricao) {
    conteudo.appendChild(
      criarElemento('p', 'team__biografia', membro.descricao)
    );
  }

  if (membro.redesSociais?.length) {
    conteudo.appendChild(
      criarRedesSociais(membro.redesSociais)
    );
  }

  return conteudo;
}

function criarCard(membro) {
  const card = criarElemento('article', 'team__membro team__membro--card');

  const imagem = criarImagem(membro);

  if (imagem) {
    const areaImagem = criarElemento('div', 'team__imagem-wrapper');
    areaImagem.appendChild(imagem);
    card.appendChild(areaImagem);
  }

  card.appendChild(criarConteudo(membro));

  return card;
}

function criarCards(equipe) {
  const grade = criarElemento('div', 'team__grade');

  equipe.forEach((membro) => {
    grade.appendChild(criarCard(membro));
  });

  return grade;
}

function criarEditorial(membro) {
  const destaque = criarElemento(
    'article',
    'team__editorial'
  );

  const imagem = criarImagem(membro);

  if (imagem) {
    const areaImagem = criarElemento(
      'div',
      'team__editorial-imagem'
    );

    areaImagem.appendChild(imagem);
    destaque.appendChild(areaImagem);
  }

  destaque.appendChild(
    criarConteudo(membro)
  );

  return destaque;
}

function criarGrade(equipe) {
  const grade = criarElemento('div', 'team__grade team__grade--compacta');

  equipe.forEach((membro) => {
    const card = criarElemento(
      'article',
      'team__membro team__membro--compacto'
    );

    const imagem = criarImagem(membro);

    if (imagem) {
      const areaImagem = criarElemento(
        'div',
        'team__imagem-wrapper'
      );

      areaImagem.appendChild(imagem);
      card.appendChild(areaImagem);
    }

    card.appendChild(
      criarElemento('h3', 'team__nome', membro.nome)
    );

    if (membro.cargo) {
      card.appendChild(
        criarElemento('span', 'team__cargo', membro.cargo)
      );
    }

    if (membro.redesSociais?.length) {
      card.appendChild(
        criarRedesSociais(membro.redesSociais)
      );
    }

    grade.appendChild(card);
  });

  return grade;
}

export function criarTeam(configuracao = {}) {
  const {
    variacao = 'cards',
    id = 'equipe',
    etiqueta = '',
    titulo = 'Conheça nossa equipe',
    descricao = '',
    equipe = []
  } = configuracao;

  const variacoes = ['cards', 'editorial', 'grade'];

  const variacaoValida = variacoes.includes(variacao)
    ? variacao
    : 'cards';

  const secao = criarElemento(
    'section',
    `team team--${variacaoValida}`
  );

  secao.id = id;

  const container = criarElemento(
    'div',
    'container team__container'
  );

  container.appendChild(
    criarCabecalho({
      etiqueta,
      titulo,
      descricao
    })
  );

  let conteudo;

  switch (variacaoValida) {
    case 'editorial':
      conteudo = equipe.length
        ? criarEditorial(equipe[0])
        : criarElemento('div', 'team__editorial');

      break;

    case 'grade':
      conteudo = criarGrade(equipe);
      break;

    default:
      conteudo = criarCards(equipe);
  }

  container.appendChild(conteudo);
  secao.appendChild(container);

  return secao;
}
