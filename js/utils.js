/**
 * utils.js - small helpers shared by several modules.
 */
import { getLocale } from './i18n.js';

/**
 * Returns a local date as "YYYY-MM-DD".
 * @param {Date} [date] - date to format (today by default)
 * @returns {string}
 */
export function todayString(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Adds days to a "YYYY-MM-DD" date and returns the new date in the same format.
 * @param {string} dateString
 * @param {number} days
 * @returns {string}
 */
export function addDays(dateString, days) {
  const [year, month, day] = dateString.split('-').map(Number);
  return todayString(new Date(year, month - 1, day + days));
}

/**
 * Formats "YYYY-MM-DD" as a short, readable date (for example "Nov 24").
 * @param {string} dateString
 * @returns {string}
 */
export function formatDate(dateString) {
  const [year, month, day] = String(dateString).split('-').map(Number);
  if (!year || !month || !day) return '';
  return new Date(year, month - 1, day).toLocaleDateString(getLocale(), {
    month: 'short',
    day: 'numeric'
  });
}

/**
 * Returns a shuffled copy of a list (Fisher-Yates).
 * @param {Array} list
 * @returns {Array}
 */
export function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Creates a reasonably unique id for a saved word.
 * @returns {string}
 */
export function makeId() {
  return `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
}

/**
 * Delays a function until the user stops triggering it (used for search boxes).
 * @param {Function} callback
 * @param {number} wait - milliseconds
 * @returns {Function}
 */
export function debounce(callback, wait = 250) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => callback(...args), wait);
  };
}
