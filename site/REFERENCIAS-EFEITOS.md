# Referências de Efeitos e Bibliotecas — Dezdodoze (10/12)

Registro de todas as animações, shaders e componentes inspirados em catálogos externos que estão sendo utilizados no site.

---

## 1. Ponteiro Animado Customizado (`Magic UI — Pointer`)
- **Referência original:** https://magicui.design/docs/components/pointer
- **Onde está no site:** Global (acompanha o cursor do mouse em toda a página, crescendo levemente ao passar por botões, caixas e figurinhas).
- **Como foi implementado:**
  - HTML (`site/index.html`): `<div id="custom-pointer" class="custom-pointer">`
  - CSS (`site/styles.css`): `.custom-pointer`, animação contínua `pointerFloat` e ocultação do cursor nativo em `body.has-custom-pointer` (`@media (pointer: fine)`).
  - JS (`site/app.js`): função `setupCustomPointer()` com interpolação suave (`lerp`) em `requestAnimationFrame`.
  - Configuração (`site/data.js`): `SITE_DATA.pointer`
- **Ícone customizável:** `site/assets/icones/pointer-donut.svg` *(cursor em formato de donut pastel; basta trocar este arquivo ou mudar o caminho em `data.js`)*.

---

## 2. Fundo de Nuvens Volumétricas em WebGL (`Aceternity UI — Cloud Shader`)
- **Referência original:** https://ui.aceternity.com/components/cloud-shader
- **Onde está no site:** **Ato 1 — Seção Hero (`#hero`)**, rodando atrás do título, da janela retrô e das figurinhas arrastáveis (`#stickers-hero` continua por cima).
- **Como foi implementado:**
  - HTML (`site/index.html`): `<canvas id="hero-cloud-canvas" class="hero-cloud-canvas">` dentro de `#hero`.
  - CSS (`site/styles.css`): `.act-hero` (degradê céu como fallback) e `.hero-cloud-canvas` (`z-index: 0`).
  - JS (`site/app.js`): função `setupHeroCloudShader()` usando exatamente o Fragment Shader original da Aceternity UI (6 camadas de nuvens com *billow noise*, *self-shadowing*, brilho solar, *silver lining* e *cirrus streaks*), pausando quando a seção sai da viewport.
  - Configuração (`site/data.js`): `SITE_DATA.hero.cloudShader` (`speed`, `count`, `cloudColor`, `skyTopColor`, `skyBottomColor`).

---

## 3. Título Animado Preservando Elemento Aninhado (`GSAP — Ignore Nested Elements`)
- **Referência original:** https://demos.gsap.com/demo/ignore-nested-elements/
- **Onde está no site:** **Ato 1 — Título Principal do Hero (`#hero-title`)**:
  > *"FELIZ ANIVERSÁRIO DE NAMORO MOOOMOOOXIN!*
  > *FELIZ 10/12 [ícone de gatinho feliz]"*
- **Como foi implementado:**
  - HTML (`site/index.html`): `<h2 id="hero-title" class="hero-title">` com `<span class="hero-cat-nested split-ignore">`.
  - CSS (`site/styles.css`): `.split-word`, `.split-char` e `.hero-cat-nested`.
  - JS (`site/app.js`): `setupHeroSplitTitle()` divide apenas os nós de texto em palavras/letras (`.split-char`) ignorando completamente `.split-ignore` (o gatinho feliz), e `animateHeroEntrance()` anima as letras em cascata via GSAP + o gatinho separado com entrada elástica e balanço contínuo.
  - Configuração (`site/data.js`): `SITE_DATA.hero.tituloLinha1`, `tituloLinha2`, `iconeGatinho`.
- **Ícone usado:** `site/assets/icones/gatinho-feliz.svg`.

---

