// ===== Multi-Step Form Wizard =====
import { getResumeData, updateSection } from '../store.js';
import { renderStepper, getStepCount } from '../components/stepper.js';
import { renderAISuggestionsPanel } from '../components/ai-suggestions.js';
import { navigate } from '../router.js';

let currentStep = 0;

export function renderForm(app) {
  currentStep = 0;
  renderFormPage(app);
}

function renderFormPage(app) {
  const data = getResumeData();
  app.innerHTML = '';

  const page = document.createElement('div');
  page.className = 'form-page page-enter';

  // Header
  page.innerHTML = `
    <div class="container">
      <div class="form-page-header animate-fade-in-down">
        <h1>Build Your <span class="gradient-text">Resume</span></h1>
        <p>Fill in your details step by step — we'll handle the rest.</p>
      </div>
    </div>
  `;

  // Stepper
  const stepperContainer = document.createElement('div');
  stepperContainer.className = 'container';
  stepperContainer.appendChild(renderStepper(currentStep));
  page.appendChild(stepperContainer);

  // Form layout with AI panel
  const layout = document.createElement('div');
  layout.className = 'form-layout container';

  const formCard = document.createElement('div');
  formCard.className = 'form-card glass-card';
  formCard.id = 'form-card';
  renderStep(formCard, currentStep, data);
  layout.appendChild(formCard);

  // AI Panel
  const aiPanel = renderAISuggestionsPanel(() => renderFormPage(app));
  layout.appendChild(aiPanel);

  page.appendChild(layout);
  app.appendChild(page);
}

function renderStep(container, step, data) {
  const steps = [
    () => renderPersonalStep(data),
    () => renderEducationStep(data),
    () => renderSkillsStep(data),
    () => renderProjectsStep(data),
    () => renderExperienceStep(data),
    () => renderCertificationsStep(data),
    () => renderAchievementsStep(data)
  ];

  container.innerHTML = '';
  const stepContent = document.createElement('div');
  stepContent.className = 'form-step';
  stepContent.innerHTML = steps[step]();
  container.appendChild(stepContent);

  // Nav
  const nav = document.createElement('div');
  nav.className = 'form-nav';
  nav.innerHTML = `
    <span class="form-nav-info">Step ${step + 1} of ${getStepCount()}</span>
    <div class="form-nav-buttons">
      ${step > 0 ? '<button class="btn btn-secondary" id="form-prev">← Back</button>' : ''}
      ${step < getStepCount() - 1
        ? '<button class="btn btn-primary" id="form-next">Next →</button>'
        : '<button class="btn btn-primary" id="form-finish">✨ Preview Resume</button>'
      }
    </div>
  `;
  container.appendChild(nav);

  // Bind listeners
  setTimeout(() => bindStepEvents(step, data, container), 0);
}

function bindStepEvents(step, data, container) {
  const app = document.getElementById('app');

  document.getElementById('form-prev')?.addEventListener('click', () => {
    saveStepData(step, data);
    currentStep = Math.max(0, currentStep - 1);
    renderFormPage(app);
  });

  document.getElementById('form-next')?.addEventListener('click', () => {
    saveStepData(step, data);
    currentStep = Math.min(getStepCount() - 1, currentStep + 1);
    renderFormPage(app);
  });

  document.getElementById('form-finish')?.addEventListener('click', () => {
    saveStepData(step, data);
    navigate('/preview');
  });

  // Step-specific bindings
  if (step === 2) bindSkillsEvents(data);
  if ([1, 3, 4, 5, 6].includes(step)) bindRepeatableEvents(step, data, container);
}

function saveStepData(step, data) {
  switch(step) {
    case 0: savePersonal(data); break;
    case 1: saveRepeatable('education', data); break;
    case 2: /* skills saved interactively */ break;
    case 3: saveRepeatable('projects', data); break;
    case 4: saveRepeatable('experience', data); break;
    case 5: saveRepeatable('certifications', data); break;
    case 6: saveRepeatable('achievements', data); break;
  }
}

// ===== Step Renderers =====

