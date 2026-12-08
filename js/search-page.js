/**
 * search-page.js - controller of the Search page (index.html).
 * The user types a word, sees its translation (MyMemory) and its dictionary
 * data (Wiktionary), and can save the word to one of their lists.
 */
import { initPage, settings, storage, vocabulary, progress } from './app.js';
import { TranslationApi, DictionaryService, ApiError } from './api.js';
import { LEARNING_LANGUAGES, SOURCE_LANGUAGES, findLanguage, languageName } from './languages.js';
import { el, clear, fillSelect, showMessage, showLoading } from './ui.js';
import { t } from './i18n.js';
import { bindStarterButtons } from './starter-deck.js';

const MAX_RECENT = 8;
const MAX_CACHE = 100;
const NEW_LIST_VALUE = '__new__';

class SearchPage {
  constructor() {
    this.translator = new TranslationApi();
    this.dictionary = new DictionaryService();
    this.requestId = 0; // used to ignore the answer of an old search
    this.current = null; // data of the word that is on the screen

    this.form = document.querySelector('#search-form');
    this.input = document.querySelector('#query');
    this.sourceSelect = document.querySelector('#source-lang');
    this.targetSelect = document.querySelector('#target-lang');
    this.status = document.querySelector('#status');
    this.recentSection = document.querySelector('#recent-section');
    this.recentList = document.querySelector('#recent-list');
    this.resultCard = document.querySelector('#result-card');
    this.originalText = document.querySelector('#original-text');
    this.translatedText = document.querySelector('#translated-text');
    this.qualityPill = document.querySelector('#quality-pill');
    this.qualityNote = document.querySelector('#quality-note');
    this.alternatives = document.querySelector('#alternatives');
    this.dictionaryBox = document.querySelector('#dictionary');
    this.savePanel = document.querySelector('#save-panel');
    this.saveForm = document.querySelector('#save-form');
    this.listSelect = document.querySelector('#list-select');
    this.newListField = document.querySelector('#new-list-field');
    this.newListInput = document.querySelector('#new-list');
    this.noteInput = document.querySelector('#note');
    this.saveMessage = document.querySelector('#save-message');
    this.statWords = document.querySelector('#stat-words');
    this.statLanguages = document.querySelector('#stat-languages');
    this.statReviewed = document.querySelector('#stat-reviewed');
  }

  /** Fills the selectors and connects the events. */
  init() {
    initPage();
    this.fillLanguageSelects();
    this.renderListOptions();
    this.renderRecent();
    this.renderProgress();
    bindStarterButtons(vocabulary, settings, () => {
      this.renderListOptions();
      this.renderProgress();
    });

    this.form.addEventListener('submit', (event) => {
      event.preventDefault();
      this.search(this.input.value, this.sourceSelect.value, this.targetSelect.value);
    });
    this.sourceSelect.addEventListener('change', () =>
      settings.update({ sourceLang: this.sourceSelect.value })
    );
    this.targetSelect.addEventListener('change', () =>
      settings.update({ learningLang: this.targetSelect.value })
    );
    document.addEventListener('lwt:settingschange', (event) => {
      this.sourceSelect.value = event.detail.sourceLang;
      this.targetSelect.value = event.detail.learningLang;
    });

    this.listSelect.addEventListener('change', () => this.toggleNewList());
    this.saveForm.addEventListener('submit', (event) => {
      event.preventDefault();
      this.saveWord();
    });
  }

  fillLanguageSelects() {
    const toOptions = (list) => list.map(({ code }) => ({ value: code, label: languageName(code) }));
    fillSelect(this.sourceSelect, toOptions(SOURCE_LANGUAGES), settings.sourceLang);
    fillSelect(this.targetSelect, toOptions(LEARNING_LANGUAGES), settings.learningLang);
  }

