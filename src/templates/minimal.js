// ===== Minimal Resume Template =====

export function renderMinimalTemplate(data) {
  const p = data.personal;
  const bullets = (exp) => {
    const b = typeof exp.bullets === 'string'
      ? exp.bullets.split('\n').filter(l => l.trim())
      : (exp.bullets || []);
    return b.map(line => `<li>${esc(line.replace(/^[•\-]\s*/, ''))}</li>`).join('');
  };

  return `
    <div class="resume-minimal">
      <style>
        .resume-minimal {
          font-family: 'Inter', -apple-system, sans-serif;
          color: #18181b;
          padding: 56px 52px;
          background: #ffffff;
          max-width: 210mm;
          min-height: 297mm;
          line-height: 1.6;
        }
        .resume-minimal .header {
          margin-bottom: 32px;
        }
        .resume-minimal h1 {
          font-size: 32px;
          font-weight: 300;
          letter-spacing: -0.5px;
          color: #18181b;
          margin-bottom: 8px;
        }
        .resume-minimal h1 strong {
          font-weight: 700;
        }
        .resume-minimal .contact-bar {
          display: flex;
          flex-wrap: wrap;
          gap: 16px;
          font-size: 12px;
          color: #71717a;
        }
        .resume-minimal .divider {
          width: 100%;
          height: 1px;
          background: #e4e4e7;
          margin: 24px 0;
        }
        .resume-minimal .section { margin-bottom: 24px; }
        .resume-minimal .section-title {
          font-size: 11px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 2px;
          color: #a1a1aa;
          margin-bottom: 16px;
        }
        .resume-minimal .summary {
          font-size: 14px;
          color: #3f3f46;
          line-height: 1.7;
          margin-bottom: 24px;
        }
        .resume-minimal .entry { margin-bottom: 18px; }
        .resume-minimal .entry-row {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
        }
        .resume-minimal .entry-title {
          font-weight: 600;
          font-size: 14px;
          color: #18181b;
        }
        .resume-minimal .entry-company {
          font-size: 13px;
          color: #52525b;
        }
        .resume-minimal .entry-date {
          font-size: 12px;
          color: #a1a1aa;
          white-space: nowrap;
        }
        .resume-minimal .entry-desc {
          font-size: 13px;
          color: #52525b;
          margin-top: 4px;
        }
        .resume-minimal ul {
          padding-left: 16px;
          margin-top: 6px;
        }
        .resume-minimal li {
          font-size: 13px;
          color: #52525b;
          margin-bottom: 3px;
        }
        .resume-minimal .skills-grid {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }
        .resume-minimal .skill-pill {
          padding: 4px 14px;
          border: 1px solid #e4e4e7;
          border-radius: 20px;
          font-size: 12px;
          color: #3f3f46;
        }
        .resume-minimal .two-col {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
        }
        .resume-minimal .meta-item {
          font-size: 13px;
          color: #52525b;
          margin-bottom: 6px;
        }
        .resume-minimal .meta-item strong {
          color: #18181b;
          font-weight: 600;
        }
        .resume-minimal .project-tech {
          font-size: 11px;
          color: #a1a1aa;
          margin-top: 4px;
        }
      </style>

      <div class="header">
        <h1>${p.name ? esc(p.name.split(' ')[0]) + ' <strong>' + esc(p.name.split(' ').slice(1).join(' ')) + '</strong>' : 'Your <strong>Name</strong>'}</h1>
        <div class="contact-bar">
          ${[p.email, p.phone, p.location, p.website].filter(Boolean).map(v => `<span>${esc(v)}</span>`).join('')}
        </div>
      </div>

      ${p.summary ? `
        <div class="divider"></div>
        <div class="summary">${esc(p.summary)}</div>
      ` : '<div class="divider"></div>'}

      ${data.experience.length > 0 && data.experience[0].company ? `
        <div class="section">
          <div class="section-title">Experience</div>
          ${data.experience.map(exp => `
            <div class="entry">
              <div class="entry-row">
                <div>
                  <div class="entry-title">${esc(exp.role)}</div>
                  <div class="entry-company">${esc(exp.company)}</div>
                </div>
                <span class="entry-date">${esc(exp.dates)}</span>
              </div>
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
              <div class="entry-row">
                <div>
                  <div class="entry-title">${esc(edu.degree)}</div>
                  <div class="entry-company">${esc(edu.institution)}${edu.gpa ? ' · GPA: ' + esc(edu.gpa) : ''}</div>
                </div>
                <span class="entry-date">${esc(edu.year)}</span>
              </div>
            </div>
          `).join('')}
        </div>
      ` : ''}

      ${data.skills.length > 0 ? `
        <div class="section">
          <div class="section-title">Skills</div>
          <div class="skills-grid">${data.skills.map(s => `<span class="skill-pill">${esc(s)}</span>`).join('')}</div>
        </div>
      ` : ''}

      ${data.projects.length > 0 && data.projects[0].title ? `
        <div class="section">
          <div class="section-title">Projects</div>
          ${data.projects.map(proj => `
            <div class="entry">
              <div class="entry-title">${esc(proj.title)}</div>
              <div class="entry-desc">${esc(proj.description)}</div>
              ${proj.tech ? `<div class="project-tech">${esc(proj.tech)}</div>` : ''}
            </div>
          `).join('')}
        </div>
      ` : ''}

      ${data.certifications.length > 0 && data.certifications[0].name ? `
        <div class="section">
          <div class="section-title">Certifications</div>
          <div class="two-col">
            ${data.certifications.map(c => `<div class="meta-item"><strong>${esc(c.name)}</strong><br/>${esc(c.issuer)} · ${esc(c.year)}</div>`).join('')}
          </div>
        </div>
      ` : ''}

      ${data.achievements.length > 0 && data.achievements[0].title ? `
        <div class="section">
          <div class="section-title">Achievements</div>
          ${data.achievements.map(a => `<div class="meta-item"><strong>${esc(a.title)}</strong>${a.description ? ' — ' + esc(a.description) : ''}</div>`).join('')}
        </div>
      ` : ''}
    </div>
  `;
}

function esc(str) {
  if (!str) return '';
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
