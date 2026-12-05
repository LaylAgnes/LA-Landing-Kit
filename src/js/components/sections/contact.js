
/**
 * LA Landing Kit
 * Componente reutilizável de contato.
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
  const cabecalho = criarElemento('div', 'contact__cabecalho');

  if (configuracao.etiqueta) {
    cabecalho.appendChild(
      criarElemento('span', 'contact__etiqueta', configuracao.etiqueta)
    );
  }

  if (configuracao.titulo) {
    cabecalho.appendChild(
      criarElemento('h2', 'contact__titulo', configuracao.titulo)
    );
  }

  if (configuracao.descricao) {
    cabecalho.appendChild(
      criarElemento('p', 'contact__descricao', configuracao.descricao)
    );
  }

  return cabecalho;
}

function criarLink(classe, icone, texto, href) {
  if (!href) return null;

  const link = criarElemento('a', classe);

  link.href = href;

  if (href.startsWith('http')) {
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  }

  if (icone) {
    const elementoIcone = criarElemento('i', `bi ${icone}`);
    elementoIcone.setAttribute('aria-hidden', 'true');
    link.appendChild(elementoIcone);
  }

  if (texto) {
    link.appendChild(
      criarElemento('span', '', texto)
    );
  }

  return link;
}

function criarInformacoes(contato = {}) {
  const informacoes = criarElemento('div', 'contact__informacoes');

  const itens = [
    {
      tipo: 'whatsapp',
      icone: 'bi-whatsapp',
      titulo: 'WhatsApp',
      valor: contato.whatsapp?.numero,
      href: contato.whatsapp?.numero
        ? `https://wa.me/${contato.whatsapp.numero.replace(/\D/g, '')}`
        : ''
    },
    {
      tipo: 'telefone',
      icone: 'bi-telephone',
      titulo: 'Telefone',
      valor: contato.telefone?.numero,
      href: contato.telefone?.numero
        ? `tel:${contato.telefone.numero.replace(/[^\d+]/g, '')}`
        : ''
    },
    {
      tipo: 'email',
      icone: 'bi-envelope',
      titulo: 'E-mail',
      valor: contato.email?.endereco,
      href: contato.email?.endereco
        ? `mailto:${contato.email.endereco}`
        : ''
    },
    {
      tipo: 'endereco',
      icone: 'bi-geo-alt',
      titulo: 'Endereço',
      valor: contato.endereco?.texto,
      href: contato.endereco?.href
    }
  ];

  itens.forEach((item) => {
    if (!item.valor) return;

    const bloco = criarElemento(
      'div',
      `contact__item contact__item--${item.tipo}`
    );

    const icone = criarElemento('i', `bi ${item.icone}`);
    icone.setAttribute('aria-hidden', 'true');

    const conteudo = criarElemento('div', 'contact__item-conteudo');

    conteudo.appendChild(
      criarElemento('h3', 'contact__item-titulo', item.titulo)
    );

    const link = criarLink(
      'contact__item-valor',
      '',
      item.valor,
      item.href
    );

    if (link) {
      conteudo.appendChild(link);
    } else {
      conteudo.appendChild(
        criarElemento('span', 'contact__item-valor', item.valor)
      );
    }

    bloco.append(icone, conteudo);
    informacoes.appendChild(bloco);
  });

  return informacoes;
}

function criarRedesSociais(redes = []) {
  const lista = criarElemento('div', 'contact__redes');

  redes.forEach((rede) => {
    const link = criarLink(
      'contact__rede',
      rede.icone,
      '',
      rede.href
    );

    if (!link) return;

    link.setAttribute(
      'aria-label',
      rede.ariaLabel || rede.nome || 'Rede social'
    );

    lista.appendChild(link);
  });

  return lista;
}

function criarFormulario(configuracao = {}) {
  const formulario = criarElemento('form', 'contact__formulario');

  formulario.setAttribute('method', 'POST');

  if (configuracao.action) {
    formulario.action = configuracao.action;
  }

  const campos = [
    {
      nome: 'nome',
      rotulo: 'Nome',
      tipo: 'text',
      placeholder: 'Seu nome completo',
      obrigatorio: true
    },
    {
      nome: 'email',
      rotulo: 'E-mail',
      tipo: 'email',
      placeholder: 'seu@email.com',
      obrigatorio: true
    },
    {
      nome: 'telefone',
      rotulo: 'Telefone',
      tipo: 'tel',
      placeholder: '(00) 00000-0000',
      obrigatorio: false
    }
  ];

  campos.forEach((campo) => {
    const grupo = criarElemento('div', 'contact__campo');

    const label = criarElemento(
      'label',
      'contact__label',
      campo.rotulo
    );

    const input = criarElemento('input', 'contact__input');

    input.type = campo.tipo;
    input.name = campo.nome;
    input.placeholder = campo.placeholder;
    input.required = campo.obrigatorio;

    label.htmlFor = `contact-${campo.nome}`;
    input.id = `contact-${campo.nome}`;

    grupo.append(label, input);
    formulario.appendChild(grupo);
  });

  const grupoMensagem = criarElemento('div', 'contact__campo');

  const labelMensagem = criarElemento(
    'label',
    'contact__label',
    'Mensagem'
  );

  const mensagem = criarElemento(
    'textarea',
    'contact__textarea'
  );

  mensagem.name = 'mensagem';
  mensagem.id = 'contact-mensagem';
  mensagem.placeholder = 'Como podemos ajudar?';
  mensagem.rows = 5;
  mensagem.required = true;

  labelMensagem.htmlFor = 'contact-mensagem';

  grupoMensagem.append(labelMensagem, mensagem);
  formulario.appendChild(grupoMensagem);

  const botao = criarElemento(
    'button',
    'contact__botao',
    configuracao.textoBotao || 'Enviar mensagem'
  );

  botao.type = 'submit';

  formulario.appendChild(botao);

  return formulario;
}

function criarContatoDireto(configuracao) {
  const conteudo = criarElemento('div', 'contact__direto');

  conteudo.appendChild(
    criarInformacoes(configuracao.contato)
  );

  if (configuracao.contato?.redesSociais?.length) {
    conteudo.appendChild(
      criarRedesSociais(configuracao.contato.redesSociais)
    );
  }

  return conteudo;
}

function criarContatoDividido(configuracao) {
  const conteudo = criarElemento('div', 'contact__dividido');

  const informacoes = criarContatoDireto(configuracao);

  const formulario = configuracao.formulario?.ativo
    ? criarFormulario(configuracao.formulario)
    : null;

  conteudo.appendChild(informacoes);

  if (formulario) {
    conteudo.appendChild(formulario);
  }

  return conteudo;
}

function criarContatoImersivo(configuracao) {
  const conteudo = criarElemento('div', 'contact__imersivo');

  if (configuracao.imagem) {
    const imagem = configuracao.imagem.replace(/\\/g, '\\\\').replace(/"/g, '\\"');

    conteudo.style.backgroundImage =
      `linear-gradient(rgba(12, 12, 15, 0.75), rgba(12, 12, 15, 0.9)), url("${imagem}")`;
  }

  conteudo.appendChild(
    criarElemento(
      'h3',
      'contact__imersivo-titulo',
      configuracao.tituloImersivo || 'Vamos conversar?'
    )
  );

  if (configuracao.descricaoImersiva) {
    conteudo.appendChild(
      criarElemento(
        'p',
        'contact__imersivo-descricao',
        configuracao.descricaoImersiva
      )
    );
  }

  const whatsapp = configuracao.contato?.whatsapp;

  if (whatsapp?.numero) {
    const numero = whatsapp.numero.replace(/\D/g, '');
    const mensagem = encodeURIComponent(
      whatsapp.mensagem || 'Olá! Gostaria de mais informações.'
    );

    const botao = criarLink(
      'contact__botao',
      'bi-whatsapp',
      whatsapp.textoBotao || 'Falar pelo WhatsApp',
      `https://wa.me/${numero}?text=${mensagem}`
    );

    if (botao) {
      conteudo.appendChild(botao);
    }
  }

  return conteudo;
}

export function criarContact(configuracao = {}) {
  const {
    variacao = 'direto',
    id = 'contato',
    etiqueta = '',
    titulo = 'Entre em contato',
    descricao = '',
    contato = {},
    formulario = {},
    imagem = ''
  } = configuracao;

  const variacoes = ['dividido', 'direto', 'imersivo'];

  const variacaoValida = variacoes.includes(variacao)
    ? variacao
    : 'direto';

  const secao = criarElemento(
    'section',
    `contact contact--${variacaoValida}`
  );

  secao.id = id;

  const container = criarElemento(
    'div',
    'container contact__container'
  );

  container.appendChild(
    criarCabecalho({
      etiqueta,
      titulo,
      descricao
    })
  );

  const dados = {
    contato,
    formulario,
    imagem
  };

  let conteudo;

  switch (variacaoValida) {
    case 'dividido':
      conteudo = criarContatoDividido(dados);
      break;

    case 'imersivo':
      conteudo = criarContatoImersivo({
        ...dados,
        tituloImersivo: configuracao.tituloImersivo,
        descricaoImersiva: configuracao.descricaoImersiva
      });
      break;

    default:
      conteudo = criarContatoDireto(dados);
  }

  container.appendChild(conteudo);
  secao.appendChild(container);

  return secao;
}
