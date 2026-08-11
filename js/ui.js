/* ==========================================================================
   NeoVerse UI Lab - UI Handlers, Animation Lab Controls, Playground
   ========================================================================= */

// ── DRAWER ──────────────────────────────────────────────────────────────────
function openSideDrawer() {
  document.getElementById('side-drawer')?.classList.add('open');
  document.getElementById('drawer-overlay')?.classList.add('active');
}
function closeSideDrawer() {
  document.getElementById('side-drawer')?.classList.remove('open');
  document.getElementById('drawer-overlay')?.classList.remove('active');
}
function selectThemeAndNavigate(themeKey) {
  if (typeof switchTheme === 'function') switchTheme(themeKey);
  closeSideDrawer();
  document.getElementById('theme-explorer')?.scrollIntoView({ behavior: 'smooth' });
}

// ── PLAYGROUND SYNC ─────────────────────────────────────────────────────────
function syncPlaygroundAccent(color) {
  const btn = document.getElementById('pg-demo-btn');
  const card = document.getElementById('pg-demo-card');
  const heading = document.getElementById('pg-demo-heading');
  if (btn) { btn.style.background = color; btn.style.color = '#fff'; btn.style.boxShadow = `0 4px 20px ${color}55`; }
  if (card) card.style.borderColor = color;
  if (heading) heading.style.color = color;
}

// ── RIPPLE EFFECT ────────────────────────────────────────────────────────────
function createRipple(event, button) {
  const ripple = document.createElement('span');
  ripple.classList.add('ripple-wave');
  const size = Math.max(button.offsetWidth, button.offsetHeight);
  const rect = button.getBoundingClientRect();
  ripple.style.cssText = `width:${size}px;height:${size}px;left:${event.clientX - rect.left - size / 2}px;top:${event.clientY - rect.top - size / 2}px;`;
  button.appendChild(ripple);
  setTimeout(() => ripple.remove(), 700);
}

// ── ANIMATION EXPLORER: TAB SWITCHER & PRESETS ────────────────────────────
function switchAnimTab(tabName, btn) {
  document.querySelectorAll('.anim-tab-panel').forEach(p => p.style.display = 'none');
  document.querySelectorAll('.anim-tab').forEach(t => t.classList.remove('active'));
  const panel = document.getElementById('tab-' + tabName);
  if (panel) { panel.style.display = 'block'; panel.classList.add('active'); }
  if (btn) btn.classList.add('active');

  // Sync top preset buttons if any match
  document.querySelectorAll('.anim-preset-btn').forEach(pb => {
    pb.classList.toggle('active', pb.getAttribute('onclick')?.includes(`'${tabName}'`));
  });
}

