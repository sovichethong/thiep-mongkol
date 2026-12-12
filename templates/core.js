/* =====================================================================
   Wedding invitation core — shared by every template.
   Reads the couple's data (window.INVITE, from the project's data.js) and
   the design (window.TEMPLATE, from templates/<name>/template.js), builds
   the page, and runs everything: language, cover, RSVP, wishes, gift QR,
   music, countdown, photo viewer, editor (?edit=1) and export.
   ===================================================================== */

const D = window.INVITE;

/* Default wording. Anything in D.text.km / D.text.en overrides it. */
const STR = {
  km: {
    cover_title: "សិរីមង្គលអាពាហ៍ពិពាហ៍", invite: "សូមគោរពអញ្ជើញ", open: "បើកធៀប", hero_kh: "សិរីមង្គលអាពាហ៍ពិពាហ៍",
    info_date_label: "ថ្ងៃ", info_time_label: "ពិធីជប់លៀង", info_venue_label: "ទីតាំង",
    btn_map: "នាំផ្លូវ", btn_copy_addr: "ចម្លងអាសយដ្ឋាន", btn_rsvp_jump: "បញ្ជាក់ការចូលរួម", btn_ics: "Apple / Outlook",
    inv_head: "មានកិត្តិយសសូមគោរពអញ្ជើញ",
    inv_body: "ឯកឧត្តម លោកជំទាវ លោកអ្នកឧកញ៉ា អ្នកឧកញ៉ា លោក លោកស្រី អ្នកនាងកញ្ញា អញ្ជើញចូលរួមជាអធិបតី និងជាភ្ញៀវកិត្តិយស ដើម្បីប្រសិទ្ធពរជ័យ សិរីសួស្តី ជ័យមង្គល ក្នុងពិធីរៀបអាពាហ៍ពិពាហ៍ កូនប្រុស - កូនស្រី របស់យើងខ្ញុំ",
    son_label: "កូនប្រុសនាម", dau_label: "កូនស្រីនាម", inv_thanks: "ដោយមេត្រីភាព សូមអរគុណ ។",
    agenda_title: "កម្មវិធីសិរីមង្គលអាពាហ៍ពិពាហ៍", agenda_main: "ពិធីជប់លៀង",
    thanks_title: "សេចក្តីថ្លែងអំណរគុណ និងសូមអភ័យទោស",
    thanks_body: "យើងខ្ញុំសូមថ្លែងអំណរគុណយ៉ាងជ្រាលជ្រៅ ចំពោះការអញ្ជើញចូលរួមជាភ្ញៀវកិត្តិយសក្នុងពិធីរៀបអាពាហ៍ពិពាហ៍របស់យើងខ្ញុំ និងសូមខន្តីអភ័យទោសដោយពុំបានជួបអញ្ជើញដោយផ្ទាល់។ សូមបួងសួងដល់វត្ថុស័ក្តិសិទ្ធិលើលោកទាំងអស់ សូមប្រសិទ្ធពរជ័យជូន សម្តេច ទ្រង់ ឯកឧត្តម លោកជំទាវ លោកអ្នកឧកញ៉ា អ្នកឧកញ៉ា ឧកញ៉ា លោក លោកស្រី អ្នកនាងកញ្ញា សូមមានសុខភាពល្អបរិបូរណ៍ និងជោគជ័យគ្រប់ភារកិច្ច។",
    dress_title: "ការស្លៀកពាក់", dress_colors: "ពណ៌សម្រាប់ថ្ងៃនេះ",
    map_title: "ទីតាំងពិធីមង្គលការ", map_load: "ចុចដើម្បីបើកផែនទី",
    cd_title: "រាប់ថយក្រោយ", cd_d: "ថ្ងៃ", cd_h: "ម៉ោង", cd_m: "នាទី", cd_s: "វិនាទី",
    cd_today: "ថ្ងៃនេះជាថ្ងៃមង្គល — សូមស្វាគមន៍!", cd_past: "សូមអរគុណចំពោះការចូលរួមអបអរ",
    gal_title: "វិចិត្រសាលអនុស្សាវរីយ៍", btn_slideshow: "មើលរូបភាពទាំងអស់",
    rsvp_title: "ការបញ្ជាក់ការចូលរួម", rsvp_sub: "វត្តមានរបស់លោកអ្នក គឺជាកាដូដ៏មានតម្លៃបំផុតសម្រាប់យើងខ្ញុំ",
    rsvp_q: "តើលោកអ្នកនឹងអញ្ជើញចូលរួមដែរឬទេ?", rsvp_yes: "ចូលរួម", rsvp_maybe: "ប្រហែល", rsvp_no: "មិនបាន",
    f_name: "ឈ្មោះ", f_count: "ចំនួនអ្នកចូលរួម (រួមទាំងលោកអ្នក)", f_msg: "សារជូនពរ", f_msg_opt: "សារ (ស្រេចចិត្ត)", btn_rsvp: "ផ្ញើការឆ្លើយតប",
    as_guest: "ក្នុងនាម៖", name_ask: "សូមសរសេរឈ្មោះលោកអ្នក", name_change: "ប្តូរឈ្មោះ", name_ph: "ឈ្មោះរបស់លោកអ្នក",
    rsvp_done_yes: (n, c) => `សូមអរគុណ ${n}! យើងខ្ញុំបានកត់ត្រាការចូលរួមចំនួន ${toKhmerDigits(c)} នាក់ ហើយទន្ទឹងរង់ចាំជួបលោកអ្នកនៅ ${t("info_venue")}។`,
    rsvp_done_maybe: (n) => `សូមអរគុណ ${n}! សូមជូនដំណឹងមកយើងខ្ញុំម្តងទៀត នៅពេលលោកអ្នកប្រាកដ។`,
    rsvp_done_no: (n) => `សូមអរគុណ ${n} សម្រាប់ការជូនដំណឹង។ យើងខ្ញុំសូមទទួលយកពរជ័យដោយក្តីគោរព។`,
    rsvp_change: "កែប្រែចម្លើយ",
    gift_title: "ចំណងដៃ", gift_sub: "សម្រាប់ភ្ញៀវកិត្តិយសដែលមានបំណងផ្ញើចំណងដៃ", btn_save_qr: "រក្សាទុក QR", btn_copy_acc: "ចម្លងលេខ",
    gift_hint: "រក្សាទុករូប QR (ឬចុចសង្កត់លើរូប) រួចបើកកម្មវិធីធនាគារ ហើយស្កេនពីរូបភាព។ សូមអរគុណ!",
    wish_title: "សារជូនពរ", wish_sub: "ផ្ញើសារជូនពរដល់គូស្វាមីភរិយាថ្មី", wish_ph: "សូមជូនពរឱ្យមានសុភមង្គលជារៀងរហូត…", btn_wish: "ផ្ញើសារជូនពរ",
    wish_empty: "មិនទាន់មានសារជូនពរនៅឡើយ — សូមក្លាយជាអ្នកដំបូង!", just_now: "ទើបតែផ្ញើ",
    day_today: "ថ្ងៃនេះជាថ្ងៃមង្គល!", day_now: "កំពុងប្រារព្ធ — សូមស្វាគមន៍!", day_after: "សូមអរគុណចំពោះការចូលរួមអបអរ",
    nav_title: "មាតិកា", nav_cover: "↺ មើលគម្របម្តងទៀត", nav_share: "ចែករំលែក",
    nav_home: "ទំព័រដើម", nav_invite: "សេចក្តីអញ្ជើញ", nav_program: "កម្មវិធី", nav_venue: "ទីតាំង",
    nav_countdown: "រាប់ថយក្រោយ", nav_gallery: "រូបភាព", nav_rsvp: "បញ្ជាក់ចូលរួម", nav_gift: "ចំណងដៃ", nav_wishes: "សារជូនពរ",
    ft_thanks: "សូមអរគុណ",
    t_rsvp: "បានបញ្ជាក់ដោយជោគជ័យ", t_wish: "សូមអរគុណសម្រាប់សារជូនពរ", t_copied: "បានចម្លង Link", t_addr_copied: "បានចម្លងអាសយដ្ឋាន",
    t_acc_copied: "បានចម្លងលេខគណនី", t_music_on: "កំពុងចាក់ភ្លេង", t_music_off: "បានបិទភ្លេង"
  },
  en: {
    cover_title: "Wedding Celebration", invite: "Cordially inviting", open: "Open invitation", hero_kh: "The Wedding Celebration",
    info_date_label: "Date", info_time_label: "Reception", info_venue_label: "Venue",
    btn_map: "Directions", btn_copy_addr: "Copy address", btn_rsvp_jump: "RSVP", btn_ics: "Apple / Outlook",
    inv_head: "Request the honour of your presence",
    inv_body: "Your Excellencies, Ladies and Gentlemen, and dear friends — we cordially invite you as our honoured guests to bless, with prosperity and happiness, the wedding of our son and daughter.",
    son_label: "The son", dau_label: "The daughter", inv_thanks: "With our heartfelt thanks.",
    agenda_title: "Wedding Program", agenda_main: "Reception",
    thanks_title: "With Heartfelt Thanks",
    thanks_body: "We are deeply grateful for your presence at our wedding, and humbly ask your forgiveness for not inviting you in person. May every sacred blessing bring you good health, happiness and success in all you do.",
    dress_title: "Dress code", dress_colors: "Colours for the day",
    map_title: "Reception Venue", map_load: "Tap to open the map",
    cd_title: "Counting Down", cd_d: "Days", cd_h: "Hours", cd_m: "Mins", cd_s: "Secs",
    cd_today: "Today is the day — we can't wait to see you!", cd_past: "Thank you for celebrating with us",
    gal_title: "Pre-Wedding Gallery", btn_slideshow: "View all photos",
    rsvp_title: "Kindly Reply", rsvp_sub: "Your presence would be our greatest gift",
    rsvp_q: "Will you be joining us?", rsvp_yes: "Yes", rsvp_maybe: "Maybe", rsvp_no: "No",
    f_name: "Your name", f_count: "Number of guests (including you)", f_msg: "Your message", f_msg_opt: "Message (optional)", btn_rsvp: "Send RSVP",
    as_guest: "As:", name_ask: "Add your name", name_change: "Change name", name_ph: "Your name",
    rsvp_done_yes: (n, c) => `Thank you, ${n}! We've noted ${c} guest${c > 1 ? "s" : ""} and look forward to seeing you at ${t("info_venue")}.`,
    rsvp_done_maybe: (n) => `Thank you, ${n}! Please let us know once you're sure.`,
    rsvp_done_no: (n) => `Thank you for letting us know, ${n}. Your blessings mean a great deal to us.`,
    rsvp_change: "Change my answer",
    gift_title: "Wedding Gift", gift_sub: "For guests who would like to send a wedding gift", btn_save_qr: "Save QR", btn_copy_acc: "Copy number",
    gift_hint: "Save the QR (or press and hold it), then open your banking app and scan it from your photos. Thank you!",
    wish_title: "Guestbook", wish_sub: "Leave a blessing for the newlyweds", wish_ph: "Wishing you a lifetime of happiness…", btn_wish: "Send blessing",
    wish_empty: "No wishes yet — be the first!", just_now: "Just now",
    day_today: "Today's the day!", day_now: "Celebrating now — welcome!", day_after: "Thank you for celebrating with us",
    nav_title: "Sections", nav_cover: "↺ View cover again", nav_share: "Share",
    nav_home: "Home", nav_invite: "Invitation", nav_program: "Program", nav_venue: "Venue",
    nav_countdown: "Countdown", nav_gallery: "Gallery", nav_rsvp: "RSVP", nav_gift: "Gift", nav_wishes: "Wishes",
    ft_thanks: "Thank you for your love and blessings",
    t_rsvp: "Response saved", t_wish: "Thank you for your blessing", t_copied: "Link copied", t_addr_copied: "Address copied",
    t_acc_copied: "Account number copied", t_music_on: "Music on", t_music_off: "Music off"
  }
};
Object.assign(STR.km, (D.text && D.text.km) || {});
Object.assign(STR.en, (D.text && D.text.en) || {});