## 4. Grade Retrô Vaporwave em Perspectiva (`Magic UI — Retro Grid` + RGB 10s)
- **Referência original:** https://magicui.design/docs/components/retro-grid
- **Onde está no site:** **Ato 2 — Mural de Polaroids (`#mural`)**, ocupando todo o fundo do mural com céu Vaporwave/Retrowave, sol estilizado e grade 3D alta atrás do mural e das figurinhas arrastáveis.
- **Como foi implementado:**
  - HTML (`site/index.html`): `<div class="retro-grid">` com `.retro-grid__sky` (estrelas, sol listrado synthwave `.retro-grid__sun` e linha de horizonte `.retro-grid__horizon`) + `.retro-grid__plane` / `.retro-grid__lines` dentro de `#mural`.
  - CSS (`site/styles.css`): `.retro-grid__plane` (`rotateX(70deg)` em `perspective: 360px`) com ciclo RGB suave de 10 segundos (`retroGridRgb 10s linear infinite`), `.retro-grid__lines` (`retroGridScroll 14s linear infinite`) e `.mural-stage` translúcido para manter o grid visível atrás das Polaroids.

---

## 4B. Fundo Espacial em Gravidade Zero (`#raspadinha`)
- **Onde está no site:** **Ato 4 — Raspadinha (`#raspadinha`)**, atrás da janela `RASPADINHA_DA_SORTE.EXE`.
- **Como foi implementado:**
  - HTML (`site/index.html`): `<div class="raspadinha-space-backdrop">` (nebulosa, três camadas densas de estrelas pontilhadas, galáxia inclinada, sol atravessando com `sol-espacial.svg`, cometas com `cometa-pastel.svg` e estrelas cadentes) + `<div id="raspadinha-bg-stage" class="raspadinha-bg-stage">`.
  - CSS (`site/styles.css`): fundo cósmico escuro (`#080C1F → #101738 → #0B1026`), `spaceTwinkle`, `spaceSunDrift`, `spaceCometFly`, `spaceShoot` e `.space-floater`.
  - JS (`site/app.js`): `setupRaspadinhaBg()` anima via `requestAnimationFrame` figurinhas `.webp`, planetas/galáxia e asteroides (`asteroide-pastel.svg`) flutuando em todas as direções e girando em gravidade zero.
- **Ícones adicionados:** `site/assets/icones/planeta-saturno.svg`, `planeta-azul.svg`, `planeta-rosa.svg`, `galaxia-pastel.svg`, `sol-espacial.svg`, `asteroide-pastel.svg`, `cometa-pastel.svg`, `seta-direita.svg` e `btn-refazer.svg`.

---

## 4C. Fundo Oceano em Escada com Praia, Barquinho, Patinhos e Bolhas de Apelidos (`#finale`)
- **Onde está no site:** **Ato 5 — Cartinha dedicada ao meu amor (`#finale`)**, atrás da carta retrô e das figurinhas/Modo Carimbo.
- **Como foi implementado:**
  - HTML & Assets (`site/index.html`): `.ocean-shoreline` (areia pastel + espuma ondulada + `#ocean-paper-boat` com `assets/icones/barquinho-papel.svg` + `#ocean-duck-couple` com `assets/icones/patinhos-casal.svg` nadando frente a frente), `.ocean-depth-steps`, `.ocean-sunrays`, 18 `.ocean-bubbles`, `.ocean-seabed` com 16 algas (`mar-alga.svg`), `#finale-ocean-stage` e `#ocean-momoxiin-layer`.
  - CSS & JS (`site/styles.css`, `site/app.js`): `setupFinaleOceanBg()` anima ~32 `.webp` da pasta `customizado-mar/` em `requestAnimationFrame` com movimento fluido horizontal, vertical e diagonal livre sem linha de corte no rodapé, além de uma bolha gigante por vez alternando entre apelidos da Gael (`Momoxiin`, `Amoreco`, `Neném`, `Bubu`, `Gagazinho`, `Gaga`, `Dandan`, `Silly`) com coração pastel de cor sempre diferente da anterior.

---

## 4E. Seção 6 — Fotinhas & Carrossel (`#carrossel`)
- **Onde está no site:** **Ato 6 — Fotinhas / O nosso Carrossel bonitinhooo (`#carrossel`)**, após a carta.
- **Como foi implementado:**
  - HTML & Assets (`site/index.html`, `site/data.js`): carrossel automático e interativo (sem legendas) com as 10 fotos de `site/assets/fotos/carrossel/CARROSSEL1.jpg`..`CARROSSEL10.jpg`, setas pastel (`seta-esquerda.svg` / `seta-direita.svg`) e bolinhas de navegação.
  - Mural & Fundo (`site/styles.css`, `site/app.js`): `#carrossel-photo-wall` exibe as 21 fotos da pasta `site/assets/fotos/fundos/` em 4 faixas horizontais opacas deslizando alternadamente para esquerda e direita sob estrelas piscantes (`.retro-sparkle-grid`), enquanto `setupCarrosselBg()` anima apenas figurinhas sorteadas de `carimbosDisponiveis` (sem SVGs no fundo) atrás da janela retrô `CARROSSEL_10_12.EXE`.

