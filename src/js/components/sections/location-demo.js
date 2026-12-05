
import { criarLocation } from './location.js';

export function iniciarLaboratorioLocation() {
  const laboratorio = document.querySelector('#laboratorio-location');

  if (!laboratorio) return;

  const configuracaoBase = {
    etiqueta: 'Visite-nos',
    titulo: 'Estamos esperando por você',
    descricao: 'Encontre nossa unidade e venha conhecer nosso espaço.',
    endereco: {
      texto: 'Av. Paulista, 1000 - Bela Vista, São Paulo - SP'
    },
    contato: {
      telefone: '(11) 3333-4444'
    },
    horario: 'Segunda a sexta, das 9h às 18h',
    rota: 'https://www.google.com/maps/search/?api=1&query=Avenida+Paulista+1000+Sao+Paulo',
    textoBotaoRota: 'Como chegar',
    mapa: {
      src: 'https://www.google.com/maps?q=Avenida+Paulista+1000+Sao+Paulo&output=embed',
      titulo: 'Localização de exemplo na Avenida Paulista'
    }
  };

  const exemplos = [
    {
      nome: 'Mapa',
      configuracao: {
        ...configuracaoBase,
        variacao: 'mapa',
        titulo: 'Encontre nossa localização'
      }
    },
    {
      nome: 'Informações',
      configuracao: {
        ...configuracaoBase,
        variacao: 'informacoes',
        titulo: 'Informações de atendimento'
      }
    },
    {
      nome: 'Combinado',
      configuracao: {
        ...configuracaoBase,
        variacao: 'combinado'
      }
    }
  ];

  exemplos.forEach((exemplo) => {
    const demonstracao = document.createElement('div');
    demonstracao.className = 'location-demo-item';

    const etiqueta = document.createElement('h3');
    etiqueta.className = 'location-demo-label';
    etiqueta.textContent = exemplo.nome;

    demonstracao.append(
      etiqueta,
      criarLocation(exemplo.configuracao)
    );

    laboratorio.append(demonstracao);
  });
}