const SECTIONS = [
  ["sec-hero", "nav_home"], ["sec-formal", "nav_invite"], ["sec-agenda", "nav_program"], ["sec-dress", "dress_title"],
  ["sec-countdown", "nav_countdown"], ["sec-map", "nav_venue"], ["sec-gallery", "nav_gallery"],
  ["sec-rsvp", "nav_rsvp"], ["sec-gift", "nav_gift"], ["sec-wishes", "nav_wishes"]
];

/* =====================================================================
   State
   ===================================================================== */
const params = new URLSearchParams(location.search);
const isEditor = params.get("edit") === "1";
const isPreview = params.get("preview") === "1";   // template previews on the home page: nothing is sent or saved
const STORE = D.storeKey || "inv_" + D.id + "_";
const store = {
  get(k) { if (isPreview) return null; try { return JSON.parse(localStorage.getItem(STORE + k)); } catch (e) { return null; } },
  set(k, v) { if (isPreview) return true; try { localStorage.setItem(STORE + k, JSON.stringify(v)); return true; } catch (e) { return false; } }
};
const T = window.TEMPLATE;
let lang = params.get("lang") === "en" ? "en" : "km";
let theme = params.get("theme") || (isEditor && store.get("theme_" + T.id)) || D.theme;
const gift = Object.assign({ qr: "", name: "", bank: "", account: "" }, D.gift, (isEditor && store.get("gift")) || {});
let portraits = JSON.parse(JSON.stringify(Object.assign({}, D.portraits, (isEditor && store.get("portraits")) || {})));
const uploads = (isEditor && store.get("uploads")) || {};
const urlName = (params.get("to") || "").trim().slice(0, 60);
let guestParam = urlName || (store.get("myname") || "");       // personal link wins; else the name the guest typed
let guestKey = guestParam || "_";
/* Preview another date/time: ?now=2026-11-22T15:00 (Cambodia time) */
const nowParam = params.get("now");
const nowOffset = nowParam ? new Date(/[zZ]|[+-]\d\d:?\d\d$/.test(nowParam) ? nowParam : nowParam + "+07:00").getTime() - Date.now() : 0;
const nowMs = () => Date.now() + (isNaN(nowOffset) ? 0 : nowOffset);
let gallery = D.gallery.slice();

const t = (k) => STR[lang][k] ?? STR.km[k] ?? "";
const guestName = () => guestParam || (lang === "km" ? "ភ្ញៀវកិត្តិយស" : "Honoured Guest");
const $ = (id) => document.getElementById(id);
const photoSrc = (key) => uploads[key] || (D.photos[key] && D.photos[key].src) || key;
const coupleName = () => `${D.names.groom} & ${D.names.bride}`;

