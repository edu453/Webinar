# EYSA Webinars – one link, one QR, always current

This repo is a tiny website hosted free on GitHub Pages. The QR code points at the
site's address, which never changes. To advertise a new webinar you only edit
`webinars.json`; the page updates within about a minute and the printed QR keeps working.

## One-time setup
1. Upload `index.html`, `webinars.json`, `README.md` (and `qr.png` / `qr.svg`) to the repo root.
2. Repo → **Settings → Pages** → Source: *Deploy from a branch* → Branch: `main`, folder `/ (root)` → Save.
3. After a minute your page is live at `https://<your-username>.github.io/<repo-name>/`.
   Do not rename the repo or your account later, because the QR points at this address.

## Adding a new webinar
Open `webinars.json` on GitHub → pencil icon → add a block inside `"webinars": [ ... ]`:

```json
{
  "title": "Rockets 101",
  "start": "2027-02-14T18:00:00+05:30",
  "duration_minutes": 60,
  "speaker": "Dr. A. Sharma, ISRO",
  "description": "How rockets reach orbit, explained simply.",
  "register_link": "https://forms.gle/...",
  "image": ""
}
```

- Separate blocks with a comma; no comma after the last one.
- `start` is IST (`+05:30`). Visitors abroad also see the time in their own zone.
- The soonest upcoming webinar is shown big with a countdown; later ones are listed below.
- A webinar disappears by itself once it has ended. When none are upcoming, the page
  shows "New webinars coming soon" (and a button to `contact_link` if you fill it in).
- `image` is optional: a full https link to a banner image.
- Commit. Done.
