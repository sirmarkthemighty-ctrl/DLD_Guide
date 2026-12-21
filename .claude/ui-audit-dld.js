// Walks the DLD guide's screens and dialogs, running window.__uiAudit (see ui-audit.js) on each.
// Load ui-audit.js first, then this file. In the page: await window.__uiAuditDld() -> { state: issues[] }
// Run it at phone width (375) and at desktop width; it covers EN/TH and light/dark.
window.__uiAuditDld = async () => {
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const btn = (re, scope = document) => [...scope.querySelectorAll('button')].find((b) => re.test((b.getAttribute('title') || b.getAttribute('aria-label') || '') + ' ' + b.textContent.trim()));
  const modal = () => [...document.querySelectorAll('.fixed.inset-0')].pop();
  const closeModal = async () => {
    const m = modal();
    const x = m && ([...m.querySelectorAll('button')].find((b) => /close|ปิด/i.test((b.getAttribute('aria-label') || '') + b.textContent)) || m.querySelector('header button, button'));
    if (x) x.click();
    await wait(300);
  };
  const out = {};
  const audit = (name, root) => { const r = window.__uiAudit(root || document.getElementById('root')); if (r.length) out[name] = r; };

  for (const dark of [false, true]) {
    for (const lang of ['EN', 'TH']) {
      const tag = (dark ? 'dark ' : 'light ') + lang + ' ';
      document.documentElement.classList.toggle('dark', dark);
      // the language pill shows the language it switches TO, so click it only when it offers the one we want
      const langBtn = btn(lang === 'EN' ? /^EN$/ : /^ไทย$/);
      if (langBtn) { langBtn.click(); await wait(400); }
      window.scrollTo(0, 0);

      // main list in its three views
      for (const [name, re] of [['cards', /Cards|การ์ด|Grid/i], ['list', /^List|รายการ/i], ['table', /Table|ตาราง/i]]) {
        const b = btn(re);
        if (b) { b.click(); await wait(400); }
        // the table scrolls sideways by design (sticky name column); at phone width only check the page itself
        if (name === 'table' && window.innerWidth < 640) { if (document.documentElement.scrollWidth > window.innerWidth + 1) out[tag + 'main table page width'] = [{ type: 'pageOverflow' }]; continue; }
        audit(tag + 'main ' + name);
      }
      btn(/Cards|การ์ด|Grid/i)?.click(); await wait(300);

      // drug detail pages: first card, a statin, a biologic (last card)
      const detailButtons = () => [...document.querySelectorAll('button')].filter((b) => /^\s*(Details|รายละเอียด)/.test(b.textContent));
      for (const idx of [0, 6, 20]) {
        const b = detailButtons()[idx];
        if (!b) continue;
        b.click(); await wait(500);
        const m = modal();
        if (m) { m.querySelectorAll('details').forEach((d) => { d.open = true; }); audit(tag + 'drug detail #' + idx, m); }
        // each tab inside the detail dialog
        for (const t of [...(m ? m.querySelectorAll('div.border-b.text-xs.font-semibold > button') : [])].slice(0, 6)) { t.click(); await wait(250); audit(tag + 'drug detail #' + idx + ' tab ' + t.textContent.trim().slice(0, 14), modal()); }
        await closeModal();
      }

      // tools: calculator (three models), wizard (three steps), follow-up (four sections)
      const tools = [['calculator', /Risk Calculator|เครื่องคำนวณ/i], ['wizard', /Wizard|แนวทางเริ่มยา/i], ['followup', /SAMS|ติดตาม/i]];
      for (const [name, re] of tools) {
        const b = btn(re);
        if (!b) { out[tag + name] = [{ type: 'missing-button', name }]; continue; }
        b.click(); await wait(600);
        const m = modal();
        if (m) audit(tag + name, m);
        if (name === 'calculator' && m) {
          for (const mre of [/Non-Lab \(Waist\/Height\)|รอบเอว\/ส่วนสูง/, /Waist only|รอบเอวอย่างเดียว/]) { const mb = btn(mre, m); if (mb) { mb.click(); await wait(300); audit(tag + 'calculator ' + mb.textContent.trim().slice(0, 18), modal()); } }
          // tick every override (ASCVD and the ACS sub-option appear after it)
          [...modal().querySelectorAll('input[type=checkbox]')].forEach((c) => { if (!c.checked) c.click(); });
          await wait(300); audit(tag + 'calculator with all overrides', modal());
        }
        if (name === 'wizard' && m) {
          [...m.querySelectorAll('input[type=checkbox]')].forEach((c) => { if (!c.checked) c.click(); });
          await wait(300); audit(tag + 'wizard step 1 all flags', modal());
          for (let s = 0; s < 2; s++) { const nb = btn(/Next|ถัดไป|ดูสูตรยา|Regimen/i, modal()); if (nb) { nb.click(); await wait(400); audit(tag + 'wizard step ' + (s + 2), modal()); } }
        }
        if (name === 'followup' && m) {
          for (const t of [...m.querySelectorAll('button')].filter((x) => x.closest('.overflow-x-auto')).slice(0, 4)) { t.click(); await wait(300); audit(tag + 'followup ' + t.textContent.trim().slice(0, 16), modal()); }
        }
        await closeModal();
      }

      // legend and changelog
      const lg = btn(/legend|สัญลักษณ์|Symbols/i); if (lg) { lg.click(); await wait(400); if (modal()) audit(tag + 'legend', modal()); await closeModal(); }
      const cl = btn(/^v1\./); if (cl) { cl.click(); await wait(400); if (modal()) audit(tag + 'changelog', modal()); await closeModal(); }
      audit(tag + 'header', document.querySelector('header'));
    }
  }
  document.documentElement.classList.remove('dark');
  return out;
};
