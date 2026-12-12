/* =====================================================================
   PROJECT DATA — DEMO (made-up couple for template previews)
   Everything specific to this couple lives here. The look comes from
   templates/<template>/ ; preview another one with ?template=royal
   (the editor ?edit=1 → Export downloads an updated copy of this file).
   ===================================================================== */
window.INVITE = {
  id: "demo",
  storeKey: "demo_",
  template: "lotus",           // lotus | royal | minimal | silk | champa | romduol
  theme: "mocha",              // lotus: mocha | rose | sage · royal: crimson | emerald | ivory · minimal: ivory | noir · silk: jade | peacock | mulberry · champa: indigo | dusk · romduol: blush | butter
  endpoint: "",                // Google Apps Script /exec URL (see README.md)
  musicUrl: "",                // empty → a soft built-in chime plays instead

  names: { groom: "Dara", bride: "Sophea", monogram: { km: "ដស", en: "D & S" } },
  dateShort: "22 · 11 · 2026",
  venueShort: "Sample Wedding Hall",
  reception: { start: "2026-11-22T17:00:00+07:00", end: "2026-11-22T22:00:00+07:00" },
  mapQuery: "Phnom Penh, Cambodia",
  mapUrl: "",                  // best: the exact Google Maps share link (https://maps.app.goo.gl/...)
  calendarTitle: "Wedding of Keo Dara & Chan Sophea",
  calendarLocation: "Sample Wedding Hall, Phnom Penh, Cambodia",
  share: { title: "Keo Dara & Chan Sophea", text: "សិរីមង្គលអាពាហ៍ពិពាហ៍ • 22.11.2026" },

  /* Photos: key → file. Which photo goes where: */
  cover: "couple", coverBg: "angkor", hero: "hero",
  /* Demo photos: free Pexels stock photos (pexels.com, Pexels License) of one couple at Angkor Wat */
  photos: {
    couple: { src: "img/couple.jpg", label: "គូស្វាមីភរិយា / Couple" },
    hero: { src: "img/hero.jpg", label: "ទំព័រដើម / Hero" },
    canopy: { src: "img/canopy.jpg", label: "ម្លប់ឈើ / Trees" },
    angkor: { src: "img/angkor.jpg", label: "អង្គរវត្ត / Angkor" },
    groom: { src: "img/groom.jpg", label: "កូនប្រុស / Groom" },
    bride: { src: "img/bride.jpg", label: "កូនស្រី / Bride" },
    bride2: { src: "img/bride2.jpg", label: "កូនស្រី ២ / Bride 2" }
  },
  gallery: [
    { key: "couple", pos: "center 30%" },
    { key: "canopy", pos: "center" },
    { key: "groom", pos: "center 25%" },
    { key: "bride", pos: "center 20%" },
    { key: "angkor", pos: "center" },
    { key: "hero", pos: "center 30%" }
  ],
  portraits: {
    groom: { photo: "groom", zoom: 1, x: 50, y: 25 },
    bride: { photo: "bride2", zoom: 1, x: 50, y: 20 }
  },
  gift: { qr: "img/sample-qr.svg", name: "SAMPLE NAME", bank: "Demo Bank", account: "000 000 000" },   // demo only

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
      par_g1: "លោក កែវ សុខា", par_g2: "លោកស្រី ម៉ៅ ចន្ធូ", par_b1: "លោក ចាន់ វិចិត្រ", par_b2: "លោកស្រី សុខ ស្រីមុំ",
      groom_name: "កែវ ដារ៉ា", bride_name: "ចាន់ សុភា", groom_alt: "Keo Dara", bride_alt: "Chan Sophea",
      inv_when: "ដែលនឹងប្រព្រឹត្តទៅថ្ងៃអាទិត្យ ១៣កើត ខែកត្តិក ឆ្នាំមមី អដ្ឋស័ក ពុទ្ធសករាជ ២៥៧០",
      inv_date: "ត្រូវនឹងថ្ងៃទី២២ ខែវិច្ឆិកា ឆ្នាំ២០២៦", inv_time: "វេលាម៉ោង ៥:០០ ល្ងាច",
      inv_at: "នៅ សាលមង្គលគំរូ", inv_area: "រាជធានីភ្នំពេញ",
      cover_date: "ថ្ងៃអាទិត្យ ទី២២ ខែវិច្ឆិកា ឆ្នាំ២០២៦", cover_time: "វេលាម៉ោង ៥:០០ ល្ងាច", cover_venue: "នៅ សាលមង្គលគំរូ",
      info_date: "អាទិត្យ ២២ វិច្ឆិកា ២០២៦", info_time: "៥:០០ ល្ងាច", info_venue: "សាលមង្គលគំរូ",
      map_pin_name: "សាលមង្គលគំរូ", map_pin_area: "រាជធានីភ្នំពេញ",
      map_addr: "សាលមង្គលគំរូ (SAMPLE WEDDING HALL) រាជធានីភ្នំពេញ",
      map_time: "ចាប់ពីម៉ោង ៥:០០ ល្ងាច",
      agenda_sub: "ថ្ងៃអាទិត្យ ១៣កើត ខែកត្តិក ឆ្នាំមមី អដ្ឋស័ក ពុទ្ធសករាជ ២៥៧០ ត្រូវនឹងថ្ងៃទី២២ ខែវិច្ឆិកា ឆ្នាំ២០២៦",
      cd_sub: "ដល់ពិធីជប់លៀង ម៉ោង ៥:០០ ល្ងាច ថ្ងៃទី២២ វិច្ឆិកា",
      cal_m: "វិច្ឆិកា", cal_d: "២២", cal_w: "ថ្ងៃអាទិត្យ",
      day_today: "ថ្ងៃនេះជាថ្ងៃមង្គល! ម៉ោង ៥:០០ ល្ងាច"
    },
    en: {
      par_g1: "Mr. Keo Sokha", par_g2: "Mrs. Mao Chanthou", par_b1: "Mr. Chan Vichet", par_b2: "Mrs. Sok Sreymom",
      groom_name: "Keo Dara", bride_name: "Chan Sophea", groom_alt: "កែវ ដារ៉ា", bride_alt: "ចាន់ សុភា",
      inv_when: "On the 13th waxing day of Kattik, Buddhist Era 2570",
      inv_date: "Sunday, 22 November 2026", inv_time: "at 5:00 PM",
      inv_at: "Sample Wedding Hall", inv_area: "Phnom Penh",
      cover_date: "Sunday, 22 November 2026", cover_time: "5:00 PM", cover_venue: "Sample Wedding Hall, Phnom Penh",
      info_date: "Sun, 22 Nov 2026", info_time: "5:00 PM", info_venue: "Sample Wedding Hall",
      map_pin_name: "Sample Wedding Hall", map_pin_area: "Phnom Penh",
      map_addr: "Sample Wedding Hall, Phnom Penh, Cambodia",
      map_time: "From 5:00 PM",
      agenda_sub: "Sunday, 13th waxing day of Kattik, Buddhist Era 2570 — 22 November 2026",
      cd_sub: "to the reception · 22 November, 5:00 PM",
      cal_m: "November", cal_d: "22", cal_w: "Sunday",
      day_today: "Today's the day! 5:00 PM"
    }
  }
};
