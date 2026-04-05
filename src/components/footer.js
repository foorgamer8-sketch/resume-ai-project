// ===== Footer Component =====

export function renderFooter() {
  const footer = document.createElement('footer');
  footer.className = 'footer';
  footer.id = 'main-footer';

  footer.innerHTML = `
    <div class="footer-inner container">
      <div class="footer-brand">
        <div class="navbar-logo small">R</div>
        <span>ResumeAI Builder</span>
      </div>
      <p class="footer-copy">&copy; ${new Date().getFullYear()} AI Resume & Portfolio Builder. All data stays in your browser.</p>
    </div>
  `;

  return footer;
}
