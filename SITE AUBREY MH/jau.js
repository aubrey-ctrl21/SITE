/* ============================================
   VAN GOGH — ARTE & TIPOGRAFIA
   JavaScript Principal
   ============================================ */

'use strict';

/* ── DATA ─────────────────────────────────── */

const ESTILOS_DATA = [
  {
    label: 'Estilo 01 · Clássico',
    name: 'Serif Majestoso',
    fontFamily: '"Playfair Display", serif',
    sample: 'O peso de uma serifa carrega séculos de intenção tipográfica. Elegância que resiste ao tempo.',
    tags: ['Tradicional', 'Editoria', 'Prestígio'],
    accent: '#F4D03F',
    weight: '700',
    style: 'normal'
  },
  {
    label: 'Estilo 02 · Expressivo',
    name: 'Itálico em Chamas',
    fontFamily: '"Playfair Display", serif',
    sample: 'A inclinação da letra é o gesto do artista. Movimento capturado em tinta permanente.',
    tags: ['Dramático', 'Arte', 'Emoção'],
    accent: '#E8623A',
    weight: '700',
    style: 'italic'
  },
  {
    label: 'Estilo 03 · Contemplativo',
    name: 'Garamond Suave',
    fontFamily: '"Cormorant Garamond", serif',
    sample: 'Palavras que respiram. Espaço entre letras que é silêncio entre notas musicais.',
    tags: ['Literário', 'Poético', 'Refinado'],
    accent: '#4A90C4',
    weight: '300',
    style: 'normal'
  },
  {
    label: 'Estilo 04 · Técnico',
    name: 'Monospace Preciso',
    fontFamily: '"Space Mono", monospace',
    sample: 'cada_glifo = precisão\ntipografia = código\narte = função()',
    tags: ['Digital', 'Código', 'Estrutura'],
    accent: '#27AE60',
    weight: '400',
    style: 'normal'
  },
  {
    label: 'Estilo 05 · Audacioso',
    name: 'Display Máximo',
    fontFamily: '"Playfair Display", serif',
    sample: 'GRANDE. BOLD. PRESENTE.',
    tags: ['Impacto', 'Editorial', 'Pôster'],
    accent: '#C0392B',
    weight: '900',
    style: 'normal'
  },
  {
    label: 'Estilo 06 · Lírico',
    name: 'Cormorant em Verso',
    fontFamily: '"Cormorant Garamond", serif',
    sample: '"Há um pássaro no bico da tinta, voando entre linhas que ainda não foram escritas."',
    tags: ['Poesia', 'Verso', 'Intimidade'],
    accent: '#9B59B6',
    weight: '400',
    style: 'italic'
  },
  {
    label: 'Estilo 07 · Histórico',
    name: 'Gravura Antiga',
    fontFamily: '"Playfair Display", serif',
    sample: 'As Cartas de Vincent. 1882 — Arles, Provence. Tinta sobre papel amarelado.',
    tags: ['Vintage', 'Documento', 'Memória'],
    accent: '#C8A95A',
    weight: '400',
    style: 'normal'
  }
];

const GALERIA_DATA = [
  {
    title: 'Noite Estrelada',
    desc: 'Playfair Display · Azul Índigo',
    cat: 'expressivo',
    bg: 'linear-gradient(135deg, #0D1B2A 0%, #1A3A5C 50%, #112240 100%)',
    text: 'Noite\nEstrelada',
    font: '"Playfair Display", serif',
    color: '#F4D03F',
    size: '2.8rem',
    weight: '900',
    style: 'italic'
  },
  {
    title: 'Girassóis',
    desc: 'Cormorant Garamond · Amarelo Solar',
    cat: 'serifas',
    bg: 'linear-gradient(135deg, #5B3D00 0%, #8B6914 50%, #4A2C00 100%)',
    text: 'Girassóis\nem Flor',
    font: '"Cormorant Garamond", serif',
    color: '#F4D03F',
    size: '2.6rem',
    weight: '700',
    style: 'italic'
  },
  {
    title: 'Campos de Trigo',
    desc: 'Space Mono · Verde Oliva',
    cat: 'sem-serifa',
    bg: 'linear-gradient(135deg, #1A2F0A 0%, #2D5016 50%, #1A2F0A 100%)',
    text: 'CAMPOS\nDE TRIGO',
    font: '"Space Mono", monospace',
    color: '#A8D060',
    size: '1.8rem',
    weight: '700',
    style: 'normal'
  },
  {
    title: 'Quarto em Arles',
    desc: 'Playfair Display · Creme Tela',
    cat: 'serifas',
    bg: 'linear-gradient(135deg, #3D1A00 0%, #6B3D12 50%, #3D1A00 100%)',
    text: 'Quarto\nem Arles',
    font: '"Playfair Display", serif',
    color: '#F5F0E8',
    size: '2.4rem',
    weight: '400',
    style: 'normal'
  },
  {
    title: 'Ciprestes',
    desc: 'Cormorant · Verde Escuro',
    cat: 'expressivo',
    bg: 'linear-gradient(135deg, #0A1A08 0%, #1C3818 50%, #0A1A08 100%)',
    text: 'Ciprestes\nbaixo o Céu',
    font: '"Cormorant Garamond", serif',
    color: '#6BCB77',
    size: '2.2rem',
    weight: '300',
    style: 'italic'
  },
  {
    title: 'Auto-Retrato',
    desc: 'Display Bold · Vermelho Intenso',
    cat: 'expressivo',
    bg: 'linear-gradient(135deg, #1A0000 0%, #3D0000 50%, #1A0000 100%)',
    text: 'AUTO\nRETRATO',
    font: '"Playfair Display", serif',
    color: '#C0392B',
    size: '2.8rem',
    weight: '900',
    style: 'normal'
  }
];

