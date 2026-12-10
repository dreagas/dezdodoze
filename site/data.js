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

  // Ponteiro animado customizado (Magic UI Pointer)
  pointer: {
    ativo: true,
    icone: 'assets/icones/pointer-custom.svg'
  },

  // Ato 1: Hero / Chegada após abrir o presente
  hero: {
    janelaTitulo: 'STATUS: COMEMORANDO NOSSO AMOR',
    faixaAviao: 'Feliz 10/12 comemorando três anos de namoro',
    tituloLinha1: 'FELIZ ANIVERSÁRIO DE NAMORO MOOOMOOOXIN!',
    tituloLinha2: 'FELIZ 10/12',
    iconeGatinho: 'assets/icones/gatinho-feliz.svg',
    subtitulo: 'De julho de 2022, até o pedido em 10/12, nossa história está cheia de boas memórias, piadas internas, brincadeiras, figurinhas, vontades, situações corriqueiras, e muitos, mas muitos sonhos mesmo que ainda vamos construir juntos, quero aproveitar bastante não só essa data mas sempre aproveitar contigo cada momento.',
    cloudShader: {
      speed: 1,
      count: 6,
      cloudColor: '#fbf8f2',
      skyTopColor: '#3876ba',
      skyBottomColor: '#8cbfe8'
    }
  },

  // Ato 2: Mural de Polaroids Arrastáveis (duplo clique ou botão para virar!)
  polaroids: [
    {
      id: 'pol-1',
      imagem: 'assets/fotos/NOSSA-PRIMEIRA-FOTO-JUNTA.jpg',
      legenda: 'Onde tudo começou (de pertinho)',
      data: 'DEZEMBRO - 2023',
      tituloVerso: '03/12/2023, primeiro encontro',
      verso: 'Aproximadamente às 08:50 da manhã, nosso primeiro encontro real, pude ver meu momoxin de perto, antes eu já sabia, mas ali firmei que havia encontrado alguém único.',
      corFita: 'var(--cor-vermelho-pop)',
      rotacaoInicial: -4,
      x: 3,
      y: 4
    },
    {
      id: 'pol-2',
      imagem: 'assets/fotos/CATARATAS.jpg',
      legenda: 'Viagem incrível contigo',
      data: 'Janeiro - 2025',
      tituloVerso: 'Fora do Brasil e Cataratas',
      verso: 'Tivemos uma viagem incrível para as fronteiras, visitando lugares que jamais imaginei visitar tão cedo, foi muuuuy incrível :D.',
      corFita: 'var(--cor-verde-musgo)',
      rotacaoInicial: 3,
      x: 35,
      y: 2
    },
    {
      id: 'pol-3',
      imagem: 'assets/fotos/primeira-saida.jpg',
      legenda: 'Primeira saída juntos',
      data: 'Dezembro - 2023',
      tituloVerso: 'Sua presença é tão boaaa',
      verso: 'Lembro dessa primeira vez que a gente saiu, pra liberdade, você todo arrumadinho e incrível como sempre, e eu nervoso por nem chegar aos seus pés na sua beleza ksksksksk.',
      corFita: 'var(--cor-azul-pastel)',
      rotacaoInicial: -3,
      x: 68,
      y: 5
    },
    {
      id: 'pol-4',
      imagem: 'assets/fotos/quebra.jpg',
      legenda: 'Montar é com a gente mesmo',
      data: 'Sillydades',
      tituloVerso: 'Brincadeirinhas',
      verso: 'Fazer bobeirinhas e estar contigo sempre é muito bom, aprecio muito cada segundo que passo ao seu lado momoxinho, você é muuuuy incríveeel.',
      corFita: 'var(--cor-amarelo-pastel)',
      rotacaoInicial: 4,
      x: 6,
      y: 50
    },
    {
      id: 'pol-5',
      imagem: 'assets/fotos/macncheesee.jpg',
      legenda: 'O nosso Mac\'n Cheese',
      data: 'Nossas receitas',
      tituloVerso: 'Receitinhaas',
      verso: 'Adorei tanto fazer Mac\'n Cheese contigo e qualquer outra receita que fizemos juntos, eu me sinto tão bem podendo fazer coisinhas divertidas contigo',
      corFita: 'var(--cor-rosa-pop)',
      rotacaoInicial: -3,
      x: 38,
      y: 48
    },
    {
      id: 'pol-6',
      imagem: 'assets/fotos/formatura.jpg',
      legenda: 'Até nos momentos importantes',
      data: 'Meu bubu',
      tituloVerso: 'Obrigado demais',
      verso: 'Por estar presente comigo nos momentos mais tristes, felizes, você realmente me faz muito feliz, eu me sinto tão bem namorando contigo! <3',
      corFita: 'var(--cor-verde-marinho)',
      rotacaoInicial: 3,
      x: 69,
      y: 51
    }
  ],

  // Ato 3: Nosso Wrapped (números reais extraídos do chat, fáceis de ajustar!)
  wrapped: {
    titulo: 'NOSSO WRAPPED',
    subtitulo: 'Números reais (e hipotéticos) de 2022 até 2026, sem filtro, com muito mwuamwua e todos os GGGGRRRR nossos.',
    cards: [
      {
        numero: 630190,
        prefixo: '+',
        sufixo: '',
        titulo: 'Mensagens trocadas',
        detalhe: 'Incluindo as mais de 200.000 mensagens de madrugada. Mas pra quem jogava Transformice de madrugada, isso é só mais um dia qualquer hehehehe.',
        tema: 'verde-musgo'
      },
      {
        tipo: 'medidores',
        titulo: 'Níveis',
        linhas: [
          { rotulo: 'Nível de saudade', valor: '∞' },
          { rotulo: 'Nível de amor', valor: '∞' },
          { rotulo: 'Nível de cheirinho ruim', valor: '0' }
        ],
        tema: 'rosa-leve'
      },
      {
        tipo: 'texto',
        destaque: 'MUUUITAS!',
        titulo: 'Figurinhas de gatos enviadas',
        detalhe: 'Muitas, mas muuuuitas mesmo, impossível contar',
        tema: 'verde-marinho'
      },
      {
        tipo: 'texto',
        destaque: 'Diversos',
        titulo: 'Minutos procurando lanches',
        detalhe: 'Minutos e muuuuito tempo que paramos por vários minutos para escolher um lanchinho que parecia gostoso, proveitoso, e claro, beeeem "Saudável" hihihihihi mas no fim a gente sempre escolheu bem.',
        tema: 'vermelho-pop'
      },
      {
        numero: 380,
        sufixo: ' dias',
        titulo: 'Sequência sem parar',
        detalhe: 'Mais de um ano inteiro conversando todos os dias seguidos sem parar, mesmo amassadinho de sono, mantendo a conversa viva e bem divertida pelas madrugadas.',
        tema: 'azul-pastel'
      },
      {
        numero: 1358,
        sufixo: ' dias',
        titulo: 'Dias ativos na nossa história',
        detalhe: 'Estamos desde 04/07/2022 escrevendo a nossa história, e continua a contar para os próximos milhares de anoooos.',
        tema: 'amarelo-pastel'
      }
    ],
    motivosAleatorios: [
      'Porque até um dia comum fica mil vezes melhor quando eu tô contigo, rindo de qualquer bobeira.',
      'Pelas nossas crises de riso vendo Very Very cheap fish e vídeos aleatórios de aquário juntos.',
      'Quando você fica imitando blogueira nos nossos "Achadinhos" e me faz gargalhar do nada.',
      'Porque você passa a toalha quentinha antes de eu sair do banho no frio só pra cuidar de mim.',
      'Por aquele abraço gostoso que parece que o tempo para e tudo fica em paz na hora.',
      'Pelas madrugadas inteiras conversando sem ver a hora passar, mesmo quando a gente já tá caindo de sono.',
      'Por todos os momentos cozinhando juntos, do nosso Mac\'n Cheese com batatas rushwell até escolher lanchinhos saudáveis ksksk.',
      'Porque dividir donuts, Snickers branco, Fanta Uva e até ovo com gema mole contigo tem outro sabor.',
      'Pelas nossas jogatinas de Gartic, Planet Zoo e Papa\'s Donuteria como se a gente ainda tivesse todo o tempo do mundo.',
      'Por aquele nosso primeiro encontro às 08:50 da manhã que eu nunca mais esqueci e que mudou tudo pra melhor.',
      'Porque o nosso rolê perfeito não precisa de lugar chique nenhum, só de brechó, bugiganga e a gente junto rindo de tudo.',
      'Pela nossa viagem incrível pras Cataratas e pelas fronteiras, vivendo tanta coisa boa lado a lado.',
      'Porque até escolher um sabonete verde da Amazônia ou ver qualquer coisinha verde musgo já me faz lembrar de você.',
      'Pelo nosso sonho lindo de ter uma casa bem brasileira com carranca na porta, cristaleira feita por nós, muitas plantinhas e um Borzoi.',
      'Porque ainda vamos viajar pra Tailândia, criar nossos futuros Meminhos e aproveitar muito mais 10/12 juntos.',
      'Simplesmente porque você é o meu momoxinho e namorar contigo faz meus dias serem muito mais felizes.'
    ]
  },

  // Ato 4: Raspadinha da Sorte (3 tentativas; Prêmio Maior garantido na 3ª!)
  raspadinha: {
    janelaTitulo: 'RASPADINHA_DA_SORTE.EXE',
    titulo: 'Raspadinha silly para meu amoreco',
    subtitulo: 'Você tem 3 fichas e 3 chanceees, raspe o bilhetizinho que deixei abaixo, vamos ver se consegue tirar o prêmio maior hiihihihih.',
    totalTentativas: 3,
    textoPelicula: 'RASPE AQUI',
    premiosSecundarios: [
      {
        id: 'premio-cafe',
        badge: 'MIMO SURPRESA #01',
        titulo: 'Vale Donuts + Fanta Uva + Snickers Branco',
        descricao: 'Não foi o Prêmio Maior ainda, mas essa ficha garante o combo oficial de doces favoritos do casal!',
        imagem: 'assets/fotos/foto-02.svg'
      },
      {
        id: 'premio-date',
        badge: 'MIMO SURPRESA #02',
        titulo: 'Vale Rolê em Brechó & Bugigangas',
        descricao: 'Zero lugar metido a chique: essa ficha libera um passeio de garimpo de achadinhos do jeito que a gente ama.',
        imagem: 'assets/fotos/foto-03.svg'
      },
      {
        id: 'premio-arte',
        badge: 'MIMO SURPRESA #03',
        titulo: 'Vale Noite de Mac\'n Cheese & Papa\'s Donuteria',
        descricao: 'Comidinha boa feita juntos, maratona de Meu Malvado Favorito ou jogatina de Planet Zoo e Gartic sem hora pra acabar.',
        imagem: 'assets/fotos/foto-04.svg'
      },
      {
        id: 'premio-beijo',
        badge: 'MIMO SURPRESA #04',
        titulo: 'Vale Café da Manhã com Gema Mole & Toalha Quentinha',
        descricao: 'Cuidado em dobro, franguinho empanado, abacaxi geladinho e mil beijinhos extras — e continua raspando que o prêmio maior tá vindo!',
        imagem: 'assets/fotos/foto-06.svg'
      }
    ],
    premioMaior: {
      id: 'premio-maior',
      badge: 'PRÊMIO MAIOR • 10/12',
      titulo: 'O GRANDE PRÊMIO: NOSSO 10/12 & A VIDA INTEIRA JUNTOS!',
      descricao: 'Você tirou o prêmio máximo! Todas as memórias de 2022 até aqui, a nossa futura casa brasileira cheia de plantas e o melhor que ainda vamos viver.',
      imagem: 'assets/fotos/premio-maior.svg'
    }
  },

  // Distribuição aleatória das figurinhas a cada carregamento do site
  figurinhasAleatorias: {
    ativo: true,
    pesosSecao: {
      hero: 7,
      mural: 10,
      wrapped: 10,
      raspadinha: 9,
      finale: 10
    }
  },

  // Opcional: figurinhas com posição fixa manual (as demais são sorteadas de carimbosDisponiveis)
  figurinhas: [],

  // Catálogo completo de figurinhas (espalhadas aleatoriamente pelas seções + Modo Carimbo!)
  carimbosDisponiveis: [
    'assets/figurinhas/archeops.webp',
    'assets/figurinhas/arraias.webp',
    'assets/figurinhas/babano.webp',
    'assets/figurinhas/baleinha.webp',
    'assets/figurinhas/bizouros.webp',
    'assets/figurinhas/buquezao.webp',
    'assets/figurinhas/camarrao.webp',
    'assets/figurinhas/caracolozin.webp',
    'assets/figurinhas/corais.webp',
    'assets/figurinhas/doguinhos-aliens.webp',
    'assets/figurinhas/etzinho-gatinho.webp',
    'assets/figurinhas/fofos-dogin.webp',
    'assets/figurinhas/furmiguinhaaas.webp',
    'assets/figurinhas/gatinho-laranja-boquinha-aberta.webp',
    'assets/figurinhas/gatinho-telefone.webp',
    'assets/figurinhas/gatinhos-woo-yay.webp',
    'assets/figurinhas/gatins-fofos.webp',
    'assets/figurinhas/gatins.webp',
    'assets/figurinhas/guenguinha.webp',
    'assets/figurinhas/guenguinha2.webp',
    'assets/figurinhas/jetpack-bleeh.webp',
    'assets/figurinhas/jetpack-gulosinha.webp',
    'assets/figurinhas/leavanny-desein.webp',
    'assets/figurinhas/lola-goida.webp',
    'assets/figurinhas/lontrinhas.webp',
    'assets/figurinhas/mais-bizoro.webp',
    'assets/figurinhas/maisgatin-sillys.webp',
    'assets/figurinhas/maisgatin.webp',
    'assets/figurinhas/meimei.webp',
    'assets/figurinhas/MINHOQUITAS.webp',
    'assets/figurinhas/otaconchinha.webp',
    'assets/figurinhas/PASSARINHOS.webp',
    'assets/figurinhas/rosca-com-fio.webp',
    'assets/figurinhas/rosca-esticada.webp',
    'assets/figurinhas/rowlet comemorano.webp',
    'assets/figurinhas/rowlet-preguicoso.webp',
    'assets/figurinhas/sapins.webp',
    'assets/figurinhas/silly.webp',
    'assets/figurinhas/taruguinha.webp',
    'assets/figurinhas/tobyhias-deitado.webp',
    'assets/figurinhas/tobyhias-olhador.webp',
    'assets/figurinhas/tobyhias.webp',
    'assets/figurinhas/tubarinhos.webp',
    'assets/figurinhas/um-todo-silly.webp',
    'assets/figurinhas/us.webp',
    'assets/figurinhas/volcarona.webp'
  ],

  // Ato 6: Carta Final estilo Poolsuite
  carta: {
    janelaTitulo: 'CARTA_10_12.TXT',
    titulo: 'Feliz nosso 10/12, momoxin!',
    paragrafos: [
      'Montei esse cantinho cheio de cores, janelinhas retrô e lembranças porque um cartão comum nunca daria conta de tudo o que a gente vive desde julho de 2022.',
      'Eu amo o nosso universo particular: das suas artes com nanquim e tudo em verde musgo até as risadas de "Very Very cheap fish", dos passeios em brechós e bazares às nossas noites de Planet Zoo, donuts e Mac\'n Cheese.',
      'Que esse 10/12 seja mais um passo lindo rumo à nossa futura casa brasileira cheia de luz, com carranca na porta, cristaleira feita por nós, um Borzoi, nossa viagem para a Tailândia e nossos futuros Meminhos.'
    ],
    assinatura: 'Com todo o meu amor, em verde musgo e mil memórias — André'
  }
};
