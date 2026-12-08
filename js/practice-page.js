/**
 * practice-page.js - controller of the Practice page (practice.html).
 * Flashcards with spaced repetition, session statistics and a daily streak.
 */
import { initPage, settings, vocabulary, progress } from './app.js';
import FlashcardSession from './flashcards.js';
import { languageName } from './languages.js';
import { fillSelect } from './ui.js';
import { t, tn } from './i18n.js';
import { bindStarterButtons } from './starter-deck.js';

/** Practice modes (the label is translated when the selector is filled). */
const MODES = [
  { value: 'due', labelKey: 'practice.modeDue' },
  { value: 'random', labelKey: 'practice.modeRandom' },
  { value: 'all', labelKey: 'practice.modeAll' }
];

class PracticePage {
  constructor() {
    this.session = null;
    this.backTimer = null;

    this.languageFilter = document.querySelector('#practice-language');
    this.listFilter = document.querySelector('#practice-list');
    this.modeSelect = document.querySelector('#practice-mode');

    this.cardArea = document.querySelector('#card-area');
    this.counter = document.querySelector('#card-counter');
    this.progressBar = document.querySelector('#progress-bar');
    this.progressFill = document.querySelector('#progress-fill');
    this.flashcard = document.querySelector('#flashcard');
    this.frontLabel = document.querySelector('#front-label');
    this.cardWord = document.querySelector('#card-word');
    this.cardBack = document.querySelector('#card-back');
    this.cardAnswer = document.querySelector('#card-answer');
    this.cardNote = document.querySelector('#card-note');
    this.revealButton = document.querySelector('#reveal-btn');
    this.gradeButtons = document.querySelector('#grade-actions');
    this.knownButton = document.querySelector('#known-btn');
    this.reviewButton = document.querySelector('#review-btn');
    this.hintButton = document.querySelector('#hint-btn');
    this.hintText = document.querySelector('#hint-text');

    this.statKnown = document.querySelector('#stat-known');
    this.statReview = document.querySelector('#stat-review');
    this.statRemaining = document.querySelector('#stat-remaining');
    this.streakText = document.querySelector('#streak-text');

    this.emptyState = document.querySelector('#empty-state');
    this.emptyMessage = document.querySelector('#empty-message');
    this.summary = document.querySelector('#summary');
    this.summaryText = document.querySelector('#summary-text');
    this.restartButton = document.querySelector('#restart-btn');
  }

  init() {
    initPage();
    this.fillFilters();
    this.renderStreak();
    bindStarterButtons(vocabulary, settings, () => {
      this.fillFilters();
      this.start();
    });

    [this.languageFilter, this.listFilter, this.modeSelect].forEach((select) =>
      select.addEventListener('change', () => this.start())
    );
    this.revealButton.addEventListener('click', () => this.reveal());
    this.knownButton.addEventListener('click', () => this.answer(true));
    this.reviewButton.addEventListener('click', () => this.answer(false));
    this.hintButton.addEventListener('click', () => this.showHint());
    this.restartButton.addEventListener('click', () => this.start());
    document.addEventListener('keydown', (event) => this.handleKey(event));

    this.start();
  }

  /** Filters start with the values of the "My Words" page (if there are any). */
  fillFilters() {
    const params = new URLSearchParams(window.location.search);
    const languages = vocabulary
      .getLanguages()
      .map((code) => ({ value: code, label: languageName(code) }));
    fillSelect(this.languageFilter, [{ value: 'all', label: t('words.allLanguages') }, ...languages], 'all');
    const wantedLanguage = params.get('language') || settings.learningLang;
    if (languages.some((item) => item.value === wantedLanguage)) {
      this.languageFilter.value = wantedLanguage;
    }

    const lists = vocabulary.getLists().map((name) => ({ value: name, label: name }));
    fillSelect(this.listFilter, [{ value: 'all', label: t('words.allLists') }, ...lists], params.get('list') || 'all');
    fillSelect(this.modeSelect, MODES.map(({ value, labelKey }) => ({ value, label: t(labelKey) })), MODES.some((m) => m.value === params.get('mode')) ? params.get('mode') : 'due');
  }

