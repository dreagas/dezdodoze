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
    musicaFundo: 'assets/sons/gotham_love.mp3'
  },

  // Ponteiro animado customizado (Magic UI Pointer)
  pointer: {
    ativo: true,
    icone: 'assets/icones/pointer-donut.svg'
  },

  // Ato 1: Hero / Chegada após abrir o presente
  hero: {
    janelaTitulo: 'STATUS: COMEMORANDO NOSSO AMOR',
    faixaAviao: 'Feliz 10/12 comemorando três anos de namoro',
    tituloLinha1: 'FELIZ ANIVERSÁRIO DE NAMORO MOOOMOOOXIN!',
    tituloLinha2: 'FELIZ 10/12',
    iconeGatinho: 'assets/icones/gatinho-feliz.svg',
    gatinhosGifs: [
      'assets/gifs-gatinhos/cat-01.gif',
      'assets/gifs-gatinhos/cat-02.gif',
      'assets/gifs-gatinhos/cat-03.gif',
      'assets/gifs-gatinhos/cat-04.gif',
      'assets/gifs-gatinhos/cat-05.gif',
      'assets/gifs-gatinhos/cat-06.gif',
      'assets/gifs-gatinhos/cat-07.gif',
      'assets/gifs-gatinhos/cat-08.gif',
      'assets/gifs-gatinhos/cat-09.gif',
      'assets/gifs-gatinhos/cat-10.gif',
      'assets/gifs-gatinhos/cat-11.gif',
      'assets/gifs-gatinhos/cat-12.gif',
      'assets/gifs-gatinhos/cat-13.gif',
      'assets/gifs-gatinhos/cat-14.gif',
      'assets/gifs-gatinhos/cat-15.gif',
      'assets/gifs-gatinhos/cat-vid-01.mp4',
      'assets/gifs-gatinhos/cat-vid-02.mp4',
      'assets/gifs-gatinhos/cat-vid-03.mp4',
      'assets/gifs-gatinhos/cat-vid-04.mp4',
      'assets/gifs-gatinhos/cat-vid-05.mp4',
      'assets/gifs-gatinhos/cat-vid-06.mp4',
      'assets/gifs-gatinhos/cat-vid-07.mp4',
      'assets/gifs-gatinhos/cat-vid-08.mp4',
      'assets/gifs-gatinhos/cat-vid-09.mp4',
      'assets/gifs-gatinhos/cat-vid-10.mp4',
      'assets/gifs-gatinhos/cat-vid-11.mp4',
      'assets/gifs-gatinhos/cat-vid-12.mp4',
      'assets/gifs-gatinhos/cat-vid-13.mp4',
      'assets/gifs-gatinhos/cat-vid-14.mp4',
      'assets/gifs-gatinhos/cat-vid-15.mp4',
      'assets/gifs-gatinhos/cat-vid-16.mp4',
      'assets/gifs-gatinhos/cat-vid-17.mp4',
      'assets/gifs-gatinhos/cat-vid-18.mp4',
      'assets/gifs-gatinhos/cat-vid-19.mp4',
      'assets/gifs-gatinhos/cat-vid-20.mp4',
      'assets/gifs-gatinhos/cat-vid-21.mp4',
      'assets/gifs-gatinhos/cat-vid-22.mp4',
      'assets/gifs-gatinhos/cat-vid-23.mp4'
    ],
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
      'Porque mesmo um dia comum fica infinitas vezes melhor quando eu tô contigo, até na dopaminamaximum kskskks',
      'Pelas nossas crises de riso vendo tiktok e vídeos aleatórios juntos, amo muuuuy',
      'Quando você me mostra uma coisa engraçadinha e já emenda com sua risadinha linda junto',
      'Porque cuida e se preocupa comigo de verdade, mesmo quando eu tô tortinho tortinho',
      'Por todos os abraços gostosos que parece que o tempo para e tudo fica em paz e melhor, na hora',
      'Pelas madrugadas inteiras conversando sem ver a hora passar, mesmo quando a gente tem que acordar cedo',
      'Por todos os momentos cozinhando juntos, seja o Mac\'n Cheese ou seja só um Mochi gostosinho',
      'Porque dividir qualquer comida, lanche, doce com você, ganha um outro sabor',
      'Pelas nossas jogatinas, seja Terraria, seja Overwatch, Fortnite, Mario Party ou qualquer outro jojinho que jojamos juntos!',
      'Por aquele dia no Gartic não foi um dia qualquer, foi o dia que moldou a minha vida',
      'Porque o nosso rolê perfeito não precisa de lugar chique nenhum, pode ser só ir ver bugiganga e a gente junto oiando tudin',
      'Pelas nossas viagens maneiras como a das cataratas, vivendo tanta coisa boa do seu ladinho',
      'Porque até escolher um sabonete verde da Amazônia ou ver qualquer coisinha verde musgo já me faz lembrar de você.',
      'Pelo nosso sonho lindo de ter uma casa bem arrumadinha, enfeitada, com muitas plantinhas, aquários e bixinhos fofos',
      'Porque ainda vamos viajar muuuuy mais juntos, ainda precisamos conhecer a China né? Pelo menos algumas delas kikikikikik',
      'Pelo simples fato de que você é o meu momoxinho e namorar contigo faz meus dias serem muito mais felizes.',
      'Quando podemos ter um momento juntos nos fins de semana depois de uma semaninha cheia',
      'Porque ter piadinhas e poder citar referências internas só nossa, é algo tão aconchegante',
      'Pelo seu cheirinho que mais ninguém tem, e nunca vai ter, você simplesmente nasceu pra ser o meu momoxinho',
      'Porque você também gosta de coisinhas de nerds, zoar coisinhas, ver sillydades e até mesmo brinquedinhooos',
      'Por nossa vontade de estar juntos e construirmos coisas juntos',
      'Por todos os dias que você me completa e me faz um bem danado',
      'Pelas vezes que eu fico te assistindinho jogar e ficamos juntos comentando e rindo das coisinhas juntos',
      'Por todos os filminhos juntos que ainda vamos assistir',
      'Porque você me entende e sabe mesmo quando eu não consigo explicar'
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
        id: 'premio-ibirapuera',
        badge: 'Prêmio #1',
        titulo: 'Vale Rolê ou Vale Shoppinho',
        statusTexto: 'Você descobriu: Nossa primeira saidinha para o parque do Ibirapuera, você lembra da gente indo catar pokémons? Foi tão divertido heheheheh.',
        imagem: 'assets/fotos/raspadinha_foto1.jpg'
      },
      {
        id: 'premio-noite-casal',
        badge: 'Prêmio #2',
        titulo: 'Vale noite juntinhos',
        statusTexto: 'Prêmio ótimo! Eu adoro pedir comidinhas contigo, fazer uma receitinhas juntos, assistir JoJo junto contigo, ter uma sessão de jogatinas ou até mesmo um filminho, é um ótimo rolêzinho também hehehehehe',
        imagem: 'assets/fotos/raspadinha_foto2.jpg'
      }
    ],
    premioMaior: {
      id: 'premio-maior',
      badge: 'PRÊMIO MAIOR • 10/12',
      titulo: 'O grande prêmio: Comemorar mais um 10/12 contigo e nossa vida inteirinha juntoooos!',
      statusTexto: 'JACKPOT! Você tirou o maior prêmio, passar a vida junto contigo vai ser incrível, e só tenho a agradecer por ter alguém incrível na minha vida como você mooomooxinhooo Euuuu teeeee amoooooooo muuuuyyyy',
      imagem: 'assets/fotos/raspadinha_foto3.jpg'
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
      finale: 10,
      carrossel: 9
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
    titulo: 'Eu te amo meu nenéeem! Feliz nosso Dez do Doze Momoxiiin!',
    paragrafos: [
      'Eu montei todo esse sitezinho e cantinho cheio de sillydades, cheio de cores, com esse teminha retrô e janelinhas como uma lembrança, que não teria como passar para nenhum cartão comum, e que não teria como dar conta de tudo o que a gente viveu desde de julho de 2022.',
      'Eu amo muuuuuuito mesmo o nosso universo particular, nossa praiazinha única, nosso quartinho colorido e nossa casa bem brasileirinha, amo muito suas particularidades, suas risadinhas, sua voz, sua personalidade, seu talento, seu amor, sua presença, seu calor, seu cheirinho, suas vontades, seus sentimentos, amoooooo muuuuuy tudo isso e muuuuy maaaiiiix hiihihihihihi, adoraria sim passar o resto da minha vida contigo pois ela significa muuuuito para mim, eu quero que a gente passe a ter muita coisa conquistada juntos, sendo primeiro nossa casinha, nosso carrinho, e muuuuy mais.',
      'Que esse 10/12 seja mais um dia incrível e um passo enorme em rumo da nossa vida juntinhos como um casal casados heheheheh, sei que vai ser cheio de luzes, de cores, cristaleiras bonitas, gatinhos bonitinhos correndo pela casa, viagens incríveis, achadinhos kikikikikik muitos jojinhos, e que esse próximo ano de 2027 seja um ano repleto de muita conquista pra gente, que eu sei que vai vir.'
    ],
    assinatura: 'Com todo o meu amor, carinho, dedicação e muitas memórias, seu amorzinho, André Agas (ou dreagas kikikikii)'
  },

  // Ato 6 / Seção 6: O nosso Carrossel bonitinhooo (fotos automáticas retrofuturistas)
  carrossel: {
    janelaTitulo: 'CARROSSEL_10_12.EXE',
    titulo: 'O nosso Carrossel bonitinhooo',
    intervaloMs: 3200,
    fotos: [
      'assets/fotos/carrossel/CARROSSEL1.jpg',
      'assets/fotos/carrossel/CARROSSEL2.jpg',
      'assets/fotos/carrossel/CARROSSEL3.jpg',
      'assets/fotos/carrossel/CARROSSEL4.jpg',
      'assets/fotos/carrossel/CARROSSEL5.jpg',
      'assets/fotos/carrossel/CARROSSEL6.jpg',
      'assets/fotos/carrossel/CARROSSEL7.jpg',
      'assets/fotos/carrossel/CARROSSEL8.jpg',
      'assets/fotos/carrossel/CARROSSEL9.jpg',
      'assets/fotos/carrossel/CARROSSEL10.jpg'
    ],
    fundosFotos: [
      'assets/fotos/fundos/20241223_153144.jpg',
      'assets/fotos/fundos/20241223_153210.jpg',
      'assets/fotos/fundos/20241223_153214.jpg',
      'assets/fotos/fundos/20250106_154450.jpg',
      'assets/fotos/fundos/20250109_143357.jpg',
      'assets/fotos/fundos/20260201_191532.jpg',
      'assets/fotos/fundos/20260202_131316.jpg',
      'assets/fotos/fundos/20260202_131326.jpg',
      'assets/fotos/fundos/20260202_205817(0).jpg',
      'assets/fotos/fundos/20260204_103006.jpg',
      'assets/fotos/fundos/20260604_222046.jpg',
      'assets/fotos/fundos/IMG-20231204-WA0508.jpg',
      'assets/fotos/fundos/IMG-20231209-WA0707.jpg',
      'assets/fotos/fundos/IMG-20241231-WA0037.jpg',
      'assets/fotos/fundos/IMG-20241231-WA0041.jpg',
      'assets/fotos/fundos/IMG-20241231-WA0042.jpg',
      'assets/fotos/fundos/IMG-20260205-WA1115.jpg',
      'assets/fotos/fundos/IMG-20260205-WA1195.jpg',
      'assets/fotos/fundos/PXL_20231204_153647930.jpg',
      'assets/fotos/fundos/PXL_20231211_105318503.jpg',
      'assets/fotos/fundos/PXL_20231211_151729343.jpg'
    ]
  }
};
