(() => {
  const dialog = document.querySelector('#try-dialog');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  const close = dialog.querySelector('.try-close');
  let opener = null;
  function loadPreview() {
    const frame = dialog.querySelector('iframe[data-preview]');
    if (frame && !frame.hasAttribute('src')) frame.src = frame.dataset.preview;
    const area = dialog.querySelector('.try-association');
    const original = document.querySelector('main .assoc-product-preview');
    if (area && original && !area.firstChild) {
      const copy = original.cloneNode(true);
      const ids = new Map();
      copy.querySelectorAll('[id]').forEach(el => { const old = el.id; el.id = 'preview-' + old; ids.set(old, el.id); });
      copy.querySelectorAll('*').forEach(el => {
        for (const a of [...el.attributes]) {
          const v = a.value.replace(/url\(#([^)]*)\)/g, (match, id) => ids.has(id) ? 'url(#' + ids.get(id) + ')' : match);
          if (v !== a.value) el.setAttribute(a.name, v);
        }
      });
      area.append(copy);
    }
  }
  document.querySelectorAll('[data-open-modal]').forEach(a => a.addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey || dialog.open) return;
    loadPreview();
    dialog.showModal(); e.preventDefault(); opener = a;
    document.documentElement.classList.add('preview-open');
    close.focus({ preventScroll: true });
  }));
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
  dialog.querySelectorAll('[data-close-modal]').forEach(a => a.addEventListener('click', () => { opener = null; dialog.close(); }));
  dialog.addEventListener('close', () => {
    document.documentElement.classList.remove('preview-open');
    if (opener?.isConnected) opener.focus({ preventScroll: true });
    opener = null;
  });
})();
