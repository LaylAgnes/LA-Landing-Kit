
/**
 * LA Landing Kit
 * Fábrica de botões reutilizáveis.
 */

/**
 * Cria um botão em formato de link.
 *
 * @param {Object} configuracao
 * @param {string} configuracao.texto - Texto do botão.
 * @param {string} configuracao.href - Destino do link.
 * @param {string} configuracao.tipo - primary ou secondary.
 * @param {string} configuracao.icone - Nome do ícone Bootstrap.
 * @returns {HTMLAnchorElement}
 */
export function criarBotao({
  texto,
  href = '#',
  tipo = 'primary',
  icone = ''
}) {
  const botao = document.createElement('a');

  botao.classList.add('btn-custom', `btn-custom--${tipo}`);
  botao.href = href;
  botao.textContent = texto;

  if (icone) {
    const elementoIcone = document.createElement('i');

    elementoIcone.classList.add('bi', `bi-${icone}`);
    elementoIcone.setAttribute('aria-hidden', 'true');

    botao.appendChild(elementoIcone);
  }

  return botao;
}