function renderPersonalStep(data) {
  const p = data.personal;
  return `
    <h2 class="form-step-title">Personal Information</h2>
    <p class="form-step-desc">Let's start with the basics — your name, contact, and a professional summary.</p>
    <div class="form-row">
      <div class="form-group">
        <label class="form-label">Full Name *</label>
        <input class="form-input" id="f-name" value="${esc(p.name)}" placeholder="John Doe" />
      </div>
      <div class="form-group">
        <label class="form-label">Email *</label>
        <input class="form-input" id="f-email" type="email" value="${esc(p.email)}" placeholder="john@example.com" />
      </div>
    </div>
    <div class="form-row">
      <div class="form-group">
        <label class="form-label">Phone</label>
        <input class="form-input" id="f-phone" value="${esc(p.phone)}" placeholder="+1 (555) 123-4567" />
      </div>
      <div class="form-group">
        <label class="form-label">Location</label>
        <input class="form-input" id="f-location" value="${esc(p.location)}" placeholder="San Francisco, CA" />
      </div>
    </div>
    <div class="form-group">
      <label class="form-label">Website / LinkedIn</label>
      <input class="form-input" id="f-website" value="${esc(p.website)}" placeholder="https://linkedin.com/in/johndoe" />
    </div>
    <div class="form-group">
      <label class="form-label">Professional Summary</label>
      <textarea class="form-textarea" id="f-summary" placeholder="Describe yourself in 2-3 sentences...">${esc(p.summary)}</textarea>
    </div>
  `;
}

function savePersonal(data) {
  data.personal = {
    name: val('f-name'),
    email: val('f-email'),
    phone: val('f-phone'),
    location: val('f-location'),
    website: val('f-website'),
    summary: val('f-summary')
  };
  updateSection('personal', data.personal);
}

function renderEducationStep(data) {
  const items = data.education.length > 0 ? data.education : [{ institution: '', degree: '', year: '', gpa: '' }];
  if (data.education.length === 0) { data.education = items; updateSection('education', items); }
  return `
    <h2 class="form-step-title">Education</h2>
    <p class="form-step-desc">Add your educational background — degrees, institutions, and academic achievements.</p>
    <div id="education-items">
      ${items.map((item, i) => repeatableItem('education', i, `
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Institution</label>
            <input class="form-input rep-field" data-section="education" data-index="${i}" data-field="institution" value="${esc(item.institution)}" placeholder="Stanford University" />
          </div>
          <div class="form-group">
            <label class="form-label">Degree</label>
            <input class="form-input rep-field" data-section="education" data-index="${i}" data-field="degree" value="${esc(item.degree)}" placeholder="B.S. Computer Science" />
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Year</label>
            <input class="form-input rep-field" data-section="education" data-index="${i}" data-field="year" value="${esc(item.year)}" placeholder="2020 - 2024" />
          </div>
          <div class="form-group">
            <label class="form-label">GPA</label>
            <input class="form-input rep-field" data-section="education" data-index="${i}" data-field="gpa" value="${esc(item.gpa)}" placeholder="3.8/4.0" />
          </div>
        </div>
      `)
      ).join('')}
    </div>
    <button class="add-item-btn" id="add-education">+ Add Education</button>
  `;
}

function renderSkillsStep(data) {
  return `
    <h2 class="form-step-title">Skills</h2>
    <p class="form-step-desc">Add your technical and soft skills. Type a skill and press Enter or click Add.</p>
    <div class="skills-input-row">
      <input class="form-input" id="skill-input" placeholder="e.g. JavaScript, Leadership, Data Analysis..." />
      <button class="btn btn-secondary" id="add-skill-btn">Add</button>
    </div>
    <div class="skills-tags" id="skills-tags">
      ${data.skills.map((s, i) => `<span class="tag">${esc(s)}<span class="tag-remove" data-index="${i}">×</span></span>`).join('')}
    </div>
  `;
}

function bindSkillsEvents(data) {
  const input = document.getElementById('skill-input');
  const addBtn = document.getElementById('add-skill-btn');

  const addSkill = () => {
    const val = input?.value?.trim();
    if (val && !data.skills.includes(val)) {
      data.skills.push(val);
      updateSection('skills', data.skills);
      refreshSkillTags(data);
      if (input) input.value = '';
    }
  };

  addBtn?.addEventListener('click', addSkill);
  input?.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); addSkill(); } });

  document.getElementById('skills-tags')?.addEventListener('click', (e) => {
    if (e.target.classList.contains('tag-remove')) {
      const idx = parseInt(e.target.dataset.index);
      data.skills.splice(idx, 1);
      updateSection('skills', data.skills);
      refreshSkillTags(data);
    }
  });
}

