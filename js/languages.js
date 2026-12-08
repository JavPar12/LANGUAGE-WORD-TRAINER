/**
 * languages.js - language configuration.
 *
 * To add a new language to the app, add one more object to LEARNING_LANGUAGES
 * (or SOURCE_LANGUAGES). No other file needs to change:
 *   code           -> language code used by the MyMemory translation API
 *   name           -> English name (the shown name is translated: key "lang.<code>" in i18n.js)
 *   wiktionaryCode -> language code used in the Wiktionary dictionary data
 */
import { t } from './i18n.js';

/** Languages the user can study (the "Learning" selector). */
export const LEARNING_LANGUAGES = [
  { code: 'pt-BR', name: 'Portuguese (BR)', wiktionaryCode: 'pt' },
  { code: 'fr', name: 'French', wiktionaryCode: 'fr' },
  { code: 'it', name: 'Italian', wiktionaryCode: 'it' },
  { code: 'de', name: 'German', wiktionaryCode: 'de' }
];

/** Languages the user already speaks (the "From" selector). */
export const SOURCE_LANGUAGES = [
  { code: 'es', name: 'Spanish', wiktionaryCode: 'es' },
  { code: 'en', name: 'English', wiktionaryCode: 'en' }
];

/**
 * Finds a language by its code in both lists.
 * @param {string} code
 * @returns {{code: string, name: string, wiktionaryCode: string}|undefined}
 */
export function findLanguage(code) {
  return [...LEARNING_LANGUAGES, ...SOURCE_LANGUAGES].find(
    (language) => language.code === code
  );
}

/**
 * Returns the readable name of a language code (or the code itself).
 * @param {string} code
 * @returns {string}
 */
export function languageName(code) {
  const language = findLanguage(code);
  if (!language) return code;
  const key = `lang.${code}`;
  const translated = t(key);
  return translated === key ? language.name : translated;
}