  /** Starts a new session with the selected filters. */
  start() {
    const words = vocabulary.getPracticeSet({
      language: this.languageFilter.value,
      list: this.listFilter.value,
      mode: this.modeSelect.value
    });
    this.session = new FlashcardSession(words);
    this.render();
  }

  /** Shows the right part of the page: a card, the summary or the empty message. */
  render() {
    const session = this.session;
    const hasCards = session.total > 0;

    this.cardArea.hidden = !hasCards || session.finished;
    this.summary.hidden = !(hasCards && session.finished);
    this.emptyState.hidden = hasCards;

    if (!hasCards) {
      this.emptyMessage.textContent =
        vocabulary.getWords().length === 0
          ? t('practice.emptyNoWords')
          : t('practice.emptyNoMatch');
    }
    if (hasCards && session.finished) {
      this.summaryText.textContent = tn('practice.summary', session.total, {
        total: session.total,
        known: session.known,
        review: session.review
      });
    }

    this.renderStats();
    if (hasCards && !session.finished) this.renderCard();
  }

  renderCard() {
    const session = this.session;
    const word = session.current;

    this.counter.textContent = t('practice.counter', { number: session.index + 1, total: session.total });
    this.progressFill.style.width = `${session.percent}%`;
    this.progressBar.setAttribute('aria-valuenow', String(session.percent));

    // the front changes at once; the back changes after the card turns,
    // so the answer is never visible while the card is turning back
    this.frontLabel.textContent = languageName(word.language);
    this.cardWord.textContent = word.word;
    this.cardWord.setAttribute('lang', word.language);
    this.flashcard.classList.remove('is-flipped');
    this.cardBack.setAttribute('aria-hidden', 'true');
    clearTimeout(this.backTimer);
    this.backTimer = setTimeout(() => {
      this.cardAnswer.textContent = word.translation;
      this.cardNote.textContent = word.note || '';
    }, 300);

    this.revealButton.hidden = false;
    this.gradeButtons.hidden = true;
    this.hintText.hidden = true;
    this.hintText.textContent = '';
    this.hintButton.disabled = false;
    this.revealButton.focus();
  }

  reveal() {
    if (!this.session || this.session.finished || this.session.revealed) return;
    this.session.reveal();
    clearTimeout(this.backTimer);
    const word = this.session.current;
    this.cardAnswer.textContent = word.translation;
    this.cardNote.textContent = word.note || '';
    this.flashcard.classList.add('is-flipped');
    this.cardBack.setAttribute('aria-hidden', 'false');
    this.revealButton.hidden = true;
    this.gradeButtons.hidden = false;
    this.knownButton.focus();
  }

  /**
   * Saves the answer (spaced repetition + streak) and moves to the next card.
   * @param {boolean} known
   */
  answer(known) {
    if (!this.session || !this.session.revealed) return;
    const word = this.session.answer(known);
    if (!word) return;
    vocabulary.recordReview(word.id, known);
    progress.recordReview();
    this.renderStreak();
    this.render();
  }

  /** The hint is an example sentence, a definition or the note of the word. */
  showHint() {
    const word = this.session && this.session.current;
    if (!word) return;
    const hint = word.example || word.definition || word.note;
    this.hintText.textContent = hint || t('practice.noHint');
    this.hintText.hidden = false;
  }

  renderStats() {
    this.statKnown.textContent = this.session.known;
    this.statReview.textContent = this.session.review;
    this.statRemaining.textContent = this.session.remaining;
  }

  renderStreak() {
    const streak = progress.getStreak();
    this.streakText.textContent = streak === 0 ? t('practice.streakNone') : tn('practice.streak', streak);
  }

  /** Keyboard: Space = show answer, K = I knew it, R = Review again. */
  handleKey(event) {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    if (['INPUT', 'SELECT', 'TEXTAREA'].includes(event.target.tagName)) return;
    const key = event.key.toLowerCase();
    // Space only works on the page itself: on a focused button it already clicks it
    if (key === ' ' && event.target === document.body) {
      event.preventDefault();
      this.reveal();
    } else if (key === 'k') this.answer(true);
    else if (key === 'r') this.answer(false);
  }
}

new PracticePage().init();
