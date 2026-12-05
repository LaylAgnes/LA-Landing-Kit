
/**
 * LA Landing Kit
 * Laboratório de demonstração dos serviços.
 */

import { criarServices } from './services.js';

export function iniciarLaboratorioServices() {
  const laboratorio = document.querySelector('#laboratorio-services');

  if (!laboratorio) return;

  const servicos = [
    {
      icone: 'stars',
      titulo: 'Limpeza de pele',
      descricao: 'Tratamento para renovação e cuidado da pele.',
      preco: 'A partir de R$ 120',
      imagem: '/images/servico-limpeza.jpg',
      textoAlternativo: 'Procedimento de limpeza de pele'
    },
    {
      icone: 'flower1',
      titulo: 'Massagem relaxante',
      descricao: 'Uma experiência de relaxamento e bem-estar.',
      preco: 'A partir de R$ 150',
      imagem: '/images/servico-massagem.jpg',
      textoAlternativo: 'Ambiente de massagem relaxante'
    },
    {
      icone: 'heart-pulse',
      titulo: 'Tratamento facial',
      descricao: 'Cuidados personalizados para sua pele.',
      preco: 'A partir de R$ 180',
      imagem: '/images/servico-facial.jpg',
      textoAlternativo: 'Tratamento facial profissional'
    }
  ];

  const variacoes = [
    {
      variacao: 'cards',
      subtitulo: 'Nossos tratamentos',
      titulo: 'Conheça nossos serviços',
      descricao: 'Soluções pensadas para seu bem-estar.'
    },
    {
      variacao: 'lista',
      subtitulo: 'Atendimento especializado',
      titulo: 'O que podemos fazer por você?',
      descricao: 'Conheça nossas opções de atendimento.'
    },
    {
      variacao: 'destaque',
      subtitulo: 'Experiências exclusivas',
      titulo: 'Nossos principais tratamentos',
      descricao: 'Conheça alguns dos nossos destaques.'
    }
  ];

  variacoes.forEach((configuracao) => {
    const area = document.createElement('div');

    area.classList.add('services-demo-item');

    const identificacao = document.createElement('span');

    identificacao.classList.add('services-demo-label');
    identificacao.textContent = `Layout: ${configuracao.variacao}`;

    const secao = criarServices({
      ...configuracao,
      servicos,
      botaoGeral: {
        texto: 'Agendar pelo WhatsApp',
        href: 'https://wa.me/5511999999999',
        abrirNovaAba: true
      }
    });

    area.append(identificacao, secao);
    laboratorio.appendChild(area);
  });
  
}

