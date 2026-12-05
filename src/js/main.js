
/**
 * LA Landing Kit
 * Inicialização dos componentes de demonstração.
 */

import { criarBotao } from './components/buttons.js';
import { criarCard } from './components/cards.js';
import {
  criarBotaoWhatsApp,
  criarBotaoWhatsAppFlutuante
} from './components/whatsapp.js';
import { criarCabecalho } from './components/navigation.js';
import { iniciarLaboratorioHero } from './components/sections/hero-demo.js';
import { iniciarLaboratorioServices } from './components/sections/services-demo.js';
import { iniciarLaboratorioBenefits } from './components/sections/benefits-demo.js';
import { iniciarLaboratorioTestimonials } from './components/sections/testimonials-demo.js';
import { iniciarLaboratorioFAQ } from './components/sections/faq-demo.js';
import { iniciarLaboratorioCTA } from './components/sections/cta-demo.js';
import { iniciarLaboratorioFooter } from './components/sections/footer-demo.js';
import { iniciarLaboratorioAbout } from './components/sections/about-demo.js';
import { iniciarLaboratorioGallery } from './components/sections/gallery-demo.js';
import { iniciarLaboratorioPricing } from './components/sections/pricing-demo.js';
import { iniciarLaboratorioProcess } from './components/sections/process-demo.js';
import { iniciarLaboratorioTeam } from './components/sections/team-demo.js';
import { iniciarLaboratorioContact } from './components/sections/contact-demo.js';
import { iniciarLaboratorioStats } from './components/sections/stats-demo.js';
import { iniciarLaboratorioLogos } from './components/sections/logos-demo.js';
import { iniciarLaboratorioBlog } from './components/sections/blog-demo.js';
import { iniciarLaboratorioLocation } from './components/sections/location-demo.js';
import { iniciarLaboratorioVideo } from './components/sections/video-demo.js';
import { iniciarLaboratorioCountdown } from './components/sections/countdown-demo.js';


// Cabeçalho de demonstração
const areaCabecalho = document.querySelector('#cabecalho-site');

if (areaCabecalho) {
  const cabecalho = criarCabecalho({
    nome: 'LA LANDING KIT',

    links: [
      { texto: 'Sobre', href: '#sobre' },
      { texto: 'Recursos', href: '#recursos' },
      { texto: 'Templates', href: '#templates' }
    ],

    botao: {
      texto: 'Explorar templates',
      href: '#templates',
      icone: 'arrow-up-right'
    }
  });

  areaCabecalho.appendChild(cabecalho);
}


// Área de botões
const areaBotoes = document.querySelector('#teste-botoes');

if (areaBotoes) {
  areaBotoes.append(
    criarBotao({
      texto: 'Botão principal',
      href: '#sobre',
      tipo: 'primary',
      icone: 'arrow-right'
    }),

    criarBotao({
      texto: 'Botão secundário',
      href: '#templates',
      tipo: 'secondary'
    })
  );
}

// Área de cards
const areaCards = document.querySelector('#teste-cards');

if (areaCards) {
  const recursos = [
    {
      icone: 'code-slash',
      titulo: 'Código organizado',
      descricao: 'Estrutura modular e fácil de manter.'
    },
    {
      icone: 'palette',
      titulo: 'Personalização',
      descricao: 'Identidade visual adaptável a cada cliente.'
    },
    {
      icone: 'lightning-charge',
      titulo: 'Agilidade',
      descricao: 'Componentes prontos para reutilização.'
    }
  ];

  recursos.forEach((recurso) => {
    const coluna = document.createElement('div');
    coluna.classList.add('col-md-4');

    coluna.appendChild(criarCard(recurso));
    areaCards.appendChild(coluna);
  });
}

// Área de WhatsApp
const areaWhatsApp = document.querySelector('#teste-whatsapp');

if (areaWhatsApp) {
  areaWhatsApp.appendChild(
    criarBotaoWhatsApp({
      telefone: '5511999999999',
      mensagem: 'Olá! Gostaria de conhecer seus serviços.',
      texto: 'Testar WhatsApp'
    })
  );
}


// Botão flutuante de WhatsApp
const configuracaoWhatsApp = {
  ativo: true,
  telefone: '5511999999999',
  mensagem: 'Olá! Gostaria de conhecer seus serviços.',
  posicao: 'direita'
};

if (configuracaoWhatsApp.ativo) {
  const botaoFlutuante = criarBotaoWhatsAppFlutuante({
    telefone: configuracaoWhatsApp.telefone,
    mensagem: configuracaoWhatsApp.mensagem,
    posicao: configuracaoWhatsApp.posicao
  });

  document.body.appendChild(botaoFlutuante);
}

iniciarLaboratorioHero();
iniciarLaboratorioServices();
iniciarLaboratorioBenefits();
iniciarLaboratorioTestimonials();
iniciarLaboratorioFAQ();
iniciarLaboratorioCTA();
iniciarLaboratorioFooter();
iniciarLaboratorioAbout();
iniciarLaboratorioGallery();
iniciarLaboratorioPricing();
iniciarLaboratorioProcess();
iniciarLaboratorioTeam();
iniciarLaboratorioContact();
iniciarLaboratorioStats();
iniciarLaboratorioLogos();
iniciarLaboratorioBlog();
iniciarLaboratorioLocation();
iniciarLaboratorioVideo();
iniciarLaboratorioCountdown();