// Shared by every game: the way back to the library.
// Uses the game's own <a data-library> link if it has one, otherwise adds a button in the corner.
(() => {
  const HOLD = 800;
  let link = document.querySelector('a[data-library]');
  if (!link) {
    link = document.createElement('a');
    link.href = 'index.html';
    link.textContent = 'Library';
    link.style.cssText = 'position:fixed;left:12px;top:12px;z-index:9999;padding:12px 16px;background:#fff1d0;color:#3d2016;font:600 16px/1.2 system-ui,sans-serif;text-decoration:none;border-radius:4px';
    document.body.append(link);
  }
  const note = document.createElement('div');
  note.textContent = document.documentElement.lang === 'ru' ? 'Держи ещё, чтобы выйти к играм' : 'Keep holding to go to the library';
  note.style.cssText = 'position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:9999;padding:10px 16px;background:#fff1d0;color:#3d2016;font:600 16px/1.3 system-ui,sans-serif;white-space:nowrap;pointer-events:none';
  note.hidden = true;
  document.body.append(note);

  let key = false, since = 0, gone = false;
  addEventListener('keydown', e => { if (e.code === 'KeyL' && !e.metaKey && !e.ctrlKey && !e.altKey) key = true; });
  addEventListener('keyup', e => { if (e.code === 'KeyL') key = false; });
  addEventListener('blur', () => { key = false; });
  addEventListener('pageshow', () => { gone = key = false; since = 0; note.hidden = true; });

  function select() {
    try {
      // Select is button 8 on a standard pad, 10 on the 8BitDo SN30 Pro's own layout
      return [...navigator.getGamepads()].some(p => p && p.connected && p.buttons[p.mapping === 'standard' ? 8 : 10]?.pressed);
    } catch (e) { return false; }
  }
  setInterval(() => {
    if (gone) return;
    const held = key || select(), now = performance.now();
    if (!held) since = 0;
    else if (!since) since = now;
    note.hidden = !held || now - since < 200;
    if (held && now - since >= HOLD) { gone = true; location.href = link.href; }
  }, 50);
})();
