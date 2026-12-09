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
    seloTopo: '10 DE DEZEMBRO',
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
      imagem: 'assets/fotos/foto-01.svg',
      legenda: 'Onde tudo começou (e já virou Gartic)',
      data: 'JULHO • 2022',
      verso: 'Desde aquela noite de julho de 2022, entre risadas, "minha deusa" e papos infinitos, eu já sabia que tinha encontrado alguém único.',
      corFita: 'var(--cor-vermelho-pop)',
      rotacaoInicial: -5,
      x: 4,
      y: 6
    },
    {
      id: 'pol-2',
      imagem: 'assets/fotos/foto-02.svg',
      legenda: 'Rio de Janeiro, cachoeira e risadas',
      data: 'CONEXÃO • 2023',
      verso: 'Viagem pro Rio, pousada com cachoeira, desenho no caderno e aquela sensação boa de estar em paz só por estar do seu lado.',
      corFita: 'var(--cor-verde-musgo)',
      rotacaoInicial: 4,
      x: 34,
      y: 3
    },
    {
      id: 'pol-3',
      imagem: 'assets/fotos/foto-03.svg',
      legenda: 'Brechós, bazares & bugigangas',
      data: 'NOSSO ROLÊ',
      verso: 'Zero lugar chique metido a besta: o nosso rolê perfeito é garimpar achadinhos em brechó, bazar e andar sem pressa rindo de tudo.',
      corFita: 'var(--cor-azul-pastel)',
      rotacaoInicial: -3,
      x: 66,
      y: 7
    },
    {
      id: 'pol-4',
      imagem: 'assets/fotos/foto-04.svg',
      legenda: 'Nanquim Lupin & verde musgo',
      data: 'ARTE & COR',
      verso: 'Verde musgo escolhido a dedo porque é a sua cor favorita — e porque eu admiro cada traço, pintura e ideia criativa que sai da sua cabeça.',
      corFita: 'var(--cor-amarelo-pastel)',
      rotacaoInicial: 6,
      x: 10,
      y: 52
    },
    {
      id: 'pol-5',
      imagem: 'assets/fotos/foto-05.svg',
      legenda: 'Mac\'n Cheese & batatas rushwell',
      data: 'NOSSA COZINHA',
      verso: 'Aquele Mac\'n Cheese que fizemos juntos, batatas rushwell, donuts, Snickers branco e Fanta Uva: cardápio oficial do casal.',
      corFita: 'var(--cor-rosa-pop)',
      rotacaoInicial: -4,
      x: 41,
      y: 49
    },
    {
      id: 'pol-6',
      imagem: 'assets/fotos/foto-06.svg',
      legenda: 'Nossa casa brasileira & um Borzoi',
      data: 'SONHO FUTURO',
      verso: 'Carranca na entrada, cristaleira de madeira escura feita por nós, muitas plantas, um Borzoi, viagem pra Tailândia e os nossos futuros Meminhos.',
      corFita: 'var(--cor-verde-marinho)',
      rotacaoInicial: 3,
      x: 70,
      y: 53
    }
  ],

  // Ato 3: Nosso Wrapped (números reais extraídos do chat, fáceis de ajustar!)
  wrapped: {
    titulo: 'NOSSO WRAPPED',
    subtitulo: 'Os números reais de 2022 até 2026 — sem filtro, sem moderação e com muito "vuxê"',
    cards: [
      {
        numero: 568886,
        sufixo: '',
        titulo: 'Mensagens trocadas',
        detalhe: 'Incluindo 142.818 mensagens de madrugada — quem jogava Transformice de madrugada nunca perde o hábito.',
        tema: 'verde-musgo'
      },
      {
        numero: 1745878,
        sufixo: '',
        titulo: 'Palavras escritas juntos',
        detalhe: 'Entre "momoxin", "vuxê", "docinho" e maratonas de até 846 mensagens sem parar.',
        tema: 'rosa-leve'
      },
      {
        numero: 39588,
        sufixo: '',
        titulo: 'Risadas registradas',
        detalhe: 'Entre "Very Very cheap fish", "Achadinhos", piadas de Meu Malvado Favorito e áudios tortos.',
        tema: 'verde-marinho'
      },
      {
        numero: 6340,
        sufixo: '',
        titulo: 'Declarações de amor',
        detalhe: 'Fora os "minha deusa", os abraços apertados e a toalha quentinha no frio.',
        tema: 'vermelho-pop'
      },
      {
        numero: 380,
        sufixo: ' dias',
        titulo: 'Sequência sem parar',
        detalhe: 'Mais de um ano inteiro conversando todos os dias seguidos — de "Amassadinho de sono" até de madrugada!',
        tema: 'azul-pastel'
      },
      {
        numero: 1358,
        sufixo: ' dias',
        titulo: 'Dias ativos na história',
        detalhe: 'Desde 04/07/2022 escrevendo a nossa história — e contando para os próximos milhares.',
        tema: 'amarelo-pastel'
      }
    ],
    motivosAleatorios: [
      'Pelas crises de riso aleatórias com "Very Very cheap fish" e vídeos de aquário.',
      'Porque a nossa palavra de segurança oficial é "ervilha" — e só a gente entende a paz disso.',
      'Pelos seus "Achadinhos" imitando blogueira e me fazendo rir no meio do nada.',
      'Porque verde musgo e o cheirinho de Phebo Verde da Amazônia sempre me lembram você.',
      'Pelas horas jogando Planet Zoo, Papa\'s Donuteria e Gartic como se o tempo nem existisse.',
      'Porque um casal que tem Gengar, Leavanny e Archeops no coração nunca falha.',
      'Pelo nosso Mac\'n Cheese feito juntos com batatas rushwell — imbatível até hoje.',
      'Por dividir donuts, Snickers branco, Fanta Uva e até ovo com gema mole.',
      'Pelo seu traço com nanquim Lupin e pela vontade linda de fazer cerâmica e xilogravura.',
      'Porque o nosso melhor rolê é garimpar brechó, bazar e loja de bugiganga sem nenhuma frescura.',
      'Por você passar a toalha antes do banho no frio só para eu não sentir geada.',
      'Pelo sonho da nossa casa brasileira com carranca na porta, cristaleira esculpida e muita planta.',
      'Por ainda irmos adotar um Borzoi, viajar pra Tailândia e criar os nossos Meminhos.',
      'Simplesmente porque você é o meu momoxin — e dividir a vida com você é bom demais.'
    ]
  },

  // Ato 4: Raspadinha da Sorte (3 tentativas; Prêmio Maior garantido na 3ª!)
  raspadinha: {
    janelaTitulo: 'RASPADINHA_DA_SORTE.EXE',
    titulo: 'RASPADINHA DO PRÊMIO MAIOR',
    subtitulo: 'Você tem 3 fichas! Raspe o bilhete para descobrir mimos com a nossa cara — na última tentativa o Prêmio Maior é garantido.',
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

  // Ato 5: Jornada Contínua no Scroll (estilo Deep Sea + Refokus)
  jornada: [
    {
      profundidade: 'CAPÍTULO 01 • JULHO DE 2022',
      tag: 'O COMEÇO',
      titulo: 'Noite de Gartic, "minha deusa" e o primeiro frio na barriga',
      texto: 'Desde julho de 2022 as madrugadas ficaram pequenas para tanto assunto, Gartic às sete e meia da noite e aquela sensação instantânea de estar conversando com a pessoa certa.',
      imagem: 'assets/fotos/foto-01.svg',
      corCard: 'var(--cor-verde-musgo)',
      corTexto: 'var(--cor-creme-retro)',
      corTag: 'var(--cor-amarelo-pastel)'
    },
    {
      profundidade: 'CAPÍTULO 02 • 2023',
      tag: '380 DIAS SEGUIDOS',
      titulo: 'Rio de Janeiro, cachoeira e "Amassadinho de sono"',
      texto: 'Mais de um ano inteiro sem falhar um único dia de conversa, ouvindo música no Spotify juntos, viajando pro Rio para pousada com cachoeira e colecionando apelidos só nossos.',
      imagem: 'assets/fotos/foto-02.svg',
      corCard: 'var(--cor-rosa-leve)',
      corTexto: 'var(--cor-tinta)',
      corTag: 'var(--cor-vermelho-pop)'
    },
    {
      profundidade: 'CAPÍTULO 03 • NOSSO UNIVERSO',
      tag: 'PIADAS INTERNAS',
      titulo: 'Very Very cheap fish, ervilha e o trio Pokémon',
      texto: 'Nosso idioma próprio tem "Very Very cheap fish", "Achadinhos", palavra de segurança "ervilha", Gengar, Leavanny e Archeops, Planet Zoo, Papa\'s Donuteria e Meu Malvado Favorito no fundo.',
      imagem: 'assets/fotos/foto-03.svg',
      corCard: 'var(--cor-azul-pastel)',
      corTexto: 'var(--cor-tinta)',
      corTag: 'var(--cor-azul-marinho)'
    },
    {
      profundidade: 'CAPÍTULO 04 • CADA DETALHE',
      tag: 'ARTE & CARINHO',
      titulo: 'Nanquim Lupin, Mac\'n Cheese e toalha quentinha no frio',
      texto: 'Admirar cada desenho seu com nanquim, sonhar com cursos de cerâmica e xilogravura, cozinhar Mac\'n Cheese com batatas rushwell e cuidar de você em cada detalhe em verde musgo.',
      imagem: 'assets/fotos/foto-04.svg',
      corCard: 'var(--cor-verde-marinho)',
      corTexto: 'var(--cor-creme-retro)',
      corTag: 'var(--cor-verde-pastel)'
    },
    {
      profundidade: 'CAPÍTULO 05 • O FUTURO',
      tag: '10/12 & ALÉM',
      titulo: 'Nossa casa brasileira, um Borzoi e a Tailândia',
      texto: 'Ainda vamos morar numa casa iluminada e ventilada com carranca na entrada, cristaleira esculpida por nós, muitas plantas, um Borzoi correndo pela sala, viagem pra Tailândia e os nossos Meminhos!',
      imagem: 'assets/fotos/foto-05.svg',
      corCard: 'var(--cor-verde-escuro)',
      corTexto: 'var(--cor-creme-retro)',
      corTag: 'var(--cor-rosa-pop)'
    }
  ],

  // Distribuição aleatória das figurinhas a cada carregamento do site
  figurinhasAleatorias: {
    ativo: true,
    pesosSecao: {
      hero: 6,
      mural: 7,
      wrapped: 8,
      raspadinha: 7,
      jornada: 11,
      finale: 7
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
