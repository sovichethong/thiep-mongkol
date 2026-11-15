/* =====================================================================
   PROJECT DATA — Lim Sovannkiry & Ou Lalin
   Everything specific to this couple lives here. The look comes from
   templates/<template>/ ; preview another one with ?template=royal
   (the editor ?edit=1 → Export downloads an updated copy of this file).
   ===================================================================== */
window.INVITE = {
  id: "kiry-lalin",
  storeKey: "inv_",            // keeps answers guests saved before the move to this folder
  template: "lotus",           // lotus | royal | minimal
  theme: "mocha",              // lotus: mocha | rose | sage · royal: crimson | emerald | ivory · minimal: ivory | noir
  endpoint: "",                // Google Apps Script /exec URL (see templates/README.md)
  musicUrl: "music.mp3",       // missing file → a soft built-in chime plays instead

  names: { groom: "Sovannkiry", bride: "Lalin", monogram: { km: "សល", en: "S & L" } },
  dateShort: "22 · 11 · 2026",
  venueShort: "The Grand Terrace",
  reception: { start: "2026-11-22T17:00:00+07:00", end: "2026-11-22T22:00:00+07:00" },
  mapQuery: "The Grand Terrace, Tuol Kork, Phnom Penh",
  mapUrl: "",                  // best: the exact Google Maps share link (https://maps.app.goo.gl/...)
  calendarTitle: "Wedding of Lim Sovannkiry & Ou Lalin",
  calendarLocation: "The Grand Terrace, Street 337, Boeng Kak 1, Tuol Kork, Phnom Penh",
  share: { title: "Lim Sovannkiry & Ou Lalin", text: "សិរីមង្គលអាពាហ៍ពិពាហ៍ • 22.11.2026" },

  /* Photos: key → file. Which photo goes where: */
  cover: "couple", coverBg: "sunset", hero: "boat",
  photos: {
    couple: { src: "img/couple.jpg", label: "ក្រហមមាស / Couple" },
    boat: { src: "img/boat.jpg", label: "ទំព័រដើម / Hero" },
    canopy: { src: "img/canopy.jpg", label: "ម្លប់ឈើ / Canopy" },
    sunset: { src: "img/sunset.jpg", label: "ថ្ងៃលិច / Sunset" },
    groom: { src: "img/groom.jpg", label: "កូនប្រុស / Groom" },
    bride: { src: "img/bride.jpg", label: "កូនស្រី / Bride" },
    upload_bride: { src: "img/upload_bride.jpg", label: "កូនស្រី ២ / Bride 2" }
  },
  gallery: [
    { key: "couple", pos: "center top" },
    { key: "boat", pos: "center" },
    { key: "canopy", pos: "center" },
    { key: "groom", pos: "center 20%" },
    { key: "bride", pos: "center 15%" },
    { key: "sunset", pos: "center" }
  ],
  portraits: {
    groom: { photo: "groom", zoom: 1, x: 28, y: 20 },
    bride: { photo: "upload_bride", zoom: 1, x: 50, y: 20 }
  },
  gift: { qr: "img/khqr.png", name: "KIM SOVANNKRIRY AND OU LALIN", bank: "ABA Bank", account: "019857900" },

  program: [
    { km_t: "០៦:៣០ ព្រឹក", en_t: "6:30 AM", km: "ជួបជុំភ្ញៀវកិត្តិយសដើម្បីរៀបចំ ពិធីហែជំនូន", en: "Guests gather to prepare the dowry procession" },
    { km_t: "០៧:០០ ព្រឹក", en_t: "7:00 AM", km: "ពិធីហែជំនូនចូលរោងជ័យ និង អញ្ជើញភ្ញៀវពិសាអាហារពេលព្រឹក", en: "Dowry procession into the wedding hall, followed by breakfast" },
    { km_t: "០៧:៣០ ព្រឹក", en_t: "7:30 AM", km: "ពិធីនិយាយជើងការ (ពិសាស្លាកំណត់) និងបំពាក់ចិញ្ចៀន", en: "Formal betrothal (sharing the areca nut) and exchange of rings" },
    { km_t: "០៨:៣០ ព្រឹក", en_t: "8:30 AM", km: "ពិធីសូត្រមន្តចម្រើនព្រះបរិត្ត", en: "Monks' blessing chant" },
    { km_t: "០៩:០០ ព្រឹក", en_t: "9:00 AM", km: "ពិធីកាត់សក់បង្កក់សិរី ចម្រើនកេសា", en: "Hair-cutting ceremony" },
    { km_t: "១០:៣០ ព្រឹក", en_t: "10:30 AM", km: "ពិធីបង្វិលពពិល សំពះផ្ទឹមសែនចងដៃ និង ព្រះថោងតោងស្បៃនាងនាគ", en: "Popil candle circling, Sampeah Phtem and knot-tying, and Preah Thong holding Neang Neak's sash" },
    { km_t: "១១:៣០ ថ្ងៃត្រង់", en_t: "11:30 AM", km: "អញ្ជើញភ្ញៀវកិត្តិយស ពិសាអាហារថ្ងៃត្រង់", en: "Lunch for honoured guests" },
    { km_t: "០៥:០០ ល្ងាច", en_t: "5:00 PM", km: "ទទួលបដិសណ្ឋារកិច្ចភ្ញៀវកិត្តិយស ពិសាអាហារពេលល្ងាច", en: "Evening reception and dinner", main: true }
  ],

  /* Dress code section. null hides it; colors: [] hides only the swatches. */
  dress: {
    km: "សូមស្លៀកពាក់ប្រពៃណីខ្មែរ ឬឈុតផ្លូវការ",
    en: "Traditional Khmer or formal attire",
    colors: [
      { km: "មាស", en: "Gold", hex: "#C8A165" },
      { km: "ក្រែម", en: "Cream", hex: "#EFE3CF" },
      { km: "ត្នោត", en: "Mocha", hex: "#8A5A3B" }
    ]
  },

  /* Couple-specific wording (anything here overrides the template's default text) */
  text: {
    km: {
      par_g1: "លោក លឹម អាន", par_g2: "លោកស្រី គង់ ផល្លា", par_b1: "លោក ផុន ផានិត", par_b2: "លោកស្រី ផុន ផារីណា",
      groom_name: "លឹម សុវណ្ណគិរី", bride_name: "អ៊ូ ឡាលីន", groom_alt: "Lim Sovannkiry", bride_alt: "Ou Lalin",
      inv_when: "ដែលនឹងប្រព្រឹត្តទៅថ្ងៃអាទិត្យ ១៣កើត ខែកត្តិក ឆ្នាំមមី អដ្ឋស័ក ពុទ្ធសករាជ ២៥៧០",
      inv_date: "ត្រូវនឹងថ្ងៃទី២២ ខែវិច្ឆិកា ឆ្នាំ២០២៦", inv_time: "វេលាម៉ោង ៥:០០ ល្ងាច",
      inv_at: "នៅ ដឹ ហ្គ្រេន ធឺរេស", inv_area: "ខណ្ឌទួលគោក រាជធានីភ្នំពេញ",
      cover_date: "ថ្ងៃអាទិត្យ ទី២២ ខែវិច្ឆិកា ឆ្នាំ២០២៦", cover_time: "វេលាម៉ោង ៥:០០ ល្ងាច", cover_venue: "នៅ ដឹ ហ្គ្រេន ធឺរេស",
      info_date: "អាទិត្យ ២២ វិច្ឆិកា ២០២៦", info_time: "៥:០០ ល្ងាច", info_venue: "ដឹ ហ្គ្រេន ធឺរេស",
      map_pin_name: "ដឹ ហ្គ្រេន ធឺរេស", map_pin_area: "ខណ្ឌទួលគោក • រាជធានីភ្នំពេញ",
      map_addr: "ដឹ ហ្គ្រេន ធឺរេស (THE GRAND TERRACE) ផ្លូវលេខ ៣៣៧ សង្កាត់បឹងកក់ទី១ ខណ្ឌទួលគោក រាជធានីភ្នំពេញ",
      map_time: "ចាប់ពីម៉ោង ៥:០០ ល្ងាច",
      agenda_sub: "ថ្ងៃអាទិត្យ ១៣កើត ខែកត្តិក ឆ្នាំមមី អដ្ឋស័ក ពុទ្ធសករាជ ២៥៧០ ត្រូវនឹងថ្ងៃទី២២ ខែវិច្ឆិកា ឆ្នាំ២០២៦",
      cd_sub: "ដល់ពិធីជប់លៀង ម៉ោង ៥:០០ ល្ងាច ថ្ងៃទី២២ វិច្ឆិកា",
      cal_m: "វិច្ឆិកា", cal_d: "២២", cal_w: "ថ្ងៃអាទិត្យ",
      day_today: "ថ្ងៃនេះជាថ្ងៃមង្គល! ម៉ោង ៥:០០ ល្ងាច"
    },
    en: {
      par_g1: "Mr. Lim An", par_g2: "Mrs. Kong Phalla", par_b1: "Mr. Phon Phanit", par_b2: "Mrs. Phon Pharina",
      groom_name: "Lim Sovannkiry", bride_name: "Ou Lalin", groom_alt: "លឹម សុវណ្ណគិរី", bride_alt: "អ៊ូ ឡាលីន",
      inv_when: "On the 13th waxing day of Kattik, Buddhist Era 2570",
      inv_date: "Sunday, 22 November 2026", inv_time: "at 5:00 PM",
      inv_at: "The Grand Terrace", inv_area: "Tuol Kork · Phnom Penh",
      cover_date: "Sunday, 22 November 2026", cover_time: "5:00 PM", cover_venue: "The Grand Terrace, Phnom Penh",
      info_date: "Sun, 22 Nov 2026", info_time: "5:00 PM", info_venue: "The Grand Terrace",
      map_pin_name: "The Grand Terrace", map_pin_area: "Tuol Kork · Phnom Penh",
      map_addr: "The Grand Terrace, Street 337, Sangkat Boeng Kak 1, Khan Tuol Kork, Phnom Penh",
      map_time: "From 5:00 PM",
      agenda_sub: "Sunday, 13th waxing day of Kattik, Buddhist Era 2570 — 22 November 2026",
      cd_sub: "to the reception · 22 November, 5:00 PM",
      cal_m: "November", cal_d: "22", cal_w: "Sunday",
      day_today: "Today's the day! 5:00 PM"
    }
  }
};
