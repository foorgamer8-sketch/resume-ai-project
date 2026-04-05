// ===== Stepper Component =====

const steps = [
  { label: 'Personal', icon: '👤' },
  { label: 'Education', icon: '🎓' },
  { label: 'Skills', icon: '⚡' },
  { label: 'Projects', icon: '🚀' },
  { label: 'Experience', icon: '💼' },
  { label: 'Certifications', icon: '📜' },
  { label: 'Achievements', icon: '🏆' }
];

export function renderStepper(currentStep) {
  const wrap = document.createElement('div');
  wrap.className = 'stepper';
  wrap.id = 'form-stepper';

  wrap.innerHTML = steps.map((step, i) => `
    <div class="stepper-step ${i < currentStep ? 'completed' : ''} ${i === currentStep ? 'active' : ''}" data-step="${i}">
      <div class="stepper-circle">${i < currentStep ? '✓' : step.icon}</div>
      <span class="stepper-label">${step.label}</span>
    </div>
    ${i < steps.length - 1 ? '<div class="stepper-line ' + (i < currentStep ? 'completed' : '') + '"></div>' : ''}
  `).join('');

  return wrap;
}

export function getStepCount() { return steps.length; }
export function getStepLabel(i) { return steps[i]?.label || ''; }
