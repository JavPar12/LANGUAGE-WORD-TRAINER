/**
 * words-page.js - controller of the My Words page (my-words.html).
 * Shows the saved words with search, filters, sorting, pagination and delete.
 */
import { initPage, settings, vocabulary } from './app.js';
import { languageName } from './languages.js';
import { debounce, formatDate } from './utils.js';
import { el, clear, fillSelect, showMessage } from './ui.js';
import { t, tn } from './i18n.js';
import { bindStarterButtons } from './starter-deck.js';

const PAGE_SIZE = 10;

class WordsPage {
  constructor() {
    this.page = 1;
    this.languageFilter = document.querySelector('#filter-language');
    this.listFilter = document.querySelector('#filter-list');
    this.searchInput = document.querySelector('#filter-text');
    this.sortSelect = document.querySelector('#filter-sort');
    this.tableWrap = document.querySelector('#table-wrap');
    this.tableBody = document.querySelector('#words-body');
    this.pagination = document.querySelector('#pagination');
    this.count = document.querySelector('#word-count');
    this.emptyState = document.querySelector('#empty-state');
    this.noMatches = document.querySelector('#no-matches');
    this.practiceLink = document.querySelector('#practice-link');
    this.status = document.querySelector('#status');
  }

  init() {
    initPage();
    this.fillFilters();
    bindStarterButtons(vocabulary, settings, () => {
      this.fillFilters();
      this.render();
    });

    const refresh = () => {
      this.page = 1;
      this.render();
    };
    this.languageFilter.addEventListener('change', refresh);
    this.listFilter.addEventListener('change', refresh);
    this.sortSelect.addEventListener('change', refresh);
    this.searchInput.addEventListener('input', debounce(refresh, 200));
    this.render();
  }

  /** Language and list filters only show what the user really has. */
  fillFilters() {
    const languages = vocabulary
      .getLanguages()
      .map((code) => ({ value: code, label: languageName(code) }));
    fillSelect(this.languageFilter, [{ value: 'all', label: t('words.allLanguages') }, ...languages], 'all');

    const lists = vocabulary.getLists().map((name) => ({ value: name, label: name }));
    fillSelect(this.listFilter, [{ value: 'all', label: t('words.allLists') }, ...lists], 'all');
  }

  currentFilters() {
    return {
      language: this.languageFilter.value,
      list: this.listFilter.value,
      text: this.searchInput.value,
      sort: this.sortSelect.value
    };
  }

  render() {
    const total = vocabulary.getWords().length;
    const filters = this.currentFilters();
    const words = vocabulary.query(filters);

    const pages = Math.max(1, Math.ceil(words.length / PAGE_SIZE));
    this.page = Math.min(this.page, pages);
    const visible = words.slice((this.page - 1) * PAGE_SIZE, this.page * PAGE_SIZE);

    this.count.textContent =
      words.length === total
        ? tn('words.count', total)
        : t('words.showing', { shown: words.length, total });
    this.emptyState.hidden = total !== 0;
    this.noMatches.hidden = total === 0 || words.length > 0;
    this.tableWrap.hidden = words.length === 0;
    this.practiceLink.hidden = words.length === 0;

    // "Practice these words" keeps the current filters
    const params = new URLSearchParams({ language: filters.language, list: filters.list });
    this.practiceLink.setAttribute('href', `practice.html?${params}`);

    clear(this.tableBody);
    visible.forEach((word) => this.tableBody.append(this.renderRow(word)));
    this.renderPagination(pages);
  }

  renderRow(word) {
    return el('tr', {}, [
      el('td', { 'data-label': t('words.colWord') }, [
        el('strong', { lang: word.language }, word.word),
        word.note ? el('small', { class: 'row-note' }, word.note) : null
      ]),
      el('td', { 'data-label': t('words.colTranslation') }, word.translation),
      el('td', { 'data-label': t('words.colLanguage') }, languageName(word.language)),
      el('td', { 'data-label': t('words.colList') }, word.list),
      el('td', { 'data-label': t('words.colSaved') }, formatDate(word.savedAt)),
      el('td', { class: 'actions', 'data-label': t('words.colActions') }, [
        el(
          'button',
          {
            type: 'button',
            class: 'btn btn-outline btn-small',
            'aria-label': t('words.deleteAria', { word: word.word }),
            onclick: () => this.deleteWord(word)
          },
          t('words.delete')
        )
      ])
    ]);
  }

  deleteWord(word) {
    if (!window.confirm(t('words.confirm', { word: word.word }))) return;
    vocabulary.deleteWord(word.id);
    this.fillFilters();
    this.render();
    showMessage(this.status, t('words.deleted', { word: word.word }), 'info');
  }

  renderPagination(pages) {
    clear(this.pagination);
    this.pagination.hidden = pages <= 1;
    if (pages <= 1) return;

    const goTo = (page) => {
      this.page = page;
      this.render();
    };
    this.pagination.append(
      el('button', { type: 'button', class: 'btn btn-outline btn-small', disabled: this.page === 1, onclick: () => goTo(this.page - 1) }, t('words.previous'))
    );
    for (let page = 1; page <= pages; page += 1) {
      this.pagination.append(
        el(
          'button',
          {
            type: 'button',
            class: `btn btn-small ${page === this.page ? '' : 'btn-outline'}`,
            'aria-label': t('words.page', { page }),
            'aria-current': page === this.page ? 'page' : false,
            onclick: () => goTo(page)
          },
          String(page)
        )
      );
    }
    this.pagination.append(
      el('button', { type: 'button', class: 'btn btn-outline btn-small', disabled: this.page === pages, onclick: () => goTo(this.page + 1) }, t('words.next'))
    );
  }
}

new WordsPage().init();
