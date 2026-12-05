
/**
 * LA Landing Kit
 * Laboratório de demonstração do Contact.
 */

import { criarContact } from './contact.js';

export function iniciarLaboratorioContact() {
  const laboratorio = document.querySelector('#laboratorio-contact');

  if (!laboratorio) return;

  const contato = {
    whatsapp: {
      numero: '5511999999999',
      mensagem: 'Olá! Gostaria de conhecer os serviços.',
      textoBotao: 'Conversar pelo WhatsApp'
    },

    telefone: {
      numero: '(11) 3333-4444'
    },

    email: {
      endereco: 'contato@exemplo.com'
    },

    endereco: {
      texto: 'Av. Paulista, 1000 - São Paulo/SP',
      href: 'https://maps.google.com/?q=Av+Paulista+1000+Sao+Paulo'
    },

    redesSociais: [
      {
        nome: 'Instagram',
        icone: 'bi-instagram',
        href: 'https://instagram.com/',
        ariaLabel: 'Instagram da empresa'
      },
      {
        nome: 'Facebook',
        icone: 'bi-facebook',
        href: 'https://facebook.com/',
        ariaLabel: 'Facebook da empresa'
      },
      {
        nome: 'LinkedIn',
        icone: 'bi-linkedin',
        href: 'https://linkedin.com/',
        ariaLabel: 'LinkedIn da empresa'
      }
    ]
  };

  const variacoes = [
    {
      variacao: 'dividido',
      titulo: 'Contact Dividido',
      formulario: {
        ativo: true,
        textoBotao: 'Enviar mensagem'
      }
    },
    {
      variacao: 'direto',
      titulo: 'Contact Direto'
    },
    {
      variacao: 'imersivo',
      titulo: 'Contact Imersivo',
      imagem: '/images/contact-background.jpg',
      tituloImersivo: 'Vamos tirar seu projeto do papel?',
      descricaoImersiva: 'Entre em contato e descubra como podemos ajudar.'
    }
  ];

  variacoes.forEach((item) => {
    const area = document.createElement('div');
    area.className = 'contact-demo-item';

    const identificacao = document.createElement('span');
    identificacao.className = 'contact-demo-label';
    identificacao.textContent = item.titulo;

    const secao = criarContact({
      variacao: item.variacao,
      etiqueta: 'Fale conosco',
      titulo: 'Estamos prontos para ajudar',
      descricao: 'Escolha o melhor canal para conversar com nossa equipe.',
      contato,
      formulario: item.formulario || {},
      imagem: item.imagem,
      tituloImersivo: item.tituloImersivo,
      descricaoImersiva: item.descricaoImersiva
    });

    area.append(identificacao, secao);
    laboratorio.appendChild(area);
  });
}