function toKhmerDigits(n) { return String(n).replace(/\d/g, (d) => "០១២៣៤៥៦៧៨៩"[d]); }
function escapeHtml(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

/* =====================================================================
   Markup (templates provide the cover, section headings and styling)
   ===================================================================== */
const ICON = {
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
  nav: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11l18-8-8 18-2-8-8-2z"/></svg>',
  copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>',
  pen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16v4z"/><path d="M13.5 6.5l4 4"/></svg>',
  cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
  dots: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5.5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="18.5" cy="12" r="1.6"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5z"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3.5 7l8.5 6 8.5-6"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>'
};

/* Helpers handed to templates */
const H = {
  esc: escapeHtml, icon: ICON,
  names: () => `${escapeHtml(D.names.groom)} <em>&amp;</em> ${escapeHtml(D.names.bride)}`,
  /* Guest name + "add your name" button for group links: every cover includes this */
  guest: (labelClass) => `
    <p class="cv-in guest-label ${labelClass || ""}" style="--d:.85s" data-i18n="invite"></p>
    <p class="cv-name guest-name plaque-name" data-fit="16"></p>
    <div id="askName" class="ask-name hidden">
      <button type="button" id="askNameBtn" class="ask-name-btn" onclick="showNameForm(true)">${ICON.pen}<span id="askNameLabel"></span></button>
      <form id="askNameForm" class="ask-name-form hidden" onsubmit="saveMyName(event)">
        <input id="askNameInput" type="text" maxlength="60" autocomplete="name" />
        <button type="submit" aria-label="OK"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7"/></svg></button>
      </form>
    </div>`
};

const COMMON_DEFS = `
  <symbol id="k-lotus" viewBox="0 0 60 40">
    <path fill="currentColor" d="M30,1 C38,10 39,24 30,35 C21,24 22,10 30,1 Z" />
    <path fill="currentColor" opacity=".85" d="M29,36 C20,31 12,21 10,8 C20,12 27,22 29,36 Z M31,36 C40,31 48,21 50,8 C40,12 33,22 31,36 Z" />
    <path fill="currentColor" opacity=".7" d="M29,38 C17,37 6,31 1,22 C13,21 23,28 29,38 Z M31,38 C43,37 54,31 59,22 C47,21 37,28 31,38 Z" />
    <rect x="18" y="38" width="24" height="1.6" rx=".8" fill="currentColor" />
  </symbol>
  <symbol id="k-blossom" viewBox="0 0 40 40">
    <g fill="currentColor">
      <path id="kb-p" d="M20,20 C14,14 13,5 20,2 C27,5 26,14 20,20 Z" />
      <use href="#kb-p" transform="rotate(72 20 20)" /><use href="#kb-p" transform="rotate(144 20 20)" />
      <use href="#kb-p" transform="rotate(216 20 20)" /><use href="#kb-p" transform="rotate(288 20 20)" />
    </g>
    <circle cx="20" cy="20" r="3" fill="#fff6e6" opacity=".85" />
  </symbol>
  <symbol id="k-angkor" viewBox="0 0 240 80">
    <g fill="currentColor">
      <path d="M120,2 C123,10 126,15 127,22 L130,26 L131,36 L134,40 L136,60 L104,60 L106,40 L109,36 L110,26 L113,22 C114,15 117,10 120,2 Z" />
      <path d="M76,18 C78,24 81,28 82,34 L84,38 L85,46 L87,49 L88,64 L64,64 L65,49 L67,46 L68,38 L70,34 C71,28 74,24 76,18 Z" />
      <path d="M164,18 C166,24 169,28 170,34 L172,38 L173,46 L175,49 L176,64 L152,64 L153,49 L155,46 L156,38 L158,34 C159,28 162,24 164,18 Z" />
      <path d="M34,32 C36,37 38,40 39,45 L41,48 L42,56 L44,58 L44,68 L24,68 L24,58 L26,56 L27,48 L29,45 C30,40 32,37 34,32 Z" />
      <path d="M206,32 C208,37 210,40 211,45 L213,48 L214,56 L216,58 L216,68 L196,68 L196,58 L198,56 L199,48 L201,45 C202,40 204,37 206,32 Z" />
      <rect x="10" y="66" width="220" height="4" /><rect x="0" y="72" width="240" height="6" /><rect x="58" y="62" width="124" height="5" />
    </g>
  </symbol>`;

function pageHtml() {
  const head = (key, eyebrow) => T.head(key, eyebrow);
  const names = H.names();
  const themeBtns = T.themes.map((th) =>
    `<button type="button" data-theme-btn="${th.id}" onclick="setTheme('${th.id}')" class="px-2 py-0.5 rounded border border-[#e0bc68]/50" style="background:${th.bg};color:${th.fg}">${th.label}</button>`).join("");
  return `
  <div id="loader" class="loader" aria-hidden="true"><svg class="loader-lotus" viewBox="0 0 60 40"><use href="#k-lotus" /></svg><div class="loader-bar"><i></i></div></div>
  <svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>${COMMON_DEFS}${T.defs || ""}</defs></svg>

  <header class="edit-only w-full bg-black/90 border-b border-[#e0bc68]/40 text-foil px-3 py-2 sticky top-0 z-40 backdrop-blur-md">
    <div class="max-w-[520px] mx-auto flex flex-wrap items-center justify-between gap-2 text-xs font-khmer-clean">
      <div class="flex items-center gap-1">${themeBtns}</div>
      <div class="flex items-center gap-1.5">
        <button type="button" onclick="openModal('photoModal')" class="px-2.5 py-1 rounded gold-foil-btn">រូបភាព</button>
        <button type="button" onclick="openModal('linkModal')" class="px-2.5 py-1 rounded gold-foil-btn">Link ភ្ញៀវ</button>
        <button type="button" onclick="openModal('giftModal')" class="px-2.5 py-1 rounded gold-foil-btn">ចំណងដៃ</button>
        <button type="button" onclick="exportData()" class="px-2.5 py-1 rounded border border-[#e0bc68]/60">Export</button>
      </div>
    </div>
    <p id="endpointWarning" class="hidden max-w-[520px] mx-auto mt-1.5 text-[12px] text-amber-200 font-khmer-clean">
      ⚠ RSVP &amp; សារជូនពរ មិនទាន់ភ្ជាប់ទៅ Google Sheet ទេ — ភ្ញៀវឆ្លើយ ប៉ុន្តែអ្នកនឹងមិនឃើញ។ (data.js → endpoint)
    </p>
  </header>

  <div class="lang-pill" role="group" aria-label="Language">
    <button type="button" data-l="km" onclick="lang !== 'km' && toggleLanguage()">ខ្មែរ</button>
    <button type="button" data-l="en" onclick="lang !== 'en' && toggleLanguage()">EN</button>
  </div>

  <div class="page">
    ${T.cover(D, H)}
    <div id="dayBanner" class="day-banner" role="status"></div>

    <main id="main">
      <section id="sec-hero" class="sheet hero">
        <div class="hero-photo"><div><img data-photo="${escapeHtml(D.hero)}" alt="${escapeHtml(coupleName())}" class="hero-kb" fetchpriority="high" /></div></div>
        <p class="hero-names">${names}</p>
        <p class="hero-sub t-moul" data-i18n="hero_kh"></p>
        <p class="t-body hero-invite"><span data-i18n="invite"></span> <span class="guest-name inline-name"></span></p>
        <div class="facts">
          <div><p class="f-k" data-i18n="info_date_label"></p><p class="f-v" data-i18n="info_date"></p></div>
          <div><p class="f-k" data-i18n="info_time_label"></p><p class="f-v" data-i18n="info_time"></p></div>
          <div><p class="f-k" data-i18n="info_venue_label"></p><p class="f-v" data-i18n="info_venue"></p></div>
        </div>
        <div class="btn-row">
          <a class="map-link btn btn-solid" target="_blank" rel="noopener noreferrer">${ICON.pin}<span data-i18n="btn_map"></span></a>
          <a href="#sec-rsvp" class="btn btn-ghost" data-i18n="btn_rsvp_jump"></a>
        </div>
      </section>

      <section id="sec-formal" class="sheet reveal">
        ${head("cover_title", "The Invitation")}
        <div class="parents">
          <div><p data-i18n="par_g1" data-fit="10"></p><p data-i18n="par_g2" data-fit="10"></p></div>
          <div><p data-i18n="par_b1" data-fit="10"></p><p data-i18n="par_b2" data-fit="10"></p></div>
        </div>
        <h3 class="inv-head t-moul" data-i18n="inv_head"></h3>
        <p class="t-body inv-body" data-i18n="inv_body"></p>
        <div class="couple">
          <div class="portrait-frame"><div class="portrait-oval"><img data-portrait="groom" alt="Groom" /></div></div>
          <div class="portrait-frame"><div class="portrait-oval"><img data-portrait="bride" alt="Bride" /></div></div>
        </div>
        <div class="couple-names">
          <div><span class="cn-label" data-i18n="son_label"></span><p class="cn-name t-moul" data-i18n="groom_name" data-fit="12"></p><p class="cn-alt" data-i18n="groom_alt"></p></div>
          <span class="mono" data-mono></span>
          <div><span class="cn-label" data-i18n="dau_label"></span><p class="cn-name t-moul" data-i18n="bride_name" data-fit="12"></p><p class="cn-alt" data-i18n="bride_alt"></p></div>
        </div>
        <div class="when t-body">
          <p data-i18n="inv_when"></p>
          <p class="w-strong" data-i18n="inv_date"></p>
          <p data-i18n="inv_time"></p>
          <p class="w-strong" data-i18n="inv_at"></p>
          <p class="t-soft" data-i18n="inv_area"></p>
          <p class="t-soft inv-thanks" data-i18n="inv_thanks"></p>
        </div>
      </section>

      <section id="sec-agenda" class="sheet reveal">
        ${head("agenda_title", "Ceremony Program")}
        <p class="t-body t-soft sec-sub" data-i18n="agenda_sub"></p>
        <ol id="agendaList" class="pg"></ol>
        <div class="thanks">
          <h3 class="t-moul" data-i18n="thanks_title"></h3>
          <p class="t-body" data-i18n="thanks_body"></p>
        </div>
      </section>

      <section id="sec-dress" class="sheet reveal">
        ${head("dress_title", "Dress Code")}
        <p id="dressText" class="t-body"></p>
        <p id="dressColorsTitle" class="sub-title" data-i18n="dress_colors"></p>
        <div id="dressSwatches" class="swatches"></div>
      </section>

      <section id="sec-countdown" class="sheet reveal">
        ${head("cd_title", "Save the Date")}
        <div class="cal" aria-hidden="true"><p class="cal-m" data-i18n="cal_m"></p><p class="cal-d" data-i18n="cal_d"></p><p class="cal-w" data-i18n="cal_w"></p></div>
        <p id="cdSub" class="t-body t-soft sec-sub" data-i18n="cd_sub"></p>
        <div id="cdGrid" class="cd-grid" aria-live="off">
          <div class="cd-box"><div id="cdD" class="cd-num">--</div><div class="cd-lbl" data-i18n="cd_d"></div></div>
          <div class="cd-box"><div id="cdH" class="cd-num">--</div><div class="cd-lbl" data-i18n="cd_h"></div></div>
          <div class="cd-box"><div id="cdM" class="cd-num">--</div><div class="cd-lbl" data-i18n="cd_m"></div></div>
          <div class="cd-box"><div id="cdS" class="cd-num">--</div><div class="cd-lbl" data-i18n="cd_s"></div></div>
        </div>
        <p id="cdDone" class="hidden t-body w-strong"></p>
      </section>

      <section id="sec-map" class="sheet reveal">
        ${head("map_title", "The Venue")}
        <p class="venue-name" data-i18n="map_pin_name"></p>
        <p class="t-body t-soft venue-addr" data-i18n="map_addr"></p>
        <span class="chip" data-i18n="map_time"></span>
        <div id="mapBox" class="map-box">
          <button type="button" class="map-load" onclick="loadMap()">${ICON.pin}<span data-i18n="map_load"></span><small>Tap to load map</small></button>
        </div>
        <div class="btn-row">
          <a class="map-link btn btn-solid" target="_blank" rel="noopener noreferrer">${ICON.nav}<span data-i18n="btn_map"></span></a>
          <button type="button" onclick="copyText(D.calendarLocation, t('t_addr_copied'))" class="btn btn-ghost">${ICON.copy}<span data-i18n="btn_copy_addr"></span></button>
          <a id="gcalLink" target="_blank" rel="noopener noreferrer" class="btn btn-ghost">Google Calendar</a>
          <a id="icsLink" download="${escapeHtml(D.id)}-wedding.ics" class="btn btn-ghost" data-i18n="btn_ics"></a>
        </div>
      </section>

      <section id="sec-gallery" class="sheet reveal">
        ${head("gal_title", "Our Moments")}
        <div id="galleryGrid" class="gal"></div>
        <button type="button" onclick="openLightbox(0, true)" class="btn btn-ghost gal-more">${ICON.play}<span data-i18n="btn_slideshow"></span></button>
      </section>

      <section id="sec-rsvp" class="sheet reveal">
        ${head("rsvp_title", "R.S.V.P.")}
        <p class="t-body t-soft sec-sub" data-i18n="rsvp_sub"></p>
        <form id="rsvpForm" class="form" onsubmit="submitRsvp(event)">
          <p class="as-guest hidden"></p>
          <div class="field name-row"><label for="rsvpName" data-i18n="f_name"></label><input id="rsvpName" class="input" type="text" required maxlength="60" autocomplete="name" /></div>
          <div class="field">
            <span class="lbl" data-i18n="rsvp_q"></span>
            <div class="choice" role="radiogroup">
              <label><input type="radio" name="attend" value="yes" required onchange="syncRsvpCount()" /><span data-i18n="rsvp_yes"></span></label>
              <label><input type="radio" name="attend" value="maybe" onchange="syncRsvpCount()" /><span data-i18n="rsvp_maybe"></span></label>
              <label><input type="radio" name="attend" value="no" onchange="syncRsvpCount()" /><span data-i18n="rsvp_no"></span></label>
            </div>
          </div>
          <div id="rsvpCountRow" class="field">
            <label for="rsvpCount" data-i18n="f_count"></label>
            <select id="rsvpCount" class="input"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></select>
          </div>
          <div class="field"><label for="rsvpMsg" data-i18n="f_msg_opt"></label><textarea id="rsvpMsg" class="input" rows="2" maxlength="500"></textarea></div>
          <button type="submit" class="btn btn-solid btn-wide" data-i18n="btn_rsvp"></button>
        </form>
        <div id="rsvpDone" class="hidden done-box">
          <p id="rsvpDoneText" class="t-body"></p>
          <button type="button" onclick="resetRsvp()" class="link-btn" data-i18n="rsvp_change"></button>
        </div>
      </section>

      <section id="sec-gift" class="sheet reveal hidden">
        ${head("gift_title", "Wedding Gift")}
        <p class="t-body t-soft sec-sub" data-i18n="gift_sub"></p>
        <div id="giftCard"></div>
        <p class="t-soft gift-hint" data-i18n="gift_hint"></p>
      </section>

      <section id="sec-wishes" class="sheet reveal">
        ${head("wish_title", "Well Wishes")}
        <p class="t-body t-soft sec-sub" data-i18n="wish_sub"></p>
        <form id="wishForm" class="form" onsubmit="submitWish(event)">
          <p class="as-guest hidden"></p>
          <div class="field name-row"><label for="wishName" data-i18n="f_name"></label><input id="wishName" class="input" type="text" required maxlength="60" autocomplete="name" /></div>
          <div class="field"><label for="wishMsg" data-i18n="f_msg"></label><textarea id="wishMsg" class="input" rows="3" required maxlength="500"></textarea></div>
          <button type="submit" class="btn btn-solid btn-wide" data-i18n="btn_wish"></button>
        </form>
        <div id="wishList" class="wish-list" aria-live="polite"></div>
      </section>

      <footer>
        <svg class="ft-angkor" viewBox="0 0 240 80" aria-hidden="true"><use href="#k-angkor" /></svg>
        <p class="ft-names">${names}</p>
        <p class="t-moul ft-thanks" data-i18n="ft_thanks"></p>
        <p class="cv-date">${escapeHtml(D.dateShort)} · ${escapeHtml(D.venueShort)}</p>
      </footer>
    </main>

    <nav id="nav" aria-label="Invitation controls" class="k-nav nav-hidden">
      <div class="k-nav-in">
        <div class="k-nav-bar">
          <button type="button" onclick="jumpTo('sec-agenda')" data-i18n-label="nav_program" class="k-nav-btn first">${ICON.cal}</button>
          <button type="button" onclick="jumpTo('sec-map')" data-i18n-label="nav_venue" class="k-nav-btn">${ICON.pin}</button>
          <button type="button" onclick="jumpTo('sec-rsvp')" data-i18n-label="nav_rsvp" class="k-nav-btn">${ICON.pen}</button>
          <button type="button" onclick="openModal('drawer')" data-i18n-label="nav_title" class="k-nav-btn">${ICON.dots}</button>
        </div>
        <button id="btnMusic" type="button" onclick="toggleMusic()" aria-label="Music" aria-pressed="false" class="music-fab"><span id="musicIcon"></span></button>
      </div>
    </nav>
  </div>

  <!-- Section drawer -->
  <div id="drawer" class="modal fixed inset-0 z-50 hidden items-end sm:items-center justify-center p-4" role="dialog" aria-modal="true">
    <div class="royal-card w-full max-w-md p-5 shadow-2xl" style="border-radius:24px">
      <div class="flex items-center justify-between border-b border-line/35 pb-3 mb-4">
        <h4 class="font-khmer-title text-sm" data-i18n="nav_title"></h4>
        <button type="button" onclick="closeModal('drawer')" aria-label="Close" class="w-8 h-8 rounded-full border border-line/50 text-gold">✕</button>
      </div>
      <div id="drawerLinks" class="grid grid-cols-2 gap-2 font-khmer-clean text-sm"></div>
      <div class="grid grid-cols-2 gap-2 mt-3">
        <button type="button" onclick="closeModal('drawer'); shareInvitation();" class="gold-foil-btn rounded-full py-2 font-khmer-clean text-sm" data-i18n="nav_share"></button>
        <button type="button" onclick="closeModal('drawer'); replayGate();" class="gold-outline-btn rounded-full py-2 font-khmer-clean text-sm" data-i18n="nav_cover"></button>
      </div>
    </div>
  </div>

  <!-- Photo viewer -->
  <div id="lightbox" class="modal lb fixed inset-0 z-50 hidden" role="dialog" aria-modal="true" aria-label="Photo viewer">
    <div class="lb-top">
      <span id="lbCount" class="lb-count"></span>
      <div class="flex items-center gap-2">
        <button id="lbPlay" type="button" onclick="toggleSlideshow()" class="lb-btn" aria-label="Play slideshow"></button>
        <button type="button" onclick="closeModal('lightbox')" class="lb-btn" aria-label="Close">${ICON.close}</button>
      </div>
    </div>
    <div id="lbStage" class="lb-stage"><div id="lbTrack" class="lb-track"></div></div>
    <button type="button" onclick="stepLightbox(-1)" class="lb-nav lb-prev" aria-label="Previous photo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>
    <button type="button" onclick="stepLightbox(1)" class="lb-nav lb-next" aria-label="Next photo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>
    <div class="lb-bottom">
      <p class="lb-caption">${escapeHtml(coupleName())}</p>
      <div id="lbDots" class="lb-dots"></div>
      <div class="lb-progress"><i id="lbBar"></i></div>
    </div>
  </div>

  <!-- Editor: photos -->
  <div id="photoModal" class="modal fixed inset-0 bg-black/85 backdrop-blur-sm z-50 hidden items-center justify-center p-4" role="dialog" aria-modal="true">
    <div class="royal-card rounded-lg w-full max-w-md p-5 shadow-2xl max-h-[90vh] overflow-y-auto font-khmer-clean text-sm">
      <div class="flex items-center justify-between border-b border-line/35 pb-3 mb-4">
        <h4 class="font-khmer-title text-sm">ប្តូររូប • Portrait editor</h4>
        <button type="button" onclick="closeModal('photoModal')" aria-label="Close" class="w-8 h-8 rounded border border-line/50 text-gold">✕</button>
      </div>
      <div class="grid grid-cols-2 gap-2 mb-4">
        <button type="button" data-target-btn="groom" onclick="selectPortrait('groom')" class="gold-outline-btn rounded py-2">កូនប្រុស / Groom</button>
        <button type="button" data-target-btn="bride" onclick="selectPortrait('bride')" class="gold-outline-btn rounded py-2">កូនស្រី / Bride</button>
      </div>
      <div class="flex justify-center mb-4"><div class="w-28 h-40 overflow-hidden" style="border-radius:9999px"><img id="pmPreview" alt="Preview" style="width:100%;height:100%;object-fit:cover" /></div></div>
      <div class="space-y-3">
        <div class="p-3 rounded bg-shade/25 border border-line/40 space-y-2">
          <p class="font-semibold text-gold">១. Upload</p>
          <input id="pmFile" type="file" accept="image/*" class="block w-full text-xs" onchange="handlePortraitUpload(event)" />
          <p class="text-[12px] text-inkm">រូបនឹងត្រូវបង្រួមទៅ 900px ដោយស្វ័យប្រវត្តិ។</p>
        </div>
        <div class="p-3 rounded bg-shade/25 border border-line/40 space-y-2">
          <p class="font-semibold text-gold">២. ពីអាល់ប៊ុម / From album</p>
          <div id="pmAlbum" class="grid grid-cols-4 gap-1.5"></div>
        </div>
        <div class="p-3 rounded bg-shade/25 border border-line/40 space-y-2">
          <p class="font-semibold text-gold">៣. Zoom &amp; position</p>
          <label class="flex justify-between text-[12px]">Zoom <span id="pmZoomVal"></span></label>
          <input id="pmZoom" type="range" min="1" max="3" step="0.05" class="w-full" oninput="updateCrop()" />
          <label class="flex justify-between text-[12px]">X <span id="pmXVal"></span></label>
          <input id="pmX" type="range" min="0" max="100" step="1" class="w-full" oninput="updateCrop()" />
          <label class="flex justify-between text-[12px]">Y <span id="pmYVal"></span></label>
          <input id="pmY" type="range" min="0" max="100" step="1" class="w-full" oninput="updateCrop()" />
        </div>
        <div class="p-3 rounded bg-shade/25 border border-line/40 space-y-2">
          <p class="font-semibold text-gold">៤. រូបផ្សេងៗ / All photos (cover, hero, gallery)</p>
          <p class="text-[12px] text-inkm">ចុចលើរូបដើម្បីប្តូរ / Tap a photo to replace it.</p>
          <div id="pmSlots" class="grid grid-cols-3 gap-1.5"></div>
          <input id="slotFile" type="file" accept="image/*" class="hidden" onchange="handleSlotUpload(event)" />
        </div>
        <div class="flex justify-between pt-1">
          <button type="button" onclick="resetPortrait()" class="gold-outline-btn rounded py-2 px-3 text-xs">Reset</button>
          <button type="button" onclick="closeModal('photoModal')" class="gold-foil-btn rounded py-2 px-5 text-xs">រួចរាល់ / Done</button>
        </div>
        <p class="text-[12px] text-inkm leading-relaxed">ការកែប្រែនៅលើឧបករណ៍នេះប៉ុណ្ណោះ។ ចុច <b>Export</b> ដើម្បីទាញយក <b>data.js</b> ថ្មី រួចដាក់ជំនួសក្នុង folder គម្រោង — ភ្ញៀវទើបឃើញ។</p>
      </div>
    </div>
  </div>

  <!-- Editor: gift QR -->
  <div id="giftModal" class="modal fixed inset-0 bg-black/85 backdrop-blur-sm z-50 hidden items-center justify-center p-4" role="dialog" aria-modal="true">
    <div class="royal-card rounded-lg w-full max-w-md p-5 shadow-2xl max-h-[90vh] overflow-y-auto font-khmer-clean text-sm text-left">
      <div class="flex items-center justify-between border-b border-line/35 pb-3 mb-4">
        <h4 class="font-khmer-title text-sm">ចំណងដៃ • KHQR</h4>
        <button type="button" onclick="closeModal('giftModal')" aria-label="Close" class="w-8 h-8 rounded border border-line/50 text-gold">✕</button>
      </div>
      <div class="space-y-3">
        <div class="p-3 rounded bg-shade/25 border border-line/40 space-y-2">
          <p class="font-semibold text-gold">១. រូប KHQR / QR image</p>
          <p class="text-[12px] text-inkm">Screenshot ពីកម្មវិធីធនាគារ (ABA, ACLEDA, Wing, Bakong…) ក៏បាន។</p>
          <div class="flex items-center gap-3">
            <div class="w-24 h-24 rounded bg-white border border-line/50 flex items-center justify-center overflow-hidden shrink-0">
              <img id="gmPreview" alt="" class="max-w-full max-h-full object-contain hidden" />
              <span id="gmNone" class="text-[11px] text-[#9a8460] text-center px-1">No QR</span>
            </div>
            <div class="space-y-2">
              <input id="gmFile" type="file" accept="image/*" class="block w-full text-xs" onchange="handleQrUpload(event)" />
              <button type="button" onclick="removeQr()" class="gold-outline-btn rounded py-1 px-3 text-xs">លុប QR / Remove</button>
            </div>
          </div>
        </div>
        <div class="p-3 rounded bg-shade/25 border border-line/40 space-y-2">
          <p class="font-semibold text-gold">២. ធនាគារ និងលេខគណនី / Bank &amp; account (optional)</p>
          <label class="block text-[12px]">ធនាគារ / Bank
            <input id="gmBank" type="text" maxlength="40" oninput="updateGiftField('bank', this.value)" class="mt-1 w-full rounded border border-line/60 bg-[#fffdf9] px-3 py-2 text-[#2c2418]" /></label>
          <label class="block text-[12px]">លេខគណនី / Account number
            <input id="gmAcc" type="text" maxlength="40" inputmode="numeric" oninput="updateGiftField('account', this.value)" class="mt-1 w-full rounded border border-line/60 bg-[#fffdf9] px-3 py-2 text-[#2c2418]" /></label>
        </div>
        <p class="text-[12px] text-inkm leading-relaxed">ផ្នែក «ចំណងដៃ» បង្ហាញតែពេលមាន QR។ ចុច <b>Export</b> ដើម្បីរក្សាទុកក្នុង data.js។</p>
        <div class="flex justify-end"><button type="button" onclick="closeModal('giftModal')" class="gold-foil-btn rounded py-2 px-5 text-xs">រួចរាល់ / Done</button></div>
      </div>
    </div>
  </div>

  <!-- Editor: guest links -->
  <div id="linkModal" class="modal fixed inset-0 bg-black/85 backdrop-blur-sm z-50 hidden items-center justify-center p-4" role="dialog" aria-modal="true">
    <div class="royal-card rounded-lg w-full max-w-md p-5 shadow-2xl font-khmer-clean text-sm">
      <div class="flex items-center justify-between border-b border-line/35 pb-3 mb-4">
        <h4 class="font-khmer-title text-sm">Link សម្រាប់ភ្ញៀវ • Guest links</h4>
        <button type="button" onclick="closeModal('linkModal')" aria-label="Close" class="w-8 h-8 rounded border border-line/50 text-gold">✕</button>
      </div>
      <label for="glNames" class="block mb-1">ឈ្មោះភ្ញៀវ (មួយបន្ទាត់មួយនាក់) / One guest per line</label>
      <textarea id="glNames" rows="5" class="w-full rounded border border-line/60 bg-[#fffdf9] px-3 py-2 text-[#2c2418]" placeholder="Sovichet&#10;លោក ចាន់ ធីតា"></textarea>
      <button type="button" onclick="makeGuestLinks()" class="mt-2 w-full gold-foil-btn rounded py-2">បង្កើត Link / Generate</button>
      <textarea id="glOut" rows="6" readonly class="mt-3 w-full rounded border border-line/60 bg-[#fffdf9] px-3 py-2 text-[12px] text-[#2c2418]"></textarea>
      <button type="button" onclick="copyText(document.getElementById('glOut').value)" class="mt-2 w-full gold-outline-btn rounded py-2">ចម្លង / Copy all</button>
    </div>
  </div>

  <div id="toast" role="status" class="hidden"></div>`;
}

let toastTimer;
function toast(msg) {
  const el = $("toast");
  el.textContent = msg; el.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add("hidden"), 2800);
}

