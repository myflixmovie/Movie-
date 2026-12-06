/* NETPRIME - basic browser interaction protection
   This discourages casual copying/inspection only; it is not real code security. */
(() => {
  'use strict';

  const isEditable = (target) => Boolean(target && target.closest(
    'input, textarea, select, [contenteditable="true"], [contenteditable=""]'
  ));

  // Disable the browser context menu (right-click / long-press menu).
  document.addEventListener('contextmenu', (event) => {
    if (!isEditable(event.target)) event.preventDefault();
  });

  // Prevent selecting page text and double-click text selection.
  document.addEventListener('selectstart', (event) => {
    if (!isEditable(event.target)) event.preventDefault();
  });
  document.addEventListener('dblclick', (event) => {
    if (!isEditable(event.target)) event.preventDefault();
  });

  // Discourage dragging images and other page elements.
  document.addEventListener('dragstart', (event) => {
    if (!isEditable(event.target)) event.preventDefault();
  });

  // Block common copy/cut shortcuts and common browser inspection/source shortcuts.
  document.addEventListener('keydown', (event) => {
    if (isEditable(event.target)) return;

    const key = (event.key || '').toLowerCase();
    const ctrlOrMeta = event.ctrlKey || event.metaKey;
    const blocked =
      key === 'f12' ||
      (ctrlOrMeta && event.shiftKey && ['i', 'j', 'c'].includes(key)) ||
      (ctrlOrMeta && ['u', 's', 'c', 'x'].includes(key));

    if (blocked) {
      event.preventDefault();
      event.stopPropagation();
    }
  }, true);

  // Block copy/cut events outside editable controls.
  document.addEventListener('copy', (event) => {
    if (!isEditable(event.target)) event.preventDefault();
  });
  document.addEventListener('cut', (event) => {
    if (!isEditable(event.target)) event.preventDefault();
  });
})();
