
/**
 * LA Landing Kit
 * Laboratório de demonstração dos CTAs.
 */

import { criarCTA } from './cta.js';

export function iniciarLaboratorioCTA() {
  const laboratorio = document.querySelector('#laboratorio-cta');

  if (!laboratorio) return;

  const variacoes = [
    {
      variacao: 'centralizado',
      subtitulo: 'Estamos esperando por você',
      titulo: 'Pronto para transformar sua experiência?',
      descricao: 'Entre em contato com nossa equipe e descubra como podemos ajudar.',
      botao: {
        texto: 'Falar pelo WhatsApp',
        href: 'https://wa.me/5511999999999',
        abrirNovaAba: true
      }
    },
    {
      variacao: 'dividido',
      subtitulo: 'Vamos conversar?',
      titulo: 'Seu próximo passo começa aqui.',
      descricao: 'Solicite um orçamento personalizado e encontre a solução ideal para suas necessidades.',
      botao: {
        texto: 'Solicitar orçamento',
        href: 'https://wa.me/5511999999999?text=Olá!%20Gostaria%20de%20solicitar%20um%20orçamento.',
        abrirNovaAba: true
      }
    },
    {
      variacao: 'imersivo',
      subtitulo: 'Uma nova experiência espera por você',
      titulo: 'Não deixe para depois o que pode começar hoje.',
      descricao: 'Conheça nossos serviços e dê o primeiro passo para alcançar seus objetivos.',
      imagem: '/images/cta-background.jpg',
      botao: {
        texto: 'Começar agora',
        href: 'https://wa.me/5511999999999',
        abrirNovaAba: true
      }
    }
  ];

  variacoes.forEach((configuracao, indice) => {
    const area = document.createElement('div');
    area.className = 'cta-demo-item';

    const identificacao = document.createElement('span');
    identificacao.className = 'cta-demo-label';
    identificacao.textContent = `Layout: ${configuracao.variacao}`;

    const secao = criarCTA({
      ...configuracao,
      id: `cta-demo-${indice + 1}`
    });

    area.append(identificacao, secao);
    laboratorio.appendChild(area);
  });
}
