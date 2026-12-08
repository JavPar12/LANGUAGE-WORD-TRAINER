/**
 * progress.js - practice streak and number of cards reviewed today.
 */
import { addDays, todayString } from './utils.js';

export default class ProgressTracker {
  /**
   * @param {import('./storage.js').default} storage
   */
  constructor(storage) {
    this.storage = storage;
  }

  /** @returns {{streak: number, lastDate: string, reviewedDate: string, reviewedCount: number}} */
  read() {
    const saved = this.storage.get('progress', {}) || {};
    return {
      streak: Number(saved.streak) || 0,
      lastDate: saved.lastDate || '',
      reviewedDate: saved.reviewedDate || '',
      reviewedCount: Number(saved.reviewedCount) || 0
    };
  }

  /**
   * Number of consecutive days with practice. It goes back to 0 when the user
   * skipped a whole day.
   * @returns {number}
   */
  getStreak() {
    const { streak, lastDate } = this.read();
    const today = todayString();
    if (lastDate === today || lastDate === addDays(today, -1)) return streak;
    return 0;
  }

  /** @returns {number} cards reviewed today */
  getReviewedToday() {
    const { reviewedDate, reviewedCount } = this.read();
    return reviewedDate === todayString() ? reviewedCount : 0;
  }

  /** Call it every time the user reviews a card. */
  recordReview() {
    const data = this.read();
    const today = todayString();

    if (data.lastDate !== today) {
      const yesterday = addDays(today, -1);
      data.streak = data.lastDate === yesterday ? data.streak + 1 : 1;
      data.lastDate = today;
    }
    data.reviewedCount = data.reviewedDate === today ? data.reviewedCount + 1 : 1;
    data.reviewedDate = today;
    this.storage.set('progress', data);
  }
}
