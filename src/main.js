// ===== AI Resume & Portfolio Builder — Entry Point =====
import './styles/index.css';
import './styles/animations.css';
import './styles/landing.css';
import './styles/form.css';
import './styles/preview.css';
import './styles/portfolio.css';

import { registerRoute, initRouter } from './router.js';
import { renderNavbar } from './components/navbar.js';
import { renderFooter } from './components/footer.js';
import { renderLanding } from './pages/landing.js';
import { renderForm } from './pages/form.js';
import { renderPreview } from './pages/preview.js';
import { renderPortfolio } from './pages/portfolio.js';

// Setup app shell
const appEl = document.getElementById('app');

function renderPage(renderFn) {
  appEl.innerHTML = '';

  // Background orbs
  const orbs = document.createElement('div');
  orbs.innerHTML = `
    <div class="bg-orb bg-orb-1"></div>
    <div class="bg-orb bg-orb-2"></div>
    <div class="bg-orb bg-orb-3"></div>
  `;
  appEl.appendChild(orbs);

  // Navbar
  appEl.appendChild(renderNavbar());

  // Page content
  const main = document.createElement('main');
  main.id = 'page-content';
  appEl.appendChild(main);

  renderFn(main);

  // Footer
  appEl.appendChild(renderFooter());

  // Scroll to top
  window.scrollTo(0, 0);
}

// Register routes
registerRoute('/', () => renderPage(renderLanding));
registerRoute('/form', () => renderPage(renderForm));
registerRoute('/preview', () => renderPage(renderPreview));
registerRoute('/portfolio', () => renderPage(renderPortfolio));

// Start
initRouter();

// Add navbar styles dynamically
const navCSS = document.createElement('style');
navCSS.textContent = `
  /* === Navbar === */
  .navbar {
    position: fixed;
    top: 0; left: 0; right: 0;
    z-index: 1000;
    background: rgba(10, 14, 26, 0.8);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border-bottom: 1px solid rgba(255,255,255,0.06);
  }
  .navbar-inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 64px;
  }
  .navbar-brand {
    display: flex;
    align-items: center;
    gap: 10px;
    font-weight: 700;
    font-size: 1.1rem;
    transition: opacity 0.2s;
  }
  .navbar-brand:hover { opacity: 0.8; }
  .navbar-logo {
    width: 36px; height: 36px;
    border-radius: 10px;
    background: linear-gradient(135deg, #8b5cf6, #06b6d4);
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: 'Outfit', sans-serif;
    font-weight: 800;
    font-size: 16px;
    color: white;
  }
  .navbar-logo.small { width: 28px; height: 28px; font-size: 12px; border-radius: 8px; }
  .navbar-title { font-family: 'Outfit', sans-serif; }
  .navbar-links {
    display: flex;
    gap: 8px;
  }
  .nav-link {
    padding: 8px 16px;
    border-radius: 9999px;
    font-size: 0.875rem;
    font-weight: 500;
    color: #94a3b8;
    transition: all 0.25s cubic-bezier(0.16,1,0.3,1);
  }
  .nav-link:hover { color: #f1f5f9; background: rgba(255,255,255,0.05); }
  .nav-link.active { color: #f1f5f9; background: rgba(139,92,246,0.15); }
  .navbar-toggle {
    display: none;
    flex-direction: column;
    gap: 5px;
    padding: 4px;
  }
  .navbar-toggle span {
    display: block;
    width: 22px; height: 2px;
    background: #f1f5f9;
    border-radius: 1px;
    transition: all 0.3s;
  }
  .navbar-toggle.open span:nth-child(1) { transform: rotate(45deg) translate(5px,5px); }
  .navbar-toggle.open span:nth-child(2) { opacity: 0; }
  .navbar-toggle.open span:nth-child(3) { transform: rotate(-45deg) translate(5px,-5px); }

  /* === Footer === */
  .footer {
    border-top: 1px solid rgba(255,255,255,0.06);
    padding: 24px 0;
    margin-top: 48px;
  }
  .footer-inner {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 16px;
  }
  .footer-brand {
    display: flex;
    align-items: center;
    gap: 10px;
    font-weight: 600;
    font-size: 0.9rem;
  }
  .footer-copy {
    font-size: 0.8rem;
    color: #64748b;
  }

  /* === Mobile Nav === */
  @media (max-width: 768px) {
    .navbar-toggle { display: flex; }
    .navbar-links {
      display: none;
      position: absolute;
      top: 64px; left: 0; right: 0;
      background: rgba(10,14,26,0.95);
      backdrop-filter: blur(20px);
      flex-direction: column;
      padding: 16px;
      border-bottom: 1px solid rgba(255,255,255,0.06);
    }
    .navbar-links.open { display: flex; }
    .nav-link { padding: 12px 16px; }
    .footer-inner { flex-direction: column; text-align: center; }
  }
`;
document.head.appendChild(navCSS);
