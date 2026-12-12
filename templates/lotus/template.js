/* Lotus Paper — soft cream paper, photos in Khmer temple arches, falling blossoms */
window.TEMPLATE = {
  id: "lotus",
  themes: [
    { id: "mocha", label: "ត្នោត", bg: "#f4e6d2", fg: "#8a5a3b" },
    { id: "rose", label: "ផ្កាឈូក", bg: "#f6e4e1", fg: "#9d4f5c" },
    { id: "sage", label: "បៃតង", bg: "#e8eadd", fg: "#5b6a4d" }
  ],
  openMs: [200, 950],

  head: (key) => `
    <h2 class="sec-title t-moul" data-i18n="${key}"></h2>
    <div class="orn"><svg viewBox="0 0 60 40" aria-hidden="true"><use href="#k-lotus" /></svg></div>`,

  cover: (D, H) => `
    <div id="gate" role="dialog" aria-modal="true" aria-label="Wedding invitation cover">
      <div id="petals" aria-hidden="true"></div>
      <div class="cv-body">
        <h1 class="cv-in cv-title t-moul" style="--d:.1s" data-i18n="cover_title"></h1>
        <div class="cv-in cv-photo" style="--d:.3s"><img data-photo="${H.esc(D.cover)}" alt="" /></div>
        <p class="cv-in cv-names" style="--d:.55s">${H.names()}</p>
        <p class="cv-in cv-date" style="--d:.7s">${H.esc(D.dateShort)}</p>
        <div class="cv-in cv-rule" style="--d:.8s"></div>
        ${H.guest("t-body")}
        <div class="cv-in" style="--d:1.3s">
          <button id="btnOpen" type="button" onclick="openGate()" class="btn btn-solid open-btn">${H.icon.mail}<span data-i18n="open"></span></button>
        </div>
      </div>
    </div>`
};
