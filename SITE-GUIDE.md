# Website guide — nangrajhabib.github.io

## Files
| File | What it is |
|---|---|
| `index.html` | The page (design + layout). You rarely need to edit it. |
| `photo.jpg` | Your profile photo (keep your existing one). |
| `data/content.js` | **Edit this** — datasets, courses, lab manuals/slides links, FYP ideas, scholarship portals. |
| `data/positions.json` | Open positions. Updated automatically every day — don't edit by hand. |
| `data/icons.js` | Organisation logos (Simple Icons, CC0). |
| `scripts/fetch_positions.py` | Collects CS positions from official university RSS feeds. |
| `scripts/sources.json` | List of feeds + keywords used to keep only CS-relevant posts. |
| `.github/workflows/update-positions.yml` | Runs the collector daily at 06:17 Pakistan time. |

## Upload
1. Open your repo `nangrajhabib/nangrajhabib.github.io` on GitHub → **Add file → Upload files**.
2. Drag in everything from this folder (keep the folder structure, including `.github`). Commit.
3. Go to **Actions** → if asked, enable workflows → open **Update CS positions** → **Run workflow** once.
4. Within a minute `data/positions.json` fills with current listings; the site updates shortly after.

## Add a dataset
In `data/content.js`, add an object inside `datasets: [ ... ]`:
```js
{ name: "Purple Team Lab Alerts 2026", host: "kaggle",
  description: "Labelled Suricata and Splunk alerts from simulated attacks.",
  page: "https://www.kaggle.com/datasets/...", download: "https://.../data.zip",
  format: "CSV", size: "120 MB", records: "1.2M rows", license: "CC BY 4.0",
  tags: ["Cybersecurity", "IDS"], year: 2026, cite: "" },
```
`host` can be `kaggle`, `github`, `zenodo`, `hf` (Hugging Face) or `""`.

## Add lecture slides / lab manuals
Upload PDFs to the repo (for example `materials/infosec/lab-manual.pdf`) or Google Drive, then put the link in the matching `url: ""` in `courses`. Empty links show "Coming soon".

## Add more position feeds
Many UK universities publish vacancy feeds at `.../rss/rss.aspx?cat=NUMBER`. Add `{ "name", "country", "url" }` to `scripts/sources.json`.
FindAPhD and AcademicPositions don't offer a public data feed, so the site links to their CS searches under **Scholarship portals** instead of copying their listings.
