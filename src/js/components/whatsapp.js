
/**
 * LA Landing Kit
 * Gerador de links para WhatsApp.
 */

/**
 * Cria um botão de contato pelo WhatsApp.
 *
 * @param {Object} configuracao
 * @param {string} configuracao.telefone - Número com DDI e DDD.
 * @param {string} configuracao.mensagem - Mensagem inicial.
 * @param {string} configuracao.texto - Texto do botão.
 * @returns {HTMLAnchorElement}
 */
export function criarBotaoWhatsApp({
  telefone,
  mensagem = 'Olá! Gostaria de mais informações.',
  texto = 'Fale pelo WhatsApp'
}) {
  const numero = telefone.replace(/\D/g, '');

  if (!numero) {
    throw new Error('Informe um número de WhatsApp válido.');
  }

  const link = document.createElement('a');

  const mensagemCodificada = encodeURIComponent(mensagem);

  link.href = `https://wa.me/${numero}?text=${mensagemCodificada}`;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.classList.add('btn-custom', 'btn-whatsapp');

  const icone = document.createElement('i');
  icone.classList.add('bi', 'bi-whatsapp');
  icone.setAttribute('aria-hidden', 'true');

  const textoBotao = document.createElement('span');
  textoBotao.textContent = texto;

  link.append(icone, textoBotao);

  return link;
}

/**
 * Cria um botão flutuante de WhatsApp.
 *
 * @param {Object} configuracao - Configurações do botão.
 * @param {string} configuracao.telefone - Número com código do país e DDD.
 * @param {string} configuracao.mensagem - Mensagem inicial.
 * @param {string} configuracao.posicao - Posição: direita ou esquerda.
 * @returns {HTMLAnchorElement} Botão flutuante criado.
 */
export function criarBotaoWhatsAppFlutuante({
  telefone,
  mensagem = 'Olá! Gostaria de mais informações.',
  posicao = 'direita',
  ariaLabel = 'Fale conosco pelo WhatsApp'
}) {
  const numero = telefone.replace(/\D/g, '');

  if (numero.length < 10 || numero.length > 15) {
    throw new Error(
      'Informe um número válido com código do país e DDD.'
    );
  }

  const posicoesValidas = ['direita', 'esquerda'];

  if (!posicoesValidas.includes(posicao)) {
    throw new Error('A posição deve ser direita ou esquerda.');
  }

  const link = document.createElement('a');

  link.href = `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';

  link.classList.add(
    'whatsapp-flutuante',
    `whatsapp-flutuante--${posicao}`
  );

  link.setAttribute('aria-label', ariaLabel);
  link.title = ariaLabel;

  const icone = document.createElement('i');

  icone.classList.add('bi', 'bi-whatsapp');
  icone.setAttribute('aria-hidden', 'true');

  link.appendChild(icone);

  return link;
}