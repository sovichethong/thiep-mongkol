/* Jasmine Modern — full-photo cover, clean editorial layout, thin lines */
window.TEMPLATE = {
  id: "minimal",
  themes: [
    { id: "ivory", label: "ស", bg: "#f7f5f0", fg: "#1f1d1a" },
    { id: "noir", label: "ខ្មៅ", bg: "#151412", fg: "#efe9dd" }
  ],
  openMs: [150, 1000],

  head: (key, eyebrow) => `
    <p class="eyebrow">${eyebrow || ""}</p>
    <h2 class="sec-title" data-i18n="${key}"></h2>
    <span class="rule" aria-hidden="true"></span>`,

  cover: (D, H) => `
    <div id="gate" role="dialog" aria-modal="true" aria-label="Wedding invitation cover">
      <img class="cv-bg" data-photo="${H.esc(D.coverBg || D.cover)}" data-fallback="${H.esc(D.cover)}" alt="" />
      <div class="cv-shade"></div>
      <div id="petals" aria-hidden="true"></div>
      <div class="cv-body">
        <p class="cv-in cv-title" style="--d:.2s" data-i18n="cover_title"></p>
        <h1 class="cv-in cv-names" style="--d:.4s">${H.esc(D.names.groom)}<br><em>&amp;</em> ${H.esc(D.names.bride)}</h1>
        <p class="cv-in cv-date" style="--d:.6s">${H.esc(D.dateShort)}</p>
        <div class="cv-guest">${H.guest("")}</div>
        <div class="cv-in" style="--d:1.2s">
          <button id="btnOpen" type="button" onclick="openGate()" class="btn open-btn"><span data-i18n="open"></span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
          </button>
        </div>
      </div>
    </div>`
};