  /**
   * Translates the text and then looks the translation up in the dictionary.
   * @param {string} text
   * @param {string} source - language code of the text
   * @param {string} target - language code of the translation
   */
  async search(text, source, target) {
    const requestId = (this.requestId += 1);
    this.resultCard.hidden = true;
    this.savePanel.hidden = true;
    showLoading(this.status, t('search.translating'));

    let result;
    try {
      result = await this.translateWithCache(text, source, target);
    } catch (error) {
      if (requestId !== this.requestId) return;
      showMessage(
        this.status,
        error instanceof ApiError ? error.message : t('search.error'),
        'error'
      );
      return;
    }
    if (requestId !== this.requestId) return;

    clear(this.status);
    this.current = { ...result, source, target, entries: [] };
    this.renderTranslation(result, source, target);
    this.addRecent(result.original, source, target);
    this.renderListOptions();
    this.resultCard.hidden = false;
    this.savePanel.hidden = false;
    showMessage(this.saveMessage, '');

    await this.loadDictionary(result.translation, target, requestId);
  }

  /**
   * Repeated searches are answered from localStorage, which saves the daily
   * limit of the free translation service.
   */
  async translateWithCache(text, source, target) {
    const key = `${source}|${target}|${String(text).trim().toLowerCase()}`;
    const cache = storage.get('translation-cache', {}) || {};
    if (cache[key]) return cache[key];

    const result = await this.translator.translate(text, source, target);
    cache[key] = result;
    const keys = Object.keys(cache);
    if (keys.length > MAX_CACHE) delete cache[keys[0]]; // forget the oldest one
    storage.set('translation-cache', cache);
    return result;
  }

  /** Shows the dictionary data of the translated word. */
  async loadDictionary(term, target, requestId) {
    showLoading(this.dictionaryBox, t('dict.loading'));
    try {
      const data = await this.dictionary.lookup(term, findLanguage(target));
      if (requestId !== this.requestId) return;
      this.current.entries = data.entries;
      this.renderDictionary(data);
    } catch (error) {
      if (requestId !== this.requestId) return;
      // the translation still works without the dictionary
      clear(this.dictionaryBox);
      this.dictionaryBox.append(
        el('p', { class: 'muted' }, t('dict.unavailable'))
      );
    }
  }

  renderTranslation(result, source, target) {
    this.originalText.textContent = result.original;
    this.originalText.setAttribute('lang', source);
    this.translatedText.textContent = result.translation;
    this.translatedText.setAttribute('lang', target);

    this.qualityPill.hidden = result.quality === null;
    if (result.quality !== null) this.qualityPill.textContent = t('result.quality', { quality: result.quality });
    this.qualityNote.hidden = !(result.quality !== null && result.quality < 50);

    clear(this.alternatives);
    if (result.alternatives.length > 0) {
      this.alternatives.append(
        el('h3', { class: 'label' }, t('result.others')),
        el(
          'ul',
          { class: 'plain-list' },
          result.alternatives.map((alt) => {
            const details = [];
            if (alt.quality) details.push(t('result.qualityShort', { quality: alt.quality }));
            if (alt.usageCount) details.push(t('result.usedTimes', { count: alt.usageCount }));
            if (alt.subject) details.push(alt.subject);
            return el('li', {}, [
              el('span', { lang: target }, alt.text),
              details.length ? el('small', { class: 'muted' }, ` (${details.join(', ')})`) : null
            ]);
          })
        )
      );
    }
  }

  renderDictionary(data) {
    clear(this.dictionaryBox);
    if (!data.found) {
      this.dictionaryBox.append(
        el('p', { class: 'muted' }, t('dict.none')),
        this.wiktionaryLink(data.pageUrl, t('dict.try'))
      );
      return;
    }

    data.entries.forEach((entry) => {
      this.dictionaryBox.append(
        el('h4', { class: 'part-of-speech' }, entry.partOfSpeech || t('dict.meaning')),
        el(
          'ol',
          { class: 'definitions' },
          entry.definitions.map((item) =>
            el('li', {}, [
              item.text,
              item.example ? el('p', { class: 'example' }, t('dict.example', { text: item.example })) : null
            ])
          )
        )
      );
    });
    this.dictionaryBox.append(
      el('p', { class: 'muted small' }, [
        t('dict.from'),
        this.wiktionaryLink(data.sourceUrl, data.source),
        data.source === 'Wiktionary' ? ' (CC BY-SA 4.0).' : '.'
      ])
    );
  }

