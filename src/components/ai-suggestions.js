// ===== AI Suggestions Panel Component =====
import { getSuggestions, getRandomTip } from '../utils/ai.js';
import { getResumeData, updateSection } from '../store.js';

export function renderAISuggestionsPanel(onApply) {
  const panel = document.createElement('div');
  panel.className = 'ai-panel glass-card';
  panel.id = 'ai-suggestions-panel';

  refreshSuggestions(panel, onApply);
  return panel;
}

function refreshSuggestions(panel, onApply) {
  const data = getResumeData();
  const suggestions = getSuggestions(data);
  const tip = getRandomTip();

  panel.innerHTML = `
    <div class="ai-panel-header">
      <div class="ai-panel-title">
        <span class="ai-icon">✨</span>
        <h3>AI Suggestions</h3>
      </div>
      <button class="btn btn-ghost ai-regenerate" id="ai-regenerate-btn" title="Get new suggestions">🔄 Refresh</button>
    </div>
    <div class="ai-tip">
      <div class="ai-tip-label">💡 Pro Tip</div>
      <p>${tip}</p>
    </div>
    <div class="ai-suggestions-list">
      ${suggestions.length === 0 ? `
        <div class="ai-perfect">
          <span class="ai-perfect-icon">🎉</span>
          <p>Your resume is looking great! No suggestions at this time.</p>
        </div>
      ` : suggestions.map((s, i) => `
        <div class="ai-suggestion-item animate-fade-in-up delay-${i + 1}">
          <p class="ai-suggestion-text">${s.text}</p>
          ${s.autoFix ? `<button class="btn btn-secondary ai-apply-btn" data-index="${i}">✨ Apply Suggestion</button>` : ''}
        </div>
      `).join('')}
    </div>
  `;

  // Bind events
  setTimeout(() => {
    const regenBtn = document.getElementById('ai-regenerate-btn');
    if (regenBtn) {
      regenBtn.addEventListener('click', () => refreshSuggestions(panel, onApply));
    }

    panel.querySelectorAll('.ai-apply-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.index);
        const suggestion = suggestions[idx];
        if (suggestion && suggestion.autoFix) {
          // Apply the auto-fix
          const parts = suggestion.field.split('.');
          if (parts.length === 2) {
            const data = getResumeData();
            data[parts[0]][parts[1]] = suggestion.autoFix;
            updateSection(parts[0], data[parts[0]]);
          }
          btn.textContent = '✅ Applied!';
          btn.disabled = true;
          if (onApply) onApply();
        }
      });
    });
  }, 0);
}