const PALETA_DATA = [
  { name: 'Azul Noturno',    hex: '#0D1B2A', emoji: '🌌' },
  { name: 'Azul Profundo',   hex: '#1A3A5C', emoji: '🌊' },
  { name: 'Azul Celeste',    hex: '#4A90C4', emoji: '☁️' },
  { name: 'Amarelo Van Gogh',hex: '#F4D03F', emoji: '☀️' },
  { name: 'Ouro Girassol',   hex: '#E8B84B', emoji: '🌻' },
  { name: 'Trigo Maduro',    hex: '#C8A95A', emoji: '🌾' },
  { name: 'Creme Tela',      hex: '#F5F0E8', emoji: '🎨' },
  { name: 'Verde Cipreste',  hex: '#4A6741', emoji: '🌲' },
  { name: 'Vermelho Papoula',hex: '#C0392B', emoji: '🌺' },
  { name: 'Lilás Noite',     hex: '#8E44AD', emoji: '🌙' }
];

/* ── CURSOR BRUSH ─────────────────────────── */

const cursor = document.getElementById('cursorBrush');
let mx = 0, my = 0, cx = 0, cy = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX;
  my = e.clientY;
});

function animateCursor() {
  cx += (mx - cx) * 0.15;
  cy += (my - cy) * 0.15;
  if (cursor) {
    cursor.style.left = cx + 'px';
    cursor.style.top = cy + 'px';
  }
  requestAnimationFrame(animateCursor);
}
animateCursor();

document.querySelectorAll('a, button, input, textarea, [contenteditable]').forEach(el => {
  el.addEventListener('mouseenter', () => cursor && cursor.classList.add('is-hovering'));
  el.addEventListener('mouseleave', () => cursor && cursor.classList.remove('is-hovering'));
});

/* ── BRUSH CANVAS BACKGROUND ─────────────── */

const canvas = document.getElementById('brushCanvas');
const ctx = canvas ? canvas.getContext('2d') : null;

function resizeCanvas() {
  if (!canvas) return;
  canvas.width = window.innerWidth;
  canvas.height = document.body.scrollHeight;
}

function drawBrushstrokes() {
  if (!ctx || !canvas) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const strokes = [
    { x: 0.1, y: 0.05, len: 0.35, angle: 25, color: '#4A90C4', width: 80 },
    { x: 0.7, y: 0.12, len: 0.25, angle: -15, color: '#F4D03F', width: 60 },
    { x: 0.3, y: 0.35, len: 0.4,  angle: 10,  color: '#4A90C4', width: 100 },
    { x: 0.8, y: 0.45, len: 0.3,  angle: -30, color: '#E8B84B', width: 70 },
    { x: 0.05, y: 0.6, len: 0.5,  angle: 20,  color: '#2E6DA4', width: 120 },
    { x: 0.55, y: 0.7, len: 0.35, angle: -10, color: '#F4D03F', width: 90 },
    { x: 0.2, y: 0.85, len: 0.6,  angle: 15,  color: '#4A90C4', width: 110 },
  ];

  strokes.forEach(s => {
    const x = s.x * canvas.width;
    const y = s.y * canvas.height;
    const len = s.len * canvas.width;
    const rad = (s.angle * Math.PI) / 180;

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rad);

    const grad = ctx.createLinearGradient(0, 0, len, 0);
    grad.addColorStop(0, 'transparent');
    grad.addColorStop(0.2, s.color);
    grad.addColorStop(0.8, s.color);
    grad.addColorStop(1, 'transparent');

    ctx.beginPath();
    ctx.moveTo(0, 0);

    // Curved brushstroke
    for (let i = 0; i <= len; i += 4) {
      const wave = Math.sin((i / len) * Math.PI * 3) * (s.width * 0.3);
      ctx.lineTo(i, wave);
    }

    ctx.lineWidth = s.width;
    ctx.lineCap = 'round';
    ctx.strokeStyle = grad;
    ctx.stroke();
    ctx.restore();
  });
}