function selectAnimPreset(presetKey, btn) {
  document.querySelectorAll('.anim-preset-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  const matchingTabBtn = document.querySelector(`.anim-tab[data-tab="${presetKey}"]`);
  switchAnimTab(presetKey, matchingTabBtn);
}


// ── BLOB CONTROLS ────────────────────────────────────────────────────────────
let blobColorA = '#00f0ff', blobColorB = '#7000ff';
function setBlobSpeed(v) {
  document.getElementById('blob-speed-val').textContent = v + 's';
  document.getElementById('demo-blob').style.animationDuration = v + 's';
}
function setBlobSize(v) {
  document.getElementById('blob-size-val').textContent = v + 'px';
  const b = document.getElementById('demo-blob');
  if (b) { b.style.width = v + 'px'; b.style.height = v + 'px'; }
}
function setBlobColor(which, v) {
  if (which === 'a') blobColorA = v; else blobColorB = v;
  const b = document.getElementById('demo-blob');
  if (b) {
    b.style.background = `linear-gradient(135deg, ${blobColorA}, ${blobColorB})`;
    b.style.boxShadow = `0 0 30px ${blobColorA}55`;
  }
}
function toggleBlobRotation(enabled) {
  const b = document.getElementById('demo-blob');
  if (b) b.style.animationName = enabled ? 'blobMorph' : 'blobMorphNoRotate';
}

// ── NEON CONTROLS ────────────────────────────────────────────────────────────
let neonColor = '#00ffcc', neonGlowPx = 40;
function setNeonSpeed(v) {
  document.getElementById('neon-speed-val').textContent = v + 's';
  const n = document.getElementById('demo-neon');
  if (n) n.style.animationDuration = v + 's';
}
function setNeonGlow(v) {
  neonGlowPx = parseInt(v);
  document.getElementById('neon-glow-val').textContent = v + 'px';
  applyNeonGlow();
}
function setNeonSize(v) {
  document.getElementById('neon-size-val').textContent = v + 'px';
  const n = document.getElementById('demo-neon');
  if (n) { n.style.width = v + 'px'; n.style.height = v + 'px'; }
}
function setNeonColor(v) {
  neonColor = v;
  const n = document.getElementById('demo-neon');
  if (n) n.style.borderColor = v;
  applyNeonGlow();
}
function setNeonShape(v) {
  const n = document.getElementById('demo-neon');
  if (n) n.style.borderRadius = v;
}
function applyNeonGlow() {
  const n = document.getElementById('demo-neon');
  if (!n) return;
  n.style.setProperty('--neon-glow-color', neonColor);
  n.style.boxShadow = `0 0 ${neonGlowPx / 3}px ${neonColor}, 0 0 ${neonGlowPx}px ${neonColor}`;
  n.style.borderColor = neonColor;
}

// ── HOLO CONTROLS ────────────────────────────────────────────────────────────
let holoTiltEnabled = false;
function setHoloSpeed(v) {
  document.getElementById('holo-speed-val').textContent = v + 's';
  const h = document.getElementById('demo-holo');
  if (h) h.style.animationDuration = v + 's';
}
function setHoloText(v) {
  const txt = document.getElementById('holo-label-text');
  if (txt) txt.textContent = v || 'HOLOGRAPHIC';
}
function setHoloRadius(v) {
  document.getElementById('holo-radius-val').textContent = v + 'px';
  const h = document.getElementById('demo-holo');
  if (h) h.style.borderRadius = v + 'px';
}
function toggleHoloTilt(enabled) {
  holoTiltEnabled = enabled;
  const holo = document.getElementById('demo-holo');
  const wrap = holo?.closest('.anim-toggle-wrap') || document.getElementById('holo-tilt-wrap');
  if (!holo) return;
  if (enabled) {
    holo.addEventListener('mousemove', holoMouseTilt);
    holo.addEventListener('mouseleave', holoResetTilt);
  } else {
    holo.removeEventListener('mousemove', holoMouseTilt);
    holo.removeEventListener('mouseleave', holoResetTilt);
    holo.style.transform = '';
  }
  if (wrap) wrap.classList.toggle('on', enabled);
}
function holoMouseTilt(e) {
  const r = this.getBoundingClientRect();
  const x = (e.clientX - r.left - r.width / 2) / (r.width / 2);
  const y = (e.clientY - r.top - r.height / 2) / (r.height / 2);
  this.style.transform = `perspective(400px) rotateY(${x * 20}deg) rotateX(${-y * 20}deg) scale(1.06)`;
}
function holoResetTilt() {
  this.style.transform = '';
}

// ── LIQUID GLASS CONTROLS ────────────────────────────────────────────────────
function setGlassBlur(v) {
  document.getElementById('glass-blur-val').textContent = v + 'px';
  const panel = document.getElementById('glass-panel');
  if (panel) {
    panel.style.backdropFilter = `blur(${v}px) saturate(200%)`;
    panel.style.webkitBackdropFilter = `blur(${v}px) saturate(200%)`;
  }
}
function setGlassOpacity(v) {
  document.getElementById('glass-opacity-val').textContent = v + '%';
  const panel = document.getElementById('glass-panel');
  if (panel) panel.style.background = `rgba(255,255,255,${v / 100})`;
}
function setGlassOrbSpeed(v) {
  document.getElementById('glass-orb-speed-val').textContent = v + 's';
  ['glass-orb1', 'glass-orb2', 'glass-orb3'].forEach((id, i) => {
    const el = document.getElementById(id);
    if (el) el.style.animationDuration = (v + i * 1.5) + 's';
  });
}
function setGlassOrbColor(orbNum, color) {
  const orb = document.getElementById('glass-orb' + orbNum);
  if (orb) {
    orb.style.background = `radial-gradient(circle, ${color}bb, ${color}33)`;
    orb.style.boxShadow = `0 0 30px ${color}55`;
  }
}

// ── DRAGGABLE LIQUID GLASS PANEL ──────────────────────────────────────────────
function initDraggableLiquidGlass() {
  const panel = document.getElementById('glass-panel');
  const stage = document.getElementById('glass-stage');
  if (!panel || !stage) return;

  let isDragging = false;
  let startX = 0, startY = 0;
  let initialLeft = 0, initialTop = 0;

  panel.style.position = 'absolute';
  panel.style.cursor = 'grab';

  const onStart = (e) => {
    isDragging = true;
    panel.classList.add('dragging');
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    startX = clientX;
    startY = clientY;
    const rect = panel.getBoundingClientRect();
    const stageRect = stage.getBoundingClientRect();
    initialLeft = rect.left - stageRect.left;
    initialTop = rect.top - stageRect.top;
    e.preventDefault();
  };

  const onMove = (e) => {
    if (!isDragging) return;
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    const dx = clientX - startX;
    const dy = clientY - startY;

    const stageRect = stage.getBoundingClientRect();
    const panelRect = panel.getBoundingClientRect();

    let newLeft = initialLeft + dx;
    let newTop = initialTop + dy;

    // Constrain inside stage boundaries
    newLeft = Math.max(0, Math.min(stageRect.width - panelRect.width, newLeft));
    newTop = Math.max(0, Math.min(stageRect.height - panelRect.height, newTop));

    panel.style.left = `${newLeft}px`;
    panel.style.top = `${newTop}px`;
    panel.style.transform = 'scale(1.06)';
  };

  const onEnd = () => {
    if (isDragging) {
      isDragging = false;
      panel.classList.remove('dragging');
      panel.style.transform = 'scale(1)';
    }
  };

  panel.addEventListener('mousedown', onStart);
  panel.addEventListener('touchstart', onStart, { passive: false });
  window.addEventListener('mousemove', onMove);
  window.addEventListener('touchmove', onMove, { passive: false });
  window.addEventListener('mouseup', onEnd);
  window.addEventListener('touchend', onEnd);
}

// ── CLICK-TO-SPAWN FLUID ORBS ON PREVIEW STAGES ────────────────────────────
function initStageOrbSpawner() {
  document.querySelectorAll('.anim-preview-stage').forEach(stage => {
    stage.addEventListener('click', (e) => {
      if (e.target.closest('button') || e.target.closest('input') || e.target.closest('a')) return;
      const rect = stage.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const orb = document.createElement('div');
      orb.className = 'clickable-orb';
      const size = Math.floor(Math.random() * 60) + 50;
      const colors = [
        'radial-gradient(circle, rgba(0,240,255,0.7), rgba(0,120,255,0.2))',
        'radial-gradient(circle, rgba(112,0,255,0.7), rgba(200,80,255,0.2))',
        'radial-gradient(circle, rgba(255,0,128,0.7), rgba(255,100,200,0.2))',
        'radial-gradient(circle, rgba(0,255,180,0.7), rgba(0,200,120,0.2))'
      ];
      const randomColor = colors[Math.floor(Math.random() * colors.length)];

      orb.style.cssText = `width:${size}px; height:${size}px; left:${x}px; top:${y}px; background:${randomColor};`;
      stage.appendChild(orb);

      setTimeout(() => orb.remove(), 3000);
    });
  });
}

// ── TYPEWRITER CONTROLS ──────────────────────────────────────────────────────
let typeSpeed = 90, terminalPromptText = '$ ', terminalColor = '#00ff41';
const defaultLines = ['init_neoverse.sh', 'npm run dev', 'git commit -m "🚀 wow"', 'deploy --prod', 'hello world!'];
let customLines = [...defaultLines];
let typeLineIdx = 0, typeCharIdx = 0, typeDeleting = false, typeTimer = null;

function initTypewriter() {
  const el = document.getElementById('anim-typing-text');
  if (!el) return;
  typeTimer && clearTimeout(typeTimer);
  typeLoop();
}
function typeLoop() {
  const el = document.getElementById('anim-typing-text');
  if (!el) return;
  const current = customLines[typeLineIdx % customLines.length];
  if (!typeDeleting) {
    el.textContent = current.slice(0, ++typeCharIdx);
    if (typeCharIdx >= current.length) { typeDeleting = true; typeTimer = setTimeout(typeLoop, 1800); return; }
  } else {
    el.textContent = current.slice(0, --typeCharIdx);
    if (typeCharIdx === 0) { typeDeleting = false; typeLineIdx = (typeLineIdx + 1) % customLines.length; }
  }
  typeTimer = setTimeout(typeLoop, typeDeleting ? typeSpeed * 0.6 : typeSpeed);
}
function setTypeSpeed(v) {
  typeSpeed = parseInt(v);
  document.getElementById('type-speed-val').textContent = v + 'ms';
}
function setTerminalColor(v) {
  terminalColor = v;
  const body = document.getElementById('terminal-body');
  if (body) {
    body.style.color = v;
    const cur = document.getElementById('terminal-cursor');
    const txt = document.getElementById('anim-typing-text');
    if (cur) cur.style.color = v;
    if (txt) txt.style.color = v;
  }
}
function setTerminalPrompt(v) {
  const el = document.getElementById('terminal-prompt');
  if (el) el.textContent = v;
}
function addTerminalLine() {
  const input = document.getElementById('terminal-custom-input');
  if (!input || !input.value.trim()) return;
  customLines.push(input.value.trim());
  const history = document.getElementById('terminal-history');
  if (history) {
    const line = document.createElement('div');
    line.textContent = `${terminalPromptText}${input.value.trim()}`;
    history.appendChild(line);
  }
  input.value = '';
}
function clearTerminal() {
  customLines = [...defaultLines];
  typeLineIdx = 0; typeCharIdx = 0; typeDeleting = false;
  const history = document.getElementById('terminal-history');
  if (history) history.innerHTML = '';
  const el = document.getElementById('anim-typing-text');
  if (el) el.textContent = '';
  clearTimeout(typeTimer);
  setTimeout(typeLoop, 500);
}

// ── ORBIT CONTROLS ───────────────────────────────────────────────────────────
function setOrbitSpeed(n, v) {
  document.getElementById(`o${n}-speed-val`).textContent = v + 's';
  const orbit = document.getElementById('orbit-' + n);
  if (orbit) orbit.style.animationDuration = v + 's';
}
function setOrbitDotColor(n, v) {
  const dot = document.getElementById('dot-' + n);
  if (dot) { dot.style.background = v; dot.style.boxShadow = `0 0 8px ${v}`; }
  const center = document.getElementById('orbit-center');
  if (n === 1 && center) { center.style.background = `radial-gradient(circle, ${v}, ${v}88)`; center.style.boxShadow = `0 0 15px ${v}`; }
}
function setOrbitDirection(reversed) {
  const orbit2 = document.getElementById('orbit-2');
  if (orbit2) orbit2.style.animationDirection = reversed ? 'reverse' : 'normal';
  document.getElementById('orbit-reverse-wrap')?.classList.toggle('on', reversed);
}

// ── MICRO-INTERACTION CONTROLS ───────────────────────────────────────────────
let progressValue = 0, progressDir = 1, progressInterval = null;
function initProgressBar() {
  const fill = document.getElementById('anim-progress-fill');
  const pct = document.getElementById('anim-progress-pct');
  if (!fill || !pct) return;
  progressInterval = setInterval(() => {
    progressValue += progressDir * 0.7;
    if (progressValue >= 100) { progressValue = 100; progressDir = -1; }
    if (progressValue <= 0) { progressValue = 0; progressDir = 1; }
    fill.style.width = `${progressValue}%`;
    pct.textContent = `${Math.round(progressValue)}%`;
  }, 18);
}
function resetProgress() {
  progressValue = 0; progressDir = 1;
  const fill = document.getElementById('anim-progress-fill');
  const pct = document.getElementById('anim-progress-pct');
  if (fill) fill.style.width = '0%';
  if (pct) pct.textContent = '0%';
}
function boostProgress() {
  progressValue = Math.min(100, progressValue + 25);
}

function setBounceStyle(shape) {
  document.querySelectorAll('.anim-bounce-dot').forEach(dot => {
    if (shape === 'circle') { dot.style.borderRadius = '50%'; dot.style.transform = ''; }
    else if (shape === 'square') { dot.style.borderRadius = '2px'; dot.style.transform = ''; }
    else if (shape === 'diamond') { dot.style.borderRadius = '2px'; dot.style.transform = 'rotate(45deg)'; }
  });
}

function triggerShake(btn) {
  btn.classList.add('shaking');
  setTimeout(() => btn.classList.remove('shaking'), 700);
}

function initMagneticButton() {
  const btn = document.getElementById('magnetic-btn');
  if (!btn) return;
  btn.addEventListener('mousemove', (e) => {
    const r = btn.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) * 0.3;
    const y = (e.clientY - r.top - r.height / 2) * 0.3;
    btn.style.transition = 'transform 0.1s ease';
    btn.style.transform = `translate(${x}px, ${y}px) scale(1.05)`;
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transition = 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)';
    btn.style.transform = 'translate(0, 0) scale(1)';
  });
}

