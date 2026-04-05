// ===== Portfolio Page =====
import { getResumeData } from '../store.js';
import { navigate } from '../router.js';

export function renderPortfolio(app) {
  const data = getResumeData();
  const p = data.personal;
  const hasData = p.name || p.email;

  if (!hasData) {
    app.innerHTML = `
      <div class="portfolio-page page-enter">
        <div class="container" style="padding-top:120px;">
          <div class="no-data-msg glass-card">
            <h2>No Portfolio Data Yet</h2>
            <p>Fill out the builder form first to generate your portfolio page.</p>
            <button class="btn btn-primary" id="go-to-form-port">📝 Go to Builder</button>
          </div>
        </div>
      </div>
    `;
    document.getElementById('go-to-form-port')?.addEventListener('click', () => navigate('/form'));
    return;
  }

  const initials = (p.name || 'U').split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
  const bullets = (exp) => {
    const b = typeof exp.bullets === 'string'
      ? exp.bullets.split('\n').filter(l => l.trim())
      : (exp.bullets || []);
    return b.map(line => `<li>${esc(line.replace(/^[•\-]\s*/, ''))}</li>`).join('');
  };

  app.innerHTML = `
    <div class="portfolio-page page-enter">
      <!-- Hero / About Me -->
      <section class="portfolio-hero">
        <div class="portfolio-hero-content container animate-fade-in-up">
          <div class="portfolio-avatar">${initials}</div>
          <h1 class="gradient-text">${esc(p.name) || 'Your Name'}</h1>
          <p class="tagline">${data.experience[0]?.role ? esc(data.experience[0].role) + (data.experience[0]?.company ? ' at ' + esc(data.experience[0].company) : '') : 'Professional'}</p>
          ${p.summary ? `<p class="summary">${esc(p.summary)}</p>` : ''}
        </div>
      </section>

      <!-- Skills -->
      ${data.skills.length > 0 ? `
        <section class="portfolio-section">
          <div class="container">
            <h2 class="portfolio-section-title gradient-text animate-fade-in-up">Skills</h2>
            <div class="portfolio-skills-grid">
              ${data.skills.map((s, i) => {
                const pct = Math.max(55, 100 - i * 4);
                return `
                  <div class="portfolio-skill-item glass-card animate-fade-in-up delay-${Math.min(i + 1, 8)}">
                    <div class="portfolio-skill-name"><span>${esc(s)}</span><span style="color:var(--text-muted)">${pct}%</span></div>
                    <div class="portfolio-skill-bar"><div class="portfolio-skill-fill" style="width:${pct}%"></div></div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        </section>
      ` : ''}

      <!-- Projects -->
      ${data.projects.length > 0 && data.projects[0].title ? `
        <section class="portfolio-section">
          <div class="container">
            <h2 class="portfolio-section-title gradient-text animate-fade-in-up">Projects</h2>
            <div class="portfolio-projects-grid">
              ${data.projects.map((proj, i) => `
                <div class="portfolio-project-card glass-card hover-lift animate-fade-in-up delay-${Math.min(i + 1, 8)}">
                  <h3>${esc(proj.title)}</h3>
                  <p>${esc(proj.description)}</p>
                  ${proj.tech ? `
                    <div class="portfolio-project-tech">
                      ${proj.tech.split(',').map(t => `<span class="tag">${esc(t.trim())}</span>`).join('')}
                    </div>
                  ` : ''}
                  ${proj.link ? `<a href="${esc(proj.link)}" target="_blank" class="portfolio-project-link">View Project →</a>` : ''}
                </div>
              `).join('')}
            </div>
          </div>
        </section>
      ` : ''}

      <!-- Experience -->
      ${data.experience.length > 0 && data.experience[0].company ? `
        <section class="portfolio-section">
          <div class="container">
            <h2 class="portfolio-section-title gradient-text animate-fade-in-up">Experience</h2>
            <div class="portfolio-timeline">
              ${data.experience.map((exp, i) => `
                <div class="portfolio-timeline-item animate-fade-in-left delay-${Math.min(i + 1, 8)}">
                  <div class="portfolio-timeline-date">${esc(exp.dates)}</div>
                  <h3>${esc(exp.role)}</h3>
                  <div class="portfolio-timeline-company">${esc(exp.company)}</div>
                  ${bullets(exp) ? `<ul class="portfolio-timeline-bullets">${bullets(exp)}</ul>` : ''}
                </div>
              `).join('')}
            </div>
          </div>
        </section>
      ` : ''}

      <!-- Education -->
      ${data.education.length > 0 && data.education[0].institution ? `
        <section class="portfolio-section">
          <div class="container">
            <h2 class="portfolio-section-title gradient-text animate-fade-in-up">Education</h2>
            <div class="portfolio-certs-grid">
              ${data.education.map((edu, i) => `
                <div class="portfolio-cert-card glass-card animate-fade-in-up delay-${Math.min(i + 1, 8)}">
                  <div class="portfolio-cert-icon">🎓</div>
                  <h4>${esc(edu.degree)}</h4>
                  <p>${esc(edu.institution)}</p>
                  <p>${esc(edu.year)}${edu.gpa ? ' · GPA: ' + esc(edu.gpa) : ''}</p>
                </div>
              `).join('')}
            </div>
          </div>
        </section>
      ` : ''}

      <!-- Certifications -->
      ${data.certifications.length > 0 && data.certifications[0].name ? `
        <section class="portfolio-section">
          <div class="container">
            <h2 class="portfolio-section-title gradient-text animate-fade-in-up">Certifications</h2>
            <div class="portfolio-certs-grid">
              ${data.certifications.map((c, i) => `
                <div class="portfolio-cert-card glass-card animate-fade-in-up delay-${Math.min(i + 1, 8)}">
                  <div class="portfolio-cert-icon">📜</div>
                  <h4>${esc(c.name)}</h4>
                  <p>${esc(c.issuer)} · ${esc(c.year)}</p>
                </div>
              `).join('')}
            </div>
          </div>
        </section>
      ` : ''}

      <!-- Achievements -->
      ${data.achievements.length > 0 && data.achievements[0].title ? `
        <section class="portfolio-section">
          <div class="container">
            <h2 class="portfolio-section-title gradient-text animate-fade-in-up">Achievements</h2>
            <div class="portfolio-certs-grid">
              ${data.achievements.map((a, i) => `
                <div class="portfolio-cert-card glass-card animate-fade-in-up delay-${Math.min(i + 1, 8)}">
                  <div class="portfolio-cert-icon">🏆</div>
                  <h4>${esc(a.title)}</h4>
                  ${a.description ? `<p>${esc(a.description)}</p>` : ''}
                </div>
              `).join('')}
            </div>
          </div>
        </section>
      ` : ''}

      <!-- Contact -->
      <section class="portfolio-contact">
        <div class="container">
          <h2 class="portfolio-section-title gradient-text animate-fade-in-up">Get In Touch</h2>
          <div class="portfolio-contact-items">
            ${p.email ? `
              <div class="portfolio-contact-item animate-fade-in-up delay-1">
                <div class="portfolio-contact-icon">📧</div>
                <span>${esc(p.email)}</span>
              </div>
            ` : ''}
            ${p.phone ? `
              <div class="portfolio-contact-item animate-fade-in-up delay-2">
                <div class="portfolio-contact-icon">📱</div>
                <span>${esc(p.phone)}</span>
              </div>
            ` : ''}
            ${p.location ? `
              <div class="portfolio-contact-item animate-fade-in-up delay-3">
                <div class="portfolio-contact-icon">📍</div>
                <span>${esc(p.location)}</span>
              </div>
            ` : ''}
            ${p.website ? `
              <div class="portfolio-contact-item animate-fade-in-up delay-4">
                <div class="portfolio-contact-icon">🔗</div>
                <span>${esc(p.website)}</span>
              </div>
            ` : ''}
          </div>

          <div class="portfolio-download-row animate-fade-in-up delay-5">
            <button class="btn btn-primary" id="port-to-resume">📄 View Resume</button>
            <button class="btn btn-secondary" id="port-edit">✏️ Edit Data</button>
          </div>
        </div>
      </section>
    </div>
  `;

  // Navigation
  document.getElementById('port-to-resume')?.addEventListener('click', () => navigate('/preview'));
  document.getElementById('port-edit')?.addEventListener('click', () => navigate('/form'));
}

function esc(str) {
  if (!str) return '';
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
