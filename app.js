(() => {
  // src/lib/dom.ts
  function scoped(selector) {
    const root = document.querySelector(selector);
    if (!root) return void 0;
    return {
      root,
      el: (inner) => {
        const node = root.querySelector(inner);
        if (!node) throw new Error(`Missing ${inner} inside ${selector}`);
        return node;
      },
    };
  }

  // src/tools/screen-resolution/tools/screen-resolution/Tool.astro
  var scope = scoped("[data-resolution]");
  if (scope) {
    const { el } = scope;
    const size = (w, h) => Math.round(w) + " \xD7 " + Math.round(h);
    const gcd = (a, b) => (b ? gcd(b, a % b) : a);
    const read = () => {
      const { width, height } = window.screen;
      const ratio = window.devicePixelRatio;
      const divisor = gcd(width, height) || 1;
      el("[data-screen]").textContent = size(width, height);
      el("[data-viewport]").textContent = size(innerWidth, innerHeight);
      el("[data-ratio]").textContent = String(Number(ratio.toFixed(3)));
      el("[data-estimate]").textContent = size(width * ratio, height * ratio);
      el("[data-aspect]").textContent =
        width / divisor + ":" + height / divisor;
    };
    read();
    window.addEventListener("resize", read);
    window.addEventListener("focus", read);
    screen.orientation?.addEventListener("change", read);
  }
})();
