/* Champa Night — deep indigo evening, a crescent moon, champa flowers, the couple framed like the moon */
window.TEMPLATE = {
  id: "champa",
  themes: [
    { id: "indigo", label: "ខៀវរាត្រី", bg: "#10163a", fg: "#e5c584" },
    { id: "dusk", label: "ស្វាយព្រលប់", bg: "#241634", fg: "#ecc58f" }
  ],
  openMs: [200, 1000],

  defs: `
    <symbol id="cp-flower" viewBox="0 0 40 40">
      <g fill="currentColor">
        <path id="cp-p" d="M20 20C13 17 11 7 17 3c6-3 11 3 9 8-1 4-4 7-6 9z" />
        <use href="#cp-p" transform="rotate(72 20 20)" /><use href="#cp-p" transform="rotate(144 20 20)" />
        <use href="#cp-p" transform="rotate(216 20 20)" /><use href="#cp-p" transform="rotate(288 20 20)" />
      </g>
      <circle cx="20" cy="20" r="4.2" style="fill: var(--cp-heart)" />
    </symbol>
    <symbol id="cp-orn" viewBox="0 0 160 30">
      <g fill="none" stroke="currentColor" stroke-linecap="round">
        <path stroke-width=".9" d="M10 15H58M102 15H150" /><path stroke-width=".6" d="M30 19H54M106 19H130" opacity=".6" />
      </g>
      <g fill="currentColor"><circle cx="7" cy="15" r="1.6" /><circle cx="153" cy="15" r="1.6" />
        <ellipse cx="62" cy="15" rx="3.2" ry="1.6" /><ellipse cx="98" cy="15" rx="3.2" ry="1.6" /></g>
      <use href="#cp-flower" x="67" y="2" width="26" height="26" style="color: var(--cp-petal)" />
    </symbol>`,

  head: (key, eyebrow) => `
    <svg class="cp-orn" viewBox="0 0 160 30" aria-hidden="true"><use href="#cp-orn" /></svg>
    <h2 class="sec-title t-moul" data-i18n="${key}"></h2>
    <p class="eyebrow">${eyebrow || ""}</p>`,

  cover: (D, H) => {
    const stars = [[12, 14, 2], [26, 30, 1.5], [78, 12, 1.5], [88, 34, 2], [8, 52, 1.5], [92, 60, 1.5], [18, 78, 2], [70, 86, 1.5], [52, 6, 1.2], [36, 92, 1.2]]
      .map(([x, y, s], i) => `<i class="cp-star" style="left:${x}%;top:${y}%;width:${s}px;height:${s}px;animation-delay:${i * .7}s"></i>`).join("");
    return `
    <div id="gate" role="dialog" aria-modal="true" aria-label="Wedding invitation cover">
      <img class="cp-bg" data-photo="${H.esc(D.coverBg || D.cover)}" data-fallback="${H.esc(D.cover)}" alt="" />
      <div class="cp-sky" aria-hidden="true"><i class="cp-moon"></i>${stars}</div>
      <div id="petals" aria-hidden="true"></div>
      <div class="cv-body">
        <h1 class="cv-in cv-title t-moul" style="--d:.15s" data-i18n="cover_title"></h1>
        <div class="cv-in cv-photo" style="--d:.3s">
          <svg class="cp-ring" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="49" fill="none" stroke="currentColor" stroke-width=".5" stroke-dasharray="1 2.6" /><circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" stroke-width=".35" opacity=".6" /></svg>
          <img data-photo="${H.esc(D.cover)}" alt="" />
          <svg class="cp-tie" viewBox="0 0 40 40" aria-hidden="true"><use href="#cp-flower" /></svg>
        </div>
        <p class="cv-in cv-names" style="--d:.5s">${H.names()}</p>
        <p class="cv-in cv-date" style="--d:.65s">${H.esc(D.dateShort)}</p>
        <svg class="cv-in cp-orn" style="--d:.75s" viewBox="0 0 160 30" aria-hidden="true"><use href="#cp-orn" /></svg>
        ${H.guest("t-body")}
        <div class="cv-in" style="--d:1.3s">
          <button id="btnOpen" type="button" onclick="openGate()" class="btn open-btn"><svg viewBox="0 0 40 40" aria-hidden="true"><use href="#cp-flower" /></svg><span data-i18n="open"></span></button>
        </div>
      </div>
    </div>`;
  }
};
