# Competitors: CraftLeaf free tools

ID photo, invoice, card sheet and US-life calculators. Checked 2026-12-23/24 on each competitor's own page. Next refresh by 2027-01-22.

| Competitor | Price | Better than us | We do better |
|---|---|---|---|
| [idphoto4you.com](https://www.idphoto4you.com/) (ID photo) | Free | Scale and trust ("11 million passport photos" in 11 years); many countries | Their tool uploads the photo and stores it on their server for up to 6 h, accepts JPEG only and has no face detection (manual crop). Ours runs fully in the browser with face guides; Pro $3.99 |
| [passport-photo.online](https://passport-photo.online/) (ID photo) | Paid per photo (price not captured: no public pricing page on 2026-12-24) | AI and expert verification, an acceptance guarantee and print delivery; one landing page per document (US passport, baby, USCIS, 2×2, Chinese visa) | Free core and private. We will not copy human verification or delivery (needs people and money, D-008) |
| [invoice-generator.com](https://invoice-generator.com/) (invoice) | Free, no signup | "Trusted by over 4 million businesses"; quote, estimate and receipt generators; Word/Excel/PDF templates; online sending and payments | Bilingual EN/中文 labels, QR payment block, local client list, nothing leaves the browser; Pro $9 |
| [SmartAsset paycheck calculator](https://smartasset.com/taxes/paycheck-calculator) (US-life) | Free (ad and lead funded) | Federal, state and local tax; pre- and post-tax deductions (401k, HSA, FSA); hourly or salary | Built for newcomers: bilingual, tax-residency check and offer comparison in one place |
| [Dextrous](https://www.dextrous.com.au/) (card sheet) | Paid plans (price not captured: the page renders it by script) | Full card designer with data-driven templates | Free browser imposition for existing art: A4/Letter, duplex offset calibration, shared cut marks; Pro $9 |

## Gaps that cost us users

1. **Search presence.** 0 Google impressions in the 28 days to 2026-12-23, and Google had never downloaded the sitemap; every competitor above ranks for its core query. Fixes shipped on 2026-12-23: host-root `robots.txt` ([#6](https://github.com/963239327/craftleaf-studio/issues/6)), canonical URLs ([#7](https://github.com/963239327/craftleaf-studio/issues/7), [PIS#152](https://github.com/963239327/passive-income-studio-hq/issues/152)) and a link from the studio site ([PIS#153](https://github.com/963239327/passive-income-studio-hq/issues/153)). Re-check impressions at the refresh.
2. **Measurement.** Tool visits were split between `/x/` and `/x/index.html` ([PIS#152](https://github.com/963239327/passive-income-studio-hq/issues/152), [#7](https://github.com/963239327/craftleaf-studio/issues/7)), so "tool visits → store clicks" could not be read. Fixed on 2026-12-23; read it again at the refresh.
3. **Landing depth.** passport-photo.online and invoice-generator.com each have one page per document or use case. Our `seo/` guide pages exist but are not indexed yet (same root cause as 1). Do not add tools or pages: this product's focus is "no new tools".

## Numbers on 2026-12-23

18 home visits, 9 card sheet visits, 1 each on the ID photo and invoice pages, 0 store clicks from tools, $0 revenue.
