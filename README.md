# Horizon Network Sermons (ARC)

Sermon **metadata** archive for the Horizon Network of the Alliance of Reformed Churches (ARC): 7 churches in northwest Iowa.

- Live site: https://reformedsermonarchive.org/horizon-sermons/
- Repo: https://github.com/CTG-1987/horizon-sermons (GitHub Pages, branch `main`, root)
- Sister sites: [Harvest Network Sermons (ARC)](https://reformedsermonarchive.org/harvest-sermons/) · [Catalyst Network Sermons (ARC)](https://reformedsermonarchive.org/catalyst-sermons/)

What is listed: title, date, preacher, scripture, link, short description and church, only as each church publishes them
(blank when the source doesn't say). Source: the public YouTube channels each church links from its website, read through the
YouTube Data API (exact upload / live-stream start dates). Facebook is never collected.

**No transcripts.** This network is metadata only by design: no captions are fetched, no transcripts are generated or
stored, and there is no transcript search. The pipeline enforces this in code (`scripts/guard.py`, `network.json` `"transcripts": false`).

## How the page stays small
- `index.html` holds the layout, the church directory and counts, but no sermon rows.
- Browsing downloads one year file at a time (`data/y<year>.json`).
- Search uses [Pagefind](https://pagefind.app) over the metadata.
- `data/horizon-sermons.csv` is the full archive, downloaded only when someone taps "Download CSV".

Corrections: the "Send a correction" link opens correction.html, which shows reefpenguin45+corrections@mail.grokbot.com to copy.
