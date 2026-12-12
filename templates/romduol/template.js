/* Romduol Garden — blush paper, white cards, hand-drawn romduol sprigs (Cambodia's national flower), light and airy */
window.TEMPLATE = {
  id: "romduol",
  themes: [
    { id: "blush", label: "ផ្កាឈូក", bg: "#fbefec", fg: "#4d7a3a" },
    { id: "butter", label: "លឿងស្រាល", bg: "#f8f3df", fg: "#3f6e45" }
  ],
  openMs: [200, 1000],

  /* Romduol: three thick cream petals closing into a small globe, hanging under long lance leaves */
  defs: `
    <symbol id="rd-flower" viewBox="0 0 30 40">
      <path d="M15 0v10" fill="none" stroke-width="1.4" style="stroke: var(--rd-stem)" />
      <path d="M15 10C8 10 4.5 20 9 31c3-2 6-9 6-21z" style="fill: var(--rd-petal-2)" />
      <path d="M15 10c7 0 10.5 10 6 21-3-2-6-9-6-21z" style="fill: var(--rd-petal-2)" />
      <path d="M15 10c-5 4-6.5 15 0 26 6.5-11 5-22 0-26z" style="fill: var(--rd-petal)" />
      <path d="M10.5 10.5Q15 6.5 19.5 10.5 15 12.5 10.5 10.5z" style="fill: var(--rd-leaf)" />
    </symbol>
    <symbol id="rd-leaf" viewBox="0 0 44 16">
      <path d="M0 8C9 0 30-1 44 8 30 17 9 16 0 8z" style="fill: var(--rd-leaf)" />
      <path d="M3 8H40" fill="none" stroke-width=".8" style="stroke: var(--rd-vein)" />
    </symbol>
    <symbol id="rd-sprig" viewBox="0 0 120 80">
      <path d="M2 4C34 8 70 14 116 34" fill="none" stroke-width="1.6" stroke-linecap="round" style="stroke: var(--rd-stem)" />
      <use href="#rd-leaf" x="8" y="-2" width="36" height="13" transform="rotate(12 26 4)" />
      <use href="#rd-leaf" x="44" y="-6" width="32" height="12" transform="rotate(-16 60 0)" />
      <use href="#rd-leaf" x="70" y="14" width="40" height="15" transform="rotate(30 90 21)" />
      <use href="#rd-flower" x="30" y="6" width="20" height="27" />
      <use href="#rd-flower" x="62" y="13" width="24" height="32" />
      <use href="#rd-flower" x="98" y="26" width="16" height="22" />
    </symbol>
    <symbol id="rd-twin" viewBox="0 0 96 34">
      <use href="#rd-leaf" x="2" y="4" width="42" height="15" transform="rotate(-10 23 11)" />
      <use href="#rd-leaf" x="52" y="4" width="42" height="15" transform="rotate(10 73 11)" />
      <use href="#rd-flower" x="38" y="2" width="20" height="27" />
    </symbol>`,

  head: (key, eyebrow) => `
    <svg class="rd-twin" viewBox="0 0 96 34" aria-hidden="true"><use href="#rd-twin" /></svg>
    <h2 class="sec-title t-moul" data-i18n="${key}"></h2>
    <p class="eyebrow">${eyebrow || ""}</p>`,

  cover: (D, H) => `
    <div id="gate" role="dialog" aria-modal="true" aria-label="Wedding invitation cover">
      <svg class="rd-garland rd-gl" viewBox="0 0 120 80" aria-hidden="true"><use href="#rd-sprig" /></svg>
      <svg class="rd-garland rd-gr" viewBox="0 0 120 80" aria-hidden="true"><use href="#rd-sprig" /></svg>
      <div id="petals" aria-hidden="true"></div>
      <div class="cv-body">
        <h1 class="cv-in cv-title t-moul" style="--d:.15s" data-i18n="cover_title"></h1>
        <div class="cv-in cv-photo" style="--d:.3s">
          <img data-photo="${H.esc(D.cover)}" alt="" />
          <svg class="rd-tuck" viewBox="0 0 120 80" aria-hidden="true"><use href="#rd-sprig" /></svg>
        </div>
        <p class="cv-in cv-names" style="--d:.5s">${H.names()}</p>
        <p class="cv-in cv-date" style="--d:.65s">${H.esc(D.dateShort)}</p>
        <svg class="cv-in rd-twin" style="--d:.75s" viewBox="0 0 96 34" aria-hidden="true"><use href="#rd-twin" /></svg>
        ${H.guest("t-body")}
        <div class="cv-in" style="--d:1.3s">
          <button id="btnOpen" type="button" onclick="openGate()" class="btn btn-solid open-btn">${H.icon.mail}<span data-i18n="open"></span></button>
        </div>
      </div>
    </div>`,

  /* A small romduol sprig in a top corner of each card, alternating sides */
  afterRender() {
    document.querySelectorAll("main .sheet:not(.hero)").forEach((card, i) =>
      card.insertAdjacentHTML("afterbegin", `<svg class="rd-corner ${i % 2 ? "rd-left" : ""}" viewBox="0 0 120 80" aria-hidden="true"><use href="#rd-sprig" /></svg>`));
  }
};