---

## 4D. Cameos Divertidos Globais (Borzoi Comprido, Gato Frajola & Gengar Espião)
- **Onde estão no site:** Flutuando sobre a tela após abrir o presente (ou pular com `Shift + P`), via `#silly-cameos` (`setupSillyCameos()` em `site/app.js`).
- **Elementos:**
  - **Borzoi gigante (`assets/icones/borzoi-comprido.svg`):** atravessa com física interativa (balançando na diagonal/subindo/descendo, arrastável pelo mouse e retornando ao rumo ao soltar) com a plaquinha *"let me do it for you"*.
  - **Gato Frajola (`assets/icones/gatinho-voador.svg`):** gato frajola preto e branco de corpo completo levando a faixa *"Eu te amo muuuuuuuuuuyy"* colada no rabinho, com a mesma física interativa do aviãozinho.
  - **Gengar espião (`assets/figurinhas/guenguinha.webp` e `guenguinha2.webp`):** espia periodicamente das bordas esquerda/direita e foge ao passar o mouse ou clicar.
  - **Botão (+) preenchido e Lixeira Pastel RGB:** `btn-mais-tracejado.svg` e `lixeira-pastel.svg` com degradê pastel de 2 cores alternando a cada 7 segundos (`setupStickerFabAndRgb()`).

---

## 5. Transições entre Seções: Folhas Empilhadas + Recorte de Papel/Ondas + Faixa Retrô (`GSAP ScrollTrigger`)
- **Onde está no site:** Em todas as transições entre os atos principais (`#hero` → `#mural` → `#wrapped` → `#raspadinha` → `#finale`).
- **Como foi implementado:**
  - **Folhas Empilhadas (Camadas com Profundidade):** `#hero` até `#finale` têm `z-index` crescente (`1` a `5`) com sombra superior e divisores sobrepostos; conforme você rola, o conteúdo da seção que está saindo recua suavemente (`scale: 0.96, opacity: 0.55, y: 28`) enquanto o próximo ato sobe por cima (`y: 36 → 0`), mantendo o Hero sempre visível desde o topo.
  - **Recorte de Papel e Ondas com Parallax (`.section-scrap-edge`):** Divisores SVG orgânicos no topo de `#mural`, `#wrapped`, `#raspadinha` e `#finale` em `site/index.html` alternando ondas suaves e papel rasgado com contorno retrô (`stroke: var(--cor-tinta)`), deslizando horizontalmente no scroll via GSAP (`data-parallax-dir`).
  - **Faixas Retrô no Scroll (`.retro-marquee`):** Letreiros temáticos no topo de `#mural` e `#wrapped` que deslizam horizontalmente acompanhando o scroll (`data-marquee-dir`). Todas as animações respeitam `prefers-reduced-motion`.

---

## 6. Efeito Gelatina nas Figurinhas (`Animista — jello-horizontal`)
- **Referência original:** https://animista.net/play/attention/jello/jello-horizontal
- **Onde está no site:** Em **todas as figurinhas** (`.sticker-item` atuais, futuras e as coladas pelo Modo Carimbo) ao clicar/tocar nelas.
- **Como foi implementado:**
  - CSS (`site/styles.css`): `.sticker-item.is-popping img` e `.jello-horizontal` combinam `jello-horizontal` (`0.9s both`) no `<img>` com o `stickerPop` no contêiner da figurinha.

---

## 7. Bibliotecas Base Carregadas via CDN (`site/index.html`)
- **GSAP + ScrollTrigger (`gsap@3.12.7`):** animações do Hero, transições empilhadas entre seções, parallax dos recortes e letreiros e parallax das figurinhas.
- **Canvas Confetti (`canvas-confetti@1.9.3`):** explosão de confetes do presente, mural, raspadinha, carimbo e fogos finais.
