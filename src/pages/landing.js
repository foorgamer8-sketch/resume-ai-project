// ===== Landing Page =====
import { navigate } from '../router.js';

export function renderLanding(app) {
  app.innerHTML = `
    <div class="landing page-enter">
      <!-- Hero -->
      <section class="hero" id="hero-section">
        <div class="hero-grid"></div>
        <div class="hero-content">
          <div class="hero-badge animate-fade-in-down">
            <span>✨</span> AI-Powered Resume Builder
          </div>
          <h1 class="animate-fade-in-up delay-1">
            Build Your <span class="gradient-text">Perfect Resume</span><br/>in Minutes
          </h1>
          <p class="animate-fade-in-up delay-2">
            Fill out a simple form, choose a template, and download a professional resume — plus get a personal portfolio page, all powered by AI suggestions.
          </p>
          <div class="hero-buttons animate-fade-in-up delay-3">
            <button class="btn btn-primary" id="cta-get-started">
              🚀 Get Started — It's Free
            </button>
            <a href="#features" class="btn btn-secondary">
              Learn More ↓
            </a>
          </div>
        </div>
      </section>

      <!-- Features -->
      <section class="features container" id="features">
        <div class="features-header">
          <h2 class="section-title gradient-text">Everything You Need</h2>
          <p class="section-subtitle" style="margin: 0 auto;">Create professional resumes and portfolios effortlessly with our intelligent builder.</p>
        </div>
        <div class="features-grid">
          <div class="feature-card glass-card hover-lift animate-fade-in-up delay-1">
            <div class="feature-icon">📝</div>
            <h3>Simple Form Input</h3>
            <p>Enter your details in plain English through our guided step-by-step form. No formatting needed — we handle everything.</p>
          </div>
          <div class="feature-card glass-card hover-lift animate-fade-in-up delay-2">
            <div class="feature-icon">🎨</div>
            <h3>Multiple Templates</h3>
            <p>Choose from professional templates — Classic, Modern, or Minimal. Switch between them instantly to find your perfect look.</p>
          </div>
          <div class="feature-card glass-card hover-lift animate-fade-in-up delay-3">
            <div class="feature-icon">📄</div>
            <h3>PDF Download</h3>
            <p>Generate a pixel-perfect PDF resume with one click. Ready to send to employers or upload to job portals.</p>
          </div>
          <div class="feature-card glass-card hover-lift animate-fade-in-up delay-4">
            <div class="feature-icon">🌐</div>
            <h3>Portfolio Generator</h3>
            <p>Automatically create a stunning personal portfolio website from the same information. Showcase your work beautifully.</p>
          </div>
          <div class="feature-card glass-card hover-lift animate-fade-in-up delay-5">
            <div class="feature-icon">✨</div>
            <h3>AI Suggestions</h3>
            <p>Get intelligent suggestions to improve your resume content. Our AI analyzes your input and recommends enhancements.</p>
          </div>
          <div class="feature-card glass-card hover-lift animate-fade-in-up delay-6">
            <div class="feature-icon">📱</div>
            <h3>Mobile Friendly</h3>
            <p>Build your resume on any device. Our responsive design works flawlessly on desktop, tablet, and mobile.</p>
          </div>
        </div>
      </section>

      <!-- How It Works -->
      <section class="how-it-works" id="how-it-works">
        <div class="container">
          <div class="how-it-works-header">
            <h2 class="section-title gradient-text">How It Works</h2>
            <p class="section-subtitle" style="margin: 0 auto;">Four simple steps to your professional resume and portfolio.</p>
          </div>
          <div class="steps-row">
            <div class="step-item animate-fade-in-up delay-1">
              <div class="step-number">1</div>
              <h4>Fill the Form</h4>
              <p>Enter your details — education, skills, experience, projects — through our guided wizard.</p>
            </div>
            <div class="step-item animate-fade-in-up delay-2">
              <div class="step-number">2</div>
              <h4>Get AI Tips</h4>
              <p>Receive smart suggestions to strengthen your resume content and stand out.</p>
            </div>
            <div class="step-item animate-fade-in-up delay-3">
              <div class="step-number">3</div>
              <h4>Choose Template</h4>
              <p>Pick from our professional templates and preview your resume in real time.</p>
            </div>
            <div class="step-item animate-fade-in-up delay-4">
              <div class="step-number">4</div>
              <h4>Download & Share</h4>
              <p>Download your PDF resume and generate your personal portfolio page.</p>
            </div>
          </div>
        </div>
      </section>

      <!-- CTA -->
      <section class="cta-section container">
        <div class="cta-card glass-card">
          <h2>Ready to Build Your <span class="gradient-text">Dream Resume</span>?</h2>
          <p>Join thousands of professionals who've created stunning resumes in minutes.</p>
          <button class="btn btn-primary" id="cta-bottom">🚀 Start Building Now</button>
        </div>
      </section>
    </div>
  `;

  // Event listeners
  document.getElementById('cta-get-started')?.addEventListener('click', () => navigate('/form'));
  document.getElementById('cta-bottom')?.addEventListener('click', () => navigate('/form'));
}
