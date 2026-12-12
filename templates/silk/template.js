/* Sampot Silk — jade silk, woven pidan borders, photos in tiered Khmer temple gables, silk curtains that part */
window.TEMPLATE = {
  id: "silk",
  themes: [
    { id: "jade", label: "បៃតងត្បូង", bg: "#1d5a4f", fg: "#e4c67e" },
    { id: "peacock", label: "ខៀវក្ងោក", bg: "#1b4766", fg: "#e4c67e" },
    { id: "mulberry", label: "ស្វាយ", bg: "#5b2343", fg: "#e4c67e" }
  ],
  openMs: [220, 1300],

  defs: `
    <symbol id="sk-gable" viewBox="0 0 60 30">
      <path fill="currentColor" fill-rule="evenodd" d="M30 0l5 9c4 3 9 6 10 11h6v4h9v3H0v-3h9v-4h6c1-5 6-8 10-11z M30 12l3.5 4.5L30 21l-3.5-4.5z" />
      <rect x="0" y="28.4" width="60" height="1.2" fill="currentColor" />
    </symbol>`,

  head: (key, eyebrow) => `
    <svg class="sk-gable" viewBox="0 0 60 30" aria-hidden="true"><use href="#sk-gable" /></svg>
    <h2 class="sec-title t-moul" data-i18n="${key}"></h2>
    <p class="eyebrow">${eyebrow || ""}</p>
    <span class="sk-rule" aria-hidden="true"></span>`,

  cover: (D, H) => `
    <div id="gate" role="dialog" aria-modal="true" aria-label="Wedding invitation cover">
      <div class="sk-curtain sk-l" aria-hidden="true"></div>
      <div class="sk-curtain sk-r" aria-hidden="true"></div>
      <div id="petals" aria-hidden="true"></div>
      <div class="cv-body">
        <svg class="cv-in sk-gable cv-gable" style="--d:.05s" viewBox="0 0 60 30" aria-hidden="true"><use href="#sk-gable" /></svg>
        <h1 class="cv-in cv-title t-moul" style="--d:.15s" data-i18n="cover_title"></h1>
        <div class="cv-in cv-photo" style="--d:.3s"><div><img data-photo="${H.esc(D.cover)}" alt="" /></div></div>
        <p class="cv-in cv-names" style="--d:.5s">${H.names()}</p>
        <p class="cv-in cv-date" style="--d:.65s">${H.esc(D.dateShort)}</p>
        <span class="cv-in sk-rule" style="--d:.75s" aria-hidden="true"></span>
        ${H.guest("t-body")}
        <div class="cv-in" style="--d:1.3s">
          <button id="btnOpen" type="button" onclick="openGate()" class="btn open-btn">${H.icon.mail}<span data-i18n="open"></span></button>
        </div>
      </div>
    </div>`
};
