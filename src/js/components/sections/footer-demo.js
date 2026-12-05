
/**
 * LA Landing Kit
 * Laboratório de demonstração dos Footers.
 */

import { criarFooter } from './footer.js';

export function iniciarLaboratorioFooter() {
  const laboratorio = document.querySelector('#laboratorio-footer');

  if (!laboratorio) return;

  const dadosEmpresa = {
    nome: 'L.A Solutions',
    descricao: 'Transformamos ideias em experiências únicas, com qualidade e atenção a cada detalhe.',
    copyright: '© 2026 L.A Solutions. Todos os direitos reservados.',
    creditos: 'Desenvolvido com LA Landing Kit.',

    redesSociais: [
      {
        nome: 'Instagram',
        icone: 'bi-instagram',
        href: 'https://instagram.com'
      },
      {
        nome: 'Facebook',
        icone: 'bi-facebook',
        href: 'https://facebook.com'
      },
      {
        nome: 'WhatsApp',
        icone: 'bi-whatsapp',
        href: 'https://wa.me/5511999999999'
      }
    ],

    colunas: [
      {
        titulo: 'Navegação',
        links: [
          { texto: 'Início', href: '#inicio' },
          { texto: 'Sobre nós', href: '#sobre' },
          { texto: 'Serviços', href: '#servicos' }
        ]
      },
      {
        titulo: 'Informações',
        links: [
          { texto: 'Depoimentos', href: '#depoimentos' },
          { texto: 'Perguntas frequentes', href: '#faq' },
          { texto: 'Contato', href: '#contato' }
        ]
      },
      {
        titulo: 'Contato',
        links: [
          { texto: 'WhatsApp', href: 'https://wa.me/5511999999999' },
          { texto: 'E-mail', href: 'mailto:contato@exemplo.com' }
        ]
      }
    ]
  };

  const variacoes = [
    {
      variacao: 'simples',
      titulo: 'Footer Simples'
    },
    {
      variacao: 'completo',
      titulo: 'Footer Completo'
    },
    {
      variacao: 'premium',
      titulo: 'Footer Premium'
    }
  ];

  variacoes.forEach((item) => {
    const area = document.createElement('div');
    area.className = 'footer-demo-item';

    const identificacao = document.createElement('span');
    identificacao.className = 'footer-demo-label';
    identificacao.textContent = item.titulo;

    const footer = criarFooter({
      ...dadosEmpresa,
      variacao: item.variacao,
      id: `footer-demo-${item.variacao}`
    });

    area.append(identificacao, footer);
    laboratorio.appendChild(area);
  });
}
