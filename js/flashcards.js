/**
 * flashcards.js - one practice session with flashcards.
 */
export default class FlashcardSession {
  /**
   * @param {Array<object>} words - the words to practice
   */
  constructor(words) {
    this.words = words;
    this.index = 0;
    this.known = 0;
    this.review = 0;
    this.revealed = false;
  }

  /** @returns {number} how many cards the session has */
  get total() {
    return this.words.length;
  }

  /** @returns {boolean} true when every card has been answered */
  get finished() {
    return this.index >= this.words.length;
  }

  /** @returns {object|null} the word of the current card */
  get current() {
    return this.finished ? null : this.words[this.index];
  }

  /** @returns {number} cards that have not been answered yet */
  get remaining() {
    return Math.max(0, this.total - this.index);
  }

  /** @returns {number} 0 to 100 */
  get percent() {
    return this.total === 0 ? 0 : Math.round((this.index / this.total) * 100);
  }

  /** Shows the answer of the current card. */
  reveal() {
    if (!this.finished) this.revealed = true;
  }

  /**
   * Marks the current card and moves to the next one.
   * @param {boolean} known - true for "I knew it", false for "Review again"
   * @returns {object|null} the word that was answered
   */
  answer(known) {
    if (this.finished) return null;
    const word = this.current;
    if (known) this.known += 1;
    else this.review += 1;
    this.index += 1;
    this.revealed = false;
    return word;
  }
}