function refreshSkillTags(data) {
  const container = document.getElementById('skills-tags');
  if (container) {
    container.innerHTML = data.skills.map((s, i) =>
      `<span class="tag">${esc(s)}<span class="tag-remove" data-index="${i}">×</span></span>`
    ).join('');
  }
}

function renderProjectsStep(data) {
  const items = data.projects.length > 0 ? data.projects : [{ title: '', description: '', tech: '', link: '' }];
  if (data.projects.length === 0) { data.projects = items; updateSection('projects', items); }
  return `
    <h2 class="form-step-title">Projects</h2>
    <p class="form-step-desc">Showcase your best work — personal projects, open source, or notable contributions.</p>
    <div id="projects-items">
      ${items.map((item, i) => repeatableItem('projects', i, `
        <div class="form-group">
          <label class="form-label">Project Title</label>
          <input class="form-input rep-field" data-section="projects" data-index="${i}" data-field="title" value="${esc(item.title)}" placeholder="E-commerce Platform" />
        </div>
        <div class="form-group">
          <label class="form-label">Description</label>
          <textarea class="form-textarea rep-field" data-section="projects" data-index="${i}" data-field="description" placeholder="What you built and why...">${esc(item.description)}</textarea>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Technologies Used</label>
            <input class="form-input rep-field" data-section="projects" data-index="${i}" data-field="tech" value="${esc(item.tech)}" placeholder="React, Node.js, PostgreSQL" />
          </div>
          <div class="form-group">
            <label class="form-label">Link</label>
            <input class="form-input rep-field" data-section="projects" data-index="${i}" data-field="link" value="${esc(item.link)}" placeholder="https://github.com/..." />
          </div>
        </div>
      `)).join('')}
    </div>
    <button class="add-item-btn" id="add-projects">+ Add Project</button>
  `;
}

function renderExperienceStep(data) {
  const items = data.experience.length > 0 ? data.experience : [{ company: '', role: '', dates: '', description: '', bullets: '' }];
  if (data.experience.length === 0) { data.experience = items; updateSection('experience', items); }
  return `
    <h2 class="form-step-title">Work Experience</h2>
    <p class="form-step-desc">Add your professional experience. Use bullet points to describe key accomplishments.</p>
    <div id="experience-items">
      ${items.map((item, i) => repeatableItem('experience', i, `
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Company</label>
            <input class="form-input rep-field" data-section="experience" data-index="${i}" data-field="company" value="${esc(item.company)}" placeholder="Google" />
          </div>
          <div class="form-group">
            <label class="form-label">Role / Title</label>
            <input class="form-input rep-field" data-section="experience" data-index="${i}" data-field="role" value="${esc(item.role)}" placeholder="Software Engineer" />
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Dates</label>
          <input class="form-input rep-field" data-section="experience" data-index="${i}" data-field="dates" value="${esc(item.dates)}" placeholder="Jan 2022 - Present" />
        </div>
        <div class="form-group">
          <label class="form-label">Key Accomplishments (one per line)</label>
          <textarea class="form-textarea rep-field" data-section="experience" data-index="${i}" data-field="bullets" placeholder="• Led a team of 5 engineers&#10;• Increased performance by 40%&#10;• Designed microservices architecture">${esc(typeof item.bullets === 'string' ? item.bullets : (item.bullets || []).join('\n'))}</textarea>
        </div>
      `)).join('')}
    </div>
    <button class="add-item-btn" id="add-experience">+ Add Experience</button>
  `;
}

