# Wedding e-invitations

Plain HTML/CSS/JS. No build step: upload the folder to any static host (GitHub Pages, Netlify, Cloudflare Pages).

```
index.html              Root: forwards to the live invitation (keeps ?to=Name). After the wedding set GO_TO = "home/".
home/index.html         Landing page: templates with live previews, features, contact. Edit SITE (brand, links) at the bottom.
templates/
  load.js               Picks the design for a project (data.js "template", or ?template=...)
  core.js               Everything shared: language, cover, RSVP, wishes, gift QR, music, countdown, editor, export
  shared/               common.css (layout for all designs), tw.css (editor panels)
  lotus/ royal/ minimal/  One design each: template.js (cover + headings) and style.css (colours, look)
invites/
  kiry-lalin/           One project = one couple: index.html, data.js, img/, music.mp3
```

## Add a new couple

1. Copy `invites/kiry-lalin/` to `invites/<new-name>/`.
2. Put their photos in `img/` and their song as `music.mp3`.
3. Edit `data.js`: `id`, names, date, program, photos, gift, wording in `text`. Delete `storeKey` (it only keeps Kiry & Lalin's old answers).
4. Edit the `<title>` and `og:` lines in its `index.html` (Telegram/Messenger link previews read those).
5. Open `invites/<new-name>/?edit=1` to adjust photos, colours and gift QR, then **Export** and replace `data.js` with the downloaded file.

## Links

| What | URL |
|---|---|
| Guest link | `invites/<name>/?to=Guest%20Name` |
| Group link (guest types own name) | `invites/<name>/` |
| Try another design | `&template=lotus` · `royal` · `minimal` |
| Colour | `&theme=mocha` · `rose` · `sage` (lotus) · `crimson` · `emerald` · `ivory` (royal) · `ivory` · `noir` (minimal) |
| English first | `&lang=en` |
| Editor (photos, colours, gift, guest-link maker, export) | `?edit=1` |
| Preview a date | `&now=2026-11-22T15:00` |
| No saving / sending (used by the landing page) | `&preview=1` |

## RSVP + wishes backend (optional, free — Google Sheets)

1. Create a Google Sheet → Extensions → Apps Script, paste the code below, Deploy → Web app
   (Execute as: Me, Who has access: Anyone). Put the `/exec` URL in `data.js` → `endpoint`.
2. RSVPs land in the "RSVP" tab (attending = yes / maybe / no), wishes in "Wishes". Set column E to FALSE to hide a wish.

```js
function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  const ss = SpreadsheetApp.getActive();
  const name = d.type === 'wish' ? 'Wishes' : 'RSVP';
  const sh = ss.getSheetByName(name) || ss.insertSheet(name);
  if (d.type === 'wish') sh.appendRow([new Date(), d.name, d.message, d.guestKey, true]);
  else sh.appendRow([new Date(), d.name, d.attending, d.count, d.guestKey, d.message || ""]);
  return ContentService.createTextOutput('ok');
}
function doGet() {
  const sh = SpreadsheetApp.getActive().getSheetByName('Wishes');
  const rows = sh ? sh.getDataRange().getValues() : [];
  const out = rows.filter(r => r[4] !== false).slice(-60).reverse()
    .map(r => ({ ts: r[0], name: r[1], message: r[2] }));
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}
```

Each project should use its own Sheet (its own `endpoint`).
