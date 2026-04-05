// ===== State Management (localStorage) =====

const STORAGE_KEY = 'ai_resume_builder_data';

const defaultData = {
  personal: { name: '', email: '', phone: '', location: '', website: '', summary: '' },
  education: [],
  skills: [],
  projects: [],
  experience: [],
  certifications: [],
  achievements: [],
  selectedTemplate: 'modern'
};

export function getResumeData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...defaultData };
    return { ...defaultData, ...JSON.parse(raw) };
  } catch {
    return { ...defaultData };
  }
}

export function setResumeData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function updateSection(section, value) {
  const data = getResumeData();
  data[section] = value;
  setResumeData(data);
  return data;
}

export function clearResumeData() {
  localStorage.removeItem(STORAGE_KEY);
  return { ...defaultData };
}