/* =====================================================================
   Rendering
   ===================================================================== */
function applyText() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-label]").forEach((el) => el.setAttribute("aria-label", t(el.dataset.i18nLabel)));
  document.querySelectorAll("[data-mono]").forEach((el) => { el.textContent = D.names.monogram[lang] || D.names.monogram.en; });
  const khmerName = /[ក-៿]/.test(guestName());
  document.querySelectorAll(".guest-name").forEach((el) => { el.textContent = guestName(); el.classList.toggle("is-khmer", khmerName); });
  $("wishMsg").placeholder = t("wish_ph");
  // Personal link (?to=Name): the name is already known, so hide the name box.
  if (guestParam) { $("rsvpName").value = guestParam; $("wishName").value = guestParam; }
  document.querySelectorAll(".name-row").forEach((r) => r.classList.toggle("hidden", !!guestParam));
  document.querySelectorAll(".as-guest").forEach((p) => { p.classList.toggle("hidden", !guestParam); p.textContent = t("as_guest") + " " + guestParam; });
  $("askName").classList.toggle("hidden", !!urlName);
  $("askNameLabel").textContent = t(guestParam ? "name_change" : "name_ask");
  $("askNameInput").placeholder = t("name_ph");
  renderDayBanner();
  renderAgenda(); renderDress(); renderGallery(); renderGift(); renderDrawer(); renderRsvp(); renderWishes(); updateCountdown();
  updateTimeline();
  fitNames();
}

