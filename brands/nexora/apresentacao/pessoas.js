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
    exemplo: true, // falta: cargo, foto e os 3 números
    nome: 'Gabriel',
    sobrenome: '',
    cargo: 'Sócio e responsável por *tecnologia*', // sugestão, confirmar
    foto: null,
    numeros: [ // EXEMPLO: trocar por números reais
      { valor: 5, prefixo: '+', sufixo: 'anos', rotulo: 'de *desenvolvimento*' },
      { valor: 3, prefixo: '+', sufixo: 'anos', rotulo: 'com dados na *saúde*' },
      { valor: 4, prefixo: '', sufixo: 'hospitais', rotulo: 'de *grande* porte em SP' },
    ],
    experiencia: [
      'Desenvolvedor *full-stack*',
      'Dados em grandes *hospitais* de SP',
      'Pós-graduado em *Segurança* Cibernética',
    ],
  },

  joao: {
    exemplo: true, // falta: cargo, foto e as 3 linhas de experiência
    nome: 'João',
    sobrenome: '',
    cargo: 'Sócio e gestor de *tráfego* pago', // sugestão, confirmar
    foto: null,
    numeros: [
      { valor: 5, prefixo: '+', sufixo: 'anos', rotulo: 'em *tráfego* pago' },
      { valor: 1000000, prefixo: '+R$', sufixo: '', rotulo: '*investidos* em campanhas' },
      { valor: 7, prefixo: '+', sufixo: 'anos', rotulo: 'em *vendas*' },
    ],
    experiencia: [ // EXEMPLO: trocar
      'Google Ads e *Meta* Ads',
      'Campanhas para a *saúde*',
      'Do clique à *venda*',
    ],
  },
};
