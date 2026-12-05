
/**
 * LA Landing Kit
 * Laboratório de demonstração dos depoimentos.
 */

import { criarTestimonials } from './testimonials.js';

export function iniciarLaboratorioTestimonials() {
  const laboratorio = document.querySelector('#laboratorio-testimonials');

  if (!laboratorio) return;

  // Dados fictícios utilizados somente para demonstração.
  const depoimentos = [
    {
      nota: 5,
      texto: 'Fiquei muito satisfeita com o atendimento. A equipe foi atenciosa e o resultado superou minhas expectativas.',
      cliente: {
        nome: 'Mariana Costa',
        cargo: 'Cliente há 6 meses',
        foto: '/images/cliente-mariana.jpg'
      }
    },
    {
      nota: 5,
      texto: 'Profissionais excelentes, ambiente agradável e atendimento impecável. Recomendo muito!',
      cliente: {
        nome: 'Camila Oliveira',
        cargo: 'Cliente há 1 ano',
        foto: '/images/cliente-camila.jpg'
      }
    },
    {
      nota: 4,
      texto: 'Gostei bastante da experiência. O atendimento foi pontual e os serviços são de ótima qualidade.',
      cliente: {
        nome: 'Fernanda Souza',
        cargo: 'Cliente há 3 meses',
        foto: '/images/cliente-fernanda.jpg'
      }
    },
    {
      nota: 5,
      texto: 'Desde o primeiro contato fui muito bem atendida. Com certeza voltarei outras vezes.',
      cliente: {
        nome: 'Juliana Martins',
        cargo: 'Cliente frequente',
        foto: '/images/cliente-juliana.jpg'
      }
    },
    {
      nota: 5,
      texto: 'Uma experiência diferenciada. Dá para perceber o cuidado e a dedicação em cada detalhe.',
      cliente: {
        nome: 'Beatriz Almeida',
        cargo: 'Cliente há 8 meses',
        foto: '/images/cliente-beatriz.jpg'
      }
    }
  ];

  const variacoes = [
    {
      variacao: 'cards',
      subtitulo: 'Experiências reais',
      titulo: 'O que nossos clientes dizem',
      descricao: 'A satisfação de quem confia no nosso trabalho.'
    },
    {
      variacao: 'carrossel',
      subtitulo: 'Quem já experimentou recomenda',
      titulo: 'Histórias de satisfação',
      descricao: 'Confira algumas experiências de nossos clientes.'
    },
    {
      variacao: 'destaque',
      subtitulo: 'Nossa maior recompensa',
      titulo: 'A confiança dos nossos clientes',
      descricao: 'Cada experiência positiva representa nosso compromisso.'
    }
  ];

  variacoes.forEach((configuracao, indice) => {
    const area = document.createElement('div');
    area.className = 'testimonials-demo-item';

    const identificacao = document.createElement('span');
    identificacao.className = 'testimonials-demo-label';
    identificacao.textContent = `Layout: ${configuracao.variacao}`;

    const secao = criarTestimonials({
      ...configuracao,
      id: `depoimentos-demo-${indice + 1}`,
      depoimentos
    });

    area.append(identificacao, secao);
    laboratorio.appendChild(area);
  });
}
