/** Sammelt Tasten und Maus. Kennt keine Spielregeln. */
export class Controls {
  readonly keys = new Set<string>();
  readonly mouse = { left: false, right: false };
  /** Seit dem letzten Abruf gedrückt. */
  private pressed = new Set<string>();
  private dx = 0;
  private dy = 0;
  active = false;
  onUnlock: () => void = () => {};
  onLook: (dx: number, dy: number) => void = () => {};

  constructor(private readonly el: HTMLElement) {
    addEventListener('keydown', (e) => {
      if (!this.active && !['KeyQ', 'KeyP', 'Escape'].includes(e.code)) return;
      if (['Space', 'Tab'].includes(e.code)) e.preventDefault();
      if (!e.repeat) this.pressed.add(e.code);
      this.keys.add(e.code);
    });
    addEventListener('keyup', (e) => this.keys.delete(e.code));
    addEventListener('blur', () => this.release());
    el.addEventListener('contextmenu', (e) => e.preventDefault());
    el.addEventListener('mousedown', (e) => {
      if (!this.active) return;
      if (document.pointerLockElement !== el) this.lock();
      this.set(e.button, true);
      this.pressed.add(e.button === 0 ? 'Left' : 'Right');
    });
    addEventListener('mouseup', (e) => this.set(e.button, false));
    addEventListener('mousemove', (e) => {
      if (!this.active) return;
      this.dx += e.movementX;
      this.dy += e.movementY;
    });
    document.addEventListener('pointerlockchange', () => {
      if (document.pointerLockElement === null && this.active) this.onUnlock();
    });
  }

  private set(button: number, down: boolean) {
    if (button === 0) this.mouse.left = down;
    if (button === 2) this.mouse.right = down;
  }

  private lock() {
    // Der Browser lehnt kurz nach Esc ab. Dann klappt es beim nächsten Klick.
    try { void Promise.resolve(this.el.requestPointerLock()).catch(() => {}); } catch { /* siehe oben */ }
  }

  release() {
    this.keys.clear();
    this.mouse.left = this.mouse.right = false;
  }

  enable() { this.active = true; this.pressed.clear(); this.dx = this.dy = 0; this.lock(); }

  disable() {
    this.active = false;
    this.release();
    if (document.pointerLockElement) document.exitPointerLock();
  }

  hit(code: string) { return this.pressed.delete(code); }
  endFrame() { this.pressed.clear(); }

  look() {
    const d = { x: this.dx, y: this.dy };
    this.dx = this.dy = 0;
    return d;
  }
}
