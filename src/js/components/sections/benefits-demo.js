
/**
 * LA Landing Kit
 * Laboratório de demonstração dos benefícios.
 */

import { criarBenefits } from './benefits.js';

export function iniciarLaboratorioBenefits() {
  const laboratorio = document.querySelector('#laboratorio-benefits');

  if (!laboratorio) return;

  const beneficios = [
    {
      icone: 'shield-check',
      titulo: 'Profissionais qualificados',
      descricao: 'Atendimento realizado por profissionais preparados e experientes.',
      detalhe: 'Experiência e confiança'
    },
    {
      icone: 'clock',
      titulo: 'Agendamento flexível',
      descricao: 'Horários organizados para facilitar sua rotina.',
      detalhe: 'Mais praticidade'
    },
    {
      icone: 'heart',
      titulo: 'Atendimento personalizado',
      descricao: 'Cada cliente recebe atenção de acordo com suas necessidades.',
      detalhe: 'Cuidado individual'
    },
    {
      icone: 'award',
      titulo: 'Qualidade nos serviços',
      descricao: 'Compromisso com bons resultados em cada atendimento.',
      detalhe: 'Padrão de qualidade'
    },
    {
      icone: 'gem',
      titulo: 'Experiência diferenciada',
      descricao: 'Um ambiente pensado para proporcionar conforto e satisfação.',
      detalhe: 'Experiência premium'
    },
    {
      icone: 'headset',
      titulo: 'Suporte ao cliente',
      descricao: 'Comunicação direta para esclarecer dúvidas e orientar clientes.',
      detalhe: 'Acompanhamento próximo'
    }
  ];

  const variacoes = [
    {
      variacao: 'cards',
      subtitulo: 'Nossos diferenciais',
      titulo: 'Por que escolher nossos serviços?',
      descricao: 'Conheça os benefícios de contar com nossa equipe.'
    },
    {
      variacao: 'lista',
      subtitulo: 'Mais vantagens para você',
      titulo: 'Uma experiência completa',
      descricao: 'Tudo pensado para oferecer um atendimento melhor.'
    },
    {
      variacao: 'destaque',
      subtitulo: 'Qualidade em cada detalhe',
      titulo: 'O que nos torna diferentes?',
      descricao: 'Conheça os diferenciais que fazem parte do nosso trabalho.'
    }
  ];

  variacoes.forEach((configuracao, indice) => {
    const area = document.createElement('div');
    area.className = 'benefits-demo-item';

    const identificacao = document.createElement('span');
    identificacao.className = 'benefits-demo-label';
    identificacao.textContent = `Layout: ${configuracao.variacao}`;

    const secao = criarBenefits({
      ...configuracao,
      id: `beneficios-demo-${indice + 1}`,
      beneficios
    });

    area.append(identificacao, secao);
    laboratorio.appendChild(area);
  });
}
