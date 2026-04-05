// ===== Classic Resume Template =====

export function renderClassicTemplate(data) {
  const p = data.personal;
  const bullets = (exp) => {
    const b = typeof exp.bullets === 'string'
      ? exp.bullets.split('\n').filter(l => l.trim())
      : (exp.bullets || []);
    return b.map(line => `<li>${esc(line.replace(/^[•\-]\s*/, ''))}</li>`).join('');
  };

  return `
    <div class="resume-classic">
      <style>
        .resume-classic {
          font-family: 'Georgia', 'Times New Roman', serif;
          color: #1a1a1a;
          padding: 48px;
          background: #ffffff;
          max-width: 210mm;
          min-height: 297mm;
          line-height: 1.5;
        }
        .resume-classic h1 {
          font-size: 28px;
          font-weight: 700;
          color: #1a1a1a;
          margin-bottom: 4px;
          letter-spacing: 0.5px;
        }
        .resume-classic .contact-line {
          font-size: 12px;
          color: #555;
          margin-bottom: 20px;
          padding-bottom: 16px;
          border-bottom: 2px solid #1a1a1a;
        }
        .resume-classic .contact-line a { color: #555; }
        .resume-classic .summary {
          font-size: 13px;
          color: #333;
          margin-bottom: 20px;
          font-style: italic;
          line-height: 1.6;
        }
        .resume-classic .section { margin-bottom: 20px; }
        .resume-classic .section-title {
          font-size: 14px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          color: #1a1a1a;
          border-bottom: 1px solid #ccc;
          padding-bottom: 4px;
          margin-bottom: 12px;
        }
        .resume-classic .entry { margin-bottom: 14px; }
        .resume-classic .entry-header {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
        }
        .resume-classic .entry-title { font-weight: 700; font-size: 14px; }
        .resume-classic .entry-subtitle { font-size: 13px; color: #555; font-style: italic; }
        .resume-classic .entry-date { font-size: 12px; color: #777; white-space: nowrap; }
        .resume-classic .entry-desc { font-size: 13px; color: #333; margin-top: 4px; }
        .resume-classic ul { padding-left: 18px; margin-top: 4px; }
        .resume-classic li { font-size: 13px; color: #333; margin-bottom: 2px; }
        .resume-classic .skills-list {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }
        .resume-classic .skill-tag {
          background: #f0f0f0;
          padding: 3px 10px;
          border-radius: 3px;
          font-size: 12px;
          color: #333;
        }
        .resume-classic .cert-item, .resume-classic .ach-item {
          font-size: 13px;
          margin-bottom: 6px;
        }
        .resume-classic .cert-item strong, .resume-classic .ach-item strong { color: #1a1a1a; }
      </style>

      <h1>${esc(p.name) || 'Your Name'}</h1>
      <div class="contact-line">
        ${[p.email, p.phone, p.location, p.website].filter(Boolean).map(esc).join(' &nbsp;|&nbsp; ')}
      </div>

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

      ${data.skills.length > 0 ? `
        <div class="section">
          <div class="section-title">Skills</div>
          <div class="skills-list">${data.skills.map(s => `<span class="skill-tag">${esc(s)}</span>`).join('')}</div>
        </div>
      ` : ''}

      ${data.projects.length > 0 && data.projects[0].title ? `
        <div class="section">
          <div class="section-title">Projects</div>
          ${data.projects.map(proj => `
            <div class="entry">
              <div class="entry-title">${esc(proj.title)}</div>
              <div class="entry-desc">${esc(proj.description)}</div>
              ${proj.tech ? `<div class="entry-desc" style="color:#777;font-size:12px;">Tech: ${esc(proj.tech)}</div>` : ''}
            </div>
          `).join('')}
        </div>
      ` : ''}

      ${data.certifications.length > 0 && data.certifications[0].name ? `
        <div class="section">
          <div class="section-title">Certifications</div>
          ${data.certifications.map(c => `<div class="cert-item"><strong>${esc(c.name)}</strong> — ${esc(c.issuer)} (${esc(c.year)})</div>`).join('')}
        </div>
      ` : ''}

      ${data.achievements.length > 0 && data.achievements[0].title ? `
        <div class="section">
          <div class="section-title">Achievements</div>
          ${data.achievements.map(a => `<div class="ach-item"><strong>${esc(a.title)}</strong>${a.description ? ' — ' + esc(a.description) : ''}</div>`).join('')}
        </div>
      ` : ''}
    </div>
  `;
}

function esc(str) {
  if (!str) return '';
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
