
/**
 * LA Landing Kit
 * Laboratório de demonstração das Heroes.
 */

import { criarHero } from './hero.js';

export function iniciarLaboratorioHero() {
  const laboratorio = document.querySelector('#laboratorio-hero');

  if (!laboratorio) return;

  const exemplos = [
    {
      variacao: 'centralizada',
      subtitulo: 'Minimalismo e elegância',
      titulo: 'Sua marca merece destaque.',
      descricao: 'Uma apresentação clara, direta e elegante para sua empresa.',
      botoes: [
        {
          texto: 'Conhecer serviços',
          href: '#servicos'
        }
      ]
    },
    {
      variacao: 'dividida',
      subtitulo: 'Soluções profissionais',
      titulo: 'Transformamos ideias em resultados.',
      descricao: 'Apresente seus serviços com clareza e personalidade.',
      imagem: '/public/images/hero-dividida.png',
      textoAlternativo: 'Ambiente profissional moderno',
      botoes: [
        {
          texto: 'Solicitar orçamento',
          href: '#contato'
        }
      ]
    },
    {
      variacao: 'imersiva',
      altura: 'grande',
      subtitulo: 'Uma experiência diferente',
      titulo: 'Conecte-se com o extraordinário.',
      descricao: 'Uma imagem de fundo pode transformar a primeira impressão.',
      imagem: '/public/images/hero-imersiva.png',
      botoes: [
        {
          texto: 'Explorar',
          href: '#sobre'
        }
      ]
    },
    {
      variacao: 'editorial',
      subtitulo: 'Design com personalidade',
      titulo: 'Sua história merece ser contada.',
      descricao: 'Composição assimétrica e tipografia marcante.',
      imagem: '/public/images/hero-editorial.png',
      textoAlternativo: 'Fotografia editorial de ambiente',
      botoes: [
        {
          texto: 'Descobrir',
          href: '#sobre'
        }
      ]
    },
    {
      variacao: 'cinematografica',
      altura: 'tela-cheia',
      subtitulo: 'Uma experiência cinematográfica',
      titulo: 'Entre em um novo universo.',
      descricao: 'Movimento, atmosfera e identidade visual.',
      video: '/public/videos/hero.mp4',
      poster: '/public/images/hero-cinematografica.png',
      botoes: [
        {
          texto: 'Começar agora',
          href: '#contato'
        }
      ]
    }
  ];

  exemplos.forEach((configuracao) => {
    const area = document.createElement('div');

    area.classList.add('hero-demo-item');

    const identificacao = document.createElement('span');
    identificacao.classList.add('hero-demo-label');
    identificacao.textContent = `Variação: ${configuracao.variacao}`;

    const hero = criarHero(configuracao);

    area.append(identificacao, hero);
    laboratorio.appendChild(area);
  });
}

