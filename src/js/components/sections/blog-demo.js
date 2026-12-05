
import { criarBlog } from './blog.js';

export function iniciarLaboratorioBlog() {
  const laboratorio = document.querySelector('#laboratorio-blog');

  if (!laboratorio) return;

  const artigos = [
    {
      categoria: 'Marketing',
      data: '20 de novembro de 2026',
      dataISO: '2026-11-20',
      titulo: 'Como fortalecer a presença digital da sua empresa',
      resumo: 'Descubra estratégias práticas para melhorar sua presença online e conquistar novos clientes.',
      imagem: '/images/blog-marketing.jpg',
      textoAlternativo: 'Profissional trabalhando em estratégias de marketing digital',
      href: '#',
      textoLink: 'Ler artigo'
    },
    {
      categoria: 'Tecnologia',
      data: '15 de novembro de 2026',
      dataISO: '2026-11-15',
      titulo: 'A importância de um site profissional',
      resumo: 'Entenda como um site bem desenvolvido pode transmitir confiança e gerar oportunidades.',
      imagem: '/images/blog-tecnologia.jpg',
      textoAlternativo: 'Pessoa trabalhando em um computador',
      href: '#',
      textoLink: 'Ler artigo'
    },
    {
      categoria: 'Negócios',
      data: '10 de novembro de 2026',
      dataISO: '2026-11-10',
      titulo: 'Organização para pequenos negócios',
      resumo: 'Conheça algumas práticas que ajudam a melhorar a gestão e a produtividade.',
      imagem: '/images/blog-negocios.jpg',
      textoAlternativo: 'Mesa de trabalho organizada',
      href: '#',
      textoLink: 'Ler artigo'
    },
    {
      categoria: 'Design',
      data: '05 de novembro de 2026',
      dataISO: '2026-11-05',
      titulo: 'O papel do design na experiência do usuário',
      resumo: 'Veja como decisões visuais podem tornar uma experiência digital mais intuitiva.',
      imagem: '/images/blog-design.jpg',
      textoAlternativo: 'Estudos de design em uma tela',
      href: '#',
      textoLink: 'Ler artigo'
    }
  ];

  const exemplos = [
    {
      nome: 'Cards',
      configuracao: {
        variacao: 'cards',
        etiqueta: 'Nosso blog',
        titulo: 'Conteúdos para ajudar você a crescer',
        descricao: 'Artigos, dicas e novidades sobre o universo dos negócios.',
        artigos
      }
    },
    {
      nome: 'Destaque',
      configuracao: {
        variacao: 'destaque',
        etiqueta: 'Em destaque',
        titulo: 'Explore nossos conteúdos',
        descricao: 'Confira o artigo principal e outras publicações.',
        artigoDestaque: artigos[0],
        artigos: artigos.slice(1, 4)
      }
    },
    {
      nome: 'Lista',
      configuracao: {
        variacao: 'lista',
        etiqueta: 'Publicações',
        titulo: 'Últimos artigos',
        descricao: 'Acompanhe nossas publicações mais recentes.',
        artigos
      }
    }
  ];

  exemplos.forEach((exemplo) => {
    const demonstracao = document.createElement('div');
    demonstracao.className = 'blog-demo-item';

    const etiqueta = document.createElement('h3');
    etiqueta.className = 'blog-demo-label';
    etiqueta.textContent = exemplo.nome;

    demonstracao.append(
      etiqueta,
      criarBlog(exemplo.configuracao)
    );

    laboratorio.append(demonstracao);
  });
}
