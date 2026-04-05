// ===== Modern Resume Template (Sidebar) =====

export function renderModernTemplate(data) {
  const p = data.personal;
  const bullets = (exp) => {
    const b = typeof exp.bullets === 'string'
      ? exp.bullets.split('\n').filter(l => l.trim())
      : (exp.bullets || []);
    return b.map(line => `<li>${esc(line.replace(/^[•\-]\s*/, ''))}</li>`).join('');
  };

  return `
    <div class="resume-modern">
      <style>
        .resume-modern {
          font-family: 'Inter', 'Segoe UI', sans-serif;
          color: #1e293b;
          background: #ffffff;
          display: grid;
          grid-template-columns: 240px 1fr;
          max-width: 210mm;
          min-height: 297mm;
          line-height: 1.5;
        }
        .resume-modern .sidebar {
          background: linear-gradient(180deg, #1e1b4b, #312e81);
          color: #e2e8f0;
          padding: 40px 24px;
        }
        .resume-modern .sidebar h1 {
          font-size: 22px;
          color: #ffffff;
          margin-bottom: 4px;
          line-height: 1.2;
        }
        .resume-modern .sidebar .tagline {
          font-size: 12px;
          color: #a5b4fc;
          margin-bottom: 28px;
          font-weight: 500;
        }
        .resume-modern .sidebar .sb-section { margin-bottom: 24px; }
        .resume-modern .sidebar .sb-title {
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          color: #a5b4fc;
          margin-bottom: 12px;
          font-weight: 700;
        }
        .resume-modern .sidebar .contact-item {
          font-size: 12px;
          margin-bottom: 8px;
          display: flex;
          align-items: center;
          gap: 8px;
          word-break: break-all;
        }
        .resume-modern .sidebar .contact-icon { font-size: 14px; flex-shrink: 0; }
        .resume-modern .sidebar .skill-bar {
          margin-bottom: 10px;
        }
        .resume-modern .sidebar .skill-name {
          font-size: 12px;
          margin-bottom: 4px;
          display: flex;
          justify-content: space-between;
        }
        .resume-modern .sidebar .bar-bg {
          height: 4px;
          background: rgba(255,255,255,0.15);
          border-radius: 2px;
          overflow: hidden;
        }
        .resume-modern .sidebar .bar-fill {
          height: 100%;
          background: linear-gradient(90deg, #818cf8, #06b6d4);
          border-radius: 2px;
        }
        .resume-modern .sidebar .cert-item {
          font-size: 12px;
          margin-bottom: 8px;
        }
        .resume-modern .sidebar .cert-item strong { color: #fff; }

        .resume-modern .main-content { padding: 40px 36px; }
        .resume-modern .main-content .section { margin-bottom: 24px; }
        .resume-modern .main-content .section-title {
          font-size: 16px;
          font-weight: 700;
          color: #312e81;
          margin-bottom: 14px;
          padding-bottom: 6px;
          border-bottom: 2px solid #e0e7ff;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        .resume-modern .summary {
          font-size: 13px;
          color: #475569;
          line-height: 1.7;
          margin-bottom: 24px;
          padding: 16px;
          background: #f8fafc;
          border-left: 3px solid #6366f1;
          border-radius: 0 8px 8px 0;
        }
        .resume-modern .entry { margin-bottom: 16px; }
        .resume-modern .entry-header {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          margin-bottom: 2px;
        }
        .resume-modern .entry-title { font-weight: 700; font-size: 14px; color: #1e293b; }
        .resume-modern .entry-subtitle { font-size: 13px; color: #6366f1; font-weight: 500; }
        .resume-modern .entry-date { font-size: 12px; color: #94a3b8; white-space: nowrap; }
        .resume-modern .entry-desc { font-size: 13px; color: #475569; margin-top: 4px; }
        .resume-modern ul { padding-left: 16px; margin-top: 6px; }
        .resume-modern li { font-size: 13px; color: #475569; margin-bottom: 3px; }
        .resume-modern .project-tech {
          display: flex;
          gap: 4px;
          flex-wrap: wrap;
          margin-top: 6px;
        }
        .resume-modern .tech-tag {
          background: #e0e7ff;
          color: #4338ca;
          padding: 2px 8px;
          border-radius: 4px;
          font-size: 11px;
          font-weight: 500;
        }
        .resume-modern .ach-item {
          font-size: 13px;
          margin-bottom: 8px;
          color: #475569;
        }
        .resume-modern .ach-item strong { color: #1e293b; }
      </style>

      <div class="sidebar">
        <h1>${esc(p.name) || 'Your Name'}</h1>
        <div class="tagline">${data.experience[0]?.role ? esc(data.experience[0].role) : 'Professional'}</div>

        <div class="sb-section">
          <div class="sb-title">Contact</div>
          ${p.email ? `<div class="contact-item"><span class="contact-icon">📧</span> ${esc(p.email)}</div>` : ''}
          ${p.phone ? `<div class="contact-item"><span class="contact-icon">📱</span> ${esc(p.phone)}</div>` : ''}
          ${p.location ? `<div class="contact-item"><span class="contact-icon">📍</span> ${esc(p.location)}</div>` : ''}
          ${p.website ? `<div class="contact-item"><span class="contact-icon">🔗</span> ${esc(p.website)}</div>` : ''}
        </div>

        ${data.skills.length > 0 ? `
          <div class="sb-section">
            <div class="sb-title">Skills</div>
            ${data.skills.map((s, i) => {
              const pct = Math.max(50, 100 - i * 5);
              return `
                <div class="skill-bar">
                  <div class="skill-name"><span>${esc(s)}</span></div>
                  <div class="bar-bg"><div class="bar-fill" style="width:${pct}%"></div></div>
                </div>
              `;
            }).join('')}
          </div>
        ` : ''}

        ${data.certifications.length > 0 && data.certifications[0].name ? `
          <div class="sb-section">
            <div class="sb-title">Certifications</div>
            ${data.certifications.map(c => `<div class="cert-item"><strong>${esc(c.name)}</strong><br/>${esc(c.issuer)} · ${esc(c.year)}</div>`).join('')}
          </div>
        ` : ''}
      </div>

      <div class="main-content">
        ${p.summary ? `<div class="summary">${esc(p.summary)}</div>` : ''}

        ${data.experience.length > 0 && data.experience[0].company ? `
          <div class="section">
            <div class="section-title">Experience</div>
            ${data.experience.map(exp => `
              <div class="entry">
                <div class="entry-header">
                  <span class="entry-title">${esc(exp.role)}</span>
                  <span class="entry-date">${esc(exp.dates)}</span>
                </div>
                <div class="entry-subtitle">${esc(exp.company)}</div>
                ${bullets(exp) ? `<ul>${bullets(exp)}</ul>` : ''}
              </div>
            `).join('')}
          </div>
        ` : ''}

        ${data.education.length > 0 && data.education[0].institution ? `
          <div class="section">
            <div class="section-title">Education</div>
            ${data.education.map(edu => `
              <div class="entry">
                <div class="entry-header">
                  <span class="entry-title">${esc(edu.degree)}</span>
                  <span class="entry-date">${esc(edu.year)}</span>
                </div>
                <div class="entry-subtitle">${esc(edu.institution)}${edu.gpa ? ' — GPA: ' + esc(edu.gpa) : ''}</div>
              </div>
            `).join('')}
          </div>
        ` : ''}

        ${data.projects.length > 0 && data.projects[0].title ? `
          <div class="section">
            <div class="section-title">Projects</div>
            ${data.projects.map(proj => `
              <div class="entry">
                <div class="entry-title">${esc(proj.title)}</div>
                <div class="entry-desc">${esc(proj.description)}</div>
                ${proj.tech ? `<div class="project-tech">${proj.tech.split(',').map(t => `<span class="tech-tag">${esc(t.trim())}</span>`).join('')}</div>` : ''}
              </div>
            `).join('')}
          </div>
        ` : ''}

        ${data.achievements.length > 0 && data.achievements[0].title ? `
          <div class="section">
            <div class="section-title">Achievements</div>
            ${data.achievements.map(a => `<div class="ach-item"><strong>${esc(a.title)}</strong>${a.description ? ' — ' + esc(a.description) : ''}</div>`).join('')}
          </div>
        ` : ''}
      </div>
    </div>
  `;
}

function esc(str) {
  if (!str) return '';
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
