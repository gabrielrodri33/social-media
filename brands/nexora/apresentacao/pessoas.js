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
    exemplo: true, // falta: foto (e confirmar cargo e linhas 01/02 da experiência)
    nome: 'Gabriel',
    sobrenome: '',
    cargo: 'Sócio e desenvolvedor *full-stack*', // proposta, confirmar
    foto: null,
    numeros: [
      { valor: 5, prefixo: '+', sufixo: 'anos', rotulo: 'de *desenvolvimento*' },
      { valor: 3, prefixo: '+', sufixo: 'anos', rotulo: 'com dados na *saúde*' },
      { valor: 2, prefixo: '', sufixo: 'hospitais', rotulo: 'de *grande* porte em SP' },
    ],
    experiencia: [ // não repetir a cena de números: aqui entra o que isso vira para a clínica
      'Site e landing page *do zero*',
      'Relatório com dados *de verdade*',
      'Pós em Segurança *Cibernética*',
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
