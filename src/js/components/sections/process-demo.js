
/**
 * LA Landing Kit
 * Laboratório de demonstração do Process.
 */

import { criarProcess } from './process.js';

export function iniciarLaboratorioProcess() {
  const laboratorio = document.querySelector('#laboratorio-process');

  if (!laboratorio) return;

  const etapas = [
    {
      titulo: 'Primeiro contato',
      descricao: 'Entendemos suas necessidades, objetivos e expectativas.',
      icone: 'bi-chat-dots'
    },
    {
      titulo: 'Planejamento',
      descricao: 'Definimos a estratégia e organizamos todas as etapas do projeto.',
      icone: 'bi-clipboard-check'
    },
    {
      titulo: 'Desenvolvimento',
      descricao: 'Colocamos o planejamento em prática com atenção aos detalhes.',
      icone: 'bi-code-slash'
    },
    {
      titulo: 'Entrega',
      descricao: 'Apresentamos o resultado final e orientamos os próximos passos.',
      icone: 'bi-rocket-takeoff'
    }
  ];

  const variacoes = [
    {
      variacao: 'timeline',
      titulo: 'Process Timeline'
    },
    {
      variacao: 'cards',
      titulo: 'Process Cards'
    },
    {
      variacao: 'lista',
      titulo: 'Process Lista'
    }
  ];

  variacoes.forEach((item) => {
    const area = document.createElement('div');
    area.className = 'process-demo-item';

    const identificacao = document.createElement('span');
    identificacao.className = 'process-demo-label';
    identificacao.textContent = item.titulo;

    const secao = criarProcess({
      variacao: item.variacao,
      etiqueta: 'Nosso processo',
      titulo: 'Da ideia à entrega',
      descricao: 'Conheça as etapas que transformam um planejamento em resultado.',
      etapas
    });

    area.append(identificacao, secao);
    laboratorio.appendChild(area);
  });
}
