
/**
 * LA Landing Kit
 * Componente reutilizável de rodapé.
 *
 * Variações:
 * - simples
 * - completo
 * - premium
 */

function criarElemento(tag, classe, texto = '') {
  const elemento = document.createElement(tag);

  if (classe) elemento.className = classe;
  if (texto) elemento.textContent = texto;

  return elemento;
}

function criarLink({ texto, href = '#', novaAba = false }) {
  const link = document.createElement('a');

  link.className = 'footer__link';
  link.href = href;
  link.textContent = texto;

  if (novaAba) {
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  }

  return link;
}

function criarMarca(configuracao) {
  const marca = criarElemento('div', 'footer__marca');

  if (configuracao.logo) {
    const imagem = document.createElement('img');

    imagem.src = configuracao.logo;
    imagem.alt = configuracao.nome || 'Logo';
    imagem.className = 'footer__logo';

    marca.appendChild(imagem);
  } else {
    marca.appendChild(
      criarElemento('span', 'footer__nome', configuracao.nome || 'Empresa')
    );
  }

  if (configuracao.descricao) {
    marca.appendChild(
      criarElemento('p', 'footer__descricao', configuracao.descricao)
    );
  }

  return marca;
}

function criarRedesSociais(redes = []) {
  const container = criarElemento('div', 'footer__redes');

  redes.forEach((rede) => {
    const link = document.createElement('a');

    link.className = 'footer__rede';
    link.href = rede.href || '#';
    link.setAttribute('aria-label', rede.nome || 'Rede social');

    if (rede.icone) {
      const icone = document.createElement('i');

      icone.className = `bi ${rede.icone}`;
      icone.setAttribute('aria-hidden', 'true');

      link.appendChild(icone);
    } else {
      link.textContent = rede.nome || 'Rede';
    }

    if (rede.novaAba !== false) {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    }

    container.appendChild(link);
  });

  return container;
}

function criarColuna(coluna) {
  const container = criarElemento('div', 'footer__coluna');

  container.appendChild(
    criarElemento('h3', 'footer__titulo', coluna.titulo)
  );

  const lista = criarElemento('ul', 'footer__lista');

  (coluna.links || []).forEach((item) => {
    const elemento = criarElemento('li', 'footer__item');

    elemento.appendChild(criarLink(item));
    lista.appendChild(elemento);
  });

  container.appendChild(lista);

  return container;
}

function criarRodape(configuracao) {
  const rodape = criarElemento('footer', 'footer__rodape');

  const ano = configuracao.ano || new Date().getFullYear();

  const copyright = criarElemento(
    'p',
    'footer__copyright',
    configuracao.copyright ||
      `© ${ano} ${configuracao.nome || 'Empresa'}. Todos os direitos reservados.`
  );

  rodape.appendChild(copyright);

  if (configuracao.creditos) {
    rodape.appendChild(
      criarElemento('p', 'footer__creditos', configuracao.creditos)
    );
  }

  return rodape;
}

/**
 * Cria o Footer de acordo com a variação escolhida.
 */
export function criarFooter(configuracao = {}) {
  const variacao = configuracao.variacao || 'completo';

  const variacoesPermitidas = ['simples', 'completo', 'premium'];

  if (!variacoesPermitidas.includes(variacao)) {
    console.warn(`Variação de Footer inválida: ${variacao}`);

    return document.createElement('footer');
  }

  const footer = criarElemento(
    'footer',
    `footer footer--${variacao}`
  );

  if (configuracao.id) {
    footer.id = configuracao.id;
  }

  const container = criarElemento('div', 'footer__container');

  container.appendChild(criarMarca(configuracao));

  // Rodapé simples: marca, redes sociais e direitos autorais.
  if (variacao === 'simples') {
    if (configuracao.redesSociais?.length) {
      container.appendChild(
        criarRedesSociais(configuracao.redesSociais)
      );
    }
  }

  // Rodapé completo: marca, colunas e redes sociais.
  if (variacao === 'completo') {
    const conteudo = criarElemento('div', 'footer__conteudo');

    (configuracao.colunas || []).forEach((coluna) => {
      conteudo.appendChild(criarColuna(coluna));
    });

    container.appendChild(conteudo);

    if (configuracao.redesSociais?.length) {
      container.appendChild(
        criarRedesSociais(configuracao.redesSociais)
      );
    }
  }

  // Rodapé premium: marca em destaque, colunas e redes sociais.
  if (variacao === 'premium') {
    const conteudo = criarElemento('div', 'footer__conteudo');

    (configuracao.colunas || []).forEach((coluna) => {
      conteudo.appendChild(criarColuna(coluna));
    });

    container.appendChild(conteudo);

    if (configuracao.redesSociais?.length) {
      container.appendChild(
        criarRedesSociais(configuracao.redesSociais)
      );
    }
  }

  footer.appendChild(container);
  footer.appendChild(criarRodape(configuracao));

  return footer;
}