  wiktionaryLink(url, text) {
    return el('a', { href: url, target: '_blank', rel: 'noopener noreferrer' }, text);
  }

  /** Saves the word that is on the screen in the chosen list. */
  saveWord() {
    if (!this.current) return;

    let listName = this.listSelect.value;
    if (listName === NEW_LIST_VALUE) {
      listName = this.newListInput.value.trim();
      if (!listName) {
        showMessage(this.saveMessage, t('save.needName'), 'error');
        this.newListInput.focus();
        return;
      }
    }

    const firstEntry = this.current.entries[0];
    const firstDefinition = firstEntry ? firstEntry.definitions[0] : null;
    const { word, duplicate } = vocabulary.addWord({
      word: this.current.translation,
      translation: this.current.original,
      language: this.current.target,
      sourceLanguage: this.current.source,
      list: listName,
      note: this.noteInput.value,
      partOfSpeech: firstEntry ? firstEntry.partOfSpeech : '',
      definition: firstDefinition ? firstDefinition.text : '',
      example: firstDefinition ? firstDefinition.example : ''
    });

    showMessage(
      this.saveMessage,
      duplicate
        ? t('save.duplicate', { word: word.word, list: word.list })
        : t('save.saved', { word: word.word, list: word.list }),
      duplicate ? 'info' : 'success'
    );
    this.noteInput.value = '';
    this.newListInput.value = '';
    this.renderListOptions(word.list);
    this.renderProgress();
  }

  /** Lists in the "Add to list" selector (plus the option to create one). */
  renderListOptions(selected) {
    const keep = selected || this.listSelect.value;
    const options = vocabulary.getLists().map((name) => ({ value: name, label: name }));
    options.push({ value: NEW_LIST_VALUE, label: t('save.newList') });
    fillSelect(this.listSelect, options, keep);
    this.toggleNewList();
  }

  toggleNewList() {
    this.newListField.hidden = this.listSelect.value !== NEW_LIST_VALUE;
  }

  /** Recent searches are saved in localStorage (most recent first). */
  addRecent(text, source, target) {
    const saved = storage.get('recent', []);
    const recent = (Array.isArray(saved) ? saved : []).filter(
      (item) => !(item.text.toLowerCase() === text.toLowerCase() && item.source === source && item.target === target)
    );
    recent.unshift({ text, source, target });
    storage.set('recent', recent.slice(0, MAX_RECENT));
    this.renderRecent();
  }

  renderRecent() {
    const saved = storage.get('recent', []);
    const recent = Array.isArray(saved) ? saved : [];
    this.recentSection.hidden = recent.length === 0;
    clear(this.recentList);
    recent.forEach((item) => {
      this.recentList.append(
        el('li', {}, [
          el(
            'button',
            {
              type: 'button',
              class: 'chip',
              title: t('save.chipTitle', { from: languageName(item.source), to: languageName(item.target) }),
              onclick: () => {
                this.input.value = item.text;
                settings.update({ sourceLang: item.source, learningLang: item.target });
                this.search(item.text, item.source, item.target);
              }
            },
            item.text
          )
        ])
      );
    });
  }

  renderProgress() {
    this.statWords.textContent = vocabulary.getWords().length;
    this.statLanguages.textContent = vocabulary.getLanguages().length;
    this.statReviewed.textContent = progress.getReviewedToday();
  }
}

new SearchPage().init();
