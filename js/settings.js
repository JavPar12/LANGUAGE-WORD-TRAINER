/**
 * settings.js - the language the user is learning, the language they speak and the
 * language of the interface.
 */
import { LEARNING_LANGUAGES, SOURCE_LANGUAGES } from './languages.js';
import { UI_LANGUAGES, getUiLang } from './i18n.js';

const DEFAULTS = { learningLang: 'pt-BR', sourceLang: 'es' };

export default class Settings {
  /**
   * @param {import('./storage.js').default} storage
   */
  constructor(storage) {
    this.storage = storage;
  }

  /** Reads the saved settings and replaces anything invalid with the defaults. */
  read() {
    const saved = this.storage.get('settings', {}) || {};
    const learningOk = LEARNING_LANGUAGES.some((l) => l.code === saved.learningLang);
    const sourceOk = SOURCE_LANGUAGES.some((l) => l.code === saved.sourceLang);
    return {
      learningLang: learningOk ? saved.learningLang : DEFAULTS.learningLang,
      sourceLang: sourceOk ? saved.sourceLang : DEFAULTS.sourceLang,
      uiLang: UI_LANGUAGES.some((l) => l.code === saved.uiLang) ? saved.uiLang : getUiLang()
    };
  }

  get learningLang() {
    return this.read().learningLang;
  }

  get sourceLang() {
    return this.read().sourceLang;
  }

  get uiLang() {
    return this.read().uiLang;
  }

  /**
   * Saves changes and tells the rest of the page (header and forms stay in sync).
   * @param X changes
   */
  update(changes) {
    const settings = { ...this.read(), ...changes };
    this.storage.set('settings', settings);
    document.dispatchEvent(new CustomEvent('lwt:settingschange', { detail: settings }));
  }
}
