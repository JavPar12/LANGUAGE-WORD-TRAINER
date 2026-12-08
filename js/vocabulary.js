/**
 * vocabulary.js - saved words and custom lists.
 *
 * Each saved word looks like this:
 *   { id, word, translation, language, sourceLanguage, list, note,
 *     partOfSpeech, definition, example, savedAt, box, dueDate }
 *
 * "box" and "dueDate" implement a simple spaced-repetition system (Leitner
 * boxes): the better a word is known, the later it comes back for review.
 */
import { addDays, makeId, shuffle, todayString } from './utils.js';

/** Days until the next review for boxes 1 to 5. */
const REVIEW_INTERVALS = [0, 1, 3, 7, 14];
const MAX_BOX = REVIEW_INTERVALS.length;
const DEFAULT_LIST = 'General';

export default class VocabularyStore {
  /**
   * @param {import('./storage.js').default} storage
   */
  constructor(storage) {
    this.storage = storage;
  }

  /** @returns {Array<object>} every saved word */
  getWords() {
    const words = this.storage.get('words', []);
    return Array.isArray(words) ? words.filter(Boolean) : [];
  }

  /** @param {Array<object>} words */
  saveWords(words) {
    this.storage.set('words', words);
  }

  /** @returns {string[]} names of every list (the default list is always there) */
  getLists() {
    const stored = this.storage.get('lists', []);
    const names = new Set([DEFAULT_LIST, ...(Array.isArray(stored) ? stored : [])]);
    this.getWords().forEach((word) => names.add(word.list));
    return [...names].filter(Boolean);
  }

  /**
   * Creates a list when it does not exist yet.
   * @param {string} name
   * @returns {string} the name of the (new or existing) list
   */
  addList(name) {
    const clean = String(name || '').trim().slice(0, 30) || DEFAULT_LIST;
    const existing = this.getLists().find(
      (list) => list.toLowerCase() === clean.toLowerCase()
    );
    if (existing) return existing;
    const stored = this.storage.get('lists', []);
    this.storage.set('lists', [...(Array.isArray(stored) ? stored : []), clean]);
    return clean;
  }

  /**
   * Saves a word. A word that already exists in the same list is not repeated.
   * @param {object} data - word, translation, language, sourceLanguage, list, ...
   * @returns {{word: object, duplicate: boolean}}
   */
  addWord(data) {
    const list = this.addList(data.list);
    const words = this.getWords();
    const duplicate = words.find(
      (item) =>
        item.language === data.language &&
        item.list === list &&
        item.word.toLowerCase() === data.word.toLowerCase()
    );
    if (duplicate) return { word: duplicate, duplicate: true };

    const word = {
      id: makeId(),
      word: data.word,
      translation: data.translation,
      language: data.language,
      sourceLanguage: data.sourceLanguage,
      list,
      note: String(data.note || '').trim().slice(0, 120),
      partOfSpeech: data.partOfSpeech || '',
      definition: data.definition || '',
      example: data.example || '',
      savedAt: todayString(),
      box: 1,
      dueDate: todayString()
    };
    this.saveWords([...words, word]);
    return { word, duplicate: false };
  }

  /**
   * Saves many words with one write to localStorage (used by the starter deck).
   * Words that already exist in the same list are skipped.
   * @param {Array<object>} items - same data as addWord()
   * @returns {number} how many words were really added
   */
  addWords(items) {
    const words = this.getWords();
    const seen = new Set(
      words.map((item) => `${item.language}|${item.list}|${item.word.toLowerCase()}`)
    );
    let added = 0;
    items.forEach((data) => {
      const list = this.addList(data.list);
      const key = `${data.language}|${list}|${data.word.toLowerCase()}`;
      if (seen.has(key)) return;
      seen.add(key);
      words.push({
        id: makeId(),
        word: data.word,
        translation: data.translation,
        language: data.language,
        sourceLanguage: data.sourceLanguage,
        list,
        note: '',
        partOfSpeech: '',
        definition: '',
        example: '',
        savedAt: todayString(),
        box: 1,
        dueDate: todayString()
      });
      added += 1;
    });
    if (added > 0) this.saveWords(words);
    return added;
  }

  /** @param {string} id */
  deleteWord(id) {
    this.saveWords(this.getWords().filter((word) => word.id !== id));
  }

  /** @returns {string[]} codes of the languages that have saved words */
  getLanguages() {
    return [...new Set(this.getWords().map((word) => word.language))];
  }

  /**
   * Filters and sorts the saved words.
   * @param {{language?: string, list?: string, text?: string, sort?: string}} options
   * @returns {Array<object>}
   */
  query({ language = 'all', list = 'all', text = '', sort = 'newest' } = {}) {
    const search = text.trim().toLowerCase();
    const indexed = this.getWords().map((word, index) => ({ word, index }));

    const result = indexed.filter(({ word }) => {
      if (language !== 'all' && word.language !== language) return false;
      if (list !== 'all' && word.list !== list) return false;
      if (!search) return true;
      return [word.word, word.translation, word.note]
        .join(' ')
        .toLowerCase()
        .includes(search);
    });

    const byWord = (a, b) => a.word.word.localeCompare(b.word.word);
    if (sort === 'oldest') result.sort((a, b) => a.index - b.index);
    else if (sort === 'az') result.sort(byWord);
    else if (sort === 'za') result.sort((a, b) => byWord(b, a));
    else result.sort((a, b) => b.index - a.index); // newest first

    return result.map(({ word }) => word);
  }

  /**
   * Builds the list of words for a practice session.
   * @param {{language?: string, list?: string, mode?: string}} options
   *   mode "due": words whose review date has arrived (hardest first)
   *   mode "random": every word, shuffled
   *   mode "all": every word, in the order they were saved
   * @returns {Array<object>}
   */
  getPracticeSet({ language = 'all', list = 'all', mode = 'due' } = {}) {
    const words = this.query({ language, list, sort: 'oldest' });
    if (mode === 'random') return shuffle(words);
    if (mode === 'all') return words;
    const today = todayString();
    return words
      .filter((word) => word.dueDate <= today)
      .sort((a, b) => a.box - b.box);
  }

  /**
   * Updates the spaced-repetition data after a review.
   * @param {string} id
   * @param {boolean} known - true when the user knew the word
   */
  recordReview(id, known) {
    const words = this.getWords();
    const word = words.find((item) => item.id === id);
    if (!word) return;
    word.box = known ? Math.min(MAX_BOX, (Number(word.box) || 1) + 1) : 1;
    word.dueDate = addDays(todayString(), REVIEW_INTERVALS[word.box - 1]);
    this.saveWords(words);
  }
}
