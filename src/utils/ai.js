// ===== AI Suggestion Logic (Simulated) =====

const suggestionRules = [
  {
    check: (data) => !data.personal.summary || data.personal.summary.length < 50,
    suggestion: 'Your professional summary is too short. A strong summary should be 2-3 sentences highlighting your key strengths, years of experience, and career focus.',
    field: 'personal.summary',
    generate: (data) => {
      const name = data.personal.name || 'a professional';
      const skills = data.skills.slice(0, 3).join(', ');
      const exp = data.experience.length;
      return `Results-driven ${skills ? skills + ' specialist' : 'professional'} with ${exp > 0 ? exp + '+ years of' : 'demonstrated'} experience. Passionate about delivering high-quality solutions and continuously learning new technologies.`;
    }
  },
  {
    check: (data) => data.skills.length < 5,
    suggestion: 'Consider adding more skills. Most competitive resumes list 8-15 relevant skills. Include both technical and soft skills.',
    field: 'skills',
    generate: () => null
  },
  {
    check: (data) => data.experience.some(exp => !exp.bullets || exp.bullets.length < 2),
    suggestion: 'Add more bullet points to your work experience. Each role should have 3-5 accomplishments, ideally with quantifiable metrics (e.g., "Increased sales by 25%").',
    field: 'experience',
    generate: () => null
  },
  {
    check: (data) => data.projects.length === 0,
    suggestion: 'Adding projects significantly strengthens your resume, especially for technical roles. Include personal projects, open-source contributions, or academic work.',
    field: 'projects',
    generate: () => null
  },
  {
    check: (data) => data.education.some(edu => !edu.gpa),
    suggestion: 'Consider adding your GPA if it\'s above 3.0/4.0. Academic achievements can set you apart, especially for early-career professionals.',
    field: 'education',
    generate: () => null
  },
  {
    check: (data) => data.certifications.length === 0,
    suggestion: 'Certifications can boost credibility. Consider adding any relevant certifications, online courses, or professional development programs you\'ve completed.',
    field: 'certifications',
    generate: () => null
  },
  {
    check: (data) => data.achievements.length === 0,
    suggestion: 'Highlighting achievements shows your impact. Add awards, publications, speaking engagements, or any notable accomplishments.',
    field: 'achievements',
    generate: () => null
  },
  {
    check: (data) => !data.personal.website,
    suggestion: 'Adding a personal website or LinkedIn URL makes your resume more credible. Generate a portfolio page from this tool and link it!',
    field: 'personal.website',
    generate: () => null
  },
  {
    check: (data) => data.experience.length > 0 && data.experience.some(exp => exp.description && exp.description.length > 300),
    suggestion: 'Some of your job descriptions are quite long. Consider being more concise — use bullet points with action verbs and quantifiable results.',
    field: 'experience',
    generate: () => null
  },
  {
    check: (data) => data.personal.name && !data.personal.name.includes(' '),
    suggestion: 'Consider using your full name (first + last) on your resume for a more professional appearance.',
    field: 'personal.name',
    generate: () => null
  }
];

export function getSuggestions(data) {
  return suggestionRules
    .filter(rule => rule.check(data))
    .map(rule => ({
      text: rule.suggestion,
      field: rule.field,
      autoFix: rule.generate ? rule.generate(data) : null
    }));
}

export function getRandomTip() {
  const tips = [
    'Use action verbs like "Built", "Led", "Designed", "Optimized" to start bullet points.',
    'Tailor your resume for each job application by matching keywords from the job description.',
    'Keep your resume to 1-2 pages. Recruiters spend an average of 7 seconds on the first scan.',
    'Use consistent formatting — same font sizes, bullet styles, and spacing throughout.',
    'Quantify your achievements whenever possible: numbers, percentages, and dollar amounts stand out.',
    'Place your most impressive and relevant experience near the top of each section.',
    'Remove outdated skills or technologies that are no longer relevant to your target role.',
    'Use a professional email address — avoid nicknames or numbers if possible.'
  ];
  return tips[Math.floor(Math.random() * tips.length)];
}
