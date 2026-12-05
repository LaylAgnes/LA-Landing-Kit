
/**
 * LA Landing Kit
 * Fábrica de cabeçalhos e menus de navegação.
 */

let contadorMenus = 0;

/**
 * Cria um cabeçalho configurável.
 *
 * @param {Object} configuracao
 * @param {string} configuracao.nome - Nome da marca.
 * @param {string} configuracao.logo - URL opcional da imagem da logo.
 * @param {Array} configuracao.links - Links da navegação.
 * @param {Object} configuracao.botao - Configuração do botão de conversão.
 * @returns {HTMLElement}
 */
export function criarCabecalho({
  nome = 'Minha empresa',
  logo = '',
  links = [],
  botao = null
} = {}) {
  const cabecalho = document.createElement('header');
  cabecalho.classList.add('site-header', 'site-header-custom');

  const menuId = `menu-principal-${++contadorMenus}`;

  const nav = document.createElement('nav');
  nav.classList.add('navbar', 'navbar-expand-lg');

  const container = document.createElement('div');
  container.classList.add('container');

  // Identidade da marca
  const marca = document.createElement('a');
  marca.classList.add('navbar-brand', 'brand');
  marca.href = '#inicio';
  marca.setAttribute('aria-label', `${nome} - início`);

  if (logo) {
    const imagem = document.createElement('img');
    imagem.src = logo;
    imagem.alt = nome;
    imagem.classList.add('brand-logo');

    marca.appendChild(imagem);
  } else {
    const nomeMarca = document.createElement('span');
    nomeMarca.classList.add('brand-name');
    nomeMarca.textContent = nome;

    marca.appendChild(nomeMarca);
  }

  // Botão do menu mobile
  const alternador = document.createElement('button');
  alternador.classList.add('navbar-toggler');
  alternador.type = 'button';
  alternador.setAttribute('data-bs-toggle', 'collapse');
  alternador.setAttribute('data-bs-target', `#${menuId}`);
  alternador.setAttribute('aria-controls', menuId);
  alternador.setAttribute('aria-expanded', 'false');
  alternador.setAttribute('aria-label', 'Abrir menu');

  const iconeMenu = document.createElement('i');
  iconeMenu.classList.add('bi', 'bi-list');
  iconeMenu.setAttribute('aria-hidden', 'true');

  alternador.appendChild(iconeMenu);

  // Área recolhível
  const menu = document.createElement('div');
  menu.classList.add('collapse', 'navbar-collapse');
  menu.id = menuId;

  const lista = document.createElement('ul');
  lista.classList.add('navbar-nav', 'ms-auto', 'align-items-lg-center');

  // Links de navegação
  links.forEach((link) => {
    const item = document.createElement('li');
    item.classList.add('nav-item');

    const ancora = document.createElement('a');
    ancora.classList.add('nav-link');
    ancora.href = link.href;
    ancora.textContent = link.texto;

    item.appendChild(ancora);
    lista.appendChild(item);
  });

  menu.appendChild(lista);

  // Botão de conversão opcional
  if (botao && botao.texto && botao.href) {
    const itemBotao = document.createElement('li');
    itemBotao.classList.add('nav-item', 'ms-lg-3');

    const ancoraBotao = document.createElement('a');
    ancoraBotao.classList.add('btn', 'btn-primary-custom');
    ancoraBotao.href = botao.href;
    ancoraBotao.textContent = botao.texto;

    if (botao.icone) {
      const iconeBotao = document.createElement('i');
      iconeBotao.classList.add('bi', `bi-${botao.icone}`);
      iconeBotao.setAttribute('aria-hidden', 'true');

      ancoraBotao.appendChild(iconeBotao);
    }

    itemBotao.appendChild(ancoraBotao);
    lista.appendChild(itemBotao);
  }

  // Montagem final
  container.append(marca, alternador, menu);
  nav.appendChild(container);
  cabecalho.appendChild(nav);

  return cabecalho;
}