window.addEventListener('resize', () => {
  resizeCanvas();
  drawBrushstrokes();
});
resizeCanvas();
drawBrushstrokes();

/* ── STARFIELD ────────────────────────────── */

const starfield = document.getElementById('starfield');

function createStars() {
  if (!starfield) return;
  const count = 80;
  for (let i = 0; i < count; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    const size = Math.random() * 3 + 1;
    const duration = Math.random() * 3 + 2;
    const delay = Math.random() * 4;
    star.style.cssText = `
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      width: ${size}px;
      height: ${size}px;
      --duration: ${duration}s;
      --delay: ${delay}s;
      animation-delay: ${delay}s;
      box-shadow: 0 0 ${size * 2}px ${size}px rgba(244,208,63,0.6);
    `;
    starfield.appendChild(star);
  }
}
createStars();

/* ── NAVIGATION ───────────────────────────── */

const nav = document.getElementById('mainNav');
const navToggle = document.getElementById('navToggle');
const navLinks = document.querySelector('.nav__links');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    nav && nav.classList.add('scrolled');
  } else {
    nav && nav.classList.remove('scrolled');
  }
});

navToggle && navToggle.addEventListener('click', () => {
  navLinks && navLinks.classList.toggle('open');
});

/* Close nav on link click (mobile) */
document.querySelectorAll('.nav__links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks && navLinks.classList.remove('open');
  });
});

/* ── COUNTERS ─────────────────────────────── */

function animateCounter(el, target, duration = 1200) {
  const start = performance.now();
  const update = (time) => {
    const elapsed = time - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(eased * target);
    if (progress < 1) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}

/* ── INTERSECTION OBSERVER ────────────────── */

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');

      // Trigger counters
      entry.target.querySelectorAll('.stat__num[data-target]').forEach(el => {
        const target = parseInt(el.dataset.target);
        animateCounter(el, target);
        el.removeAttribute('data-target');
      });

      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

/* Add reveal class to sections */
document.querySelectorAll(
  '.manifesto__grid, .estilo-card, .galeria-item, .paleta-swatch, .tipo-lab, .contato__inner'
).forEach(el => {
  el.classList.add('reveal');
  observer.observe(el);
});

/* Observe manifesto for counters */
const manifestoSection = document.querySelector('.manifesto');
if (manifestoSection) observer.observe(manifestoSection);

/* ── RENDER ESTILOS ───────────────────────── */

const estilosGrid = document.getElementById('estilosGrid');

function renderEstilos() {
  if (!estilosGrid) return;
  ESTILOS_DATA.forEach((item, i) => {
    const card = document.createElement('div');
    card.className = 'estilo-card reveal';
    card.style.setProperty('--card-accent', item.accent);
    card.style.animationDelay = `${i * 0.1}s`;
    card.innerHTML = `
      <span class="estilo-card__label">${item.label}</span>
      <h3 class="estilo-card__name" style="font-family:${item.fontFamily};font-weight:${item.weight};font-style:${item.style};color:${item.accent}">
        ${item.name}
      </h3>
      <p class="estilo-card__sample" style="font-family:${item.fontFamily};font-style:${item.style}">
        ${item.sample.replace(/\n/g, '<br/>')}
      </p>
      <div class="estilo-card__meta">
        ${item.tags.map(t => `<span class="tag">${t}</span>`).join('')}
      </div>
    `;
    estilosGrid.appendChild(card);
    observer.observe(card);
  });
}
renderEstilos();

/* ── RENDER GALERIA ───────────────────────── */

const galeriaGrid = document.getElementById('galeriaGrid');
let currentFilter = 'todos';

function renderGaleria(filter = 'todos') {
  if (!galeriaGrid) return;
  galeriaGrid.innerHTML = '';
  const items = filter === 'todos'
    ? GALERIA_DATA
    : GALERIA_DATA.filter(d => d.cat === filter);

  items.forEach((item, i) => {
    const el = document.createElement('div');
    el.className = 'galeria-item reveal';
    el.setAttribute('data-cat', item.cat);
    el.style.animationDelay = `${i * 0.08}s`;

    const lines = item.text.split('\n');
    el.innerHTML = `
      <div class="galeria-item__art" style="background:${item.bg}">
        <div class="galeria-item__text">
          ${lines.map(line => `
            <div style="
              font-family:${item.font};
              font-size:${item.size};
              font-weight:${item.weight};
              font-style:${item.style};
              color:${item.color};
              text-shadow: 0 2px 20px rgba(0,0,0,0.5), 0 0 60px ${item.color}40;
              line-height: 1.1;
              margin-bottom: 4px;
            ">${line}</div>
          `).join('')}
        </div>
      </div>
      <div class="galeria-item__overlay">
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
      </div>
    `;
    galeriaGrid.appendChild(el);
    observer.observe(el);
  });
}
renderGaleria();

/* Filter buttons */
const filterBtns = document.querySelectorAll('.filter-btn');
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderGaleria(btn.dataset.filter);
  });
});

