// Some mobile browsers still expose horizontal overscroll at the document edge.
// Only claim a deliberate single-finger horizontal pan; let the browser handle
// up/down scrolling, tapping, long presses, and multi-touch gestures.
(() => {
  if (!matchMedia('(any-pointer: coarse)').matches) return;
  let gesture = null;
  const clear = () => { gesture = null; };
  document.addEventListener('touchstart', event => {
    const touch = event.touches.length === 1 ? event.touches[0] : null;
    gesture = touch ? { id: touch.identifier, x: touch.clientX, y: touch.clientY, axis: null } : null;
  }, { passive: true });
  document.addEventListener('touchmove', event => {
    if (!gesture) return;
    const touch = event.touches.length === 1 ? event.touches[0] : null;
    if (!touch || touch.identifier !== gesture.id) { clear(); return; }
    if (!gesture.axis) {
      const x = Math.abs(touch.clientX - gesture.x);
      const y = Math.abs(touch.clientY - gesture.y);
      if (Math.max(x, y) < 8) return;
      gesture.axis = x > y * 1.25 ? 'x' : 'y';
    }
    if (gesture.axis === 'x' && event.cancelable) event.preventDefault();
  }, { passive: false });
  document.addEventListener('touchend', clear, { passive: true });
  document.addEventListener('touchcancel', clear, { passive: true });
})();
