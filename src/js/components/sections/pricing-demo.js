
/**
 * LA Landing Kit
 * Laboratório de demonstração do Pricing.
 */

import { criarPricing } from './pricing.js';

export function iniciarLaboratorioPricing() {
  const laboratorio = document.querySelector('#laboratorio-pricing');

  if (!laboratorio) return;

  const planos = [
    {
      id: 'basico',
      nome: 'Essencial',
      descricao: 'Para quem está começando.',
      preco: 'R$ 99',
      periodo: '/ mês',
      recursos: [
        'Atendimento padrão',
        'Acesso aos recursos básicos',
        'Suporte por e-mail'
      ],
      botao: {
        texto: 'Escolher Essencial',
        href: 'https://wa.me/5511999999999'
      }
    },
    {
      id: 'profissional',
      nome: 'Profissional',
      descricao: 'Para quem busca mais recursos.',
      precoAnterior: 'R$ 249',
      preco: 'R$ 179',
      periodo: '/ mês',
      destaque: true,
      selo: 'Mais popular',
      recursos: [
        'Atendimento prioritário',
        'Acesso aos recursos básicos',
        'Suporte por e-mail',
        'Relatórios avançados',
        'Recursos exclusivos'
      ],
      botao: {
        texto: 'Escolher Profissional',
        href: 'https://wa.me/5511999999999'
      }
    },
    {
      id: 'premium',
      nome: 'Premium',
      descricao: 'Para quem precisa de uma solução completa.',
      preco: 'R$ 299',
      periodo: '/ mês',
      recursos: [
        'Atendimento prioritário',
        'Acesso aos recursos básicos',
        'Suporte por e-mail',
        'Relatórios avançados',
        'Recursos exclusivos',
        'Consultoria personalizada'
      ],
      botao: {
        texto: 'Escolher Premium',
        href: 'https://wa.me/5511999999999'
      }
    }
  ];

  const variacoes = [
    {
      variacao: 'cards',
      titulo: 'Pricing Cards'
    },
    {
      variacao: 'tabela',
      titulo: 'Pricing Tabela'
    },
    {
      variacao: 'destaque',
      titulo: 'Pricing Destaque'
    }
  ];

  variacoes.forEach((item) => {
    const area = document.createElement('div');
    area.className = 'pricing-demo-item';

    const identificacao = document.createElement('span');
    identificacao.className = 'pricing-demo-label';
    identificacao.textContent = item.titulo;

    const secao = criarPricing({
      variacao: item.variacao,
      etiqueta: 'Nossos planos',
      titulo: 'Escolha a solução ideal para você',
      descricao: 'Planos pensados para diferentes necessidades e objetivos.',
      planos,
      observacao: 'Valores ilustrativos para demonstração do componente.'
    });

    area.append(identificacao, secao);
    laboratorio.appendChild(area);
  });
}
