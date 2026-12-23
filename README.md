# Dyslipidemia Guide
### คู่มือภาวะไขมันในเลือดผิดปกติและความเสี่ยงโรคหัวใจ สำหรับใช้ข้างเตียง

A bedside reference for dyslipidemia and cardiovascular risk in Thailand, following the 2024 Royal College of
Physicians of Thailand (RCPT) guideline, with ESC/EAS and ACC/AHA comparisons, by Warodom Phaenthong, M.D.
It is one self-contained HTML page (`dld-guide.html`, opened by `index.html`) that runs in the browser, offline,
in Thai and English, with no installation and no data sent anywhere.

It is decision support for healthcare professionals, not a substitute for the guideline, product labels or clinical judgement.

**Open it:** https://warodom-md.github.io/#/ncd/dld-guide (in MED Library, always the latest version), or directly at https://warodom-md.github.io/DLD_Guide/

## What it contains

- 28 lipid-lowering drugs: statin intensity and doses, renal and liver dosing, interactions, safety, Thai NLEM 2569
  category, Thai FDA registration and availability in the US, UK, EU and Japan.
- Risk scores: Thai CV Risk (Ramathibodi / EGAT), PREVENT (USA) and SCORE2 (Europe, ages 40-69); a starting-treatment wizard, and monitoring and
  statin muscle symptom (SAMS) protocols with RCPT 2024 recommendations.
- LDL-lowering simulator (trial figures and ESC/EAS 2025 average reductions, by drug and statin dose), and a
  side-by-side table of RCPT 2024, ESC/EAS 2019 + 2025 and ACC/AHA 2026 (main recommendations only, each with its
  own risk groups).
- Search, filters, card, list and table views, comparison, light and dark themes.

Each drug's detail page lists the sources and the date they were checked, and marks what is not verified.
Tap the version badge next to the title for the changelog.

## Source and build

`dld-guide.html` is generated; edit `dld-src/` (`app.jsx`, `data.js`, `shell.html`, `styles.css`,
`tailwind.config.js`). The build expects its tools in `%LOCALAPPDATA%\med-apps-build`
(`npm install @babel/standalone react@18 react-dom@18 tailwindcss@3 terser` in that folder):

```
node build-dld.js
node test-dld.js
```

For the interface audit, serve the folder (`node .claude/serve-static.js 8765`), open
`http://localhost:8765/dld-guide.html`, load `.claude/ui-audit.js` and `.claude/ui-audit-dld.js` in the page
and run `window.__uiAuditDld()`.

## Licence

Copyright (c) 2026 Warodom Phaenthong, M.D. The app's code and text are licensed under
[CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/): share and adapt for non-commercial use,
with credit, under the same licence. The guideline content, drug brand names, the risk equation and the Thai NLEM
belong to their owners; see `NOTICE`.
