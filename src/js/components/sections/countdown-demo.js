
import { criarCountdown } from './countdown.js';

export function iniciarLaboratorioCountdown() {
  const laboratorio = document.querySelector('#laboratorio-countdown');

  if (!laboratorio) return;

  // Data de teste: 7 dias a partir do momento em que a página é carregada.
  const dataTeste = new Date(
    Date.now() + 7 * 24 * 60 * 60 * 1000
  ).toISOString();

  const exemplos = [
    {
      nome: 'Clássico',
      configuracao: {
        variacao: 'classico',
        dataFinal: dataTeste,
        etiqueta: 'Prepare-se',
        titulo: 'Uma novidade está chegando',
        descricao: 'Estamos preparando algo especial para você.',
        mensagemFinal: 'O grande momento chegou!'
      }
    },
    {
      nome: 'Compacto',
      configuracao: {
        variacao: 'compacto',
        dataFinal: dataTeste,
        titulo: 'Oferta por tempo limitado',
        mensagemFinal: 'Oferta encerrada!'
      }
    },
    {
      nome: 'Destaque',
      configuracao: {
        variacao: 'destaque',
        dataFinal: dataTeste,
        etiqueta: 'Lançamento especial',
        titulo: 'Não perca essa oportunidade',
        descricao: 'A contagem já começou. Garanta sua participação.',
        textoBotao: 'Participar agora',
        href: '#',
        mensagemFinal: 'Inscrições encerradas!'
      }
    }
  ];

  exemplos.forEach((exemplo) => {
    const demonstracao = document.createElement('div');
    demonstracao.className = 'countdown-demo-item';

    const etiqueta = document.createElement('h3');
    etiqueta.className = 'countdown-demo-label';
    etiqueta.textContent = exemplo.nome;

    demonstracao.append(
      etiqueta,
      criarCountdown(exemplo.configuracao)
    );

    laboratorio.append(demonstracao);
  });
}
