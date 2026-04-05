// ===== Preview Page =====
import { getResumeData, updateSection } from '../store.js';
import { renderClassicTemplate } from '../templates/classic.js';
import { renderModernTemplate } from '../templates/modern.js';
import { renderMinimalTemplate } from '../templates/minimal.js';
import { generatePDF } from '../utils/pdf.js';
import { navigate } from '../router.js';

const templates = {
  classic: { name: 'Classic', icon: '📜', desc: 'Traditional & professional', render: renderClassicTemplate },
  modern: { name: 'Modern', icon: '🎨', desc: 'Sidebar with colors', render: renderModernTemplate },
  minimal: { name: 'Minimal', icon: '✨', desc: 'Clean & elegant', render: renderMinimalTemplate }
};

export function renderPreview(app) {
  const data = getResumeData();
  const hasData = data.personal.name || data.personal.email;

  if (!hasData) {
    app.innerHTML = `
      <div class="preview-page page-enter">
        <div class="container">
          <div class="no-data-msg glass-card">
            <h2>No Resume Data Yet</h2>
            <p>Fill out the builder form first to generate your resume.</p>
            <button class="btn btn-primary" id="go-to-form">📝 Go to Builder</button>
          </div>
        </div>
      </div>
    `;
    document.getElementById('go-to-form')?.addEventListener('click', () => navigate('/form'));
    return;
  }

  const selected = data.selectedTemplate || 'modern';

  app.innerHTML = `
    <div class="preview-page page-enter">
      <div class="container">
        <div class="preview-header animate-fade-in-down">
          <h1>Preview Your <span class="gradient-text">Resume</span></h1>
          <p>Choose a template and download your professional resume.</p>
        </div>

        <div class="template-selector animate-fade-in-up delay-1">
          ${Object.entries(templates).map(([key, t]) => `
            <button class="template-option ${key === selected ? 'active' : ''}" data-template="${key}" id="tpl-${key}">
              <div class="template-option-icon">${t.icon}</div>
              <div class="template-option-name">${t.name}</div>
              <div class="template-option-desc">${t.desc}</div>
            </button>
          `).join('')}
        </div>

        <div class="preview-actions animate-fade-in-up delay-2">
          <button class="btn btn-primary" id="download-pdf-btn">📄 Download PDF</button>
          <button class="btn btn-secondary" id="edit-data-btn">✏️ Edit Data</button>
          <button class="btn btn-secondary" id="view-portfolio-btn">🌐 View Portfolio</button>
        </div>

        <div class="resume-container animate-scale-in delay-3" id="resume-render-area">
          <!-- Template renders here -->
        </div>
      </div>
    </div>
  `;

  // Render initial template
  const renderArea = document.getElementById('resume-render-area');
  renderArea.innerHTML = templates[selected].render(data);

  // Template switching
  document.querySelectorAll('.template-option').forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.template;
      document.querySelectorAll('.template-option').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderArea.innerHTML = templates[key].render(data);
      updateSection('selectedTemplate', key);
    });
  });

  // Download PDF
  document.getElementById('download-pdf-btn')?.addEventListener('click', async () => {
    const btn = document.getElementById('download-pdf-btn');
    btn.textContent = '⏳ Generating...';
    btn.disabled = true;
    try {
      const name = data.personal.name || 'resume';
      await generatePDF(renderArea, `${name.replace(/\s+/g, '_')}_Resume.pdf`);
    } catch (err) {
      console.error('PDF generation failed:', err);
    }
    btn.textContent = '📄 Download PDF';
    btn.disabled = false;
  });

  // Navigation
  document.getElementById('edit-data-btn')?.addEventListener('click', () => navigate('/form'));
  document.getElementById('view-portfolio-btn')?.addEventListener('click', () => navigate('/portfolio'));
}
