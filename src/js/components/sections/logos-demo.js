
import { criarLogos } from './logos.js';

export function iniciarLaboratorioLogos() {
  const laboratorio = document.querySelector('#laboratorio-logos');

  if (!laboratorio) return;

  const marcas = [
    {
      nome: 'Nexora',
      imagem: '/images/logo-nexora.png',
      textoAlternativo: 'Logotipo Nexora'
    },
    {
      nome: 'Lumina',
      imagem: '/images/logo-lumina.png',
      textoAlternativo: 'Logotipo Lumina'
    },
    {
      nome: 'Vertex',
      imagem: '/images/logo-vertex.png',
      textoAlternativo: 'Logotipo Vertex'
    },
    {
      nome: 'Orbe',
      imagem: '/images/logo-orbe.png',
      textoAlternativo: 'Logotipo Orbe'
    },
    {
      nome: 'Áurea',
      imagem: '/images/logo-aurea.png',
      textoAlternativo: 'Logotipo Áurea'
    }
  ];

  const exemplos = [
    {
      nome: 'Grade',
      configuracao: {
        variacao: 'grade',
        etiqueta: 'Nossos parceiros',
        titulo: 'Marcas que fazem parte da nossa história',
        descricao: 'Uma rede de parceiros que cresce junto conosco.',
        marcas
      }
    },
    {
      nome: 'Faixa',
      configuracao: {
        variacao: 'faixa',
        titulo: 'Empresas que confiam no nosso trabalho',
        marcas
      }
    },
    {
      nome: 'Destaque',
      configuracao: {
        variacao: 'destaque',
        etiqueta: 'Parceria em destaque',
        titulo: 'Construindo resultados juntos',
        descricao: 'Conheça algumas das marcas que fazem parte dessa trajetória.',
        marcaDestaque: {
          nome: 'Lumina',
          imagem: '/images/logo-lumina.png',
          textoAlternativo: 'Logotipo Lumina'
        },
        marcas: marcas.filter((marca) => marca.nome !== 'Lumina')
      }
    }
  ];

  exemplos.forEach((exemplo) => {
    const demonstracao = document.createElement('div');
    demonstracao.className = 'logos-demo-item';

    const etiqueta = document.createElement('h3');
    etiqueta.className = 'logos-demo-label';
    etiqueta.textContent = exemplo.nome;

    demonstracao.append(
      etiqueta,
      criarLogos(exemplo.configuracao)
    );

    laboratorio.append(demonstracao);
  });
}
