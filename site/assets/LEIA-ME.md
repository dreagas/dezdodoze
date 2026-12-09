# Como Personalizar Fotos, Figurinhas, Ícones, Papéis de Parede, Sons e Textos

## 1. Fotos (`site/assets/fotos/`)
- Coloque suas fotos reais aqui (`.jpg`, `.png`, `.webp`), por exemplo: `foto-01.jpg`, `foto-02.png`, etc.
- Para o **Prêmio Maior da Raspadinha**, substitua `premio-maior.svg` (ou aponte o campo `imagem` de `premioMaior` em `site/data.js`).
- Depois abra `site/data.js` e atualize o campo `imagem` nos arrays `polaroids`, `raspadinha` e `jornada`.

## 2. Figurinhas (`site/assets/figurinhas/`)
- Coloque aqui seus PNGs **sem fundo** (recortes de vocês, desenhos, pets, comidas, memes, hobbies).
- Atualize o caminho no array `figurinhas` em `site/data.js` (ex: `assets/figurinhas/meu-sticker.png`).
- Todo PNG sem fundo colocado aqui ganha **borda branca + sombra de adesivo** automaticamente, pode ser **arrastado** na tela e aparece no **Modo Carimbo**!

## 3. Ícones (`site/assets/icones/`)
- Todos os ícones da interface (logo Iniciar, alto-falante ON/OFF, janelas e controles de minimizar/maximizar/fechar) ficam aqui em `.svg`.

## 4. Papéis de Parede (`site/assets/papeis-de-parede/`)
- Os 4 padrões animados do fundo da tela inicial (`wallpaper-01.svg` a `wallpaper-04.svg`) ficam aqui e são referenciados em `site/styles.css`.

## 5. Sons Personalizados (`site/assets/sons/`)
- Coloque aqui seus arquivos `.mp3`, `.wav` ou `.ogg` e informe o caminho no bloco `sons` do `site/data.js` (veja os detalhes em `site/assets/sons/LEIA-ME.md`).
- Enquanto algum campo estiver vazio (`''`), o site usa os sons retrô embutidos automaticamente.

## 6. Fontes (`site/assets/fonts/` + `site/theme.css`)
- As fontes customizadas (`Homebase`, `Homebase3D`, `VintageCharge`, `WhatIWantForChristmas`, `HundergadDemo`) ficam em `site/assets/fonts/` para carregar tanto localmente quanto no Cloudflare Pages.

## 7. Subir no Cloudflare Pages
- O site é **100% estático** (HTML + CSS + JS puro, sem build step).
- No painel do Cloudflare Pages, basta configurar:
  - **Framework preset:** `None`
  - **Build command:** *(deixe vazio)*
  - **Build output directory:** `site`
