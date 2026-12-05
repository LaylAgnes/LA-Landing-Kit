
/**
 * LA Landing Kit
 * Laboratório de demonstração do Team.
 */

import { criarTeam } from './team.js';

export function iniciarLaboratorioTeam() {
  const laboratorio = document.querySelector('#laboratorio-team');

  if (!laboratorio) return;

  const equipe = [
    {
      nome: 'Mariana Costa',
      cargo: 'Diretora Criativa',
      descricao: 'Responsável pela identidade visual e direção criativa dos projetos.',
      imagem: '/images/team-mariana.jpg',
      textoAlternativo: 'Retrato de Mariana Costa',
      redesSociais: [
        {
          nome: 'Instagram',
          icone: 'bi-instagram',
          href: 'https://instagram.com/',
          ariaLabel: 'Instagram de Mariana'
        },
        {
          nome: 'LinkedIn',
          icone: 'bi-linkedin',
          href: 'https://linkedin.com/',
          ariaLabel: 'LinkedIn de Mariana'
        }
      ]
    },
    {
      nome: 'Rafael Mendes',
      cargo: 'Desenvolvedor',
      descricao: 'Transforma ideias em experiências digitais funcionais e modernas.',
      imagem: '/images/team-rafael.jpg',
      textoAlternativo: 'Retrato de Rafael Mendes',
      redesSociais: [
        {
          nome: 'LinkedIn',
          icone: 'bi-linkedin',
          href: 'https://linkedin.com/',
          ariaLabel: 'LinkedIn de Rafael'
        }
      ]
    },
    {
      nome: 'Camila Ferreira',
      cargo: 'Marketing',
      descricao: 'Planeja estratégias para fortalecer marcas e conectar empresas ao público.',
      imagem: '/images/team-camila.jpg',
      textoAlternativo: 'Retrato de Camila Ferreira',
      redesSociais: [
        {
          nome: 'Instagram',
          icone: 'bi-instagram',
          href: 'https://instagram.com/',
          ariaLabel: 'Instagram de Camila'
        }
      ]
    },
    {
      nome: 'Lucas Almeida',
      cargo: 'Atendimento',
      descricao: 'Cuida do relacionamento com clientes e acompanha cada projeto.',
      imagem: '/images/team-lucas.jpg',
      textoAlternativo: 'Retrato de Lucas Almeida',
      redesSociais: []
    }
  ];

  const variacoes = [
    {
      variacao: 'cards',
      titulo: 'Team Cards'
    },
    {
      variacao: 'editorial',
      titulo: 'Team Editorial'
    },
    {
      variacao: 'grade',
      titulo: 'Team Grade'
    }
  ];

  variacoes.forEach((item) => {
    const area = document.createElement('div');
    area.className = 'team-demo-item';

    const identificacao = document.createElement('span');
    identificacao.className = 'team-demo-label';
    identificacao.textContent = item.titulo;

    const secao = criarTeam({
      variacao: item.variacao,
      etiqueta: 'Conheça nosso time',
      titulo: 'Pessoas que fazem acontecer',
      descricao: 'Uma equipe dedicada a transformar ideias em resultados.',
      equipe
    });

    area.append(identificacao, secao);
    laboratorio.appendChild(area);
  });
}
