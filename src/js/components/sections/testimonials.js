
/**
 * LA Landing Kit
 * Componente reutilizável de depoimentos.
 */

// Cria as estrelas da avaliação.
function criarAvaliacao(nota = 5) {
  const avaliacao = document.createElement('div');
  avaliacao.className = 'testimonials__rating';
  avaliacao.setAttribute('role', 'img');
  avaliacao.setAttribute('aria-label', `Avaliação: ${nota} de 5 estrelas`);

  for (let i = 0; i < 5; i++) {
    const estrela = document.createElement('i');

    estrela.className = i < nota
      ? 'bi bi-star-fill'
      : 'bi bi-star';

    estrela.setAttribute('aria-hidden', 'true');
    avaliacao.appendChild(estrela);
  }

  return avaliacao;
}

// Cria a identificação do cliente.
function criarCliente(cliente) {
  const identificacao = document.createElement('div');
  identificacao.className = 'testimonials__client';

  if (cliente.foto) {
    const foto = document.createElement('img');

    foto.className = 'testimonials__avatar';
    foto.src = cliente.foto;
    foto.alt = cliente.nome
      ? `Foto de ${cliente.nome}`
      : 'Foto do cliente';
    foto.loading = 'lazy';

    identificacao.appendChild(foto);
  }

  const dados = document.createElement('div');
  dados.className = 'testimonials__client-info';

  const nome = document.createElement('h3');
  nome.className = 'testimonials__client-name';
  nome.textContent = cliente.nome || 'Cliente';

  dados.appendChild(nome);

  if (cliente.cargo) {
    const cargo = document.createElement('span');
    cargo.className = 'testimonials__client-role';
    cargo.textContent = cliente.cargo;

    dados.appendChild(cargo);
  }

  identificacao.appendChild(dados);

  return identificacao;
}

// Cria um depoimento individual.
function criarDepoimento(depoimento) {
  const artigo = document.createElement('article');
  artigo.className = 'testimonials__item';

  artigo.appendChild(criarAvaliacao(depoimento.nota));

  const texto = document.createElement('blockquote');
  texto.className = 'testimonials__text';
  texto.textContent = `“${depoimento.texto}”`;

  artigo.appendChild(texto);

  if (depoimento.cliente) {
    artigo.appendChild(criarCliente(depoimento.cliente));
  }

  return artigo;
}

// Cria o cabeçalho da seção.
function criarCabecalho(configuracao) {
  const cabecalho = document.createElement('div');
  cabecalho.className = 'testimonials__header';

  if (configuracao.subtitulo) {
    const subtitulo = document.createElement('span');
    subtitulo.className = 'testimonials__subtitle';
    subtitulo.textContent = configuracao.subtitulo;

    cabecalho.appendChild(subtitulo);
  }

  const titulo = document.createElement('h2');
  titulo.className = 'testimonials__title';
  titulo.textContent = configuracao.titulo || 'O que nossos clientes dizem';

  cabecalho.appendChild(titulo);

  if (configuracao.descricao) {
    const descricao = document.createElement('p');
    descricao.className = 'testimonials__description';
    descricao.textContent = configuracao.descricao;

    cabecalho.appendChild(descricao);
  }

  return cabecalho;
}

// Cria os controles do carrossel.
function criarControles(carrossel) {
  const controles = document.createElement('div');
  controles.className = 'testimonials__controls';

  const anterior = document.createElement('button');
  anterior.type = 'button';
  anterior.className = 'testimonials__control';
  anterior.innerHTML = '<i class="bi bi-arrow-left" aria-hidden="true"></i>';
  anterior.setAttribute('aria-label', 'Depoimento anterior');

  const proximo = document.createElement('button');
  proximo.type = 'button';
  proximo.className = 'testimonials__control';
  proximo.innerHTML = '<i class="bi bi-arrow-right" aria-hidden="true"></i>';
  proximo.setAttribute('aria-label', 'Próximo depoimento');

  anterior.addEventListener('click', () => {
    carrossel.scrollBy({
      left: -carrossel.clientWidth,
      behavior: 'smooth'
    });
  });

  proximo.addEventListener('click', () => {
    carrossel.scrollBy({
      left: carrossel.clientWidth,
      behavior: 'smooth'
    });
  });

  controles.append(anterior, proximo);

  return controles;
}

/**
 * Cria uma seção de depoimentos.
 *
 * Variações:
 * - cards
 * - carrossel
 * - destaque
 */
export function criarTestimonials(configuracao = {}) {
  const {
    variacao = 'cards',
    titulo = 'O que nossos clientes dizem',
    subtitulo = '',
    descricao = '',
    depoimentos = []
  } = configuracao;

  const variacoesValidas = ['cards', 'carrossel', 'destaque'];

  if (!variacoesValidas.includes(variacao)) {
    throw new Error(`Variação de depoimentos inválida: ${variacao}`);
  }

  const secao = document.createElement('section');
  secao.className = `testimonials testimonials--${variacao}`;
  secao.id = configuracao.id || 'depoimentos';

  const container = document.createElement('div');
  container.className = 'container testimonials__container';

  const cabecalho = criarCabecalho({
    titulo,
    subtitulo,
    descricao
  });

  const grade = document.createElement('div');
  grade.className = 'testimonials__grid';

  depoimentos.forEach((depoimento) => {
    grade.appendChild(criarDepoimento(depoimento));
  });

  container.append(cabecalho, grade);

  if (variacao === 'carrossel') {
    container.appendChild(criarControles(grade));
  }

  secao.appendChild(container);

  return secao;
}
