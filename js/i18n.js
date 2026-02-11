// ===== i18n.js — Language Management System =====

let currentLang = localStorage.getItem('tezz-lang') || 'id';

/**
 * Get current language
 * @returns {'id'|'en'}
 */
export function getLang() {
  return currentLang;
}

/**
 * Set language and dispatch event
 * @param {'id'|'en'} lang
 */
export function setLang(lang) {
  currentLang = lang;
  localStorage.setItem('tezz-lang', lang);
  document.documentElement.lang = lang;
  window.dispatchEvent(new CustomEvent('langChange', { detail: { lang } }));
}

/**
 * Get translated text from a translations object
 * @param {Object} translations - { id: string, en: string }
 * @returns {string}
 */
export function t(translations) {
  return translations[currentLang] || translations['id'] || '';
}

/**
 * Initialize language from localStorage
 */
export function initLang() {
  const saved = localStorage.getItem('tezz-lang');
  if (saved && (saved === 'id' || saved === 'en')) {
    currentLang = saved;
  }
  document.documentElement.lang = currentLang;
}
