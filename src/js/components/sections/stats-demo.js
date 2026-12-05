
import { criarStats } from './stats.js';

export function iniciarLaboratorioStats() {
  const laboratorio = document.querySelector('#laboratorio-stats');

  if (!laboratorio) return;

  const metricas = [
    {
      valor: '500+',
      titulo: 'Clientes atendidos',
      descricao: 'Pessoas que confiaram em nosso trabalho.',
      icone: 'bi-people'
    },
    {
      valor: '8 anos',
      titulo: 'De experiência',
      descricao: 'Atuação e evolução constante.',
      icone: 'bi-calendar-check'
    },
    {
      valor: '98%',
      titulo: 'Satisfação',
      descricao: 'Índice de satisfação dos clientes.',
      icone: 'bi-star'
    },
    {
      valor: '1.200+',
      titulo: 'Projetos realizados',
      descricao: 'Soluções entregues ao longo dos anos.',
      icone: 'bi-briefcase'
    }
  ];

  const exemplos = [
    {
      nome: 'Cards',
      configuracao: {
        variacao: 'cards',
        etiqueta: 'Nossos resultados',
        titulo: 'Números que representam nossa trajetória',
        descricao: 'Uma visão geral dos resultados alcançados.',
        metricas
      }
    },
    {
      nome: 'Faixa',
      configuracao: {
        variacao: 'faixa',
        metricas
      }
    },
    {
      nome: 'Destaque',
      configuracao: {
        variacao: 'destaque',
        etiqueta: 'Nossa trajetória',
        titulo: 'Experiência construída com resultados',
        descricao: 'Um indicador principal acompanhado de outros números importantes.',
        destaque: {
          valor: '10.000+',
          titulo: 'Atendimentos realizados',
          descricao: 'Experiências construídas com dedicação e qualidade.',
          icone: 'bi-trophy'
        },
        metricas: [
          {
            valor: '500+',
            titulo: 'Clientes',
            icone: 'bi-people'
          },
          {
            valor: '98%',
            titulo: 'Satisfação',
            icone: 'bi-star'
          }
        ]
      }
    }
  ];

  exemplos.forEach((exemplo) => {
    const demonstracao = document.createElement('div');
    demonstracao.className = 'stats-demo-item';

    const etiqueta = document.createElement('h3');
    etiqueta.className = 'stats-demo-label';
    etiqueta.textContent = exemplo.nome;

    demonstracao.append(
      etiqueta,
      criarStats(exemplo.configuracao)
    );

    laboratorio.append(demonstracao);
  });
}