// ── REACT BITS RADIAL SPOTLIGHT CARD POINTER TRACKER ────────────────────────
function initSpotlightCards() {
  document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty('--mouse-x', `${x}%`);
      card.style.setProperty('--mouse-y', `${y}%`);
    });
  });
}

// ── COPY ANIMATION CODE HELPER ─────────────────────────────────────────────
function copyAnimCode(codeSnippet, btnEl) {
  navigator.clipboard.writeText(codeSnippet).then(() => {
    const origHTML = btnEl ? btnEl.innerHTML : '';
    if (btnEl) btnEl.innerHTML = '<i class="fa-solid fa-check" style="color:#00ff88;"></i> Copied!';
    setTimeout(() => {
      if (btnEl) btnEl.innerHTML = origHTML;
    }, 2000);
  }).catch(() => {
    alert('Code copied to clipboard!');
  });
}

// ── PLAYGROUND CONTROLS (DEPRECATED - HANDLERS REMOVED) ─────────────────────

// ── INIT ALL HANDLERS ────────────────────────────────────────────────────────
function initUIHandlers() {
  // Drawer
  document.getElementById('menu-trigger')?.addEventListener('click', openSideDrawer);
  document.getElementById('drawer-close')?.addEventListener('click', closeSideDrawer);
  document.getElementById('drawer-overlay')?.addEventListener('click', closeSideDrawer);

  // 3D Shape switcher
  document.querySelectorAll('.shape-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.shape-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      if (typeof load3DShape === 'function') load3DShape(btn.dataset.shape);
    });
  });

  // Animation Demo: Typewriter
  initTypewriter();

  // Animation Demo: Progress bar
  initProgressBar();

  // Animation Demo: Magnetic button
  initMagneticButton();

  // Draggable Liquid Glass Panel
  initDraggableLiquidGlass();

  // Click-to-spawn Orbs on Preview Stages
  initStageOrbSpawner();

  // React Bits Spotlight Cards
  initSpotlightCards();
}