/* ── TIPOGRAFIA LAB ───────────────────────── */

const tipoDisplay = document.getElementById('tipoDisplay');
const fontSizeInput = document.getElementById('fontSize');
const sizeVal = document.getElementById('sizeVal');
const styleOptions = document.getElementById('styleOptions');
const colorOptions = document.getElementById('colorOptions');
const copyTextBtn = document.getElementById('copyTextBtn');
const clearTextBtn = document.getElementById('clearTextBtn');

const STYLE_MAP = {
  'playfair':    { fontFamily: '"Playfair Display", serif', fontWeight: '700', fontStyle: 'normal' },
  'cormorant':   { fontFamily: '"Cormorant Garamond", serif', fontWeight: '300', fontStyle: 'normal' },
  'mono':        { fontFamily: '"Space Mono", monospace', fontWeight: '400', fontStyle: 'normal' },
  'italic-bold': { fontFamily: '"Playfair Display", serif', fontWeight: '900', fontStyle: 'italic' }
};

function applyStyle(key) {
  if (!tipoDisplay) return;
  const s = STYLE_MAP[key];
  tipoDisplay.style.fontFamily = s.fontFamily;
  tipoDisplay.style.fontWeight = s.fontWeight;
  tipoDisplay.style.fontStyle = s.fontStyle;
}

styleOptions && styleOptions.querySelectorAll('.tipo-opt').forEach(btn => {
  btn.addEventListener('click', () => {
    styleOptions.querySelectorAll('.tipo-opt').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    applyStyle(btn.dataset.style);
  });
});

fontSizeInput && fontSizeInput.addEventListener('input', () => {
  if (sizeVal) sizeVal.textContent = fontSizeInput.value;
  if (tipoDisplay) tipoDisplay.style.fontSize = fontSizeInput.value + 'px';
});

colorOptions && colorOptions.querySelectorAll('.color-opt').forEach(btn => {
  btn.addEventListener('click', () => {
    colorOptions.querySelectorAll('.color-opt').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    if (tipoDisplay) tipoDisplay.style.color = btn.dataset.color;
  });
});

copyTextBtn && copyTextBtn.addEventListener('click', () => {
  const text = tipoDisplay ? tipoDisplay.innerText : '';
  navigator.clipboard.writeText(text).then(() => showToast('Texto copiado! ✦'));
});

clearTextBtn && clearTextBtn.addEventListener('click', () => {
  if (tipoDisplay) tipoDisplay.innerText = '';
});

/* ── RENDER PALETA ────────────────────────── */

const paletaGrid = document.getElementById('paletaGrid');

function renderPaleta() {
  if (!paletaGrid) return;
  PALETA_DATA.forEach(p => {
    const sw = document.createElement('div');
    sw.className = 'paleta-swatch reveal';
    sw.innerHTML = `
      <div class="paleta-swatch__color" style="background:${p.hex}"></div>
      <div class="paleta-swatch__info">
        <span class="paleta-swatch__name">${p.emoji} ${p.name}</span>
        <span class="paleta-swatch__hex">${p.hex}</span>
      </div>
    `;
    sw.title = `Copiar ${p.hex}`;
    sw.addEventListener('click', () => {
      navigator.clipboard.writeText(p.hex).then(() => showToast(`${p.hex} copiado!`));
    });
    paletaGrid.appendChild(sw);
    observer.observe(sw);
  });
}
renderPaleta();

/* ── CONTACT SWIRL ────────────────────────── */

