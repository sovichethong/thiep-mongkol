/* Angkor Royal — crimson & gold, temple-gate doors that open, kbach corners and gold foil */
window.TEMPLATE = {
  id: "royal",
  themes: [
    { id: "crimson", label: "ក្រហម", bg: "#6e1523", fg: "#f9e8be" },
    { id: "emerald", label: "បៃតង", bg: "#203b29", fg: "#f7e7be" },
    { id: "ivory", label: "ភ្លុក", bg: "#f3e8ce", fg: "#3b2a14" }
  ],
  openMs: [380, 1150],

  defs: `
    <symbol id="k-flame" viewBox="0 0 40 100"><path fill="currentColor" d="M20,99 C7,88 3,72 9,58 C13,49 12,38 6,27 C15,30 22,39 23,50 C27,41 27,29 22,17 C31,24 35,36 33,49 C38,40 38,28 33,14 C29,7 27,3 26,1 C36,9 41,24 39,40 C37,56 30,64 31,78 C31,86 26,94 20,99 Z" /></symbol>
    <symbol id="k-corner" viewBox="0 0 90 90">
      <g fill="none" stroke="currentColor" stroke-linecap="round">
        <path stroke-width="1.6" d="M3,88 L3,18 Q3,3 18,3 L88,3" /><path stroke-width="1" d="M10,70 L10,22 Q10,10 22,10 L70,10" />
        <path stroke-width="1.4" d="M18,46 C18,30 30,18 46,18" /><path stroke-width="1.4" d="M24,24 c0,-9 13,-9 13,0 c0,6 -8,6 -8,1" />
        <path stroke-width="1.2" d="M46,18 c8,0 12,-6 8,-10 M18,46 c0,8 -6,12 -10,8" />
      </g>
      <use href="#k-flame" x="27" y="26" width="13" height="32" transform="rotate(-45 33 42)" />
      <circle cx="88" cy="3" r="2" fill="currentColor" /><circle cx="3" cy="88" r="2" fill="currentColor" />
      <path d="M62,3 l3,-2.5 l3,2.5 l-3,2.5z M3,62 l-2.5,3 l2.5,3 l2.5,-3z" fill="currentColor" />
    </symbol>
    <symbol id="k-divider" viewBox="0 0 260 34">
      <g fill="none" stroke="currentColor" stroke-linecap="round">
        <path stroke-width="1" d="M8,20 H96" /><path stroke-width="1.2" d="M104,20 c-6,0 -10,-5 -8,-9 c2,-4 8,-2 7,2" /><path stroke-width="1" d="M70,20 c-3,-5 -9,-6 -12,-3" />
        <path stroke-width="1" d="M164,20 H252" /><path stroke-width="1.2" d="M156,20 c6,0 10,-5 8,-9 c-2,-4 -8,-2 -7,2" /><path stroke-width="1" d="M190,20 c3,-5 9,-6 12,-3" />
      </g>
      <circle cx="6" cy="20" r="2" fill="currentColor" /><circle cx="254" cy="20" r="2" fill="currentColor" />
      <use href="#k-lotus" x="111" y="2" width="38" height="26" />
    </symbol>
    <symbol id="k-crest" viewBox="0 0 140 64">
      <g fill="none" stroke="currentColor" stroke-linecap="round">
        <path stroke-width="1.5" d="M6,62 C22,62 34,54 42,42 C50,30 60,22 70,18 C80,22 90,30 98,42 C106,54 118,62 134,62" />
        <path stroke-width="1" d="M24,62 C34,60 42,54 48,46 C55,37 62,32 70,30 C78,32 85,37 92,46 C98,54 106,60 116,62" />
        <path stroke-width="1.2" d="M6,62 c-4,0 -6,-4 -3,-7 c3,-2 6,1 4,3 M134,62 c4,0 6,-4 3,-7 c-3,-2 -6,1 -4,3" />
      </g>
      <use href="#k-flame" x="62" y="0" width="16" height="30" /><use href="#k-lotus" x="58" y="40" width="24" height="16" />
      <use href="#k-flame" x="28" y="34" width="9" height="20" transform="rotate(-40 32 44)" />
      <use href="#k-flame" x="103" y="34" width="9" height="20" transform="rotate(40 108 44)" />
    </symbol>
    <symbol id="k-door" viewBox="0 0 100 400">
      <g fill="none" stroke="currentColor">
        <rect x="8" y="8" width="84" height="384" rx="3" stroke-width="1" /><rect x="16" y="16" width="68" height="368" rx="2" stroke-width=".6" stroke-dasharray="2 2.5" />
        <circle cx="50" cy="200" r="26" stroke-width="1.2" /><circle cx="50" cy="200" r="20" stroke-width=".7" /><path d="M24,120 H76 M24,280 H76" stroke-width=".6" />
      </g>
      <use href="#k-lotus" x="34" y="188" width="32" height="22" />
      <use href="#k-flame" x="41" y="34" width="18" height="44" /><use href="#k-flame" x="43" y="82" width="14" height="32" opacity=".7" />
      <use href="#k-flame" x="43" y="286" width="14" height="32" opacity=".7" transform="rotate(180 50 302)" />
      <use href="#k-flame" x="41" y="322" width="18" height="44" transform="rotate(180 50 344)" />
      <use href="#k-blossom" x="22" y="22" width="10" height="10" /><use href="#k-blossom" x="68" y="22" width="10" height="10" />
      <use href="#k-blossom" x="22" y="368" width="10" height="10" /><use href="#k-blossom" x="68" y="368" width="10" height="10" />
    </symbol>`,

  head: (key, eyebrow) => `
    <svg class="k-crest" viewBox="0 0 140 64" aria-hidden="true"><use href="#k-crest" /></svg>
    <p class="eyebrow">${eyebrow || ""}</p>
    <h2 class="sec-title foil font-khmer-title" data-i18n="${key}"></h2>
    <svg class="k-div" viewBox="0 0 260 34" aria-hidden="true"><use href="#k-divider" /></svg>`,

  cover: (D, H) => `
    <div id="gate" class="flex flex-col justify-between gate-perspective" role="dialog" aria-modal="true" aria-label="Wedding invitation cover">
      <div class="absolute inset-0">
        <img data-photo="${H.esc(D.coverBg || D.cover)}" data-fallback="${H.esc(D.cover)}" alt="" class="w-full h-full object-cover opacity-35" />
        <div class="absolute inset-0 gate-shade"></div>
        <div class="absolute inset-0 k-lattice opacity-[.09]"></div>
      </div>
      <div id="petals" aria-hidden="true" style="z-index:20"></div>
      <div class="relative z-20 px-6 text-center" style="padding-top:62px">
        <p class="font-en-cinzel text-[11px] tracking-[0.28em] text-foil/85 uppercase">Auspicious Khmer Wedding</p>
      </div>
      <div class="relative z-10 flex-1 flex items-center justify-center px-3 my-1">
        <div class="gate-leaf gate-leaf-left w-[48%] h-[94%] rounded-tl-[48px] shadow-2xl p-3"><svg class="w-full h-full text-[#e0bc68]/60" viewBox="0 0 100 400" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><use href="#k-door" /></svg></div>
        <div class="gate-leaf gate-leaf-right w-[48%] h-[94%] rounded-tr-[48px] shadow-2xl p-3"><svg class="w-full h-full text-[#e0bc68]/60" viewBox="0 0 100 400" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><use href="#k-door" /></svg></div>
        <div class="gate-center-seal absolute inset-x-4 top-1/2 -translate-y-1/2 z-30 flex flex-col items-center">
          <div class="cover-card royal-card k-corners rounded-lg px-7 pt-6 pb-7 w-full max-w-[370px] text-center">
            <div class="cv-in monogram relative mx-auto mb-1 flex items-center justify-center" style="--d:.15s">
              <svg class="w-full h-full text-gold" viewBox="0 0 120 120" fill="none" aria-hidden="true">
                <path d="M60,4 C64,14 69,19 74,23 C67,23 63,26 60,31 C57,26 53,23 46,23 C51,19 56,14 60,4 Z" fill="currentColor" />
                <circle class="mono-spin" cx="60" cy="64" r="42" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 2.5" />
                <circle class="mono-draw" cx="60" cy="64" r="36" stroke="currentColor" stroke-width="1.2" pathLength="100" />
                <path class="mono-draw" d="M22,86 C10,66 14,38 36,24 M98,86 C110,66 106,38 84,24" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" pathLength="100" />
                <path class="mono-draw" d="M42,102 C52,108 68,108 78,102" stroke="currentColor" stroke-width="2" stroke-linecap="round" pathLength="100" />
              </svg>
              <span class="absolute inset-0 flex items-center justify-center pt-3 font-khmer-moul text-3xl" lang="km">${H.esc(D.names.monogram.km)}</span>
            </div>
            <h1 class="cv-in foil shimmer font-khmer-moul text-[22px] mb-0" style="--d:.45s" data-i18n="cover_title"></h1>
            <svg class="cv-in k-div" style="--d:.6s;margin:0 auto 6px" viewBox="0 0 260 34" aria-hidden="true"><use href="#k-divider" /></svg>
            <div class="guest-block">
              ${H.guest("font-khmer-formal text-sm text-ink/85")}
            </div>
            <div class="cv-in" style="--d:1.4s">
              <p class="font-khmer-formal text-sm text-ink leading-relaxed" data-i18n="cover_date"></p>
              <p class="font-khmer-title text-[15px] mb-0" data-i18n="cover_time"></p>
              <p class="font-khmer-title text-[15px]" data-i18n="cover_venue"></p>
            </div>
            <div class="cv-in" style="--d:1.65s">
              <button id="btnOpen" type="button" onclick="openGate()" class="seal-btn">
                <span class="seal">
                  <svg class="seal-ring" viewBox="0 0 100 100" aria-hidden="true">
                    <circle cx="50" cy="50" r="47" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="1.5 4.2" stroke-linecap="round" />
                    <circle cx="50" cy="50" r="43" fill="none" stroke="currentColor" stroke-width=".6" opacity=".6" />
                    <g fill="currentColor"><circle cx="50" cy="3" r="2" /><circle cx="97" cy="50" r="2" /><circle cx="50" cy="97" r="2" /><circle cx="3" cy="50" r="2" /></g>
                  </svg>
                  <span class="seal-core"><svg viewBox="0 0 60 40" aria-hidden="true"><use href="#k-lotus" /></svg></span>
                </span>
                <span class="seal-label"><span class="seal-km" data-i18n="open"></span><span class="seal-en">Tap to open</span></span>
              </button>
            </div>
          </div>
        </div>
      </div>
      <div class="relative z-20 pb-5 text-center px-4">
        <svg class="w-40 h-[54px] mx-auto text-[#e0bc68] opacity-50" viewBox="0 0 240 80" aria-hidden="true"><use href="#k-angkor" /></svg>
      </div>
    </div>`,

  /* Kbach corner scrolls on every card, and a small crest over each portrait */
  afterRender() {
    document.querySelectorAll("main .sheet:not(.hero), .k-corners").forEach((card) => {
      ["tl", "tr", "bl", "br"].forEach((pos) => card.insertAdjacentHTML("afterbegin", `<svg class="corner ${pos}" viewBox="0 0 90 90" aria-hidden="true"><use href="#k-corner" /></svg>`));
    });
    document.querySelectorAll(".portrait-frame").forEach((f) => f.insertAdjacentHTML("afterbegin", '<svg class="k-crown" viewBox="0 0 140 64" aria-hidden="true"><use href="#k-crest" /></svg>'));
  }
};
