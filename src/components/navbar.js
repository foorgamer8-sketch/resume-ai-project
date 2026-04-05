// ===== Navbar Component =====
import { navigate, getCurrentPath } from '../router.js';

export function renderNavbar() {
  const nav = document.createElement('nav');
  nav.className = 'navbar';
  nav.id = 'main-navbar';

  const path = getCurrentPath();

  nav.innerHTML = `
    <div class="navbar-inner container">
      <a href="#/" class="navbar-brand" id="nav-brand">
        <div class="navbar-logo">R</div>
        <span class="navbar-title">ResumeAI</span>
      </a>
      <div class="navbar-links" id="nav-links">
        <a href="#/" class="nav-link ${path === '/' ? 'active' : ''}" id="nav-home">Home</a>
        <a href="#/form" class="nav-link ${path === '/form' ? 'active' : ''}" id="nav-builder">Builder</a>
        <a href="#/preview" class="nav-link ${path === '/preview' ? 'active' : ''}" id="nav-preview">Preview</a>
        <a href="#/portfolio" class="nav-link ${path === '/portfolio' ? 'active' : ''}" id="nav-portfolio">Portfolio</a>
      </div>
      <button class="navbar-toggle" id="nav-toggle" aria-label="Toggle menu">
        <span></span><span></span><span></span>
      </button>
    </div>
  `;

  // Mobile toggle
  setTimeout(() => {
    const toggle = document.getElementById('nav-toggle');
    const links = document.getElementById('nav-links');
    if (toggle && links) {
      toggle.addEventListener('click', () => {
        links.classList.toggle('open');
        toggle.classList.toggle('open');
      });
    }
  }, 0);

  return nav;
}
