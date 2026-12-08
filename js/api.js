/**
 * api.js - the two external data sources of the app.
 *
 *  1. MyMemory Translation API  (https://mymemory.translated.net/doc/spec.php)
 *     -> translations, match quality and alternative translations.
 *  2. Wiktionary REST API       (https://en.wiktionary.org/api/rest_v1/)
 *     -> part of speech, definitions and example sentences.
 *  3. Free Dictionary API       (https://dictionaryapi.dev/) - backup of Wiktionary.
 *     If Wiktionary fails or has no entry, the definitions come from here.
 */
import { t } from './i18n.js';

const MYMEMORY_URL = 'https://api.mymemory.translated.net/get';
const WIKTIONARY_URL = 'https://en.wiktionary.org/api/rest_v1/page/definition';
const WIKTIONARY_PAGE_URL = 'https://en.wiktionary.org/wiki/';
const FREE_DICTIONARY_URL = 'https://api.dictionaryapi.dev/api/v2/entries';
const REQUEST_TIMEOUT = 10000; // milliseconds
const MAX_TEXT_LENGTH = 200;

/** Error with a message that is safe to show to the user. */
export class ApiError extends Error {
  /**
   * @param {string} message
   * @param {number} [status] - HTTP status when there is one
   */
  constructor(message, status = 0) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

/**
 * fetch() with a time limit and clear error messages.
 * @param {string} url
 * @returns {Promise<Response>}
 */
async function fetchWithTimeout(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT);
  try {
    return await fetch(url, { signal: controller.signal });
  } catch (error) {
    if (error.name === 'AbortError') {
      throw new ApiError(t('err.timeout'));
    }
    throw new ApiError(t('err.connection'));
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Removes the HTML tags of a text (Wiktionary sends its definitions as HTML).
 * DOMParser does not run scripts, so this is safe.
 * @param {string} html
 * @returns {string}
 */
function stripHtml(html) {
  const doc = new DOMParser().parseFromString(String(html || ''), 'text/html');
  return (doc.body.textContent || '').replace(/\s+/g, ' ').trim();
}

/** Translations with the MyMemory API. */
export class TranslationApi {
  /**
   * Translates a word or phrase.
   * @param {string} text
   * @param {string} source - language code of the text (for example "es")
   * @param {string} target - language code of the translation (for example "pt-BR")
   * @returns {Promise<{original: string, translation: string, quality: (number|null),
   *   alternatives: Array<{text: string, quality: (number|null), usageCount: number, subject: string}>}>}
   */
  async translate(text, source, target) {
    const clean = String(text || '').trim();
    if (!clean) throw new ApiError(t('err.typeFirst'));
    if (clean.length > MAX_TEXT_LENGTH) {
      throw new ApiError(t('err.tooLong', { max: MAX_TEXT_LENGTH }));
    }
    if (source === target) throw new ApiError(t('err.sameLanguage'));

    const url = `${MYMEMORY_URL}?q=${encodeURIComponent(clean)}&langpair=${encodeURIComponent(
      `${source}|${target}`
    )}`;
    const response = await fetchWithTimeout(url);
    if (!response.ok) {
      throw new ApiError(t('err.service'), response.status);
    }

    let data;
    try {
      data = await response.json();
    } catch (error) {
      throw new ApiError(t('err.unexpected'));
    }
    return this.parse(data, clean);
  }

  /**
   * Turns the JSON of MyMemory into the data the app needs.
   * @param {object} data - JSON answer of the API
   * @param {string} original - the text that was translated
   * @returns {object}
   */
  parse(data, original) {
    const status = Number(data?.responseStatus);
    if (status && status !== 200) {
      throw new ApiError(
        status === 429
          ? t('err.quota')
          : t('err.noTranslation'),
        status
      );
    }

    const translation = String(data?.responseData?.translatedText || '').trim();
    if (!translation) throw new ApiError(t('err.noTranslation'));

    const match = Number(data.responseData.match);
    const quality = Number.isFinite(match) ? Math.round(match * 100) : null;

    // other translations of the same text, without repeating the main one
    // ("Obrigado" and "Obrigado." count as the same translation)
    const sameText = (text) => text.toLowerCase().replace(/[\s.,;:!?]+$/g, '');
    const seen = new Set([sameText(translation)]);
    const alternatives = [];
    (Array.isArray(data.matches) ? data.matches : []).forEach((item) => {
      const text = String(item?.translation || '').trim();
      if (!text || seen.has(sameText(text)) || alternatives.length >= 3) return;
      seen.add(sameText(text));
      const itemQuality = Number(item.quality);
      alternatives.push({
        text,
        quality: Number.isFinite(itemQuality) && itemQuality > 0 ? itemQuality : null,
        usageCount: Number(item['usage-count']) || 0,
        subject: item.subject && item.subject !== 'All' ? String(item.subject) : ''
      });
    });

    return { original, translation, quality, alternatives };
  }
}

/** Dictionary data with the Wiktionary REST API. */
export class DictionaryApi {
  /**
   * Looks a word up in Wiktionary.
   * @param {string} term - word in the language that is being learned
   * @param {string} languageCode - Wiktionary language code (for example "pt")
   * @returns {Promise<{found: boolean, pageUrl: string,
   *   entries: Array<{partOfSpeech: string, definitions: Array<{text: string, example: string}>}>}>}
   */
  async lookup(term, languageCode) {
    const clean = String(term || '').trim();
    const pageUrl = `${WIKTIONARY_PAGE_URL}${encodeURIComponent(clean)}`;
    const empty = { found: false, pageUrl, entries: [] };

    // Wiktionary has pages for words and short expressions only
    if (!clean || clean.split(/\s+/).length > 4) return empty;

    // pages are case sensitive: "Obrigado" may only exist as "obrigado"
    const candidates = [...new Set([clean.toLowerCase(), clean])];
    for (const candidate of candidates) {
      const response = await fetchWithTimeout(`${WIKTIONARY_URL}/${encodeURIComponent(candidate)}`);
      if (response.status === 404) continue;
      if (!response.ok) {
        throw new ApiError(t('err.dictionary'), response.status);
      }
      const entries = this.parse(await response.json(), languageCode);
      if (entries.length > 0) return { found: true, pageUrl, entries };
    }
    return empty;
  }

  /**
   * Keeps the entries of one language and cleans their text.
   * @param {object} data - JSON answer of the API (grouped by language code)
   * @param {string} languageCode
   * @returns {Array<object>}
   */
  parse(data, languageCode) {
    const raw = data?.[languageCode];
    if (!Array.isArray(raw)) return [];

    return raw
      .slice(0, 3)
      .map((entry) => ({
        partOfSpeech: String(entry.partOfSpeech || '').trim(),
        definitions: (Array.isArray(entry.definitions) ? entry.definitions : [])
          .slice(0, 3)
          .map((item) => ({
            text: stripHtml(item.definition),
            example: stripHtml(item.parsedExamples?.[0]?.example || item.examples?.[0] || '')
          }))
          .filter((item) => item.text)
      }))
      .filter((entry) => entry.definitions.length > 0);
  }
}

/** Backup dictionary: Free Dictionary API (definitions are written in the studied language). */
export class FreeDictionaryApi {
  /**
   * @param {string} term - word in the language that is being learned
   * @param {string} languageCode - language code of the API (for example "pt-BR")
   * @returns {Promise<Array<{partOfSpeech: string, definitions: Array<{text: string, example: string}>}>>}
   *   an empty list when the word has no entry
   */
  async lookup(term, languageCode) {
    const clean = String(term || '').trim().toLowerCase();
    if (!clean || clean.split(/\s+/).length > 2) return [];

    const response = await fetchWithTimeout(
      `${FREE_DICTIONARY_URL}/${encodeURIComponent(languageCode)}/${encodeURIComponent(clean)}`
    );
    if (response.status === 404) return [];
    if (!response.ok) {
      throw new ApiError(t('err.backup'), response.status);
    }
    return this.parse(await response.json());
  }

  /**
   * @param {Array<object>} data - JSON answer of the API
   * @returns {Array<object>}
   */
  parse(data) {
    if (!Array.isArray(data)) return [];
    return data
      .flatMap((entry) => (Array.isArray(entry.meanings) ? entry.meanings : []))
      .slice(0, 3)
      .map((meaning) => ({
        partOfSpeech: String(meaning.partOfSpeech || '').trim(),
        definitions: (Array.isArray(meaning.definitions) ? meaning.definitions : [])
          .slice(0, 3)
          .map((item) => ({
            text: String(item.definition || '').trim(),
            example: String(item.example || '').trim()
          }))
          .filter((item) => item.text)
      }))
      .filter((entry) => entry.definitions.length > 0);
  }
}

/**
 * Dictionary used by the app: Wiktionary first, and the Free Dictionary API as a
 * backup when Wiktionary fails or has no entry for the word.
 */
export class DictionaryService {
  constructor() {
    this.wiktionary = new DictionaryApi();
    this.backup = new FreeDictionaryApi();
  }

  /**
   * @param {string} term - word in the language that is being learned
   * @param {{code: string, wiktionaryCode: string}} language - language of the word
   * @returns {Promise<{found: boolean, pageUrl: string, source: string, sourceUrl: string,
   *   entries: Array<object>}>}
   */
  async lookup(term, language) {
    let primary = null;
    let primaryError = null;
    try {
      primary = await this.wiktionary.lookup(term, language.wiktionaryCode);
    } catch (error) {
      primaryError = error;
    }

    if (primary && primary.found) {
      return { ...primary, source: 'Wiktionary', sourceUrl: primary.pageUrl };
    }

    // Wiktionary failed or has nothing: try the backup dictionary
    try {
      const entries = await this.backup.lookup(term, language.code);
      if (entries.length > 0) {
        return {
          found: true,
          pageUrl: `${WIKTIONARY_PAGE_URL}${encodeURIComponent(String(term).trim())}`,
          source: 'Free Dictionary API',
          sourceUrl: 'https://dictionaryapi.dev/',
          entries
        };
      }
    } catch (error) {
      if (primaryError) throw primaryError; // both dictionaries failed
    }

    if (primaryError) throw primaryError;
    return { ...primary, source: 'Wiktionary', sourceUrl: primary.pageUrl };
  }
}
