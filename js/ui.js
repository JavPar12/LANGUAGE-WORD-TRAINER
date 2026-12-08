/**
 * ui.js - helpers to build and update the page safely.
 * Text that comes from an API is always added with textContent (never as HTML).
 */
import { t } from './i18n.js';

/**
 * Creates an element.
 * @param {string} tag
 * @param {object} [props] - class, text, onclick..., and any other attribute
 * @param {Array<Node|string>|Node|string} [children]
 * @returns {HTMLElement}
 */
export function el(tag, props = {}, children = []) {
  const node = document.createElement(tag);
  Object.entries(props).forEach(([key, value]) => {
    if (value === undefined || value === null || value === false) return;
    if (key === 'class') node.className = value;
    else if (key === 'text') node.textContent = value;
    else if (key.startsWith('on') && typeof value === 'function') {
      node.addEventListener(key.slice(2).toLowerCase(), value);
    } else node.setAttribute(key, value === true ? '' : value);
  });
  [].concat(children).forEach((child) => {
    if (child !== undefined && child !== null && child !== false) node.append(child);
  });
  return node;
}

/**
 * Removes everything inside an element.
 * @param {HTMLElement} node
 */
export function clear(node) {
  node.replaceChildren();
}

/**
 * Fills a <select> with options.
 * @param {HTMLSelectElement} select
 * @param {Array<{value: string, label: string}>} options
 * @param {string} selected - value to select
 */
export function fillSelect(select, options, selected) {
  clear(select);
  options.forEach(({ value, label }) => {
    select.append(el('option', { value, text: label }));
  });
  if (options.some((option) => option.value === selected)) select.value = selected;
}

/**
 * Shows a message in a container (success, error or info).
 * Errors use role="alert", so screen readers announce them at once.
 * @param {HTMLElement} container
 * @param {string} message
 * @param {'success'|'error'|'info'} [type]
 */
export function showMessage(container, message, type = 'info') {
  clear(container);
  if (!message) return;
  container.append(
    el('p', { class: `message message-${type}`, role: type === 'error' ? 'alert' : 'status' }, message)
  );
}

/**
 * Shows a loading indicator in a container.
 * @param {HTMLElement} container
 * @param {string} message
 */
export function showLoading(container, message = t('loading')) {
  clear(container);
  container.append(
    el('p', { class: 'loading', role: 'status' }, [
      el('span', { class: 'spinner', 'aria-hidden': 'true' }),
      message
    ])
  );
}
