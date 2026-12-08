/**
 * storage.js - safe wrapper around localStorage.
 * Every value is saved as JSON under a common prefix. If localStorage is
 * blocked or full, the methods fail quietly and return the fallback value.
 */
export default class AppStorage {
  /**
   * @param {string} prefix - added to every key
   */
  constructor(prefix = 'lwt:') {
    this.prefix = prefix;
  }

  /**
   * Reads a value.
   * @param {string} key
   * @param {*} fallback - returned when the key does not exist or is broken
   * @returns {*}
   */
  get(key, fallback = null) {
    try {
      const raw = localStorage.getItem(this.prefix + key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch (error) {
      return fallback;
    }
  }

  /**
   * Saves a value.
   * @param {string} key
   * @param {*} value
   * @returns {boolean} true when the value was saved
   */
  set(key, value) {
    try {
      localStorage.setItem(this.prefix + key, JSON.stringify(value));
      return true;
    } catch (error) {
      return false;
    }
  }

  /**
   * Removes a value.
   * @param {string} key
   */
  remove(key) {
    try {
      localStorage.removeItem(this.prefix + key);
    } catch (error) {
      // nothing to do: the value could not be removed
    }
  }
}
