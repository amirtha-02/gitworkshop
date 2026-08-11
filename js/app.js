/* ==========================================================================
   NeoVerse UI Lab - Main Application Initializer
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  console.log("%c NeoVerse UI Lab Initialized %c Ready for GitHub Workshop ", 
    "background: #7000ff; color: #fff; padding: 4px 8px; border-radius: 4px; font-weight: bold;", 
    "background: #00f0ff; color: #000; padding: 4px 8px; border-radius: 4px; font-weight: bold;");

  // 1. Initialize Canvas Particle System
  if (typeof initParticleEngine === 'function') {
    initParticleEngine();
  }

  // 2. Initialize Interactive Cursor Glow
  if (typeof initCursorGlow === 'function') {
    initCursorGlow();
  }

  // 3. Initialize Three.js 3D Showcase
  if (typeof initThreeScene === 'function') {
    initThreeScene();
  }

  // 4. Initialize UI & Event Handlers
  if (typeof initUIHandlers === 'function') {
    initUIHandlers();
  }

  // 5. Initialize Animations & Scroll Triggers
  if (typeof initAnimations === 'function') {
    initAnimations();
  }

  // 6. Set Default Theme (Glassmorphism)
  if (typeof switchTheme === 'function') {
    switchTheme('glassmorphism');
  }
});