const contactSwirl = document.getElementById('contactSwirl');
if (contactSwirl) {
  const swirl = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  swirl.setAttribute('viewBox', '0 0 800 400');
  swirl.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  swirl.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;opacity:0.06;';

  const paths = [
    'M 50 200 Q 200 50 400 200 Q 600 350 750 200',
    'M 0 150 Q 200 0 400 150 Q 600 300 800 150',
    'M 100 250 Q 250 100 450 250 Q 650 400 800 250',
    'M 0 100 Q 150 200 300 100 Q 450 0 600 100 Q 750 200 800 100',
  ];

  paths.forEach((d, i) => {
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', d);
    path.setAttribute('fill', 'none');
    path.setAttribute('stroke', i % 2 === 0 ? '#F4D03F' : '#4A90C4');
    path.setAttribute('stroke-width', String(20 - i * 3));
    path.setAttribute('stroke-linecap', 'round');
    swirl.appendChild(path);
  });

  contactSwirl.appendChild(swirl);
}

/* ── FORM VALIDATION & SUBMISSION ─────────── */

const contactForm = document.getElementById('contactForm');
const formFeedback = document.getElementById('formFeedback');
const submitBtn = document.getElementById('submitBtn');
const submitText = document.getElementById('submitText');
const btnSpinner = document.getElementById('btnSpinner');

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function setFieldError(fieldId, errorId, msg) {
  const field = document.getElementById(fieldId);
  const err = document.getElementById(errorId);
  if (field) field.closest('.form-group').classList.toggle('has-error', !!msg);
  if (err) err.textContent = msg || '';
  return !!msg;
}

contactForm && contactForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const name = document.getElementById('nameInput');
  const email = document.getElementById('emailInput');
  const msg = document.getElementById('msgInput');

  let hasError = false;

  if (!name || !name.value.trim()) {
    hasError = setFieldError('nameInput', 'nameError', 'Por favor, insira seu nome.') || hasError;
  } else {
    setFieldError('nameInput', 'nameError', '');
  }

  if (!email || !validateEmail(email.value)) {
    hasError = setFieldError('emailInput', 'emailError', 'E-mail inválido.') || hasError;
  } else {
    setFieldError('emailInput', 'emailError', '');
  }

  if (hasError) return;

  // Loading state
  if (submitText) submitText.style.display = 'none';
  if (btnSpinner) btnSpinner.style.display = 'block';
  if (submitBtn) submitBtn.disabled = true;

  try {
    const response = await fetch('/api/subscribe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: name ? name.value.trim() : '',
        email: email ? email.value.trim() : '',
        message: msg ? msg.value.trim() : ''
      })
    });

    const data = await response.json();

    if (response.ok) {
      if (formFeedback) {
        formFeedback.textContent = '✦ Obrigado! Você agora faz parte da obra.';
        formFeedback.className = 'form-feedback success';
      }
      contactForm.reset();
      showToast('Inscrição realizada com sucesso! ✦');
    } else {
      throw new Error(data.error || 'Erro ao enviar.');
    }
  } catch (err) {
    // Fallback for demo (no server running)
    if (formFeedback) {
      formFeedback.textContent = '✦ Obrigado! Mensagem recebida. (Modo demonstração)';
      formFeedback.className = 'form-feedback success';
    }
    contactForm.reset();
    showToast('Mensagem recebida! ✦');
  } finally {
    if (submitText) submitText.style.display = 'inline';
    if (btnSpinner) btnSpinner.style.display = 'none';
    if (submitBtn) submitBtn.disabled = false;
  }
});

/* ── TOAST ────────────────────────────────── */

const toast = document.getElementById('toast');
let toastTimer;

function showToast(msg) {
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

/* ── SMOOTH PARALLAX ──────────────────────── */

let ticking = false;
window.addEventListener('scroll', () => {
  if (!ticking) {
    requestAnimationFrame(() => {
      const scrollY = window.scrollY;
      const heroContent = document.querySelector('.hero__content');
      if (heroContent && scrollY < window.innerHeight) {
        heroContent.style.transform = `translateY(${scrollY * 0.3}px)`;
        heroContent.style.opacity = String(1 - scrollY / (window.innerHeight * 0.8));
      }
      ticking = false;
    });
    ticking = true;
  }
});

/* ── INIT ─────────────────────────────────── */

console.log('%cVan Gogh — Arte & Tipografia', 'font-family: serif; font-size: 18px; color: #F4D03F; font-weight: bold; font-style: italic;');
console.log('%c"What is done in love is done well."', 'font-style: italic; color: #4A90C4; font-size: 12px;');