function renderAgenda() {
  $("agendaList").innerHTML = D.program.map((a, i) => `
    <li class="${a.main ? "pg-main" : ""}" style="--i:${i}">
      <span class="pg-time">${escapeHtml(a[lang + "_t"])}</span>
      <span class="pg-dot" aria-hidden="true"></span>
      <p class="pg-text t-body">${escapeHtml(a[lang])}${a.main ? ` <span class="pg-badge">${escapeHtml(t("agenda_main"))}</span>` : ""}</p>
    </li>`).join("");
}

function renderDress() {
  const d = D.dress;
  $("sec-dress").classList.toggle("hidden", !d);
  if (!d) return;
  $("dressText").textContent = d[lang] || d.km;
  const colors = d.colors || [];
  $("dressColorsTitle").classList.toggle("hidden", !colors.length);
  $("dressSwatches").innerHTML = colors.map((c) =>
    `<span class="sw"><i style="background:${escapeHtml(c.hex)}"></i>${escapeHtml(c[lang] || c.km)}<small>${escapeHtml(c.hex.toUpperCase())}</small></span>`).join("");
}

function renderGallery() {
  const n = gallery.length;
  $("galleryGrid").innerHTML = gallery.map((g, i) => {
    const wide = i === 0 || (i === n - 1 && (n - 1) % 2 === 1);
    return `
    <button type="button" onclick="openLightbox(${i})" style="--i:${i}" class="g-tile${wide ? " wide" : ""}">
      <img src="${escapeHtml(photoSrc(g.key))}" onerror="dropGalleryItem('${escapeHtml(g.key)}')" loading="lazy" alt="${escapeHtml(coupleName())} — photo ${i + 1}" style="object-position:${escapeHtml(g.pos || "center")}" />
    </button>`;
  }).join("");
}

/* A photo that fails to load is removed from the gallery instead of leaving an empty tile. */
function dropGalleryItem(key) {
  if (!gallery.some((g) => g.key === key)) return;
  gallery = gallery.filter((g) => g.key !== key);
  renderGallery();
}

/* ---------- Wedding gift (one KHQR) ---------- */
function renderGift() {
  $("sec-gift").classList.toggle("hidden", !gift.qr);
  if (!gift.qr) return;
  const g = gift;
  $("giftCard").innerHTML = `
    <figure class="qr-show"><img src="${escapeHtml(g.qr)}" alt="KHQR${g.name ? " — " + escapeHtml(g.name) : ""}" /></figure>
    ${g.account ? `<p class="gift-acc">${escapeHtml([g.bank, g.account].filter(Boolean).join(" • "))}</p>` : ""}
    <div class="gift-btns ${g.account ? "btn-row" : ""}">
      <button type="button" onclick="saveQr()" class="btn btn-solid btn-wide">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>
        <span>${escapeHtml(t("btn_save_qr"))}</span>
      </button>
      ${g.account ? `<button type="button" onclick="copyText(gift.account, t('t_acc_copied'))" class="btn btn-ghost">${ICON.copy}<span>${escapeHtml(t("btn_copy_acc"))}</span></button>` : ""}
    </div>`;
}
function saveQr() {
  const ext = /\.svg$/i.test(gift.qr) ? "svg" : gift.qr.startsWith("data:image/png") || /\.png$/i.test(gift.qr) ? "png" : "jpg";
  const a = Object.assign(document.createElement("a"), { href: gift.qr, download: `KHQR-${D.id}.${ext}` });
  document.body.appendChild(a); a.click(); a.remove();
}

/* Editor: gift QR */
function fillGiftEditor() {
  $("gmPreview").src = gift.qr || ""; $("gmPreview").classList.toggle("hidden", !gift.qr); $("gmNone").classList.toggle("hidden", !!gift.qr);
  $("gmAcc").value = gift.account || ""; $("gmBank").value = gift.bank || "";
}
function saveGift() {
  if (!store.set("gift", gift)) toast("QR too large to keep after reload — Export now to save it.");
  renderGift(); renderDrawer();
}
function updateGiftField(field, value) { gift[field] = value.trim(); saveGift(); }
function removeQr() { gift.qr = ""; fillGiftEditor(); saveGift(); }
function handleQrUpload(e) {
  const file = e.target.files && e.target.files[0];
  e.target.value = "";
  if (!file) return;
  const img = new Image();
  img.onload = () => {
    // Keep QR edges sharp: PNG, at most 900px; fall back to high-quality JPEG if the PNG is huge.
    const r = Math.min(1, 900 / Math.max(img.width, img.height));
    const c = Object.assign(document.createElement("canvas"), { width: Math.round(img.width * r), height: Math.round(img.height * r) });
    const ctx = c.getContext("2d"); ctx.imageSmoothingEnabled = r < 1; ctx.drawImage(img, 0, 0, c.width, c.height);
    URL.revokeObjectURL(img.src);
    let url = c.toDataURL("image/png");
    if (url.length > 900000) url = c.toDataURL("image/jpeg", 0.92);
    gift.qr = url;
    fillGiftEditor(); saveGift();
    toast("បានដាក់ QR / QR added");
  };
  img.onerror = () => { URL.revokeObjectURL(img.src); toast("Cannot read this image file."); };
  img.src = URL.createObjectURL(file);
}

function renderDrawer() {
  $("drawerLinks").innerHTML = SECTIONS.filter(([id]) => $(id) && !$(id).classList.contains("hidden")).map(([id, k], i) =>
    `<button type="button" onclick="jumpTo('${id}')" class="p-2.5 rounded-lg bg-shade/25 hover:bg-shade/40 text-left text-ink">${lang === "km" ? toKhmerDigits(i + 1) : i + 1}. ${escapeHtml(t(k))}</button>`
  ).join("");
}

function applyPhotos() {
  document.querySelectorAll("img[data-photo]").forEach((img) => {
    const key = img.dataset.photo, fb = img.dataset.fallback;
    if (fb) img.onerror = () => { img.onerror = null; img.src = photoSrc(fb); };
    img.src = photoSrc(key);
  });
  document.querySelectorAll("img[data-portrait]").forEach((img) => paintPortrait(img, portraits[img.dataset.portrait]));
}

function paintPortrait(img, p) {
  img.src = photoSrc(p.photo);
  img.style.objectPosition = `${p.x}% ${p.y}%`;
  img.style.transformOrigin = `${p.x}% ${p.y}%`;
  img.style.transform = `scale(${p.zoom})`;
}

function setTheme(name) {
  if (!T.themes.some((th) => th.id === name)) name = T.themes[0].id;
  theme = name;
  document.body.dataset.theme = name;
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.content = getComputedStyle(document.body).getPropertyValue("--bg").trim();
  document.querySelectorAll("[data-theme-btn]").forEach((b) => b.classList.toggle("is-selected", b.dataset.themeBtn === name));
  if (isEditor) store.set("theme_" + T.id, name);
}

function toggleLanguage() {
  lang = lang === "km" ? "en" : "km";
  applyText();
}

/* =====================================================================
   Cover
   ===================================================================== */
