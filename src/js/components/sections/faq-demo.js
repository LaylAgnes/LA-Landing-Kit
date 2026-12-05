
/**
 * LA Landing Kit
 * Laboratório de demonstração do FAQ.
 */

import { criarFAQ } from './faq.js';

export function iniciarLaboratorioFAQ() {
  const laboratorio = document.querySelector('#laboratorio-faq');

  if (!laboratorio) return;

  const perguntas = [
    {
      pergunta: 'Como posso agendar um atendimento?',
      resposta: 'Você pode entrar em contato diretamente pelo WhatsApp e escolher o melhor horário disponível.'
    },
    {
      pergunta: 'Quais formas de pagamento são aceitas?',
      resposta: 'Aceitamos Pix, dinheiro e cartões de crédito ou débito.'
    },
    {
      pergunta: 'Preciso agendar com antecedência?',
      resposta: 'Recomendamos o agendamento antecipado para garantir o horário de sua preferência.'
    },
    {
      pergunta: 'Posso cancelar ou remarcar meu horário?',
      resposta: 'Sim. Basta entrar em contato com nossa equipe para consultar as opções de remarcação.'
    },
    {
      pergunta: 'Onde fica o estabelecimento?',
      resposta: 'Estamos localizados em uma região de fácil acesso. Entre em contato para receber o endereço e as orientações.'
    },
    {
      pergunta: 'Como posso tirar outras dúvidas?',
      resposta: 'Nossa equipe está disponível pelo WhatsApp para ajudar com informações sobre serviços e atendimento.'
    }
  ];

  const variacoes = [
    {
      variacao: 'accordion',
      subtitulo: 'Central de ajuda',
      titulo: 'Perguntas frequentes',
      descricao: 'Encontre respostas para as dúvidas mais comuns.'
    },
    {
      variacao: 'lista',
      subtitulo: 'Informações importantes',
      titulo: 'Tudo o que você precisa saber',
      descricao: 'Informações claras para facilitar sua experiência.'
    },
    {
      variacao: 'minimalista',
      subtitulo: 'Dúvidas e respostas',
      titulo: 'Como podemos ajudar?',
      descricao: 'Separamos algumas informações para você.'
    }
  ];

  variacoes.forEach((configuracao, indice) => {
    const area = document.createElement('div');
    area.className = 'faq-demo-item';

    const identificacao = document.createElement('span');
    identificacao.className = 'faq-demo-label';
    identificacao.textContent = `Layout: ${configuracao.variacao}`;

    const secao = criarFAQ({
      ...configuracao,
      id: `faq-demo-${indice + 1}`,
      perguntas
    });

    area.append(identificacao, secao);
    laboratorio.appendChild(area);
  });
}
