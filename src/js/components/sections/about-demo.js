
/**
 * LA Landing Kit
 * Laboratório de demonstração da seção About.
 */

import { criarAbout } from './about.js';

export function iniciarLaboratorioAbout() {
  const laboratorio = document.querySelector('#laboratorio-about');

  if (!laboratorio) return;

  const dadosEmpresa = {
    etiqueta: 'Conheça nossa história',

    titulo: 'Criamos experiências que fazem a diferença.',

    descricao:
      'Acreditamos que cada negócio possui uma história única. Nosso trabalho é transformar essa essência em experiências que conectam pessoas.',

    paragrafos: [
      'Nossa trajetória começou com um propósito simples: oferecer soluções de qualidade, construídas com dedicação, criatividade e atenção aos detalhes.',

      'Ao longo do caminho, desenvolvemos uma maneira própria de trabalhar, valorizando cada cliente e buscando resultados que realmente façam diferença.'
    ],

    imagem: '/images/about-equipe.jpg',

    textoAlternativo: 'Equipe trabalhando em um ambiente profissional',

    destaques: [
      {
        icone: 'bi-patch-check',
        texto: 'Profissionais qualificados'
      },
      {
        icone: 'bi-heart',
        texto: 'Atendimento humanizado'
      },
      {
        icone: 'bi-stars',
        texto: 'Qualidade em cada detalhe'
      },
      {
        icone: 'bi-hand-thumbs-up',
        texto: 'Compromisso com resultados'
      }
    ],

    botao: {
      texto: 'Conheça nossos serviços',
      href: '#servicos'
    }
  };

  const variacoes = [
    {
      variacao: 'institucional',
      titulo: 'About Institucional'
    },
    {
      variacao: 'dividida',
      titulo: 'About Dividida'
    },
    {
      variacao: 'editorial',
      titulo: 'About Editorial'
    }
  ];

  variacoes.forEach((item) => {
    const area = document.createElement('div');
    area.className = 'about-demo-item';

    const identificacao = document.createElement('span');
    identificacao.className = 'about-demo-label';
    identificacao.textContent = item.titulo;

    const secao = criarAbout({
      ...dadosEmpresa,
      variacao: item.variacao,
      id: `about-demo-${item.variacao}`
    });

    area.append(identificacao, secao);
    laboratorio.appendChild(area);
  });
}