const OPEN_MS = T.openMs || [200, 950];   // [pause after tap, cover animation]
let gateTimers = [];
function clearGateTimers() { gateTimers.forEach(clearTimeout); gateTimers = []; }
function openGate() {
  const g = $("gate"), btn = $("btnOpen");
  if (g.classList.contains("gates-open") || btn.classList.contains("opening")) return;
  if (!music.on && !(isPreview && window.self !== window.top)) startMusic();  // must run inside the tap for iPhone; stay quiet in embedded home/ iframes
  btn.classList.add("opening");
  gateTimers.push(setTimeout(() => {
    g.classList.add("gates-open");
    document.body.classList.remove("gate-locked");
    gateTimers.push(setTimeout(() => { g.classList.add("pointer-events-none", "opacity-0"); g.setAttribute("aria-hidden", "true"); showNav(true); renderDayBanner(); }, OPEN_MS[1]));
  }, OPEN_MS[0]));
}
function replayGate() {
  clearGateTimers();
  const g = $("gate");
  g.classList.remove("pointer-events-none", "opacity-0", "gates-open", "intro");
  $("btnOpen").classList.remove("opening");
  void g.offsetWidth; g.classList.add("intro");   // replay the entrance
  g.removeAttribute("aria-hidden");
  document.body.classList.add("gate-locked");
  showNav(false);
  renderDayBanner();
  window.scrollTo({ top: 0 });
  $("btnOpen").focus();
}

/* =====================================================================
   Modals (Esc + backdrop close)
   ===================================================================== */
let lastFocus = null;
function openModal(id) {
  lastFocus = document.activeElement;
  const m = $(id);
  clearTimeout(m._closeTimer);
  m.classList.remove("hidden", "closing"); m.classList.add("flex");
  document.body.classList.add("modal-open");
  const f = m.querySelector("button, input, textarea"); if (f) f.focus();
  if (id === "photoModal") selectPortrait(currentTarget);
  if (id === "giftModal") fillGiftEditor();
}
function closeModal(id) {
  const m = $(id);
  if (m.classList.contains("hidden")) return;
  if (id === "lightbox") stopSlideshow();
  m.classList.add("closing");
  clearTimeout(m._closeTimer);
  m._closeTimer = setTimeout(() => {
    m.classList.add("hidden"); m.classList.remove("flex", "closing");
    if (![...document.querySelectorAll(".modal")].some((x) => !x.classList.contains("hidden"))) document.body.classList.remove("modal-open");
  }, 200);
  if (lastFocus && lastFocus.focus) lastFocus.focus();
}
function jumpTo(id) {
  if (!$("drawer").classList.contains("hidden")) closeModal("drawer");
  $(id).scrollIntoView({ behavior: "smooth", block: "start" });
}

/* =====================================================================
   Photo viewer: sliding track, swipe that follows the finger, slideshow
   ===================================================================== */
const SLIDE_MS = 4200;
const ICON_PAUSE = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4.5" width="4" height="15" rx="1"/><rect x="14" y="4.5" width="4" height="15" rx="1"/></svg>';
let lbIndex = 0, slideTimer = null;

function buildLightbox() {
  $("lbTrack").innerHTML = gallery.map((g, i) =>
    `<figure class="lb-slide"><img src="${escapeHtml(photoSrc(g.key))}" alt="${escapeHtml(coupleName())} — photo ${i + 1}" draggable="false" /></figure>`).join("");
  $("lbDots").innerHTML = gallery.map((g, i) =>
    `<button type="button" class="lb-dot" aria-label="Photo ${i + 1}" onclick="stopSlideshow(); goLightbox(${i})"></button>`).join("");
}
function openLightbox(i, autoplay) {
  if (!gallery.length) return;
  buildLightbox();
  openModal("lightbox");
  goLightbox(i, true);
  if (autoplay) startSlideshow(); else setPlayIcon(false);
}
function goLightbox(i, instant) {
  const n = gallery.length, track = $("lbTrack");
  const wrap = i < 0 || i >= n;
  lbIndex = (i + n) % n;
  if (instant || wrap) track.style.transition = "none";
  track.style.transform = `translateX(${-lbIndex * 100}%)`;
  if (instant || wrap) {
    void track.offsetWidth; track.style.transition = "";
    if (wrap && !instant && track.animate) track.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 420, easing: "ease-out" });
  }
  $("lbCount").textContent = `${lbIndex + 1} / ${n}`;
  [...$("lbDots").children].forEach((d, k) => d.classList.toggle("on", k === lbIndex));
  [...track.children].forEach((s, k) => s.classList.toggle("active", k === lbIndex));
  if (slideTimer) restartBar();
}
function stepLightbox(d) { const playing = !!slideTimer; goLightbox(lbIndex + d); if (playing) startSlideshow(); }
function setPlayIcon(playing) {
  $("lbPlay").innerHTML = playing ? ICON_PAUSE : ICON.play;
  $("lbPlay").setAttribute("aria-label", playing ? "Pause slideshow" : "Play slideshow");
  $("lightbox").classList.toggle("playing", playing);
}
function restartBar() {
  const b = $("lbBar");
  b.style.transition = "none"; b.style.width = "0";
  void b.offsetWidth;
  b.style.transition = `width ${SLIDE_MS}ms linear`; b.style.width = "100%";
}
function startSlideshow() {
  stopSlideshow();
  setPlayIcon(true); restartBar();
  slideTimer = setInterval(() => goLightbox(lbIndex + 1), SLIDE_MS);
}
function stopSlideshow() {
  clearInterval(slideTimer); slideTimer = null;
  setPlayIcon(false);
  const b = $("lbBar"); b.style.transition = "none"; b.style.width = "0";
}
function toggleSlideshow() { slideTimer ? stopSlideshow() : startSlideshow(); }

function setupLightboxSwipe() {
  const stage = $("lbStage"), track = $("lbTrack");
  let x0 = null, y0 = 0, dx = 0, dragging = false, moved = false;
  stage.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; dx = 0; dragging = false; moved = false; }, { passive: true });
  stage.addEventListener("touchmove", (e) => {
    if (x0 === null) return;
    const mx = e.touches[0].clientX - x0, my = e.touches[0].clientY - y0;
    if (!dragging && Math.abs(mx) > 8 && Math.abs(mx) > Math.abs(my)) { dragging = true; stopSlideshow(); track.style.transition = "none"; }
    if (dragging) { dx = mx; moved = true; track.style.transform = `translateX(calc(${-lbIndex * 100}% + ${dx}px))`; }
  }, { passive: true });
  stage.addEventListener("touchend", () => {
    if (dragging) {
      track.style.transition = "";
      if (Math.abs(dx) > stage.clientWidth * 0.18) goLightbox(lbIndex + (dx < 0 ? 1 : -1)); else goLightbox(lbIndex);
    }
    x0 = null; dragging = false;
  });
  // Tap on the dark area around the photo closes the viewer
  stage.addEventListener("click", (e) => {
    if (moved) { moved = false; return; }
    if (e.target.classList.contains("lb-slide") || e.target === stage) closeModal("lightbox");
  });
}

/* =====================================================================
   Music — D.musicUrl, or a soft pentatonic chime if the file is missing
   ===================================================================== */
const music = { on: false, ctx: null, timer: null, step: 0, audio: null };
const PENTA = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25];
const MELODY = [0, 2, 3, 4, 5, 4, 3, 2, 1, 3, 4, 6, 5, 3, 2, 0];
const MUSIC_VOLUME = 0.55;
function chime(freq) {
  const c = music.ctx, now = c.currentTime;
  const o = c.createOscillator(), g = c.createGain();
  o.type = "sine"; o.frequency.setValueAtTime(freq, now);
  g.gain.setValueAtTime(0.0001, now);
  g.gain.exponentialRampToValueAtTime(0.04, now + 0.08);
  g.gain.exponentialRampToValueAtTime(0.0005, now + 2.2);
  o.connect(g); g.connect(c.destination); o.start(now); o.stop(now + 2.3);
}
function startMusic() {
  try {
    if (D.musicUrl && !music.failed) {
      if (!music.audio) {
        music.audio = new Audio(D.musicUrl);
        music.audio.loop = true;
        music.audio.preload = "auto";
        music.audio.addEventListener("error", onAudioFail);   // file missing or unplayable: use the chime
      }
      music.audio.volume = 0;
      const p = music.audio.play();
      if (p) p.catch((e) => {
        cancelAnimationFrame(music.fadeRaf);
        if (music.audio.error || e.name === "NotSupportedError") onAudioFail();
        else { music.on = false; syncMusicBtn(); }   // autoplay refused: guest can tap the music button
      });
      fadeVolume(music.audio, MUSIC_VOLUME, 1800);
    } else {
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      music.ctx = music.ctx || new AC();
      if (music.ctx.state === "suspended") music.ctx.resume();
      clearInterval(music.timer);
      chime(PENTA[MELODY[music.step]]);
      music.timer = setInterval(() => { music.step = (music.step + 1) % MELODY.length; chime(PENTA[MELODY[music.step]]); }, 1200);
    }
    music.on = true;
  } catch (e) { music.on = false; }
  syncMusicBtn();
}
function stopMusic() {
  music.on = false; clearInterval(music.timer);
  if (music.audio) fadeVolume(music.audio, 0, 400, () => { if (!music.on) music.audio.pause(); });
  syncMusicBtn();
}
function onAudioFail() {
  if (music.failed) return;
  music.failed = true;
  try { music.audio.pause(); } catch (e) {}
  if (music.on) { music.on = false; startMusic(); }
}
/* Smooth volume ramp (iPhone ignores volume and simply plays/pauses) */
function fadeVolume(audio, target, ms, done) {
  cancelAnimationFrame(music.fadeRaf);
  const from = audio.volume, t0 = performance.now();
  const step = (now) => {
    const k = Math.min(1, (now - t0) / ms);
    try { audio.volume = from + (target - from) * k; } catch (e) {}
    if (k < 1) music.fadeRaf = requestAnimationFrame(step); else if (done) done();
  };
  music.fadeRaf = requestAnimationFrame(step);
}
function syncMusicBtn() {
  $("musicIcon").innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
    + '<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>'
    + (music.on ? "" : '<path d="M3 3l18 18"/>') + "</svg>";
  $("btnMusic").setAttribute("aria-pressed", String(music.on));
}
function toggleMusic() { music.on ? stopMusic() : startMusic(); toast(t(music.on ? "t_music_on" : "t_music_off")); }
document.addEventListener("visibilitychange", () => { if (document.hidden && music.on) { stopMusic(); music.resume = true; } else if (!document.hidden && music.resume) { music.resume = false; startMusic(); } });

/* =====================================================================
   Countdown
   ===================================================================== */
