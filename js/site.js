/* Live demos load only when a visitor asks for them, then shrink to fit the page like a small monitor. */
(function () {
  const touch = matchMedia("(max-width: 1100px), (pointer: coarse)"); /* phones and tablets get the demo's own touch layout, not a shrunken one */
  const $$ = (s, r) => [...(r || document).querySelectorAll(s)];

  function fit(box) {
    const w = box.clientWidth, f = box.querySelector("iframe"), want = +box.dataset.w || 0;
    const desk = want && !touch.matches && w > 620, scale = desk ? Math.min(1, w / want) : 1;
    const h = desk ? Math.round((+box.dataset.h || 800) * scale) : Math.max(+box.dataset.mh || 640, w > 620 ? 820 : 0);
    box.style.height = h + "px";
    if (f) { f.style.width = w / scale + "px"; f.style.height = h / scale + "px"; f.style.transform = scale === 1 ? "none" : `scale(${scale})`; }
  }
  function start(box, src) {
    let f = box.querySelector("iframe");
    if (!f) { f = document.createElement("iframe"); f.title = box.dataset.title; $$(".poster, .go", box).forEach((x) => x.remove()); box.append(f); }
    if (src) box.dataset.src = src;
    f.src = box.dataset.src;
    fit(box);
    const full = document.querySelector(`[data-full="${box.id}"]`); if (full) full.href = box.dataset.src;
  }
  const boxes = $$(".demo");
  boxes.forEach(fit);
  addEventListener("resize", () => boxes.forEach(fit));
  $$("[data-start]").forEach((b) => b.addEventListener("click", () => b.dataset.start.split(" ").forEach((id) => { const box = document.getElementById(id); if (box) start(box); })));
  $$(".tabs[data-for]").forEach((t) => t.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    $$("button", t).forEach((x) => x.setAttribute("aria-pressed", x === b));
    start(document.getElementById(t.dataset.for), b.dataset.src);
    const n = document.getElementById(t.dataset.for + "-note"); if (n) n.textContent = b.dataset.note;
  }));

  /* copy the phone number */
  $$("[data-copy]").forEach((b) => b.addEventListener("click", async () => {
    const was = b.textContent;
    try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = "Number copied"; } catch { b.textContent = b.dataset.copy; }
    setTimeout(() => (b.textContent = was), 2500);
  }));

  /* search the questions */
  const find = document.getElementById("find");
  if (find) {
    const none = document.getElementById("none");
    find.addEventListener("input", () => {
      const words = find.value.toLowerCase().split(/\s+/).filter(Boolean); let hits = 0;
      $$(".topic").forEach((t) => {
        let any = false;
        $$("details", t).forEach((d) => { const ok = words.every((w) => d.textContent.toLowerCase().includes(w)); d.hidden = !ok; d.open = ok && words.length > 0 && find.value.length > 2; if (ok) { any = true; hits++; } });
        t.hidden = !any;
      });
      none.hidden = hits > 0;
    });
  }
})();
