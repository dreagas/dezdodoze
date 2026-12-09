/* ==========================================================================
   INTERATIVIDADE & ANIMAÇÕES — DEZDODOZE (10/12)
   100% Client-Side, pronto para Cloudflare Pages
   ========================================================================== */

(() => {
  'use strict';

  const DATA = window.SITE_DATA;
  if (!DATA) return;

  const PALETA_CONFETE = [
    '#556B2F', // Verde musgo
    '#748E44', // Verde musgo claro
    '#CBE8C5', // Verde pastel
    '#183426', // Verde escuro
    '#E63946', // Vermelho pop
    '#FF5C6A', // Coral pop
    '#A6D8F5', // Azul pastel
    '#162955', // Azul marinho
    '#2A8C7A', // Verde marinho
    '#FFE89E', // Amarelo pastel
    '#FFF8EC', // Creme retrô
    '#FFB347', // Laranja pastel
    '#7FE5D4', // Turquesa pastel
    '#FFD6E2'  // Rosa leve
  ];

  let zCounter = 40;
  let soundEnabled = true;
  let stampMode = false;
  let audioCtx = null;
  let lastScratchSoundAt = 0;
  let bgmAudio = null;
  let bgmStarted = false;

  const ICON_PATHS = {
    max: 'assets/icones/ctrl-max.svg',
    restore: 'assets/icones/ctrl-restore.svg',
    soundOn: 'assets/icones/som-on.svg',
    soundOff: 'assets/icones/som-off.svg'
  };

  const WINDOW_ICONS = {
    presente: 'assets/icones/win-presente.svg',
    hero: 'assets/icones/win-amor.svg',
    sorteador: 'assets/icones/win-motivos.svg',
    raspadinha: 'assets/icones/win-raspadinha.svg',
    carta: 'assets/icones/win-carta.svg'
  };

  /* ------------------------------------------------------------------------
     AUDIO ENGINE (Sons personalizados em site/assets/sons/ + fallback Web Audio)
     ------------------------------------------------------------------------ */
  const customAudioCache = new Map();

  const AudioEngine = {
    init() {
      if (!soundEnabled) return null;
      if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        audioCtx = new Ctx();
      }
      if (audioCtx && audioCtx.state === 'suspended') {
        audioCtx.resume().catch(() => {});
      }
      this.ensureBgm();
      return audioCtx;
    },
    ensureBgm() {
      const bgmSrc = DATA.sons && DATA.sons.musicaFundo;
      if (!bgmSrc || !soundEnabled) return;
      if (!bgmAudio) {
        bgmAudio = new Audio(bgmSrc);
        bgmAudio.loop = true;
        bgmAudio.volume = 0.28;
      }
      if (!bgmStarted || bgmAudio.paused) {
        bgmStarted = true;
        bgmAudio.play().catch(() => {});
      }
    },
    syncBgm() {
      if (!bgmAudio) return;
      if (soundEnabled) {
        bgmAudio.play().catch(() => {});
      } else {
        bgmAudio.pause();
      }
    },
    playCustom(key, fallbackFn, volume = 0.72) {
      if (!soundEnabled) return;
      const src = DATA.sons && DATA.sons[key];
      if (src) {
        try {
          let base = customAudioCache.get(src);
          if (!base) {
            base = new Audio(src);
            customAudioCache.set(src, base);
          }
          const inst = base.cloneNode();
          inst.volume = volume;
          inst.play().catch(() => fallbackFn());
          return;
        } catch (_err) {
          fallbackFn();
          return;
        }
      }
      fallbackFn();
    },
    tone(freq, duration = 0.09, type = 'triangle', gainVal = 0.12, delay = 0) {
      if (!soundEnabled) return;
      const ctx = this.init();
      if (!ctx) return;
      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(gainVal, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration);
    },
    playPop(step = 1) {
      this.tone(240 + step * 75, 0.11, 'triangle', 0.14);
    },
    playClick() {
      this.playCustom('cliqueBotao', () => this.tone(520, 0.05, 'square', 0.06), 0.55);
    },
    playFlip() {
      this.playCustom('virarPolaroid', () => {
        this.tone(380, 0.07, 'sine', 0.09, 0);
        this.tone(620, 0.08, 'sine', 0.09, 0.05);
      });
    },
    playStamp() {
      this.playCustom('carimbo', () => {
        this.tone(300, 0.06, 'triangle', 0.12, 0);
        this.tone(580, 0.1, 'triangle', 0.1, 0.04);
      });
    },
    playFanfare() {
      this.playCustom('presenteAbrir', () => {
        const notes = [523.25, 659.25, 783.99, 1046.5];
        notes.forEach((n, idx) => this.tone(n, 0.22, 'triangle', 0.13, idx * 0.08));
      });
    },
    playScratch() {
      const now = performance.now();
      if (now - lastScratchSoundAt < 90) return;
      lastScratchSoundAt = now;
      this.playCustom('raspar', () => {
        this.tone(180 + Math.random() * 140, 0.035, 'sawtooth', 0.03);
      }, 0.35);
    },
    playJackpot() {
      this.playCustom('premioMaior', () => {
        const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98];
        notes.forEach((n, idx) => this.tone(n, 0.26, 'triangle', 0.14, idx * 0.075));
      });
    },
    playTear(step = 1) {
      this.playCustom('presenteRasgar', () => {
        if (!soundEnabled) return;
        const ctx = this.init();
        if (!ctx) return;
        const duration = 0.14;
        const bufferSize = Math.floor(ctx.sampleRate * duration);
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i += 1) {
          data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
        }
        const noise = ctx.createBufferSource();
        noise.buffer = buffer;

        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.value = 1100 + step * 240;
        filter.Q.value = 1.4;

        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.18, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

        noise.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        noise.start();
      });
    }
  };

  /* ------------------------------------------------------------------------
     CONFETE SEGURO (duração estendida, formatos variados e bordas aleatórias)
     ------------------------------------------------------------------------ */
  const CONFETTI_SHAPES = ['square', 'circle', 'star'];

  function pickRandomColors() {
    const shuffled = [...PALETA_CONFETE].sort(() => Math.random() - 0.5);
    const count = 4 + Math.floor(Math.random() * 5);
    return shuffled.slice(0, count);
  }

  function pickRandomShapes() {
    const shuffled = [...CONFETTI_SHAPES].sort(() => Math.random() - 0.5);
    const count = 2 + Math.floor(Math.random() * 2);
    return shuffled.slice(0, count);
  }

  function getRandomEdgeBurst() {
    const mode = Math.floor(Math.random() * 5);
    switch (mode) {
      case 0: // Borda esquerda
        return {
          origin: { x: 0.01, y: 0.15 + Math.random() * 0.7 },
          angle: -15 + Math.random() * 55,
          spread: 55 + Math.random() * 35,
          startVelocity: 42 + Math.random() * 22
        };
      case 1: // Borda direita
        return {
          origin: { x: 0.99, y: 0.15 + Math.random() * 0.7 },
          angle: 140 + Math.random() * 55,
          spread: 55 + Math.random() * 35,
          startVelocity: 42 + Math.random() * 22
        };
      case 2: // Borda inferior
        return {
          origin: { x: 0.1 + Math.random() * 0.8, y: 0.98 },
          angle: 65 + Math.random() * 50,
          spread: 65 + Math.random() * 40,
          startVelocity: 48 + Math.random() * 24
        };
      case 3: // Borda superior (chuva caindo)
        return {
          origin: { x: 0.08 + Math.random() * 0.84, y: 0.02 },
          angle: 245 + Math.random() * 50,
          spread: 75 + Math.random() * 45,
          startVelocity: 22 + Math.random() * 18
        };
      default: // Ponto aleatório dentro da área visível
        return {
          origin: { x: 0.15 + Math.random() * 0.7, y: 0.2 + Math.random() * 0.58 },
          angle: Math.random() * 360,
          spread: 110 + Math.random() * 250,
          startVelocity: 28 + Math.random() * 22
        };
    }
  }

  function fireConfetti(options = {}) {
    if (typeof window.confetti !== 'function') return;
    const edge = options.origin ? {} : getRandomEdgeBurst();
    window.confetti({
      particleCount: 45 + Math.floor(Math.random() * 35),
      spread: 80,
      ticks: 420,
      gravity: 0.58 + Math.random() * 0.16,
      decay: 0.92 + Math.random() * 0.025,
      scalar: 0.85 + Math.random() * 0.6,
      drift: (Math.random() - 0.5) * 0.9,
      flat: Math.random() < 0.3,
      shapes: pickRandomShapes(),
      colors: pickRandomColors(),
      ...edge,
      ...options
    });
  }

  function fireConfettiShow(waves = 6) {
    for (let i = 0; i < waves; i += 1) {
      setTimeout(() => {
        fireConfetti({
          particleCount: 40 + Math.floor(Math.random() * 35),
          ticks: 460
        });
      }, i * 160);
    }
  }

  function fireFireworks() {
    fireConfettiShow(7);
  }

  /* ------------------------------------------------------------------------
     DRAG & DROP UNIVERSAL (Pointer Events: mouse + toque)
     ------------------------------------------------------------------------ */
  function makeDraggable(el, { boundsEl = null, onTap = null } = {}) {
    let startX = 0;
    let startY = 0;
    let origLeft = 0;
    let origTop = 0;
    let dragging = false;
    let moved = false;

    el.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button')) return;
      e.stopPropagation();
      dragging = true;
      moved = false;
      zCounter += 1;
      el.style.zIndex = String(zCounter);
      el.classList.add('is-dragging');
      el.setPointerCapture(e.pointerId);

      startX = e.clientX;
      startY = e.clientY;
      origLeft = el.offsetLeft;
      origTop = el.offsetTop;
    });

    el.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (Math.hypot(dx, dy) > 6) moved = true;
      if (!moved) return;

      let nextLeft = origLeft + dx;
      let nextTop = origTop + dy;

      if (boundsEl) {
        const maxX = Math.max(0, boundsEl.clientWidth - el.offsetWidth);
        const maxY = Math.max(0, boundsEl.clientHeight - el.offsetHeight);
        nextLeft = Math.min(Math.max(0, nextLeft), maxX);
        nextTop = Math.min(Math.max(0, nextTop), maxY);
      }

      el.style.left = `${nextLeft}px`;
      el.style.top = `${nextTop}px`;
      el.style.right = 'auto';
      el.style.bottom = 'auto';
    });

    const endDrag = (e) => {
      if (!dragging) return;
      dragging = false;
      el.classList.remove('is-dragging');
      if (el.hasPointerCapture(e.pointerId)) {
        el.releasePointerCapture(e.pointerId);
      }
      if (!moved && typeof onTap === 'function') {
        onTap(e);
      }
    };

    el.addEventListener('pointerup', endDrag);
    el.addEventListener('pointercancel', endDrag);
  }

  /* ------------------------------------------------------------------------
     ATO 0: CAIXA DE PRESENTE INTERATIVA
     ------------------------------------------------------------------------ */
  function spawnPaperScraps(stageEl, count = 5) {
    if (!stageEl) return;
    const scrapColors = ['#FFD6E2', '#F29CB8', '#FFE89E', '#E63946', '#FFFDF9'];
    for (let i = 0; i < count; i += 1) {
      const scrap = document.createElement('span');
      scrap.className = 'paper-scrap';
      scrap.style.left = '50%';
      scrap.style.top = '48%';
      scrap.style.background = scrapColors[i % scrapColors.length];
      scrap.style.setProperty('--tx', `${Math.round(-120 + Math.random() * 240)}px`);
      scrap.style.setProperty('--ty', `${Math.round(-110 + Math.random() * 90)}px`);
      scrap.style.setProperty('--rot', `${Math.round(-220 + Math.random() * 440)}deg`);
      stageEl.appendChild(scrap);
      setTimeout(() => scrap.remove(), 750);
    }
  }

  let restorePresenteWindow = null;

  function setupPresenteGate() {
    const gate = document.getElementById('presente-gate');
    const wallpaperToast = document.getElementById('wallpaper-toast');
    const giftStage = document.getElementById('gift-stage');
    const giftBtn = document.getElementById('gift-box');
    const statusEl = document.getElementById('presente-status');
    const progressEl = document.getElementById('presente-progress');
    const replayBtn = document.getElementById('btn-replay-gift');

    document.getElementById('presente-window-title').textContent = DATA.presente.tituloJanela;
    document.getElementById('presente-selo').textContent = DATA.presente.selo;
    document.getElementById('presente-chamada').textContent = DATA.presente.chamada;
    document.getElementById('presente-sub').textContent = DATA.presente.subchamada;

    const total = DATA.presente.totalCliques || 5;
    const transitionDelay = DATA.presente.atrasoTransicaoMs || 2600;
    const initialMsg = DATA.presente.mensagemInicial || `Clica em miim! Eu sou um presente só seu(0/${total})`;
    const WALLPAPER_NAMES = [
      'Crochê',
      'Festa',
      'Mar',
      'Pintura'
    ];
    let currentWallpaper = 1;
    let toastTimer = null;
    let openTimer = null;
    let midConfettiTimer = null;
    let clicks = 0;
    let opening = false;

    const renderProgress = () => {
      progressEl.innerHTML = '';
      for (let i = 0; i < total; i += 1) {
        const cell = document.createElement('div');
        cell.className = `retro-progress__cell${i < clicks ? ' is-filled' : ''}`;
        progressEl.appendChild(cell);
      }
    };

    const revealMainExperience = ({ skipEntranceAnim = false } = {}) => {
      clearTimeout(openTimer);
      clearTimeout(midConfettiTimer);
      opening = false;
      gate.classList.add('is-hidden');
      document.body.classList.remove('locked');
      statusEl.classList.remove('is-celebrating');
      window.scrollTo({ top: 0, behavior: 'instant' });

      if (window.gsap) {
        window.gsap.set('.act-inner', { opacity: 1 });
      }

      if (skipEntranceAnim) {
        if (window.gsap) {
          window.gsap.killTweensOf('#hero .hero-date-badge, #hero .hero-window, #hero-title .split-char, #hero-title .split-ignore');
          window.gsap.set('#hero .hero-date-badge, #hero .hero-window, #hero-title .split-char, #hero-title .split-ignore', {
            opacity: 1,
            y: 0,
            scale: 1,
            rotate: 0
          });
        }
      } else {
        animateHeroEntrance();
      }

      requestAnimationFrame(() => {
        if (window.ScrollTrigger) {
          window.ScrollTrigger.refresh(true);
        }
      });
    };

    const resetGate = () => {
      clearTimeout(openTimer);
      clearTimeout(midConfettiTimer);
      clicks = 0;
      opening = false;
      giftBtn.dataset.tear = '0';
      giftBtn.classList.remove('is-opening', 'shake-1', 'shake-2', 'shake-3', 'shake-4');
      statusEl.classList.remove('is-celebrating');
      statusEl.textContent = initialMsg;
      renderProgress();
      document.body.classList.add('locked');
      gate.classList.remove('is-hidden');
      if (typeof restorePresenteWindow === 'function') restorePresenteWindow();
      window.scrollTo({ top: 0, behavior: 'instant' });
    };

    const handleGiftClick = () => {
      if (opening) return;
      clicks += 1;
      giftBtn.dataset.tear = String(Math.min(clicks, 5));
      AudioEngine.playTear(clicks);
      AudioEngine.playPop(clicks);
      renderProgress();
      spawnPaperScraps(giftStage, 4 + clicks);

      const msgIdx = Math.min(clicks - 1, DATA.presente.mensagensCliques.length - 1);
      statusEl.textContent = DATA.presente.mensagensCliques[msgIdx];

      giftBtn.classList.remove('shake-1', 'shake-2', 'shake-3', 'shake-4');
      void giftBtn.offsetWidth;

      if (clicks < total) {
        giftBtn.classList.add(`shake-${Math.min(clicks, 4)}`);
        fireConfetti({ particleCount: 16 + clicks * 6, spread: 50, origin: { y: 0.56 } });
        return;
      }

      opening = true;
      giftBtn.classList.add('is-opening');
      statusEl.classList.add('is-celebrating');
      AudioEngine.playFanfare();
      fireFireworks();

      midConfettiTimer = setTimeout(() => {
        fireConfetti({ particleCount: 75, spread: 95, origin: { y: 0.55 } });
      }, Math.round(transitionDelay * 0.45));

      openTimer = setTimeout(() => {
        revealMainExperience({ skipEntranceAnim: false });
      }, transitionDelay);
    };

    // Atalho Shift + P para pular a tela inicial imediatamente (útil para testes de fontes/layout)
    window.addEventListener('keydown', (e) => {
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.isContentEditable)) {
        return;
      }
      if (e.shiftKey && !e.ctrlKey && !e.altKey && !e.metaKey && e.key.toLowerCase() === 'p') {
        if (!gate.classList.contains('is-hidden')) {
          e.preventDefault();
          revealMainExperience({ skipEntranceAnim: true });
        }
      }
    });

  function getNextDec10Target(now = new Date()) {
    const year = now.getFullYear();
    const targetThisYear = new Date(year, 11, 10, 0, 0, 0, 0);
    if (targetThisYear.getTime() - now.getTime() <= 24 * 60 * 60 * 1000) {
      return new Date(year + 1, 11, 10, 0, 0, 0, 0);
    }
    return targetThisYear;
  }

  function setupStickyCountdown(gateEl) {
    const stickyEl = document.getElementById('desktop-sticky-note');
    const targetLabelEl = document.getElementById('sticky-target-label');
    const daysEl = document.getElementById('cd-days');
    const hoursEl = document.getElementById('cd-hours');
    const minsEl = document.getElementById('cd-mins');
    const secsEl = document.getElementById('cd-secs');
    if (!stickyEl || !daysEl) return;

    const updateCountdown = () => {
      const now = new Date();
      const target = getNextDec10Target(now);
      const diffMs = Math.max(0, target.getTime() - now.getTime());
      const totalSecs = Math.floor(diffMs / 1000);
      const days = Math.floor(totalSecs / 86400);
      const hours = Math.floor((totalSecs % 86400) / 3600);
      const mins = Math.floor((totalSecs % 3600) / 60);
      const secs = totalSecs % 60;

      if (targetLabelEl) {
        targetLabelEl.textContent = `Contagem para o próximo aniversário já rolando hein 10/12/${target.getFullYear()}`;
      }
      daysEl.textContent = String(days).padStart(3, '0');
      hoursEl.textContent = String(hours).padStart(2, '0');
      minsEl.textContent = String(mins).padStart(2, '0');
      secsEl.textContent = String(secs).padStart(2, '0');
    };

    makeDraggable(stickyEl, { boundsEl: gateEl });
    updateCountdown();
    setInterval(updateCountdown, 1000);
  }

    // Clicar no fundo da tela troca o papel de parede animado!
    gate.addEventListener('click', (e) => {
      if (e.target.closest('.retro-window, #win-taskbar, .sticky-note')) return;
      currentWallpaper = (currentWallpaper % 4) + 1;
      gate.dataset.wallpaper = String(currentWallpaper);
      AudioEngine.playClick();
      fireConfetti({
        particleCount: 18,
        spread: 55,
        origin: { x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight }
      });
      if (wallpaperToast) {
        wallpaperToast.innerHTML = `<img class="inline-icon" src="assets/icones/paleta-toast.svg" alt="" draggable="false" /><span>${WALLPAPER_NAMES[currentWallpaper - 1]}</span>`;
        wallpaperToast.classList.add('is-visible');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => wallpaperToast.classList.remove('is-visible'), 2000);
      }
    });

    setupStickyCountdown(gate);

    statusEl.textContent = initialMsg;
    giftBtn.addEventListener('click', handleGiftClick);
    replayBtn.addEventListener('click', () => {
      AudioEngine.playClick();
      resetGate();
    });

    renderProgress();
  }

  /* ------------------------------------------------------------------------
     ATO 1: HERO + CLOUD SHADER + IGNORE NESTED ELEMENTS
     ------------------------------------------------------------------------ */
  function setupHeroSplitTitle(titleEl) {
    if (!titleEl) return;
    const linha1 = DATA.hero.tituloLinha1 || 'FELIZ ANIVERSÁRIO DE NAMORO MOOOMOOOXIN!';
    const linha2 = DATA.hero.tituloLinha2 || 'FELIZ 10/12';
    const catIcon = DATA.hero.iconeGatinho || 'assets/icones/gatinho-feliz.svg';

    titleEl.innerHTML = '';
    titleEl.appendChild(document.createTextNode(linha1));
    titleEl.appendChild(document.createElement('br'));
    titleEl.appendChild(document.createTextNode(`${linha2} `));

    const catWrap = document.createElement('span');
    catWrap.className = 'hero-cat-nested split-ignore';
    const catImg = document.createElement('img');
    catImg.src = catIcon;
    catImg.alt = 'Gatinho feliz';
    catImg.draggable = false;
    catWrap.appendChild(catImg);
    titleEl.appendChild(catWrap);

    // Divide apenas nós de texto em .split-word/.split-char, ignorando .split-ignore
    const nodes = Array.from(titleEl.childNodes);
    const fragment = document.createDocumentFragment();

    nodes.forEach((node) => {
      if (node.nodeType === Node.ELEMENT_NODE && node.classList.contains('split-ignore')) {
        fragment.appendChild(node);
        return;
      }
      if (node.nodeType !== Node.TEXT_NODE) {
        fragment.appendChild(node);
        return;
      }

      const parts = node.textContent.split(/(\s+)/);
      parts.forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          fragment.appendChild(document.createTextNode(' '));
          return;
        }
        const wordSpan = document.createElement('span');
        wordSpan.className = 'split-word';
        Array.from(part).forEach((ch) => {
          const charSpan = document.createElement('span');
          charSpan.className = 'split-char';
          charSpan.textContent = ch;
          wordSpan.appendChild(charSpan);
        });
        fragment.appendChild(wordSpan);
      });
    });

    titleEl.innerHTML = '';
    titleEl.appendChild(fragment);
  }

  function setupHeroCloudShader() {
    const heroEl = document.getElementById('hero');
    const canvas = document.getElementById('hero-cloud-canvas');
    if (!heroEl || !canvas) return;

    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: false,
      premultipliedAlpha: false
    });
    if (!gl) return;

    const VERT = `
      attribute vec2 a_pos;
      varying vec2 v_uv;
      void main() {
        v_uv = a_pos * 0.5 + 0.5;
        gl_Position = vec4(a_pos, 0.0, 1.0);
      }
    `;

    // Original cloud shader for Aceternity UI
    const FRAG = `
      #ifdef GL_FRAGMENT_PRECISION_HIGH
      precision highp float;
      #else
      precision mediump float;
      #endif

      varying vec2 v_uv;

      uniform vec2 u_res;
      uniform float u_time;
      uniform float u_count;
      uniform vec3 u_cloud;
      uniform vec3 u_skyTop;
      uniform vec3 u_skyBottom;

      const mat2 R = mat2(0.80, 0.60, -0.60, 0.80);

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(41.31, 289.17))) * 26737.367);
      }

      float vnoise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float a = hash(i);
        float b = hash(i + vec2(1.0, 0.0));
        float c = hash(i + vec2(0.0, 1.0));
        float d = hash(i + vec2(1.0, 1.0));
        return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
      }

      float fbm(vec2 p) {
        float sum = 0.0;
        float amp = 0.5;
        for (int i = 0; i < 4; i++) {
          sum += amp * vnoise(p);
          p = R * p * 2.03 + 19.19;
          amp *= 0.5;
        }
        return sum;
      }

      float billow(vec2 p) {
        float sum = 0.0;
        float amp = 0.5;
        for (int i = 0; i < 5; i++) {
          sum += amp * (1.0 - abs(2.0 * vnoise(p) - 1.0));
          p = R * p * 2.11 + 13.37;
          amp *= 0.5;
        }
        return sum;
      }

      float cloudDensity(vec2 p, vec2 c, vec2 r, float seed, float t) {
        vec2 q = p - c;
        float ry = q.y > 0.0 ? r.y : r.y * 0.42;
        float env = 1.0 - length(vec2(q.x / r.x, q.y / ry));
        if (env < -0.35) return 0.0;

        vec2 dp = q * (2.4 / r.x) + seed;
        dp += 0.6 * vec2(
          fbm(dp * 1.4 + t * 0.04),
          fbm(dp * 1.4 + 7.7 - t * 0.03)
        );
        float detail = billow(dp * 1.6);
        return env + (detail - 0.62) * 0.62;
      }

      vec3 shadeCloud(vec3 color, vec3 sky, vec2 p, vec2 c, vec2 r, float seed, float t, float dist) {
        float d = cloudDensity(p, c, r, seed, t);
        if (d < 0.02) return color;

        float dUp = cloudDensity(p + vec2(0.0, r.y * 0.55), c, r, seed, t);
        float occl = clamp((dUp - d) * 1.1 + d * 0.55, 0.0, 1.0);

        vec3 lit = u_cloud * 1.04;
        vec3 shadow = mix(u_cloud * 0.60, sky, 0.38);
        vec3 cloudCol = mix(lit, shadow, occl * 0.85);

        float alpha = smoothstep(0.02, 0.38, d);
        float rim = smoothstep(0.02, 0.14, d) * (1.0 - smoothstep(0.14, 0.40, d));
        cloudCol += rim * 0.10;

        cloudCol = mix(cloudCol, sky, dist * 0.35);
        alpha *= mix(1.0, 0.8, dist);

        return mix(color, cloudCol, alpha);
      }

      vec3 cloudPass(vec3 color, vec3 sky, vec2 p, float aspect, float t,
                     float spd, float phase, float y, vec2 r, float seed, float dist) {
        float cx = mix(-r.x - 0.25, aspect + r.x + 0.25, fract(t * spd + phase));
        float cy = y + sin(t * 0.05 + phase * 6.2831) * 0.012;
        return shadeCloud(color, sky, p, vec2(cx, cy), r, seed, t, dist);
      }

      void main() {
        float aspect = u_res.x / u_res.y;
        vec2 p = vec2(v_uv.x * aspect, v_uv.y);
        float t = u_time;

        vec3 sky = mix(u_skyBottom, u_skyTop, v_uv.y);
        vec3 color = sky;

        color = mix(color, u_skyBottom * 1.06, smoothstep(0.35, 0.0, v_uv.y) * 0.5);

        vec2 sunPos = vec2(aspect * 0.78, 0.92);
        float sunDist = length(p - sunPos);
        color += vec3(1.0, 0.95, 0.82) * exp(-sunDist * sunDist * 5.0) * 0.28;

        float cirrusBand = smoothstep(0.55, 0.8, v_uv.y) * (1.0 - smoothstep(0.9, 1.0, v_uv.y));
        if (cirrusBand > 0.01) {
          float streak = fbm(vec2(p.x * 1.6 - t * 0.006, p.y * 12.0));
          float wisp = smoothstep(0.52, 0.78, streak) * cirrusBand;
          color = mix(color, u_cloud * 0.98, wisp * 0.35);
        }

        if (u_count > 5.5) {
          color = cloudPass(color, sky, p, aspect, t, 0.006, 0.10, 0.84, vec2(0.20, 0.10), 43.7, 1.0);
        }
        if (u_count > 4.5) {
          color = cloudPass(color, sky, p, aspect, t, 0.008, 0.62, 0.73, vec2(0.24, 0.12), 71.3, 0.85);
        }
        if (u_count > 3.5) {
          color = cloudPass(color, sky, p, aspect, t, 0.011, 0.33, 0.60, vec2(0.34, 0.16), 17.3, 0.55);
        }
        if (u_count > 2.5) {
          color = cloudPass(color, sky, p, aspect, t, 0.013, 0.80, 0.47, vec2(0.30, 0.15), 29.9, 0.45);
        }
        if (u_count > 1.5) {
          color = cloudPass(color, sky, p, aspect, t, 0.016, 0.05, 0.35, vec2(0.46, 0.20), 91.1, 0.15);
        }
        color = cloudPass(color, sky, p, aspect, t, 0.020, 0.48, 0.20, vec2(0.56, 0.24), 57.2, 0.0);

        gl_FragColor = vec4(color, 1.0);
      }
    `;

    const parseHex = (color) => {
      const value = String(color || '').trim();
      if (value.startsWith('#')) {
        const hex = value.slice(1);
        if (hex.length === 3) {
          return [
            parseInt(hex[0] + hex[0], 16) / 255,
            parseInt(hex[1] + hex[1], 16) / 255,
            parseInt(hex[2] + hex[2], 16) / 255
          ];
        }
        return [
          parseInt(hex.slice(0, 2), 16) / 255,
          parseInt(hex.slice(2, 4), 16) / 255,
          parseInt(hex.slice(4, 6), 16) / 255
        ];
      }
      return [0.98, 0.97, 0.95];
    };

    const compile = (type, source) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vert = compile(gl.VERTEX_SHADER, VERT);
    const frag = compile(gl.FRAGMENT_SHADER, FRAG);
    if (!vert || !frag) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vert);
    gl.attachShader(program, frag);
    gl.bindAttribLocation(program, 0, 'a_pos');
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    const loc = {
      res: gl.getUniformLocation(program, 'u_res'),
      time: gl.getUniformLocation(program, 'u_time'),
      count: gl.getUniformLocation(program, 'u_count'),
      cloud: gl.getUniformLocation(program, 'u_cloud'),
      skyTop: gl.getUniformLocation(program, 'u_skyTop'),
      skyBottom: gl.getUniformLocation(program, 'u_skyBottom')
    };

    const cfg = DATA.hero.cloudShader || {};
    const speed = Number(cfg.speed ?? 1);
    const count = Math.min(6, Math.max(1, Number(cfg.count ?? 6)));
    const cloudRgb = parseHex(cfg.cloudColor || '#fbf8f2');
    const skyTopRgb = parseHex(cfg.skyTopColor || '#3876ba');
    const skyBottomRgb = parseHex(cfg.skyBottomColor || '#8cbfe8');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.clientWidth || heroEl.clientWidth;
      const height = canvas.clientHeight || heroEl.clientHeight;
      const w = Math.max(1, Math.floor(width * dpr));
      const h = Math.max(1, Math.floor(height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
      gl.uniform2f(loc.res, w, h);
    };

    if (window.ResizeObserver) {
      const observer = new ResizeObserver(resize);
      observer.observe(canvas);
    }
    window.addEventListener('resize', resize);
    resize();

    let isVisible = true;
    const visObserver = new IntersectionObserver((entries) => {
      isVisible = Boolean(entries[0] && entries[0].isIntersecting);
    }, { threshold: 0.02 });
    visObserver.observe(heroEl);

    const start = performance.now();
    const draw = (now) => {
      requestAnimationFrame(draw);
      if (!isVisible || document.hidden) return;
      resize();
      const elapsed = reduceMotion ? 0 : ((now - start) / 1000) * speed;
      gl.uniform1f(loc.time, elapsed);
      gl.uniform1f(loc.count, count);
      gl.uniform3f(loc.cloud, cloudRgb[0], cloudRgb[1], cloudRgb[2]);
      gl.uniform3f(loc.skyTop, skyTopRgb[0], skyTopRgb[1], skyTopRgb[2]);
      gl.uniform3f(loc.skyBottom, skyBottomRgb[0], skyBottomRgb[1], skyBottomRgb[2]);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    requestAnimationFrame(draw);
  }

  function setupHero() {
    document.getElementById('hero-date-badge').textContent = DATA.hero.seloTopo;
    setupHeroSplitTitle(document.getElementById('hero-title'));
    setupHeroCloudShader();
    document.getElementById('hero-window-title').textContent = DATA.hero.janelaTitulo;
    document.getElementById('hero-subtitle').textContent = DATA.hero.subtitulo;
  }

  function animateHeroEntrance() {
    if (!window.gsap) return;
    const { gsap } = window;
    gsap.fromTo(
      '#hero .hero-date-badge, #hero .hero-window',
      { y: 28, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.65, stagger: 0.1, ease: 'back.out(1.6)' }
    );
    gsap.fromTo(
      '#hero-title .split-char',
      { y: 34, opacity: 0, rotate: -6 },
      { y: 0, opacity: 1, rotate: 0, duration: 0.55, stagger: 0.022, ease: 'back.out(1.7)' }
    );
    gsap.fromTo(
      '#hero-title .split-ignore',
      { scale: 0, opacity: 0, rotate: -22 },
      { scale: 1, opacity: 1, rotate: 0, duration: 0.75, delay: 0.45, ease: 'elastic.out(1, 0.55)' }
    );
  }

  /* ------------------------------------------------------------------------
     ATO 2: MURAL DE POLAROIDS ARRASTÁVEIS + FLIP 3D
     ------------------------------------------------------------------------ */
  function setupMural() {
    const stage = document.getElementById('mural-stage');
    const cards = [];

    const layoutGrid = () => {
      const cols = stage.clientWidth < 620 ? 2 : 3;
      const cardW = stage.clientWidth < 680 ? 196 : 248;
      const cardH = stage.clientWidth < 680 ? 258 : 308;
      const gapX = Math.max(14, (stage.clientWidth - cols * cardW) / (cols + 1));
      const gapY = 26;

      cards.forEach((card, i) => {
        const col = i % cols;
        const row = Math.floor(i / cols);
        card.style.left = `${Math.round(gapX + col * (cardW + gapX))}px`;
        card.style.top = `${Math.round(24 + row * (cardH + gapY))}px`;
        card.style.transform = `rotate(${i % 2 === 0 ? -2 : 2}deg)`;
      });
    };

    const layoutMessy = () => {
      const isCompact = stage.clientWidth < 720;
      if (isCompact) {
        layoutGrid();
        return;
      }
      const maxW = Math.max(240, stage.clientWidth - 270);
      const maxH = Math.max(260, stage.clientHeight - 330);

      DATA.polaroids.forEach((item, i) => {
        const card = cards[i];
        const left = Math.min(maxW, Math.round((item.x / 100) * stage.clientWidth));
        const top = Math.min(maxH, Math.round((item.y / 100) * stage.clientHeight));
        card.style.left = `${left}px`;
        card.style.top = `${top}px`;
        card.style.transform = `rotate(${item.rotacaoInicial}deg)`;
      });
    };

    DATA.polaroids.forEach((item) => {
      const card = document.createElement('article');
      card.className = 'polaroid-card';
      card.dataset.id = item.id;

      card.innerHTML = `
        <div class="polaroid-tape" style="background:${item.corFita}"></div>
        <div class="polaroid-inner">
          <div class="polaroid-face polaroid-face--front">
            <img class="polaroid-photo" src="${item.imagem}" alt="${item.legenda}" loading="lazy" />
            <p class="polaroid-caption">${item.legenda}</p>
            <div class="polaroid-meta">
              <span>${item.data}</span>
              <button class="polaroid-flip-btn" type="button">Virar ↻</button>
            </div>
          </div>
          <div class="polaroid-face polaroid-face--back">
            <span class="polaroid-back-title">VERSO SECRETO • ${item.data}</span>
            <p class="polaroid-back-text">${item.verso}</p>
            <div class="polaroid-meta">
              <span>10/12</span>
              <button class="polaroid-flip-btn" type="button">Voltar ↺</button>
            </div>
          </div>
        </div>
      `;

      const toggleFlip = () => {
        card.classList.toggle('is-flipped');
        AudioEngine.playFlip();
      };

      card.querySelectorAll('.polaroid-flip-btn').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          toggleFlip();
        });
      });

      card.addEventListener('dblclick', toggleFlip);

      makeDraggable(card, { boundsEl: stage });
      stage.appendChild(card);
      cards.push(card);
    });

    layoutMessy();

    document.getElementById('btn-organize').addEventListener('click', () => {
      AudioEngine.playClick();
      layoutGrid();
    });

    document.getElementById('btn-mess').addEventListener('click', () => {
      AudioEngine.playClick();
      cards.forEach((card) => {
        const maxW = Math.max(40, stage.clientWidth - card.offsetWidth - 16);
        const maxH = Math.max(40, stage.clientHeight - card.offsetHeight - 16);
        card.style.left = `${Math.round(12 + Math.random() * maxW)}px`;
        card.style.top = `${Math.round(16 + Math.random() * maxH)}px`;
        card.style.transform = `rotate(${Math.round(-12 + Math.random() * 24)}deg)`;
      });
    });

    window.addEventListener('resize', () => {
      if (stage.clientWidth < 720) layoutGrid();
    });
  }

  /* ------------------------------------------------------------------------
     ATO 3: WRAPPED + CONTADORES + SORTEADOR DE MOTIVOS
     ------------------------------------------------------------------------ */
  function animateCounter(el, target, suffix = '') {
    if (el.dataset.counted === '1') return;
    el.dataset.counted = '1';
    const obj = { val: 0 };

    if (window.gsap) {
      window.gsap.to(obj, {
        val: target,
        duration: 1.5,
        ease: 'power2.out',
        onUpdate: () => {
          el.textContent = `${Math.round(obj.val).toLocaleString('pt-BR')}${suffix}`;
        }
      });
    } else {
      el.textContent = `${target.toLocaleString('pt-BR')}${suffix}`;
    }
  }

  function setupWrapped() {
    document.getElementById('wrapped-title').textContent = DATA.wrapped.titulo;
    document.getElementById('wrapped-subtitle').textContent = DATA.wrapped.subtitulo;

    const grid = document.getElementById('wrapped-grid');
    grid.innerHTML = '';

    DATA.wrapped.cards.forEach((card) => {
      const el = document.createElement('article');
      el.className = `wrapped-card wrapped-card--${card.tema}`;
      el.innerHTML = `
        <div class="wrapped-card__number" data-target="${card.numero}" data-suffix="${card.sufixo || ''}">0</div>
        <h3 class="wrapped-card__title">${card.titulo}</h3>
        <p class="wrapped-card__detail">${card.detalhe}</p>
      `;
      grid.appendChild(el);
    });

    const numberEls = grid.querySelectorAll('.wrapped-card__number');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const target = Number(entry.target.dataset.target || 0);
            const suffix = entry.target.dataset.suffix || '';
            animateCounter(entry.target, target, suffix);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 }
    );
    numberEls.forEach((n) => observer.observe(n));

    // Sorteador de motivos estilo roleta anos 90
    const output = document.getElementById('sorteador-output');
    const btnSortear = document.getElementById('btn-sortear');
    const motivos = DATA.wrapped.motivosAleatorios;
    let spinning = false;
    let lastIdx = -1;

    btnSortear.addEventListener('click', () => {
      if (spinning || !motivos.length) return;
      spinning = true;
      AudioEngine.playClick();

      let ticks = 0;
      const timer = setInterval(() => {
        const rand = Math.floor(Math.random() * motivos.length);
        output.textContent = motivos[rand];
        AudioEngine.tone(420 + ticks * 30, 0.04, 'square', 0.05);
        ticks += 1;

        if (ticks >= 10) {
          clearInterval(timer);
          let finalIdx = Math.floor(Math.random() * motivos.length);
          if (motivos.length > 1 && finalIdx === lastIdx) {
            finalIdx = (finalIdx + 1) % motivos.length;
          }
          lastIdx = finalIdx;
          output.textContent = `"${motivos[finalIdx]}"`;
          AudioEngine.playPop(3);
          fireConfetti({ particleCount: 35, spread: 60, origin: { y: 0.7 } });
          spinning = false;
        }
      }, 65);
    });
  }

  /* ------------------------------------------------------------------------
     ATO 4: RASPADINHA DO PRÊMIO MAIOR (3 TENTATIVAS)
     ------------------------------------------------------------------------ */
  function setupRaspadinha() {
    const cfg = DATA.raspadinha;
    if (!cfg) return;

    document.getElementById('raspadinha-window-title').textContent = cfg.janelaTitulo;
    document.getElementById('raspadinha-title').textContent = cfg.titulo;
    document.getElementById('raspadinha-subtitle').textContent = cfg.subtitulo;

    const fichasEl = document.getElementById('raspadinha-fichas');
    const cardEl = document.getElementById('scratch-card');
    const badgeEl = document.getElementById('raspadinha-premio-badge');
    const fotoEl = document.getElementById('raspadinha-premio-foto');
    const tituloEl = document.getElementById('raspadinha-premio-titulo');
    const descEl = document.getElementById('raspadinha-premio-desc');
    const canvas = document.getElementById('scratch-canvas');
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    const statusEl = document.getElementById('raspadinha-status');
    const btnReveal = document.getElementById('btn-scratch-reveal');
    const btnNext = document.getElementById('btn-scratch-next');
    const historicoEl = document.getElementById('raspadinha-historico');

    const total = cfg.totalTentativas || 3;
    let attempt = 1;
    let revealed = false;
    let isDrawing = false;
    let lastPt = null;
    let strokeCount = 0;
    let currentPrize = null;
    let pool = [];
    let historico = [];

    const shufflePool = () => {
      pool = [...cfg.premiosSecundarios].sort(() => Math.random() - 0.5);
    };

    const renderFichas = () => {
      fichasEl.innerHTML = '';
      for (let i = 1; i <= total; i += 1) {
        const pill = document.createElement('span');
        const isCurrent = i === attempt;
        const isUsed = i < attempt;
        const isFinal = i === total;
        pill.className = 'raspadinha-ficha';
        if (isCurrent) pill.classList.add('is-current');
        if (isUsed) pill.classList.add('is-used');
        if (isFinal && isCurrent) pill.classList.add('is-jackpot-ficha');

        pill.textContent = isFinal
          ? `Ficha ${i}/${total} • Prêmio Maior!`
          : `Ficha ${i}/${total}`;
        fichasEl.appendChild(pill);
      }
    };

    const renderHistorico = () => {
      if (!historico.length) {
        historicoEl.hidden = true;
        historicoEl.innerHTML = '';
        return;
      }
      historicoEl.hidden = false;
      historicoEl.innerHTML = '';
      historico.forEach((item) => {
        const mini = document.createElement('div');
        mini.className = `raspadinha-mini${item.isJackpot ? ' is-jackpot' : ''}`;
        mini.innerHTML = `
          <img src="${item.imagem}" alt="${item.titulo}" />
          <span>${item.isJackpot ? '🏆 ' : ''}${item.titulo}</span>
        `;
        historicoEl.appendChild(mini);
      });
    };

    const paintScratchOverlay = () => {
      const w = cardEl.clientWidth || 480;
      const h = cardEl.clientHeight || 430;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Base verde musgo + textura metálica retrô
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = '#556B2F';
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = 'rgba(255, 232, 158, 0.22)';
      ctx.lineWidth = 18;
      for (let x = -h; x < w + h; x += 42) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x + h, h);
        ctx.stroke();
      }

      ctx.fillStyle = 'rgba(255, 248, 236, 0.24)';
      for (let gx = 20; gx < w; gx += 30) {
        for (let gy = 20; gy < h; gy += 30) {
          ctx.beginPath();
          ctx.arc(gx, gy, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Selo central
      ctx.fillStyle = '#FFE89E';
      ctx.strokeStyle = '#141B29';
      ctx.lineWidth = 4;
      const boxW = Math.min(310, w - 48);
      const boxH = 82;
      const bx = (w - boxW) / 2;
      const by = (h - boxH) / 2;
      ctx.beginPath();
      ctx.roundRect(bx, by, boxW, boxH, 16);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#141B29';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = 'bold 24px "Bungee", "Syne", sans-serif';
      ctx.fillText(cfg.textoPelicula || 'RASPE AQUI ✨', w / 2, h / 2 - 10);
      ctx.font = 'bold 16px "Space Grotesk", sans-serif';
      ctx.fillText(`Tentativa ${attempt} de ${total}`, w / 2, h / 2 + 20);
    };

    const loadAttempt = () => {
      revealed = false;
      isDrawing = false;
      lastPt = null;
      strokeCount = 0;

      const isJackpot = attempt >= total;
      if (isJackpot) {
        currentPrize = { ...cfg.premioMaior, isJackpot: true };
      } else {
        if (!pool.length) shufflePool();
        currentPrize = { ...pool.pop(), isJackpot: false };
      }

      cardEl.classList.toggle('is-jackpot', currentPrize.isJackpot);
      badgeEl.textContent = currentPrize.badge;
      fotoEl.src = currentPrize.imagem;
      fotoEl.alt = currentPrize.titulo;
      tituloEl.textContent = currentPrize.titulo;
      descEl.textContent = currentPrize.descricao;

      canvas.classList.remove('is-revealed');
      btnReveal.hidden = false;
      btnNext.hidden = true;
      statusEl.textContent = `Tentativa ${attempt}/${total} — passe o dedo ou mouse para raspar!`;

      renderFichas();
      paintScratchOverlay();
    };

    const getScratchedPercent = () => {
      const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      let cleared = 0;
      let sampled = 0;
      const step = 32; // pula 8 pixels (4 canais * 8) para ficar instantâneo
      for (let i = 3; i < data.length; i += step) {
        sampled += 1;
        if (data[i] < 40) cleared += 1;
      }
      return sampled ? Math.round((cleared / sampled) * 100) : 0;
    };

    const revealCurrentPrize = () => {
      if (revealed) return;
      revealed = true;
      isDrawing = false;
      canvas.classList.add('is-revealed');
      btnReveal.hidden = true;
      btnNext.hidden = false;

      if (!historico.some((h) => h.id === currentPrize.id && h.attempt === attempt)) {
        historico.push({ ...currentPrize, attempt });
        renderHistorico();
      }

      if (currentPrize.isJackpot) {
        statusEl.textContent = '🏆 JACKPOT! Você tirou o PRÊMIO MAIOR!!';
        btnNext.textContent = '🔁 Jogar de Novo';
        AudioEngine.playJackpot();
        fireFireworks();
      } else if (attempt === total - 1) {
        statusEl.textContent = 'Quase!! A próxima ficha tem algo MUITO especial...';
        btnNext.textContent = `🔥 Última Tentativa (${attempt + 1}/${total})`;
        AudioEngine.playPop(3);
        fireConfetti({ particleCount: 45, spread: 65, origin: { y: 0.65 } });
      } else {
        statusEl.textContent = `Você descobriu: ${currentPrize.titulo}!`;
        btnNext.textContent = `🎲 Próxima Tentativa (${attempt + 1}/${total})`;
        AudioEngine.playPop(2);
        fireConfetti({ particleCount: 38, spread: 60, origin: { y: 0.65 } });
      }
    };

    const scratchAt = (clientX, clientY) => {
      if (revealed) return;
      const rect = canvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;

      ctx.globalCompositeOperation = 'destination-out';
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.lineWidth = 54;

      if (lastPt) {
        ctx.beginPath();
        ctx.moveTo(lastPt.x, lastPt.y);
        ctx.lineTo(x, y);
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.arc(x, y, 27, 0, Math.PI * 2);
        ctx.fill();
      }

      lastPt = { x, y };
      AudioEngine.playScratch();
      strokeCount += 1;

      if (strokeCount % 6 === 0) {
        const pct = getScratchedPercent();
        statusEl.textContent = `Raspando... (${Math.min(100, pct)}%)`;
        if (pct >= 45) {
          revealCurrentPrize();
        }
      }
    };

    canvas.addEventListener('pointerdown', (e) => {
      if (revealed) return;
      isDrawing = true;
      lastPt = null;
      canvas.setPointerCapture(e.pointerId);
      scratchAt(e.clientX, e.clientY);
    });

    canvas.addEventListener('pointermove', (e) => {
      if (!isDrawing || revealed) return;
      scratchAt(e.clientX, e.clientY);
    });

    const stopScratch = (e) => {
      if (!isDrawing) return;
      isDrawing = false;
      lastPt = null;
      if (canvas.hasPointerCapture(e.pointerId)) {
        canvas.releasePointerCapture(e.pointerId);
      }
      if (!revealed && getScratchedPercent() >= 45) {
        revealCurrentPrize();
      }
    };

    canvas.addEventListener('pointerup', stopScratch);
    canvas.addEventListener('pointercancel', stopScratch);

    btnReveal.addEventListener('click', () => {
      AudioEngine.playClick();
      revealCurrentPrize();
    });

    btnNext.addEventListener('click', () => {
      AudioEngine.playClick();
      if (attempt >= total) {
        attempt = 1;
        historico = [];
        shufflePool();
        renderHistorico();
      } else {
        attempt += 1;
      }
      loadAttempt();
    });

    shufflePool();
    loadAttempt();
  }

  /* ------------------------------------------------------------------------
     ATO 5: JORNADA NO SCROLL (DEEP SEA + REFOKUS)
     ------------------------------------------------------------------------ */
  function setupJornada() {
    const list = document.getElementById('jornada-list');
    list.innerHTML = '';

    DATA.jornada.forEach((step, idx) => {
      const row = document.createElement('article');
      row.className = `jornada-step${idx % 2 === 1 ? ' jornada-step--reverse' : ''}`;
      row.innerHTML = `
        <div class="jornada-card" style="background:${step.corCard}; color:${step.corTexto};">
          <div class="jornada-depth">${step.profundidade}</div>
          <span class="jornada-tag" style="background:${step.corTag};">${step.tag}</span>
          <h3>${step.titulo}</h3>
          <p>${step.texto}</p>
        </div>
        <div class="jornada-media">
          <img src="${step.imagem}" alt="${step.titulo}" loading="lazy" />
        </div>
      `;
      list.appendChild(row);
    });
  }

  /* ------------------------------------------------------------------------
     FIGURINHAS FLUTUANTES ALEATÓRIAS + MODO CARIMBO OTIMIZADO
     ------------------------------------------------------------------------ */
  function shuffleArray(list) {
    const arr = [...list];
    for (let i = arr.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function formatStickerAlt(src) {
    const file = String(src || '').split('/').pop() || 'Figurinha';
    return file.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ');
  }

  function triggerStickerPop(el) {
    if (el._popTimer) clearTimeout(el._popTimer);
    el.classList.remove('is-popping');
    void el.offsetWidth;
    el.classList.add('is-popping');
    el._popTimer = setTimeout(() => {
      el.classList.remove('is-popping');
      el._popTimer = null;
    }, 950);
  }

  function createStickerElement(config, boundsEl) {
    const el = document.createElement('div');
    el.className = config.stamped ? 'sticker-item sticker-item--stamped' : 'sticker-item';
    el.style.width = `${config.tamanho || 100}px`;
    if (config.top) el.style.top = config.top;
    if (config.bottom) el.style.bottom = config.bottom;
    if (config.left) el.style.left = config.left;
    if (config.right) el.style.right = config.right;
    el.style.transform = `rotate(${config.rotacao || 0}deg)`;
    el.dataset.parallax = String(config.parallax || 1);

    const img = document.createElement('img');
    img.src = config.src;
    img.alt = config.alt || formatStickerAlt(config.src);
    img.decoding = 'async';
    if (config.lazy) img.loading = 'lazy';
    img.draggable = false;
    el.appendChild(img);

    makeDraggable(el, {
      boundsEl,
      onTap: () => {
        triggerStickerPop(el);
        AudioEngine.playStamp();
      }
    });

    return el;
  }

  function setupStickers() {
    const layers = {
      hero: document.getElementById('stickers-hero'),
      mural: document.getElementById('stickers-mural'),
      wrapped: document.getElementById('stickers-wrapped'),
      raspadinha: document.getElementById('stickers-raspadinha'),
      jornada: document.getElementById('stickers-jornada'),
      finale: document.getElementById('stickers-finale')
    };

    const fixedList = Array.isArray(DATA.figurinhas) ? DATA.figurinhas : [];
    const fixedSrcSet = new Set(fixedList.map((st) => st.src));

    fixedList.forEach((st) => {
      const layer = layers[st.secao];
      if (!layer) return;
      const sectionEl = layer.closest('.act-section');
      const stickerEl = createStickerElement({ ...st, lazy: st.secao !== 'hero' }, sectionEl);
      layer.appendChild(stickerEl);
    });

    const randomCfg = DATA.figurinhasAleatorias;
    const pool = Array.isArray(DATA.carimbosDisponiveis)
      ? DATA.carimbosDisponiveis.filter((src) => !fixedSrcSet.has(src))
      : [];

    if (!randomCfg || randomCfg.ativo === false || !pool.length) return;

    const shuffled = shuffleArray(pool);
    const sectionKeys = Object.keys(layers).filter((k) => Boolean(layers[k]));
    const weights = randomCfg.pesosSecao || {};
    const totalWeight = sectionKeys.reduce((acc, k) => acc + Math.max(1, Number(weights[k] || 1)), 0);

    // Divide todo o acervo proporcionalmente entre as seções (sempre aleatório a cada visita)
    const buckets = {};
    let assigned = 0;
    sectionKeys.forEach((k) => {
      const share = Math.floor((shuffled.length * Math.max(1, Number(weights[k] || 1))) / totalWeight);
      buckets[k] = shuffled.slice(assigned, assigned + share);
      assigned += share;
    });

    const extraOrder = shuffleArray(sectionKeys);
    let extraIdx = 0;
    while (assigned < shuffled.length) {
      buckets[extraOrder[extraIdx % extraOrder.length]].push(shuffled[assigned]);
      assigned += 1;
      extraIdx += 1;
    }

    sectionKeys.forEach((secKey) => {
      const layer = layers[secKey];
      const sectionEl = layer.closest('.act-section');
      const items = buckets[secKey] || [];
      if (!items.length) return;

      // Divide entre margem esquerda e direita com faixas verticais aleatórias (sem cobrir o centro)
      const leftItems = [];
      const rightItems = [];
      items.forEach((src, i) => {
        if (i % 2 === 0) leftItems.push(src);
        else rightItems.push(src);
      });

      const placeColumn = (colItems, side) => {
        const count = colItems.length;
        if (!count) return;
        const span = 76; // 8% até 84% da altura da seção
        const step = span / count;

        colItems.forEach((src, idx) => {
          const baseTop = 8 + idx * step + step * 0.15;
          const jitterY = Math.random() * Math.max(2, step * 0.55);
          const topPct = Math.min(86, Math.max(6, Math.round(baseTop + jitterY)));
          const edgePct = Math.round(1 + Math.random() * 9); // 1% a 10% da borda lateral
          const tamanho = Math.round(92 + Math.random() * 40);
          const rotacao = Math.round(-15 + Math.random() * 30);
          const parallax = Number((0.88 + Math.random() * 0.42).toFixed(2));

          const cfg = {
            src,
            alt: formatStickerAlt(src),
            top: `${topPct}%`,
            tamanho,
            rotacao,
            parallax,
            lazy: secKey !== 'hero'
          };
          cfg[side] = `${edgePct}%`;

          const stickerEl = createStickerElement(cfg, sectionEl);
          layer.appendChild(stickerEl);
        });
      };

      const startOnRight = Math.random() < 0.5;
      placeColumn(leftItems, startOnRight ? 'right' : 'left');
      placeColumn(rightItems, startOnRight ? 'left' : 'right');
    });
  }

  function setupFinale() {
    document.getElementById('carta-window-title').textContent = DATA.carta.janelaTitulo;
    document.getElementById('carta-title').textContent = DATA.carta.titulo;
    document.getElementById('carta-assinatura').textContent = DATA.carta.assinatura;

    const pWrap = document.getElementById('carta-paragraphs');
    pWrap.innerHTML = '';
    DATA.carta.paragrafos.forEach((txt) => {
      const p = document.createElement('p');
      p.textContent = txt;
      pWrap.appendChild(p);
    });

    const mainContent = document.getElementById('main-content');
    const finaleSection = document.getElementById('finale');
    const btnStamp = document.getElementById('btn-stamp-mode');
    const stampHint = document.getElementById('stamp-hint');

    const allStamps = Array.isArray(DATA.carimbosDisponiveis) ? DATA.carimbosDisponiveis : [];
    let stampDeck = [];
    let stampedCount = 0;
    let lastStampConfettiAt = 0;

    const nextStampSrc = () => {
      if (!allStamps.length) return '';
      if (!stampDeck.length) {
        stampDeck = shuffleArray(allStamps);
      }
      return stampDeck.pop();
    };

    const updateStampHint = () => {
      if (!stampMode) {
        stampHint.textContent = '';
        return;
      }
      const counterTxt = stampedCount > 0 ? ` (${stampedCount} colada${stampedCount === 1 ? '' : 's'})` : '';
      stampHint.textContent = `Modo Carimbo ativo! Clique em qualquer espaço livre das seções para colar figurinhas aleatórias!${counterTxt}`;
    };

    btnStamp.addEventListener('click', (e) => {
      e.stopPropagation();
      stampMode = !stampMode;
      AudioEngine.playClick();
      btnStamp.setAttribute('aria-pressed', String(stampMode));
      btnStamp.classList.toggle('retro-btn--ativo', stampMode);
      btnStamp.textContent = stampMode ? 'Modo Carimbo: ON' : 'Modo Carimbo: OFF';
      finaleSection.classList.toggle('stamp-mode-active', stampMode);
      document.body.classList.toggle('stamp-mode-active', stampMode);
      updateStampHint();
    });

    const handleStampClick = (e) => {
      if (!stampMode) return;
      if (
        e.target.closest(
          'button, a, .retro-window, .polaroid-card, .sticker-item, .wrapped-card, .jornada-card, .scratch-card, .depth-rail, .floating-tools, #win-taskbar'
        )
      ) {
        return;
      }

      const sectionEl = e.target.closest('.act-section');
      if (!sectionEl) return;
      const stickerLayer = sectionEl.querySelector('.sticker-layer');
      if (!stickerLayer) return;

      const src = nextStampSrc();
      if (!src) return;

      const rect = sectionEl.getBoundingClientRect();
      const size = Math.round(86 + Math.random() * 34);
      const left = Math.max(6, Math.min(rect.width - size - 6, e.clientX - rect.left - size / 2));
      const top = Math.max(6, Math.min(rect.height - size - 6, e.clientY - rect.top - size / 2));
      const rotacao = Math.round(-20 + Math.random() * 40);

      const newSticker = createStickerElement(
        {
          src,
          alt: formatStickerAlt(src),
          top: `${Math.round(top)}px`,
          left: `${Math.round(left)}px`,
          tamanho: size,
          rotacao,
          stamped: true
        },
        sectionEl
      );
      zCounter += 1;
      newSticker.style.zIndex = String(zCounter);
      stickerLayer.appendChild(newSticker);
      triggerStickerPop(newSticker);

      stampedCount += 1;
      updateStampHint();
      AudioEngine.playStamp();

      const now = performance.now();
      if (now - lastStampConfettiAt >= 260) {
        lastStampConfettiAt = now;
        fireConfetti({
          particleCount: 12,
          spread: 48,
          ticks: 180,
          origin: { x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight }
        });
      }
    };

    if (mainContent) {
      mainContent.addEventListener('click', handleStampClick);
    }
  }

  /* ------------------------------------------------------------------------
     CONTROLES GLOBAIS + SISTEMA DE JANELAS & BARRA WINDOWS + DEPTH RAIL
     ------------------------------------------------------------------------ */
  function setSoundEnabled(next) {
    soundEnabled = Boolean(next);
    const btnSound = document.getElementById('btn-sound');
    const taskbarSound = document.getElementById('taskbar-sound');
    const taskbarSoundImg = document.getElementById('taskbar-sound-img');

    if (btnSound) {
      btnSound.setAttribute('aria-pressed', String(soundEnabled));
      btnSound.textContent = soundEnabled ? '🔊 SOM: ON' : '🔇 SOM: OFF';
    }
    if (taskbarSound) {
      taskbarSound.setAttribute('aria-pressed', String(soundEnabled));
    }
    if (taskbarSoundImg) {
      taskbarSoundImg.src = soundEnabled ? ICON_PATHS.soundOn : ICON_PATHS.soundOff;
    }
    AudioEngine.syncBgm();
  }

  function setupWindowSystem() {
    const taskbar = document.getElementById('win-taskbar');
    const taskbarApps = document.getElementById('taskbar-apps');
    const taskbarSound = document.getElementById('taskbar-sound');
    const taskbarClock = document.getElementById('taskbar-clock');
    const taskbarDate = document.getElementById('taskbar-date');

    const windows = Array.from(document.querySelectorAll('.retro-window[data-win-id]'));
    const hiddenWindows = new Map();

    const updateClock = () => {
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');
      const dd = String(now.getDate()).padStart(2, '0');
      const mo = String(now.getMonth() + 1).padStart(2, '0');
      const yyyy = now.getFullYear();

      if (taskbarClock) {
        taskbarClock.textContent = `${hh}:${mm}`;
        taskbarClock.title = now.toLocaleDateString('pt-BR', {
          weekday: 'long',
          day: '2-digit',
          month: '2-digit',
          year: 'numeric'
        });
      }
      if (taskbarDate) {
        taskbarDate.textContent = `${dd}/${mo}/${yyyy}`;
      }
    };

    const setMaxBtnIcon = (btn, isMax) => {
      if (!btn) return;
      const img = btn.querySelector('img');
      if (img) img.src = isMax ? ICON_PATHS.restore : ICON_PATHS.max;
      btn.title = isMax ? 'Restaurar tamanho' : 'Maximizar';
    };

    const renderTaskbar = () => {
      const stickyEl = document.getElementById('desktop-sticky-note');
      if (stickyEl) {
        stickyEl.classList.toggle('is-visible', hiddenWindows.has('presente'));
      }

      if (!taskbar || !taskbarApps) return;
      taskbarApps.innerHTML = '';

      if (hiddenWindows.size === 0) {
        taskbar.classList.remove('is-visible');
        taskbar.setAttribute('aria-hidden', 'true');
        return;
      }

      hiddenWindows.forEach((win, id) => {
        const iconPath = WINDOW_ICONS[id] || WINDOW_ICONS.presente;
        const label = win.dataset.winLabel || id;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'taskbar-app-btn';
        btn.innerHTML = `<img class="taskbar-icon-img" src="${iconPath}" alt="" draggable="false" /><span>${label}</span>`;
        btn.addEventListener('click', () => {
          restoreWindow(id);
        });
        taskbarApps.appendChild(btn);
      });

      taskbar.classList.add('is-visible');
      taskbar.setAttribute('aria-hidden', 'false');
    };

    const restoreWindow = (id) => {
      const win = hiddenWindows.get(id);
      if (!win) return;
      hiddenWindows.delete(id);
      win.classList.remove('is-minimized');
      AudioEngine.playPop(2);
      renderTaskbar();
      if (!win.classList.contains('presente-card')) {
        win.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    };

    restorePresenteWindow = () => {
      const presenteWin = document.querySelector('.retro-window[data-win-id="presente"]');
      if (!presenteWin) return;
      hiddenWindows.delete('presente');
      presenteWin.classList.remove('is-minimized', 'is-maximized');
      setMaxBtnIcon(presenteWin.querySelector('[data-win-action="maximize"]'), false);
      renderTaskbar();
    };

    windows.forEach((win) => {
      const id = win.dataset.winId;
      const minBtn = win.querySelector('[data-win-action="minimize"]');
      const maxBtn = win.querySelector('[data-win-action="maximize"]');
      const closeBtn = win.querySelector('[data-win-action="close"]');

      const minimizeOrClose = () => {
        AudioEngine.playClick();
        win.classList.remove('is-maximized');
        setMaxBtnIcon(maxBtn, false);
        win.classList.add('is-minimized');
        hiddenWindows.set(id, win);
        renderTaskbar();
      };

      if (minBtn) minBtn.addEventListener('click', minimizeOrClose);
      if (closeBtn) closeBtn.addEventListener('click', minimizeOrClose);

      if (maxBtn) {
        maxBtn.addEventListener('click', () => {
          AudioEngine.playClick();
          const isMax = win.classList.toggle('is-maximized');
          setMaxBtnIcon(maxBtn, isMax);
        });
      }
    });

    if (taskbarSound) {
      taskbarSound.addEventListener('click', () => {
        setSoundEnabled(!soundEnabled);
        if (soundEnabled) AudioEngine.playClick();
      });
    }

    updateClock();
    setInterval(updateClock, 1000);
  }

  function setupGlobalControls() {
    const btnSound = document.getElementById('btn-sound');
    const btnConfetti = document.getElementById('btn-confetti-global');

    btnSound.addEventListener('click', () => {
      setSoundEnabled(!soundEnabled);
      if (soundEnabled) AudioEngine.playClick();
    });

    btnConfetti.addEventListener('click', () => {
      AudioEngine.playPop(4);
      fireConfettiShow(6);
    });

    // Depth Rail navegação e sincronização
    const railItems = Array.from(document.querySelectorAll('.depth-rail__item'));
    railItems.forEach((btn) => {
      btn.addEventListener('click', () => {
        AudioEngine.playClick();
        const target = document.getElementById(btn.dataset.target);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    const sections = document.querySelectorAll('.act-section');
    const secObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const act = entry.target.dataset.act;
            railItems.forEach((item) => {
              item.classList.toggle('is-active', item.dataset.target === act);
            });
          }
        });
      },
      { threshold: 0.35 }
    );
    sections.forEach((sec) => secObserver.observe(sec));
  }

  function setupScrollAnimations() {
    if (!window.gsap || !window.ScrollTrigger) return;
    const { gsap, ScrollTrigger } = window;
    gsap.registerPlugin(ScrollTrigger);

    // Linha vertical progressiva estilo Deep Sea
    gsap.to('#timeline-progress', {
      scaleY: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: '.timeline-wrapper',
        start: 'top 75%',
        end: 'bottom 80%',
        scrub: true
      }
    });

    // Revelação dos capítulos na Jornada (estilo Refokus)
    gsap.utils.toArray('.jornada-step').forEach((step) => {
      gsap.from(step, {
        y: 36,
        opacity: 0,
        duration: 0.65,
        ease: 'power3.out',
        immediateRender: false,
        clearProps: 'opacity,transform',
        scrollTrigger: {
          trigger: step,
          start: 'top 88%',
          once: true
        }
      });
    });

    // Parallax sutil nas figurinhas durante o scroll
    gsap.utils.toArray('.sticker-item').forEach((st) => {
      const speed = Number(st.dataset.parallax || 1);
      gsap.to(st, {
        y: (speed - 1) * -90,
        ease: 'none',
        scrollTrigger: {
          trigger: st.closest('.act-section'),
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      });
    });

    // Transições entre seções (#1 Folhas Empilhadas + #2 Recortes com Parallax + #6 Faixa Retrô)
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const sections = gsap.utils.toArray('.act-section');

      // #1 Folhas Empilhadas (recuo suave em escala/posição ao sair, sempre mantendo opacidade 100%)
      sections.slice(0, -1).forEach((sec) => {
        const inner = sec.querySelector('.act-inner');
        if (inner) {
          gsap.to(inner, {
            scale: 0.97,
            y: 20,
            ease: 'none',
            scrollTrigger: {
              trigger: sec,
              start: 'bottom 35%',
              end: 'bottom top',
              scrub: true
            }
          });
        }
      });

      sections.slice(1).forEach((sec) => {
        const inner = sec.querySelector('.act-inner');
        if (inner) {
          gsap.fromTo(
            inner,
            { y: 36 },
            {
              y: 0,
              ease: 'none',
              scrollTrigger: {
                trigger: sec,
                start: 'top 95%',
                end: 'top 35%',
                scrub: true
              }
            }
          );
        }
      });

      // #2 Recorte de Papel e Ondas com Parallax horizontal no scroll
      gsap.utils.toArray('.section-scrap-edge').forEach((edge) => {
        const svg = edge.querySelector('svg');
        const parentSection = edge.closest('.act-section');
        if (!svg || !parentSection) return;
        const dir = Number(edge.dataset.parallaxDir || 1);
        gsap.fromTo(
          svg,
          { xPercent: dir > 0 ? -4 : 4 },
          {
            xPercent: dir > 0 ? 4 : -4,
            ease: 'none',
            scrollTrigger: {
              trigger: parentSection,
              start: 'top bottom',
              end: 'top top',
              scrub: 0.5
            }
          }
        );
      });

      // #6 Faixa / Letreiro Retrô dirigido pelo scroll
      gsap.utils.toArray('.retro-marquee').forEach((marquee) => {
        const track = marquee.querySelector('.retro-marquee__track');
        if (!track) return;
        const dir = Number(marquee.dataset.marqueeDir || -1);
        gsap.fromTo(
          track,
          { xPercent: dir < 0 ? 0 : -16 },
          {
            xPercent: dir < 0 ? -16 : 0,
            ease: 'none',
            scrollTrigger: {
              trigger: marquee,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6
            }
          }
        );
      });
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => ScrollTrigger.refresh());
    }
  }

  function setupCustomPointer() {
    if (DATA.pointer && DATA.pointer.ativo === false) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const pointerEl = document.getElementById('custom-pointer');
    const pointerImg = document.getElementById('custom-pointer-img');
    if (!pointerEl) return;

    if (pointerImg && DATA.pointer && DATA.pointer.icone) {
      pointerImg.src = DATA.pointer.icone;
    }

    document.body.classList.add('has-custom-pointer');

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let visible = false;

    const interactiveSelector = 'a, button, .sticker-item, .polaroid-card, .sticky-note, .scratch-canvas, .gift-box';

    window.addEventListener('pointermove', (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) {
        currentX = targetX;
        currentY = targetY;
        visible = true;
        pointerEl.classList.add('is-visible');
      }
      const hoveringInteractive = Boolean(e.target && e.target.closest && e.target.closest(interactiveSelector));
      pointerEl.classList.toggle('is-hover', hoveringInteractive);
    });

    document.addEventListener('mouseleave', () => {
      visible = false;
      pointerEl.classList.remove('is-visible');
    });

    window.addEventListener('pointerdown', () => pointerEl.classList.add('is-pressed'));
    window.addEventListener('pointerup', () => pointerEl.classList.remove('is-pressed'));

    const tick = () => {
      currentX += (targetX - currentX) * 0.28;
      currentY += (targetY - currentY) * 0.28;
      pointerEl.style.transform = `translate3d(${currentX - 6}px, ${currentY - 4}px, 0)`;
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  /* ------------------------------------------------------------------------
     BOOT
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    setupCustomPointer();
    setupHero();
    setupPresenteGate();
    setupWindowSystem();
    setupMural();
    setupWrapped();
    setupRaspadinha();
    setupJornada();
    setupStickers();
    setupFinale();
    setupGlobalControls();
    setupScrollAnimations();
  });
})();
