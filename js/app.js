/**
 * app.js - objects shared by every page and the code that sets up the header
 * and footer (language selectors, translated texts and current year).
 */
import AppStorage from './storage.js';
import Settings from './settings.js';
import VocabularyStore from './vocabulary.js';
import ProgressTracker from './progress.js';
import { LEARNING_LANGUAGES, languageName } from './languages.js';
import { UI_LANGUAGES, applyTranslations } from './i18n.js';
import { fillSelect } from './ui.js';

export const storage = new AppStorage();
export const settings = new Settings(storage);
export const vocabulary = new VocabularyStore(storage);
export const progress = new ProgressTracker(storage);

/** Prepares the parts that every page has in common. */
export function initPage() {
  applyTranslations();

  const uiSelect = document.querySelector('#ui-language-select');
  if (uiSelect) {
    const options = UI_LANGUAGES.map(({ code, name }) => ({ value: code, label: name }));
    fillSelect(uiSelect, options, settings.uiLang);
    uiSelect.addEventListener('change', () => {
      settings.update({ uiLang: uiSelect.value });
      window.location.reload(); // every text of the page is drawn again in the new language
    });
  }

  const select = document.querySelector('#language-select');
  if (select) {
    const options = LEARNING_LANGUAGES.map(({ code }) => ({ value: code, label: languageName(code) }));
    fillSelect(select, options, settings.learningLang);
    select.addEventListener('change', () => settings.update({ learningLang: select.value }));
    // keep the header in sync when another selector changes the language
    document.addEventListener('lwt:settingschange', (event) => {
      select.value = event.detail.learningLang;
    });
  }

  const year = document.querySelector('#year');
  if (year) year.textContent = new Date().getFullYear();
}
