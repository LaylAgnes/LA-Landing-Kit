
/**
 * LA Landing Kit
 * Fábrica de cards reutilizáveis.
 */

/**
 * Cria um card de recurso ou serviço.
 *
 * @param {Object} configuracao
 * @param {string} configuracao.icone - Ícone Bootstrap.
 * @param {string} configuracao.titulo - Título do card.
 * @param {string} configuracao.descricao - Descrição do card.
 * @returns {HTMLElement}
 */
export function criarCard({
  icone,
  titulo,
  descricao
}) {
  const card = document.createElement('article');
  card.classList.add('card-custom');

  const elementoIcone = document.createElement('i');
  elementoIcone.classList.add('bi', `bi-${icone}`);
  elementoIcone.setAttribute('aria-hidden', 'true');

  const elementoTitulo = document.createElement('h3');
  elementoTitulo.textContent = titulo;

  const elementoDescricao = document.createElement('p');
  elementoDescricao.textContent = descricao;

  card.append(
    elementoIcone,
    elementoTitulo,
    elementoDescricao
  );

  return card;
}