function flipTo(el, v) {
  if (el.textContent === v) return;
  el.textContent = v;
  el.classList.remove("flip"); void el.offsetWidth; el.classList.add("flip");
}
function updateCountdown() {
  const start = new Date(D.reception.start).getTime();
  const end = new Date(D.reception.end).getTime();
  const now = nowMs();
  if (now >= start) {
    $("cdGrid").classList.add("hidden"); $("cdSub").classList.add("hidden");
    $("cdDone").classList.remove("hidden");
    $("cdDone").textContent = t(now < end + 6 * 3600e3 ? "cd_today" : "cd_past");
    return;
  }
  let s = Math.floor((start - now) / 1000);
  const d = Math.floor(s / 86400); s %= 86400;
  const h = Math.floor(s / 3600); s %= 3600;
  const m = Math.floor(s / 60); s %= 60;
  const fmt = (v) => (lang === "km" ? toKhmerDigits(String(v).padStart(2, "0")) : String(v).padStart(2, "0"));
  flipTo($("cdD"), fmt(d)); flipTo($("cdH"), fmt(h)); flipTo($("cdM"), fmt(m)); flipTo($("cdS"), fmt(s));
}

/* =====================================================================
   Calendar + map + share
   ===================================================================== */
const mapHrefFor = () => D.mapUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(D.mapQuery)}`;
function setupLinks() {
  document.querySelectorAll(".map-link").forEach((a) => (a.href = mapHrefFor()));
  const z = (iso) => new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const start = z(D.reception.start), end = z(D.reception.end);
  $("gcalLink").href = "https://calendar.google.com/calendar/render?action=TEMPLATE"
    + "&text=" + encodeURIComponent(D.calendarTitle)
    + "&dates=" + start + "/" + end
    + "&location=" + encodeURIComponent(D.calendarLocation)
    + "&details=" + encodeURIComponent("សិរីមង្គលអាពាហ៍ពិពាហ៍ • " + location.href.split("#")[0]);
  const esc = (s) => s.replace(/\\/g, "\\\\").replace(/([,;])/g, "\\$1");
  const ics = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//" + D.id + "//Wedding//EN", "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    "UID:" + D.id + "-" + start + "@wedding",
    "DTSTAMP:" + z(new Date().toISOString()),
    "DTSTART:" + start, "DTEND:" + end,
    "SUMMARY:" + esc(D.calendarTitle),
    "LOCATION:" + esc(D.calendarLocation),
    "BEGIN:VALARM", "TRIGGER:-PT3H", "ACTION:DISPLAY", "DESCRIPTION:" + esc(D.calendarTitle), "END:VALARM",
    "END:VEVENT", "END:VCALENDAR"
  ].join("\r\n");
  $("icsLink").href = "data:text/calendar;charset=utf-8," + encodeURIComponent(ics);
}

/* Live Google map: inserted only when the guest taps the map box */
function loadMap() {
  $("mapBox").innerHTML = `<iframe title="Map" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen
    src="https://www.google.com/maps?q=${encodeURIComponent(D.mapQuery)}&output=embed"></iframe>`;
}

async function shareInvitation() {
  const url = location.href.split("#")[0];
  const data = { title: D.share.title, text: D.share.text, url };
  if (navigator.share) { try { await navigator.share(data); return; } catch (e) { if (e.name === "AbortError") return; } }
  copyText(url);
}
function copyText(s, msg) {
  if (!s) return;
  (navigator.clipboard ? navigator.clipboard.writeText(s) : Promise.reject())
    .then(() => toast(msg || t("t_copied")))
    .catch(() => { const ta = Object.assign(document.createElement("textarea"), { value: s }); document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove(); toast(msg || t("t_copied")); });
}

/* =====================================================================
   RSVP + wishes
   ===================================================================== */
function send(payload) {
  if (!D.endpoint || isPreview) return Promise.resolve(false);
  return fetch(D.endpoint, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(payload) })
    .then(() => true).catch(() => false);
}

/* attending: "yes" | "maybe" | "no" (older saved answers were true / false) */
const attendOf = (rec) => (rec.attending === true ? "yes" : rec.attending === false ? "no" : rec.attending);
function syncRsvpCount() {
  $("rsvpCountRow").classList.toggle("hidden", $("rsvpForm").attend.value === "no");
}
function submitRsvp(e) {
  e.preventDefault();
  const name = $("rsvpName").value.trim();
  const attending = $("rsvpForm").attend.value;
  if (!name || !attending) return;
  const count = attending === "no" ? 0 : Number($("rsvpCount").value);
  const rec = { name, attending, count, message: $("rsvpMsg").value.trim(), ts: Date.now() };
  store.set("rsvp_" + guestKey, rec);
  lastRsvp = rec;
  send({ type: "rsvp", guestKey, ...rec });
  renderRsvp(); toast(t("t_rsvp"));
}
let lastRsvp = null;   // preview mode keeps the answer in memory only
function resetRsvp() { store.set("rsvp_" + guestKey, null); lastRsvp = null; renderRsvp(); }
function renderRsvp() {
  const rec = isPreview ? lastRsvp : store.get("rsvp_" + guestKey);
  $("rsvpForm").classList.toggle("hidden", !!rec);
  $("rsvpDone").classList.toggle("hidden", !rec);
  if (!rec) return;
  const a = attendOf(rec);
  $("rsvpDoneText").textContent = a === "yes" ? t("rsvp_done_yes")(rec.name, rec.count) : t(a === "maybe" ? "rsvp_done_maybe" : "rsvp_done_no")(rec.name);
}

let remoteWishes = [], previewWishes = [];
function localWishes() { return isPreview ? previewWishes : store.get("wishes_" + guestKey) || []; }
function renderWishes() {
  const mine = localWishes();
  const seen = new Set(remoteWishes.map((w) => w.name + "|" + w.message));
  const all = mine.filter((w) => !seen.has(w.name + "|" + w.message)).concat(remoteWishes);
  const fmtDate = (ts) => {
    if (!ts) return "";
    if (Date.now() - new Date(ts).getTime() < 120000) return t("just_now");
    return new Date(ts).toLocaleDateString(lang === "km" ? "km-KH" : "en-GB", { day: "numeric", month: "short", year: "numeric" });
  };
  $("wishList").innerHTML = all.length ? all.map((w) => `
    <div class="wish">
      <div class="wish-h"><b>${escapeHtml(w.name)}</b><span>${escapeHtml(fmtDate(w.ts))}</span></div>
      <p class="t-body">${escapeHtml(w.message)}</p>
    </div>`).join("")
    : `<p class="empty t-body">${escapeHtml(t("wish_empty"))}</p>`;
}
function submitWish(e) {
  e.preventDefault();
  const name = $("wishName").value.trim(), message = $("wishMsg").value.trim();
  if (!name || !message) return;
  const w = { name, message, ts: new Date().toISOString() };
  if (isPreview) previewWishes = [w].concat(previewWishes);
  else store.set("wishes_" + guestKey, [w].concat(localWishes()).slice(0, 20));
  send({ type: "wish", guestKey, ...w });
  $("wishMsg").value = "";
  renderWishes(); toast(t("t_wish"));
}
function loadRemoteWishes() {
  if (!D.endpoint) return;
  fetch(D.endpoint).then((r) => r.json()).then((list) => {
    if (Array.isArray(list)) { remoteWishes = list.filter((w) => w && w.name && w.message); renderWishes(); }
  }).catch(() => {});
}

/* =====================================================================
   Editor (only with ?edit=1)
   ===================================================================== */
let currentTarget = "groom";
const allPhotoKeys = () => Object.keys(D.photos).concat(Object.keys(uploads).filter((k) => !D.photos[k]));
function selectPortrait(which) {
  currentTarget = which;
  document.querySelectorAll("[data-target-btn]").forEach((b) => b.classList.toggle("is-selected", b.dataset.targetBtn === which));
  const p = portraits[which];
  $("pmZoom").value = p.zoom; $("pmX").value = p.x; $("pmY").value = p.y;
  $("pmAlbum").innerHTML = allPhotoKeys().map((k) =>
    `<button type="button" onclick="pickAlbum('${escapeHtml(k)}')" class="h-14 rounded overflow-hidden border ${p.photo === k ? "border-gold border-2" : "border-line/50"}"><img src="${escapeHtml(photoSrc(k))}" alt="${escapeHtml(k)}" class="w-full h-full object-cover" onerror="this.parentElement.remove()" /></button>`
  ).join("");
  updateCrop(true);
  renderSlots();
}
function pickAlbum(k) { portraits[currentTarget].photo = k; store.set("portraits", portraits); selectPortrait(currentTarget); }
function updateCrop(skipSave) {
  const p = portraits[currentTarget];
  p.zoom = parseFloat($("pmZoom").value); p.x = +$("pmX").value; p.y = +$("pmY").value;
  $("pmZoomVal").textContent = p.zoom.toFixed(2) + "×"; $("pmXVal").textContent = p.x + "%"; $("pmYVal").textContent = p.y + "%";
  paintPortrait($("pmPreview"), p);
  document.querySelectorAll(`img[data-portrait="${currentTarget}"]`).forEach((img) => paintPortrait(img, p));
  if (!skipSave) store.set("portraits", portraits);
}
function resetPortrait() { portraits[currentTarget] = { ...D.portraits[currentTarget] }; store.set("portraits", portraits); selectPortrait(currentTarget); }

/* Read an image file, shrink it so the longest side is at most `max` px, return a JPEG data URL. */
function readScaled(file, max, done) {
  const img = new Image();
  img.onload = () => {
    const r = Math.min(1, max / Math.max(img.width, img.height));
    const c = Object.assign(document.createElement("canvas"), { width: Math.round(img.width * r), height: Math.round(img.height * r) });
    c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
    URL.revokeObjectURL(img.src);
    done(c.toDataURL("image/jpeg", 0.85));
  };
  img.onerror = () => { URL.revokeObjectURL(img.src); toast("Cannot read this image file."); };
  img.src = URL.createObjectURL(file);
}
function saveUploads() {
  if (!store.set("uploads", uploads)) toast("Photos too large to keep after reload — Export now to save them.");
}
function handlePortraitUpload(e) {
  const file = e.target.files && e.target.files[0];
  e.target.value = "";
  if (!file) return;
  readScaled(file, 900, (url) => {
    const key = "upload_" + currentTarget;
    uploads[key] = url;
    saveUploads();
    portraits[currentTarget] = { photo: key, zoom: 1, x: 50, y: 20 };
    store.set("portraits", portraits);
    selectPortrait(currentTarget);
  });
}

let slotTarget = null;
function renderSlots() {
  $("pmSlots").innerHTML = Object.keys(D.photos).map((k) => `
    <button type="button" onclick="pickSlot('${k}')" class="relative rounded overflow-hidden border border-line/50" style="height:5.5rem">
      <img src="${escapeHtml(photoSrc(k))}" alt="" class="w-full h-full object-cover" onerror="this.style.visibility='hidden'" />
      <span class="absolute bottom-0 inset-x-0 px-1" style="background:rgba(0,0,0,.72);color:#f4d78c;font-size:11px;line-height:1.5">${escapeHtml(D.photos[k].label || k)}</span>
    </button>`).join("");
}
function pickSlot(k) { slotTarget = k; $("slotFile").click(); }
function handleSlotUpload(e) {
  const file = e.target.files && e.target.files[0];
  e.target.value = "";
  if (!file || !slotTarget) return;
  readScaled(file, 1400, (url) => {
    uploads[slotTarget] = url;
    saveUploads();
    gallery = D.gallery.slice();      // bring back a tile that was hidden because its old photo failed
    applyPhotos(); renderGallery();
    selectPortrait(currentTarget);  // refreshes album + slot thumbnails
    toast("បានប្តូររូប / Photo replaced");
  });
}

function makeGuestLinks() {
  const base = location.href.split(/[?#]/)[0];
  const extra = (T.id !== D.template ? "&template=" + encodeURIComponent(T.id) : "")
    + (theme !== D.theme ? "&theme=" + encodeURIComponent(theme) : "");
  $("glOut").value = $("glNames").value.split("\n").map((s) => s.trim()).filter(Boolean)
    .map((n) => `${n}\t${base}?to=${encodeURIComponent(n)}${extra}`).join("\n");
}

/* Export: download an updated data.js (theme, portraits, gift and any new photos baked in) */
function exportData() {
  const out = JSON.parse(JSON.stringify(D));
  out.template = T.id; out.theme = theme; out.portraits = portraits; out.gift = gift;
  const used = new Set(Object.values(portraits).map((p) => p.photo));
  Object.entries(uploads).forEach(([k, url]) => {
    if (out.photos[k]) out.photos[k].src = url;
    else if (used.has(k)) out.photos[k] = { src: url, label: k };
  });
  const js = "/* Project data — exported from the editor. Replace data.js in this project's folder with this file. */\n"
    + "window.INVITE = " + JSON.stringify(out, null, 2) + ";\n";
  const url = URL.createObjectURL(new Blob([js], { type: "text/javascript" }));
  const a = Object.assign(document.createElement("a"), { href: url, download: "data.js" });
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  toast("Exported data.js — replace the one in this project's folder.");
}

/* =====================================================================
   Page behaviour
   ===================================================================== */
/* A few slow-falling blossoms on the cover */
function spawnPetals() {
  const box = $("petals");
  if (!box || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  box.innerHTML = Array.from({ length: 10 }, () => {
    const size = 9 + Math.random() * 10, dur = 11 + Math.random() * 9;
    return `<svg class="petal" viewBox="0 0 40 40" style="left:${Math.random() * 96}%;width:${size}px;height:${size}px;`
      + `animation-duration:${dur}s;animation-delay:${-Math.random() * dur}s;--dx:${(Math.random() - .5) * 120}px;--rot:${(Math.random() > .5 ? 1 : -1) * (180 + Math.random() * 360)}deg">`
      + `<use href="#k-blossom" /></svg>`;
  }).join("");
}