function renderCertificationsStep(data) {
  const items = data.certifications.length > 0 ? data.certifications : [{ name: '', issuer: '', year: '' }];
  if (data.certifications.length === 0) { data.certifications = items; updateSection('certifications', items); }
  return `
    <h2 class="form-step-title">Certifications</h2>
    <p class="form-step-desc">Add any professional certifications, online courses, or licenses.</p>
    <div id="certifications-items">
      ${items.map((item, i) => repeatableItem('certifications', i, `
        <div class="form-group">
          <label class="form-label">Certification Name</label>
          <input class="form-input rep-field" data-section="certifications" data-index="${i}" data-field="name" value="${esc(item.name)}" placeholder="AWS Solutions Architect" />
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Issuing Organization</label>
            <input class="form-input rep-field" data-section="certifications" data-index="${i}" data-field="issuer" value="${esc(item.issuer)}" placeholder="Amazon Web Services" />
          </div>
          <div class="form-group">
            <label class="form-label">Year</label>
            <input class="form-input rep-field" data-section="certifications" data-index="${i}" data-field="year" value="${esc(item.year)}" placeholder="2023" />
          </div>
        </div>
      `)).join('')}
    </div>
    <button class="add-item-btn" id="add-certifications">+ Add Certification</button>
  `;
}

function renderAchievementsStep(data) {
  const items = data.achievements.length > 0 ? data.achievements : [{ title: '', description: '' }];
  if (data.achievements.length === 0) { data.achievements = items; updateSection('achievements', items); }
  return `
    <h2 class="form-step-title">Achievements</h2>
    <p class="form-step-desc">Highlight awards, publications, honors, or notable accomplishments.</p>
    <div id="achievements-items">
      ${items.map((item, i) => repeatableItem('achievements', i, `
        <div class="form-group">
          <label class="form-label">Achievement Title</label>
          <input class="form-input rep-field" data-section="achievements" data-index="${i}" data-field="title" value="${esc(item.title)}" placeholder="Dean's List Honoree" />
        </div>
        <div class="form-group">
          <label class="form-label">Description</label>
          <textarea class="form-textarea rep-field" data-section="achievements" data-index="${i}" data-field="description" placeholder="Describe the achievement...">${esc(item.description)}</textarea>
        </div>
      `)).join('')}
    </div>
    <button class="add-item-btn" id="add-achievements">+ Add Achievement</button>
  `;
}

// ===== Helpers =====

function repeatableItem(section, index, content) {
  return `
    <div class="repeatable-item" data-section="${section}" data-index="${index}">
      <div class="repeatable-item-header">
        <span class="repeatable-item-title">${section.charAt(0).toUpperCase() + section.slice(1)} #${index + 1}</span>
        <button class="remove-item-btn" data-section="${section}" data-index="${index}">✕ Remove</button>
      </div>
      ${content}
    </div>
  `;
}

function bindRepeatableEvents(step, data, container) {
  const sectionMap = { 1: 'education', 3: 'projects', 4: 'experience', 5: 'certifications', 6: 'achievements' };
  const section = sectionMap[step];
  const defaults = {
    education: { institution: '', degree: '', year: '', gpa: '' },
    projects: { title: '', description: '', tech: '', link: '' },
    experience: { company: '', role: '', dates: '', description: '', bullets: '' },
    certifications: { name: '', issuer: '', year: '' },
    achievements: { title: '', description: '' }
  };

  // Add button
  document.getElementById(`add-${section}`)?.addEventListener('click', () => {
    saveRepeatable(section, data);
    data[section].push({ ...defaults[section] });
    updateSection(section, data[section]);
    const app = document.getElementById('app');
    renderFormPage(app);
  });

  // Remove buttons
  container.querySelectorAll('.remove-item-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.index);
      saveRepeatable(section, data);
      if (data[section].length > 1) {
        data[section].splice(idx, 1);
        updateSection(section, data[section]);
        const app = document.getElementById('app');
        renderFormPage(app);
      }
    });
  });
}

function saveRepeatable(section, data) {
  const fields = document.querySelectorAll(`.rep-field[data-section="${section}"]`);
  fields.forEach(field => {
    const idx = parseInt(field.dataset.index);
    const key = field.dataset.field;
    if (data[section][idx]) {
      data[section][idx][key] = field.tagName === 'TEXTAREA' ? field.value : field.value;
    }
  });
  updateSection(section, data[section]);
}

function val(id) {
  const el = document.getElementById(id);
  return el ? (el.tagName === 'TEXTAREA' ? el.value : el.value) : '';
}

function esc(str) {
  if (!str) return '';
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
