
/**
 * Componente Countdown.
 * Exibe uma contagem regressiva até uma data definida.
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
  const cabecalho = criarElemento('div', 'countdown__cabecalho');

  if (configuracao.etiqueta) {
    cabecalho.append(
      criarElemento('span', 'countdown__etiqueta', configuracao.etiqueta)
    );
  }

  if (configuracao.titulo) {
    cabecalho.append(
      criarElemento('h2', 'countdown__titulo', configuracao.titulo)
    );
  }

  if (configuracao.descricao) {
    cabecalho.append(
      criarElemento('p', 'countdown__descricao', configuracao.descricao)
    );
  }

  return cabecalho;
}

function criarUnidade(valor, rotulo) {
  const unidade = criarElemento('div', 'countdown__unidade');

  const numero = criarElemento(
    'strong',
    'countdown__numero',
    String(valor).padStart(2, '0')
  );

  const texto = criarElemento('span', 'countdown__rotulo', rotulo);

  unidade.append(numero, texto);

  return { unidade, numero };
}

function calcularTempo(dataFinal) {
  const agora = Date.now();
  const diferenca = dataFinal - agora;

  if (diferenca <= 0) {
    return null;
  }

  const totalSegundos = Math.floor(diferenca / 1000);

  const dias = Math.floor(totalSegundos / 86400);
  const horas = Math.floor((totalSegundos % 86400) / 3600);
  const minutos = Math.floor((totalSegundos % 3600) / 60);
  const segundos = totalSegundos % 60;

  return { dias, horas, minutos, segundos };
}

function criarContador(configuracao) {
  const contador = criarElemento('div', 'countdown__contador');

  const unidades = [
    criarUnidade(0, 'Dias'),
    criarUnidade(0, 'Horas'),
    criarUnidade(0, 'Minutos'),
    criarUnidade(0, 'Segundos')
  ];

  unidades.forEach(({ unidade }) => {
    contador.append(unidade);
  });

  const dataFinal = new Date(configuracao.dataFinal).getTime();

  const dataValida = Number.isFinite(dataFinal);

  const mensagemFinal =
    configuracao.mensagemFinal || 'Esta contagem regressiva terminou.';

  let intervalo = null;

  function atualizar() {
    if (!dataValida) {
      contador.textContent = 'Data inválida.';
      return;
    }

    const tempo = calcularTempo(dataFinal);

    if (!tempo) {
      clearInterval(intervalo);

      contador.replaceChildren(
        criarElemento('p', 'countdown__finalizado', mensagemFinal)
      );

      return;
    }

    const valores = [
      tempo.dias,
      tempo.horas,
      tempo.minutos,
      tempo.segundos
    ];

    unidades.forEach(({ numero }, indice) => {
      numero.textContent = String(valores[indice]).padStart(2, '0');
    });
  }

  atualizar();

  if (dataValida && dataFinal > Date.now()) {
    intervalo = setInterval(atualizar, 1000);
  }

  return contador;
}

function criarBotao(configuracao) {
  if (!configuracao.textoBotao || !configuracao.href) {
    return null;
  }

  const botao = criarElemento(
    'a',
    'countdown__botao',
    configuracao.textoBotao
  );

  botao.href = configuracao.href;

  if (configuracao.href.startsWith('http')) {
    botao.target = '_blank';
    botao.rel = 'noopener noreferrer';
  }

  return botao;
}

function criarLayoutClassico(configuracao) {
  const secao = criarElemento('section', 'countdown countdown--classico');

  secao.append(criarCabecalho(configuracao));
  secao.append(criarContador(configuracao));

  return secao;
}

function criarLayoutCompacto(configuracao) {
  const secao = criarElemento('section', 'countdown countdown--compacto');

  if (configuracao.titulo) {
    secao.append(
      criarElemento('h2', 'countdown__titulo', configuracao.titulo)
    );
  }

  secao.append(criarContador(configuracao));

  return secao;
}

function criarLayoutDestaque(configuracao) {
  const secao = criarElemento('section', 'countdown countdown--destaque');

  secao.append(criarCabecalho(configuracao));
  secao.append(criarContador(configuracao));

  const botao = criarBotao(configuracao);

  if (botao) {
    secao.append(botao);
  }

  return secao;
}

/**
 * Cria uma seção de contagem regressiva.
 *
 * Variações:
 * - classico
 * - compacto
 * - destaque
 */
export function criarCountdown(configuracao = {}) {
  const variacao = configuracao.variacao || 'classico';

  let secao;

  switch (variacao) {
    case 'compacto':
      secao = criarLayoutCompacto(configuracao);
      break;

    case 'destaque':
      secao = criarLayoutDestaque(configuracao);
      break;

    case 'classico':
    default:
      secao = criarLayoutClassico(configuracao);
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
