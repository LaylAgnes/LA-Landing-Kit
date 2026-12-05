
import { criarVideo } from './video.js';

export function iniciarLaboratorioVideo() {
  const laboratorio = document.querySelector('#laboratorio-video');

  if (!laboratorio) return;

  
const exemplos = [
  {
    nome: 'Player',
    configuracao: {
      variacao: 'player',
      tipo: 'local',
      fontes: [
        {
          src: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
          tipo: 'video/mp4'
        }
      ],
      tituloVideo: 'Vídeo de demonstração',
      etiqueta: 'Conheça nosso trabalho',
      titulo: 'Uma experiência que vai além das palavras',
      descricao: 'Apresentamos um pouco do que fazemos e como podemos ajudar você.'
    }
  },
  {
    nome: 'Dividido',
    configuracao: {
      variacao: 'dividido',
      tipo: 'local',
      fontes: [
        {
          src: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
          tipo: 'video/mp4'
        }
      ],
      tituloVideo: 'Vídeo sobre nossa história',
      etiqueta: 'Nossa história',
      titulo: 'Conheça nossa maneira de trabalhar',
      descricao: 'Um espaço para apresentar processos, produtos e experiências.',
      textoBotao: 'Saiba mais',
      href: '#'
    }
  },
  {
    nome: 'Imersivo',
    configuracao: {
      variacao: 'imersivo',
      tipo: 'local',
      fontes: [
        {
          src: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
          tipo: 'video/mp4'
        }
      ],
      tituloVideo: 'Vídeo institucional de demonstração',
      imagemFundo: '/images/hero-cinematografica.png',
      etiqueta: 'Uma nova perspectiva',
      titulo: 'Transformando ideias em experiências',
      descricao: 'Conteúdo visual para apresentar sua marca de maneira envolvente.'
    }
  }
];


  exemplos.forEach((exemplo) => {
    const demonstracao = document.createElement('div');
    demonstracao.className = 'video-demo-item';

    const etiqueta = document.createElement('h3');
    etiqueta.className = 'video-demo-label';
    etiqueta.textContent = exemplo.nome;

    demonstracao.append(
      etiqueta,
      criarVideo(exemplo.configuracao)
    );

    laboratorio.append(demonstracao);
  });
}
