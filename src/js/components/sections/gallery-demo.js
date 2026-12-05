
/**
 * LA Landing Kit
 * Laboratório de demonstração das galerias.
 */

import { criarGallery } from './gallery.js';

export function iniciarLaboratorioGallery() {
  const laboratorio = document.querySelector('#laboratorio-gallery');

  if (!laboratorio) return;

  const dadosGaleria = {
    etiqueta: 'Nosso portfólio',
    titulo: 'Conheça nosso trabalho',
    descricao: 'Cada projeto representa nosso compromisso com qualidade, criatividade e atenção aos detalhes.',

    imagens: [
      {
        imagem: '/images/gallery-01.jpg',
        textoAlternativo: 'Ambiente profissional moderno',
        titulo: 'Projeto moderno',
        legenda: 'Design pensado para proporcionar conforto.'
      },
      {
        imagem: '/images/gallery-02.jpg',
        textoAlternativo: 'Detalhes de um ambiente sofisticado',
        titulo: 'Detalhes sofisticados',
        legenda: 'Cada detalhe faz a diferença.'
      },
      {
        imagem: '/images/gallery-03.jpg',
        textoAlternativo: 'Trabalho profissional em destaque',
        titulo: 'Excelência',
        legenda: 'Qualidade em cada etapa.'
      },
      {
        imagem: '/images/gallery-04.jpg',
        textoAlternativo: 'Projeto com acabamento elegante',
        titulo: 'Acabamento',
        legenda: 'Cuidado do início ao fim.'
      },
      {
        imagem: '/images/gallery-05.jpg',
        textoAlternativo: 'Resultado de um projeto personalizado',
        titulo: 'Personalização',
        legenda: 'Soluções adaptadas a cada cliente.'
      },
      {
        imagem: '/images/gallery-06.jpg',
        textoAlternativo: 'Ambiente com decoração contemporânea',
        titulo: 'Experiência',
        legenda: 'Um resultado que impressiona.'
      }
    ]
  };

  const variacoes = [
    {
      variacao: 'grid',
      titulo: 'Gallery Grid'
    },
    {
      variacao: 'masonry',
      titulo: 'Gallery Masonry'
    },
    {
      variacao: 'destaque',
      titulo: 'Gallery Destaque'
    }
  ];

  variacoes.forEach((item) => {
    const area = document.createElement('div');
    area.className = 'gallery-demo-item';

    const identificacao = document.createElement('span');
    identificacao.className = 'gallery-demo-label';
    identificacao.textContent = item.titulo;

    const galeria = criarGallery({
      ...dadosGaleria,
      variacao: item.variacao,
      id: `gallery-demo-${item.variacao}`
    });

    area.append(identificacao, galeria);
    laboratorio.appendChild(area);
  });
}
