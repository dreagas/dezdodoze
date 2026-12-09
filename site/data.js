/* ==========================================================================
   DADOS DO SITE — DEZDODOZE (10/12)
   Edite textos, legendas, fotos, figurinhas, números do Wrapped e a carta aqui!
   ========================================================================== */

window.SITE_DATA = {
  // Ato 0: Tela inicial da Caixa de Presente
  presente: {
    selo: 'FELIZ ANIVERSÁRIO DE NAMORO AMOREEECOOO - 10 / 12',
    tituloJanela: 'PRESENTE_SECRETO.EXE',
    chamada: 'CHEGOU UM PRESENTE MUUUUY ESPECIAL',
    subchamada: 'Clique várias vezes na caixa de presente para abrir ele',
    totalCliques: 5,
    atrasoTransicaoMs: 2600,
    mensagemInicial: 'Clica em miim! Eu sou um presente só seu(0/5)',
    mensagensCliques: [
      'Eita que clique forte momoxin 😯 (1/5)',
      'Vuxê é incrível! Mas como pode ser tão forte? (2/5)',
      'Assim vai rasgar o bixin todinho! aaaaaaaaaaaaaa (3/5)',
      'Acho que já dá pra ver um pouco dentro do presente (4/5)',
      'Issooooo! Agora é só aproveitaaaar 🥳🤗 (5/5)'
    ]
  },

  // Sons personalizados (coloque os arquivos em site/assets/sons/ e informe o caminho aqui)
  // Exemplo: presenteAbrir: 'assets/sons/fanfarra.mp3'
  sons: {
    presenteRasgar: '',
    presenteAbrir: '',
    cliqueBotao: '',
    virarPolaroid: '',
    raspar: '',
    premioMaior: '',
    carimbo: '',
    musicaFundo: ''
  },

  // Ato 1: Hero / Chegada após abrir o presente
  hero: {
    janelaTitulo: 'STATUS: COMEMORANDO NOSSO AMOR',
    seloTopo: '10 DE DEZEMBRO',
    titulo: 'FELIZ 10/12!',
    subtitulo: 'Uma cápsula colorida das nossas memórias, piadas internas, fotos e figurinhas — feita só para a gente.',
    badges: [
      { texto: '★ VERDE MUSGO EDITION', cor: 'verde-musgo' },
      { texto: '100% NOSSO JEITO', cor: 'rosa-leve' },
      { texto: 'DESLIZE PARA EXPLORAR ↓', cor: 'amarelo-pastel' }
    ]
  },

  // Ato 2: Mural de Polaroids Arrastáveis (duplo clique ou botão para virar!)
  polaroids: [
    {
      id: 'pol-1',
      imagem: 'assets/fotos/foto-01.svg',
      legenda: 'Nosso primeiro registro favorito',
      data: 'CAPÍTULO 01',
      verso: 'Aqui vai uma lembrança especial ou recadinho secreto escrito atrás da foto! (Edite no data.js)',
      corFita: 'var(--cor-vermelho-pop)',
      rotacaoInicial: -5,
      x: 4,
      y: 6
    },
    {
      id: 'pol-2',
      imagem: 'assets/fotos/foto-02.svg',
      legenda: 'Aquele dia que a gente riu até doer',
      data: 'MOMENTO #02',
      verso: 'Não importa quantas vezes a gente lembre disso, sempre dá vontade de rir de novo.',
      corFita: 'var(--cor-verde-musgo)',
      rotacaoInicial: 4,
      x: 34,
      y: 3
    },
    {
      id: 'pol-3',
      imagem: 'assets/fotos/foto-03.svg',
      legenda: 'Passeio inesquecível',
      data: 'MOMENTO #03',
      verso: 'Troque essa foto por um passeio, viagem ou date que marcou muito vocês dois.',
      corFita: 'var(--cor-azul-pastel)',
      rotacaoInicial: -3,
      x: 66,
      y: 7
    },
    {
      id: 'pol-4',
      imagem: 'assets/fotos/foto-04.svg',
      legenda: 'Arte, café e conversa boa',
      data: 'MOMENTO #04',
      verso: 'Um lembrete de como até os momentos simples ficam gigantes com você.',
      corFita: 'var(--cor-amarelo-pastel)',
      rotacaoInicial: 6,
      x: 10,
      y: 52
    },
    {
      id: 'pol-5',
      imagem: 'assets/fotos/foto-05.svg',
      legenda: 'Time verde musgo & paz',
      data: 'MOMENTO #05',
      verso: 'Verde musgo escolhido a dedo porque combina com a sua cor preferida!',
      corFita: 'var(--cor-rosa-pop)',
      rotacaoInicial: -4,
      x: 41,
      y: 49
    },
    {
      id: 'pol-6',
      imagem: 'assets/fotos/foto-06.svg',
      legenda: 'E o melhor ainda está por vir',
      data: '10/12 • SEMPRE',
      verso: 'Mais um ano celebrando tudo o que a gente já construiu — e tudo que ainda vem!',
      corFita: 'var(--cor-verde-marinho)',
      rotacaoInicial: 3,
      x: 70,
      y: 53
    }
  ],

  // Ato 3: Nosso Wrapped (números reais extraídos do chat, fáceis de ajustar!)
  wrapped: {
    titulo: 'NOSSO WRAPPED',
    subtitulo: 'Os números gigantes da nossa história (sem filtro e sem moderação)',
    cards: [
      {
        numero: 568886,
        sufixo: '',
        titulo: 'Mensagens trocadas',
        detalhe: 'Se fosse livro, já tinha virado enciclopédia inteira.',
        tema: 'verde-musgo'
      },
      {
        numero: 1745878,
        sufixo: '',
        titulo: 'Palavras escritas juntos',
        detalhe: 'Cada uma delas construindo o nosso mundinho.',
        tema: 'rosa-leve'
      },
      {
        numero: 39588,
        sufixo: '',
        titulo: 'Risadas registradas',
        detalhe: 'Entre kkk, áudio torto e piada interna sem sentido.',
        tema: 'verde-marinho'
      },
      {
        numero: 6340,
        sufixo: '',
        titulo: 'Declarações de amor',
        detalhe: 'Fora todas as que aconteceram fora da tela.',
        tema: 'vermelho-pop'
      },
      {
        numero: 380,
        sufixo: ' dias',
        titulo: 'Sequência sem parar',
        detalhe: 'Mais de um ano inteiro conversando todos os dias seguidos!',
        tema: 'azul-pastel'
      },
      {
        numero: 1358,
        sufixo: ' dias',
        titulo: 'Dias ativos na história',
        detalhe: 'E contando para os próximos milhares que vêm aí.',
        tema: 'amarelo-pastel'
      }
    ],
    motivosAleatorios: [
      'Porque até um dia comum vira evento quando você tá junto.',
      'Pelo jeito único como a gente transforma qualquer assunto em piada interna.',
      'Porque verde musgo fica ainda mais bonito perto de você.',
      'Pelas conversas de madrugada que passam voando sem a gente perceber.',
      'Porque dividir a rotina com você é a minha parte favorita do dia.',
      'Pelas risadas aleatórias que ninguém mais no mundo entenderia.',
      'Porque você traz cor, arte e leveza para tudo ao redor.',
      'Pelos planos malucos que um dia ainda vão sair do papel.',
      'Porque cada 10/12 fica melhor que o anterior.',
      'Simplesmente porque você é você — e isso já vale tudo.'
    ]
  },

  // Ato 4: Raspadinha da Sorte (3 tentativas; Prêmio Maior garantido na 3ª!)
  raspadinha: {
    janelaTitulo: 'RASPADINHA_DA_SORTE.EXE',
    titulo: 'RASPADINHA DO PRÊMIO MAIOR',
    subtitulo: 'Você tem 3 fichas! Raspe o bilhete para descobrir fotos e mimos — na última tentativa o Prêmio Maior é garantido.',
    totalTentativas: 3,
    textoPelicula: 'RASPE AQUI ✨',
    premiosSecundarios: [
      {
        id: 'premio-cafe',
        badge: '🎟️ MIMO SURPRESA #01',
        titulo: 'Vale Memória Desbloqueada',
        descricao: 'Não foi o Prêmio Maior ainda, mas você ganhou uma foto especial da nossa coleção e um abraço bem apertado!',
        imagem: 'assets/fotos/foto-02.svg'
      },
      {
        id: 'premio-date',
        badge: '🎟️ MIMO SURPRESA #02',
        titulo: 'Vale Date do Seu Jeito',
        descricao: 'Quase lá! Enquanto o Prêmio Maior não sai, essa ficha garante um passeio escolhido 100% por você.',
        imagem: 'assets/fotos/foto-03.svg'
      },
      {
        id: 'premio-arte',
        badge: '🎟️ MIMO SURPRESA #03',
        titulo: 'Vale Noite de Arte & Comida Boa',
        descricao: 'Ainda tem ficha na mão! Esse bilhete desbloqueia uma tarde gostosa sem pressa e cheia de risadas.',
        imagem: 'assets/fotos/foto-04.svg'
      },
      {
        id: 'premio-beijo',
        badge: '🎟️ MIMO SURPRESA #04',
        titulo: 'Vale Mil Beijinhos Extras',
        descricao: 'Essa foto já vale ouro, mas continua raspando porque o grande prêmio está logo ali!',
        imagem: 'assets/fotos/foto-06.svg'
      }
    ],
    premioMaior: {
      id: 'premio-maior',
      badge: '🏆 PRÊMIO MAIOR • 10/12',
      titulo: 'O GRANDE PRÊMIO: NOSSA FOTO MAIS ESPECIAL!',
      descricao: 'Você conseguiu o prêmio máximo! Aqui vai entrar a nossa foto mais marcante de todas, celebrando tudo o que vivemos até esse 10/12.',
      imagem: 'assets/fotos/premio-maior.svg'
    }
  },

  // Ato 5: Jornada Contínua no Scroll (estilo Deep Sea + Refokus)
  jornada: [
    {
      profundidade: 'ETAPA 01 • O COMEÇO',
      tag: 'PRIMEIRO SINAL',
      titulo: 'Onde tudo começou a ganhar cor',
      texto: 'Antes mesmo de percebermos, as conversas já estavam ficando longas demais, os apelidos começando a nascer e cada notificação virando motivo de sorriso bobo.',
      imagem: 'assets/fotos/foto-01.svg',
      corCard: 'var(--cor-verde-musgo)',
      corTexto: 'var(--cor-creme-retro)',
      corTag: 'var(--cor-amarelo-pastel)'
    },
    {
      profundidade: 'ETAPA 02 • AS RISADAS',
      tag: 'CAOS & COMÉDIA',
      titulo: 'Piadas internas que só nós entendemos',
      texto: 'Vídeos aleatórios, figurinhas fora de hora, bordões repetidos mil vezes e aquela sintonia instantânea de mandar a mesma coisa no mesmo segundo.',
      imagem: 'assets/fotos/foto-02.svg',
      corCard: 'var(--cor-rosa-leve)',
      corTexto: 'var(--cor-tinta)',
      corTag: 'var(--cor-vermelho-pop)'
    },
    {
      profundidade: 'ETAPA 03 • OS MOMENTOS',
      tag: 'MEMÓRIAS REAIS',
      titulo: 'Passeios, comidas e tardes perfeitas',
      texto: 'Cada saída, perrengue que virou história boa, foto tremida e momento tranquilo junto — tudo empilhado no nosso álbum favorito.',
      imagem: 'assets/fotos/foto-03.svg',
      corCard: 'var(--cor-azul-pastel)',
      corTexto: 'var(--cor-tinta)',
      corTag: 'var(--cor-azul-marinho)'
    },
    {
      profundidade: 'ETAPA 04 • NOSSO JEITO',
      tag: 'ARTE & CARINHO',
      titulo: 'Detalhes pequenos que valem ouro',
      texto: 'Os cuidados nos dias difíceis, as cores favoritas lembradas de cabeça, os desenhos, as músicas compartilhadas e o apoio em cada fase.',
      imagem: 'assets/fotos/foto-04.svg',
      corCard: 'var(--cor-verde-marinho)',
      corTexto: 'var(--cor-creme-retro)',
      corTag: 'var(--cor-verde-pastel)'
    },
    {
      profundidade: 'ETAPA 05 • PRÓXIMOS CAPÍTULOS',
      tag: '10/12 & ALÉM',
      titulo: 'Ainda tem tanta coisa pra viver',
      texto: 'Se até aqui já rendeu tudo isso de história, imagina o tamanho dos próximos capítulos. Esse site é só um pedacinho da comemoração.',
      imagem: 'assets/fotos/foto-05.svg',
      corCard: 'var(--cor-verde-escuro)',
      corTexto: 'var(--cor-creme-retro)',
      corTag: 'var(--cor-rosa-pop)'
    }
  ],

  // Figurinhas PNG/SVG sem fundo espalhadas pelas seções (arrastáveis + parallax!)
  figurinhas: [
    { id: 'st-1', secao: 'hero', src: 'assets/figurinhas/sticker-01.svg', alt: 'Adesivo 10/12', top: '12%', left: '6%', tamanho: 110, rotacao: -12, parallax: 1.2 },
    { id: 'st-2', secao: 'hero', src: 'assets/figurinhas/sticker-04.svg', alt: 'Coração Pop', top: '18%', right: '7%', tamanho: 96, rotacao: 14, parallax: 0.9 },
    { id: 'st-3', secao: 'hero', src: 'assets/figurinhas/sticker-06.svg', alt: 'Cacto Verde Musgo', bottom: '12%', left: '8%', tamanho: 105, rotacao: -8, parallax: 1.3 },
    { id: 'st-4', secao: 'mural', src: 'assets/figurinhas/sticker-02.svg', alt: 'Paleta de Pintura', top: '7%', right: '5%', tamanho: 108, rotacao: 10, parallax: 1.1 },
    { id: 'st-5', secao: 'mural', src: 'assets/figurinhas/sticker-03.svg', alt: 'Coelhinho', bottom: '6%', left: '4%', tamanho: 104, rotacao: -10, parallax: 1.25 },
    { id: 'st-6', secao: 'wrapped', src: 'assets/figurinhas/sticker-08.svg', alt: 'Fita Cassete Retrô', top: '10%', left: '5%', tamanho: 112, rotacao: -14, parallax: 1.15 },
    { id: 'st-7', secao: 'wrapped', src: 'assets/figurinhas/sticker-07.svg', alt: 'Controle Gamer', bottom: '10%', right: '5%', tamanho: 108, rotacao: 12, parallax: 1.35 },
    { id: 'st-8', secao: 'raspadinha', src: 'assets/figurinhas/sticker-01.svg', alt: 'Selo 10/12', top: '12%', left: '5%', tamanho: 106, rotacao: -10, parallax: 1.15 },
    { id: 'st-9', secao: 'raspadinha', src: 'assets/figurinhas/sticker-04.svg', alt: 'Coração Pop', bottom: '12%', right: '6%', tamanho: 98, rotacao: 11, parallax: 1.25 },
    { id: 'st-10', secao: 'jornada', src: 'assets/figurinhas/sticker-05.svg', alt: 'Bolo de Comemoração', top: '14%', right: '4%', tamanho: 110, rotacao: 9, parallax: 1.1 }
  ],

  // Lista de todas as figurinhas disponíveis para o Modo Carimbo no Ato 5
  carimbosDisponiveis: [
    'assets/figurinhas/sticker-01.svg',
    'assets/figurinhas/sticker-02.svg',
    'assets/figurinhas/sticker-03.svg',
    'assets/figurinhas/sticker-04.svg',
    'assets/figurinhas/sticker-05.svg',
    'assets/figurinhas/sticker-06.svg',
    'assets/figurinhas/sticker-07.svg',
    'assets/figurinhas/sticker-08.svg'
  ],

  // Ato 5: Carta Final estilo Poolsuite
  carta: {
    janelaTitulo: 'CARTA_10_12.TXT',
    titulo: 'Feliz nosso dia, meu amor!',
    paragrafos: [
      'Montei esse cantinho cheio de cores, figurinhas e lembranças porque um cartão comum nunca daria conta do tamanho da nossa história.',
      'Cada número, foto e piada escondida aqui representa um pedacinho do quanto eu gosto de viver a vida ao seu lado — dos momentos gigantes até as bobeiras de todo dia.',
      'Prometo que este é só o protótipo inicial: agora a gente vai encher isso aqui ainda mais com as nossas fotos reais, os nossos stickers e tudo o que tiver a nossa cara.'
    ],
    assinatura: 'Com todo carinho, em verde musgo & mil cores 💚'
  }
};
