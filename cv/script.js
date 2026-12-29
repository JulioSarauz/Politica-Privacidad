const root = document.documentElement;

const TEXTS = {
  en: { other: 'Español', dark: 'Dark', light: 'Light', pdf: 'Download ATS PDF', file: 'Julio_Sarauz_CV_EN.pdf' },
  es: { other: 'English', dark: 'Oscuro', light: 'Claro', pdf: 'Descargar PDF ATS', file: 'Julio_Sarauz_CV_ES.pdf' }
};

function readSetting(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function saveSetting(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Sin almacenamiento, el ajuste dura solo esta visita
  }
}

const urlLang = new URLSearchParams(location.search).get('lang');
const savedLang = urlLang || readSetting('cv-lang');
const prefersDark = matchMedia('(prefers-color-scheme: dark)').matches;

root.lang = savedLang === 'es' ? 'es' : 'en';
root.dataset.theme = readSetting('cv-theme') || (prefersDark ? 'dark' : 'light');

function refreshToolbar() {
  const texts = TEXTS[root.lang];
  const pdfLink = document.getElementById('btnPDF');
  document.getElementById('btnLang').textContent = texts.other;
  document.getElementById('btnTheme').textContent = root.dataset.theme === 'dark' ? texts.light : texts.dark;
  pdfLink.textContent = texts.pdf;
  pdfLink.href = `./../cv/${texts.file}`;
}

document.addEventListener('DOMContentLoaded', () => {
  refreshToolbar();

  document.getElementById('btnLang').addEventListener('click', () => {
    root.lang = root.lang === 'en' ? 'es' : 'en';
    saveSetting('cv-lang', root.lang);
    refreshToolbar();
  });

  document.getElementById('btnTheme').addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    saveSetting('cv-theme', root.dataset.theme);
    refreshToolbar();
  });
});
