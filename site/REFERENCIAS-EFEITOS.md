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
- **Ícone customizável:** `site/assets/icones/pointer-custom.svg` *(basta trocar este arquivo ou mudar o caminho em `data.js`)*.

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

## 4. Grade Retrô em Perspectiva (`Magic UI — Retro Grid`)
- **Referência original:** https://magicui.design/docs/components/retro-grid
- **Onde está no site:** **Ato 2 — Mural de Polaroids (`#mural`)**, atrás do mural e das figurinhas arrastáveis.
- **Como foi implementado:**
  - HTML (`site/index.html`): `<div class="retro-grid">` dentro de `#mural`.
  - CSS (`site/styles.css`): `.retro-grid`, `.retro-grid__plane` (`rotateX(65deg)` em `perspective: 200px`), `.retro-grid__lines` com animação contínua `retroGridScroll` e `.retro-grid__fade` integrando suavemente com o fundo verde pastel.

---

## 5. Transições entre Seções: Folhas Empilhadas + Recorte de Papel/Ondas + Faixa Retrô (`GSAP ScrollTrigger`)
- **Onde está no site:** Em todas as transições entre os atos principais (`#hero` → `#mural` → `#wrapped` → `#raspadinha` → `#jornada` → `#finale`).
- **Como foi implementado:**
  - **Folhas Empilhadas (Camadas com Profundidade):** `#hero` até `#finale` têm `z-index` crescente (`1` a `6`) com sombra superior e divisores sobrepostos; conforme você rola, o conteúdo da seção que está saindo recua suavemente (`scale: 0.96, opacity: 0.55, y: 28`) enquanto o próximo ato sobe por cima (`y: 36 → 0`), mantendo o Hero sempre visível desde o topo.
  - **Recorte de Papel e Ondas com Parallax (`.section-scrap-edge`):** Divisores SVG orgânicos no topo de `#mural`, `#wrapped`, `#raspadinha`, `#jornada` e `#finale` em `site/index.html` alternando ondas suaves e papel rasgado com contorno retrô (`stroke: var(--cor-tinta)`), deslizando horizontalmente no scroll via GSAP (`data-parallax-dir`).
  - **Faixas Retrô no Scroll (`.retro-marquee`):** Letreiros temáticos no topo de `#mural`, `#wrapped` e `#jornada` que deslizam horizontalmente acompanhando o scroll (`data-marquee-dir`). Todas as animações respeitam `prefers-reduced-motion`.

---

## 6. Efeito Gelatina nas Figurinhas (`Animista — jello-horizontal`)
- **Referência original:** https://animista.net/play/attention/jello/jello-horizontal
- **Onde está no site:** Em **todas as figurinhas** (`.sticker-item` atuais, futuras e as coladas pelo Modo Carimbo) ao clicar/tocar nelas.
- **Como foi implementado:**
  - CSS (`site/styles.css`): `.sticker-item.is-popping img` e `.jello-horizontal` combinam `jello-horizontal` (`0.9s both`) no `<img>` com o `stickerPop` no contêiner da figurinha.

---

## 7. Bibliotecas Base Carregadas via CDN (`site/index.html`)
- **GSAP + ScrollTrigger (`gsap@3.12.7`):** animações do Hero, transições empilhadas entre seções, parallax dos recortes e letreiros, timeline da Jornada no scroll e parallax das figurinhas.
- **Canvas Confetti (`canvas-confetti@1.9.3`):** explosão de confetes do presente, mural, raspadinha, carimbo e fogos finais.
