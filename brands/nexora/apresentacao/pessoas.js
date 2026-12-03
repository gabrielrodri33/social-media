// Dados de cada vídeo de apresentação (Nexora, 15 s, 1080x1920).
//
// Marcação: *palavra* vira itálico serifado colorido. Use UMA por frase.
// foto: caminho relativo a esta pasta (ex.: "fotos/gabriel.jpg"), retrato de frente, ombros para cima.
//       Com foto: null, o vídeo mostra um espaço reservado.
// numeros: até 3. Cada um conta de 0 até "valor". Só número que vocês consigam comprovar
//          (regra da marca: sem promessa milagrosa; nada de faturamento ou pacientes garantidos).
// experiencia: 3 linhas curtas (até ~32 caracteres cada).
// exemplo: true mostra a faixa "DADOS DE EXEMPLO". Troque para false quando os dados forem reais.

window.PESSOAS = {
  gabriel: {
    exemplo: true,
    nome: 'Gabriel',
    sobrenome: '',
    cargo: 'Sócio e *estrategista* de tráfego',
    foto: null,
    numeros: [
      { valor: 5, prefixo: '+', sufixo: 'anos', rotulo: 'de *experiência* em marketing' },
      { valor: 40, prefixo: '+', sufixo: '', rotulo: 'clínicas *atendidas*' },
      { valor: 1200, prefixo: '', sufixo: '', rotulo: 'campanhas no *Google Ads*' },
    ],
    experiencia: [
      '*Google Ads* para saúde',
      'Landing pages de *agendamento*',
      'Relatório mensal *sem* enrolação',
    ],
  },

  joao: {
    exemplo: true,
    nome: 'João',
    sobrenome: '',
    cargo: 'Sócio e *diretor* de conteúdo',
    foto: null,
    numeros: [
      { valor: 7, prefixo: '+', sufixo: 'anos', rotulo: 'de *experiência* criativa' },
      { valor: 900, prefixo: '+', sufixo: '', rotulo: 'posts *publicados*' },
      { valor: 30, prefixo: '', sufixo: '', rotulo: 'marcas de *saúde*' },
    ],
    experiencia: [
      'Conteúdo que *explica*',
      'Identidade visual de *clínicas*',
      'Vídeo curto para *Reels*',
    ],
  },
};