/* Nav: hidden on the cover, hides while scrolling down, comes back on scroll up / page end */
let navLastY = 0;
function showNav(on) {
  $("nav").classList.toggle("nav-hidden", !on);
  // Language pill hides with the nav while reading, but always shows on the cover
  document.querySelector(".lang-pill").classList.toggle("pill-hidden", !on && !document.body.classList.contains("gate-locked"));
}
window.addEventListener("scroll", () => {
  if (document.body.classList.contains("gate-locked")) return;
  const y = window.scrollY;
  const atEnd = window.innerHeight + y >= document.documentElement.scrollHeight - 60;
  if (atEnd || y < 120 || y < navLastY - 8) showNav(true);
  else if (y > navLastY + 8) showNav(false);
  navLastY = y;
}, { passive: true });

/* Shrink long names until they fit on one line; below the minimum size, wrap instead. */
function fitNames() {
  document.querySelectorAll("[data-fit]").forEach((el) => {
    if (!el.clientWidth) return;
    el.style.fontSize = ""; el.style.whiteSpace = "nowrap";
    const min = parseFloat(el.dataset.fit) || 11;
    let size = parseFloat(getComputedStyle(el).fontSize);
    while (el.scrollWidth > el.clientWidth + 1 && size > min) { size -= 0.5; el.style.fontSize = size + "px"; }
    if (el.scrollWidth > el.clientWidth + 1) el.style.whiteSpace = "normal";
  });
}
let fitTimer;
window.addEventListener("resize", () => { clearTimeout(fitTimer); fitTimer = setTimeout(fitNames, 150); });

/* Guest types their own name (group / Facebook links) */
function showNameForm(on) {
  $("askNameBtn").classList.toggle("hidden", on);
  $("askNameForm").classList.toggle("hidden", !on);
  if (on) { $("askNameInput").value = guestParam; $("askNameInput").focus(); }
}
function saveMyName(e) {
  e.preventDefault();
  const v = $("askNameInput").value.trim().slice(0, 60);
  store.set("myname", v || null);
  guestParam = v; guestKey = guestParam || "_";
  if (!guestParam) { $("rsvpName").value = ""; $("wishName").value = ""; }
  showNameForm(false);
  applyText();
  const n = document.querySelector("#gate .cv-name");
  if (n && n.animate) n.animate([{ opacity: 0, filter: "blur(6px)" }, { opacity: 1, filter: "blur(0)" }], { duration: 700, easing: "cubic-bezier(.22,1,.36,1)" });
}

/* Wedding-day banner */
let dayBannerClosed = false;
function renderDayBanner() {
  const el = $("dayBanner"); if (!el) return;
  const start = new Date(D.reception.start).getTime(), end = new Date(D.reception.end).getTime();
  const now = nowMs();
  const ictDay = (ms) => new Date(ms + 7 * 3600e3).toISOString().slice(0, 10);
  let key = "";
  if (ictDay(now) === ictDay(start) && now < start) key = "day_today";
  else if (now >= start && now < end) key = "day_now";
  else if (now >= end && now < end + 2 * 86400e3) key = "day_after";
  const show = key && !dayBannerClosed && !document.body.classList.contains("gate-locked");
  el.classList.toggle("on", !!show);
  const sig = key ? key + "|" + lang : "";
  if (el.dataset.rendered === sig) return;
  el.dataset.rendered = sig;
  if (!key) { el.innerHTML = ""; return; }
  el.innerHTML = `
    <svg class="db-lotus" viewBox="0 0 60 40" aria-hidden="true"><use href="#k-lotus" /></svg>
    <span class="db-text">${escapeHtml(t(key))}</span>
    ${key !== "day_after" ? `<a class="db-btn map-link" href="${escapeHtml(mapHrefFor())}" target="_blank" rel="noopener noreferrer">${escapeHtml(t("btn_map"))}</a>` : ""}
    <button type="button" class="db-x" aria-label="Close" onclick="dayBannerClosed = true; renderDayBanner()">${ICON.close}</button>`;
}

/* Timeline: the line fills and stops light up as you scroll */
function updateTimeline() {
  const list = $("agendaList"); if (!list) return;
  const r = list.getBoundingClientRect(); if (!r.height) return;
  const mid = window.innerHeight * 0.62;
  const p = Math.max(0, Math.min(1, (mid - r.top) / r.height));
  list.style.setProperty("--tl-p", p.toFixed(3));
  list.querySelectorAll("li").forEach((li) => {
    const lr = li.getBoundingClientRect();
    li.classList.toggle("lit", lr.top + 20 < mid);
    if (lr.top < window.innerHeight * 0.92) li.classList.add("in");
  });
}
let tlRaf = 0;
window.addEventListener("scroll", () => { cancelAnimationFrame(tlRaf); tlRaf = requestAnimationFrame(updateTimeline); }, { passive: true });

/* =====================================================================
   Boot
   ===================================================================== */
function boot() {
  document.body.innerHTML = pageHtml();
  document.body.classList.add("gate-locked");

  // Loading screen: until fonts + first photos are ready (max ~3.5 s)
  const t0 = performance.now();
  const hideLoader = () => { const ld = $("loader"); if (ld.classList.contains("done")) return; $("gate").classList.add("intro"); ld.classList.add("done"); };
  const ready = Promise.all([
    document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve(),
    new Promise((r) => (document.readyState === "complete" ? r() : window.addEventListener("load", r, { once: true })))
  ]);
  Promise.race([ready, new Promise((r) => setTimeout(r, 3500))]).then(() => setTimeout(hideLoader, Math.max(0, 700 - (performance.now() - t0))));
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitNames);

  document.querySelectorAll(".modal").forEach((m) => m.addEventListener("click", (e) => { if (e.target === m) closeModal(m.id); }));
  document.addEventListener("keydown", (e) => {
    const open = [...document.querySelectorAll(".modal")].find((m) => !m.classList.contains("hidden"));
    if (!open) return;
    if (e.key === "Escape") closeModal(open.id);
    if (open.id === "lightbox" && e.key === "ArrowRight") stepLightbox(1);
    if (open.id === "lightbox" && e.key === "ArrowLeft") stepLightbox(-1);
  });
  setupLightboxSwipe();
  spawnPetals();
  if (isEditor) {
    document.body.classList.add("edit-mode");
    if (!D.endpoint) $("endpointWarning").classList.remove("hidden");
    const bar = document.querySelector("header.edit-only");
    const syncBarH = () => bar && document.body.style.setProperty("--edit-h", bar.offsetHeight + "px");
    syncBarH();
    if (bar && "ResizeObserver" in window) new ResizeObserver(syncBarH).observe(bar);
    else window.addEventListener("resize", syncBarH);
  }
  setTheme(theme);
  applyPhotos();
  setupLinks();
  applyText();
  if (T.afterRender) T.afterRender();
  loadRemoteWishes();
  setInterval(() => { updateCountdown(); renderDayBanner(); }, 1000);
  syncMusicBtn();
  if (params.get("open") === "1") openGate();

  const io = "IntersectionObserver" in window ? new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { threshold: 0.12 }) : null;
  document.querySelectorAll(".reveal").forEach((el) => (io ? io.observe(el) : el.classList.add("in")));
}
document.addEventListener("DOMContentLoaded", boot);
