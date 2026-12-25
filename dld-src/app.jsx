const { useState, useEffect, useMemo, useRef } = React;

// --- Native SVG Icons ---
const SearchIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="11" cy="11" r="8"></circle>
    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
  </svg>
);

const LayoutGridIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="3" y="3" width="7" height="7"></rect>
    <rect x="14" y="3" width="7" height="7"></rect>
    <rect x="14" y="14" width="7" height="7"></rect>
    <rect x="3" y="14" width="7" height="7"></rect>
  </svg>
);

const ListIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <line x1="8" y1="6" x2="21" y2="6"></line>
    <line x1="8" y1="12" x2="21" y2="12"></line>
    <line x1="8" y1="18" x2="21" y2="18"></line>
    <line x1="3" y1="6" x2="3.01" y2="6"></line>
    <line x1="3" y1="12" x2="3.01" y2="12"></line>
    <line x1="3" y1="18" x2="3.01" y2="18"></line>
  </svg>
);

const TableIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="3" y="4" width="18" height="16" rx="2" />
    <line x1="3" y1="10" x2="21" y2="10" />
    <line x1="3" y1="15" x2="21" y2="15" />
    <line x1="9" y1="4" x2="9" y2="20" />
  </svg>
);

const FilterIcon = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M3 5h18l-7 8.5V19l-4 2v-7.5z" />
  </svg>
);

const HeartIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
  </svg>
);

const CalculatorIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="4" y="2" width="16" height="20" rx="2"></rect>
    <line x1="8" y1="6" x2="16" y2="6"></line>
    <line x1="16" y1="14" x2="16" y2="18"></line>
    <path d="M16 10h.01M12 10h.01M8 10h.01M12 14h.01M8 14h.01M12 18h.01M8 18h.01"></path>
  </svg>
);

const CompassIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="12" r="10"></circle>
    <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon>
  </svg>
);

const ActivityIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
  </svg>
);

const PillIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"></path>
    <path d="m8.5 8.5 7 7"></path>
  </svg>
);

const HistoryIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path>
    <path d="M3 3v5h5"></path>
    <path d="M12 7v5l4 2"></path>
  </svg>
);

const SparklesIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"></path>
    <path d="M5 3v4"></path>
    <path d="M19 17v4"></path>
    <path d="M3 5h4"></path>
    <path d="M17 19h4"></path>
  </svg>
);

const BookOpenIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
  </svg>
);

const ShieldAlertIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
    <line x1="12" y1="8" x2="12" y2="12"></line>
    <line x1="12" y1="16" x2="12.01" y2="16"></line>
  </svg>
);

const SunIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="12" r="4"></circle>
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path>
  </svg>
);

const MoonIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>
  </svg>
);

const CheckIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polyline points="20 6 9 17 4 12"></polyline>
  </svg>
);

// <donate>
// Bedside UI donation button + PromptPay QR pop-up (source: shared/donate/Donate.jsx; installed by shared/donate/install.js).
// Self-contained: own open state, own Escape handling (it closes only itself), pop-up rendered in a portal so no parent
// stacking context can hide it. Needs React hooks (useState, useEffect) and ReactDOM in scope. Usage: <DonateButton isTh={lang === 'th'} />
const DONATE = {
  qr: 'data:image/jpeg;base64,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n/gqh/8AiaP+FPfD7/oSPDn/AIKof/ia7Wij2tT+Z/eHsqf8qOK/4U98Pv8AoSPDn/gqh/8AiaP+FPfD7/oSPDn/AIKof/ia7Wij2tT+Z/eHsqf8qOK/4U98Pv8AoSPDn/gqh/8AiaP+FPfD7/oSPDn/AIKof/ia7Wij2tT+Z/eHsqf8qOK/4U98Pv8AoSPDn/gqh/8AiaP+FPfD7/oSPDn/AIKof/ia7Wij2tT+Z/eHsqf8qOK/4U98Pv8AoSPDn/gqh/8AiaP+FPfD7/oSPDn/AIKof/ia7Wij2tT+Z/eHsqf8qOK/4U98Pv8AoSPDn/gqh/8AiaP+FPfD7/oSPDn/AIKof/ia7Wij2tT+Z/eHsqf8qOK/4U98Pv8AoSPDn/gqh/8AiaP+FPfD7/oSPDn/AIKof/ia7Wij2tT+Z/eHsqf8qOK/4U98Pv8AoSPDn/gqh/8AiaP+FPfD7/oSPDn/AIKof/ia7Wij2tT+Z/eHsqf8qOK/4U98Pv8AoSPDn/gqh/8AiaP+FPfD7/oSPDn/AIKof/ia7Wij2tT+Z/eHsqf8qOK/4U98Pv8AoSPDn/gqh/8AiaP+FPfD7/oSPDn/AIKof/ia7Wij2tT+Z/eHsqf8qOK/4U98Pv8AoSPDn/gqh/8AiaP+FPfD7/oSPDn/AIKof/ia7Wij2tT+Z/eHsqf8qOK/4U98Pv8AoSPDn/gqh/8AiaP+FPfD7/oSPDn/AIKof/ia7Wij2tT+Z/eHsqf8qOK/4U98Pv8AoSPDn/gqh/8AiaP+FPfD7/oSPDn/AIKof/ia7Wij2tT+Z/eHsqf8qOK/4U98Pv8AoSPDn/gqh/8AiaP+FPfD7/oSPDn/AIKof/ia7Wij2tT+Z/eHsqf8qOK/4U98Pv8AoSPDn/gqh/8AiaP+FPfD7/oSPDn/AIKof/ia7Wij2tT+Z/eHsqf8qOK/4U98Pv8AoSPDn/gqh/8AiaP+FPfD7/oSPDn/AIKof/ia7Wij2tT+Z/eHsqf8qOK/4U98Pv8AoSPDn/gqh/8AiaP+FPfD7/oSPDn/AIKof/ia7Wij2tT+Z/eHsqf8qOK/4U98Pv8AoSPDn/gqh/8AiaP+FPfD7/oSPDn/AIKof/ia7Wij2tT+Z/eHsqf8qOK/4U98Pv8AoSPDn/gqh/8AiaP+FPfD7/oSPDn/AIKof/ia7Wij2tT+Z/eHsqf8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',
  en: {
    btn: 'Donate', title: 'Support this guide', close: 'Close', alt: 'PromptPay QR code for donations',
    intro: 'This guide is free to use. If it helps your practice, you can support its development by scanning this PromptPay QR code with your banking app.',
    scan: 'Scan with a Thai banking app (PromptPay / Thai QR Payment).',
    note: 'Donations are voluntary and do not change the content of the guide.',
  },
  th: {
    btn: 'สนับสนุน', title: 'สนับสนุนคู่มือนี้', close: 'ปิด', alt: 'QR พร้อมเพย์สำหรับสนับสนุนผู้พัฒนา',
    intro: 'คู่มือนี้ใช้ได้ฟรี หากเป็นประโยชน์ต่อการทำงาน สามารถสนับสนุนการพัฒนาได้โดยสแกน QR พร้อมเพย์นี้ด้วยแอปธนาคาร',
    scan: 'สแกนด้วยแอปธนาคารของไทย (พร้อมเพย์ / Thai QR Payment)',
    note: 'การสนับสนุนเป็นความสมัครใจ และไม่มีผลต่อเนื้อหาของคู่มือ',
  },
};
const DonateButton = ({ isTh = false, className = '' }) => {
  const [open, setOpen] = useState(false);
  const d = DONATE[isTh ? 'th' : 'en'];
  useEffect(() => {
    if (!open) return;
    // capture phase: the page's own Escape handler never sees this key press, so only this pop-up closes
    const onKey = (e) => { if (e.key === 'Escape') { e.stopPropagation(); setOpen(false); } };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [open]);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} title={d.title} aria-label={d.title} aria-haspopup="dialog" data-donate-btn
        className={`text-[10px] md:text-xs font-bold text-slate-600 dark:text-slate-300 bg-white dark:bg-[#151f32] shadow-sm px-2.5 py-1.5 rounded-full border border-slate-200 dark:border-[#263449] flex items-center gap-1.5 hover:bg-rose-50 dark:hover:bg-rose-500/10 hover:text-rose-600 dark:hover:text-rose-300 hover:border-rose-200 dark:hover:border-rose-400/30 transition-all cursor-pointer ${className}`}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-3 h-3 text-rose-500" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z" /></svg>
        <span className="hidden sm:inline">{d.btn}</span>
      </button>
      {open && ReactDOM.createPortal(
        <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-sm z-50 flex items-center justify-center p-2 sm:p-4 print:hidden" onClick={(e) => { if (e.target === e.currentTarget) setOpen(false); }} data-donate-modal>
          <div className="bg-white dark:bg-[#151f32] dark:border dark:border-[#263449] w-full max-w-sm rounded-2xl shadow-2xl flex flex-col max-h-[95vh] animate-in fade-in zoom-in-95 duration-200" role="dialog" aria-modal="true" aria-label={d.title}>
            <div className="flex items-center justify-between gap-3 p-4 border-b border-slate-100 dark:border-[#263449] bg-slate-50 dark:bg-[#101a2b] rounded-t-2xl shrink-0">
              <h2 className="text-base font-extrabold text-slate-800 dark:text-slate-100 leading-tight flex items-center gap-2 min-w-0">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 text-rose-500 shrink-0" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z" /></svg>
                <span className="break-words min-w-0">{d.title}</span>
              </h2>
              <button type="button" onClick={() => setOpen(false)} className="p-2 -m-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-100 hover:bg-white dark:hover:bg-[#151f32] rounded-full transition-colors shrink-0" aria-label={d.close}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12" /></svg>
              </button>
            </div>
            <div className="p-4 flex-grow overflow-y-auto flex flex-col items-center gap-3 bg-white dark:bg-[#151f32]">
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed text-center">{d.intro}</p>
              {/* the QR keeps a white card in dark mode so it scans reliably */}
              <div className="light-lock rounded-xl border border-slate-200 bg-white p-1.5 max-w-full">
                <img src={DONATE.qr} alt={d.alt} className="block mx-auto w-auto max-w-full rounded-lg" style={{ maxHeight: '52vh' }} data-donate-qr />
              </div>
              <p className="text-[11px] font-semibold text-slate-600 dark:text-slate-300 text-center">{d.scan}</p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug text-center">{d.note}</p>
            </div>
            <div className="flex items-center justify-end p-3 border-t border-slate-100 dark:border-[#263449] shrink-0">
              <button type="button" onClick={() => setOpen(false)} className="px-4 py-2 rounded-lg text-xs font-bold bg-slate-800 dark:bg-indigo-600 text-white hover:bg-slate-700 dark:hover:bg-indigo-500 transition-colors">{d.close}</button>
            </div>
          </div>
        </div>, document.body)}
    </>
  );
};
// </donate>

const XIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);

const CompareIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="m16 3 4 4-4 4"></path>
    <path d="M20 7H4"></path>
    <path d="m8 21-4-4 4-4"></path>
    <path d="M4 17h16"></path>
  </svg>
);

const CopyIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
  </svg>
);

const ExternalLinkIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
    <polyline points="15 3 21 3 21 9"></polyline>
    <line x1="10" y1="14" x2="21" y2="3"></line>
  </svg>
);

const ChevronRightIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polyline points="9 18 15 12 9 6"></polyline>
  </svg>
);

const ChevronDownIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polyline points="6 9 12 15 18 9"></polyline>
  </svg>
);

const ArrowUpDownIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="m21 16-4 4-4-4"></path>
    <path d="M17 20V4"></path>
    <path d="m3 8 4-4 4 4"></path>
    <path d="M7 4v16"></path>
  </svg>
);

const AlertTriangleIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"></path>
    <line x1="12" y1="9" x2="12" y2="13"></line>
    <line x1="12" y1="17" x2="12.01" y2="17"></line>
  </svg>
);

// --- Translation Dictionary (Thai & English) ---
const DLD_TRANSLATIONS = {
  th: {
    appTitle: 'Dyslipidemia Guide',
    appSubtitle: 'RCPT 2024 (ไทย) · ESC/EAS 2025 (ยุโรป) · ACC/AHA 2026 (สหรัฐอเมริกา)',
    guidelineBadge: 'TAS / RCPT 2024',
    guidelineDesc: 'คำแนะนำการใช้ยาลดไขมัน ปรับยาตามความเสี่ยง Thai CV Risk',
    searchPlaceholder: 'ค้นหาชื่อยา ยี่ห้อ หรือกลุ่มยา',
    toolsLabel: 'คู่มือและเครื่องมือ:',
    calculatorBtn: 'คะแนนความเสี่ยง',
    calcShort: 'ความเสี่ยง',
    simShort: 'ลด LDL',
    simBtn: 'จำลองการลด LDL',
    cmpShort: 'แนวทาง',
    cmpBtn: 'เทียบแนวทาง',
    wizardShort: 'เริ่มยา',
    followupShort: 'ติดตาม',
    wizardBtn: 'แนวทางเริ่มยา (Wizard)',
    followupBtn: 'การติดตาม',
    statinIntensity: 'ความแรง Statin',
    doseRange: 'ขนาดยา',
    allClasses: 'ทุกกลุ่มยา',
    allIntensities: 'ทุกความแรง',
    highIntensity: 'High Intensity (ลด ≥ 50%)',
    moderateIntensity: 'Mod Intensity (ลด 30-49%)',
    lowIntensity: 'Low Intensity (ลด < 30%)',
    nonStatin: 'Non-Statin',
    sortDefault: 'เรียงตาม: กลุ่มยา (Drug Type)',
    sortIntensity: 'เรียงตาม: ระดับความแรง (Intensity)',
    sortLdl: 'เรียงตาม: ลด LDL สูงสุด',
    sortNameAsc: 'เรียงตาม: ชื่อ A - Z',
    sortNameDesc: 'เรียงตาม: ชื่อ Z - A',
    sortCostAsc: 'เรียงตาม: ราคา ต่ำ-สูง',
    sortCostDesc: 'เรียงตาม: ราคา สูง-ต่ำ',
    viewTile: 'การ์ด',
    viewList: 'รายการ',
    viewTable: 'ตาราง',
    foundDrugs: 'พบรายการยา',
    items: 'รายการ',
    countShowing: 'แสดง',
    countOf: 'จาก',
    countDrugs: 'รายการยา',
    countTotal: (n) => `(ทั้งหมด ${n} รายการในฐานข้อมูล)`,
    clickDrugHint: 'คลิกที่ตัวยาเพื่อดูข้อมูลทางเภสัชวิทยาและการปรับขนาดยาฉบับเต็ม',
    clear: 'ล้าง',
    clearShort: 'ล้าง',
    legendBtn: 'สัญลักษณ์',
    legendTitle: 'คำอธิบายสัญลักษณ์และเกณฑ์การจำแนก (Legend & Key)',
    legendSub: 'คู่มือสัญลักษณ์ การขึ้นทะเบียน อย. สากล ระดับความแรง Statin บัญชียาหลัก และความปลอดภัยในไต',
    legendReg: 'สถานะการขึ้นทะเบียนและจำหน่าย (FDA & Global Registration)',
    legendRegNow: 'ขึ้นทะเบียนแล้วและมีจำหน่ายในปัจจุบัน',
    legendRegPast: 'อดีตเคยมีทะเบียนจำหน่าย / ถูกถอนทะเบียน หรือเลิกจำหน่าย (†)',
    legendRegNever: 'ยังไม่เคยขึ้นทะเบียนในประเทศนั้น (⊘)',
    legendIntensity: 'ระดับความแรงของยากลุ่ม Statin (Statin Intensity)',
    legendIntensityHigh: 'High Intensity: ลด LDL-C ได้ ≥ 50% (เช่น Atorvastatin 40-80 mg, Rosuvastatin 20-40 mg)',
    legendIntensityMod: 'Moderate Intensity: ลด LDL-C ได้ 30 - 49% (เช่น Atorva 10-20 mg, Rosuva 5-10 mg, Simva 20-40 mg)',
    legendIntensityLow: 'Low Intensity: ลด LDL-C ได้ < 30% (เช่น Simvastatin 10 mg, Pravastatin 10-20 mg)',
    legendNlem: 'สถานะบัญชียาหลักแห่งชาติ (Thailand NLEM)',
    legendNlemA: 'บัญชี ก: ยาจำเป็นพื้นฐาน เบิกได้ทุกสิทธิการรักษา (บัตรทอง, ประกันสังคม, ข้าราชการ)',
    legendNlemC: 'บัญชี ค / จ2: ยาจำเป็นเฉพาะโรค/สำหรับแพทย์ผู้เชี่ยวชาญ มีเกณฑ์และเงื่อนไขกำกับการใช้ยา',
    legendNlemNon: 'ยานอกบัญชี (Non-NLEM): ยานอกบัญชียาหลักแห่งชาติ อาจมีค่าใช้จ่ายส่วนเกิน',
    legendRenal: 'ความปลอดภัยในการทำงานของไต (Renal Safety & CKD)',
    legendRenalSafe: 'ไม่ต้องปรับขนาดยา: ปลอดภัยใน CKD ทุกระยะ รวมถึงผู้ป่วยฟอกเลือดล้างไต (Dialysis safe)',
    legendRenalCaution: 'ปรับลดขนาดยา: ต้องปรับลดขนาดยาหรือระมัดระวังเมื่อ CrCl < 30 mL/min',
    legendRenalDanger: 'ห้ามใช้: มีข้อห้ามใช้ใน Severe CKD / eGFR < 30 mL/min',
    legendClass: 'กลุ่มยาหลัก (Drug Classes)',
    discLink: 'เครื่องมือช่วยตัดสินใจ: อ่านข้อจำกัด',
    clearFilters: 'ล้างตัวกรองทั้งหมด',
    filtersBtn: 'ตัวกรอง',
    detailBtn: 'รายละเอียด',
    selected: 'เลือกแล้ว',
    select: 'เทียบ',
    compare: 'เทียบ',
    compared: 'เลือกแล้ว',
    maxCompare: 'เปรียบเทียบได้สูงสุด 4 รายการ',
    compareBtn: 'เทียบ',
    compareTitle: 'เปรียบเทียบยา',
    compareSub: 'เปรียบเทียบประสิทธิภาพ ผลลดไขมัน กลไก การขับทางไต และข้อควรระวัง',
    noDrugsFound: 'ไม่พบรายการยาที่ตรงกับเงื่อนไขการค้นหา',
    noDrugsFoundSub: 'ลองปรับเปลี่ยนคำค้นหา หรือคลิก "ล้างตัวกรอง"',
    referencesTitle: 'แนวทางเวชปฏิบัติและเอกสารอ้างอิง (Clinical References)',
    referencesSubtitle: 'อ้างอิงแนวทางเวชปฏิบัติการรักษาภาวะไขมันในเลือดผิดปกติ พ.ศ. 2567 และบัญชียาหลักแห่งชาติ พ.ศ. 2566-2567',
    refCount: 'แหล่งอ้างอิง',
    close: 'ปิด',
    drugDetail: 'รายละเอียดตัวยา',
    brandNames: 'ชื่อการค้าในไทย',
    therapeuticRole: 'บทบาททางคลินิก',
    mechanism: 'กลไกการออกฤทธิ์',
    dosingAndAdmin: 'ขนาดและวิธีใช้',
    efficacy: 'ประสิทธิภาพลดไขมัน',
    renalAdjustTitle: 'การปรับยาในผู้ป่วยโรคไต',
    hepaticAdjustTitle: 'การปรับยาในผู้ป่วยโรคตับ',
    drugInteractionsTitle: 'อันตรกิริยาระหว่างยา (Drug Interactions)',
    adverseEffectsTitle: 'อาการไม่พึงประสงค์ (Adverse Effects)',
    monitoringTitle: 'การตรวจติดตามทางห้องปฏิบัติการ (Monitoring)',
    pregnancyTitle: 'สตรีมีครรภ์และให้นมบุตร',
    nlemStatus: 'สถานะบัญชียาหลัก',
    statinLowDose: 'Low (<30%)',
    statinModDose: 'Mod (30-49%)',
    statinHighDose: 'High (≥50%)',
    safeInRenal: 'ไม่ต้องปรับขนาดยาในโรคไต/ฟอกเลือด',
    cautionRenal: 'ปรับลดขนาดยาในโรคไต',
    contraindicatedRenal: 'ห้ามใช้ในโรคไตวายรุนแรง',
    changelogTitle: 'บันทึกการปรับปรุง (Changelog)',
    nlemFilter: 'ยาในบัญชียาหลัก (NLEM ก/ค)',
    renalSafeFilter: 'ปลอดภัยในโรคไต',
    clearAll: 'ล้างทั้งหมด',
    disclaimer: 'สำหรับบุคลากรทางการแพทย์เพื่อใช้ประกอบการตัดสินใจทางคลินิกเท่านั้น',
    intensityCol: 'ความแรง (Intensity)',
    doseRangeCol: 'ช่วงขนาดยา',
    ldlEffectCol: 'ผลต่อ LDL-C',
    renalCol: 'การปรับยาในโรคไต',
    nlemCol: 'บัญชียาหลัก',
    alwaysShowNote: 'แสดงยาทุกตัวตลอดเวลา • คลิกปุ่มเพื่อเปิดแนวทางเวชปฏิบัติแบบหน้าต่างย่อย (Modal)',
    countriesLabel: 'ประเทศที่อนุมัติ',
    thRegLabel: 'อย. / FDA',
    thRegTitle: 'สถานะทะเบียนในประเทศที่เลือก ปัจจุบัน: มีจำหน่าย เคยมี: ถอนทะเบียน/หมดอายุ (†) ไม่เคยมี: ไม่เคยขึ้นทะเบียน (⊘)',
    thRegOpts: { current: 'ปัจจุบัน', past: 'เคยมี', never: 'ไม่เคยมี' },
    countriesAll: 'ทั้งหมด',
    thGone: 'เคยขึ้นทะเบียน',
    namesToggle: 'ผู้รับอนุญาต',
    noCountry: 'เลือกประเทศอย่างน้อยหนึ่งประเทศ',
    countriesAllTitle: 'เลือกดูทุกประเทศ (TH, US, UK, EU, JP)',
    countryCodes: { th: 'TH', us: 'US', uk: 'UK', eu: 'EU', jp: 'JP' },
    countryNames: { th: 'ไทย (อย.)', us: 'สหรัฐฯ (US FDA)', uk: 'สหราชอาณาจักร (MHRA)', eu: 'สหภาพยุโรป (EMA)', jp: 'ญี่ปุ่น (PMDA)' },
    regStatusText: { current: 'ขึ้นทะเบียนแล้ว (มีจำหน่าย)', past: 'อดีตเคยจำหน่าย/ถอนทะเบียน', never: 'ยังไม่ขึ้นทะเบียน' },
    regSectionTitle: 'สถานะการขึ้นทะเบียนและอนุญาตใช้ในระดับสากล',
    regSectionSub: 'ข้อมูลการขึ้นทะเบียนยาใน 5 หน่วยงานกำกับดูแลหลัก (อย. ไทย, US FDA, UK MHRA, EU EMA, Japan PMDA)',
    fdaStatusTitle: 'สถานะการรับรองจาก อย. ทั่วโลก (FDA & Global Approvals)',
    regTradeNames: 'ชื่อการค้าในประเทศนี้',
    regApprovalDetail: 'เลขทะเบียน / รายละเอียดการอนุมัติ',
    officialPortal: 'ฐานข้อมูลทางการ'
  },
  en: {
    appTitle: 'Dyslipidemia Guide',
    appSubtitle: 'RCPT 2024 (Thailand) · ESC/EAS 2025 (Europe) · ACC/AHA 2026 (USA)',
    guidelineBadge: 'TAS / RCPT 2024',
    guidelineDesc: 'Lipid-lowering drug directory and risk-stratified treatment guidelines',
    searchPlaceholder: 'Search drug, brand or class',
    toolsLabel: 'Clinical Guides & Tools:',
    calculatorBtn: 'Risk Score',
    calcShort: 'Risk',
    simShort: 'LDL sim',
    simBtn: 'LDL Simulator',
    cmpShort: 'Guidelines',
    cmpBtn: 'Compare Guidelines',
    wizardShort: 'Wizard',
    followupShort: 'Follow-up',
    wizardBtn: 'Treatment Wizard',
    followupBtn: 'Follow-up',
    statinIntensity: 'Statin Intensity',
    doseRange: 'Dose Range',
    allClasses: 'All Classes',
    allIntensities: 'All Intensities',
    highIntensity: 'High Intensity (≥ 50% LDL-C reduction)',
    moderateIntensity: 'Moderate Intensity (30-49% reduction)',
    lowIntensity: 'Low Intensity (< 30% reduction)',
    nonStatin: 'Non-Statin Agents',
    sortDefault: 'Sort by: Drug Class',
    sortIntensity: 'Sort by: Intensity Level',
    sortLdl: 'Sort by: Max LDL Reduction',
    sortNameAsc: 'Sort by: Name (A - Z)',
    sortNameDesc: 'Sort by: Name (Z - A)',
    sortCostAsc: 'Sort by: Cost (low-high)',
    sortCostDesc: 'Sort by: Cost (high-low)',
    viewTile: 'Cards',
    viewList: 'List',
    viewTable: 'Table',
    foundDrugs: 'Found',
    items: 'drugs',
    countShowing: 'Showing',
    countOf: 'of',
    countDrugs: 'drugs',
    countTotal: (n) => `(${n} in database)`,
    clickDrugHint: 'Click on any drug to view complete pharmacology and dosing guide',
    clear: 'Clear',
    clearShort: 'Clear',
    legendBtn: 'Key',
    legendTitle: 'Legend & Clinical Key',
    legendSub: 'Guide to regulatory approval symbols, statin intensity, NLEM status, and renal safety',
    legendReg: 'Regulatory & Commercial Availability',
    legendRegNow: 'Currently approved and commercially available',
    legendRegPast: 'Previously approved / Discontinued or withdrawn (†)',
    legendRegNever: 'Not registered in this country (⊘)',
    legendIntensity: 'Statin Intensity Classification',
    legendIntensityHigh: 'High Intensity: LDL-C reduction ≥ 50% (e.g. Atorvastatin 40-80 mg, Rosuvastatin 20-40 mg)',
    legendIntensityMod: 'Moderate Intensity: LDL-C reduction 30-49% (e.g. Atorva 10-20 mg, Rosuva 5-10 mg, Simva 20-40 mg)',
    legendIntensityLow: 'Low Intensity: LDL-C reduction < 30% (e.g. Simvastatin 10 mg, Pravastatin 10-20 mg)',
    legendNlem: 'National List of Essential Medicines (Thailand NLEM)',
    legendNlemA: 'Category A: Essential core medicines, fully covered under all healthcare schemes',
    legendNlemC: 'Category C / J2: Specialized medications requiring clinical criteria compliance',
    legendNlemNon: 'Non-NLEM: Medications outside the essential medicine list',
    legendRenal: 'Renal Safety & Dose Adjustments in CKD',
    legendRenalSafe: 'No adjustment needed: Safe across all CKD stages and hemodialysis',
    legendRenalCaution: 'Dose adjustment needed: Caution or reduction required when CrCl < 30 mL/min',
    legendRenalDanger: 'Contraindicated: Contraindicated in severe renal impairment (eGFR < 30 mL/min)',
    legendClass: 'Drug Classes',
    discLink: 'Decision support only: read the disclaimer',
    clearFilters: 'Clear All Filters',
    filtersBtn: 'Filters',
    detailBtn: 'Details',
    selected: 'Selected',
    select: 'Compare',
    compare: 'Compare',
    compared: 'Selected',
    maxCompare: 'Compare up to 4 drugs',
    compareBtn: 'Compare',
    compareTitle: 'Drug Comparison',
    compareSub: 'Side-by-side comparison of efficacy, LDL reduction, renal safety, and precautions',
    noDrugsFound: 'No drugs match your search criteria',
    noDrugsFoundSub: 'Try adjusting your search terms or click "Clear All Filters"',
    referencesTitle: 'Guidelines & Clinical References',
    referencesSubtitle: 'Based on 2024 Thai Dyslipidemia Guidelines (TAS/RCPT) and National List of Essential Medicines',
    refCount: 'references',
    close: 'Close',
    drugDetail: 'Drug Details',
    brandNames: 'Thai Brand Names',
    therapeuticRole: 'Clinical Role',
    mechanism: 'Mechanism of Action',
    dosingAndAdmin: 'Dosage & Administration',
    efficacy: 'Lipid Efficacy',
    renalAdjustTitle: 'Renal Dose Adjustment',
    hepaticAdjustTitle: 'Hepatic Safety & Dosing',
    drugInteractionsTitle: 'Drug Interactions',
    adverseEffectsTitle: 'Adverse Effects',
    monitoringTitle: 'Laboratory Monitoring',
    pregnancyTitle: 'Pregnancy & Lactation',
    nlemStatus: 'NLEM Status',
    statinLowDose: 'Low (<30%)',
    statinModDose: 'Mod (30-49%)',
    statinHighDose: 'High (≥50%)',
    safeInRenal: 'No renal adjustment needed / Dialysis safe',
    cautionRenal: 'Dose reduction in renal impairment',
    contraindicatedRenal: 'Contraindicated in severe renal failure',
    changelogTitle: 'Version Updates (Changelog)',
    nlemFilter: 'NLEM Only (List A/C)',
    renalSafeFilter: 'Renal Safe',
    clearAll: 'Clear All',
    disclaimer: 'For healthcare professionals clinical decision support only',
    intensityCol: 'Intensity',
    doseRangeCol: 'Dose Range',
    ldlEffectCol: 'LDL-C Effect',
    renalCol: 'Renal Adjustment',
    nlemCol: 'NLEM',
    alwaysShowNote: 'All drugs permanently displayed • Click buttons to open clinical guide pop-ups',
    countriesLabel: 'Countries',
    thRegLabel: 'FDA',
    thRegTitle: 'Registration status in the selected countries. Currently: registered now. Past: registered before, now cancelled, expired, withdrawn or discontinued (†). Never: no registration found in that country (⊘).',
    thRegOpts: { current: 'Currently', past: 'Past', never: 'Never' },
    countriesAll: 'All',
    thGone: 'previously registered',
    namesToggle: 'Licence holder',
    noCountry: 'Select at least one country',
    countriesAllTitle: 'Select all countries',
    countryCodes: { th: 'TH', us: 'US', uk: 'UK', eu: 'EU', jp: 'JP' },
    countryNames: { th: 'Thailand (Thai FDA)', us: 'United States (US FDA)', uk: 'United Kingdom (MHRA)', eu: 'European Union (EMA)', jp: 'Japan (PMDA)' },
    regStatusText: { current: 'Currently Approved / Marketed', past: 'Previously Marketed / Withdrawn', never: 'Not Approved / Not Registered' },
    regSectionTitle: 'International Regulatory Status & Availability',
    regSectionSub: 'Official approval status across 5 major regulatory bodies (Thai FDA, US FDA, UK MHRA, EU EMA, JP PMDA)',
    fdaStatusTitle: 'US FDA & Global Regulatory Status',
    regTradeNames: 'Trade names in this jurisdiction',
    regApprovalDetail: 'Approval / Registration details',
    officialPortal: 'Official Register'
  }
};

// --- Custom High-Fidelity Drug Visual SVGs (All 17 Drugs) ---
const DrugPicture = ({ drug, className = "w-11 h-11" }) => {
  if (!drug) return null;
  const id = typeof drug === 'string' ? drug : (drug.id || '');

  // 1. Atorvastatin (Lipitor) - White oblong film-coated tablet
  if (id === 'atorvastatin') {
    return (
      <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="atorva-grad" x1="12" y1="20" x2="52" y2="44" gradientUnits="userSpaceOnUse">
            <stop stopColor="#ffffff" />
            <stop offset="0.7" stopColor="#f1f5f9" />
            <stop offset="1" stopColor="#e2e8f0" />
          </linearGradient>
          <filter id="atorva-shadow" x="8" y="18" width="48" height="28" filterUnits="userSpaceOnUse">
            <feDropShadow dx="0" dy="2" stdDeviation="2" floodOpacity="0.18" />
          </filter>
        </defs>
        <g filter="url(#atorva-shadow)">
          <rect x="12" y="22" width="40" height="20" rx="10" fill="url(#atorva-grad)" stroke="#cbd5e1" strokeWidth="1.2" />
          <path d="M 17 26 C 24 24 40 24 47 26" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" opacity="0.9" />
          <text x="27" y="35" fontSize="7.5" fontWeight="bold" fill="#64748b" fontFamily="sans-serif">10</text>
          <line x1="38" y1="24" x2="38" y2="40" stroke="#cbd5e1" strokeWidth="0.8" opacity="0.7" />
        </g>
      </svg>
    );
  }

  // 2. Rosuvastatin (Crestor) - Pink round biconvex tablet
  if (id === 'rosuvastatin') {
    return (
      <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="rosuva-grad" x1="16" y1="16" x2="48" y2="48" gradientUnits="userSpaceOnUse">
            <stop stopColor="#fecdd3" />
            <stop offset="0.4" stopColor="#fda4af" />
            <stop offset="1" stopColor="#f43f5e" />
          </linearGradient>
          <filter id="rosuva-shadow" x="10" y="10" width="44" height="44" filterUnits="userSpaceOnUse">
            <feDropShadow dx="0" dy="2" stdDeviation="2.5" floodOpacity="0.22" />
          </filter>
        </defs>
        <g filter="url(#rosuva-shadow)">
          <circle cx="32" cy="32" r="18" fill="url(#rosuva-grad)" stroke="#f43f5e" strokeWidth="1.2" />
          <circle cx="32" cy="32" r="14" stroke="#ffffff" strokeWidth="0.8" opacity="0.6" strokeDasharray="3 1.5" />
          <path d="M 22 25 C 27 21 37 21 42 25" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" opacity="0.75" />
          <text x="32" y="35" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#9f1239" fontFamily="sans-serif">ZD</text>
        </g>
      </svg>
    );
  }

  // 3. Simvastatin (Zocor) - Peach oval tablet
  if (id === 'simvastatin') {
    return (
      <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="simva-grad" x1="12" y1="20" x2="52" y2="44" gradientUnits="userSpaceOnUse">
            <stop stopColor="#ffedd5" />
            <stop offset="0.5" stopColor="#fed7aa" />
            <stop offset="1" stopColor="#fb923c" />
          </linearGradient>
          <filter id="simva-shadow" x="8" y="16" width="48" height="32" filterUnits="userSpaceOnUse">
            <feDropShadow dx="0" dy="2" stdDeviation="2" floodOpacity="0.2" />
          </filter>
        </defs>
        <g filter="url(#simva-shadow)">
          <ellipse cx="32" cy="32" rx="22" ry="14" fill="url(#simva-grad)" stroke="#f97316" strokeWidth="1.2" />
          <line x1="32" y1="19" x2="32" y2="45" stroke="#ffffff" strokeWidth="1.4" strokeLinecap="round" opacity="0.8" />
          <path d="M 18 27 C 24 23 40 23 46 27" stroke="#ffffff" strokeWidth="1.4" strokeLinecap="round" opacity="0.7" />
          <text x="21" y="34.5" fontSize="6.5" fontWeight="bold" fill="#9a3412" fontFamily="sans-serif">Z</text>
          <text x="37" y="34.5" fontSize="6.5" fontWeight="bold" fill="#9a3412" fontFamily="sans-serif">20</text>
        </g>
      </svg>
    );
  }

  // 4. Pitavastatin (Livalo) - White round tablet
  if (id === 'pitavastatin') {
    return (
      <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="pita-grad" x1="16" y1="16" x2="48" y2="48" gradientUnits="userSpaceOnUse">
            <stop stopColor="#ffffff" />
            <stop offset="0.6" stopColor="#f8fafc" />
            <stop offset="1" stopColor="#e2e8f0" />
          </linearGradient>
          <filter id="pita-shadow" x="10" y="10" width="44" height="44" filterUnits="userSpaceOnUse">
            <feDropShadow dx="0" dy="2" stdDeviation="2" floodOpacity="0.18" />
          </filter>
        </defs>
        <g filter="url(#pita-shadow)">
          <circle cx="32" cy="32" r="17" fill="url(#pita-grad)" stroke="#cbd5e1" strokeWidth="1.2" />
          <circle cx="32" cy="32" r="13" stroke="#ffffff" strokeWidth="0.8" opacity="0.8" />
          <path d="M 22 25 C 26 22 38 22 42 25" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" opacity="0.9" />
          <text x="32" y="34.5" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#64748b" fontFamily="sans-serif">KC</text>
        </g>
      </svg>
    );
  }

  // 5. Pravastatin (Mevalotin) - Yellow rounded-rectangular tablet
  if (id === 'pravastatin') {
    return (
      <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="prava-grad" x1="14" y1="20" x2="50" y2="44" gradientUnits="userSpaceOnUse">
            <stop stopColor="#fef9c3" />
            <stop offset="0.5" stopColor="#fef08a" />
            <stop offset="1" stopColor="#eab308" />
          </linearGradient>
          <filter id="prava-shadow" x="10" y="18" width="44" height="28" filterUnits="userSpaceOnUse">
            <feDropShadow dx="0" dy="2" stdDeviation="2" floodOpacity="0.2" />
          </filter>
        </defs>
        <g filter="url(#prava-shadow)">
          <rect x="14" y="22" width="36" height="20" rx="6" fill="url(#prava-grad)" stroke="#ca8a04" strokeWidth="1.2" />
          <line x1="32" y1="22" x2="32" y2="42" stroke="#ffffff" strokeWidth="1.4" strokeLinecap="round" opacity="0.85" />
          <path d="M 18 26 C 24 24 40 24 46 26" stroke="#ffffff" strokeWidth="1.3" strokeLinecap="round" opacity="0.8" />
          <text x="20" y="34.5" fontSize="6.5" fontWeight="bold" fill="#854d0e" fontFamily="sans-serif">20</text>
        </g>
      </svg>
    );
  }

  // 6. Fluvastatin (Lescol XL) - Yellow-orange round prolonged-release tablet
  if (id === 'fluvastatin') {
    return (
      <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="fluva-grad" x1="16" y1="16" x2="48" y2="48" gradientUnits="userSpaceOnUse">
            <stop stopColor="#fef08a" />
            <stop offset="0.4" stopColor="#fde047" />
            <stop offset="1" stopColor="#eab308" />
          </linearGradient>
          <filter id="fluva-shadow" x="10" y="10" width="44" height="44" filterUnits="userSpaceOnUse">
            <feDropShadow dx="0" dy="2" stdDeviation="2" floodOpacity="0.2" />
          </filter>
        </defs>
        <g filter="url(#fluva-shadow)">
          <circle cx="32" cy="32" r="17" fill="url(#fluva-grad)" stroke="#d97706" strokeWidth="1.2" />
          <circle cx="32" cy="32" r="12.5" stroke="#ffffff" strokeWidth="1" opacity="0.75" />
          <path d="M 22 25 C 27 22 37 22 42 25" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" opacity="0.85" />
          <text x="32" y="34.5" textAnchor="middle" fontSize="6" fontWeight="bold" fill="#b45309" fontFamily="sans-serif">XL 80</text>
        </g>
      </svg>
    );
  }

  // 7. Ezetimibe (Ezetrol) - Small white capsule-shaped tablet
  if (id === 'ezetimibe') {
    return (
      <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="eze-grad" x1="16" y1="22" x2="48" y2="42" gradientUnits="userSpaceOnUse">
            <stop stopColor="#ffffff" />
            <stop offset="0.7" stopColor="#f1f5f9" />
            <stop offset="1" stopColor="#e2e8f0" />
          </linearGradient>
          <filter id="eze-shadow" x="12" y="20" width="40" height="24" filterUnits="userSpaceOnUse">
            <feDropShadow dx="0" dy="2" stdDeviation="1.8" floodOpacity="0.18" />
          </filter>
        </defs>
        <g filter="url(#eze-shadow)">
          <rect x="16" y="24" width="32" height="16" rx="8" fill="url(#eze-grad)" stroke="#cbd5e1" strokeWidth="1.2" />
          <path d="M 20 28 C 24 26 40 26 44 28" stroke="#ffffff" strokeWidth="1.3" strokeLinecap="round" opacity="0.9" />
          <text x="32" y="34.5" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#64748b" fontFamily="sans-serif">414</text>
        </g>
      </svg>
    );
  }

  // 8. Atorvastatin + Ezetimibe (Atozet) - Bilayer Caplet (White top + Tan/Beige bottom)
  if (id === 'atorva_eze') {
    return (
      <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="atozet-top" x1="14" y1="20" x2="50" y2="32" gradientUnits="userSpaceOnUse">
            <stop stopColor="#ffffff" />
            <stop offset="1" stopColor="#f1f5f9" />
          </linearGradient>
          <linearGradient id="atozet-btm" x1="14" y1="32" x2="50" y2="44" gradientUnits="userSpaceOnUse">
            <stop stopColor="#fed7aa" />
            <stop offset="1" stopColor="#fdba74" />
          </linearGradient>
          <filter id="atozet-shadow" x="10" y="18" width="44" height="28" filterUnits="userSpaceOnUse">
            <feDropShadow dx="0" dy="2" stdDeviation="2" floodOpacity="0.22" />
          </filter>
          <clipPath id="atozet-clip">
            <rect x="12" y="22" width="40" height="20" rx="10" />
          </clipPath>
        </defs>
        <g filter="url(#atozet-shadow)">
          <g clipPath="url(#atozet-clip)">
            <rect x="12" y="22" width="40" height="10" fill="url(#atozet-top)" />
            <rect x="12" y="32" width="40" height="10" fill="url(#atozet-btm)" />
            <line x1="12" y1="32" x2="52" y2="32" stroke="#ea580c" strokeWidth="0.8" opacity="0.6" />
          </g>
          <rect x="12" y="22" width="40" height="20" rx="10" fill="none" stroke="#94a3b8" strokeWidth="1.2" />
          <path d="M 18 26 C 24 24 40 24 46 26" stroke="#ffffff" strokeWidth="1.4" strokeLinecap="round" opacity="0.9" />
          <text x="32" y="29.5" textAnchor="middle" fontSize="5" fontWeight="bold" fill="#64748b" fontFamily="sans-serif">ATO</text>
          <text x="32" y="39.5" textAnchor="middle" fontSize="5" fontWeight="bold" fill="#9a3412" fontFamily="sans-serif">EZE</text>
        </g>
      </svg>
    );
  }

  // 9. Rosuvastatin + Ezetimibe (Rosuzet) - Bilayer Round Tablet (Pink top + White bottom)
  if (id === 'rosuva_eze') {
    return (
      <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="rosuzet-top" x1="16" y1="16" x2="48" y2="32" gradientUnits="userSpaceOnUse">
            <stop stopColor="#fda4af" />
            <stop offset="1" stopColor="#f43f5e" />
          </linearGradient>
          <linearGradient id="rosuzet-btm" x1="16" y1="32" x2="48" y2="48" gradientUnits="userSpaceOnUse">
            <stop stopColor="#ffffff" />
            <stop offset="1" stopColor="#e2e8f0" />
          </linearGradient>
          <filter id="rosuzet-shadow" x="10" y="10" width="44" height="44" filterUnits="userSpaceOnUse">
            <feDropShadow dx="0" dy="2" stdDeviation="2.5" floodOpacity="0.22" />
          </filter>
          <clipPath id="rosuzet-clip">
            <circle cx="32" cy="32" r="18" />
          </clipPath>
        </defs>
        <g filter="url(#rosuzet-shadow)">
          <g clipPath="url(#rosuzet-clip)">
            <rect x="14" y="14" width="36" height="18" fill="url(#rosuzet-top)" />
            <rect x="14" y="32" width="36" height="18" fill="url(#rosuzet-btm)" />
            <line x1="14" y1="32" x2="50" y2="32" stroke="#e11d48" strokeWidth="0.8" opacity="0.6" />
          </g>
          <circle cx="32" cy="32" r="18" fill="none" stroke="#f43f5e" strokeWidth="1.2" />
          <path d="M 22 25 C 27 21 37 21 42 25" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" opacity="0.8" />
          <text x="32" y="27" textAnchor="middle" fontSize="5" fontWeight="bold" fill="#ffffff" fontFamily="sans-serif">ROSU</text>
          <text x="32" y="40" textAnchor="middle" fontSize="5" fontWeight="bold" fill="#64748b" fontFamily="sans-serif">EZE</text>
        </g>
      </svg>
    );
  }

  // 10. Fenofibrate (Lipanthyl) - Two-tone Capsule (Royal Blue cap + White body)
  if (id === 'fenofibrate') {
    return (
      <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="feno-blue" x1="12" y1="20" x2="32" y2="44" gradientUnits="userSpaceOnUse">
            <stop stopColor="#3b82f6" />
            <stop offset="0.4" stopColor="#2563eb" />
            <stop offset="1" stopColor="#1d4ed8" />
          </linearGradient>
          <linearGradient id="feno-white" x1="32" y1="20" x2="52" y2="44" gradientUnits="userSpaceOnUse">
            <stop stopColor="#ffffff" />
            <stop offset="0.6" stopColor="#f1f5f9" />
            <stop offset="1" stopColor="#cbd5e1" />
          </linearGradient>
          <filter id="feno-shadow" x="8" y="18" width="48" height="28" filterUnits="userSpaceOnUse">
            <feDropShadow dx="0" dy="2" stdDeviation="2" floodOpacity="0.22" />
          </filter>
          <clipPath id="feno-clip">
            <rect x="12" y="22" width="40" height="20" rx="10" />
          </clipPath>
        </defs>
        <g filter="url(#feno-shadow)">
          <g clipPath="url(#feno-clip)">
            <rect x="12" y="22" width="22" height="20" fill="url(#feno-blue)" />
            <rect x="34" y="22" width="18" height="20" fill="url(#feno-white)" />
            <rect x="31" y="22" width="4" height="20" fill="#1e40af" opacity="0.6" />
          </g>
          <rect x="12" y="22" width="40" height="20" rx="10" fill="none" stroke="#64748b" strokeWidth="1.2" />
          <path d="M 17 26 C 24 24 40 24 47 26" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" opacity="0.8" />
          <text x="22" y="34.5" textAnchor="middle" fontSize="5.5" fontWeight="bold" fill="#ffffff" fontFamily="sans-serif">160</text>
        </g>
      </svg>
    );
  }

  // 11. Gemfibrozil (Lopid) - Large white oblong film-coated tablet
  if (id === 'gemfibrozil') {
    return (
      <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="gemfi-grad" x1="10" y1="20" x2="54" y2="44" gradientUnits="userSpaceOnUse">
            <stop stopColor="#ffffff" />
            <stop offset="0.7" stopColor="#f8fafc" />
            <stop offset="1" stopColor="#e2e8f0" />
          </linearGradient>
          <filter id="gemfi-shadow" x="6" y="18" width="52" height="28" filterUnits="userSpaceOnUse">
            <feDropShadow dx="0" dy="2" stdDeviation="2" floodOpacity="0.18" />
          </filter>
        </defs>
        <g filter="url(#gemfi-shadow)">
          <rect x="10" y="21" width="44" height="22" rx="8" fill="url(#gemfi-grad)" stroke="#94a3b8" strokeWidth="1.3" />
          <line x1="32" y1="21" x2="32" y2="43" stroke="#cbd5e1" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M 15 25 C 22 23 42 23 49 25" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" opacity="0.9" />
          <text x="21" y="34.5" textAnchor="middle" fontSize="6" fontWeight="bold" fill="#64748b" fontFamily="sans-serif">600</text>
          <text x="43" y="34.5" textAnchor="middle" fontSize="5.5" fontWeight="bold" fill="#64748b" fontFamily="sans-serif">LOP</text>
        </g>
      </svg>
    );
  }

  // 12. Evolocumab (Repatha) - SureClick Autoinjector Pen (White body, Cyan/Teal cap & window)
  if (id === 'evolocumab') {
    return (
      <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="repatha-body" x1="0" y1="25" x2="0" y2="39" gradientUnits="userSpaceOnUse">
            <stop stopColor="#ffffff" />
            <stop offset="0.6" stopColor="#f1f5f9" />
            <stop offset="1" stopColor="#cbd5e1" />
          </linearGradient>
          <filter id="repatha-shadow" x="4" y="20" width="56" height="24" filterUnits="userSpaceOnUse">
            <feDropShadow dx="0" dy="2" stdDeviation="1.8" floodOpacity="0.2" />
          </filter>
        </defs>
        <g filter="url(#repatha-shadow)">
          <rect x="8" y="25" width="46" height="14" rx="3" fill="url(#repatha-body)" stroke="#64748b" strokeWidth="1.2" />
          <rect x="8" y="25" width="14" height="14" rx="2" fill="#0284c7" stroke="#0369a1" strokeWidth="1" />
          <line x1="8" y1="29" x2="22" y2="29" stroke="#38bdf8" strokeWidth="0.8" opacity="0.6" />
          <rect x="25" y="28" width="16" height="8" rx="1.5" fill="#e0f2fe" stroke="#0284c7" strokeWidth="0.8" />
          <line x1="29" y1="28" x2="29" y2="36" stroke="#0284c7" strokeWidth="0.7" opacity="0.5" />
          <line x1="33" y1="28" x2="33" y2="36" stroke="#0284c7" strokeWidth="0.7" opacity="0.5" />
          <line x1="37" y1="28" x2="37" y2="36" stroke="#0284c7" strokeWidth="0.7" opacity="0.5" />
          <rect x="44" y="26" width="6" height="12" rx="1" fill="#475569" />
          <rect x="50" y="28" width="4" height="8" rx="1" fill="#0284c7" stroke="#0369a1" strokeWidth="0.8" />
        </g>
      </svg>
    );
  }

  // 13. Alirocumab (Praluent) - Autoinjector Pen (White body, Plum/Purple cap, Yellow shield)
  if (id === 'alirocumab') {
    return (
      <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="praluent-body" x1="0" y1="25" x2="0" y2="39" gradientUnits="userSpaceOnUse">
            <stop stopColor="#ffffff" />
            <stop offset="0.6" stopColor="#f8fafc" />
            <stop offset="1" stopColor="#cbd5e1" />
          </linearGradient>
          <filter id="praluent-shadow" x="4" y="20" width="56" height="24" filterUnits="userSpaceOnUse">
            <feDropShadow dx="0" dy="2" stdDeviation="1.8" floodOpacity="0.2" />
          </filter>
        </defs>
        <g filter="url(#praluent-shadow)">
          <rect x="8" y="25" width="46" height="14" rx="3" fill="url(#praluent-body)" stroke="#64748b" strokeWidth="1.2" />
          <rect x="8" y="25" width="14" height="14" rx="2" fill="#7e22ce" stroke="#6b21a8" strokeWidth="1" />
          <rect x="22" y="26" width="3" height="12" fill="#eab308" />
          <rect x="27" y="28" width="14" height="8" rx="1.5" fill="#faf5ff" stroke="#7e22ce" strokeWidth="0.8" />
          <line x1="31" y1="28" x2="31" y2="36" stroke="#a855f7" strokeWidth="0.7" opacity="0.6" />
          <line x1="35" y1="28" x2="35" y2="36" stroke="#a855f7" strokeWidth="0.7" opacity="0.6" />
          <rect x="44" y="26" width="6" height="12" rx="1" fill="#475569" />
          <rect x="50" y="28" width="4" height="8" rx="1" fill="#7e22ce" stroke="#581c87" strokeWidth="0.8" />
        </g>
      </svg>
    );
  }

  // 14. Inclisiran (Leqvio) - Prefilled Glass Syringe with Blue Plunger & Safety Guard
  if (id === 'inclisiran') {
    return (
      <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="leqvio-glass" x1="14" y1="25" x2="14" y2="39" gradientUnits="userSpaceOnUse">
            <stop stopColor="#f0f9ff" stopOpacity="0.9" />
            <stop offset="0.5" stopColor="#e0f2fe" stopOpacity="0.7" />
            <stop offset="1" stopColor="#bae6fd" stopOpacity="0.9" />
          </linearGradient>
          <filter id="leqvio-shadow" x="4" y="18" width="56" height="28" filterUnits="userSpaceOnUse">
            <feDropShadow dx="0" dy="2" stdDeviation="1.8" floodOpacity="0.2" />
          </filter>
        </defs>
        <g filter="url(#leqvio-shadow)">
          <rect x="14" y="26" width="28" height="12" rx="2" fill="url(#leqvio-glass)" stroke="#0284c7" strokeWidth="1.2" />
          <line x1="18" y1="26" x2="18" y2="32" stroke="#0369a1" strokeWidth="0.8" />
          <line x1="22" y1="26" x2="22" y2="30" stroke="#0369a1" strokeWidth="0.8" />
          <line x1="26" y1="26" x2="26" y2="32" stroke="#0369a1" strokeWidth="0.8" />
          <line x1="30" y1="26" x2="30" y2="30" stroke="#0369a1" strokeWidth="0.8" />
          <rect x="33" y="27" width="5" height="10" rx="1" fill="#334155" />
          <rect x="38" y="30" width="14" height="4" fill="#1d4ed8" />
          <rect x="42" y="22" width="3" height="20" rx="1.5" fill="#1d4ed8" />
          <rect x="52" y="27" width="3" height="10" rx="1" fill="#1e40af" />
          <rect x="8" y="28" width="6" height="8" rx="1" fill="#0284c7" />
          <line x1="8" y1="32" x2="4" y2="32" stroke="#64748b" strokeWidth="1.2" strokeLinecap="round" />
        </g>
      </svg>
    );
  }

  // 15. Bempedoic Acid (Nexletol) - White oval film-coated tablet
  if (id === 'bempedoic') {
    return (
      <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="bemp-grad" x1="12" y1="18" x2="52" y2="46" gradientUnits="userSpaceOnUse">
            <stop stopColor="#ffffff" />
            <stop offset="0.7" stopColor="#f8fafc" />
            <stop offset="1" stopColor="#cbd5e1" />
          </linearGradient>
          <filter id="bemp-shadow" x="8" y="16" width="48" height="32" filterUnits="userSpaceOnUse">
            <feDropShadow dx="0" dy="2" stdDeviation="2" floodOpacity="0.18" />
          </filter>
        </defs>
        <g filter="url(#bemp-shadow)">
          <ellipse cx="32" cy="32" rx="21" ry="14" fill="url(#bemp-grad)" stroke="#94a3b8" strokeWidth="1.2" />
          <path d="M 18 26 C 24 23 40 23 46 26" stroke="#ffffff" strokeWidth="1.4" strokeLinecap="round" opacity="0.9" />
          <text x="32" y="35" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#64748b" fontFamily="sans-serif">180</text>
        </g>
      </svg>
    );
  }

  // 16. Icosapent Ethyl (Vascepa) - Golden-amber translucent softgel capsule
  if (id === 'icosapent') {
    return (
      <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="vascepa-amber" x1="12" y1="20" x2="52" y2="44" gradientUnits="userSpaceOnUse">
            <stop stopColor="#fef08a" />
            <stop offset="0.3" stopColor="#f59e0b" />
            <stop offset="0.8" stopColor="#d97706" />
            <stop offset="1" stopColor="#b45309" />
          </linearGradient>
          <filter id="vascepa-shadow" x="8" y="18" width="48" height="28" filterUnits="userSpaceOnUse">
            <feDropShadow dx="0" dy="2" stdDeviation="2" floodOpacity="0.25" />
          </filter>
        </defs>
        <g filter="url(#vascepa-shadow)">
          <rect x="12" y="22" width="40" height="20" rx="10" fill="url(#vascepa-amber)" stroke="#b45309" strokeWidth="1.2" />
          <path d="M 17 26 C 24 24 40 24 47 26" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" opacity="0.85" />
          <ellipse cx="32" cy="32" rx="14" ry="5" fill="#fde68a" opacity="0.4" />
          <text x="32" y="34.5" textAnchor="middle" fontSize="6" fontWeight="bold" fill="#78350f" fontFamily="sans-serif">V100</text>
        </g>
      </svg>
    );
  }

  // 17. Cholestyramine (Questran) - Foil Sachet Packet
  if (id === 'cholestyramine') {
    return (
      <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="sachet-foil" x1="16" y1="10" x2="48" y2="54" gradientUnits="userSpaceOnUse">
            <stop stopColor="#ffffff" />
            <stop offset="0.4" stopColor="#f1f5f9" />
            <stop offset="1" stopColor="#cbd5e1" />
          </linearGradient>
          <filter id="sachet-shadow" x="12" y="8" width="40" height="48" filterUnits="userSpaceOnUse">
            <feDropShadow dx="0" dy="2" stdDeviation="2" floodOpacity="0.2" />
          </filter>
        </defs>
        <g filter="url(#sachet-shadow)">
          <rect x="16" y="10" width="32" height="44" rx="3" fill="url(#sachet-foil)" stroke="#94a3b8" strokeWidth="1.2" />
          <polygon points="16,16 19,17.5 16,19" fill="#94a3b8" />
          <polygon points="48,16 45,17.5 48,19" fill="#94a3b8" />
          <line x1="16" y1="13" x2="48" y2="13" stroke="#94a3b8" strokeWidth="1" strokeDasharray="2 1.5" />
          <line x1="16" y1="51" x2="48" y2="51" stroke="#94a3b8" strokeWidth="1" strokeDasharray="2 1.5" />
          <rect x="17" y="20" width="30" height="7" fill="#ea580c" />
          <text x="32" y="25.5" textAnchor="middle" fontSize="4.5" fontWeight="bold" fill="#ffffff" fontFamily="sans-serif">QUESTRAN</text>
          <text x="32" y="37" textAnchor="middle" fontSize="6.5" fontWeight="extrabold" fill="#0f766e" fontFamily="sans-serif">4 g</text>
          <text x="32" y="44" textAnchor="middle" fontSize="4" fontWeight="semibold" fill="#64748b" fontFamily="sans-serif">Oral Powder</text>
        </g>
      </svg>
    );
  }

  // 18. Simvastatin + Ezetimibe (Vytorin) - Tan/White Bilayer Tablet
  if (id === 'simva_eze') {
    return (
      <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <filter id="vytorin-shadow" x="8" y="14" width="48" height="36" filterUnits="userSpaceOnUse">
            <feDropShadow dx="0" dy="2" stdDeviation="2" floodOpacity="0.25" />
          </filter>
        </defs>
        <g filter="url(#vytorin-shadow)">
          <path d="M16 32 C16 22 24 16 36 16 C48 16 54 22 54 32 Z" fill="#fde68a" stroke="#d97706" strokeWidth="1" />
          <path d="M16 32 C16 42 24 48 36 48 C48 48 54 42 54 32 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
          <line x1="16" y1="32" x2="54" y2="32" stroke="#94a3b8" strokeWidth="0.8" />
          <text x="35" y="27" textAnchor="middle" fontSize="5" fontWeight="bold" fill="#b45309" fontFamily="sans-serif">VYTORIN</text>
          <text x="35" y="41" textAnchor="middle" fontSize="5.5" fontWeight="extrabold" fill="#475569" fontFamily="sans-serif">10/20</text>
        </g>
      </svg>
    );
  }

  // 19. Bempedoic Acid + Ezetimibe (Nexlizet / Nustendi) - Blue/White Tablet
  if (id === 'bempedoic_eze') {
    return (
      <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="nex-grad" x1="12" y1="18" x2="52" y2="46" gradientUnits="userSpaceOnUse">
            <stop stopColor="#38bdf8" />
            <stop offset="0.5" stopColor="#0284c7" />
            <stop offset="1" stopColor="#0369a1" />
          </linearGradient>
          <filter id="nex-shadow" x="8" y="16" width="48" height="32" filterUnits="userSpaceOnUse">
            <feDropShadow dx="0" dy="2" stdDeviation="2" floodOpacity="0.25" />
          </filter>
        </defs>
        <g filter="url(#nex-shadow)">
          <rect x="14" y="20" width="36" height="24" rx="12" fill="url(#nex-grad)" stroke="#0284c7" strokeWidth="1.2" />
          <rect x="16" y="22" width="32" height="20" rx="10" fill="none" stroke="#ffffff" strokeOpacity="0.4" strokeWidth="0.8" />
          <text x="32" y="32" textAnchor="middle" fontSize="5" fontWeight="black" fill="#ffffff" fontFamily="sans-serif">NEXLIZET</text>
          <text x="32" y="39" textAnchor="middle" fontSize="4.5" fontWeight="bold" fill="#e0f2fe" fontFamily="sans-serif">180/10</text>
        </g>
      </svg>
    );
  }

  // 20. Omega-3 Acid Ethyl Esters (Omacor) - Golden Translucent Oval Softgel
  if (id === 'omega3_ee') {
    return (
      <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="omacor-gold" x1="10" y1="18" x2="54" y2="46" gradientUnits="userSpaceOnUse">
            <stop stopColor="#fef08a" />
            <stop offset="0.3" stopColor="#f59e0b" />
            <stop offset="0.8" stopColor="#d97706" />
            <stop offset="1" stopColor="#b45309" />
          </linearGradient>
          <filter id="omacor-shadow" x="6" y="16" width="52" height="32" filterUnits="userSpaceOnUse">
            <feDropShadow dx="0" dy="2.5" stdDeviation="2.5" floodColor="#b45309" floodOpacity="0.35" />
          </filter>
        </defs>
        <g filter="url(#omacor-shadow)">
          <ellipse cx="32" cy="32" rx="22" ry="12" fill="url(#omacor-gold)" stroke="#d97706" strokeWidth="1" />
          {/* Inner Gloss Highlights */}
          <ellipse cx="30" cy="26" rx="15" ry="3" fill="#ffffff" fillOpacity="0.55" />
          <ellipse cx="35" cy="37" rx="10" ry="1.5" fill="#fef08a" fillOpacity="0.4" />
          <text x="32" y="34.5" textAnchor="middle" fontSize="5.5" fontWeight="black" fill="#78350f" fontFamily="sans-serif" letterSpacing="0.5">OMACOR</text>
        </g>
      </svg>
    );
  }

  // 21. Bezafibrate (Bezalip Retard) - White Round Scored Tablet
  if (id === 'bezafibrate') {
    return (
      <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="bezalip-grad" x1="16" y1="16" x2="48" y2="48" gradientUnits="userSpaceOnUse">
            <stop stopColor="#ffffff" />
            <stop offset="0.6" stopColor="#f8fafc" />
            <stop offset="1" stopColor="#e2e8f0" />
          </linearGradient>
          <filter id="bez-shadow" x="10" y="10" width="44" height="44" filterUnits="userSpaceOnUse">
            <feDropShadow dx="0" dy="2" stdDeviation="2" floodOpacity="0.2" />
          </filter>
        </defs>
        <g filter="url(#bez-shadow)">
          <circle cx="32" cy="32" r="18" fill="url(#bezalip-grad)" stroke="#94a3b8" strokeWidth="1.2" />
          <circle cx="32" cy="32" r="15" fill="none" stroke="#e2e8f0" strokeWidth="0.8" />
          <line x1="14" y1="32" x2="50" y2="32" stroke="#94a3b8" strokeWidth="1" />
          <text x="32" y="27" textAnchor="middle" fontSize="6.5" fontWeight="extrabold" fill="#0f766e" fontFamily="sans-serif">BM</text>
          <text x="32" y="42" textAnchor="middle" fontSize="5.5" fontWeight="bold" fill="#475569" fontFamily="sans-serif">400</text>
        </g>
      </svg>
    );
  }

  // 22. Ciprofibrate (Lipanor) - Olive Green / Ivory Capsule
  if (id === 'ciprofibrate') {
    return (
      <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="lipanor-green" x1="12" y1="20" x2="32" y2="44" gradientUnits="userSpaceOnUse">
            <stop stopColor="#4d7c0f" />
            <stop offset="1" stopColor="#3f6212" />
          </linearGradient>
          <filter id="lip-shadow" x="8" y="18" width="48" height="28" filterUnits="userSpaceOnUse">
            <feDropShadow dx="0" dy="2" stdDeviation="2" floodOpacity="0.25" />
          </filter>
        </defs>
        <g filter="url(#lip-shadow)">
          <rect x="14" y="23" width="36" height="18" rx="9" fill="#fefce8" stroke="#ca8a04" strokeWidth="1" />
          <path d="M14 32 C14 27.03 18.03 23 23 23 L32 23 L32 41 L23 41 C18.03 41 14 36.97 14 32 Z" fill="url(#lipanor-green)" stroke="#3f6212" strokeWidth="1" />
          <line x1="32" y1="23" x2="32" y2="41" stroke="#3f6212" strokeWidth="1.2" />
          <text x="23" y="34" textAnchor="middle" fontSize="4.5" fontWeight="bold" fill="#ffffff" fontFamily="sans-serif">LIP</text>
          <text x="41" y="34" textAnchor="middle" fontSize="5" fontWeight="bold" fill="#854d0e" fontFamily="sans-serif">100</text>
        </g>
      </svg>
    );
  }

  // 23. Colesevelam (Welchol) - Yellow Oblong Tablet
  if (id === 'colesevelam') {
    return (
      <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="welchol-grad" x1="12" y1="18" x2="52" y2="46" gradientUnits="userSpaceOnUse">
            <stop stopColor="#fef08a" />
            <stop offset="0.5" stopColor="#facc15" />
            <stop offset="1" stopColor="#eab308" />
          </linearGradient>
          <filter id="wel-shadow" x="8" y="16" width="48" height="32" filterUnits="userSpaceOnUse">
            <feDropShadow dx="0" dy="2" stdDeviation="2" floodOpacity="0.25" />
          </filter>
        </defs>
        <g filter="url(#wel-shadow)">
          <rect x="14" y="21" width="36" height="22" rx="11" fill="url(#welchol-grad)" stroke="#ca8a04" strokeWidth="1.2" />
          <text x="32" y="33" textAnchor="middle" fontSize="5" fontWeight="black" fill="#713f12" fontFamily="sans-serif">WELCHOL</text>
          <text x="32" y="39.5" textAnchor="middle" fontSize="4.5" fontWeight="bold" fill="#854d0e" fontFamily="sans-serif">625</text>
        </g>
      </svg>
    );
  }

  // 24. Lovastatin (Mevacor) - Light Blue Octagonal/Round Tablet
  if (id === 'lovastatin') {
    return (
      <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="meva-grad" x1="16" y1="16" x2="48" y2="48" gradientUnits="userSpaceOnUse">
            <stop stopColor="#e0f2fe" />
            <stop offset="0.5" stopColor="#bae6fd" />
            <stop offset="1" stopColor="#7dd3fc" />
          </linearGradient>
          <filter id="meva-shadow" x="10" y="10" width="44" height="44" filterUnits="userSpaceOnUse">
            <feDropShadow dx="0" dy="2" stdDeviation="2" floodOpacity="0.2" />
          </filter>
        </defs>
        <g filter="url(#meva-shadow)">
          <circle cx="32" cy="32" r="18" fill="url(#meva-grad)" stroke="#0284c7" strokeWidth="1.2" />
          <circle cx="32" cy="32" r="15" fill="none" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="0.8" />
          <text x="32" y="29" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#0369a1" fontFamily="sans-serif">MSD</text>
          <text x="32" y="40" textAnchor="middle" fontSize="6" fontWeight="extrabold" fill="#0284c7" fontFamily="sans-serif">731</text>
        </g>
      </svg>
    );
  }

  // 25. Cerivastatin (Baycol / Lipobay) - Pale Peach Tablet with Safety Alert Icon
  if (id === 'cerivastatin') {
    return (
      <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="baycol-grad" x1="16" y1="16" x2="48" y2="48" gradientUnits="userSpaceOnUse">
            <stop stopColor="#ffedd5" />
            <stop offset="0.7" stopColor="#fed7aa" />
            <stop offset="1" stopColor="#fdba74" />
          </linearGradient>
          <filter id="bay-shadow" x="10" y="10" width="44" height="44" filterUnits="userSpaceOnUse">
            <feDropShadow dx="0" dy="2" stdDeviation="2" floodOpacity="0.25" />
          </filter>
        </defs>
        <g filter="url(#bay-shadow)">
          <circle cx="32" cy="32" r="18" fill="url(#baycol-grad)" stroke="#ea580c" strokeWidth="1.2" />
          <circle cx="32" cy="32" r="15" fill="none" stroke="#c2410c" strokeDasharray="2 2" strokeWidth="0.8" />
          <text x="32" y="27" textAnchor="middle" fontSize="5.5" fontWeight="bold" fill="#9a3412" fontFamily="sans-serif">BAYCOL</text>
          {/* Warning badge overlay */}
          <rect x="18" y="33" width="28" height="9" rx="2" fill="#ef4444" />
          <text x="32" y="39.5" textAnchor="middle" fontSize="4.2" fontWeight="black" fill="#ffffff" fontFamily="sans-serif">WITHDRAWN</text>
        </g>
      </svg>
    );
  }

  // 26. Niacin ER (Niaspan) - Capsule-Shaped Coral/White Tablet
  if (id === 'niacin_er') {
    return (
      <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="niasp-grad" x1="12" y1="18" x2="52" y2="46" gradientUnits="userSpaceOnUse">
            <stop stopColor="#fed7aa" />
            <stop offset="0.5" stopColor="#fb923c" />
            <stop offset="1" stopColor="#ea580c" />
          </linearGradient>
          <filter id="nias-shadow" x="8" y="16" width="48" height="32" filterUnits="userSpaceOnUse">
            <feDropShadow dx="0" dy="2" stdDeviation="2" floodOpacity="0.25" />
          </filter>
        </defs>
        <g filter="url(#nias-shadow)">
          <rect x="14" y="21" width="36" height="22" rx="11" fill="url(#niasp-grad)" stroke="#c2410c" strokeWidth="1.2" />
          <line x1="32" y1="21" x2="32" y2="43" stroke="#9a3412" strokeWidth="0.8" strokeDasharray="1.5 1.5" />
          <text x="32" y="32" textAnchor="middle" fontSize="5" fontWeight="black" fill="#ffffff" fontFamily="sans-serif">NIASPAN</text>
          <text x="32" y="38.5" textAnchor="middle" fontSize="4.5" fontWeight="bold" fill="#fff7ed" fontFamily="sans-serif">500 ER</text>
        </g>
      </svg>
    );
  }

  // 27. Evinacumab (Evkeeza) - Biologic IV Vial with Teal Flip-off Cap
  if (id === 'evinacumab') {
    return (
      <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="ev-glass" x1="18" y1="18" x2="46" y2="56" gradientUnits="userSpaceOnUse">
            <stop stopColor="#ffffff" stopOpacity="0.9" />
            <stop offset="0.3" stopColor="#f0fdfa" stopOpacity="0.8" />
            <stop offset="1" stopColor="#ccfbf1" stopOpacity="0.7" />
          </linearGradient>
          <filter id="ev-shadow" x="14" y="8" width="36" height="50" filterUnits="userSpaceOnUse">
            <feDropShadow dx="0" dy="2" stdDeviation="2" floodOpacity="0.2" />
          </filter>
        </defs>
        <g filter="url(#ev-shadow)">
          {/* Flip-off Cap */}
          <rect x="25" y="10" width="14" height="4" rx="1" fill="#0d9488" stroke="#0f766e" strokeWidth="0.8" />
          {/* Aluminum Seal */}
          <rect x="27" y="14" width="10" height="5" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="0.8" />
          {/* Glass Vial Body */}
          <path d="M26 19 L26 23 C26 25 20 27 20 30 L20 52 C20 55 24 57 32 57 C40 57 44 55 44 52 L44 30 C44 27 38 25 38 23 L38 19 Z" fill="url(#ev-glass)" stroke="#94a3b8" strokeWidth="1.2" />
          {/* Liquid level */}
          <path d="M21 38 L43 38 L43 51 C43 54 39 56 32 56 C25 56 21 54 21 51 Z" fill="#2dd4bf" fillOpacity="0.35" />
          {/* Label */}
          <rect x="22" y="29" width="20" height="15" rx="1.5" fill="#ffffff" stroke="#0d9488" strokeWidth="0.8" />
          <text x="32" y="34.5" textAnchor="middle" fontSize="3.8" fontWeight="black" fill="#0f766e" fontFamily="sans-serif">EVKEEZA</text>
          <text x="32" y="39.5" textAnchor="middle" fontSize="3.2" fontWeight="bold" fill="#0d9488" fontFamily="sans-serif">15 mg/mL</text>
          <text x="32" y="42.5" textAnchor="middle" fontSize="2.5" fontWeight="medium" fill="#64748b" fontFamily="sans-serif">IV Infusion</text>
        </g>
      </svg>
    );
  }

  if (id === 'pemafibrate') {
    return (
      <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="32" cy="32" r="18" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.3" />
        <circle cx="32" cy="32" r="14.5" fill="none" stroke="#e2e8f0" strokeWidth="1" />
        <text x="32" y="30" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#64748b" fontFamily="sans-serif">Kowa</text>
        <text x="32" y="40" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#64748b" fontFamily="sans-serif">217</text>
      </svg>
    );
  }

  // 28. Lomitapide (Juxtapid) - Orange & White Hard Capsule
  if (id === 'lomitapide') {
    return (
      <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="jux-orange" x1="12" y1="20" x2="32" y2="44" gradientUnits="userSpaceOnUse">
            <stop stopColor="#fb923c" />
            <stop offset="1" stopColor="#ea580c" />
          </linearGradient>
          <filter id="jux-shadow" x="8" y="18" width="48" height="28" filterUnits="userSpaceOnUse">
            <feDropShadow dx="0" dy="2" stdDeviation="2" floodOpacity="0.25" />
          </filter>
        </defs>
        <g filter="url(#jux-shadow)">
          <rect x="14" y="23" width="36" height="18" rx="9" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
          <path d="M14 32 C14 27.03 18.03 23 23 23 L32 23 L32 41 L23 41 C18.03 41 14 36.97 14 32 Z" fill="url(#jux-orange)" stroke="#ea580c" strokeWidth="1" />
          <line x1="32" y1="23" x2="32" y2="41" stroke="#ea580c" strokeWidth="1.2" />
          <text x="23" y="34" textAnchor="middle" fontSize="4.5" fontWeight="bold" fill="#ffffff" fontFamily="sans-serif">A900</text>
          <text x="41" y="34" textAnchor="middle" fontSize="5" fontWeight="bold" fill="#ea580c" fontFamily="sans-serif">10 mg</text>
        </g>
      </svg>
    );
  }

  return (
    <div className={`${className} rounded-lg bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 flex items-center justify-center text-teal-600 dark:text-teal-400 font-bold text-xs`}>
      Rx
    </div>
  );
};


// --- Country Availability & FDA Approval Status Components ---
const StatusChip = ({ drug, r, t, lang = 'th' }) => {
  const reg = DLD_REG_STATUS[drug?.id]?.[r] || { s: 'never' };
  const st = reg.s;
  const name = t.countryNames?.[r] || r.toUpperCase();
  const code = t.countryCodes?.[r] || r.toUpperCase();

  if (st === 'past') {
    return (
      <span
        title={`${name}: ${t.regStatusText?.past || 'Previously approved'} (${trEn(reg.fda, lang) || ''})`}
        className="shrink-0 text-[10px] font-bold rounded border px-1.5 py-0.5 leading-none whitespace-nowrap border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950/70 dark:text-amber-300 shadow-2xs"
      >
        {code} † {t.thGone}
      </span>
    );
  }

  const on = st === 'current';
  return (
    <span
      title={`${name}: ${on ? (t.regStatusText?.current || 'Approved') : (t.regStatusText?.never || 'Not approved')} (${trEn(reg.fda, lang) || ''})`}
      className={`shrink-0 text-[10px] font-bold rounded border px-1.5 py-0.5 leading-none whitespace-nowrap shadow-2xs ${
        on
          ? COUNTRY_COLORS[r]?.chip
          : 'border-slate-200 text-slate-400 dark:border-slate-700 dark:text-slate-500 bg-slate-50 dark:bg-slate-800/40'
      }`}
    >
      {code}{on ? '' : ' ⊘'}
    </span>
  );
};

// Licence holders and brand names are shown in English in both languages: Thai / Japanese text in brackets is dropped.
const latinOnly = (text) => text.replace(/\s*\([^()]*[\u0E00-\u0E7F\u3040-\u30FF\u3400-\u9FFF][^()]*\)/g, '');
const holderRaw = (id, r) => {
  const h = DLD_HOLDERS[id]?.[r];
  return !h ? 'N/A' : typeof h === 'string' ? h : h.en;
};
const holderIn = (id, r) => latinOnly(holderRaw(id, r));
// Trade names in a country, split into the holder's own (first listed, its variants, any the holder entry mentions)
// and the rest, so other companies' products are never shown as the holder's.
const countryBrands = (id, r) => {
  const names = DLD_REG_STATUS[id]?.[r]?.p || [];
  const first = (n) => n.split(' ')[0];
  const own = (n) => first(n) === first(names[0]) || holderRaw(id, r).includes(first(n));
  return [names.filter(own), names.filter((n) => !own(n))].map((list) => latinOnly(list.join(', ')));
};

// One row per Thai company: its brands, then its name.
const ThHolderList = ({ id }) => (
  <span className="flex flex-col gap-0.5 min-w-0" data-all-holders>
    {DLD_TH_ALL_HOLDERS[id].map(([company, brands]) => (
      <span key={company} className="break-words min-w-0"><b className="font-bold text-slate-700 dark:text-slate-200">{brands}</b> · {company}</span>
    ))}
  </span>
);

// Cost level symbols ($ / ฿) only, as in the Bronchodilator guide.
const PriceTag = ({ drug, lang }) => {
  const p = DLD_PRICE[drug.id], en = lang === 'en';
  if (!p) return <span className="text-[11px] font-medium text-slate-400 dark:text-slate-500" data-price="0">{en ? 'Cost: N/A' : 'ราคา: N/A'}</span>;
  const sign = en ? '$' : '฿', n = priceLevel(drug.id);
  return (
    <span className="text-xs font-extrabold tracking-wide" data-price={n} role="img" aria-label={`${en ? 'Cost level' : 'ระดับราคา'} ${n}/4`} title={`${en ? 'Cost level' : 'ระดับราคา'} ${n}/4`}>
      <span className="text-emerald-600 dark:text-emerald-400">{sign.repeat(n)}</span><span className="text-slate-300 dark:text-slate-700">{sign.repeat(4 - n)}</span>
    </span>
  );
};

// Same layout as the Bronchodilator guide: one line per country selected in the filter where the drug is or
// was registered (status chip, trade names there, NLEM on the Thailand line). The other chips share a last row:
// a selected country with no registration (grey) and any unselected country where it is or was registered.
const CountryLines = ({ drug, t, lang = 'th', regions = ['th'], showAll = false, showNames = true, nlem = false, className = '' }) => {
  if (!drug) return null;
  const all = REG_COUNTRIES.map(r => [r, DLD_REG_STATUS[drug.id]?.[r] || { s: 'never' }]);
  const lined = !showAll && showNames ? all.filter(([r, reg]) => regions.includes(r) && reg.s !== 'never') : [];
  const rest = all.filter(([r, reg]) => !lined.some(([x]) => x === r) && (showAll || reg.s !== 'never' || regions.includes(r)));
  const tag = (r, reg) => (nlem && r === 'th' && reg.s !== 'never' && regions.includes('th') ? <NlemTag drug={drug} lang={lang} /> : null);
  return (
    <div className={`flex flex-col gap-1 min-w-0 ${className}`} data-countries>
      {lined.map(([r, reg]) => (
        <p key={r} className="flex items-start gap-x-1.5 min-w-0 text-[11px] text-slate-500 dark:text-slate-400 font-medium leading-relaxed" data-holder-line={r}>
          <StatusChip drug={drug} r={r} t={t} lang={lang} />
          {r === 'th' && DLD_TH_ALL_HOLDERS[drug.id] ? (
            <span className="flex flex-col items-start gap-1 min-w-0" data-holder-name>
              <ThHolderList id={drug.id} />
              <span>{tag(r, reg)}{' '}<GenericTag drug={drug} lang={lang} /></span>
            </span>
          ) : (
          <span className="break-words min-w-0" data-holder-name>
            <b className="font-bold text-slate-700 dark:text-slate-200" data-holder-brand>{countryBrands(drug.id, r)[0]}</b>
            {countryBrands(drug.id, r)[0] && ' · '}{holderIn(drug.id, r)}
            {countryBrands(drug.id, r)[1] && <span className="text-slate-400 dark:text-slate-500" data-other-brands>{' + '}{countryBrands(drug.id, r)[1]}</span>}
            {' '}{tag(r, reg)}{' '}
            {r === 'th' && <GenericTag drug={drug} lang={lang} />}
          </span>
          )}
        </p>
      ))}
      {rest.length > 0 && (
        <div className="flex flex-wrap items-center gap-1 min-w-0" data-country-rest>
          {rest.map(([r, reg]) => <React.Fragment key={r}><StatusChip drug={drug} r={r} t={t} lang={lang} />{tag(r, reg)}</React.Fragment>)}
        </div>
      )}
      {nlem && <PriceTag drug={drug} lang={lang} />}
    </div>
  );
};

// --- Main App Component ---
function App() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('dld-theme');
      if (saved === 'dark' || saved === 'light') return saved;
      return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    } catch (e) {
      return 'light';
    }
  });

  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem('dld-lang') || 'th';
    } catch (e) {
      return 'th';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('dld-lang', lang);
    } catch (e) {}
  }, [lang]);

  const t = DLD_TRANSLATIONS[lang] || DLD_TRANSLATIONS.th;
  const [isRefOpen, setIsRefOpen] = useState(false);

  const [activeModal, setActiveModal] = useState(null); // null | 'calculator' | 'wizard' | 'followup' | 'simulator' | 'compare'
  const [isChangelogOpen, setIsChangelogOpen] = useState(false);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' (tile) | 'list' | 'table'
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedClass, setSelectedClass] = useState('all');
  const [selectedIntensities, setSelectedIntensities] = useState([]); // empty means all

  const toggleIntensity = (id) => {
    setSelectedIntensities(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const toggleAllIntensities = () => {
    setSelectedIntensities([]);
  };
  const [selectedCountries, setSelectedCountries] = useState(['th']);
  const TH_STATUSES = ['current', 'past', 'never'];
  const [thStatus, setThStatus] = useState(['current']); // 'current' | 'past' | 'never'
  const [nlemOnly, setNlemOnly] = useState(false);
  const [renalSafeOnly, setRenalSafeOnly] = useState(false);
  const [formFilter, setFormFilter] = useState('all'); // 'all' | 'single' | 'fdc'

  const toggleThStatus = (k) => {
    setThStatus(prev => {
      if (prev.includes(k)) {
        if (prev.length === 1) return prev; // keep at least one active
        return prev.filter(x => x !== k);
      } else {
        return TH_STATUSES.filter(x => x === k || prev.includes(x));
      }
    });
  };
  const [sortOrder, setSortOrder] = useState('classAsc'); // 'classAsc' | 'intensityDesc' | 'ldlDesc' | 'nameAsc' | 'nameDesc'

  const toggleCountry = (code) => {
    setSelectedCountries(prev => {
      if (prev.includes(code)) return prev.filter(c => c !== code);
      return REG_COUNTRIES.filter(c => c === code || prev.includes(c));
    });
  };

  const toggleAllCountries = () => {
    if (selectedCountries.length === REG_COUNTRIES.length) {
      setSelectedCountries([]);
    } else {
      setSelectedCountries([...REG_COUNTRIES]);
    }
  };

  const [showNames, setShowNames] = useState(false);
  const [compareList, setCompareList] = useState([]);
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [isLegendOpen, setIsLegendOpen] = useState(false);
  const [selectedDrugDetail, setSelectedDrugDetail] = useState(null);
  const [toastMsg, setToastMsg] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem('dld-theme', theme);
    } catch (e) {}
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  // Compare handlers
  const toggleCompare = (drug) => {
    setCompareList(prev => {
      const exists = prev.some(d => d.id === drug.id);
      if (exists) {
        return prev.filter(d => d.id !== drug.id);
      } else {
        if (prev.length >= 4) {
          showToast(lang === 'en' ? 'Maximum 4 drugs can be compared simultaneously' : 'เปรียบเทียบยาพร้อมกันได้สูงสุด 4 ตัวยา');
          return prev;
        }
        return [...prev, drug];
      }
    });
  };

  const clearCompare = () => {
    setCompareList([]);
    setIsCompareOpen(false);
  };

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedClass('all');
    setSelectedIntensities([]);
    setNlemOnly(false);
    setRenalSafeOnly(false);
    setFormFilter('all');
    setSelectedCountries(['th']);
    setThStatus(['current']);
  };

  // The library opens the app at a drug with #find=<name>: search for it, and open its details when it is the only match or the exact name
  useEffect(() => {
    const find = () => {
      const q = (new URLSearchParams(window.location.hash.slice(1)).get('find') || '').trim().toLowerCase();
      const hits = q ? DLD_DRUGS.filter((d) => [d.name, d.genericName, ...d.brandNames].join(' ').toLowerCase().includes(q)) : [];
      if (!hits.length) return;
      clearFilters();
      if (!hits.some((d) => DLD_REG_STATUS[d.id]?.th?.s === 'current')) setThStatus([...TH_STATUSES]);
      setSearchTerm(q);
      setSelectedDrugDetail(hits.length === 1 ? hits[0] : hits.find((d) => d.name.toLowerCase() === q) || null);
    };
    find();
    window.addEventListener('hashchange', find);
    return () => window.removeEventListener('hashchange', find);
  }, []);

  // Filtered & Sorted Drug List
  const regionDrugs = useMemo(() => {
    return DLD_DRUGS.filter(drug => {
      return selectedCountries.some(c => {
        const reg = DLD_REG_STATUS[drug.id]?.[c];
        const status = reg ? reg.s : 'never';
        return thStatus.includes(status);
      });
    });
  }, [selectedCountries, thStatus]);

  const filteredDrugs = useMemo(() => {
    return DLD_DRUGS.filter(drug => {
      // Search term
      if (searchTerm.trim()) {
        const q = searchTerm.toLowerCase();
        const matchName = drug.name.toLowerCase().includes(q) || drug.genericName.toLowerCase().includes(q);
        const matchBrand = drug.brandNames.some(b => b.toLowerCase().includes(q));
        const matchClass = drug.className.toLowerCase().includes(q);
        const matchPearls = (drug.pearls || '').toLowerCase().includes(q);
        if (!matchName && !matchBrand && !matchClass && !matchPearls) return false;
      }
      // Class filter
      if (selectedClass !== 'all' && drug.classId !== selectedClass) return false;
      // Intensity filter (multiselect: supports multi-intensity statins)
      if (selectedIntensities.length > 0) {
        const matchesIntensity = selectedIntensities.some(intKey => {
          if (drug.intensities) {
            return drug.intensities.includes(intKey);
          }
          return drug.intensity === intKey;
        });
        if (!matchesIntensity) return false;
      }
      // NLEM only
      if (nlemOnly && selectedCountries.includes('th') && drug.nlem === 'non-nlem') return false;
      // Renal safe only
      if (renalSafeOnly && drug.renalSafety !== 'safe') return false;
      if (formFilter !== 'all' && (drug.classId === 'combination') !== (formFilter === 'fdc')) return false;
      // Country & FDA Status Filter (like Bronchodilator app)
      const hasMatchingStatusInCountries = selectedCountries.some(c => {
        const reg = DLD_REG_STATUS[drug.id]?.[c];
        const status = reg ? reg.s : 'never';
        return thStatus.includes(status);
      });
      if (!hasMatchingStatusInCountries) return false;
      return true;
    }).sort((a, b) => {
      if (sortOrder === 'classAsc') {
        const classOrder = {
          statin: 1,
          combination: 2,
          ezetimibe: 3,
          pcsk9: 4,
          acli: 5,
          fibrate: 6,
          omega3: 7,
          bile_acid: 8
        };
        const cA = classOrder[a.classId] || 99;
        const cB = classOrder[b.classId] || 99;
        if (cA !== cB) return cA - cB;
        return a.name.localeCompare(b.name);
      }
      if (sortOrder === 'intensityDesc') {
        const getRank = (d) => {
          if (d.intensities?.includes('high') || d.intensity === 'high') return 1;
          if (d.intensities?.includes('moderate') || d.intensity === 'moderate') return 2;
          if (d.intensities?.includes('low') || d.intensity === 'low') return 3;
          return 4;
        };
        const iA = getRank(a);
        const iB = getRank(b);
        if (iA !== iB) return iA - iB;
        return b.ldlPercentNum - a.ldlPercentNum;
      }
      if (sortOrder === 'ldlDesc') return b.ldlPercentNum - a.ldlPercentNum;
      if (sortOrder === 'nameAsc') return a.name.localeCompare(b.name);
      if (sortOrder === 'nameDesc') return b.name.localeCompare(a.name);
      if (sortOrder === 'costAsc' || sortOrder === 'costDesc') {
        const pa = DLD_PRICE[a.id]?.monthly[0], pb = DLD_PRICE[b.id]?.monthly[0];
        if (pa === undefined || pb === undefined) return (pa === undefined) - (pb === undefined) || a.name.localeCompare(b.name);
        return sortOrder === 'costAsc' ? pa - pb : pb - pa;
      }
      return 0;
    });
  }, [searchTerm, selectedClass, selectedIntensities, selectedCountries, nlemOnly, renalSafeOnly, formFilter, sortOrder]);

  return (
    <div id="main-app-container" className="min-h-screen bg-slate-100 dark:bg-slate-950 text-slate-800 dark:text-slate-100 flex flex-col font-sans transition-colors duration-150">
      {/* Top Header (Styled like Bronchodilator app) */}
      <header className="mb-3 md:mb-4 pt-3 md:pt-4 max-w-7xl mx-auto w-full px-3.5 sm:px-6">
        <div className="relative flex flex-col sm:block sm:pr-56">
          <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-extrabold text-slate-800 dark:text-white mb-1 leading-tight">
            {t.appTitle}
          </h1>
          <p className="hidden sm:block text-xs md:text-sm text-slate-600 dark:text-slate-400" data-subtitle>
            {t.appSubtitle}
          </p>
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5 sm:block" data-credit-line>
            <p className="text-[10px] md:text-xs font-semibold text-indigo-500 dark:text-indigo-400 sm:mt-1">Made by Warodom Phaenthong, M.D.</p>
            <a
              href="#references-footer"
              onClick={(e) => {
                e.preventDefault();
                setIsRefOpen(true);
                setTimeout(() => {
                  document.getElementById('references-footer')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 60);
              }}
              className="block sm:mt-1 text-[11px] md:text-xs font-semibold text-amber-700 dark:text-amber-400 hover:underline print:hidden cursor-pointer"
            >
              {t.discLink}
            </a>
          </div>

          {/* Top Right Controls: Version with pulsing dot, Language pill, Theme toggle */}
          <div className="order-first mb-1.5 flex justify-end items-center gap-1.5 md:gap-2 z-20 print:hidden sm:absolute sm:top-0 sm:right-0 sm:mb-0" data-top-controls>
            <button
              onClick={() => setIsChangelogOpen(true)}
              className="text-[10px] font-bold text-slate-500 dark:text-slate-400 bg-white dark:bg-slate-800 shadow-xs px-2.5 py-1.5 rounded-full border border-slate-200 dark:border-slate-700 flex items-center gap-1.5 hover:bg-slate-50 dark:hover:bg-slate-700 hover:text-indigo-600 transition-all cursor-pointer"
              title={t.changelogTitle}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              {APP_VERSION}
            </button>
            <DonateButton isTh={lang === 'th'} />
            <button
              onClick={() => setLang(l => l === 'en' ? 'th' : 'en')}
              className="text-[10px] md:text-xs font-bold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 shadow-xs px-2.5 py-1.5 rounded-full border border-slate-200 dark:border-slate-700 flex items-center gap-1.5 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all cursor-pointer"
              title={lang === 'en' ? 'สลับเป็นภาษาไทย' : 'Switch to English'}
            >
              {lang === 'en' ? 'ไทย' : 'EN'}
            </button>
            <button
              onClick={toggleTheme}
              className="w-7 h-7 text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-800 shadow-xs rounded-full border border-slate-200 dark:border-slate-700 flex items-center justify-center hover:bg-slate-50 dark:hover:bg-slate-700 transition-all cursor-pointer"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <SunIcon className="w-3.5 h-3.5 text-amber-400" /> : <MoonIcon className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area: Drugs are ALWAYS shown */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 py-4 sm:py-6">
        <DrugDirectoryTab
          drugs={filteredDrugs}
          totalAvailable={regionDrugs.length}
          totalInDatabase={DLD_DRUGS.length}
          onOpenCalculator={() => setActiveModal('calculator')}
          onOpenWizard={() => setActiveModal('wizard')}
          onOpenFollowup={() => setActiveModal('followup')}
          onOpenLifestyle={() => setActiveModal('lifestyle')}
          onOpenSimulator={() => setActiveModal('simulator')}
          onOpenCompare={() => setActiveModal('compare')}
          onOpenRef={() => setIsRefOpen(prev => !prev)}
          onOpenLegend={() => setIsLegendOpen(true)}
          lang={lang}
          t={t}
          viewMode={viewMode}
          setViewMode={setViewMode}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          selectedClass={selectedClass}
          setSelectedClass={setSelectedClass}
          selectedIntensities={selectedIntensities}
          onToggleIntensity={toggleIntensity}
          onToggleAllIntensities={toggleAllIntensities}
          selectedCountries={selectedCountries}
          onToggleCountry={toggleCountry}
          onToggleAllCountries={toggleAllCountries}
          resetCountries={() => setSelectedCountries(['th'])}
          showNames={showNames}
          onToggleNames={() => setShowNames(v => !v)}
          thStatus={thStatus}
          onToggleThStatus={toggleThStatus}
          TH_STATUSES={TH_STATUSES}
          nlemOnly={nlemOnly}
          setNlemOnly={setNlemOnly}
          renalSafeOnly={renalSafeOnly}
          setRenalSafeOnly={setRenalSafeOnly}
          formFilter={formFilter}
          setFormFilter={setFormFilter}
          sortOrder={sortOrder}
          setSortOrder={setSortOrder}
          compareList={compareList}
          onToggleCompare={toggleCompare}
          onOpenDetail={setSelectedDrugDetail}
          onClearFilters={clearFilters}
        />
      </main>

      {/* Floating Selection Bar for Compare Tool (matching Bronchodilator data-select-bar) */}
      {compareList.length > 0 && !isCompareOpen && (
        <div className="fixed bottom-0 left-0 right-0 p-2 z-40 flex justify-center animate-in slide-in-from-bottom-5 print:hidden">
          <div className="bg-slate-900 text-white px-3 py-2 sm:px-4 sm:py-2.5 rounded-xl shadow-2xl flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2 w-full max-w-3xl border border-slate-700" data-select-bar>
            <div className="flex items-center gap-2 min-w-0 flex-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0 animate-pulse"></span>
              <CheckIcon className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <h3 className="font-bold text-xs whitespace-nowrap">{compareList.length} {t.selected}</h3>
              <p className="text-[10px] sm:text-xs text-slate-400 leading-snug break-words flex-1 min-w-0">
                {compareList.map(m => m.name).join(', ')}
              </p>
              <button
                onClick={clearCompare}
                className="shrink-0 text-slate-400 hover:text-white px-1.5 py-0.5 text-[11px] font-medium transition-colors cursor-pointer"
              >
                {t.clear || 'ล้าง'}
              </button>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                onClick={() => setActiveModal('simulator')}
                data-bar-simulator
                className="flex-1 sm:flex-none bg-sky-600 hover:bg-sky-500 text-white px-3 py-1.5 rounded-lg font-bold transition-colors shadow-sm text-xs leading-tight cursor-pointer"
              >
                {lang === 'en' ? 'LDL Simulator' : 'จำลองการลด LDL'}
              </button>
              <button
                onClick={() => setIsCompareOpen(true)}
                className="flex-1 sm:flex-none bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-1.5 rounded-lg font-bold transition-colors shadow-sm text-xs leading-tight flex items-center justify-center gap-1.5 cursor-pointer w-full sm:w-auto"
              >
                <CompareIcon className="w-3.5 h-3.5 shrink-0" />
                <span>{lang === 'en' ? 'Open Comparison Table' : 'เปิดตารางเปรียบเทียบยา'} ({compareList.length})</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Legend / Key Modal */}
      {isLegendOpen && (
        <LegendModal
          t={t}
          lang={lang}
          onClose={() => setIsLegendOpen(false)}
        />
      )}

      {/* Compare Modal Drawer */}
      {isCompareOpen && (
        <DrugCompareModal
          compareList={compareList}
          lang={lang}
          t={t}
          onClose={() => setIsCompareOpen(false)}
          onRemove={toggleCompare}
          onClear={clearCompare}
          onOpenDetail={setSelectedDrugDetail}
        />
      )}

      {/* Drug Detail Modal */}
      {selectedDrugDetail && (
        <DrugDetailModal
          drug={selectedDrugDetail}
          lang={lang}
          t={t}
          onClose={() => setSelectedDrugDetail(null)}
          isComparing={compareList.some(d => d.id === selectedDrugDetail.id)}
          onToggleCompare={() => toggleCompare(selectedDrugDetail)}
        />
      )}

      {/* Pop-up Modal: risk scores */}
      {activeModal === 'calculator' && (
        <div className="fixed inset-0 z-50 bg-slate-900/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in">
          <div className="bg-white dark:bg-slate-900 w-full max-w-5xl h-[92vh] rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden animate-in zoom-in-95 duration-150">
            <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between shrink-0 bg-slate-50 dark:bg-slate-800/60">
              <div className="flex items-center space-x-2.5">
                <div className="p-2 bg-teal-100 dark:bg-teal-900/60 text-teal-700 dark:text-teal-300 rounded-xl">
                  <CalculatorIcon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white leading-tight">
                    {lang === 'en' ? 'Risk Score' : 'คะแนนความเสี่ยง'}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {lang === 'en' ? 'Choose the score to use' : 'เลือกคะแนนที่ต้องการใช้'}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setActiveModal(null)}
                className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              >
                <XIcon className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 sm:p-6">
              <RiskScoreTab
                onSelectDrugTab={() => setActiveModal(null)}
                onShowToast={showToast}
                lang={lang}
                t={t}
              />
            </div>
          </div>
        </div>
      )}

      {/* Pop-up Modal: Initial Treatment Wizard */}
      {activeModal === 'wizard' && (
        <div className="fixed inset-0 z-50 bg-slate-900/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in">
          <div className="bg-white dark:bg-slate-900 w-full max-w-4xl h-[92vh] rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden animate-in zoom-in-95 duration-150">
            <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between shrink-0 bg-slate-50 dark:bg-slate-800/60">
              <div className="flex items-center space-x-2.5">
                <div className="p-2 bg-indigo-100 dark:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300 rounded-xl">
                  <CompassIcon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white leading-tight">
                    {lang === 'en' ? 'Initial Treatment Selection Wizard' : 'แนวทางการเริ่มต้นยาทีละขั้นตอน (Initial Treatment Wizard)'}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {lang === 'en' ? 'Statin intensity and dose by patient group, Thai CPG 2567' : 'ความแรงและขนาด statin ตามกลุ่มผู้ป่วย แนวทางไทย พ.ศ. 2567'}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setActiveModal(null)}
                className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              >
                <XIcon className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 sm:p-6">
              <TreatmentWizardTab
                onOpenDrugDetail={(drugId) => {
                  setActiveModal(null);
                  const d = DLD_DRUGS.find(x => x.id === drugId);
                  if (d) setSelectedDrugDetail(d);
                }}
                lang={lang}
                t={t}
              />
            </div>
          </div>
        </div>
      )}

      {/* Pop-up Modal: LDL lowering simulator */}
      {activeModal === 'simulator' && (
        <div className="fixed inset-0 z-50 bg-slate-900/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in">
          <div className="bg-white dark:bg-slate-900 w-full max-w-5xl h-[92vh] rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden animate-in zoom-in-95 duration-150">
            <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3 shrink-0 bg-slate-50 dark:bg-slate-800/60">
              <h3 className="text-base font-bold text-slate-900 dark:text-white leading-tight">{lang === 'en' ? 'LDL Lowering Simulator' : 'จำลองการลด LDL-C'}</h3>
              <button onClick={() => setActiveModal(null)} aria-label={lang === 'en' ? 'Close' : 'ปิด'} title={lang === 'en' ? 'Close' : 'ปิด'}
                className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                <XIcon className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 sm:p-5">
              <LdlSimulatorTab lang={lang} drugs={compareList} />
            </div>
          </div>
        </div>
      )}

      {/* Pop-up Modal: guideline comparison */}
      {activeModal === 'compare' && (
        <div className="fixed inset-0 z-50 bg-slate-900/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in">
          <div className="bg-white dark:bg-slate-900 w-full max-w-3xl h-[92vh] rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden animate-in zoom-in-95 duration-150">
            <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3 shrink-0 bg-slate-50 dark:bg-slate-800/60">
              <h3 className="text-base font-bold text-slate-900 dark:text-white leading-tight">{lang === 'en' ? 'Compare Guidelines' : 'เทียบแนวทางเวชปฏิบัติ'}</h3>
              <button onClick={() => setActiveModal(null)} aria-label={lang === 'en' ? 'Close' : 'ปิด'} title={lang === 'en' ? 'Close' : 'ปิด'}
                className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                <XIcon className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 sm:p-5">
              <GuidelineCompareTab lang={lang} />
            </div>
          </div>
        </div>
      )}

      {/* Pop-up Modal: Lifestyle (LSM) */}
      {activeModal === 'lifestyle' && (
        <div className="fixed inset-0 z-50 bg-slate-900/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in" onClick={e => { if (e.target === e.currentTarget) setActiveModal(null); }}>
          <div className="bg-white dark:bg-slate-900 w-full max-w-4xl max-h-[92vh] rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden animate-in zoom-in-95 duration-150" role="dialog" aria-modal="true">
            <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3 shrink-0 bg-slate-50 dark:bg-slate-800/60">
              <h3 className="text-base font-bold text-slate-900 dark:text-white leading-tight flex items-center gap-2 min-w-0">
                <HeartIcon className="w-5 h-5 text-teal-600 dark:text-teal-400 shrink-0" />
                <span>{lang === 'en' ? 'Lifestyle (LSM) Guide' : 'คู่มือปรับพฤติกรรม (LSM)'}</span>
              </h3>
              <button onClick={() => setActiveModal(null)} aria-label="Close" className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 shrink-0"><XIcon className="w-5 h-5" /></button>
            </div>
            <div className="p-3 sm:p-5 overflow-y-auto"><LifestyleGuide isEn={lang === 'en'} /></div>
          </div>
        </div>
      )}

      {/* Pop-up Modal: Follow-up & SAMS Protocol */}
      {activeModal === 'followup' && (
        <div className="fixed inset-0 z-50 bg-slate-900/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in">
          <div className="bg-white dark:bg-slate-900 w-full max-w-4xl h-[92vh] rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden animate-in zoom-in-95 duration-150">
            <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between shrink-0 bg-slate-50 dark:bg-slate-800/60">
              <div className="flex items-center space-x-2.5">
                <div className="p-2 bg-amber-100 dark:bg-amber-900/60 text-amber-800 dark:text-amber-300 rounded-xl">
                  <ActivityIcon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white leading-tight">
                    {lang === 'en' ? 'Follow-up' : 'การติดตาม'}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {lang === 'en' ? 'Lab monitoring intervals, LFT/CK thresholds, statin washout, and rechallenge strategy' : 'การนัดตรวจ Lab, เกณฑ์เฝ้าระวังตับ/CK, การพักยา และกลยุทธ์ Rechallenge'}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setActiveModal(null)}
                className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              >
                <XIcon className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 sm:p-6">
              <FollowupMonitoringTab lang={lang} t={t} />
            </div>
          </div>
        </div>
      )}

      {/* Pop-up Modal: Update Changelog (Like Bronchodilator App) */}
      {isChangelogOpen && (
        <ChangelogModal onClose={() => setIsChangelogOpen(false)} lang={lang} />
      )}

      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-xl shadow-lg border border-slate-700 text-xs sm:text-sm flex items-center space-x-2 animate-in fade-in slide-in-from-bottom-2">
          <CheckIcon className="w-4 h-4 text-teal-400" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* References Footer at the Bottom (Collapsible Accordion) */}
      <footer id="references-footer" className="mt-auto border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 py-6 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto space-y-4">
          {/* Accordion Toggle Header */}
          <button
            onClick={() => setIsRefOpen(!isRefOpen)}
            className="w-full flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 hover:bg-slate-100/80 dark:hover:bg-slate-800 transition-all text-left group cursor-pointer"
            aria-expanded={isRefOpen}
          >
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-teal-50 dark:bg-teal-950/60 text-teal-600 dark:text-teal-400 border border-teal-200 dark:border-teal-800 shrink-0">
                <BookOpenIcon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors flex items-center gap-2 flex-wrap">
                  <span>{t.referencesTitle}</span>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-teal-100 dark:bg-teal-900/60 text-teal-800 dark:text-teal-300">
                    {DLD_REFERENCES.length} {t.refCount}
                  </span>
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {t.referencesSubtitle}
                </p>
              </div>
            </div>
            <div className={`p-1.5 rounded-lg text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-200 transition-transform duration-200 shrink-0 ${isRefOpen ? 'rotate-180' : ''}`}>
              <ChevronDownIcon className="w-5 h-5" />
            </div>
          </button>

          {/* Collapsible Content Grid */}
          {isRefOpen && (
            <div className="pt-2 animate-in fade-in duration-200">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 text-xs">
                {DLD_REFERENCES.map(ref => (
                  <div
                    key={ref.id}
                    className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 hover:border-teal-400 dark:hover:border-teal-600 transition-colors flex flex-col justify-between"
                  >
                    <div>
                      <div className="font-semibold text-slate-900 dark:text-slate-100 mb-1 leading-snug">
                        {ref.title}
                      </div>
                      <div className="text-slate-600 dark:text-slate-400 text-[11px] mb-2">
                        {ref.authors} ({ref.year})
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                        {ref.note}
                      </p>
                    </div>
                    {ref.url && (
                      <div className="mt-3 pt-2 border-t border-slate-100 dark:border-slate-700/50">
                        <a
                          href={ref.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center space-x-1 text-teal-600 dark:text-teal-400 hover:underline font-medium text-[11px]"
                        >
                          <span>{ref.linkText}</span>
                          <ExternalLinkIcon className="w-3 h-3" />
                        </a>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="pt-2 text-center text-[11px] text-slate-400 dark:text-slate-500">
            {lang === 'en' ? 'For healthcare professionals, clinical decision support only' : DLD_META.disclaimer} • Thai Dyslipidemia Clinical Practice Guidelines Reference Suite
          </div>
        </div>
      </footer>
    </div>
  );
}

// ==========================================
// TAB 1: DRUG DIRECTORY (TILE, LIST, TABLE)
// ==========================================
function formatDose(str, lang = 'th') {
  if (!str) return '';
  if (lang !== 'en') return str;
  if (DLD_EN_TR[str]) return DLD_EN_TR[str];
  return String(str)
    .replace(/mg\/วัน/g, 'mg/day')
    .replace(/g\/วัน/g, 'g/day')
    .replace(/วันละ\s*1\s*ครั้ง/g, 'once daily')
    .replace(/วันละ\s*2\s*ครั้ง/g, 'twice daily')
    .replace(/ก่อนนอน/g, 'at bedtime')
    .replace(/พร้อมอาหาร/g, 'with meals')
    .replace(/ก่อนอาหาร/g, 'before meals')
    .replace(/ทุก\s*2\s*สัปดาห์/g, 'every 2 weeks')
    .replace(/ทุก\s*4\s*สัปดาห์/g, 'every 4 weeks')
    .replace(/ทุก\s*6\s*เดือน/g, 'every 6 months')
    .replace(/เดือนละ\s*1\s*ครั้ง/g, 'monthly')
    .replace(/\(ไทย\/เอเชีย\)/g, '(Asian dosing)')
    .replace(/\(ไตเสื่อม\)/g, '(in renal impairment)')
    .replace(/\(ถอนทะเบียนแล้ว\)/g, '(Withdrawn)')
    .replace(/ลด\s*LDL\s*~?(\d+)/g, 'reduces LDL ~$1')
    .replace(/\s*รับประทาน\s*/g, ' ')
    .replace(/\s+หรือ\s+/g, ' or ')
    .replace(/ฉีดใต้ผิวหนัง\s*\(SC\)/g, 'SC')
    .replace(/\s*เข็มแรก,\s*เดือนที่ 3,\s*จากนั้น\s*/g, ' first dose, month 3, then ')
    .replace(/1 เม็ด/g, '1 tablet');
}

function formatLdlEffect(str, lang = 'th') {
  if (!str) return '';
  if (lang !== 'en') return str;
  if (DLD_EN_TR[str]) return DLD_EN_TR[str];
  return String(str)
    .replace(/^เพิ่ม\s*/, 'Increases ')
    .replace(/^ลด\s*/, 'Reduces ')
    .replace(/\s*ลด\s*/g, ' reduces ')
    .replace(/อย่างต่อเนื่องยาวนานตลอดทั้งปี/g, 'sustained year-round')
    .replace(/เมื่อรวมกับ Statin ลดได้ถึง/g, 'up to with statin:')
    .replace(/ลดอุบัติการณ์ MACE ซ้ำใน Post-ACS/g, 'reduces recurrent MACE in Post-ACS')
    .replace(/ไม่เพิ่ม LDL-C.*/g, 'Neutral on LDL-C')
    .replace(/เปลี่ยนแปลงไม่แน่นอน/g, 'Variable effect')
    .replace(/อาจเพิ่มขึ้น/g, 'May increase')
    .replace(/\(อดีต\)/g, '(Historical)');
}

function formatTiming(str, lang = 'th') {
  if (!str) return '';
  if (lang !== 'en') return str;
  if (DLD_EN_TR[str]) return DLD_EN_TR[str];
  const s = String(str);
  if (/ถอนทะเบียนแล้ว/.test(s)) return 'Withdrawn globally - Do not use';
  if (/รับประทานเวลาใดก็ได้/.test(s)) return 'Any time of day, with or without food';
  if (/รับประทานก่อนนอน/.test(s)) return 'At bedtime (evening)';
  if (/ฉีดเข้าใต้ผิวหนัง/.test(s)) return 'Subcutaneous injection';
  if (/IV Infusion/.test(s)) return 'IV Infusion in specialist clinic';
  if (/ขณะท้องว่าง/.test(s)) return 'Once daily on empty stomach at bedtime (≥ 2 hrs post-dinner)';
  if (/ผสมน้ำเปล่า/.test(s)) return 'Mix with water or juice before meals';
  if (/ก่อนอาหาร 30 นาที/.test(s)) return '30 mins before morning & evening meals';
  if (/พร้อมอาหาร/.test(s) || /หลังอาหาร/.test(s)) return 'With or immediately after meals';
  return s;
}

function formatRenalDosing(str, lang = 'th') {
  if (!str) return '';
  if (lang !== 'en') return str;
  if (DLD_EN_TR[str]) return DLD_EN_TR[str];
  return String(str)
    .replace(/ไม่ต้องปรับขนาดยาในผู้ป่วยไตเสื่อมทุกระยะ รวมถึง ESRD และฟอกเลือด \(ขับออกทางไต < 2%\)/g, 'No dose adjustment required across all CKD stages, including ESRD & hemodialysis (renal excretion < 2%)')
    .replace(/ไม่ต้องปรับขนาดยา/g, 'No dose adjustment required')
    .replace(/ในทุกระดับการทำงานของไต/g, 'across all stages of CKD')
    .replace(/ปลอดภัยที่สุดในไตเสื่อม/g, 'Safest statin in CKD / Hemodialysis')
    .replace(/และผู้ป่วยฟอกเลือด/g, 'and hemodialysis')
    .replace(/ขนาดยาสูงสุดไม่เกิน/g, 'Maximum dose cap:')
    .replace(/ห้ามใช้ใน/g, 'Contraindicated in')
    .replace(/ห้ามใช้เด็ดขาด/g, 'Strictly contraindicated')
    .replace(/ลดขนาดยาลง/g, 'Reduce dose');
}

function trEn(str, lang = 'th') {
  return lang === 'en' && DLD_EN_TR[str] ? DLD_EN_TR[str] : str;
}

function nlemLetter(nlem, lang = 'th') {
  if (lang !== 'en') return nlem;
  return nlem === 'ก' ? 'A' : nlem === 'ค' ? 'C' : nlem === 'จ2' ? 'J2' : nlem;
}

function formatNlemFull(drug, lang = 'th') {
  if (!drug) return '';
  if (lang !== 'en') return drug.nlemFull;
  if (drug.id === 'atorvastatin') return 'Thailand NLEM Category A (40 mg tablet only, with criteria)';
  if (drug.nlem === 'ก') return 'Thailand NLEM Category A (Essential core medicine, fully covered)';
  if (drug.nlem === 'ค') return 'Thailand NLEM Category C (Specialist prescription / High risk)';
  if (drug.nlem === 'จ2') return 'Thailand NLEM Category J2 (Special access / HIV & special programs)';
  if (/ถอนทะเบียน/.test(drug.nlemFull)) return 'Withdrawn worldwide since August 2001';
  if (/ยังไม่ขึ้นทะเบียน/.test(drug.nlemFull)) return 'Not registered in Thailand (Special access / Orphan drug)';
  if (/อดีตเคย/.test(drug.nlemFull)) return 'Previously approved by Thai FDA (Historical)';
  return 'Non-NLEM (Not included in Thai National List of Essential Medicines)';
}

function formatNlemNote(drug, lang = 'th') {
  if (!drug) return '';
  if (lang !== 'en') return drug.nlemNote;
  if (drug.id === 'atorvastatin') return '40 mg tablet only, with criteria (NLEM 2026): simvastatin 40 mg for 3-6 months not at LDL-C goal, FH, ACS/ASCVD within 12 months, or simvastatin intolerance.';
  if (drug.id === 'rosuvastatin') return 'Not on the 2026 NLEM. Used when atorvastatin is not tolerated, or with CYP3A4 interaction concerns.';
  if (drug.id === 'simvastatin') return 'First-line statin for moderate risk or initial dyslipidemia management under Universal Coverage Scheme.';
  if (drug.id === 'pravastatin') return 'Preferred statin for HIV patients on protease inhibitor antiretroviral therapy (not on the 2026 NLEM).';
  if (drug.id === 'ezetimibe') return 'NLEM 2026 criteria: sitosterolemia, or ASCVD on a statin still above goal (ACS 55, chronic coronary disease 70 mg/dL); review at 4-6 weeks.';
  if (drug.id === 'fenofibrate') return 'Primary indication: Severe Hypertriglyceridemia (TG ≥ 500 mg/dL) for pancreatitis prevention, or high-risk mixed dyslipidemia.';
  if (drug.id === 'gemfibrozil') return 'Category A fibrate for severe TG; strictly contraindicated in combination with any statin.';
  if (/ถอนทะเบียน/.test(drug.nlemNote)) return 'Withdrawn from worldwide market following fatal rhabdomyolysis cases, especially with gemfibrozil co-prescription.';
  return trEn(drug.nlemNote, lang);
}

function formatNonStatinRole(drug, lang = 'th') {
  if (!drug) return '';
  if (lang !== 'en') return drug.nonStatinRole;
  if (drug.id === 'ezetimibe') return 'Inhibits NPC1L1; adds about 25% LDL reduction with statin or monotherapy in statin intolerance';
  if (drug.id === 'fenofibrate') return 'Reduces TG 20-35%; safe in combination with statin (pancreatitis prevention)';
  if (drug.id === 'gemfibrozil') return 'Reduces TG 20-35% (⚠️ Not recommended with statins: rhabdomyolysis risk)';
  if (drug.id === 'evolocumab') return 'Reduces LDL 55-65% (up to 75-85% when combined with statin)';
  if (drug.id === 'alirocumab') return 'Reduces LDL 50-60%; reduces recurrent MACE in post-ACS patients';
  if (drug.id === 'inclisiran') return 'Silences hepatic PCSK9 mRNA; reduces LDL ~50-55% with twice-yearly dosing';
  if (drug.id === 'bempedoic') return 'Hepatic ACL inhibitor; reduces LDL 15-25% without muscle activation (no myopathy)';
  if (drug.id === 'icosapent') return 'Reduces TG 20-35% and reduces MACE / CV death by 25% (REDUCE-IT study)';
  if (drug.id === 'cholestyramine') return 'Non-systemic bile acid binder; reduces LDL 15-25%; not absorbed';
  if (drug.id === 'omega3_ee') return 'Reduces TG 20-45% for severe hypertriglyceridemia (TG ≥ 500 mg/dL)';
  if (drug.id === 'bezafibrate') return 'Pan-PPAR agonist (α, δ, γ); reduces TG and raises HDL; safe with statin';
  if (drug.id === 'pemafibrate') return 'Lowers TG (about 26% vs placebo) but did not reduce cardiovascular events (PROMINENT)';
  if (drug.id === 'ciprofibrate') return 'Once-daily potent fibrate (Lipanor); reduces TG 30-45%';
  if (drug.id === 'colesevelam') return 'Second-generation bile acid sequestrant with dual LDL and HbA1c reduction';
  if (drug.id === 'niacin_er') return 'Broad lipid modulator (raises HDL, lowers TG/Lp(a)); historical landmark';
  if (drug.id === 'evinacumab') return 'ANGPTL3 inhibitor mAb; reduces LDL 45-50% independent of LDL receptors in HoFH';
  if (drug.id === 'lomitapide') return 'MTP inhibitor; reduces LDL 40-50% in HoFH under specialized REMS safety program';
  return drug.nonStatinRole;
}

function formatPearls(drug, lang = 'th') {
  if (!drug) return '';
  if (lang !== 'en') return drug.pearls;
  if (drug.id === 'atorvastatin') return 'First-line statin choice in patients with CKD or hemodialysis due to ~100% hepatic elimination; no renal dose adjustments needed.';
  if (drug.id === 'rosuvastatin') return 'Most potent statin mg-for-mg. Not metabolized by CYP3A4, offering fewer drug interactions. In Asians, 5-10 mg starting dose is recommended (max 20 mg/day).';
  if (drug.id === 'simvastatin') return 'Category A core statin, highly economical for moderate risk. Highly prone to CYP3A4 interactions; do not prescribe 80 mg/day due to myopathy risk.';
  if (drug.id === 'pitavastatin') return 'Very little CYP metabolism, so few CYP3A4 interactions. Any statin can raise HbA1c and glucose; monitor patients at risk of diabetes.';
  if (drug.id === 'pravastatin') return 'Zero hepatic CYP metabolism, making it the safest statin with HIV protease inhibitors or in patients with lipophilic statin intolerance.';
  if (drug.id === 'fluvastatin') return 'Minimal renal clearance (<6%), but lower LDL-lowering efficacy compared to Atorvastatin or Rosuvastatin.';
  if (drug.id === 'ezetimibe') return 'Inhibits intestinal NPC1L1 transporter. Combining with statin achieves dual inhibition (liver + intestine), adding about 25% LDL reduction without myopathy risk.';
  if (drug.id === 'atorva_eze') return 'Fixed-dose combination helps ACS / Very High-risk ASCVD patients reach LDL target (< 70, ACS < 55 mg/dL) rapidly without escalating statin to 80 mg.';
  if (drug.id === 'rosuva_eze') return 'Most potent oral combination therapy available, achieving up to 65-72% LDL-C reduction.';
  if (drug.id === 'fenofibrate') return 'Fibrate of choice when combining with statin (does not inhibit OATP1B1 glucuronidation, unlike gemfibrozil).';
  if (drug.id === 'gemfibrozil') return '⚠️ Landmark safety warning: avoid combining with any statin (contraindicated with simvastatin) because of severe rhabdomyolysis and acute kidney injury risk. If a fibrate is needed with a statin, use fenofibrate.';
  if (drug.id === 'cerivastatin') return '⚠️ Landmark Historic Safety Case: Baycol was withdrawn globally in August 2001 after fatal rhabdomyolysis cases when co-prescribed with gemfibrozil.';
  if (drug.id === 'evolocumab') return 'Inhibits PCSK9 so hepatic LDL receptors are not degraded, removing large amounts of LDL from blood. Easy subcutaneous injection every 2 weeks, safe and free of muscle symptoms, but expensive.';
  if (drug.id === 'alirocumab') return 'ODYSSEY OUTCOMES: fewer major cardiovascular events after ACS (HR 0.85); all-cause mortality was lower at a nominal level only.';
  if (drug.id === 'bempedoic') return 'Inhibits ATP citrate lyase (ACL), upstream of HMG-CoA reductase in cholesterol synthesis. A prodrug activated only in the liver (skeletal muscle lacks the ACSVL1 enzyme), so it does not cause statin-type muscle symptoms. Monitor uric acid; tendon rupture has been reported.';
  if (drug.id === 'icosapent') return 'REDUCE-IT showed pure EPA 4 g/day reduced MACE by 25% and CV death by 20% in patients with controlled LDL but TG 135-499 mg/dL. Unlike general fish oil, it does not raise LDL-C. Monitor for atrial fibrillation.';
  if (drug.id === 'cholestyramine') return 'Not absorbed, so it may be considered in pregnancy with severe FH. Drawbacks: constipation, poor palatability, and it can raise triglycerides (avoid when TG is high). Separate other drugs by at least 1 hour before or 4-6 hours after.';
  if (drug.id === 'simva_eze') return 'Popular Thai FDC; IMPROVE-IT showed adding ezetimibe to simvastatin reduces cardiovascular events after ACS. Same simvastatin interaction limits apply (no 10/80 mg).';
  if (drug.id === 'bempedoic_eze') return 'Oral non-statin combination with two complementary mechanisms (hepatic ACL inhibition plus intestinal NPC1L1 blockade), lowering LDL-C close to a moderate-intensity statin without statin-type muscle symptoms. Monitor uric acid.';
  if (drug.id === 'omega3_ee') return 'Contains both EPA and DHA; suited to severe hypertriglyceridemia (TG ≥ 500 mg/dL). Unlike pure EPA (icosapent ethyl), DHA can raise LDL-C. Monitor for atrial fibrillation at 4 g/day.';
  if (drug.id === 'bezafibrate') return 'Pan-PPAR (α, γ, δ) agonist that lowers TG and raises HDL; safer than gemfibrozil with statins. Renal dose adjustment is required (Retard form contraindicated at CrCl < 60 mL/min). Bezalip registration is cancelled in Thailand.';
  if (drug.id === 'pemafibrate') return 'PROMINENT (10,497 patients with diabetes, TG 200-499): lowered TG but not cardiovascular events (HR 1.03), and ApoB rose. Also contraindicated with gallstones.';
  if (drug.id === 'ciprofibrate') return 'Very long half-life (~80 hours) allows once-daily 100 mg dosing, but it accumulates in renal impairment. No Thai FDA registration found for Lipanor.';
  if (drug.id === 'colesevelam') return 'Second-generation bile acid sequestrant: better tolerated than cholestyramine, fewer fat-soluble vitamin effects, and also lowers HbA1c in type 2 diabetes (~0.5%). Avoid if TG > 500 mg/dL; not marketed in Thailand.';
  if (drug.id === 'lovastatin') return 'The first statin (fungal-derived, Merck). Once widely available, now largely replaced by simvastatin and atorvastatin in public hospitals.';
  if (drug.id === 'niacin_er') return 'Historic broad lipid modulator that raises HDL-C, but AIM-HIGH and HPS2-THRIVE showed no additional CV benefit on top of statins. Taking aspirin or ibuprofen 30 minutes beforehand reduces flushing. Niaspan registration is cancelled in Thailand.';
  if (drug.id === 'evinacumab') return 'ANGPTL3 inhibitor that lowers LDL-C independently of the LDL receptor, so it works even in null/null HoFH where statins and PCSK9 inhibitors fail. Given as IV infusion every 4 weeks; not registered in Thailand.';
  if (drug.id === 'lomitapide') return 'Inhibits microsomal triglyceride transfer protein (MTP) in liver and gut, blocking VLDL and chylomicron assembly. Large LDL-C reduction, but causes hepatic steatosis and fatty diarrhea unless dietary fat is restricted. Boxed warning: hepatotoxicity; REMS program.';
  if (drug.id === 'inclisiran') return 'Transformative twice-yearly siRNA therapy targeting hepatic PCSK9 mRNA, delivering sustained ~50-55% LDL reduction.';
  return drug.pearls;
}

function formatPregnancy(str, lang = 'th') {
  if (!str) return '';
  if (lang !== 'en') return str;
  if (DLD_EN_TR[str]) return DLD_EN_TR[str];
  return String(str)
    .replace(/ห้ามใช้ในสตรีมีครรภ์และสตรีให้นมบุตร/g, 'Contraindicated in pregnancy & lactation')
    .replace(/ต้องหยุดยาอย่างน้อย 1-3 เดือนก่อนวางแผนตั้งครรภ์/g, 'discontinue at least 1-3 months prior to conception')
    .replace(/ห้ามใช้ในสตรีมีครรภ์/g, 'Contraindicated in pregnancy')
    .replace(/ห้ามใช้ในหญิงมีครรภ์/g, 'Contraindicated in pregnancy')
    .replace(/ใช้เฉพาะเมื่อประโยชน์เหนือกว่าความเสี่ยงอย่างชัดเจน/g, 'Use only if potential benefit justifies potential fetal risk')
    .replace(/ปลอดภัยค่อนข้างสูงในสตรีมีครรภ์เนื่องจากไม่ดูดซึมเข้าร่างกาย/g, 'Relatively safe in pregnancy; minimal systemic absorption')
    .replace(/ในขนาดรักษาไขมัน/g, 'at lipid-lowering doses')
    .replace(/ห้ามใช้โดยเด็ดขาด เสี่ยงพิการแต่กำเนิด/g, 'Strictly contraindicated due to teratogenicity risk');
}

function formatInteraction(str, lang = 'th') {
  if (!str) return '';
  if (lang !== 'en') return str;
  if (DLD_EN_TR[str]) return DLD_EN_TR[str];
  return String(str)
    .replace(/ห้ามใช้ร่วมกับ/g, 'Contraindicated with')
    .replace(/เสี่ยง Rhabdomyolysis สูงมาก/g, 'severe rhabdomyolysis risk')
    .replace(/ระวังและจำกัดขนาดยาเมื่อใช้ร่วมกับ/g, 'Caution and dose restriction with')
    .replace(/ไม่ควรใช้.*เกิน/g, 'Do not exceed')
    .replace(/ระดับยา.*สูงขึ้น/g, 'Plasma levels increased')
    .replace(/หลีกเลี่ยงการใช้ร่วมกัน/g, 'avoid combination')
    .replace(/ลดการดูดซึมยา.*ลง/g, 'reduces absorption')
    .replace(/ควรทานห่างกันอย่างน้อย/g, 'separate administration by at least')
    .replace(/ชม\./g, 'hours')
    .replace(/ชั่วโมง/g, 'hours')
    .replace(/ปลอดภัยสูงมากเมื่อใช้ร่วมกับ/g, 'High safety profile when co-prescribed with')
    .replace(/แทบไม่มีปฏิกิริยากับ/g, 'Minimal interaction with')
    .replace(/ไม่มี CYP.*interaction/g, 'No CYP450 or P-gp interactions; safe with statins, ezetimibe, PCSK9i');
}

function formatMonitoring(str, lang = 'th') {
  if (!str) return '';
  if (lang !== 'en') return str;
  if (DLD_EN_TR[str]) return DLD_EN_TR[str];
  return String(str)
    .replace(/ตรวจ Lipid Panel หลังเริ่มยาหรือปรับขนาดทุก 4-12 สัปดาห์/g, 'Lipid Panel 4-12 weeks after initiation or dose titration')
    .replace(/ตรวจ LFT \(ALT\) เฉพาะ baseline หรือเมื่อมีอาการตับผิดปกติ/g, 'LFT (ALT) at baseline and when clinically indicated')
    .replace(/ตรวจ CK เฉพาะเมื่อมีอาการปวดกล้ามเนื้อ/g, 'Serum CK only if muscle symptoms or weakness develop')
    .replace(/ตรวจการทำงานของไต \(eGFR, Cr\) เป็นระยะ/g, 'Periodic renal function monitoring (eGFR, serum creatinine)');
}

function getDoseDisplay(drug, lang = 'th') {
  const isEn = lang === 'en';
  const mgDay = isEn ? ' mg/day' : ' mg/วัน';
  const gDay = isEn ? ' g/day' : ' g/วัน';
  const q6m = isEn ? '284 mg SC every 6 months' : '284 mg SC ทุก 6 เดือน';
  if (drug.id === 'atorvastatin') return '10 - 80' + mgDay;
  if (drug.id === 'rosuvastatin') return '5 - 20' + mgDay;
  if (drug.id === 'simvastatin') return '10 - 40' + mgDay;
  if (drug.id === 'pitavastatin') return '1 - 4' + mgDay;
  if (drug.id === 'pravastatin') return '10 - 40' + mgDay;
  if (drug.id === 'fluvastatin') return '20 - 80' + mgDay;
  if (drug.id === 'ezetimibe') return '10' + mgDay;
  if (drug.id === 'atorva_eze') return '10/10 - 80/10' + mgDay;
  if (drug.id === 'rosuva_eze') return '5/10 - 20/10' + mgDay;
  if (drug.id === 'fenofibrate') return '145 - 200' + mgDay;
  if (drug.id === 'gemfibrozil') return isEn ? '600 mg bid (1,200 mg/day)' : '600 mg bid (1,200 mg/วัน)';
  if (drug.id === 'pemafibrate') return isEn ? '0.1 mg bid (max 0.4 mg/day)' : '0.1 mg bid (สูงสุด 0.4 mg/วัน)';
  if (drug.id === 'evolocumab') return '140 mg Q2W / 420 mg M';
  if (drug.id === 'alirocumab') return '75 - 150 mg Q2W';
  if (drug.id === 'inclisiran') return q6m;
  if (drug.id === 'bempedoic') return '180' + mgDay;
  if (drug.id === 'icosapent') return isEn ? '2 g bid (4 g/day)' : '2 g bid (4 g/วัน)';
  if (drug.id === 'cholestyramine') return '4 - 16' + gDay;
  if (drug.doseRange) {
    if (isEn) return formatDose(drug.doseRange, 'en').trim();
    return drug.doseRange.replace(/\s*รับประทาน.*/i, '').trim();
  }
  return '';
}

const INTENSITY_SECTIONS = [
  {
    id: 'high',
    titleTh: 'High-Intensity Statins & Combinations (ลด LDL-C ≥ 50%)',
    titleEn: 'High-Intensity Statins & Combinations (≥ 50% LDL-C reduction)',
    descTh: 'สำหรับผู้ป่วย ASCVD / High Risk (เป้าหมาย LDL < 70 mg/dL, ACS < 55)',
    descEn: 'For ASCVD / High Risk patients (LDL Goal < 70 mg/dL, ACS < 55)',
    badgeColor: 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 border-rose-200 dark:border-rose-900',
    dotColor: 'bg-rose-500'
  },
  {
    id: 'moderate',
    titleTh: 'Moderate-Intensity Statins (ลด LDL-C 30 - 49%)',
    titleEn: 'Moderate-Intensity Statins (30 - 49% LDL-C reduction)',
    descTh: 'สำหรับผู้ป่วย Moderate Risk (เป้าหมาย LDL < 100 mg/dL)',
    descEn: 'For Moderate Risk patients (LDL Goal < 100 mg/dL)',
    badgeColor: 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 border-amber-200 dark:border-amber-900',
    dotColor: 'bg-amber-500'
  },
  {
    id: 'low',
    titleTh: 'Low-Intensity Statins (ลด LDL-C < 30%)',
    titleEn: 'Low-Intensity Statins (< 30% LDL-C reduction)',
    descTh: 'สำหรับผู้ที่ไม่ทนยาขนาดสูง หรือใช้เป็นขนาดยาเริ่มต้นในผู้ป่วยสูงอายุ',
    descEn: 'For patients unable to tolerate high doses or initial therapy in elderly',
    badgeColor: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border-emerald-200 dark:border-emerald-900',
    dotColor: 'bg-emerald-500'
  },
  {
    id: 'non_statin',
    titleTh: 'Non-Statin Therapies & Add-on Agents (ยานอกกลุ่ม Statin)',
    titleEn: 'Non-Statin Therapies & Add-on Agents',
    descTh: 'ยาเสริมฤทธิ์ Statin (Ezetimibe, PCSK9i, ACLi) หรือยาลดไตรกลีเซอไรด์ (Fibrates, Omega-3)',
    descEn: 'Statin add-ons (Ezetimibe, PCSK9i, ACLi) and triglyceride-lowering agents (Fibrates, Omega-3)',
    badgeColor: 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300 border-slate-200 dark:border-slate-700',
    dotColor: 'bg-teal-500'
  }
];

// Drug cards follow the Bronchodilator Guide: picture, class pill, "CLASS : generic", country line with NLEM,
// facts box with label / value rows, one coloured note box, Select + Details at the top right.
const CLASS_TAG = {
  statin: ['Statin', 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300', 'text-blue-600 dark:text-blue-400'],
  ezetimibe: ['Ezetimibe', 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300', 'text-emerald-600 dark:text-emerald-400'],
  combination: ['FDC', 'bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300', 'text-purple-600 dark:text-purple-400'],
  pcsk9: ['PCSK9', 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300', 'text-rose-600 dark:text-rose-400'],
  fibrate: ['Fibrate', 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300', 'text-amber-600 dark:text-amber-400'],
  acli: ['ACL', 'bg-cyan-100 text-cyan-800 dark:bg-cyan-950 dark:text-cyan-300', 'text-cyan-600 dark:text-cyan-400'],
  novel_biologic: ['Biologic', 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300', 'text-slate-600 dark:text-slate-300'],
  non_statin: ['Non-statin', 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300', 'text-slate-600 dark:text-slate-300'],
  omega3: ['Omega-3', 'bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300', 'text-teal-600 dark:text-teal-400'],
  bile_acid: ['BAS', 'bg-orange-100 text-orange-800 dark:bg-orange-950 dark:text-orange-300', 'text-orange-600 dark:text-orange-400']
};
const classTag = (drug) => CLASS_TAG[drug.classId] || [drug.className, 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300', 'text-slate-600 dark:text-slate-300'];

function GenericTag({ drug, lang }) {
  if (!DLD_TH_GENERIC.includes(drug.id)) return null;
  return (
    <span data-generic className="mr-1 inline-block whitespace-nowrap rounded border border-teal-200 bg-teal-50 px-1 text-[10px] font-bold text-teal-800 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-300">
      {lang === 'en' ? 'Generic available' : 'มียาสามัญ (generic)'}
    </span>
  );
}

// Brand names, led by a tag when a generic is registered in Thailand.
function BrandNames({ drug, lang }) {
  return (
    <>
      <GenericTag drug={drug} lang={lang} />
      {drug.brandNames.join(', ')}
    </>
  );
}

function NlemTag({ drug, lang }) {
  const tone = drug.nlem === 'non-nlem'
    ? 'border-slate-200 bg-slate-50 text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400'
    : drug.nlem === 'ก'
      ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
      : 'border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-300';
  return (
    <span className={`font-bold rounded border inline-flex items-center whitespace-nowrap text-[10px] px-1 py-px ${tone}`}>
      {drug.nlem === 'non-nlem' ? (lang === 'en' ? 'Non-NLEM' : 'ยานอกบัญชี') : `${lang === 'en' ? 'NLEM ' : 'บัญชี '}${nlemLetter(drug.nlem, lang)}`}
    </span>
  );
}

function ThStatusTag({ drug, lang }) {
  const st = DLD_REG_STATUS[drug.id]?.th?.s;
  if (st !== 'past' && st !== 'never') return null;
  return (
    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-900">
      {st === 'past' ? (lang === 'en' ? 'TH † Discontinued' : 'TH † เคยมีทะเบียน') : (lang === 'en' ? 'TH ⊘ Unregistered' : 'TH ⊘ ยังไม่ขึ้นทะเบียน')}
    </span>
  );
}

function CardActions({ drug, isComparing, onToggleCompare, onOpenDetail, lang, t }) {
  return (
    <div className="absolute top-3 right-3 md:top-4 md:right-4 flex flex-col items-end gap-1.5 print:hidden" data-card-actions>
      <button
        onClick={(e) => { e.stopPropagation(); onToggleCompare(drug); }}
        className={`flex items-center gap-1 px-2 md:px-2.5 py-1 rounded-md text-[10px] font-bold tracking-wider uppercase transition-colors border shadow-sm cursor-pointer ${
          isComparing ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:border-indigo-300 hover:text-indigo-600'
        }`}
        title={isComparing ? (lang === 'en' ? 'Remove from compare' : 'นำออกจากการเปรียบเทียบ') : (lang === 'en' ? 'Select to compare' : 'เลือกเปรียบเทียบ')}
      >
        {isComparing ? <CheckIcon className="w-3 h-3" /> : <CompareIcon className="w-3 h-3" />}
        <span className="hidden sm:inline">{isComparing ? (t.selected || 'เลือกแล้ว') : (t.select || 'เทียบ')}</span>
      </button>
      <button
        onClick={(e) => { e.stopPropagation(); onOpenDetail(drug); }}
        className="flex items-center gap-1 px-2 md:px-2.5 py-1 rounded-md text-[10px] font-bold tracking-wider uppercase border border-indigo-100 dark:border-indigo-900/60 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 shadow-sm transition-colors cursor-pointer"
      >
        <span>{t.detailBtn || (lang === 'en' ? 'Details' : 'รายละเอียด')}</span>
        <span aria-hidden="true">›</span>
      </button>
    </div>
  );
}

function Fact({ label, children, tone = 'text-slate-900 dark:text-white' }) {
  return (
    <div className="flex justify-between items-start gap-2 border-b border-slate-200 dark:border-slate-700/70 pb-1.5 pt-1 min-w-0">
      <span className="text-slate-500 dark:text-slate-400 font-medium shrink-0">{label}</span>
      <span className={`font-bold text-right break-words min-w-0 ${tone}`}>{children}</span>
    </div>
  );
}

// Cards show the figure only; notes in brackets stay in Details
const shortLdl = (drug, lang) => formatLdlEffect(drug.ldlEffect, lang).replace(/\s*\(.*\)\s*$/, '');
// TG and HDL on cards: remarks are dropped, but brackets with a figure or a limit (a warning) stay
const shortEffect = (str, lang) => formatLdlEffect(str, lang).replace(/\s*\([^)]*\)/g, (m) => (/[%>]/.test(m) ? m : ''));
const effectTone = (str) => (/ห้าม/.test(str || '') ? 'text-amber-700 dark:text-amber-300' : 'text-slate-800 dark:text-slate-200');

// A role sentence that only repeats the card's LDL figures is left out
const cardRole = (drug, lang) => {
  const role = formatNonStatinRole(drug, lang) || formatTiming(drug.timing, lang);
  const figures = shortLdl(drug, lang).match(/\d+/g);
  return role && /LDL/i.test(role) && figures && figures.every(n => role.includes(n)) ? '' : role;
};

const renalNote = (drug, isEn) => ({
  safe: [isEn ? 'No renal adjustment needed / Dialysis safe' : 'ไม่ต้องปรับขนาดยาในโรคไต/ฟอกเลือด', 'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300', CheckIcon],
  caution: [isEn ? 'Dose reduction if CrCl < 30 mL/min' : 'ปรับลดขนาดยาใน CrCl < 30 mL/min', 'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-300', AlertTriangleIcon],
  danger: [isEn ? 'Contraindicated in Severe CKD / eGFR < 30' : 'ห้ามใช้ใน Severe CKD / eGFR < 30', 'border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300', AlertTriangleIcon]
}[drug.renalSafety]);

function RhabdoLine({ drug, isEn }) {
  const r = DLD_RHABDO[drug.id];
  return (
    <div className="mt-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-[11px] leading-snug" data-rhabdo>
      <span className="text-slate-500 dark:text-slate-400">Rhabdomyolysis: </span>
      <span className={r ? 'font-bold text-rose-700 dark:text-rose-300' : 'font-bold text-slate-400'}>{r ? r.v : 'N/A'}</span>
      {r && <span className="block text-[10px] text-slate-500 dark:text-slate-400">{isEn ? r.en : r.th}</span>}
    </div>
  );
}

function DrugTileCard({ drug, showNames = true, showClass = true, isComparing, onToggleCompare, onOpenDetail, lang = 'th', t = DLD_TRANSLATIONS.th, regions = REG_COUNTRIES }) {
  const isEn = lang === 'en';
  const [tag, pill] = classTag(drug);
  const renal = drug.renalSafety === 'safe' ? null : renalNote(drug, isEn);
  const RenalIcon = renal && renal[2];
  return (
    <div
      onClick={() => onOpenDetail(drug)}
      className={`h-full cursor-pointer rounded-xl md:rounded-2xl border p-3.5 md:p-5 flex flex-col bg-white dark:bg-slate-900 shadow-sm hover:shadow-md transition-all relative ${
        isComparing ? 'border-indigo-500 ring-2 ring-indigo-500/20' : 'border-slate-200 dark:border-slate-800'
      }`}
    >
      <CardActions drug={drug} isComparing={isComparing} onToggleCompare={onToggleCompare} onOpenDetail={onOpenDetail} lang={lang} t={t} />
      <div className="flex-grow">
        <div className="flex items-start gap-3 mb-2 pr-20 sm:pr-28">
          <div className="p-1.5 md:p-2 rounded-lg md:rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-100 dark:border-slate-800 shrink-0">
            <DrugPicture drug={drug} className="w-11 h-11" />
          </div>
          <div className="min-w-0">
            <h3 className="text-base font-extrabold text-slate-800 dark:text-white leading-tight mb-1 break-words">{drug.name}</h3>
            <div className="flex gap-1.5 items-center flex-wrap">
              {showClass && <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${pill}`}>{tag}</span>}
              {!regions.includes('th') && <ThStatusTag drug={drug} lang={lang} />}
            </div>
          </div>
        </div>
        {!(showNames && regions.some(r => (DLD_REG_STATUS[drug.id]?.[r]?.s || 'never') !== 'never')) && (
          <p className="text-[11px] text-slate-500 dark:text-slate-400 break-words mb-2"><BrandNames drug={drug} lang={lang} /></p>
        )}

        <CountryLines drug={drug} t={t} lang={lang} regions={regions} showNames={showNames} nlem className="mb-2" />
        {!regions.includes('th') && <NlemTag drug={drug} lang={lang} />}

        <div className="space-y-1 text-xs bg-slate-50 dark:bg-slate-800/50 p-2.5 rounded-lg border border-slate-100 dark:border-slate-800 mt-2">
          <Fact label="LDL-C" tone="text-cyan-700 dark:text-cyan-300">{shortLdl(drug, lang)}</Fact>
          <Fact label="HDL-C" tone={effectTone(drug.hdlEffect)}>{shortEffect(drug.hdlEffect, lang) || 'N/A'}</Fact>
          <Fact label="TG" tone={effectTone(drug.tgEffect)}>{shortEffect(drug.tgEffect, lang) || 'N/A'}</Fact>
          {drug.intensityDosing ? (
            <div className="pt-1">
              <span className="block text-slate-500 dark:text-slate-400 font-medium mb-1">{isEn ? 'Statin intensity by dose (mg/day)' : 'ขนาดยาตามความแรง (mg/วัน)'}</span>
              <div className="grid grid-cols-3 gap-1.5 text-center">
                {[['low', 'Low (<30%)', 'text-emerald-700 dark:text-emerald-300'], ['moderate', 'Mod (30-49%)', 'text-amber-700 dark:text-amber-300'], ['high', 'High (≥50%)', 'text-rose-700 dark:text-rose-300']].map(([k, label, tone]) => (
                  <div key={k} className={`min-w-0 rounded-md border p-1.5 ${drug.intensityDosing[k] ? 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900' : 'border-slate-200/60 dark:border-slate-800 bg-slate-200/60 dark:bg-slate-800/40 opacity-60'}`} data-dose-box={drug.intensityDosing[k] ? 'on' : 'off'}>
                    <span className="block text-[10px] font-bold text-slate-500 dark:text-slate-400">{label}</span>
                    <span className={`block text-[11px] font-extrabold break-words ${drug.intensityDosing[k] ? tone : 'text-slate-400'}`}>{drug.intensityDosing[k] ? formatDose(drug.intensityDosing[k], lang).replace(/\s*mg\/(วัน|day)/g, '') : '—'}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <>
              <Fact label={isEn ? 'Dose' : 'ขนาดยา'} tone="text-indigo-700 dark:text-indigo-300">{drug.nonStatinDose ? formatDose(drug.nonStatinDose, lang) : getDoseDisplay(drug, lang)}</Fact>
              {cardRole(drug, lang) && <p className="pt-1 text-[11px] leading-snug text-slate-600 dark:text-slate-400">{cardRole(drug, lang)}</p>}
            </>
          )}
        </div>
      </div>

      {renal && (
        <div className={`mt-2 rounded-lg border px-2.5 py-2 flex items-center gap-2 text-[11px] font-bold ${renal[1]}`}>
          <RenalIcon className="w-4 h-4 shrink-0" />
          <span>{renal[0]}</span>
        </div>
      )}
      <RhabdoLine drug={drug} isEn={isEn} />
    </div>
  );
}

// List view: one card per drug, picture left, facts along the bottom
function DrugListCard({ drug, showNames = true, showClass = true, isComparing, onToggleCompare, onOpenDetail, lang, t, regions }) {
  const isEn = lang === 'en';
  const [tag, pill] = classTag(drug);
  const doses = drug.intensityDosing
    ? [['Low', drug.intensityDosing.low], ['Mod', drug.intensityDosing.moderate], ['High', drug.intensityDosing.high]].filter(x => x[1]).map(([k, v]) => `${k} ${formatDose(v, lang)}`).join(' · ')
    : (drug.nonStatinDose ? formatDose(drug.nonStatinDose, lang) : getDoseDisplay(drug, lang));
  return (
    <div
      onClick={() => onOpenDetail(drug)}
      className={`cursor-pointer rounded-xl border p-3 md:p-4 bg-white dark:bg-slate-900 hover:shadow-sm transition-all relative ${isComparing ? 'border-indigo-500 ring-2 ring-indigo-500/20' : 'border-slate-200 dark:border-slate-800'}`}
    >
      <CardActions drug={drug} isComparing={isComparing} onToggleCompare={onToggleCompare} onOpenDetail={onOpenDetail} lang={lang} t={t} />
      <div className="flex items-center gap-3 min-w-0 pr-20 sm:pr-28">
        <div className="p-1.5 rounded-lg bg-slate-50 dark:bg-slate-800/80 border border-slate-100 dark:border-slate-800 shrink-0">
          <DrugPicture drug={drug} className="w-11 h-11" />
        </div>
        <div className="min-w-0 leading-tight">
          <div className="flex items-center gap-1.5 flex-wrap mb-0.5">
            <h3 className="font-bold text-slate-800 dark:text-white text-[13px] sm:text-sm break-words min-w-0">{drug.name}</h3>
            {showClass && <span className={`text-[10px] font-bold px-1 rounded uppercase tracking-wider ${pill}`}>{tag}</span>}
            {!regions.includes('th') && <ThStatusTag drug={drug} lang={lang} />}
          </div>
          <CountryLines drug={drug} t={t} lang={lang} regions={regions} showNames={showNames} nlem className="" />
        {!regions.includes('th') && <NlemTag drug={drug} lang={lang} />}
        </div>
      </div>
      <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1 mt-2 text-[11px] sm:text-xs">
        <span><span className="text-slate-500 dark:text-slate-400">LDL-C: </span><span className="font-bold text-cyan-700 dark:text-cyan-300">{shortLdl(drug, lang)}</span></span>
        {[['HDL-C', drug.hdlEffect], ['TG', drug.tgEffect]].map(([label, effect]) => (
          <span key={label}><span className="text-slate-500 dark:text-slate-400">{label}: </span><span className={`font-bold ${effectTone(effect)}`}>{shortEffect(effect, lang) || 'N/A'}</span></span>
        ))}
        <span className="min-w-0 break-words"><span className="text-slate-500 dark:text-slate-400">{isEn ? 'Dose: ' : 'ขนาดยา: '}</span><span className="font-bold text-indigo-700 dark:text-indigo-300">{doses}</span></span>
      </div>
      <RhabdoLine drug={drug} isEn={isEn} />
    </div>
  );
}

const CLASS_HEADINGS = {
  statin: 'Statins', combination: 'Fixed-dose combinations (FDC)', ezetimibe: 'Ezetimibe', pcsk9: 'PCSK9 inhibitors / siRNA',
  acli: 'ACL inhibitors', fibrate: 'Fibrates', omega3: 'Omega-3', bile_acid: 'Bile acid sequestrants'
};
// A heading goes before the first drug of each class; classes without their own heading share "Novel and other"
function ClassHeading({ drugs, index }) {
  const name = (d) => CLASS_HEADINGS[d.classId] || 'Novel and other';
  if (index > 0 && name(drugs[index - 1]) === name(drugs[index])) return null;
  return <h2 data-class-heading className="col-span-full text-sm font-extrabold text-slate-700 dark:text-slate-200 pt-1">{name(drugs[index])}</h2>;
}

function DrugDirectoryTab({
  drugs,
  totalAvailable = 0,
  totalInDatabase = DLD_DRUGS.length,
  onOpenCalculator = () => {},
  onOpenWizard = () => {},
  onOpenFollowup = () => {},
  onOpenLifestyle = () => {},
  onOpenSimulator = () => {},
  onOpenCompare = () => {},
  onOpenRef = () => {},
  onOpenLegend = () => {},
  viewMode,
  setViewMode,
  searchTerm,
  setSearchTerm,
  selectedClass,
  setSelectedClass,
  selectedIntensities = [],
  onToggleIntensity = () => {},
  onToggleAllIntensities = () => {},
  selectedCountries = ['th', 'us', 'uk', 'eu', 'jp'],
  onToggleCountry = () => {},
  onToggleAllCountries = () => {},
  thStatus = ['current'],
  resetCountries,
  showNames,
  onToggleNames,
  onToggleThStatus = () => {},
  TH_STATUSES = ['current', 'past', 'never'],
  nlemOnly,
  setNlemOnly,
  renalSafeOnly,
  setRenalSafeOnly,
  formFilter,
  setFormFilter,
  sortOrder,
  setSortOrder,
  compareList,
  onToggleCompare,
  onOpenDetail,
  onClearFilters,
  lang = 'th',
  t = DLD_TRANSLATIONS.th
}) {
  const [filtersOpen, setFiltersOpen] = useState(() => window.matchMedia('(min-width: 640px)').matches);

  // Active filter count for the Filters button badge (matching Bronchodilator)
  const activeFilterCount = (
    (selectedClass !== 'all' ? 1 : 0) +
    (selectedIntensities.length > 0 ? 1 : 0) +
    (selectedCountries.join() !== 'th' ? 1 : 0) +
    (thStatus.length !== 1 || thStatus[0] !== 'current' ? 1 : 0) +
    (nlemOnly && selectedCountries.includes('th') ? 1 : 0) +
    (renalSafeOnly ? 1 : 0) +
    (formFilter !== 'all' ? 1 : 0) +
    (searchTerm ? 1 : 0)
  );

  // Removable filter chips (matching Bronchodilator pattern)
  const activeFilterChips = [];
  if (searchTerm) {
    activeFilterChips.push({
      key: 'search',
      label: `${lang === 'en' ? 'Search' : 'ค้นหา'}: "${searchTerm}"`,
      onRemove: () => setSearchTerm('')
    });
  }
  if (selectedClass !== 'all') {
    const cls = DLD_DRUG_CLASSES.find(c => c.id === selectedClass);
    activeFilterChips.push({
      key: 'class',
      label: `${lang === 'en' ? 'Class' : 'กลุ่ม'}: ${lang === 'en' ? (cls?.labelEn || cls?.id) : (cls?.labelTh || cls?.id)}`,
      onRemove: () => setSelectedClass('all')
    });
  }
  if (selectedIntensities.length > 0) {
    activeFilterChips.push({
      key: 'intensity',
      label: `${lang === 'en' ? 'Intensity' : 'ความแรง'}: ${selectedIntensities.map(i => i.toUpperCase()).join(', ')}`,
      onRemove: () => onToggleAllIntensities()
    });
  }
  if (selectedCountries.join() !== 'th') {
    activeFilterChips.push({
      key: 'countries',
      label: `${lang === 'en' ? 'Country' : 'ประเทศ'}: ${selectedCountries.map(c => c.toUpperCase()).join(', ') || '-'}`,
      onRemove: () => resetCountries()
    });
  }
  if (thStatus.length !== 1 || thStatus[0] !== 'current') {
    activeFilterChips.push({
      key: 'thStatus',
      label: `${t.thRegLabel}: ${thStatus.map(s => t.thRegOpts[s]).join(', ')}`,
      onRemove: () => onToggleThStatus('current')
    });
  }
  if (nlemOnly && selectedCountries.includes('th')) {
    activeFilterChips.push({
      key: 'nlem',
      label: t.nlemFilter,
      onRemove: () => setNlemOnly(false)
    });
  }
  if (formFilter !== 'all') {
    activeFilterChips.push({
      key: 'form',
      label: formFilter === 'fdc' ? 'FDC' : (lang === 'en' ? 'Single drug' : 'ยาเดี่ยว'),
      onRemove: () => setFormFilter('all')
    });
  }
  if (renalSafeOnly) {
    activeFilterChips.push({
      key: 'renal',
      label: t.renalSafeFilter,
      onRemove: () => setRenalSafeOnly(false)
    });
  }

  return (
    <div className="space-y-3 sm:space-y-4">
      {/* Sticky Pinned Clinical Tools & Controls Bar (matching Bronchodilator) */}
      <div className="sticky top-0 z-30 pt-2 pb-2 -mt-2 bg-slate-50/95 dark:bg-slate-950/95 backdrop-blur-md space-y-2 print:hidden">
        {/* Guides button row */}
        <div className="grid grid-cols-6 gap-1 sm:gap-2 w-full">
          <button
            onClick={onOpenCalculator}
            className="flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1.5 bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/40 dark:hover:bg-rose-950/70 border border-rose-200 dark:border-rose-900 text-rose-700 dark:text-rose-300 px-0.5 py-1.5 sm:px-3 sm:py-2 rounded-xl font-bold shadow-xs transition-all active:scale-95 min-w-0 text-[10px] sm:text-sm leading-tight cursor-pointer"
            title={t.calculatorBtn}
            aria-label={t.calculatorBtn}
          >
            <CalculatorIcon className="w-4 h-4 shrink-0" />
            <span className="sm:hidden">{t.calcShort}</span>
            <span className="hidden sm:inline">{t.calculatorBtn}</span>
          </button>
          <button
            onClick={onOpenWizard}
            className="flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1.5 bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/40 dark:hover:bg-emerald-950/70 border border-emerald-200 dark:border-emerald-900 text-emerald-700 dark:text-emerald-300 px-0.5 py-1.5 sm:px-3 sm:py-2 rounded-xl font-bold shadow-xs transition-all active:scale-95 min-w-0 text-[10px] sm:text-sm leading-tight cursor-pointer"
            title={t.wizardBtn}
            aria-label={t.wizardBtn}
          >
            <CompassIcon className="w-4 h-4 shrink-0" />
            <span className="sm:hidden">{t.wizardShort}</span>
            <span className="hidden sm:inline">{t.wizardBtn}</span>
          </button>
          <button
            onClick={onOpenFollowup}
            className="flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1.5 bg-violet-50 hover:bg-violet-100 dark:bg-violet-950/40 dark:hover:bg-violet-950/70 border border-violet-200 dark:border-violet-900 text-violet-700 dark:text-violet-300 px-0.5 py-1.5 sm:px-3 sm:py-2 rounded-xl font-bold shadow-xs transition-all active:scale-95 min-w-0 text-[10px] sm:text-sm leading-tight cursor-pointer"
            title={t.followupBtn}
            aria-label={t.followupBtn}
          >
            <ActivityIcon className="w-4 h-4 shrink-0" />
            <span className="sm:hidden">{t.followupShort}</span>
            <span className="hidden sm:inline">{t.followupBtn}</span>
          </button>
          <button
            onClick={onOpenSimulator}
            data-open-simulator
            className="flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1.5 bg-sky-50 hover:bg-sky-100 dark:bg-sky-950/40 dark:hover:bg-sky-950/70 border border-sky-200 dark:border-sky-900 text-sky-700 dark:text-sky-300 px-0.5 py-1.5 sm:px-3 sm:py-2 rounded-xl font-bold shadow-xs transition-all active:scale-95 min-w-0 text-[10px] sm:text-sm leading-tight cursor-pointer"
            title={t.simBtn}
            aria-label={t.simBtn}
          >
            <ArrowUpDownIcon className="w-4 h-4 shrink-0" />
            <span className="sm:hidden">{t.simShort}</span>
            <span className="hidden sm:inline">{t.simBtn}</span>
          </button>
          <button
            onClick={onOpenLifestyle}
            data-open-lsm
            className="flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1.5 bg-teal-50 hover:bg-teal-100 dark:bg-teal-950/40 dark:hover:bg-teal-950/70 border border-teal-200 dark:border-teal-900 text-teal-700 dark:text-teal-300 px-0.5 py-1.5 sm:px-2 sm:py-3 rounded-xl text-[10px] sm:text-sm font-bold leading-tight text-center transition-all cursor-pointer min-w-0"
            title={lang === 'en' ? 'Lifestyle (LSM) Guide' : 'คู่มือปรับพฤติกรรม (LSM)'}
            aria-label={lang === 'en' ? 'Lifestyle (LSM) Guide' : 'คู่มือปรับพฤติกรรม (LSM)'}
          >
            <HeartIcon className="w-4 h-4 shrink-0" />
            <span className="sm:hidden">LSM</span>
            <span className="hidden sm:inline">{lang === 'en' ? 'LSM Guide' : 'ปรับพฤติกรรม'}</span>
          </button>
          <button
            onClick={onOpenCompare}
            data-open-compare
            className="flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1.5 bg-amber-50 hover:bg-amber-100 dark:bg-amber-950/40 dark:hover:bg-amber-950/70 border border-amber-200 dark:border-amber-900 text-amber-800 dark:text-amber-300 px-0.5 py-1.5 sm:px-3 sm:py-2 rounded-xl font-bold shadow-xs transition-all active:scale-95 min-w-0 text-[10px] sm:text-sm leading-tight cursor-pointer"
            title={t.cmpBtn}
            aria-label={t.cmpBtn}
          >
            <BookOpenIcon className="w-4 h-4 shrink-0" />
            <span className="sm:hidden">{t.cmpShort}</span>
            <span className="hidden sm:inline">{t.cmpBtn}</span>
          </button>
        </div>

        {/* Row 1: Search + Sort + View Mode + Filters Toggle */}
        <div className="flex gap-2 items-center w-full h-9 md:h-10">
          {/* Search Box */}
          <div className="relative flex-1 h-full min-w-0">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full h-full pl-9 pr-8 rounded-xl border border-slate-200 dark:border-slate-700 shadow-2xs focus:outline-hidden focus:ring-2 focus:ring-indigo-500 bg-white dark:bg-slate-800 text-xs sm:text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
              >
                <XIcon className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Sort Dropdown */}
          <div className="relative h-full shrink-0 w-32 sm:w-44">
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="w-full h-full pl-2.5 pr-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-2xs focus:outline-hidden focus:ring-2 focus:ring-indigo-500 bg-white dark:bg-slate-800 text-[11px] sm:text-xs font-bold text-slate-700 dark:text-slate-300 appearance-none cursor-pointer"
            >
              <option value="classAsc">{t.sortDefault}</option>
              <option value="intensityDesc">{t.sortIntensity}</option>
              <option value="ldlDesc">{t.sortLdl}</option>
              <option value="nameAsc">{t.sortNameAsc}</option>
              <option value="nameDesc">{t.sortNameDesc}</option>
              <option value="costAsc">{t.sortCostAsc}</option>
              <option value="costDesc">{t.sortCostDesc}</option>
            </select>
            <ArrowUpDownIcon className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          {/* View Mode Toggle (Grid, List, Table) */}
          <div className="flex bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-0.5 shadow-2xs shrink-0 items-center h-full">
            <button
              onClick={() => setViewMode('grid')}
              className={`h-full px-2 sm:px-2.5 rounded-lg transition-colors flex items-center justify-center cursor-pointer ${
                viewMode === 'grid' ? 'bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-white' : 'text-slate-400 hover:text-slate-600'
              }`}
              title={t.viewTile}
            >
              <LayoutGridIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`h-full px-2 sm:px-2.5 rounded-lg transition-colors flex items-center justify-center cursor-pointer ${
                viewMode === 'list' ? 'bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-white' : 'text-slate-400 hover:text-slate-600'
              }`}
              title={t.viewList}
            >
              <ListIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`h-full px-2 sm:px-2.5 rounded-lg transition-colors flex items-center justify-center cursor-pointer ${
                viewMode === 'table' ? 'bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-white' : 'text-slate-400 hover:text-slate-600'
              }`}
              title={t.viewTable}
            >
              <TableIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>
          </div>

          {/* Filters Toggle Button (matching Bronchodilator with active count badge) */}
          <button
            onClick={() => setFiltersOpen(v => !v)}
            className={`shrink-0 h-full px-2.5 sm:px-3 rounded-xl border shadow-2xs flex items-center gap-1.5 text-[11px] sm:text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
              activeFilterCount > 0
                ? 'bg-indigo-600 border-indigo-600 text-white hover:bg-indigo-700'
                : filtersOpen
                ? 'bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-600 text-slate-900 dark:text-white'
                : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50'
            }`}
            title={t.filtersBtn}
          >
            <FilterIcon className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{t.filtersBtn || 'ตัวกรอง'}</span>
            {activeFilterCount > 0 && (
              <span className="px-1.5 py-0.2 rounded-full bg-white text-indigo-700 text-[10px] font-black tabular-nums">
                {activeFilterCount}
              </span>
            )}
          </button>
        </div>

        {/* Removable Active Filter Chips Bar (matching Bronchodilator) */}
        {activeFilterChips.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 pt-1" data-active-filter-chips>
            {/* Clear every filter: first in the row of active filters, matching Bronchodilator */}
            <button
              onClick={onClearFilters}
              title={t.clearFilters}
              className="shrink-0 min-h-[26px] px-2.5 rounded-full border border-rose-200 dark:border-rose-900 bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 hover:bg-rose-100 dark:hover:bg-rose-900 shadow-2xs inline-flex items-center gap-1 text-[11px] font-bold whitespace-nowrap transition-colors cursor-pointer"
            >
              <XIcon className="w-3 h-3" />
              <span>{t.clearShort || (lang === 'en' ? 'Clear' : 'ล้าง')}</span>
            </button>
            {activeFilterChips.map(c => (
              <button
                key={c.key}
                onClick={c.onRemove}
                title={`${lang === 'en' ? 'Remove filter' : 'ลบตัวกรอง'}: ${c.label}`}
                className="inline-flex items-center gap-1.5 pl-2.5 pr-1.5 py-0.5 rounded-full border border-indigo-200 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-950/70 text-indigo-800 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900 text-[11px] font-bold shadow-2xs transition-colors cursor-pointer"
              >
                <span>{c.label}</span>
                <XIcon className="w-3 h-3 opacity-60" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Collapsible Filter Panel */}
      <div className={`filter-tray${filtersOpen ? ' is-open' : ''}`} data-filter-tray>
        <div className="min-h-0 overflow-hidden">
        <div className="bg-white dark:bg-slate-900 p-3 sm:p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-2.5">

        {/* Drug Class Filter Chips */}
        <div className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-2 pt-1" data-filter-row="drug">
  <span className="sm:w-20 shrink-0 sm:pt-1.5 text-[10px] font-bold uppercase tracking-wide text-slate-400 dark:text-slate-500">{lang === 'en' ? 'Drug' : 'ยา'}</span>
<div className="flex flex-wrap items-center gap-1.5 min-w-0">
          {DLD_DRUG_CLASSES.filter(cls => cls.id !== 'combination').map(cls => (
            <button
              key={cls.id}
              onClick={() => setSelectedClass(cls.id)}
              className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                selectedClass === cls.id
                  ? 'bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300 border border-teal-200 dark:border-teal-900 font-semibold'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {lang === 'en' || cls.id !== 'all' ? (cls.labelEn || cls.labelTh) : 'ยาทั้งหมด'}
            </button>
          ))}
        </div>
        </div>

        {/* Secondary Filters: Countries Availability, Statin Intensity & Quick Toggles */}
        <div className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-2 pt-2 border-t border-slate-100 dark:border-slate-800/60 text-xs" data-filter-row="availability">
  <span className="sm:w-20 shrink-0 sm:pt-1.5 text-[10px] font-bold uppercase tracking-wide text-slate-400 dark:text-slate-500">{lang === 'en' ? 'Availability' : 'ทะเบียน'}</span>
<div className="flex flex-wrap items-center gap-2 min-w-0 flex-1">
          {/* Countries Filter Toggle Group (matching Bronchodilator app) */}
          <div className="flex bg-slate-100 dark:bg-slate-800 p-0.5 rounded-xl border border-slate-200 dark:border-slate-700 items-center h-7 gap-0.5 shadow-2xs">
            <span className="pl-1.5 pr-0.5 text-[10px] font-bold text-slate-400 dark:text-slate-500 whitespace-nowrap">
              {t.countriesLabel}:
            </span>
            <button
              onClick={onToggleAllCountries}
              className={`h-full px-1.5 rounded-lg flex items-center justify-center text-[10px] font-bold transition-all whitespace-nowrap cursor-pointer ${
                selectedCountries.length === REG_COUNTRIES.length
                  ? 'bg-indigo-600 text-white shadow-2xs'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
              title={t.countriesAllTitle}
            >
              {t.countriesAll}
            </button>
            {REG_COUNTRIES.map(c => {
              const on = selectedCountries.includes(c);
              return (
                <button
                  key={c}
                  onClick={() => onToggleCountry(c)}
                  className={`h-full px-1.5 rounded-lg flex items-center justify-center text-[10px] font-bold transition-all whitespace-nowrap cursor-pointer ${
                    on ? COUNTRY_COLORS[c].on : COUNTRY_COLORS[c].off
                  }`}
                  title={t.countryNames[c]}
                >
                  {t.countryCodes[c]}
                </button>
              );
            })}
          </div>

          {/* Registration status in the selected countries (FDA Status filter like Bronchodilator) */}
          <div className="flex bg-slate-100 dark:bg-slate-800 p-0.5 rounded-xl border border-slate-200 dark:border-slate-700 items-center h-7 gap-0.5 shadow-2xs" role="group" aria-label={t.thRegLabel} title={t.thRegTitle}>
            <span className="pl-1.5 pr-0.5 text-[10px] font-bold text-slate-400 dark:text-slate-500 whitespace-nowrap inline-flex items-center gap-0.5">
              {t.thRegLabel}
              <CheckIcon className="w-2.5 h-2.5 text-emerald-600 dark:text-emerald-400" />
            </span>
            {TH_STATUSES.map(k => {
              const on = thStatus.includes(k);
              const tone = k === 'current'
                ? ['bg-indigo-600 text-white shadow-2xs', 'text-emerald-700 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-950/40']
                : k === 'past'
                ? ['bg-indigo-600 text-white shadow-2xs', 'text-amber-700 dark:text-amber-300 hover:bg-amber-50 dark:hover:bg-amber-950/40']
                : ['bg-indigo-600 text-white shadow-2xs', 'text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'];
              return (
                <button
                  key={k}
                  onClick={() => onToggleThStatus(k)}
                  aria-pressed={on}
                  className={`h-full px-1.5 md:px-2 rounded-lg flex items-center justify-center gap-1 text-[10px] font-bold transition-all whitespace-nowrap cursor-pointer ${on ? tone[0] : tone[1]}`}
                >
                  {k !== 'current' && <span aria-hidden="true">{k === 'past' ? '†' : '⊘'}</span>}
                  {t.thRegOpts[k]}
                </button>
              );
            })}
          </div>

          {/* NLEM Filter Button (positioned to the right side of FDA filter, matching Bronchodilator) */}
          {selectedCountries.includes('th') && (
          <div className="flex bg-slate-100 dark:bg-slate-800 p-0.5 rounded-xl border border-slate-200 dark:border-slate-700 items-center h-7 gap-0.5 shadow-2xs" data-nlem-group>
            <button
              onClick={() => setNlemOnly(!nlemOnly)}
              title={lang === 'en' ? 'Show only medicines in Thailand NLEM (National List of Essential Medicines)' : 'แสดงเฉพาะยาในบัญชียาหลักแห่งชาติ'}
              className={`h-full px-2 rounded-lg flex items-center justify-center gap-1 text-[10px] font-bold transition-all whitespace-nowrap cursor-pointer ${
                nlemOnly
                  ? 'bg-indigo-600 text-white shadow-2xs'
                  : 'text-emerald-700 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-950/40'
              }`}
            >
              {nlemOnly && <CheckIcon className="w-3 h-3" />}
              <span>{t.nlemFilter || (lang === 'en' ? 'NLEM Only' : 'บัญชียาหลัก (NLEM)')}</span>
            </button>
          </div>
          )}

          <div className="flex bg-slate-100 dark:bg-slate-800 p-0.5 rounded-xl border border-slate-200 dark:border-slate-700 items-center h-7 gap-0.5 shadow-2xs" data-holder-toggle>
            <button type="button" onClick={onToggleNames} aria-pressed={showNames}
              className={`h-full px-2 rounded-lg flex items-center justify-center gap-1 text-[10px] font-bold whitespace-nowrap cursor-pointer ${showNames ? 'bg-indigo-600 text-white shadow-2xs' : 'text-slate-500 dark:text-slate-400'}`}>
              {showNames && <CheckIcon className="w-3 h-3" />}{t.namesToggle}
            </button>
          </div>

          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-2 pt-2 border-t border-slate-100 dark:border-slate-800/60 text-xs" data-filter-row="clinical">
          <span className="sm:w-20 shrink-0 sm:pt-1.5 text-[10px] font-bold uppercase tracking-wide text-slate-400 dark:text-slate-500">{lang === 'en' ? 'Clinical' : 'ทางคลินิก'}</span>
          <div className="flex flex-wrap items-center gap-2 min-w-0 flex-1">
          {/* Statin Intensity Multiselect Chips (replacing dropdown) */}
          <div className="flex bg-slate-100 dark:bg-slate-800 p-0.5 rounded-xl border border-slate-200 dark:border-slate-700 items-center flex-wrap min-h-7 gap-0.5 shadow-2xs" role="group" aria-label={t.statinIntensity} title={t.statinIntensity}>
            <span className="pl-1.5 pr-0.5 text-[10px] font-bold text-slate-400 dark:text-slate-500 whitespace-nowrap">
              {t.statinIntensity}:
            </span>
            <button
              onClick={onToggleAllIntensities}
              className={`h-full px-1.5 rounded-lg flex items-center justify-center text-[10px] font-bold transition-all whitespace-nowrap cursor-pointer ${
                selectedIntensities.length === 0
                  ? 'bg-slate-700 text-white shadow-2xs'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
              title={lang === 'en' ? 'Show all intensities' : 'แสดงทุกระดับความแรง'}
            >
              {lang === 'en' ? 'All' : 'ทั้งหมด'}
            </button>
            {[
              {
                id: 'high',
                labelTh: 'High (≥ 50%)',
                labelEn: 'High (≥ 50%)',
                titleTh: 'High Intensity (ลด LDL ≥ 50%)',
                titleEn: 'High Intensity (≥ 50% LDL reduction)',
                active: 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 border border-rose-200 dark:border-rose-900',
                inactive: 'text-rose-700 dark:text-rose-300 hover:bg-rose-50 dark:hover:bg-rose-950/40'
              },
              {
                id: 'moderate',
                labelTh: 'Mod (30-49%)',
                labelEn: 'Mod (30-49%)',
                titleTh: 'Moderate Intensity (ลด LDL 30-49%)',
                titleEn: 'Moderate Intensity (30-49% LDL reduction)',
                active: 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 border border-amber-200 dark:border-amber-900',
                inactive: 'text-amber-700 dark:text-amber-300 hover:bg-amber-50 dark:hover:bg-amber-950/40'
              },
              {
                id: 'low',
                labelTh: 'Low (< 30%)',
                labelEn: 'Low (< 30%)',
                titleTh: 'Low Intensity (ลด LDL < 30%)',
                titleEn: 'Low Intensity (< 30% LDL reduction)',
                active: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-900',
                inactive: 'text-emerald-700 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-950/40'
              }
            ].map(opt => {
              const on = selectedIntensities.includes(opt.id);
              return (
                <button
                  key={opt.id}
                  onClick={() => onToggleIntensity(opt.id)}
                  aria-pressed={on}
                  className={`h-full px-1.5 md:px-2 rounded-lg flex items-center justify-center text-[10px] font-bold transition-all whitespace-nowrap cursor-pointer ${
                    on ? opt.active : opt.inactive
                  }`}
                  title={lang === 'en' ? opt.titleEn : opt.titleTh}
                >
                  {lang === 'en' ? opt.labelEn : opt.labelTh}
                </button>
              );
            })}
          </div>

          <div className="flex bg-slate-100 dark:bg-slate-800 p-0.5 rounded-xl border border-slate-200 dark:border-slate-700 items-center h-7 gap-0.5 shadow-2xs" data-form-group>
            {[['all', lang === 'en' ? 'All' : 'ทั้งหมด'], ['single', lang === 'en' ? 'Single drug' : 'ยาเดี่ยว'], ['fdc', 'FDC']].map(([id, label]) => (
              <button key={id} type="button" onClick={() => setFormFilter(id)} aria-pressed={formFilter === id} data-form={id}
                className={`h-full px-2 rounded-lg text-[10px] font-bold whitespace-nowrap cursor-pointer ${formFilter === id ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-2xs' : 'text-slate-500 dark:text-slate-400'}`}>
                {label}
              </button>
            ))}
          </div>

          <div className="flex bg-slate-100 dark:bg-slate-800 p-0.5 rounded-xl border border-slate-200 dark:border-slate-700 items-center h-7 gap-0.5 shadow-2xs" data-renal-group>
            <button
              onClick={() => setRenalSafeOnly(!renalSafeOnly)}
              title={lang === 'en' ? 'No renal adjustment needed / Safe across CKD stages' : 'ไม่ต้องปรับขนาดยาในผู้ป่วยโรคไต'}
              className={`h-full px-2 rounded-lg flex items-center justify-center gap-1 text-[10px] font-bold transition-all whitespace-nowrap cursor-pointer ${
                renalSafeOnly
                  ? 'bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300 border border-teal-200 dark:border-teal-900'
                  : 'text-teal-700 dark:text-teal-300 hover:bg-teal-50 dark:hover:bg-teal-950/40'
              }`}
            >
              {renalSafeOnly && <CheckIcon className="w-3 h-3" />}
              <span>{t.renalSafeFilter || (lang === 'en' ? 'Renal Safe' : 'ปลอดภัยในโรคไต')}</span>
            </button>
          </div>

          {(formFilter !== 'all' || searchTerm || selectedClass !== 'all' || selectedIntensities.length > 0 || selectedCountries.join() !== 'th' || thStatus.length !== 1 || thStatus[0] !== 'current' || nlemOnly || renalSafeOnly) && (
            <button
              onClick={onClearFilters}
              className="text-rose-600 dark:text-rose-400 hover:underline font-semibold ml-auto cursor-pointer text-xs"
            >
              {t.clearAll}
            </button>
          )}
        </div>
        </div>
      </div>
        </div>
      </div>

      {/* Drug Count Indicator (matching Bronchodilator app) */}
      <div className="flex items-center justify-between text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 px-1" aria-live="polite">
        <div className="min-w-0">
          {t.countShowing} <span className="font-bold text-slate-800 dark:text-white tabular-nums">{drugs.length}</span>
          {drugs.length !== totalAvailable && totalAvailable > 0 && (
            <> {t.countOf} <span className="font-bold text-slate-800 dark:text-white tabular-nums">{totalAvailable}</span></>
          )} {t.countDrugs} <span className="text-slate-400 dark:text-slate-500 font-normal" data-count-total>{typeof t.countTotal === 'function' ? t.countTotal(totalInDatabase) : `(${lang === 'en' ? `${totalInDatabase} in database` : `ทั้งหมด ${totalInDatabase} รายการในฐานข้อมูล`})`}</span>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className="hidden md:inline text-slate-400 dark:text-slate-500 text-[11px]">{t.clickDrugHint}</span>
          <button
            onClick={onOpenLegend}
            data-legend-btn
            title={t.legendTitle}
            aria-haspopup="dialog"
            className="shrink-0 inline-flex items-center gap-1.5 h-6.5 sm:h-7 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-white shadow-2xs text-[11px] font-bold whitespace-nowrap transition-colors cursor-pointer"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" aria-hidden="true">
              <circle cx="12" cy="12" r="9.5" />
              <path d="M9.3 9.2a2.8 2.8 0 1 1 4 2.6c-.8.5-1.3 1-1.3 2" />
              <path d="M12 17.2h.01" />
            </svg>
            <span>{t.legendBtn || (lang === 'en' ? 'Key' : 'สัญลักษณ์')}</span>
          </button>
        </div>
      </div>

      {/* Zero State */}
      {drugs.length === 0 && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-8 sm:p-12 text-center">
          <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 flex items-center justify-center mx-auto mb-3">
            <SearchIcon className="w-6 h-6" />
          </div>
          <h3 className="text-sm sm:text-base font-bold text-slate-800 dark:text-slate-200 mb-1">
            {selectedCountries.length ? t.noDrugsFound : t.noCountry}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-4 max-w-sm mx-auto">
            {t.noDrugsFoundSub}
          </p>
          <button
            onClick={onClearFilters}
            className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-semibold shadow-xs transition-colors cursor-pointer"
          >
            {t.clearFilters}
          </button>
        </div>
      )}

      {/* VIEW MODE 1: TILE (GRID) VIEW */}
      {viewMode === 'grid' && drugs.length > 0 && (
        <div className="fluent-enter grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
          {drugs.map((drug, i) => (
            <React.Fragment key={drug.id}>
              {sortOrder === 'classAsc' && <ClassHeading drugs={drugs} index={i} />}
              <DrugTileCard showNames={showNames}
                drug={drug}
                showClass={sortOrder !== 'classAsc'}
                lang={lang}
                t={t}
                regions={selectedCountries}
                isComparing={compareList.some(d => d.id === drug.id)}
                onToggleCompare={onToggleCompare}
                onOpenDetail={onOpenDetail}
              />
            </React.Fragment>
          ))}
        </div>
      )}

      {/* VIEW MODE 2: LIST VIEW */}
      {viewMode === 'list' && drugs.length > 0 && (
        <div className="fluent-enter space-y-3">
          {drugs.map((drug, i) => (
            <React.Fragment key={drug.id}>
              {sortOrder === 'classAsc' && <ClassHeading drugs={drugs} index={i} />}
              <DrugListCard showNames={showNames} drug={drug} showClass={sortOrder !== 'classAsc'} isComparing={compareList.some(d => d.id === drug.id)}
                onToggleCompare={onToggleCompare} onOpenDetail={onOpenDetail} lang={lang} t={t} regions={selectedCountries} />
            </React.Fragment>
          ))}
        </div>
      )}

      {/* VIEW MODE 3: TABLE VIEW */}
      {viewMode === 'table' && drugs.length > 0 && (
        <div className="fluent-enter bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  <th className="py-3 px-4 sticky left-0 z-20 bg-slate-50 dark:bg-slate-800/90 border-r border-slate-200 dark:border-slate-800 min-w-[200px]">
                    {lang === 'en' ? 'Drug Name' : 'ชื่อยา & ชื่อการค้า'}
                  </th>
                  <th className="py-3 px-4 min-w-[110px]">{t.sortClass}</th>
                  <th className="py-3 px-4 min-w-[150px]">{t.countriesLabel || 'FDA & Countries'}</th>
                  <th className="py-3 px-4 min-w-[140px]">{t.intensityCol}</th>
                  <th className="py-3 px-4 min-w-[210px]">{t.doseRangeCol}</th>
                  <th className="py-3 px-4 min-w-[120px]">{t.ldlEffectCol}</th>
                  <th className="py-3 px-4 min-w-[180px]">{t.renalCol}</th>
                  <th className="py-3 px-4 min-w-[110px]">{t.nlemCol}</th>
                  <th className="py-3 px-3 text-center w-16">{t.compare}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {drugs.map(drug => {
                  const isComparing = compareList.some(d => d.id === drug.id);
                  const stickyBg = isComparing
                    ? 'bg-indigo-50/95 dark:bg-indigo-950/90'
                    : 'bg-white dark:bg-slate-900 group-hover:bg-teal-50/50 dark:group-hover:bg-slate-800/80';

                  return (
                    <tr
                      key={drug.id}
                      onClick={() => onOpenDetail(drug)}
                      className={`group hover:bg-teal-50/40 dark:hover:bg-slate-800/40 cursor-pointer transition-colors ${
                        isComparing ? 'bg-indigo-50/30 dark:bg-indigo-950/20' : ''
                      }`}
                    >
                      {/* Pinned Sticky First Column with DrugPicture */}
                      <td className={`py-3 px-4 align-top sticky left-0 z-10 border-b border-r border-slate-200/80 dark:border-slate-800 transition-colors ${stickyBg}`}>
                        <div className="flex items-center gap-2.5">
                          <div className="p-1 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-800 shrink-0">
                            <DrugPicture drug={drug} className="w-8 h-8" />
                          </div>
                          <div className="min-w-0">
                            <div className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors leading-tight">
                              {drug.name}
                            </div>
                            <div className="text-[11px] text-slate-500 dark:text-slate-400 leading-tight mt-0.5 break-words max-w-[140px]">
                              <BrandNames drug={drug} lang={lang} />
                            </div>
                          </div>
                        </div>
                      </td>

                      {/* Drug Class */}
                      <td className="py-3 px-4 align-top border-b border-slate-100 dark:border-slate-800 text-slate-600 dark:text-slate-300">
                        <span className="font-medium">{drug.className}</span>
                      </td>

                      {/* FDA & Countries Column */}
                      <td className="py-3 px-4 align-top border-b border-slate-100 dark:border-slate-800">
                        <CountryLines drug={drug} t={t} lang={lang} regions={selectedCountries} showNames={false} />
                        <div className="mt-1"><PriceTag drug={drug} lang={lang} /></div>
                        {DLD_REG_STATUS[drug.id]?.us?.date && (
                          <div className="text-[10px] text-slate-400 dark:text-slate-500 mt-1 font-medium">
                            US FDA: {DLD_REG_STATUS[drug.id].us.date}
                          </div>
                        )}
                      </td>

                      {/* Intensity (Order: Low -> Mod -> High) */}
                      <td className="py-3 px-4 align-top border-b border-slate-100 dark:border-slate-800">
                        {drug.intensityDosing ? (
                          <div className="flex flex-col gap-1 items-start">
                            {[['low', 'Low (<30%)', 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border-emerald-200 dark:border-emerald-900'],
                              ['moderate', 'Mod (30-49%)', 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 border-amber-200 dark:border-amber-900'],
                              ['high', 'High (≥50%)', 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 border-rose-200 dark:border-rose-900']].map(([k, label, tone]) => (
                              <span key={k} data-table-intensity={drug.intensityDosing[k] ? 'on' : 'off'}
                                className={`inline-block px-1.5 py-0.5 rounded-md text-[10px] font-bold border ${drug.intensityDosing[k] ? tone : 'bg-slate-100 text-slate-400 border-slate-200 dark:bg-slate-800/40 dark:text-slate-500 dark:border-slate-800 opacity-60'}`}>
                                {label}
                              </span>
                            ))}
                          </div>
                        ) : (
                          <span className="text-slate-500 font-medium text-xs">{t.nonStatin}</span>
                        )}
                      </td>

                      {/* Dose Breakdown (Order: Low -> Mod -> High) */}
                      <td className="py-3 px-4 align-top border-b border-slate-100 dark:border-slate-800 text-slate-800 dark:text-slate-200">
                        {drug.intensityDosing ? (
                          <div className="space-y-1 text-xs">
                            {drug.intensityDosing.low && (
                              <div className="flex items-center space-x-1.5">
                                <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0"></span>
                                <span className="font-bold text-emerald-700 dark:text-emerald-300 text-[11px]">Low:</span>
                                <span className="font-semibold text-slate-900 dark:text-white">{formatDose(drug.intensityDosing.low, lang)}</span>
                              </div>
                            )}
                            {drug.intensityDosing.moderate && (
                              <div className="flex items-center space-x-1.5">
                                <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0"></span>
                                <span className="font-bold text-amber-700 dark:text-amber-300 text-[11px]">Mod:</span>
                                <span className="font-semibold text-slate-900 dark:text-white">{formatDose(drug.intensityDosing.moderate, lang)}</span>
                              </div>
                            )}
                            {drug.intensityDosing.high && (
                              <div className="flex items-center space-x-1.5">
                                <span className="w-2 h-2 rounded-full bg-rose-500 shrink-0"></span>
                                <span className="font-bold text-rose-700 dark:text-rose-300 text-[11px]">High:</span>
                                <span className="font-semibold text-slate-900 dark:text-white">{formatDose(drug.intensityDosing.high, lang)}</span>
                              </div>
                            )}
                          </div>
                        ) : (
                          <div>
                            <div className="font-semibold text-slate-900 dark:text-white">
                              {drug.nonStatinDose ? formatDose(drug.nonStatinDose, lang) : formatDose(drug.doseRange, lang)}                            </div>                            <div className="text-[11px] text-slate-500">{formatTiming(drug.timing, lang)}</div>
                          </div>
                        )}
                      </td>

                      {/* LDL-C Effect */}
                      <td className="py-3 px-4 align-top border-b border-slate-100 dark:border-slate-800">
                        <span className="font-bold text-teal-700 dark:text-teal-400">                          {formatLdlEffect(drug.ldlEffect, lang)}                        </span>
                      </td>

                      {/* Renal Adjustment */}
                      <td className="py-3 px-4 align-top border-b border-slate-100 dark:border-slate-800 text-slate-700 dark:text-slate-300">
                        <div className="text-[11px] leading-tight">                          {formatRenalDosing(drug.renalDosing, lang)}                        </div>
                      </td>

                      {/* NLEM Badge */}
                      <td className="py-3 px-4 align-top border-b border-slate-100 dark:border-slate-800">
                        <span className={`inline-block px-1.5 py-0.5 rounded-md text-[10px] font-bold border ${
                          drug.nlem === 'ก'
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            : drug.nlem === 'ค' || drug.nlem === 'จ2'
                            ? 'bg-blue-50 text-blue-700 border-blue-200'
                            : 'bg-slate-100 text-slate-500 border-slate-200'
                        }`}>
                          {drug.nlem === 'non-nlem' ? (lang === 'en' ? 'Non-NLEM' : 'ยานอกบัญชี') : `${lang === 'en' ? 'List ' : 'บัญชี '}${nlemLetter(drug.nlem, lang)}`}
                        </span>
                      </td>

                      {/* Compare Checkbox */}
                      <td className="py-3 px-3 align-top border-b border-slate-100 dark:border-slate-800 text-center">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleCompare(drug);
                          }}
                          className={`p-1.5 rounded-lg border text-xs cursor-pointer ${
                            isComparing
                              ? 'bg-indigo-600 text-white border-indigo-600'
                              : 'bg-white dark:bg-slate-800 text-slate-400 border-slate-200 dark:border-slate-700 hover:text-indigo-600'
                          }`}
                          title={isComparing ? t.compared : t.compare}
                        >
                          {isComparing ? <CheckIcon className="w-3.5 h-3.5" /> : <CompareIcon className="w-3.5 h-3.5" />}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

// ==========================================
// Score selector. The Thai calculator stays mounted so its inputs survive switching.
function RiskScoreTab(props) {
  const [score, setScore] = useState('thai');
  // one patient for all three scores: a value changed in one shows in the others
  const [patient, setPatient] = useState({ age: 55, sex: 'male', sbp: 135, tc: 220, hdl: 50, smoking: false, dm: false, egfr: 90, bpTx: false, statin: false, region: 'low' });
  const set = (k, val) => setPatient(prev => ({ ...prev, [k]: val }));
  const isEn = props.lang === 'en';
  const scores = [
    { id: 'thai', name: 'Thai CV Risk', note: isEn ? 'Thailand · RCPT 2024' : 'ไทย · RCPT 2024', on: GUIDELINES[0].badge },
    { id: 'prevent', name: 'PREVENT', note: isEn ? 'USA · ACC/AHA 2026' : 'สหรัฐอเมริกา · ACC/AHA 2026', on: GUIDELINES[2].badge },
    { id: 'score2', name: 'SCORE2', note: isEn ? 'Europe · ESC/EAS 2025' : 'ยุโรป · ESC/EAS 2025', on: GUIDELINES[1].badge }
  ];
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-2 max-w-xl">
        {scores.map(x => (
          <button key={x.id} type="button" onClick={() => setScore(x.id)} aria-pressed={x.id === score} data-score={x.id}
            className={`px-3 py-2 rounded-xl border text-left cursor-pointer ${x.id === score ? x.on : 'bg-slate-100 text-slate-500 border-transparent dark:bg-slate-800 dark:text-slate-400'}`}>
            <span className="block text-sm font-bold">{x.name}</span>
            <span className="block text-[11px]">{x.note}</span>
          </button>
        ))}
      </div>
      <div className={score === 'thai' ? 'fluent-enter' : 'hidden'}><ThaiCvRiskCalculatorTab {...props} patient={patient} set={set} /></div>
      {score === 'prevent' && <div className="fluent-enter"><PreventTab {...props} patient={patient} set={set} /></div>}
      {score === 'score2' && <div className="fluent-enter"><Score2Tab {...props} patient={patient} set={set} /></div>}
    </div>
  );
}

// The three scores share one layout, copied from the Thai calculator: banner, inputs on the left, results on the right
function ScoreShell({ isEn, banner, title, note, children, result, tiers, tiersTitle }) {
  return (
    <div className="space-y-6">
      <div className={`bg-gradient-to-r text-white p-4 sm:p-6 rounded-2xl shadow-sm ${banner}`}>
        <h2 className="text-lg sm:text-xl font-bold flex items-center space-x-2">
          <CalculatorIcon className="w-5 h-5 text-white/80" />
          <span>{title}</span>
        </h2>
        <p className="text-xs sm:text-sm text-white/85 mt-1">{note}</p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 p-4 sm:p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-5">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2.5">
            {isEn ? '1. Patient Baseline Information' : '1. ข้อมูลพื้นฐานผู้ป่วย'}
          </h3>
          {children}
        </div>
        <div className="lg:col-span-5 space-y-4">
          {result}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 text-xs space-y-2">
            <h4 className="font-bold text-slate-800 dark:text-slate-200">{tiersTitle}</h4>
            <div className="space-y-1.5 text-[11px]">
              {tiers.map(([label, value, tone]) => (
                <div key={label} className={`flex justify-between gap-2 p-1.5 rounded-lg ${TIER_TONES[tone]}`}>
                  <span>{label}</span>
                  <span className="font-bold text-right">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const TIER_TONES = {
  rose: 'bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-300',
  orange: 'bg-orange-50 dark:bg-orange-950/40 text-orange-800 dark:text-orange-300',
  amber: 'bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300',
  emerald: 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300'
};
const SCORE_TONE = {
  rose: ['text-rose-600', 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'],
  orange: ['text-orange-500', 'bg-orange-100 text-orange-800 dark:bg-orange-950 dark:text-orange-300'],
  amber: ['text-amber-500', 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'],
  emerald: ['text-emerald-600', 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300']
};

function ScoreSlider({ label, unit, value, range, onChange, dataAttr }) {
  return (
    <div>
      <div className="flex justify-between gap-2 text-xs font-semibold mb-1">
        <span className="text-slate-700 dark:text-slate-300">{label}</span>
        <span className={`font-bold whitespace-nowrap ${value < range[0] || value > range[1] ? 'text-rose-600 dark:text-rose-400' : 'text-teal-600 dark:text-teal-400'}`}>{value} {unit}</span>
      </div>
      <input type="range" min={range[0]} max={range[1]} value={value} {...dataAttr} aria-label={label}
        onChange={(e) => onChange(Number(e.target.value))} className="w-full accent-teal-600" />
      <div className="flex justify-between text-[10px] text-slate-400"><span>{range[0]}</span><span>{range[1]} {unit}</span></div>
    </div>
  );
}

function ScoreChoice({ label, value, options, onChange, dataKey, cols = 'grid-cols-2' }) {
  return (
    <div>
      <span className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">{label}</span>
      <div className={`grid ${cols} gap-2`}>
        {options.map(([id, text]) => (
          <button key={String(id)} type="button" onClick={() => onChange(id)} aria-pressed={value === id} {...(dataKey ? { [dataKey]: id } : {})}
            className={`py-2 px-1 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
              value === id ? 'bg-teal-50 dark:bg-teal-950/60 border-teal-500 text-teal-700 dark:text-teal-300' : 'border-slate-200 dark:border-slate-700 text-slate-500'
            }`}>
            {text}
          </button>
        ))}
      </div>
    </div>
  );
}

function ScoreResult({ isEn, invalidText, invalid, risk, riskNote, tone, band, goals, extra, warning, source, onCopy, onSelectDrugTab, dataAttr }) {
  const [big, badge] = SCORE_TONE[tone || 'emerald'];
  return (
    <div {...dataAttr} className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-xs">
      <div className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider mb-1">
        {isEn ? '10-Year Cardiovascular Risk Assessment' : 'ผลการประเมิน 10-Year Cardiovascular Risk'}
      </div>
      {invalid ? (
        <p className="my-3 font-bold text-slate-700 dark:text-slate-300">{invalidText || (isEn ? 'N/A: a value in red is outside this score\'s range' : 'N/A: ค่าที่เป็นสีแดงอยู่นอกช่วงของคะแนนนี้')}</p>
      ) : (
        <>
          <div className="flex items-baseline space-x-2 my-2">
            <span className={`text-4xl sm:text-5xl font-black tracking-tight ${big}`}>{risk}%</span>
            <span className="text-xs text-slate-400">{riskNote}</span>
          </div>
          <div className="mt-2 mb-4"><span className={`inline-block px-3 py-1 rounded-xl text-xs font-bold ${badge}`}>{band}</span></div>
          <div className="space-y-3 bg-slate-50 dark:bg-slate-800/60 p-4 rounded-xl text-xs border border-slate-100 dark:border-slate-700/60">
            {goals.map(([label, value]) => (
              <div key={label} className="flex items-center justify-between gap-2">
                <span className="text-slate-600 dark:text-slate-300 font-semibold">{label}</span>
                <span className="font-black text-right text-slate-800 dark:text-slate-100">{value}</span>
              </div>
            ))}
          </div>
          {extra}
          {warning && <p className="mt-3 font-bold text-xs text-amber-800 dark:text-amber-300">{warning}</p>}
          <div className="mt-4 flex gap-2">
            <button onClick={onCopy} className="flex-1 py-2 px-3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-xl text-xs font-bold flex items-center justify-center space-x-1 cursor-pointer">
              <CopyIcon className="w-3.5 h-3.5" />
              <span>{isEn ? 'Copy to OPD Note' : 'คัดลอกลง OPD Note'}</span>
            </button>
            <button onClick={onSelectDrugTab} className="py-2 px-3 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-bold flex items-center justify-center space-x-1 shadow-xs cursor-pointer">
              <PillIcon className="w-3.5 h-3.5" />
              <span>{isEn ? 'View Formulary' : 'ดูขนาดยา'}</span>
            </button>
          </div>
        </>
      )}
      <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">{source}</div>
    </div>
  );
}

function Score2Tab({ lang = 'th', onSelectDrugTab, onShowToast, patient: v, set }) {
  const isEn = lang === 'en';
  // SCORE2 is not for people with diabetes
  const r = v.dm ? { invalid: ['dm'] } : calculateScore2(v);
  const BANDS = {
    low: ['emerald', isEn ? 'Low (< 2%)' : 'ต่ำ (< 2%)', '< 116 mg/dL', isEn ? 'No set percentage' : 'ไม่กำหนดร้อยละ'],
    moderate: ['amber', isEn ? 'Moderate (2% to < 10%)' : 'ปานกลาง (2 ถึง < 10%)', '< 100 mg/dL', isEn ? 'No set percentage' : 'ไม่กำหนดร้อยละ'],
    high: ['orange', isEn ? 'High (10% to < 20%)' : 'สูง (10 ถึง < 20%)', '< 70 mg/dL', '≥ 50%'],
    veryhigh: ['rose', isEn ? 'Very high (≥ 20%)' : 'สูงมาก (≥ 20%)', '< 55 mg/dL', '≥ 50%']
  };
  const band = r.invalid ? null : BANDS[score2Band(r.risk)];
  const copy = () => {
    navigator.clipboard.writeText(`SCORE2 (${v.region} risk region): ${r.risk}% 10-year CVD risk, ${band[1]}\nAge ${v.age}, ${v.sex}, SBP ${v.sbp}, TC ${v.tc}, HDL-C ${v.hdl} mg/dL, smoker: ${v.smoking ? 'yes' : 'no'}\nTarget LDL-C ${band[2]} (ESC/EAS 2025)`);
    onShowToast(isEn ? 'Assessment summary copied to clipboard' : 'คัดลอกสรุปผลการประเมินลงคลิปบอร์ดแล้ว');
  };
  return (
    <ScoreShell isEn={isEn} banner="from-amber-700 to-orange-800"
      title={isEn ? 'SCORE2 (Europe)' : 'SCORE2 (ยุโรป)'}
      note={isEn ? 'Apparently healthy people aged 40-69 without cardiovascular disease or diabetes. Calibrated for European regions; Thailand is not one of them. SCORE2-OP (70 and over) is not included.' : 'ผู้ที่ดูสุขภาพดี อายุ 40-69 ปี ไม่มีโรคหัวใจและหลอดเลือดหรือเบาหวาน ปรับเทียบสำหรับภูมิภาคในยุโรป ไม่รวมประเทศไทย ยังไม่มี SCORE2-OP (อายุ 70 ปีขึ้นไป)'}
      tiersTitle={isEn ? 'Target Goals by Risk Tier (ESC/EAS 2025)' : 'เกณฑ์เป้าหมายตามความเสี่ยง (ESC/EAS 2025)'}
      tiers={[
        [isEn ? 'Very high (≥ 20%)' : 'สูงมาก (≥ 20%)', isEn ? '< 55 mg/dL (≥ 50% reduction)' : '< 55 mg/dL (ลด ≥ 50%)', 'rose'],
        [isEn ? 'High (10% to < 20%)' : 'สูง (10 ถึง < 20%)', isEn ? '< 70 mg/dL (≥ 50% reduction)' : '< 70 mg/dL (ลด ≥ 50%)', 'orange'],
        [isEn ? 'Moderate (2% to < 10%)' : 'ปานกลาง (2 ถึง < 10%)', '< 100 mg/dL', 'amber'],
        [isEn ? 'Low (< 2%)' : 'ต่ำ (< 2%)', '< 116 mg/dL', 'emerald']
      ]}
      result={<ScoreResult isEn={isEn} dataAttr={{ 'data-score2-result': true }} invalid={r.invalid} invalidText={v.dm ? (isEn ? 'N/A: SCORE2 does not apply to people with diabetes (diabetes is set in another score)' : 'N/A: SCORE2 ใช้กับผู้ที่เป็นเบาหวานไม่ได้ (ตั้งค่าเบาหวานไว้จากคะแนนอื่น)') : null} risk={r.risk}
        riskNote={isEn ? 'fatal and non-fatal CVD' : 'CVD ทั้งถึงและไม่ถึงแก่ชีวิต'} tone={band && band[0]} band={band && band[1]}
        goals={band ? [[isEn ? 'Target LDL-C Goal:' : 'ระดับเป้าหมาย LDL-C:', band[2]], [isEn ? 'Required Reduction:' : 'ระดับการลดลงที่ต้องการ:', band[3]]] : []}
        warning={v.region === 'moderate' || v.region === 'high' ? (isEn ? 'This region setting has not been checked against a published example' : 'ค่าปรับเทียบของภูมิภาคนี้ยังไม่ได้ตรวจกับตัวอย่างที่ตีพิมพ์') : null}
        onCopy={copy} onSelectDrugTab={onSelectDrugTab}
        source={<><SourceBadge id="esc" /><a href="https://doi.org/10.1093/eurheartj/ehab309" target="_blank" rel="noopener noreferrer" className="underline decoration-dotted">SCORE2 working group. Eur Heart J 2021;42:2439-2454</a></>} />}>
      <ScoreChoice label={isEn ? 'Risk region' : 'ภูมิภาคความเสี่ยง'} value={v.region} onChange={(x) => set('region', x)} dataKey="data-score2-region" cols="grid-cols-2 sm:grid-cols-4"
        options={[['low', isEn ? 'Low' : 'ต่ำ'], ['moderate', isEn ? 'Moderate' : 'ปานกลาง'], ['high', isEn ? 'High' : 'สูง'], ['veryhigh', isEn ? 'Very high' : 'สูงมาก']]} />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <ScoreChoice label={isEn ? 'Diabetes' : 'เบาหวาน'} value={v.dm} onChange={(x) => set('dm', x)} options={[[false, isEn ? 'No' : 'ไม่ใช่ (No)'], [true, isEn ? 'Yes' : 'ใช่ (Yes)']]} />
        <ScoreSlider label={isEn ? 'Age (years)' : 'อายุ (ปี)'} unit={isEn ? 'yrs' : 'ปี'} value={v.age} range={SCORE2_RANGES.age} onChange={(x) => set('age', x)} dataAttr={{ 'data-score2': 'age' }} />
        <ScoreChoice label={isEn ? 'Sex' : 'เพศ'} value={v.sex} onChange={(x) => set('sex', x)} options={[['male', isEn ? 'Male' : 'ชาย (Male)'], ['female', isEn ? 'Female' : 'หญิง (Female)']]} />
        <div className="sm:col-span-2"><ScoreSlider label={isEn ? 'Systolic Blood Pressure (SBP)' : 'ความดันโลหิตตัวบน (SBP)'} unit="mmHg" value={v.sbp} range={SCORE2_RANGES.sbp} onChange={(x) => set('sbp', x)} dataAttr={{ 'data-score2': 'sbp' }} /></div>
        <ScoreSlider label="Total Cholesterol" unit="mg/dL" value={v.tc} range={SCORE2_RANGES.tc} onChange={(x) => set('tc', x)} dataAttr={{ 'data-score2': 'tc' }} />
        <ScoreSlider label="HDL Cholesterol" unit="mg/dL" value={v.hdl} range={SCORE2_RANGES.hdl} onChange={(x) => set('hdl', x)} dataAttr={{ 'data-score2': 'hdl' }} />
        <ScoreChoice label={isEn ? 'Current Smoking' : 'สูบบุหรี่ปัจจุบัน'} value={v.smoking} onChange={(x) => set('smoking', x)} options={[[false, isEn ? 'Non-smoker' : 'ไม่สูบ (No)'], [true, isEn ? 'Smoker' : 'สูบบุหรี่ (Yes)']]} />
      </div>
    </ScoreShell>
  );
}

function PreventTab({ lang = 'th', onSelectDrugTab, onShowToast, patient: v, set }) {
  const isEn = lang === 'en';
  const r = calculatePrevent(v);
  const NONE = isEn ? 'No goal from this score' : 'ไม่มีเป้าจากคะแนนนี้';
  const BANDS = {
    low: ['emerald', isEn ? 'Low (< 3%)' : 'ต่ำ (< 3%)', NONE, NONE],
    borderline: ['amber', isEn ? 'Borderline (3% to < 5%)' : 'ก้ำกึ่ง (3 ถึง < 5%)', '< 100 mg/dL', '< 130 mg/dL'],
    intermediate: ['orange', isEn ? 'Intermediate (5% to < 10%)' : 'ปานกลาง (5 ถึง < 10%)', '< 100 mg/dL', '< 130 mg/dL'],
    high: ['rose', isEn ? 'High (≥ 10%)' : 'สูง (≥ 10%)', '< 70 mg/dL', '< 100 mg/dL']
  };
  const key = r.invalid ? null : preventBand(r.ten.ascvd);
  const band = key && BANDS[key];
  const yesNo = (k, label) => (
    <ScoreChoice label={label} value={v[k]} onChange={(x) => set(k, x)} dataKey={`data-prevent-${k}`} options={[[false, isEn ? 'No' : 'ไม่ใช่ (No)'], [true, isEn ? 'Yes' : 'ใช่ (Yes)']]} />
  );
  const copy = () => {
    navigator.clipboard.writeText(`PREVENT: 10-year ASCVD ${r.ten.ascvd}%, total CVD ${r.ten.cvd}%, ${band[1]}\nAge ${v.age}, ${v.sex}, SBP ${v.sbp}, TC ${v.tc}, HDL-C ${v.hdl} mg/dL, eGFR ${v.egfr}, diabetes: ${v.dm ? 'yes' : 'no'}, smoker: ${v.smoking ? 'yes' : 'no'}, BP medicine: ${v.bpTx ? 'yes' : 'no'}, statin: ${v.statin ? 'yes' : 'no'}\nTarget LDL-C ${band[2]} (ACC/AHA 2026)`);
    onShowToast(isEn ? 'Assessment summary copied to clipboard' : 'คัดลอกสรุปผลการประเมินลงคลิปบอร์ดแล้ว');
  };
  return (
    <ScoreShell isEn={isEn} banner="from-blue-700 to-indigo-800"
      title={isEn ? 'PREVENT (USA)' : 'PREVENT (สหรัฐอเมริกา)'}
      note={isEn ? 'Adults aged 30-79 without known cardiovascular disease. Developed in US adults; not validated for Thai patients.' : 'ผู้ใหญ่อายุ 30-79 ปีที่ยังไม่มีโรคหัวใจและหลอดเลือด พัฒนาจากประชากรสหรัฐอเมริกา ยังไม่ได้ตรวจสอบความแม่นยำในคนไทย'}
      tiersTitle={isEn ? 'Target Goals by Risk Tier (ACC/AHA 2026)' : 'เกณฑ์เป้าหมายตามความเสี่ยง (ACC/AHA 2026)'}
      tiers={[
        [BANDS.high[1], '< 70 mg/dL', 'rose'],
        [BANDS.intermediate[1], '< 100 mg/dL', 'orange'],
        [BANDS.borderline[1], '< 100 mg/dL', 'amber'],
        [BANDS.low[1], NONE, 'emerald']
      ]}
      result={<ScoreResult isEn={isEn} dataAttr={{ 'data-prevent-result': true }} invalid={r.invalid} risk={r.ten && r.ten.ascvd}
        riskNote={isEn ? '10-year ASCVD risk' : 'ความเสี่ยง ASCVD ใน 10 ปี'} tone={band && band[0]} band={band && band[1]}
        goals={band ? [[isEn ? 'Target LDL-C Goal:' : 'ระดับเป้าหมาย LDL-C:', band[2]], [isEn ? 'Target Non-HDL-C:' : 'เป้าหมาย Non-HDL-C:', band[3]]] : []}
        extra={r.ten && (
          <p className="mt-3 text-xs text-slate-600 dark:text-slate-400">
            {isEn ? '10-year total CVD' : 'CVD ทั้งหมดใน 10 ปี'}: <strong>{r.ten.cvd}%</strong><br />
            {r.thirty ? <>{isEn ? '30-year' : '30 ปี'}: ASCVD <strong>{r.thirty.ascvd}%</strong> · CVD <strong>{r.thirty.cvd}%</strong></> : (isEn ? '30-year: N/A above age 59' : '30 ปี: N/A เมื่ออายุเกิน 59 ปี')}
          </p>
        )}
        onCopy={copy} onSelectDrugTab={onSelectDrugTab}
        source={<><SourceBadge id="acc" /><a href="https://doi.org/10.1161/CIRCULATIONAHA.123.067626" target="_blank" rel="noopener noreferrer" className="underline decoration-dotted">Khan SS et al. Circulation 2024;149:430-449</a></>} />}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <ScoreSlider label={isEn ? 'Age (years)' : 'อายุ (ปี)'} unit={isEn ? 'yrs' : 'ปี'} value={v.age} range={PREVENT_RANGES.age} onChange={(x) => set('age', x)} dataAttr={{ 'data-prevent': 'age' }} />
        <ScoreChoice label={isEn ? 'Sex' : 'เพศ'} value={v.sex} onChange={(x) => set('sex', x)} options={[['male', isEn ? 'Male' : 'ชาย (Male)'], ['female', isEn ? 'Female' : 'หญิง (Female)']]} />
        <div className="sm:col-span-2"><ScoreSlider label={isEn ? 'Systolic Blood Pressure (SBP)' : 'ความดันโลหิตตัวบน (SBP)'} unit="mmHg" value={v.sbp} range={PREVENT_RANGES.sbp} onChange={(x) => set('sbp', x)} dataAttr={{ 'data-prevent': 'sbp' }} /></div>
        <ScoreSlider label="Total Cholesterol" unit="mg/dL" value={v.tc} range={PREVENT_RANGES.tc} onChange={(x) => set('tc', x)} dataAttr={{ 'data-prevent': 'tc' }} />
        <ScoreSlider label="HDL Cholesterol" unit="mg/dL" value={v.hdl} range={PREVENT_RANGES.hdl} onChange={(x) => set('hdl', x)} dataAttr={{ 'data-prevent': 'hdl' }} />
        <div className="sm:col-span-2"><ScoreSlider label="eGFR" unit="mL/min/1.73 m²" value={v.egfr} range={PREVENT_RANGES.egfr} onChange={(x) => set('egfr', x)} dataAttr={{ 'data-prevent': 'egfr' }} /></div>
        {yesNo('dm', isEn ? 'Diabetes' : 'เบาหวาน')}
        {yesNo('smoking', isEn ? 'Current smoker' : 'สูบบุหรี่ปัจจุบัน')}
        {yesNo('bpTx', isEn ? 'On blood pressure medicine' : 'ได้ยาลดความดัน')}
        {yesNo('statin', isEn ? 'On a statin' : 'ได้ statin')}
      </div>
    </ScoreShell>
  );
}

function ThaiCvRiskCalculatorTab({ onSelectDrugTab, onShowToast, lang = 'th', t = DLD_TRANSLATIONS.th, patient, set }) {
  const isEn = lang === 'en';
  const [model, setModel] = useState('lab'); // 'lab' | 'nonLab' | 'waist'
  const { age, sex, smoking, dm, sbp, tc, hdl } = patient;
  const setAge = (x) => set('age', x), setSex = (x) => set('sex', x), setSmoking = (x) => set('smoking', x),
    setDm = (x) => set('dm', x), setSbp = (x) => set('sbp', x), setTc = (x) => set('tc', x), setHdl = (x) => set('hdl', x);
  // a value carried over from another score may be outside this calculator's range
  const outOfRange = age < 30 || age > 70 || sbp < 70 || sbp > 220 || (model === 'lab' && (tc < 100 || tc > 400));
  const [waist, setWaist] = useState(88);
  const [height, setHeight] = useState(165);

  // High-Risk Clinical Override Flags
  const [hasAscvd, setHasAscvd] = useState(false);
  const [hasAcs, setHasAcs] = useState(false);
  const [hasSevereCkd, setHasSevereCkd] = useState(false);
  const [hasDmTargetOrgan, setHasDmTargetOrgan] = useState(false);
  const [hasFh, setHasFh] = useState(false);
  const [hasSevereHyperchol, setHasSevereHyperchol] = useState(false);

  // Real-time calculation
  const calculatedRisk = useMemo(() => {
    return calculateThaiCvRisk({
      age,
      sex,
      sbp,
      dm,
      smoking,
      tc,
      waist,
      height,
      model
    });
  }, [age, sex, sbp, dm, smoking, tc, waist, height, model]);

  const riskDisplay = outOfRange ? 'N/A' : calculatedRisk > 30 ? '> 30' : calculatedRisk; // official calculator shows "over 30"

  // Determine Risk Category based on calculated score + clinical overrides
  const riskCategory = useMemo(() => {
    if (hasAscvd) return hasAcs ? RISK_CATEGORIES.acs : RISK_CATEGORIES.ascvd;
    if (hasDmTargetOrgan || hasFh) return RISK_CATEGORIES.high;
    if (hasSevereHyperchol) return RISK_CATEGORIES.ldl190;
    if (hasSevereCkd) return RISK_CATEGORIES.moderate;

    if (calculatedRisk >= 10) return RISK_CATEGORIES.moderate;
    return RISK_CATEGORIES.low;
  }, [calculatedRisk, hasAscvd, hasAcs, hasSevereCkd, hasDmTargetOrgan, hasFh, hasSevereHyperchol]);

  // Copy Consultation Note formatted for EMR
  const copyClinicalSummary = () => {
    const text = isEn ? `=== Thai CV Risk & Dyslipidemia Assessment ===
Patient: Sex ${sex === 'male' ? 'Male' : 'Female'}, Age ${age} yrs, SBP ${sbp} mmHg
Risk Factors: Diabetes [${dm ? 'Yes' : 'No'}], Smoking [${smoking ? 'Yes' : 'No'}]
${model === 'lab' ? `Lipid Profile: TC ${tc} mg/dL, HDL-C ${hdl} mg/dL` : model === 'waist' ? `Waist circumference: ${waist} cm` : `Waist/Height Ratio: ${waist} cm / ${height} cm (WHtR ${(waist/height).toFixed(2)})`}
High-Risk Clinical Conditions:
- Established ASCVD: ${hasAscvd ? 'Yes (Secondary prevention)' : 'No'}${hasAscvd && hasAcs ? ' - ACS within 12 months' : ''}
- CKD stage 3a-5 (non-dialysis): ${hasSevereCkd ? 'Yes' : 'No'}
- DM age ≥ 40 with ≥ 2 risk factors: ${hasDmTargetOrgan ? 'Yes' : 'No'}
- Familial hypercholesterolemia: ${hasFh ? 'Yes' : 'No'}

10-Year Thai CV Risk Score: ${riskDisplay}%
Risk Category: ${riskCategory.nameEn || riskCategory.nameTh}
Treatment Goals:
- Target LDL-C: ${riskCategory.targetLdlEn || riskCategory.targetLdl} (${riskCategory.reductionNeededEn})
- Target Non-HDL-C: ${riskCategory.targetNonHdlEn || riskCategory.targetNonHdl}
Recommended Clinical Action: ${riskCategory.treatmentEn || riskCategory.treatment}
References: Thai Dyslipidemia Guidelines (TAS/RCPT) & Rama Thai CV Risk Score`
: `=== Thai CV Risk & Dyslipidemia Assessment ===
ผู้ป่วย: เพศ ${sex === 'male' ? 'ชาย' : 'หญิง'}, อายุ ${age} ปี, SBP ${sbp} mmHg
ปัจจัยเสี่ยง: เบาหวาน [${dm ? 'มี' : 'ไม่มี'}], สูบบุหรี่ [${smoking ? 'สูบ' : 'ไม่สูบ'}]
${model === 'lab' ? `ผลเลือด: Total Cholesterol ${tc} mg/dL, HDL-C ${hdl} mg/dL` : model === 'waist' ? `รอบเอว: ${waist} cm` : `สัดส่วนรอบเอว/ส่วนสูง: ${waist} cm / ${height} cm (WHtR ${(waist/height).toFixed(2)})`}
ข้อบ่งชี้ทางคลินิกเสี่ยงสูง:
- Established ASCVD: ${hasAscvd ? 'ใช่ (Secondary prevention)' : 'ไม่มี'}${hasAscvd && hasAcs ? ' - ACS ภายใน 12 เดือน' : ''}
- CKD stage 3a-5 (non-dialysis): ${hasSevereCkd ? 'ใช่' : 'ไม่มี'}
- DM age ≥ 40 with ≥ 2 risk factors: ${hasDmTargetOrgan ? 'ใช่' : 'ไม่มี'}
- Familial hypercholesterolemia: ${hasFh ? 'ใช่' : 'ไม่มี'}

ผลการประเมินความเสี่ยง Thai CV Risk 10 ปี: ${riskDisplay}%
ระดับความเสี่ยง: ${isEn ? (riskCategory.nameEn || riskCategory.nameTh) : riskCategory.nameTh}
เป้าหมายการรักษา:
- ระดับเป้าหมาย LDL-C: ${riskCategory.targetLdl} (${riskCategory.reductionNeeded})
- ระดับเป้าหมาย Non-HDL-C: ${riskCategory.targetNonHdl}
แนวทางการรักษาแนะนำ: ${riskCategory.treatment}
อ้างอิง: Thai Dyslipidemia Guidelines (TAS/RCPT) & Rama Thai CV Risk Score`;

    navigator.clipboard.writeText(outOfRange ? text.replace('N/A%', 'N/A') : text);
    onShowToast(isEn ? 'Assessment summary copied to clipboard' : 'คัดลอกสรุปผลการประเมินลงคลิปบอร์ดแล้ว');
  };

  return (
    <div className="space-y-6">
      {/* Intro Header */}
      <div className="bg-gradient-to-r from-teal-700 to-emerald-800 text-white p-4 sm:p-6 rounded-2xl shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-lg sm:text-xl font-bold flex items-center space-x-2">
              <CalculatorIcon className="w-5 h-5 text-teal-300" />
              <span>{isEn ? "Thai CV Risk Score Calculator (Ramathibodi / EGAT)" : "เครื่องคำนวณ Thai CV Risk Score (Ramathibodi / EGAT)"}</span>
            </h2>
            <p className="text-xs sm:text-sm text-teal-100 mt-1">
              {isEn ? "10-year risk assessment for coronary heart disease & stroke for Thai population with target LDL-C setting" : "ทำนายความเสี่ยงต่อการเกิดโรคหลอดเลือดหัวใจและสมองในระยะเวลา 10 ปี สำหรับประชากรไทย พร้อมกำหนดเป้าหมาย LDL-C"}
            </p>
          </div>
          <div className="flex bg-teal-900/60 p-1 rounded-xl self-start sm:self-auto border border-teal-500/30 text-xs">
            <button
              onClick={() => setModel('lab')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${model === 'lab' ? 'bg-white text-teal-900 font-bold shadow-xs' : 'text-teal-200 hover:text-white'}`}
            >
              {isEn ? "Lipid Model (Total Chol)" : "ใช้ผลเลือด (Total Chol)"}
            </button>
            <button
              onClick={() => setModel('nonLab')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${model === 'nonLab' ? 'bg-white text-teal-900 font-bold shadow-xs' : 'text-teal-200 hover:text-white'}`}
            >
              {isEn ? "Non-Lab (Waist/Height)" : "ไม่เจาะเลือด (รอบเอว/ส่วนสูง)"}
            </button>
            <button
              onClick={() => setModel('waist')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${model === 'waist' ? 'bg-white text-teal-900 font-bold shadow-xs' : 'text-teal-200 hover:text-white'}`}
            >
              {isEn ? "Non-Lab (Waist only)" : "ไม่เจาะเลือด (รอบเอวอย่างเดียว)"}
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Input Form (7 Cols) */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 p-4 sm:p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-5">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2.5">
            {isEn ? "1. Patient Baseline Information" : "1. ข้อมูลพื้นฐานผู้ป่วย"}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Age Slider */}
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-slate-700 dark:text-slate-300">{isEn ? "Age (years)" : "อายุ (ปี)"}</span>
                <span className="text-teal-600 dark:text-teal-400 font-bold">{age} {isEn ? "yrs" : "ปี"}</span>
              </div>
              <input
                type="range"
                min="30"
                max="70"
                value={age}
                onChange={(e) => setAge(Number(e.target.value))}
                className="w-full accent-teal-600"
              />
              <div className="flex justify-between text-[10px] text-slate-400">
                <span>30 {isEn ? "yrs" : "ปี"}</span>
                <span>50</span>
                <span>70 {isEn ? "yrs" : "ปี"}</span>
              </div>
            </div>

            {/* Sex Toggle */}
            <div>
              <span className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">{isEn ? "Sex" : "เพศ"}</span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setSex('male')}
                  className={`py-2 rounded-xl text-xs font-bold border transition-colors ${
                    sex === 'male'
                      ? 'bg-teal-50 dark:bg-teal-950/60 border-teal-500 text-teal-700 dark:text-teal-300'
                      : 'border-slate-200 dark:border-slate-700 text-slate-500'
                  }`}
                >
                  {isEn ? "Male" : "ชาย (Male)"}
                </button>
                <button
                  type="button"
                  onClick={() => setSex('female')}
                  className={`py-2 rounded-xl text-xs font-bold border transition-colors ${
                    sex === 'female'
                      ? 'bg-teal-50 dark:bg-teal-950/60 border-teal-500 text-teal-700 dark:text-teal-300'
                      : 'border-slate-200 dark:border-slate-700 text-slate-500'
                  }`}
                >
                  {isEn ? "Female" : "หญิง (Female)"}
                </button>
              </div>
            </div>

            {/* SBP Slider */}
            <div className="sm:col-span-2">
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-slate-700 dark:text-slate-300">{isEn ? "Systolic Blood Pressure (SBP)" : "ความดันโลหิตตัวบน (SBP: Systolic BP)"}</span>
                <span className={`font-bold ${sbp >= 140 ? 'text-rose-600' : 'text-teal-600 dark:text-teal-400'}`}>
                  {sbp} mmHg {sbp >= 140 ? '(Hypertension)' : ''}
                </span>
              </div>
              <input
                type="range"
                min="70"
                max="220"
                step="2"
                value={sbp}
                onChange={(e) => setSbp(Number(e.target.value))}
                className="w-full accent-teal-600"
              />
              <div className="flex justify-between text-[10px] text-slate-400">
                <span>70</span>
                <span>120</span>
                <span>140</span>
                <span>160</span>
                <span>220 mmHg</span>
              </div>
            </div>

            {/* Smoking Toggle */}
            <div>
              <span className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">{isEn ? "Current Smoking" : "สูบบุหรี่ปัจจุบัน"}</span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setSmoking(false)}
                  className={`py-2 rounded-xl text-xs font-bold border transition-colors ${
                    !smoking
                      ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-700 dark:text-emerald-300'
                      : 'border-slate-200 dark:border-slate-700 text-slate-500'
                  }`}
                >
                  {isEn ? "Non-smoker" : "ไม่สูบ (No)"}
                </button>
                <button
                  type="button"
                  onClick={() => setSmoking(true)}
                  className={`py-2 rounded-xl text-xs font-bold border transition-colors ${
                    smoking
                      ? 'bg-rose-50 dark:bg-rose-950/60 border-rose-500 text-rose-700 dark:text-rose-300'
                      : 'border-slate-200 dark:border-slate-700 text-slate-500'
                  }`}
                >
                  {isEn ? "Smoker" : "สูบบุหรี่ (Yes)"}
                </button>
              </div>
            </div>

            {/* Diabetes Toggle */}
            <div>
              <span className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">{isEn ? "Diabetes Mellitus (DM)" : "เป็นโรคเบาหวาน (DM)"}</span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setDm(false)}
                  className={`py-2 rounded-xl text-xs font-bold border transition-colors ${
                    !dm
                      ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-700 dark:text-emerald-300'
                      : 'border-slate-200 dark:border-slate-700 text-slate-500'
                  }`}
                >
                  {isEn ? "No" : "ไม่มีเบาหวาน"}
                </button>
                <button
                  type="button"
                  onClick={() => setDm(true)}
                  className={`py-2 rounded-xl text-xs font-bold border transition-colors ${
                    dm
                      ? 'bg-amber-50 dark:bg-amber-950/60 border-amber-500 text-amber-800 dark:text-amber-300'
                      : 'border-slate-200 dark:border-slate-700 text-slate-500'
                  }`}
                >
                  {isEn ? "Diabetes" : "เป็นเบาหวาน"}
                </button>
              </div>
            </div>
          </div>

          {/* Model Specific Inputs */}
          {model === 'lab' ? (
            <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
              <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                {isEn ? "Lipid Profile Measurements" : "ค่าผลเลือดตรวจไขมัน (Lipid Profile)"}
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <div className="flex justify-between text-xs font-medium mb-1">
                    <span>Total Cholesterol</span>
                    <span className="font-bold text-teal-600">{tc} mg/dL</span>
                  </div>
                  <input
                    type="range"
                    min="100"
                    max="400"
                    step="5"
                    value={tc}
                    onChange={(e) => setTc(Number(e.target.value))}
                    className="w-full accent-teal-600"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400">
                    <span>100</span>
                    <span>200</span>
                    <span>300</span>
                    <span>400</span>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-medium mb-1">
                    <span>{isEn ? 'HDL Cholesterol (Reference)' : 'HDL Cholesterol (ข้อมูลอ้างอิง)'}</span>
                    <span className="font-bold text-teal-600">{hdl} mg/dL</span>
                  </div>
                  <input
                    type="range"
                    min="20"
                    max="100"
                    step="2"
                    value={hdl}
                    onChange={(e) => setHdl(Number(e.target.value))}
                    className="w-full accent-teal-600"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400">
                    <span>20</span>
                    <span>40</span>
                    <span>60</span>
                    <span>100</span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
              <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                {isEn ? 'Waist & Height Measurement (Non-Lab Model)' : 'การวัดขนาดรอบเอวและส่วนสูง (Non-Lab Model)'}
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <div className="flex justify-between text-xs font-medium mb-1">
                    <span>{isEn ? 'Waist Circumference' : 'รอบเอว (Waist)'}</span>
                    <span className="font-bold text-teal-600">{waist} {isEn ? 'cm' : 'ซม.'}</span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="140"
                    value={waist}
                    onChange={(e) => setWaist(Number(e.target.value))}
                    className="w-full accent-teal-600"
                  />
                </div>

                {model === 'nonLab' && (
                <div>
                  <div className="flex justify-between text-xs font-medium mb-1">
                    <span>{isEn ? 'Height' : 'ส่วนสูง (Height)'}</span>
                    <span className="font-bold text-teal-600">{height} {isEn ? 'cm' : 'ซม.'}</span>
                  </div>
                  <input
                    type="range"
                    min="130"
                    max="200"
                    value={height}
                    onChange={(e) => setHeight(Number(e.target.value))}
                    className="w-full accent-teal-600"
                  />
                </div>
                )}
              </div>
              {model === 'nonLab' && (
              <p className="text-[11px] text-slate-400 mt-1">
                {isEn ? <>Waist-to-height ratio: <strong>{(waist / height).toFixed(2)}</strong> (normal &lt; 0.50)</> : <>สัดส่วนรอบเอวต่อส่วนสูง (Waist-to-height ratio): <strong>{(waist / height).toFixed(2)}</strong> (ค่าปกติ &lt; 0.50)</>}
              </p>
              )}
            </div>
          )}

          {/* Clinical High-Risk Override Checklist */}
          <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
            <h4 className="text-xs font-bold text-slate-900 dark:text-white mb-2 flex items-center space-x-1.5">
              <ShieldAlertIcon className="w-4 h-4 text-amber-500" />
              <span>{isEn ? '2. Clinical High-Risk Overrides' : '2. ตรวจสอบข้อบ่งชี้ทางคลินิกที่มีความเสี่ยงสูงมาก (Clinical Overrides)'}</span>
            </h4>
            <p className="text-[11px] text-slate-500 mb-3">
              {isEn ? 'If any condition is present, patient is immediately classified as High / Very High Risk regardless of CV score' : 'หากมีข้อใดข้อหนึ่ง จะจัดผู้ป่วยเข้ากลุ่ม Very High / High Risk ทันที โดยไม่ต้องดูคะแนนความเสี่ยง'}
            </p>

            <div className="space-y-2 text-xs">
              <label className="flex items-start space-x-2 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700/80 hover:bg-slate-50 dark:hover:bg-slate-800/40 cursor-pointer">
                <input
                  type="checkbox"
                  checked={hasAscvd}
                  onChange={(e) => setHasAscvd(e.target.checked)}
                  className="rounded text-rose-600 focus:ring-rose-500 w-4 h-4 mt-0.5"
                />
                <div>
                  <span className="font-bold text-rose-700 dark:text-rose-400 block">
                    {isEn ? 'Established ASCVD (Coronary or Cerebrovascular Disease)' : 'Established ASCVD (มีโรคหลอดเลือดหัวใจหรือสมองตีบที่ชัดเจน)'}
                  </span>
                  <span className="text-slate-500 dark:text-slate-400 text-[11px]">
                    {isEn ? "e.g. Prior Heart Attack, CAD, PCI/Stent/CABG, Stroke, TIA, or Peripheral Artery Disease" : "เช่น เคยเป็น Heart Attack, CAD, ทำ PCI/บอลลูน/CABG, สโตรก TIA หรือเส้นเลือดขาส่วนปลายตีบ PAD"}
                  </span>
                </div>
              </label>

              {hasAscvd && (
                <label className="flex items-start space-x-2 p-2.5 ml-6 rounded-xl border border-slate-200 dark:border-slate-700/80 hover:bg-slate-50 dark:hover:bg-slate-800/40 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={hasAcs}
                    onChange={(e) => setHasAcs(e.target.checked)}
                    className="rounded text-rose-600 focus:ring-rose-500 w-4 h-4 mt-0.5"
                  />
                  <div>
                    <span className="font-bold text-slate-800 dark:text-slate-200 block">
                      {isEn ? "Acute coronary syndrome within 12 months" : "Acute coronary syndrome ภายใน 12 เดือน"}
                    </span>
                    <span className="text-slate-500 dark:text-slate-400 text-[11px]">
                      {isEn ? "Target LDL-C < 55 mg/dL (RCPT 2024)" : "เป้าหมาย LDL-C < 55 mg/dL (RCPT 2024)"}
                    </span>
                  </div>
                </label>
              )}

              <label className="flex items-start space-x-2 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700/80 hover:bg-slate-50 dark:hover:bg-slate-800/40 cursor-pointer">
                <input
                  type="checkbox"
                  checked={hasSevereCkd}
                  onChange={(e) => setHasSevereCkd(e.target.checked)}
                  className="rounded text-rose-600 focus:ring-rose-500 w-4 h-4 mt-0.5"
                />
                <div>
                  <span className="font-bold text-slate-800 dark:text-slate-200 block">
                    {isEn ? "CKD stage 3a-5, not on dialysis (age ≥ 50, LDL-C ≥ 100)" : "CKD ระยะ 3a-5 ที่ไม่ได้ฟอกไต (อายุ ≥ 50 ปี, LDL-C ≥ 100)"}
                  </span>
                </div>
              </label>

              <label className="flex items-start space-x-2 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700/80 hover:bg-slate-50 dark:hover:bg-slate-800/40 cursor-pointer">
                <input
                  type="checkbox"
                  checked={hasDmTargetOrgan}
                  onChange={(e) => setHasDmTargetOrgan(e.target.checked)}
                  className="rounded text-amber-600 focus:ring-amber-500 w-4 h-4 mt-0.5"
                />
                <div>
                  <span className="font-bold text-slate-800 dark:text-slate-200 block">
                    {isEn ? "Diabetes age ≥ 40 with ≥ 2 ASCVD risk factors" : "เบาหวานอายุ ≥ 40 ปี ที่มีปัจจัยเสี่ยง ASCVD ≥ 2 ข้อ"}
                  </span>
                  <span className="text-slate-500 dark:text-slate-400 text-[11px]">
                    {isEn ? "e.g. hypertension, smoking, dyslipidemia, family history of premature ASCVD, albuminuria" : "เช่น ตรวจพบไข่ขาวในปัสสาวะ (Microalbuminuria), เบาหวานขึ้นจอประสาทตา หรือเบาหวานมานาน > 10 ปี"}
                  </span>
                </div>
              </label>

              <label className="flex items-start space-x-2 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700/80 hover:bg-slate-50 dark:hover:bg-slate-800/40 cursor-pointer">
                <input
                  type="checkbox"
                  checked={hasFh}
                  onChange={(e) => setHasFh(e.target.checked)}
                  className="rounded text-amber-600 focus:ring-amber-500 w-4 h-4 mt-0.5"
                />
                <div>
                  <span className="font-bold text-slate-800 dark:text-slate-200 block">
                    {isEn ? "Familial hypercholesterolemia (FH)" : "Familial hypercholesterolemia (FH)"}
                  </span>
                  <span className="text-slate-500 dark:text-slate-400 text-[11px]">
                    {isEn ? "Target LDL-C < 70 mg/dL with ≥ 50% reduction (RCPT 2024)" : "เป้าหมาย LDL-C < 70 mg/dL และลด ≥ 50% (RCPT 2024)"}
                  </span>
                </div>
              </label>

              <label className="flex items-start space-x-2 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700/80 hover:bg-slate-50 dark:hover:bg-slate-800/40 cursor-pointer">
                <input
                  type="checkbox"
                  checked={hasSevereHyperchol}
                  onChange={(e) => setHasSevereHyperchol(e.target.checked)}
                  className="rounded text-amber-600 focus:ring-amber-500 w-4 h-4 mt-0.5"
                />
                <div>
                  <span className="font-bold text-slate-800 dark:text-slate-200 block">
                    {isEn ? "Severe Isolated Hypercholesterolemia (LDL-C ≥ 190 mg/dL)" : "ระดับ LDL เริ่มต้นสูงมากเดี่ยวๆ (LDL-C ≥ 190 mg/dL)"}
                  </span>
                </div>
              </label>
            </div>
          </div>
        </div>

        {/* Right Column: Calculated Results & Treatment Guidance (5 Cols) */}
        <div className="lg:col-span-5 space-y-4">
          {/* Main Risk Score Card */}
          {outOfRange && !(hasAscvd || hasDmTargetOrgan || hasFh || hasSevereHyperchol || hasSevereCkd) ? (
            <div data-thai-na className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-xs font-bold text-sm text-slate-700 dark:text-slate-300">
              {isEn ? 'N/A: the Thai score covers age 30-70, SBP 70-220 and total cholesterol 100-400. Adjust the value to get a result.' : 'N/A: Thai CV Risk ใช้ได้ที่อายุ 30-70 ปี, SBP 70-220 และ total cholesterol 100-400 กรุณาปรับค่า'}
            </div>
          ) : (
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-xs">
            <div className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider mb-1">
              {isEn ? "10-Year Cardiovascular Risk Assessment" : "ผลการประเมิน 10-Year Cardiovascular Risk"}
            </div>

            {/* Score Big Display */}
            <div className="flex items-baseline space-x-2 my-2">
              <span className={`text-4xl sm:text-5xl font-black tracking-tight ${
                riskCategory.id === 'ascvd' || riskCategory.id === 'acs' ? 'text-rose-600' :
                riskCategory.id === 'high' || riskCategory.id === 'ldl190' ? 'text-orange-500' :
                riskCategory.id === 'moderate' ? 'text-amber-500' : 'text-emerald-600'
              }`}>
                {riskDisplay}{outOfRange ? '' : '%'}
              </span>
              <span className="text-xs text-slate-400">{isEn ? "10-year risk of cardiovascular events & stroke" : "โอกาสเกิดโรคหัวใจและหลอดเลือดใน 10 ปี"}</span>
            </div>

            {/* Risk Category Badge */}
            <div className="mt-2 mb-4">
              <span className={`inline-block px-3 py-1 rounded-xl text-xs font-bold ${riskCategory.badgeColor}`}>                {isEn ? (riskCategory.nameEn || riskCategory.nameTh) : riskCategory.nameTh}              </span>
            </div>

            {/* Target Goals Summary Box */}
            <div className="space-y-3 bg-slate-50 dark:bg-slate-800/60 p-4 rounded-xl text-xs border border-slate-100 dark:border-slate-700/60">
              <div className="flex items-center justify-between pb-2 border-b border-slate-200/60 dark:border-slate-700">
                <span className="text-slate-600 dark:text-slate-300 font-semibold">{isEn ? "Target LDL-C Goal:" : "ระดับเป้าหมาย LDL-C:"}</span>
                <span className="text-base font-black text-rose-600 dark:text-rose-400">{isEn ? (riskCategory.targetLdlEn || riskCategory.targetLdl) : riskCategory.targetLdl}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500">{isEn ? "Target Non-HDL-C:" : "เป้าหมาย Non-HDL-C:"}</span>
                <span className="font-bold text-slate-700 dark:text-slate-300">{isEn ? (riskCategory.targetNonHdlEn || riskCategory.targetNonHdl) : riskCategory.targetNonHdl}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500">{isEn ? "Required Reduction:" : "ระดับการลดลงที่ต้องการ:"}</span>
                <span className="font-semibold text-teal-700 dark:text-teal-400">{isEn ? (riskCategory.reductionNeededEn || riskCategory.reductionNeeded) : riskCategory.reductionNeeded}</span>
              </div>
            </div>

            {/* Clinical Recommendation */}
            <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
              <h4 className="text-xs font-bold text-slate-900 dark:text-white mb-1.5 flex items-center space-x-1">
                <span>{isEn ? "Treatment Recommendation:" : "คำแนะนำการรักษา (Clinical Action):"}</span>
              </h4>
              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed bg-teal-50/60 dark:bg-teal-950/30 p-3 rounded-xl border border-teal-200 dark:border-teal-800">
                {(isEn ? (riskCategory.treatmentEn || riskCategory.treatment) : riskCategory.treatment)}
              </p>
            </div>

            {/* Action Buttons: Copy Note & Jump to Formulary */}
            <div className="mt-4 flex gap-2">
              <button
                onClick={copyClinicalSummary}
                className="flex-1 py-2 px-3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-xl text-xs font-bold flex items-center justify-center space-x-1.5 transition-colors border border-slate-200 dark:border-slate-700"
              >
                <CopyIcon className="w-3.5 h-3.5" />
                <span>{isEn ? 'Copy to OPD Note' : 'คัดลอกลง OPD Note'}</span>
              </button>

              <button
                onClick={onSelectDrugTab}
                className="py-2 px-3 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-bold flex items-center justify-center space-x-1 transition-colors shadow-xs"
              >
                <PillIcon className="w-3.5 h-3.5" />
                <span>{isEn ? 'View Formulary' : 'ดูขนาดยา'}</span>
              </button>
            </div>
          </div>

          )}

          {/* Quick Risk Stratification Reference Card */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 text-xs space-y-2">
            <h4 className="font-bold text-slate-800 dark:text-slate-200">{isEn ? "Target Goals by Risk Tier (RCPT 2024)" : "เกณฑ์เป้าหมายตามความเสี่ยง (TAS 2024 / ESC)"}</h4>
            <div className="space-y-1.5 text-[11px]">
              <div className="flex justify-between p-1.5 rounded-lg bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-300">
                <span>ASCVD (ACS: &lt; 55)</span>
                <span className="font-bold">{isEn ? "< 70 mg/dL (≥ 50% reduction)" : "< 70 mg/dL (ลด ≥ 50%)"}</span>
              </div>
              <div className="flex justify-between p-1.5 rounded-lg bg-orange-50 dark:bg-orange-950/40 text-orange-800 dark:text-orange-300">
                <span>DM ≥ 2 RF / FH</span>
                <span className="font-bold">{isEn ? "< 70 mg/dL (≥ 50% reduction)" : "< 70 mg/dL (ลด ≥ 50%)"}</span>
              </div>
              <div className="flex justify-between p-1.5 rounded-lg bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300">
                <span>Risk ≥ 10% / CKD / LDL ≥ 190</span>
                <span className="font-bold">&lt; 100 mg/dL</span>
              </div>
              <div className="flex justify-between p-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300">
                <span>Low Risk (&lt; 10%)</span>
                <span className="font-bold">{isEn ? "< 100 mg/dL (only with a risk enhancer)" : "< 100 mg/dL (เมื่อมีปัจจัยเสริม)"}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// LDL LOWERING SIMULATOR
// ==========================================
function LdlSimulatorTab({ lang = 'th', drugs = [] }) {
  const isEn = lang === 'en';
  const [baseline, setBaseline] = useState(160);
  const [riskId, setRiskId] = useState('ascvd');
  // starts from the drugs picked in the list; more can be added or removed here
  const [mine, setMine] = useState(drugs);
  const [tiers, setTiers] = useState({}); // dose tier chosen per drug
  const [statinDrug, setStatinDrug] = useState(null); // the statin the user picked, if any
  const fromList = simFromDrugs(mine, tiers, statinDrug);
  const [ids, setIds] = useState(() => (fromList.ids.length ? fromList.ids : ['statin_high']));
  const [gl, setGl] = useState('rcpt');
  const [showSources, setShowSources] = useState(false); // the trial list under the picker
  const [showDetails, setShowDetails] = useState(false);
  // the pinned result bar appears while the full result is out of view
  const resultRef = useRef(null);
  const [resultSeen, setResultSeen] = useState(true);
  useEffect(() => {
    const el = resultRef.current;
    if (!el || !window.IntersectionObserver) return undefined;
    const io = new IntersectionObserver(([entry]) => setResultSeen(entry.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, [gl]);
  const pickGl = (id) => { setGl(id); setRiskId(simGroups(id)[0].id); };
  const base = Math.min(Math.max(Number(baseline) || 0, 1), 1000);
  const r = simulateLdl(base, ids, riskId, gl);
  // one statin intensity and one PCSK9-directed drug at a time
  const toggle = (agent) => {
    const tier = Object.keys(STATIN_TIER).find(k => STATIN_TIER[k] === agent.id);
    const current = mine.find(x => x.id === fromList.statinId);
    if (tier && current && statinTiers(current).includes(tier)) setTiers(prev => ({ ...prev, [current.id]: tier }));
    setIds(prev => prev.includes(agent.id)
      ? prev.filter(id => id !== agent.id)
      : [...prev.filter(id => LDL_AGENTS.find(a => a.id === id).group !== agent.group), agent.id]);
  };
  const addable = DLD_DRUGS.filter(d => simFromDrugs([d]).ids.length && !mine.some(x => x.id === d.id));
  const groupOf = (x) => LDL_AGENTS.find(a => a.id === x).group;
  const addDrug = (id) => {
    const drug = DLD_DRUGS.find(d => d.id === id);
    if (!drug) return;
    const added = simFromDrugs([drug]).ids.filter(x => !x.startsWith('statin'));
    const next = [...mine, drug];
    const all = simFromDrugs(next, tiers, statinDrug).ids;
    const statin = all.find(x => x.startsWith('statin'));
    // the first drug replaces the default; later ones replace only an agent of the same group
    setIds(prev => (!mine.length ? all : [
      ...(statin ? [statin] : prev.filter(x => x.startsWith('statin'))),
      ...prev.filter(x => !x.startsWith('statin') && !added.some(y => groupOf(y) === groupOf(x))),
      ...added
    ]));
    setMine(next);
  };
  // two listed drugs may carry a statin, but only one of them is counted
  const statinRows = fromList.rows.filter(x => x.agents.some(a => a.startsWith('statin')));
  const activeStatin = ids.find(a => a.startsWith('statin'));
  const matching = statinRows.filter(x => x.agents.includes(activeStatin));
  const counted = activeStatin ? (matching.find(x => x.drug.id === fromList.statinId) || matching[0]) : null;
  const isCounted = ({ drug, agents }) => agents.length > 0 && agents.every(a => ids.includes(a))
    && (!agents.some(a => a.startsWith('statin')) || (counted && counted.drug.id === drug.id));
  const useDrug = ({ drug, agents }) => {
    const groups = agents.map(groupOf);
    setIds(prev => [...prev.filter(x => !groups.includes(groupOf(x))), ...agents]);
    if (agents.some(a => a.startsWith('statin'))) setStatinDrug(drug.id);
  };
  const pickDose = (drug, tier) => {
    setTiers(prev => ({ ...prev, [drug.id]: tier }));
    useDrug({ drug, agents: simFromDrugs([drug], { [drug.id]: tier }).ids });
  };
  const removeDrug = (id) => {
    const next = mine.filter(d => d.id !== id);
    const pick = statinDrug === id ? null : statinDrug;
    setStatinDrug(pick);
    setMine(next);
    setIds(simFromDrugs(next, tiers, pick).ids);
  };
  const unknown = isEn ? 'Unknown' : 'ไม่ทราบ';
  const span = (v) => Math.round(v[0]) === Math.round(v[1]) ? String(Math.round(v[0])) : `${Math.round(v[0])}-${Math.round(v[1])}`;
  const pct = (v) => (v ? `−${span(v)}%` : unknown);
  // each drug's own figures, shown whatever else is picked
  const own = (a) => a.group === 'statin'
    ? pct(a.alone)
    : `${isEn ? 'on statin' : 'ร่วมกับ statin'} ${pct(a.on)} · ${isEn ? 'alone' : 'ยาเดี่ยว'} ${pct(a.alone)}`;
  const picked = LDL_AGENTS.filter(a => ids.includes(a.id));
  // the guideline's average for this exact regimen, if its figure shows one
  const avg = escAverage(ids);
  const avgLdl = avg === null ? null : Math.round(base * (1 - avg / 100));
  const avgMet = avg !== null && avgLdl < r.target && avg >= r.minPct;
  const noNumber = isEn ? 'Unknown (no trial numbers)' : 'ไม่ทราบ (ไม่มีตัวเลขจากการศึกษา)';

  const verdict = {
    met: isEn ? '✓ Target reached' : '✓ ถึงเป้าหมาย',
    depends: isEn ? 'Depends on the statin and dose used: recheck lipids' : 'ขึ้นกับชนิดและขนาด statin: ควรตรวจไขมันซ้ำ',
    not: isEn ? `Still needed: ${Math.ceil(r.morePct)}% more (below ${Math.round(r.goal)} mg/dL)` : `ยังต้องลดอีก ${Math.ceil(r.morePct)}% (ให้ต่ำกว่า ${Math.round(r.goal)} mg/dL)`,
    unknown: noNumber
  }[r.status];
  const tone = r.status === 'met' ? 'bg-emerald-50 border-emerald-200 dark:bg-emerald-950/40 dark:border-emerald-900'
    : r.status === 'unknown' ? 'bg-slate-50 border-slate-200 dark:bg-slate-800/60 dark:border-slate-700'
    : 'bg-amber-50 border-amber-200 dark:bg-amber-950/40 dark:border-amber-900';
  const cell = (label, value) => (
    <div>
      <div className="text-[10px] font-bold uppercase text-slate-500">{label}</div>
      <div className={`${value === unknown ? 'text-base' : 'text-2xl'} font-black text-slate-900 dark:text-white leading-8`}>{value}</div>
    </div>
  );
  const sources = (trials) => trials.map(t => (
    <div key={t.text} className="mt-1">
      <a href={`https://doi.org/${t.doi}`} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()} className="text-[11px] text-slate-500 dark:text-slate-400 underline decoration-dotted break-words">{t.text} ↗</a>
    </div>
  ));

  // no trial figure: the headline falls back to the guideline average, and says so
  const useAvg = !r.projected && avg !== null;
  const needsNearby = r.status === 'unknown' && avg === null;
  const headline = useAvg
    ? (avgMet ? (isEn ? '✓ Target reached on the ESC average (no trial figure)' : '✓ ถึงเป้าตามค่าเฉลี่ย ESC (ไม่มีตัวเลขจากการศึกษา)')
      : (isEn ? 'Target not reached on the ESC average (no trial figure)' : 'ยังไม่ถึงเป้าตามค่าเฉลี่ย ESC (ไม่มีตัวเลขจากการศึกษา)'))
    : verdict;
  const headTone = useAvg ? 'bg-amber-50 border-amber-200 dark:bg-amber-950/40 dark:border-amber-900' : tone;
  const headLdl = r.projected ? span(r.projected) : useAvg ? `~${avgLdl}` : unknown;
  const headPct = r.kind === 'total' || r.kind === 'none' ? `${span(r.range)}%` : useAvg ? `~${avg}%` : unknown;
  const drugRow = (row) => {
    const { drug, agents } = row;
    const used = isCounted(row);
    const doses = statinTiers(drug);
    return (
      <div key={drug.id} className="flex items-start gap-1">
        <div className="flex-1 min-w-0 flex flex-wrap items-center gap-1.5" data-sim-doses={drug.id}>
          <button type="button" disabled={!agents.length} onClick={() => useDrug(row)} data-sim-drug={drug.id} data-counted={used}
            className={`font-bold text-left text-slate-900 dark:text-white enabled:cursor-pointer ${used || !agents.length ? '' : 'opacity-60'}`}>
            {drug.name}
          </button>
          {doses.length > 1 && doses.map(k => {
            const on = used && agents.includes(STATIN_TIER[k]);
            return (
              <button key={k} type="button" onClick={() => pickDose(drug, k)} aria-pressed={on} data-sim-dose={k}
                className={`px-1.5 py-0.5 rounded-md border text-[11px] font-bold cursor-pointer ${on ? 'bg-teal-600 border-teal-600 text-white' : 'border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300'}`}>
                {formatDose(drug.intensityDosing[k], lang).replace(/\/(วัน|day)/g, '')}
              </button>
            );
          })}
          {!agents.length && <span className="w-full text-[11px] text-slate-500">{isEn ? 'Not in the simulator (no trial figure)' : 'ไม่มีในตัวจำลอง (ไม่มีตัวเลขจากการศึกษา)'}</span>}
          {agents.length > 0 && !used && (
            <span className="w-full text-[11px] font-bold text-amber-700 dark:text-amber-300">
              {agents.some(a => a.startsWith('statin')) && counted ? (isEn ? 'Not counted · one statin at a time' : 'ไม่นับ · ใช้ Statin ได้ครั้งละหนึ่ง') : (isEn ? 'Not counted · tap to use' : 'ไม่นับ · แตะเพื่อใช้')}
            </span>
          )}
        </div>
        <button type="button" onClick={() => removeDrug(drug.id)} data-sim-remove={drug.id} aria-label={`${isEn ? 'Remove' : 'ลบ'} ${drug.name}`}
          className="shrink-0 p-1 rounded-lg text-slate-400 hover:text-rose-600 cursor-pointer">
          <XIcon className="w-3.5 h-3.5" />
        </button>
      </div>
    );
  };
  const addSelect = (
        <select value="" onChange={(e) => addDrug(e.target.value)} data-sim-add aria-label={isEn ? 'Add a drug' : 'เพิ่มยา'}
          className="w-full px-3 py-2 rounded-xl border border-indigo-200 dark:border-indigo-800 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-bold cursor-pointer">
          <option value="">{isEn ? '+ Add a drug' : '+ เพิ่มยา'}</option>
          {[...new Set(addable.map(d => d.classId))].map(cls => (
            <optgroup key={cls} label={CLASS_HEADINGS[cls] || 'Other'}>
              {addable.filter(d => d.classId === cls).map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
            </optgroup>
          ))}
        </select>
  );

  return (
    <div className="max-w-5xl mx-auto space-y-4 text-xs">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-end" data-sim-inputs>
      <div className="sm:col-span-2 lg:col-span-5">
        <span className="block font-bold text-slate-700 dark:text-slate-300 mb-1">{isEn ? 'Targets by' : 'เป้าหมายตาม'}</span>
        <div className="flex flex-wrap items-center gap-1.5 lg:min-h-[2.6rem]">
        {GUIDELINES.map(g => (
          <button key={g.id} type="button" onClick={() => pickGl(g.id)} aria-pressed={g.id === gl} data-sim-gl={g.id}
            className={`px-3 py-1 rounded-full font-bold border cursor-pointer ${g.id === gl ? g.badge : 'bg-slate-100 text-slate-500 border-transparent dark:bg-slate-800 dark:text-slate-400'}`}>
            {g.name}
          </button>
        ))}
        </div>
      </div>
        <label className="block lg:col-span-3">
          <span className="block font-bold text-slate-700 dark:text-slate-300 mb-1">{isEn ? 'Baseline LDL-C before treatment (mg/dL)' : 'LDL-C เริ่มต้นก่อนรักษา (mg/dL)'}</span>
          <input type="number" inputMode="numeric" min="1" max="1000" value={baseline} onChange={(e) => setBaseline(e.target.value)}
            className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-base font-bold" />
        </label>
        <label className="block lg:col-span-4">
          <span className="block font-bold text-slate-700 dark:text-slate-300 mb-1">{isEn ? 'Risk group' : 'กลุ่มความเสี่ยง'}</span>
          <select value={riskId} onChange={(e) => setRiskId(e.target.value)}
            className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-semibold">
            {simGroups(gl).map(c => <option key={c.id} value={c.id}>{isEn ? c.nameEn : c.nameTh}</option>)}
          </select>
        </label>
      </div>

      {/* One view. Phone: add, result, drugs, table. Computer: drugs on the left, result then table on the right. */}
      <div className="flex flex-col gap-4 lg:grid lg:grid-cols-12 lg:items-start">
      <div className="contents lg:block lg:col-span-7 lg:space-y-4">
      {/* Add a drug sits under the view switch, as in the table view */}
      <div className="order-1">{addSelect}</div>
      <div data-sim-selected className="order-3 space-y-3">
        <fieldset className="space-y-1.5" data-sim-group="statin">
          <legend className="font-bold text-slate-700 dark:text-slate-300 mb-1">{isEn ? 'Statin (pick one)' : 'Statin (เลือกได้หนึ่ง)'}</legend>
          <div className="grid grid-cols-3 gap-1.5">
            {LDL_AGENTS.filter(a => a.group === 'statin').map(a => {
              const on = ids.includes(a.id);
              return (
                <button key={a.id} type="button" onClick={() => toggle(a)} aria-pressed={on} aria-label={a.name} data-sim-agent={a.id}
                  className={`rounded-xl border px-1 py-1.5 text-center cursor-pointer ${on ? 'bg-teal-50 border-teal-500 text-teal-800 dark:bg-teal-950/60 dark:text-teal-300' : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-teal-300'}`}>
                  <span className="block font-bold">{a.name.replace('-intensity statin', '')}</span>
                  <span className="block font-black">{own(a)}</span>
                </button>
              );
            })}
          </div>
          {statinRows.length > 0 && (
            <div className="rounded-xl border border-indigo-200 dark:border-indigo-900 bg-indigo-50/60 dark:bg-indigo-950/30 p-2 space-y-1.5">
              {statinRows.map(drugRow)}
              {statinRows.length > 1 && (
                <p data-sim-statin-note className="rounded-lg bg-amber-100 dark:bg-amber-950/60 text-amber-900 dark:text-amber-200 px-2 py-1 text-[11px] font-bold">
                  {counted
                    ? (isEn ? `${statinRows.length} statins are listed. Only ${counted.drug.name} is counted. Tap another to switch.` : `มี Statin ${statinRows.length} ตัว นับเฉพาะ ${counted.drug.name} แตะตัวอื่นเพื่อสลับ`)
                    : (isEn ? 'Only one statin can be counted. Tap one to use it.' : 'นับ Statin ได้ครั้งละหนึ่งตัว แตะเพื่อเลือก')}
                </p>
              )}
                  </div>
          )}
        </fieldset>
        <fieldset data-sim-group="other">
          <legend className="font-bold text-slate-700 dark:text-slate-300 mb-1">{isEn ? 'Add-on drugs' : 'ยาเสริม'}</legend>
          <div className="rounded-xl border border-slate-200 dark:border-slate-700 divide-y divide-slate-100 dark:divide-slate-800">
            {LDL_AGENTS.filter(a => a.group !== 'statin').map(a => {
              const on = ids.includes(a.id);
              const named = fromList.rows.filter(x => x.agents.includes(a.id));
              return (
                <div key={a.id} onClick={() => toggle(a)} data-sim-card={a.id}
                  className={`flex items-center gap-2 px-2.5 py-1.5 cursor-pointer first:rounded-t-xl last:rounded-b-xl ${on ? 'bg-teal-50 dark:bg-teal-950/50' : ''}`}>
                  <input type="checkbox" checked={on} onChange={() => {}} onClick={(e) => { e.stopPropagation(); toggle(a); }} aria-label={a.name} data-sim-agent={a.id}
                    className="w-4 h-4 shrink-0 accent-teal-600 cursor-pointer" />
                  <div className="flex-1 min-w-0">
                    <div className="font-bold text-slate-900 dark:text-white">{a.name.replace(/ \(.*\)$/, '')}</div>
                    {named.map(({ drug }) => (
                      <span key={drug.id} className="inline-flex items-center mr-1 rounded-full border border-indigo-200 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-800 dark:text-indigo-200 text-[11px] font-bold">
                        <span className={a.name.startsWith(drug.name) ? 'sr-only' : 'pl-2 py-0.5'} data-sim-chip={drug.id}>{drug.name}</span>
                        <button type="button" onClick={(e) => { e.stopPropagation(); removeDrug(drug.id); }} data-sim-remove={drug.id} aria-label={`${isEn ? 'Remove' : 'ลบ'} ${drug.name}`} className="px-1.5 py-0.5 cursor-pointer hover:text-rose-600">
                          <XIcon className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                  <div className="shrink-0 text-right text-[11px] text-slate-500 dark:text-slate-400 leading-tight">
                    <div><span className="text-sm font-black text-teal-700 dark:text-teal-300">{pct(a.on)}</span> {isEn ? 'with statin' : 'ร่วม statin'}</div>
                    <div>{isEn ? 'alone' : 'ยาเดี่ยว'} {pct(a.alone)}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </fieldset>
        {fromList.rows.filter(x => !x.agents.length).map(drugRow)}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] text-slate-500 flex-1 min-w-0">{statinRows.length > 0 && (isEn ? '% is the trial figure for the intensity, not for each dose.' : '% เป็นตัวเลขของระดับความแรง ไม่ใช่ของแต่ละขนาดยา')}</span>
          <button type="button" onClick={() => setShowSources(v => !v)} aria-expanded={showSources} data-sim-sources
            className="px-2 py-0.5 rounded-md border border-slate-200 dark:border-slate-700 text-[11px] font-semibold text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
            {isEn ? 'Sources' : 'แหล่งอ้างอิง'} {showSources ? '▴' : '▾'}
          </button>
        </div>
        {showSources && (
          <div className="rounded-xl border border-slate-200 dark:border-slate-700 p-2.5 space-y-2" data-sim-source-list>
            {LDL_AGENTS.map(a => (
              <div key={a.id}>
                <div className="font-bold text-slate-700 dark:text-slate-300">{a.name}</div>
                {sources(a.trials)}
              </div>
            ))}
          </div>
        )}
      </div>

      <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed order-4">
        {isEn
          ? 'Trial averages in the trial patients; response differs, so recheck lipids 4-12 weeks after any change. Combinations without a direct trial figure are shown as unknown.'
          : 'เป็นค่าเฉลี่ยจากผู้ป่วยในการศึกษา ผู้ป่วยแต่ละรายตอบสนองต่างกัน ควรตรวจไขมันซ้ำ 4-12 สัปดาห์หลังปรับยา สูตรร่วมที่ไม่มีตัวเลขจากการศึกษาจะแสดงว่าไม่ทราบ'}
      </p>
      </div>
      <div className="contents lg:block lg:col-span-5 lg:space-y-4">
      {/* Result first: one headline; everything else is under Details */}
      <div data-sim-result key={gl} ref={resultRef} className={`fluent-enter rounded-2xl border p-4 order-2 ${headTone}`}>
        <div className="grid grid-cols-3 gap-2 text-center">
          {cell(isEn ? 'Projected LDL-C' : 'LDL-C ที่คาดว่าจะได้', headLdl)}
          {cell(isEn ? 'Lowering' : 'ลดลง', headPct)}
          <div>
            {cell(isEn ? 'Target' : 'เป้าหมาย', `<${r.target}`)}
            {r.minPct > 0 && <div className="text-[10px] text-slate-500">{isEn ? `and ≥ ${r.minPct}% lowering` : `และลด ≥ ${r.minPct}%`}</div>}
            <SourceBadge id={gl} />
          </div>
        </div>
        {gl === 'rcpt' && riskId === 'low' && <p className="mt-1 text-center text-[11px] font-bold text-amber-800 dark:text-amber-300" data-sim-lownote>{isEn ? 'This target applies only with a risk enhancer; otherwise lifestyle changes.' : 'เป้านี้ใช้เฉพาะเมื่อมีปัจจัยเสริมความเสี่ยง มิฉะนั้นให้ปรับพฤติกรรม'}</p>}
        {(() => {
          const top = Math.max(base, r.target, 1);
          const at = (v) => `${Math.max(0, Math.min(100, (v / top) * 100))}%`;
          const range = r.projected || (useAvg ? [avgLdl, avgLdl] : null);
          return (
            <div className="mt-3" data-sim-chart role="img" aria-label={`LDL-C ${base} → ${headLdl}, ${isEn ? 'target' : 'เป้า'} <${r.target}`}>
              <div className="relative h-5 rounded-md bg-slate-200 dark:bg-slate-700 overflow-hidden">
                {range && <div className={`absolute inset-y-0 left-0 ${useAvg ? 'bg-amber-500' : 'bg-teal-600'}`} style={{ width: at(range[0]) }} />}
                {range && range[1] > range[0] && <div className="absolute inset-y-0 bg-teal-400/70" style={{ left: at(range[0]), width: `calc(${at(range[1])} - ${at(range[0])})` }} />}
                <div className="absolute inset-y-0 w-0.5 bg-rose-600 dark:bg-rose-400" style={{ left: at(r.target) }} data-sim-target-line />
              </div>
              <div className="flex justify-between gap-2 mt-1 text-[10px] font-bold text-slate-600 dark:text-slate-400">
                <span>{isEn ? 'Projected' : 'คาดว่า'} {headLdl}</span>
                <span className="text-rose-700 dark:text-rose-400">│ {isEn ? 'Target' : 'เป้า'} {r.target}</span>
                <span>{isEn ? 'Start' : 'เริ่มต้น'} {base}</span>
              </div>
            </div>
          );
        })()}
        <p className="mt-2 text-center font-bold text-slate-900 dark:text-white">{headline}</p>
        <div className="text-center mt-2">
          <button type="button" onClick={() => setShowDetails(v => !v)} aria-expanded={showDetails} data-sim-details
            className="px-3 py-1 rounded-lg border border-slate-300 dark:border-slate-600 font-bold text-slate-600 dark:text-slate-300 hover:bg-white/60 dark:hover:bg-slate-800 cursor-pointer">
            {isEn ? 'Details' : 'รายละเอียด'} {showDetails ? '▴' : '▾'}
          </button>
        </div>
        {showDetails && (
          <div>
            {picked.length > 1 && <div className="mt-2 text-center font-bold text-slate-700 dark:text-slate-300">{isEn ? 'Combination (trial figures only)' : 'สูตรร่วม (เฉพาะตัวเลขจากการศึกษา)'}</div>}
        {picked.length > 1 && <div className="text-center">{sources(r.trials)}</div>}
        {avg !== null && (
          <div data-sim-esc className="mt-3 rounded-xl border border-amber-200 dark:border-amber-900 bg-amber-50 dark:bg-amber-950/30 p-3 text-center space-y-1">
            <div className="flex flex-wrap items-center justify-center gap-2">
              <SourceBadge id="esc" />
              <span className="font-bold text-slate-700 dark:text-slate-300">{isEn ? 'Guideline average for this regimen' : 'ค่าเฉลี่ยจากแนวทางสำหรับสูตรนี้'}</span>
            </div>
            <div className="text-base font-black text-slate-900 dark:text-white">~{avg}% → LDL-C ~{avgLdl} mg/dL</div>
            <div className="font-semibold text-slate-700 dark:text-slate-300">
              {avgMet ? (isEn ? `Would reach the target below ${r.target}` : `คาดว่าถึงเป้า < ${r.target}`) : (isEn ? `Would not reach the target below ${r.target}` : `คาดว่ายังไม่ถึงเป้า < ${r.target}`)}
              {r.minPct > 0 && (isEn ? ` and ≥ ${r.minPct}%` : ` และลด ≥ ${r.minPct}%`)}
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">{isEn ? 'An approximate average from Figure 2, from untreated LDL-C. Individual response varies; recheck lipids in 4-6 weeks.' : 'ค่าเฉลี่ยโดยประมาณจาก Figure 2 เทียบกับ LDL-C ก่อนรักษา แต่ละรายตอบสนองต่างกัน ควรตรวจไขมันซ้ำใน 4-6 สัปดาห์'}</p>
          </div>
        )}
        {picked.length > 0 && (
          <ul data-sim-separate className="mt-3 pt-2 border-t border-slate-200 dark:border-slate-700 space-y-0.5 text-slate-700 dark:text-slate-300">
            {picked.map(a => <li key={a.id} className="flex flex-wrap justify-between gap-x-2"><span>{a.name}</span><span className="font-bold">{own(a)}</span></li>)}
          </ul>
        )}
          </div>
        )}
        {(showDetails || needsNearby) && (
          <div>
        {r.kind === 'addon' && (
          <p data-sim-addon className="mt-1 text-center text-slate-700 dark:text-slate-300">
            {isEn
              ? `Trial figure: ${span(r.range)}% further lowering on top of background therapy. No trial figure for the total from untreated LDL-C.`
              : `ตัวเลขจากการศึกษา: ลดเพิ่มอีก ${span(r.range)}% จากยาที่ใช้อยู่ ไม่มีตัวเลขผลรวมจาก LDL-C ก่อนรักษา`}
          </p>
        )}
        {ldlNearby(ids).length > 0 && (
          <div data-sim-nearby className="mt-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-3 space-y-2">
            <p className="font-bold text-slate-800 dark:text-slate-200">{isEn ? 'No trial figure for this selection. Related combinations that have one:' : 'ไม่มีตัวเลขของสูตรที่เลือก สูตรใกล้เคียงที่มีผลการศึกษา:'}</p>
            {ldlNearby(ids).map(c => {
              const nameOf = (id) => LDL_AGENTS.find(x => x.id === id).name;
              const statins = c.statin === 'any' ? (isEn ? 'Any statin' : 'Statin ใดก็ได้')
                : c.statin.length === 3 ? (isEn ? 'Any statin' : 'Statin ใดก็ได้')
                : c.statin.map(id => nameOf(id).replace('-intensity statin', '')).join(' / ') + '-intensity statin';
              return (
                <div key={c.statin + c.add.join()} className="border-t border-slate-100 dark:border-slate-800 pt-2">
                  <div className="flex flex-wrap justify-between gap-x-2">
                    <span className="font-semibold text-slate-900 dark:text-white">{[statins, ...c.add.map(nameOf)].join(' + ')}</span>
                    <span className="font-black text-teal-700 dark:text-teal-300">{c.kind === 'total' ? (isEn ? 'total' : 'รวม') : (isEn ? 'further' : 'ลดเพิ่ม')} −{span(c.range)}%</span>
                  </div>
                  {sources(c.trials)}
                </div>
              );
            })}
            <p className="text-[11px] text-slate-500 dark:text-slate-400">{isEn ? 'These are different regimens from yours. "Total" is from untreated LDL-C; "further" is on top of the statin.' : 'เป็นสูตรที่ต่างจากที่เลือก "รวม" คือเทียบกับ LDL-C ก่อนรักษา "ลดเพิ่ม" คือลดเพิ่มจาก statin ที่ใช้อยู่'}</p>
          </div>
        )}
          </div>
        )}
      </div>
      <div className="order-5">
        <h3 className="text-sm font-extrabold text-slate-900 dark:text-white mb-1">{isEn ? 'Regimen table' : 'ตารางสูตรยา'}</h3>
        <LdlComboTable isEn={isEn} base={base} ids={ids} onPick={setIds} />
      </div>
      </div>
      {!resultSeen && (
        <div data-sim-bar aria-live="polite" className="order-6 lg:col-span-12 sticky -bottom-4 sm:-bottom-5 z-10 rounded-xl bg-white dark:bg-slate-900 shadow-2xl">
          <div className={`rounded-xl border px-3 py-2 ${headTone}`}>
          <div className="flex items-center justify-between gap-2 font-bold text-slate-900 dark:text-white">
            <span>LDL-C <span className="text-lg font-black">{headLdl}</span></span>
            <span>{headPct}</span>
            <span>{isEn ? 'Target' : 'เป้า'} &lt;{r.target}</span>
          </div>
          <div className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 text-center">{headline}</div>
          </div>
        </div>
      )}
      </div>
    </div>
  );
}

// Every regimen with a trial figure or an ESC/EAS average, side by side. Tapping a row loads it in the simulator.
const COMBO_ROWS = [...new Set([...Object.keys(ESC_AVERAGE), 'statin_low', 'inclisiran', 'ezetimibe,statin_low', 'ezetimibe,statin_mod',
  'bempedoic,statin_mod', 'pcsk9_mab,statin_mod', 'inclisiran,statin_mod', 'inclisiran,statin_high'])].map(k => k.split(','));
const COMBO_SHORT = { statin_low: 'Low statin', statin_mod: 'Moderate statin', statin_high: 'High statin', ezetimibe: 'Ezetimibe', bempedoic: 'Bempedoic acid', pcsk9_mab: 'PCSK9 mAb', inclisiran: 'Inclisiran' };
const COMBO_ORDER = Object.keys(COMBO_SHORT);

function LdlComboTable({ isEn, base, ids, onPick }) {
  const [open, setOpen] = useState(false); // the other regimens stay folded until asked for
  const current = [...ids].sort().join();
  const hasRow = COMBO_ROWS.some(r => [...r].sort().join() === current);
  const span = (v) => (Math.round(v[0]) === Math.round(v[1]) ? Math.round(v[0]) : `${Math.round(v[0])}-${Math.round(v[1])}`);
  const order = (list) => [...list].sort((a, b) => COMBO_ORDER.indexOf(a) - COMBO_ORDER.indexOf(b));
  const rank = (list) => order(list).map(x => COMBO_ORDER.indexOf(x)).join('');
  const groups = [[isEn ? 'One drug' : 'ยาเดี่ยว', 1], [isEn ? 'Two drugs' : 'ยา 2 ชนิด', 2], [isEn ? 'Three or four drugs' : 'ยา 3-4 ชนิด', 3]];
  const LINE = 'border border-slate-300 dark:border-slate-600 px-1.5 py-1.5';
  return (
    <div className="fluent-enter space-y-2">
      {current && !hasRow && <p data-sim-norow className="font-bold text-amber-800 dark:text-amber-300">{isEn ? 'No row in this table matches your selection.' : 'ไม่มีแถวที่ตรงกับยาที่เลือก'}</p>}
      {open && (
        <button type="button" onClick={() => setOpen(false)} data-sim-less
          className="w-full py-2 rounded-xl border border-slate-200 dark:border-slate-700 font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
          {isEn ? 'Hide other regimens ▴' : 'ซ่อนสูตรอื่น ▴'}
        </button>
      )}
      <table className={`w-full table-fixed border-collapse ${hasRow || open ? '' : 'hidden'}`} data-sim-table>
        <thead>
          <tr className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
            <th className={`${LINE} text-left w-[46%]`}>{isEn ? 'Regimen' : 'สูตรยา'}</th>
            <th className={`${LINE} text-left`}>{isEn ? 'Trial figure' : 'จากการศึกษา'}</th>
            <th className={`${LINE} text-left`}>{isEn ? 'ESC/EAS average' : 'ค่าเฉลี่ย ESC/EAS'}</th>
          </tr>
        </thead>
        <tbody>
          {hasRow && (() => {
            const r = COMBO_ROWS.find(x => [...x].sort().join() === current);
            const fig = ldlFigure(r), avg = escAverage(r);
            return (
              <tr data-sim-mine className="align-top bg-teal-100 dark:bg-teal-900/60 outline outline-2 -outline-offset-2 outline-teal-500">
                <td className={`${LINE} break-words font-bold text-slate-900 dark:text-white`}>
                  <div className="text-[10px] text-teal-800 dark:text-teal-300">✓ {isEn ? 'Your selection' : 'ที่เลือกอยู่'}</div>
                  {order(r).map(x => COMBO_SHORT[x]).join(' + ')}
                </td>
                <td className={`${LINE} text-sm font-black text-slate-900 dark:text-white`}>{fig.kind === 'total' || fig.kind === 'addon' ? `−${span(fig.range)}%` : (isEn ? 'no trial' : 'ไม่มี')}
                  {fig.kind === 'addon' && <div className="text-[10px] font-normal">{isEn ? 'further, on statin' : 'ลดเพิ่มจาก statin'}</div>}</td>
                <td className={`${LINE} text-sm font-black text-slate-900 dark:text-white`}>{avg !== null ? `~${avg}%` : (isEn ? 'not shown' : 'ไม่มี')}
                  {avg !== null && <div className="text-[10px] font-normal">LDL ~{Math.round(base * (1 - avg / 100))}</div>}</td>
              </tr>
            );
          })()}
          {open && groups.map(([title, size]) => (
            <React.Fragment key={size}>
              <tr><th colSpan={3} className="pt-3 pb-1 text-left text-sm font-extrabold text-slate-900 dark:text-white">{title}</th></tr>
              {COMBO_ROWS.filter(r => Math.min(r.length, 3) === size).sort((a, b) => a.length - b.length || rank(a).localeCompare(rank(b))).map(r => {
                const fig = ldlFigure(r);
                const avg = escAverage(r);
                const on = [...r].sort().join() === current;
                return (
                  <tr key={r.join()} onClick={() => onPick(r)} data-sim-row={r.join()} data-on={on}
                    className={`align-top cursor-pointer ${on ? 'bg-teal-100 dark:bg-teal-900/60 outline outline-2 -outline-offset-2 outline-teal-500' : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'}`}>
                    <td className={`${LINE} break-words`}>
                      <button type="button" className="text-left font-bold text-slate-900 dark:text-white cursor-pointer">{order(r).map(x => COMBO_SHORT[x]).join(' + ')}</button>
                      {on && <div className="mt-0.5 text-[10px] font-bold text-teal-800 dark:text-teal-300">✓ {isEn ? 'Your selection' : 'ที่เลือกอยู่'}</div>}
                    </td>
                    <td className={`${LINE} bg-teal-50/50 dark:bg-teal-950/20`}>
                      {fig.kind === 'total' || fig.kind === 'addon' ? (
                        <>
                          <div className="text-sm font-black text-slate-900 dark:text-white">−{span(fig.range)}%</div>
                          {fig.kind === 'addon' && <div className="text-[10px] text-slate-600 dark:text-slate-400">{isEn ? 'further, on statin' : 'ลดเพิ่มจาก statin'}</div>}
                        </>
                      ) : <span className="text-[11px] text-slate-400">{isEn ? 'no trial' : 'ไม่มี'}</span>}
                    </td>
                    <td className={`${LINE} bg-amber-50/70 dark:bg-amber-950/20`}>
                      {avg !== null ? (
                        <>
                          <div className="text-sm font-black text-slate-900 dark:text-white">~{avg}%</div>
                          <div className="text-[10px] text-slate-600 dark:text-slate-400">LDL ~{Math.round(base * (1 - avg / 100))}</div>
                        </>
                      ) : <span className="text-[11px] text-slate-400">{isEn ? 'not shown' : 'ไม่มี'}</span>}
                    </td>
                  </tr>
                );
              })}
            </React.Fragment>
          ))}
        </tbody>
      </table>
      <button type="button" onClick={() => setOpen(v => !v)} aria-expanded={open} data-sim-more
        className="w-full py-2 rounded-xl border border-slate-200 dark:border-slate-700 font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
        {open ? (isEn ? 'Hide other regimens ▴' : 'ซ่อนสูตรอื่น ▴') : (isEn ? `Show all ${COMBO_ROWS.length} regimens ▾` : `ดูสูตรยาทั้งหมด ${COMBO_ROWS.length} สูตร ▾`)}
      </button>
      <p className="text-[11px] text-slate-500 dark:text-slate-400">
        {isEn ? `Trial figures are from individual studies; "further" is on top of a statin. ESC/EAS averages are from Figure 2 of the 2025 focused update; LDL is estimated from your baseline of ${base} mg/dL. Tap a row to select it.`
          : `ตัวเลขจากการศึกษาแต่ละฉบับ "ลดเพิ่ม" คือเพิ่มจาก statin ค่าเฉลี่ย ESC/EAS จาก Figure 2 ของ 2025 focused update LDL ประมาณจากค่าเริ่มต้น ${base} mg/dL แตะแถวเพื่อเลือกสูตรนั้น`}
      </p>
    </div>
  );
}



// ==========================================
// GUIDELINE COMPARISON
// ==========================================
function SourceBadge({ id }) {
  const g = GUIDELINES.find(x => x.id === id);
  return <a href={g.url} target="_blank" rel="noopener noreferrer" className={`inline-block shrink-0 text-[10px] font-bold px-1.5 py-0.5 rounded border whitespace-nowrap ${g.badge}`}>{g.name}</a>;
}

function GuidelineCompareTab({ lang = 'th' }) {
  const isEn = lang === 'en';
  const [topicId, setTopicId] = useState('ldl');
  const [view, setView] = useState('table');
  const topic = COMPARE_TOPICS.find(x => x.id === topicId);
  const switcher = (
    <div className="inline-flex p-0.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800">
      {[['text', isEn ? 'Text' : 'ข้อความ'], ['table', isEn ? 'Table' : 'ตาราง']].map(([id, label]) => (
        <button key={id} type="button" onClick={() => setView(id)} aria-pressed={view === id} data-cmp-view={id}
          className={`px-3 py-1 rounded-lg font-bold cursor-pointer ${view === id ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-2xs' : 'text-slate-500 dark:text-slate-400'}`}>
          {label}
        </button>
      ))}
    </div>
  );
  if (view === 'table') {
    const TINT = { rcpt: 'bg-emerald-50/70 dark:bg-emerald-950/20', esc: 'bg-amber-50/70 dark:bg-amber-950/20', acc: 'bg-blue-50/70 dark:bg-blue-950/20' };
    const jump = (id) => document.querySelector(`[data-cmp-section="${id}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return (
      <div key="table" className="fluent-enter max-w-3xl mx-auto space-y-3 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          {switcher}
          <div className="flex flex-wrap gap-1.5">
            {COMPARE_TABLE.map(sec => (
              <button key={sec.id} type="button" onClick={() => jump(sec.id)} data-cmp-jump={sec.id}
                className="px-2.5 py-1 rounded-full border border-slate-200 dark:border-slate-700 text-[11px] font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
                {(isEn ? sec.en : sec.th).replace(' (mg/dL)', '')}
              </button>
            ))}
          </div>
        </div>
        <table className="w-full table-fixed border-collapse" data-cmp-table>
          <thead>
            <tr>
              {GUIDELINES.map(g => <th key={g.id} className="sticky -top-4 sm:-top-5 z-10 bg-white dark:bg-slate-900 p-1 py-2 align-bottom text-left border-b-2 border-slate-300 dark:border-slate-600"><SourceBadge id={g.id} /></th>)}
            </tr>
          </thead>
          <tbody>
            {COMPARE_TABLE.map(sec => (
              <React.Fragment key={sec.id}>
                <tr><th colSpan={3} data-cmp-section={sec.id} className="scroll-mt-10 pt-4 pb-1.5 text-left text-sm font-extrabold text-slate-900 dark:text-white">{isEn ? sec.en : sec.th}</th></tr>
                {sec.rows.map(row => (
                  <React.Fragment key={row.en}>
                    <tr><th colSpan={3} className="border border-slate-300 dark:border-slate-600 bg-slate-100 dark:bg-slate-800 px-1.5 py-1 text-left font-bold text-slate-700 dark:text-slate-200">{isEn ? row.en : row.th}</th></tr>
                    <tr className="align-top">
                      {row.cells.map((c, i) => {
                        const gid = GUIDELINES[i].id;
                        const [value, note] = c ? (isEn ? c.en : c.th) : [];
                        return (
                          <td key={gid} className={`border border-slate-300 dark:border-slate-600 px-1.5 py-1.5 break-words leading-snug ${TINT[gid]} ${c && c.strict ? 'ring-2 ring-inset ring-rose-400 dark:ring-rose-500' : ''}`}>
                            {c ? (
                              <>
                                <div className="text-sm sm:text-base font-black text-slate-900 dark:text-white">{value}</div>
                                {note && <div className="text-[11px] text-slate-600 dark:text-slate-400">{note}</div>}
                                <div className="flex flex-wrap gap-1 mt-1">
                                  {c.grade && <span className="px-1 rounded border border-slate-300 dark:border-slate-600 text-[10px] font-bold text-slate-500 dark:text-slate-400 whitespace-nowrap">{c.grade}</span>}
                                  {c.strict && <span className="px-1 rounded bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 text-[10px] font-bold">{isEn ? 'Strictest' : 'เข้มสุด'}</span>}
                                </div>
                              </>
                            ) : <span className="text-[11px] text-slate-400 dark:text-slate-500">{isEn ? 'not listed' : 'ไม่มีในสรุป'}</span>}
                          </td>
                        );
                      })}
                    </tr>
                  </React.Fragment>
                ))}
              </React.Fragment>
            ))}
          </tbody>
        </table>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">
          {isEn ? '"Not listed" = not in this app\'s summary; it does not mean the guideline says nothing. Each guideline defines its risk groups differently, so "Strictest" is marked only where they cover the same patients. COR = ACC/AHA class of recommendation.' : '"ไม่มีในสรุป" = ไม่มีในสรุปของแอปนี้ ไม่ได้แปลว่าแนวทางไม่ได้กล่าวถึง แต่ละแนวทางแบ่งกลุ่มเสี่ยงต่างกัน จึงทำเครื่องหมาย "เข้มสุด" เฉพาะแถวที่ครอบคลุมผู้ป่วยกลุ่มเดียวกัน COR = class ของ ACC/AHA'}
        </p>
      </div>
    );
  }
  return (
    <div className="max-w-3xl mx-auto space-y-3 text-xs">
      {switcher}
      <div className="flex flex-wrap gap-1.5">
        {COMPARE_TOPICS.map(x => (
          <button key={x.id} type="button" onClick={() => setTopicId(x.id)} aria-pressed={x.id === topicId} data-cmp-topic={x.id}
            className={`px-3 py-1 rounded-full font-semibold border cursor-pointer ${x.id === topicId ? 'bg-teal-100 text-teal-800 border-teal-200 dark:bg-teal-950 dark:text-teal-300 dark:border-teal-900' : 'bg-slate-100 text-slate-600 border-transparent dark:bg-slate-800 dark:text-slate-400'}`}>
            {isEn ? x.en : x.th}
          </button>
        ))}
      </div>
      <div key={topicId} className="fluent-enter space-y-3">
      {GUIDELINES.map(g => {
        const rows = topic.rows[g.id];
        return (
          <section key={g.id} data-cmp-source={g.id} className="rounded-xl border border-slate-200 dark:border-slate-700 p-3 space-y-1.5">
            <SourceBadge id={g.id} />
            {rows ? rows.map((row, i) => (
              <div key={i} className="flex flex-wrap items-start justify-between gap-x-2 text-slate-800 dark:text-slate-200 leading-relaxed">
                <span className="min-w-0 flex-1">{isEn ? row.en : row.th}</span>
                {row.grade && <span className="shrink-0 text-[10px] font-bold text-slate-500 dark:text-slate-400">{row.grade}</span>}
              </div>
            )) : (
              <p className="text-slate-500 dark:text-slate-400">{isEn ? 'Not added yet: the guideline text has not been read' : 'ยังไม่ได้ใส่: ยังไม่ได้อ่านเนื้อหาแนวทาง'}</p>
            )}
          </section>
        );
      })}
      </div>
    </div>
  );
}

// ==========================================
// TAB 3: INITIAL TREATMENT WIZARD
// ==========================================
function TreatmentWizardTab({ onOpenDrugDetail, lang = 'th', t = DLD_TRANSLATIONS.th }) {
  const isEn = lang === 'en';
  const L = (th, en) => (isEn ? en : th);
  const [step, setStep] = useState(1);
  const [f, setF] = useState({ group: 'none', ldl: 160, kidney: 'g60', dmOld: true, dmRf2: false, risk: 'low', age50: true, age75: false, onStatin: false, tg500: false, hivPi: false });
  const set = (k, v) => setF(prev => ({ ...prev, [k]: v }));
  const plan = wizardPlan(f);
  const need = wizardNeed(plan, f.ldl);
  const intensity = wizardIntensity(plan, f.ldl);
  const doses = wizardDoses(intensity, f.kidney, f.hivPi);
  const secondary = ['acs', 'ccs', 'stroke_athero', 'stroke_other'].includes(f.group);

  const card = 'bg-white dark:bg-slate-900 p-4 sm:p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4';
  const choice = on => `p-3 rounded-xl border text-left text-xs transition-colors break-words ${on
    ? 'border-teal-500 bg-teal-50 dark:bg-teal-950/40 text-teal-900 dark:text-teal-200 font-bold'
    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'}`;
  const choices = (key, list, cols = 'sm:grid-cols-2') => (
    <div className={`grid grid-cols-1 ${cols} gap-2`}>
      {list.map(([v, label]) => (
        <button key={String(v)} type="button" aria-pressed={f[key] === v} data-wizard-choice={`${key}:${v}`} onClick={() => set(key, v)} className={choice(f[key] === v)}>{label}</button>
      ))}
    </div>
  );
  const tick = (key, label) => (
    <label className="flex items-start space-x-2 p-3 rounded-xl border border-slate-200 dark:border-slate-700 cursor-pointer text-xs">
      <input type="checkbox" checked={f[key]} onChange={e => set(key, e.target.checked)} className="rounded text-teal-600 w-4 h-4 mt-0.5 shrink-0" />
      <span className="font-semibold text-slate-800 dark:text-slate-200">{label}</span>
    </label>
  );
  const heading = text => <span className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">{text}</span>;
  const hint = text => <p className="text-[11px] text-slate-500 dark:text-slate-400">{text}</p>;
  const nav = (label, to, primary) => (
    <button type="button" data-wizard-go={to} onClick={() => setStep(to)} className={primary
      ? 'px-5 py-2.5 bg-teal-600 text-white rounded-xl text-xs font-bold hover:bg-teal-700'
      : 'px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-xl text-xs font-semibold'}>{label}</button>
  );
  const kindText = {
    statin: L('ให้ statin ร่วมกับปรับพฤติกรรม', 'Statin plus lifestyle change'),
    after_tlc: L('ปรับพฤติกรรม 3-6 เดือนก่อน แล้วจึงพิจารณา statin', 'Lifestyle change for 3-6 months, then consider a statin'),
    lifestyle: L('ปรับพฤติกรรม ยังไม่ต้องให้ยา', 'Lifestyle change; no drug yet'),
    no_start: L('ไม่แนะนำให้เริ่ม statin', 'Do not start a statin')
  }[plan.kind];
  const intensityText = { high: 'High intensity', moderate: 'Moderate intensity', moderate_high: 'Moderate to high intensity', low_moderate: 'Low to moderate intensity' }[intensity];
  const goal = [
    plan.target !== null ? `LDL-C < ${plan.target} mg/dL` : null,
    plan.cut !== null ? L(`ลด ≥ ${plan.cut}%`, `≥ ${plan.cut}% reduction`) : null
  ].filter(Boolean).join(plan.cutOr ? L(' หรือ ', ' or ') : L(' และ ', ' and '));
  const fibrate = {
    g60: L('Fenofibrate สูงสุด 300 mg/day (micronized 200; nano 145)', 'Fenofibrate maximum 300 mg/day (micronised 200; nano-technology 145)'),
    '3a': L('eGFR 45-59: fenofibrate ไม่เกิน 100 mg/day (micronized 100; nano 72.5)', 'eGFR 45-59: fenofibrate maximum 100 mg/day (micronised 100; nano-technology 72.5)')
  }[f.kidney];

  return (
    <div className="max-w-4xl mx-auto space-y-4">
      <div className="grid grid-cols-3 gap-2">
        {[[1, L('กลุ่มผู้ป่วย', 'Patient group')], [2, L('ผลตรวจและข้อจำกัด', 'Labs and limits')], [3, L('คำแนะนำ', 'Result')]].map(([n, label]) => (
          <button key={n} type="button" onClick={() => setStep(n)}
            className={`p-2 sm:p-2.5 rounded-xl text-center text-[11px] sm:text-xs leading-tight font-bold border break-words ${step === n
              ? 'bg-teal-50 dark:bg-teal-950/40 text-teal-900 dark:text-teal-200 border-teal-500'
              : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700 text-slate-500'}`}>
            {n}. {label}
          </button>
        ))}
      </div>

      {step === 1 && (
        <div className={card}>
          {choices('group', [
            ['acs', 'Acute coronary syndrome (ACS)'],
            ['ccs', L('Chronic coronary syndrome หรือ PAD', 'Chronic coronary syndrome or PAD')],
            ['stroke_athero', L('Ischemic stroke/TIA ร่วมกับหลอดเลือด intracranial หรือ carotid ตีบ > 50%', 'Ischemic stroke/TIA with intracranial or carotid stenosis > 50%')],
            ['stroke_other', L('Ischemic stroke/TIA อื่น (ไม่ใช่ cardioembolic)', 'Other ischemic stroke/TIA (non-cardioembolic)')],
            ['fh', 'Familial hypercholesterolemia (FH)'],
            ['dm', L('เบาหวาน (ยังไม่มี ASCVD)', 'Diabetes (no ASCVD)')],
            ['none', L('ไม่มีข้อข้างต้น (ป้องกันปฐมภูมิ)', 'None of the above (primary prevention)')]
          ])}
          {tick('tg500', L('TG > 500 mg/dL (เสี่ยงตับอ่อนอักเสบ)', 'TG > 500 mg/dL (pancreatitis risk)'))}
          <div className="flex justify-end">{nav(L('ถัดไป', 'Next'), 2, true)}</div>
        </div>
      )}

      {step === 2 && (
        <div className={card}>
          <div>
            <div className="flex justify-between text-xs font-semibold mb-1">
              <span className="text-slate-700 dark:text-slate-300">{L('LDL-C ก่อนเริ่มยา (mg/dL)', 'Untreated LDL-C (mg/dL)')}</span>
              <span className="text-base font-bold text-teal-600 dark:text-teal-400">{f.ldl}</span>
            </div>
            <input type="range" min="40" max="300" step="5" value={f.ldl} aria-label="LDL-C" onChange={e => set('ldl', Number(e.target.value))} className="w-full accent-teal-600" />
          </div>
          <div>
            {heading(L('การทำงานของไต (eGFR)', 'Kidney function (eGFR)'))}
            {choices('kidney', [['g60', 'eGFR ≥ 60'], ['3a', 'eGFR 45-59'], ['3b5', L('eGFR < 45 (ไม่ฟอก)', 'eGFR < 45, no dialysis')], ['dialysis', L('ฟอกเลือด / ล้างไต', 'On dialysis')], ['kt', L('ปลูกถ่ายไต', 'Kidney transplant')]], 'sm:grid-cols-5')}
          </div>
          {f.group === 'dm' && (
            <div className="space-y-2">
              {heading(L('เบาหวาน', 'Diabetes'))}
              {choices('dmOld', [[true, L('อายุ ≥ 40 ปี', 'Age ≥ 40')], [false, L('อายุ < 40 ปี', 'Age < 40')]])}
              {choices('dmRf2', [[false, L('ปัจจัยเสี่ยง 0-1 ข้อ', '0-1 risk factors')], [true, L('ปัจจัยเสี่ยง ≥ 2 ข้อ', '2 or more risk factors')]])}
              {hint(L('ปัจจัยเสี่ยง: เบาหวานนาน > 10 ปี, อ้วน/น้ำหนักเกิน, สูบบุหรี่, ความดันสูง, ประวัติครอบครัวโรคหัวใจก่อนวัย, ไตเรื้อรัง, อัลบูมินนูเรีย', 'Risk factors: diabetes over 10 years, overweight or obesity, smoking, hypertension, family history of premature CVD, CKD, albuminuria'))}
            </div>
          )}
          {f.group === 'none' && (
            <div className="space-y-2">
              {heading(L('Thai CV Risk 10 ปี (อายุ ≥ 35 ปี)', '10-year Thai CV Risk (age 35 or over)'))}
              {choices('risk', [['high', '≥ 10%'], ['enhancer', L('< 10% แต่มี subclinical atherosclerosis / risk enhancer', '< 10% with subclinical atherosclerosis or a risk enhancer')], ['low', '< 10%']], 'sm:grid-cols-3')}
              {hint(L('Risk enhancer: CAC > 100, ABI < 0.9, ประวัติครอบครัวโรคหัวใจก่อนวัย, การอักเสบเรื้อรัง (psoriasis, rheumatoid arthritis, HIV)', 'Enhancers: CAC > 100, ABI < 0.9, family history of premature CHD, chronic inflammation (psoriasis, rheumatoid arthritis, HIV)'))}
              {(f.kidney === '3a' || f.kidney === '3b5') && tick('age50', L('อายุ ≥ 50 ปี', 'Age 50 or over'))}
            </div>
          )}
          {f.group === 'acs' && tick('age75', L('อายุ > 75 ปี หรือทน statin ขนาดสูงไม่ได้', 'Age over 75, or cannot tolerate high intensity'))}
          {f.kidney === 'dialysis' && !secondary && tick('onStatin', L('ได้ statin อยู่ก่อนเริ่มฟอกไต', 'Was already on a statin before dialysis'))}
          {tick('hivPi', L('ได้ยาต้านไวรัส HIV กลุ่ม protease inhibitor', 'On an HIV protease inhibitor'))}
          <div className="flex justify-between">{nav(L('ย้อนกลับ', 'Back'), 1)}{nav(L('ดูคำแนะนำ', 'View recommendation'), 3, true)}</div>
        </div>
      )}

      {step === 3 && (
        <div className={card} data-wizard-result>
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-xs space-y-1">
            <div className="text-sm font-bold text-slate-900 dark:text-white">{kindText}{intensityText ? ` · ${intensityText}` : ''}</div>
            {goal && <div className="font-bold text-rose-600 dark:text-rose-400">{L('เป้าหมาย: ', 'Goal: ')}{goal}</div>}
            {goal && !plan.cutOr && <div className="text-slate-600 dark:text-slate-300">{L(`จาก ${f.ldl} mg/dL ต้องลดอย่างน้อย ${need}%`, `From ${f.ldl} mg/dL this needs at least ${need}% lowering`)}</div>}
            <div className="text-[11px] text-slate-500 dark:text-slate-400">{L('อ้างอิง: แนวทางไทย พ.ศ. 2567', 'Source: Thai CPG 2567 (2024)')} {plan.page}</div>
          </div>

          {f.tg500 && (
            <div className="p-4 bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 rounded-xl text-xs space-y-1.5 text-amber-900 dark:text-amber-200">
              <div className="font-bold flex items-center space-x-1.5"><AlertTriangleIcon className="w-4 h-4 text-amber-600 shrink-0" /><span>{L('TG > 500: ป้องกันตับอ่อนอักเสบ', 'TG > 500: prevent pancreatitis')}</span></div>
              <p>{fibrate
                ? `${L('เริ่ม fibrate ร่วมกับปรับพฤติกรรม', 'Start a fibrate with lifestyle change')}. ${fibrate}`
                : L('eGFR < 45, ฟอกไต หรือปลูกถ่ายไต: ไม่ควรใช้ fenofibrate; เมื่อให้ fibrate ไม่ได้ ใช้ omega-3 > 2 g/day', 'eGFR below 45, dialysis or transplant: do not use fenofibrate; when a fibrate cannot be given, use omega-3 over 2 g/day')}</p>
              <p className="font-semibold">{L('ไม่แนะนำ gemfibrozil ร่วมกับ statin; ไม่ใช้ cholestyramine เมื่อ TG > 500', 'Do not combine gemfibrozil with a statin; do not use cholestyramine when TG is over 500')}</p>
            </div>
          )}

          {plan.notes.length > 0 && (
            <ul className="list-disc pl-4 space-y-1 text-xs text-slate-700 dark:text-slate-300">
              {plan.notes.map((n, i) => <li key={i}>{isEn ? n.en : n.th}</li>)}
            </ul>
          )}

          {doses.map(d => {
            const drug = DLD_DRUGS.find(x => x.id === d.id);
            return (
              <div key={d.id} className="p-3 rounded-xl border border-slate-200 dark:border-slate-700 flex flex-wrap justify-between items-center gap-2" data-wizard-drug={d.id}>
                <div className="min-w-0 text-xs space-y-0.5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="font-bold text-sm text-slate-900 dark:text-white">{drug.name}</span>
                    <span className="font-bold text-teal-700 dark:text-teal-300">{d.lo === d.hi ? d.lo : `${d.lo}-${d.hi}`} mg/day</span>
                    <NlemTag drug={drug} lang={lang} />
                  </div>
                  {d.belowIntensity
                    ? <p className="text-rose-600 dark:text-rose-400">{L('ขนาดสูงสุดตามการทำงานของไตต่ำกว่า intensity ที่แนะนำ', 'Kidney maximum is below the recommended intensity')}</p>
                    : d.capped && <p className="text-amber-700 dark:text-amber-400">{L('จำกัดขนาดตามการทำงานของไต (ตาราง 2.3)', 'Dose limited for kidney function (table 2.3)')}</p>}
                </div>
                <button type="button" onClick={() => onOpenDrugDetail(d.id)} className="px-3 py-1.5 bg-teal-50 dark:bg-teal-950 text-teal-700 dark:text-teal-300 border border-teal-200 dark:border-teal-800 rounded-lg text-xs font-bold">
                  {L('ดูข้อมูลยา', 'View drug')}
                </button>
              </div>
            );
          })}

          {doses.length > 0 && (
            <div className="text-[11px] space-y-1 text-slate-500 dark:text-slate-400">
              {f.hivPi && <p className="font-semibold text-rose-600 dark:text-rose-400">{L('HIV protease inhibitor: ไม่ใช้ simvastatin; statin ตัวอื่นอาจต้องจำกัดขนาด ตรวจสอบกับยาต้านไวรัสที่ใช้', 'HIV protease inhibitor: do not use simvastatin; other statins may need dose limits, so check against the actual antiretroviral')}</p>}
              {f.kidney === '3b5' && intensity === 'high' && <p>{L('eGFR < 45: ระมัดระวังการใช้ high intensity statin', 'eGFR below 45: use high-intensity statins with caution')}</p>}
              <p>{L('ใช้ยาในบัญชียาหลักแห่งชาติเป็นอันดับแรก; ระมัดระวัง high intensity เมื่ออายุ > 75 ปี หรือเสี่ยงอันตรกิริยา', 'Prefer medicines on the national essential list; take care with high intensity over age 75 or with interacting drugs')}</p>
            </div>
          )}

          {plan.steps.length > 0 && (
            <div className="p-4 rounded-xl border border-purple-200 dark:border-purple-800/60 bg-purple-50/60 dark:bg-purple-950/30 text-xs">
              <div className="font-bold text-purple-900 dark:text-purple-200 mb-1">{L('ขั้นถัดไป', 'Next steps')}</div>
              <ol className="list-decimal pl-4 space-y-1 text-purple-800 dark:text-purple-300">
                {plan.steps.map((s, i) => <li key={i}>{isEn ? s.en : s.th}</li>)}
              </ol>
            </div>
          )}
          <div className="flex justify-between">{nav(L('ย้อนกลับ', 'Back'), 2)}{nav(L('เริ่มใหม่', 'Start over'), 1)}</div>
        </div>
      )}
    </div>
  );
}

// ==========================================
// STATIN INTERACTION TABLE
// ==========================================
const DDI_CELL = {
  X: ['Contra', 'ห้าม', 'bg-rose-600 text-white'],
  S: ['Stop', 'หยุด', 'bg-rose-600 text-white'],
  A: ['Avoid', 'เลี่ยง', 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'],
  M: ['Watch', 'ระวัง', 'bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300'],
  '-': ['—', '—', 'text-slate-400 dark:text-slate-600']
};
const ddiCell = (code, isEn) => {
  const known = DDI_CELL[code.replace('*', '')];
  const amber = 'bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-300';
  if (known) return [(isEn ? known[0] : known[1]) + (code.endsWith('*') ? '*' : ''), known[2]];
  if (code === 'low') return [isEn ? 'Lowest' : 'ต่ำสุด', amber];
  if (code === 'half') return ['½', amber];
  return ['≤' + code, amber];
};

function InteractionTable({ isEn }) {
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(null);
  const needle = q.trim().toLowerCase();
  const rows = DLD_DDI.filter(r => r[0].toLowerCase().includes(needle));
  return (
    <div className="bg-white dark:bg-slate-900 p-3 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-3 fluent-enter" data-ddi>
      <div>
        <h3 className="text-base font-bold text-rose-600 dark:text-rose-400 flex items-center gap-2">
          <AlertTriangleIcon className="w-5 h-5" />
          <span>{isEn ? 'Statin interactions' : 'ยาที่ตีกับ Statin'}</span>
        </h3>
        <p className="text-xs text-slate-500 mt-1">{isEn ? 'Numbers are the maximum dose in mg/day. Tap a drug for the reason.' : 'ตัวเลขคือขนาดสูงสุด mg/วัน แตะชื่อยาเพื่อดูเหตุผล'}</p>
      </div>
      <input type="search" value={q} onChange={e => setQ(e.target.value)}
        placeholder={isEn ? 'Search an interacting drug' : 'ค้นหายาที่ใช้ร่วม'} aria-label={isEn ? 'Search an interacting drug' : 'ค้นหายาที่ใช้ร่วม'}
        className="w-full h-9 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs focus:outline-hidden focus:ring-2 focus:ring-indigo-500" />
      <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
        <table className="w-full min-w-[420px] sm:min-w-[560px] text-[10px] sm:text-[11px] border-collapse">
          <thead className="bg-slate-50 dark:bg-slate-800/70">
            <tr>
              <th scope="col" className="sticky left-0 z-10 bg-slate-50 dark:bg-slate-800 text-left p-2 w-24 min-w-[6rem] sm:w-36 sm:min-w-[9rem]">{isEn ? 'With' : 'ใช้ร่วมกับ'}</th>
              {DLD_DDI_STATINS.map(([id, label]) => <th key={id} scope="col" title={id} className="px-0.5 py-1.5 sm:px-1.5 font-bold text-slate-600 dark:text-slate-300">{label}</th>)}
            </tr>
          </thead>
          <tbody>
            {rows.map(([name, cells, en, th]) => (
              <React.Fragment key={name}>
                <tr className="border-t border-slate-100 dark:border-slate-800" data-ddi-row>
                  <th scope="row" className="sticky left-0 z-10 bg-white dark:bg-slate-900 text-left p-0 align-middle">
                    <button type="button" onClick={() => setOpen(open === name ? null : name)} aria-expanded={open === name}
                      className="w-full text-left px-1.5 py-2 sm:p-2 font-bold text-slate-800 dark:text-slate-100 break-words cursor-pointer">{name}</button>
                  </th>
                  {cells.split(' ').map((code, i) => {
                    const [text, tone] = ddiCell(code, isEn);
                    return <td key={i} className="p-0.5 sm:p-1 text-center"><span className={'inline-block min-w-[2.1rem] sm:min-w-[2.5rem] px-0.5 sm:px-1 py-1 rounded-md font-bold whitespace-nowrap ' + tone}>{text}</span></td>;
                  })}
                </tr>
                {open === name && (
                  <tr className="bg-slate-50 dark:bg-slate-800/40">
                    <td colSpan={8} className="p-0"><p className="sticky left-0 max-w-[17rem] sm:max-w-2xl px-2 py-2 text-slate-600 dark:text-slate-300 leading-relaxed" data-ddi-note>{isEn ? en : th}</p></td>
                  </tr>
                )}
              </React.Fragment>
            ))}
            {!rows.length && <tr><td colSpan={8} className="p-3 text-slate-500">{isEn ? 'Not in this table. Check the drug label.' : 'ไม่มีในตารางนี้ โปรดตรวจฉลากยา'}</td></tr>}
          </tbody>
        </table>
      </div>
      <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
        {isEn ? 'Contra = contraindicated · Stop = hold the statin · Watch = weigh the risk and monitor · — = no limit found in these sources, not proof of safety. Not a complete list.'
          : 'ห้าม = ข้อห้ามใช้ · หยุด = หยุด statin ชั่วคราว · ระวัง = ชั่งความเสี่ยงและติดตาม · — = ไม่พบข้อจำกัดในแหล่งอ้างอิงนี้ ไม่ได้แปลว่าปลอดภัย และรายการไม่ครบทุกตัว'}
      </p>
      <p className="text-[10px] text-slate-400 dark:text-slate-500 leading-relaxed">
        {isEn ? 'Sources (checked 22-23 Dec 2026): ' : 'แหล่งอ้างอิง (ตรวจ 22-23 ธ.ค. 2569): '}
        <a className="underline" href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11650434/" target="_blank" rel="noreferrer">RCPT CPG 2024</a>{' · '}
        <a className="underline" href="https://open.fda.gov/apis/drug/label/" target="_blank" rel="noreferrer">US FDA labels</a>{' · '}
        <a className="underline" href="https://www.gov.uk/drug-safety-update/systemic-fusidic-acid-and-interaction-with-statins" target="_blank" rel="noreferrer">MHRA (fusidic acid)</a>
      </p>
    </div>
  );
}

// ==========================================
// LIFESTYLE (LSM) GUIDE
// ==========================================
const LSM_GUIDES = [
  { id: 'th', label: 'Thai CPG 2024', groups: () => DLD_LSM,
    note: ['For every patient at every stage, both before drugs and alongside them.', 'ใช้กับผู้ป่วยทุกคนในทุกระยะ ทั้งก่อนใช้ยาและร่วมกับยา'],
    key: ['++ strongly recommended · + recommended · then class of recommendation · level of evidence.', '++ แนะนำอย่างยิ่ง · + แนะนำ · ตามด้วยระดับคำแนะนำ · คุณภาพหลักฐาน'],
    links: [['RCPT CPG 2024', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11650434/']] },
  { id: 'esc', label: 'ESC/EAS 2019 + 2025', groups: () => DLD_LSM_ESC,
    note: ['Size of the effect of each change on blood lipids, with the 2025 focused update on supplements.', 'ขนาดผลของแต่ละวิธีต่อไขมันในเลือด พร้อมการปรับปรุงปี 2025 เรื่องอาหารเสริม'],
    key: ['+++ more than 10% · ++ 5-10% · + under 5% change · A or B = level of evidence · III = not recommended.', '+++ เปลี่ยนมากกว่า 10% · ++ 5-10% · + น้อยกว่า 5% · A/B = คุณภาพหลักฐาน · III = ไม่แนะนำ'],
    links: [['ESC/EAS 2019', 'https://doi.org/10.1093/eurheartj/ehz455'], ['2025 focused update', 'https://doi.org/10.1093/eurheartj/ehaf190']] },
  { id: 'acc', label: 'ACC/AHA 2026', groups: () => DLD_LSM_ACC,
    note: ['Lifestyle is the foundation and goes with drug treatment.', 'การปรับพฤติกรรมเป็นพื้นฐาน และทำควบคู่กับยา'],
    key: ['Class of recommendation · level of evidence. 1 = recommended.', 'ระดับคำแนะนำ · คุณภาพหลักฐาน; 1 = แนะนำ'],
    links: [['ACC/AHA 2026', 'https://doi.org/10.1016/j.jacc.2025.11.016']] }
];

function LifestyleCompare({ isEn }) {
  const l = isEn ? 0 : 1;
  return (
    <div className="space-y-2" data-lsm-compare>
      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{isEn ? 'The three guidelines side by side. Badges follow each guideline’s own system (see its tab).' : 'เปรียบเทียบสามแนวทาง สัญลักษณ์เป็นของแต่ละแนวทาง (ดูในแท็บของแนวทางนั้น)'}</p>
      <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
        <table className="w-full min-w-[560px] table-fixed text-[11px] border-collapse">
          <thead className="bg-slate-50 dark:bg-slate-800/70">
            <tr>
              <th scope="col" className="sticky left-0 z-10 bg-slate-50 dark:bg-slate-800 text-left p-2 w-24">{isEn ? 'Topic' : 'หัวข้อ'}</th>
              {['Thai CPG 2024', 'ESC/EAS 2019 + 2025', 'ACC/AHA 2026'].map(h => <th key={h} scope="col" className="text-left p-2 font-bold text-slate-700 dark:text-slate-200">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {DLD_LSM_COMPARE.map(([en, th, ...cells]) => (
              <tr key={en} className="border-t border-slate-100 dark:border-slate-800 align-top">
                <th scope="row" className="sticky left-0 z-10 bg-white dark:bg-slate-900 text-left p-2 font-bold text-slate-800 dark:text-slate-100 break-words">{isEn ? en : th}</th>
                {cells.map((c, i) => (
                  <td key={i} className="p-2 text-slate-600 dark:text-slate-300 leading-relaxed break-words">
                    {c ? <>{c[l]}{c[2] && <span className="block w-fit mt-1 text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800">{c[2]}</span>}</> : <span className="text-slate-400 dark:text-slate-600">—</span>}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">{isEn ? '— = not stated in the sections summarised here.' : '— = ไม่ได้ระบุในส่วนที่สรุปไว้ที่นี่'}</p>
    </div>
  );
}

function LifestyleGuide({ isEn }) {
  const [tab, setTab] = useState('th');
  const guide = LSM_GUIDES.find(g => g.id === tab); // undefined on the compare tab
  const l = isEn ? 0 : 1;
  return (
    <div className="max-w-4xl mx-auto space-y-3" data-lsm>
      <div role="tablist" className="flex flex-wrap gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800">
        {[...LSM_GUIDES, { id: 'compare', label: isEn ? 'Compare' : 'เปรียบเทียบ' }].map(g => (
          <button key={g.id} type="button" role="tab" aria-selected={tab === g.id} onClick={() => setTab(g.id)} data-lsm-tab={g.id}
            className={'flex-1 px-2 py-1.5 rounded-lg text-[11px] sm:text-xs font-bold whitespace-nowrap cursor-pointer ' + (tab === g.id ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-2xs' : 'text-slate-500 dark:text-slate-400')}>{g.label}</button>
        ))}
      </div>
      {!guide ? <LifestyleCompare isEn={isEn} /> : <>
      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{guide.note[l]}</p>
      {guide.groups().map(g => (
        <section key={tab + g.id} className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden fluent-enter">
          <h4 className={'px-3 py-2 text-xs font-extrabold ' + LSM_TONE[g.id]}>{isEn ? g.en : g.th}</h4>
          <ul>
            {g.items.map(([en, th, a, cls, level]) => {
              const badge = cls ? a + ' ' + cls + '·' + level : a;
              return (
                <li key={en} className="flex items-start justify-between gap-3 px-3 py-2 border-t border-slate-100 dark:border-slate-800 text-xs">
                  <span className="min-w-0 text-slate-700 dark:text-slate-200 leading-relaxed">{isEn ? en : th}</span>
                  {badge && <span className="shrink-0 text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-right">{badge}</span>}
                </li>
              );
            })}
          </ul>
        </section>
      ))}
      <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
        {guide.key[l]} {isEn ? 'Source: ' : 'แหล่งอ้างอิง: '}
        {guide.links.map(([label, url], n) => <React.Fragment key={url}>{n > 0 && ' · '}<a className="underline" href={url} target="_blank" rel="noreferrer">{label}</a></React.Fragment>)}
      </p>
      </>}
    </div>
  );
}
const LSM_TONE = {
  diet: 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300',
  ldl: 'bg-cyan-50 text-cyan-800 dark:bg-cyan-950/50 dark:text-cyan-300',
  tg: 'bg-amber-50 text-amber-800 dark:bg-amber-950/50 dark:text-amber-300',
  act: 'bg-violet-50 text-violet-800 dark:bg-violet-950/50 dark:text-violet-300',
  hdl: 'bg-sky-50 text-sky-800 dark:bg-sky-950/50 dark:text-sky-300',
  supp: 'bg-rose-50 text-rose-800 dark:bg-rose-950/50 dark:text-rose-300'
};

// ==========================================
// TAB 4: FOLLOW-UP & SAMS GUIDE
// ==========================================
function FollowupMonitoringTab({ lang = 'th', t = DLD_TRANSLATIONS.th }) {
  const isEn = lang === 'en';
  const guide = isEn ? (typeof FOLLOWUP_GUIDE_EN !== 'undefined' ? FOLLOWUP_GUIDE_EN : FOLLOWUP_GUIDE) : FOLLOWUP_GUIDE;
  const [activeSection, setActiveSection] = useState('sams'); // 'sams' | 'timeline' | 'escalation' | 'interactions'

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      {/* Tab Switcher */}
      <div className="flex flex-wrap gap-1.5 bg-white dark:bg-slate-900 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
        {[
          { id: 'sams', label: isEn ? 'SAMS Protocol' : 'จัดการปวดกล้ามเนื้อ (SAMS)', icon: ShieldAlertIcon },
          { id: 'timeline', label: isEn ? 'Monitoring Timeline' : 'ตารางนัดติดตามผล (Timeline)', icon: ActivityIcon },
          { id: 'escalation', label: isEn ? 'Treatment Escalation (Rule of 6%)' : 'เมื่อ LDL ไม่ถึงเป้า (Rule of 6%)', icon: ArrowUpDownIcon },
          { id: 'interactions', label: isEn ? 'Drug-Drug Interactions' : 'ข้อห้ามยาตีกัน (Drug Interactions)', icon: AlertTriangleIcon }
        ].map(item => {
          const Icon = item.icon;
          const active = activeSection === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`flex items-center space-x-2 py-2 px-3 sm:px-4 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                active
                  ? 'bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300 border border-teal-200 dark:border-teal-900'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* SECTION 1: SAMS PROTOCOL */}
      {activeSection === 'sams' && (
        <div className="bg-white dark:bg-slate-900 p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-5 fluent-enter">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center space-x-2">
              <ShieldAlertIcon className="w-5 h-5 text-amber-500" />
              <span>{guide.sams.title}</span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
              {guide.sams.definition}
            </p>
          </div>

          <div className="space-y-4">
            {guide.sams.steps.map((st, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/80 text-xs">
                <h4 className="font-bold text-slate-900 dark:text-white text-sm mb-2">{st.name}</h4>
                {Array.isArray(st.details) ? (
                  <ul className="space-y-1.5 list-disc list-inside text-slate-600 dark:text-slate-300">
                    {st.details.map((d, i) => (
                      <li key={i} className="leading-relaxed">{d}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{st.details}</p>
                )}
              </div>
            ))}
          </div>

          {/* Liver Safety Box */}
          <div className="p-4 rounded-xl bg-teal-50/60 dark:bg-teal-950/30 border border-teal-200 dark:border-teal-800 text-xs space-y-2">
            <h4 className="font-bold text-teal-900 dark:text-teal-200 text-sm">
              {isEn ? "Hepatic Safety Monitoring (ALT > 3x ULN)" : "การติดตามความปลอดภัยต่อตับ (Liver Safety & ALT > 3x ULN)"}
            </h4>
            <ul className="space-y-1 text-slate-700 dark:text-slate-300 list-disc list-inside">
              {guide.liverSafety.criteria.map((c, i) => (
                <li key={i} className="leading-relaxed">{c}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* SECTION 2: TIMELINE */}
      {activeSection === 'timeline' && (
        <div className="bg-white dark:bg-slate-900 p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-5 fluent-enter">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center space-x-2">
              <ActivityIcon className="w-5 h-5 text-teal-600" />
              <span>{isEn ? "Monitoring Timeline & Laboratory Schedule" : "ตารางนัดติดตามผลและตรวจทางห้องปฏิบัติการ"}</span>
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              {isEn ? "Lipid and safety monitoring schedule per Thai Atherosclerosis Society guidelines" : "แนวทางติดตามระดับไขมันและความปลอดภัยตามคำแนะนำของสมาคมหลอดเลือดแดงแห่งประเทศไทย"}
            </p>
          </div>

          <div className="space-y-4">
            {guide.timeline.map((t, idx) => (
              <div key={idx} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 text-xs space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm text-teal-700 dark:text-teal-400">{t.period}</span>
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300">
                    {t.title}
                  </span>
                </div>
                <ul className="space-y-1.5 list-disc list-inside text-slate-600 dark:text-slate-300 pt-1">
                  {t.tasks.map((task, i) => (
                    <li key={i} className="leading-relaxed">{task}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION 3: ESCALATION & RULE OF 6% */}
      {activeSection === 'escalation' && (
        <div className="bg-white dark:bg-slate-900 p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-5 fluent-enter">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center space-x-2">
              <ArrowUpDownIcon className="w-5 h-5 text-teal-600" />
              <span>{guide.notAtGoal.title}</span>
            </h3>
            <div className="mt-2 p-3 bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 rounded-xl text-xs text-amber-900 dark:text-amber-200 leading-relaxed font-medium">
              💡 {guide.notAtGoal.ruleOf6}
            </div>
          </div>

          <div className="space-y-3">
            {guide.notAtGoal.steps.map(s => (
              <div key={s.step} className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/40 text-xs space-y-1">
                <div className="font-bold text-slate-900 dark:text-white text-sm">
                  {isEn ? `Step ${s.step}: ${s.title}` : `ขั้นที่ ${s.step}: ${s.title}`}
                </div>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-4">
            <div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">{isEn ? 'RCPT 2024 recommendations' : 'ข้อแนะนำแนวทาง RCPT 2024'}</h4>
              <p className="text-[11px] text-slate-500 mt-0.5">
                {isEn ? '++ strongly recommend, + recommend, - not recommend, -- strongly not recommend · Class I-III · Evidence level A-C' : '++ แนะนำอย่างยิ่ง, + แนะนำ, - ไม่แนะนำ, -- ไม่แนะนำอย่างยิ่ง · Class I-III · Evidence level A-C'}
              </p>
            </div>
            {RCPT_RECS.map(g => (
              <div key={g.id} className="space-y-1.5">
                <div className="text-xs font-bold text-teal-700 dark:text-teal-300">{isEn ? g.titleEn : g.titleTh}</div>
                {g.items.map((it, i) => (
                  <div key={i} className="flex items-start gap-2 p-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/40 text-xs">
                    <span className={`shrink-0 text-[10px] font-bold px-1.5 py-0.5 rounded border whitespace-nowrap ${it.s.startsWith('-') ? 'bg-rose-100 text-rose-800 border-rose-200 dark:bg-rose-950 dark:text-rose-300 dark:border-rose-900' : 'bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-950 dark:text-emerald-300 dark:border-emerald-900'}`}>
                      {it.s} · {it.c} · {it.l}
                    </span>
                    <span className="text-slate-700 dark:text-slate-300 leading-relaxed">{isEn ? it.en : it.th}{it.note && <span className="block text-slate-500 dark:text-slate-400">{isEn ? it.note.en : it.note.th}</span>}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION 4: DRUG INTERACTIONS */}
      {activeSection === 'interactions' && <InteractionTable isEn={isEn} />}
    </div>
  );
}

// ==========================================
// MODAL: LEGEND & CLINICAL KEY (Matching Bronchodilator)
// ==========================================
function LegendModal({ t, lang = 'th', onClose }) {
  const isTh = lang === 'th';
  const section = (title, children) => (
    <section className="bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-800 p-3 sm:p-4">
      <h4 className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">{title}</h4>
      <div className="flex flex-col space-y-1.5">{children}</div>
    </section>
  );

  const row = (badge, text) => (
    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 py-1 border-b border-slate-200/60 dark:border-slate-700/60 last:border-b-0 text-xs min-w-0">
      <span className="shrink-0 inline-flex items-center min-w-[50px]">{badge}</span>
      <span className="text-slate-600 dark:text-slate-300 font-medium leading-snug break-words min-w-0 flex-1">{text}</span>
    </div>
  );

  return (
    <div
      className="fixed inset-0 bg-slate-900/70 backdrop-blur-xs z-50 flex items-center justify-center p-2 sm:p-4 print:hidden animate-in fade-in"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      data-legend-modal
    >
      <div className="bg-white dark:bg-slate-900 w-full max-w-xl rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col max-h-[92vh] overflow-hidden" role="dialog" aria-modal="true">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 shrink-0">
          <div className="min-w-0">
            <h3 className="text-base sm:text-lg font-extrabold text-slate-800 dark:text-white leading-tight flex items-center gap-2">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-indigo-600 dark:text-indigo-400" aria-hidden="true">
                <circle cx="12" cy="12" r="9.5" />
                <path d="M9.3 9.2a2.8 2.8 0 1 1 4 2.6c-.8.5-1.3 1-1.3 2" />
                <path d="M12 17.2h.01" />
              </svg>
              <span>{t.legendTitle}</span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{t.legendSub}</p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors shrink-0"
            aria-label="Close"
          >
            <XIcon className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-3 sm:p-5 flex-grow overflow-y-auto space-y-3.5 bg-white dark:bg-slate-900 text-xs">
          {section(isTh ? 'โรคไตบนการ์ดยา' : 'Kidney notes on drug cards',
            <p className="text-slate-600 dark:text-slate-300 font-medium leading-snug">{isTh ? 'การ์ดที่ไม่มีกล่องเตือนเรื่องไต หมายถึงไม่ต้องปรับขนาดยาในโรคไต' : 'A card with no kidney warning box means no renal dose adjustment is needed.'}</p>
          )}

          {section(isTh ? 'ราคา' : 'Cost', <>
            {[1, 2, 3, 4].map(n => (
              <React.Fragment key={n}>{row(<span className="font-extrabold text-emerald-600 dark:text-emerald-400">{(isTh ? '฿' : '$').repeat(n)}</span>, (isTh ? ['ถูกที่สุด', 'ปานกลาง', 'สูง', 'สูงมาก'] : ['Lowest', 'Moderate', 'High', 'Very high'])[n - 1])}</React.Fragment>
            ))}
            <p className="text-slate-500 dark:text-slate-400 leading-snug pt-1">{isTh ? 'ราคาเปรียบเทียบต่อเดือน จากราคากลางยา กระทรวงสาธารณสุข (25 ส.ค. 2568) คิดที่ขนาดยาปกติที่ถูกที่สุด ราคาจริงต่างกันในแต่ละโรงพยาบาล N/A = ไม่มีราคากลาง' : 'Relative cost per month from the Thai national reference price (25 Aug 2025), at the cheapest usual regimen. Hospital prices differ. N/A = no reference price.'}</p>
          </>)}

          {/* Regulatory Approval Section */}
          {section(t.legendReg, <>
            {row(
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-900 whitespace-nowrap">TH</span>,
              t.legendRegNow
            )}
            {row(
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 border border-amber-200 dark:border-amber-900 whitespace-nowrap">TH †</span>,
              t.legendRegPast
            )}
            {row(
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-600 whitespace-nowrap">TH ⊘</span>,
              t.legendRegNever
            )}
            {row(
              <div className="flex gap-1 flex-wrap">
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-900">TH</span>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300 border border-blue-200 dark:border-blue-900">US</span>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 border border-rose-200 dark:border-rose-900">UK</span>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 border border-amber-200 dark:border-amber-900">EU</span>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-violet-100 text-violet-800 dark:bg-violet-950 dark:text-violet-300 border border-violet-200 dark:border-violet-900">JP</span>
              </div>,
              isTh ? '5 หน่วยงานกำกับดูแลหลัก: อย. ไทย, US FDA, UK MHRA, EU EMA, Japan PMDA' : '5 Major Regulatory Agencies: Thai FDA, US FDA, UK MHRA, EU EMA, Japan PMDA'
            )}
          </>)}

          {/* Statin Intensity Section */}
          {section(t.legendIntensity, <>
            {row(
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 border border-rose-200 dark:border-rose-900 whitespace-nowrap shadow-2xs">High (≥50%)</span>,
              t.legendIntensityHigh
            )}
            {row(
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 border border-amber-200 dark:border-amber-900 whitespace-nowrap shadow-2xs">Mod (30-49%)</span>,
              t.legendIntensityMod
            )}
            {row(
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-900 whitespace-nowrap shadow-2xs">Low (&lt;30%)</span>,
              t.legendIntensityLow
            )}
          </>)}

          {/* NLEM Section */}
          {section(t.legendNlem, <>
            {row(
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-950 dark:text-emerald-300 dark:border-emerald-800 whitespace-nowrap">บัญชี ก</span>,
              t.legendNlemA
            )}
            {row(
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-blue-50 text-blue-700 border border-blue-200 dark:bg-blue-950 dark:text-blue-300 dark:border-blue-800 whitespace-nowrap">บัญชี ค / จ2</span>,
              t.legendNlemC
            )}
            {row(
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-slate-100 text-slate-500 border border-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700 whitespace-nowrap">ยานอกบัญชี</span>,
              t.legendNlemNon
            )}
          </>)}

          {/* Renal Safety Section */}
          {section(t.legendRenal, <>
            {row(
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 whitespace-nowrap">ไม่ต้องปรับ</span>,
              t.legendRenalSafe
            )}
            {row(
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-200 dark:border-amber-800 whitespace-nowrap">ปรับลดขนาด</span>,
              t.legendRenalCaution
            )}
            {row(
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300 border border-rose-200 dark:border-rose-800 whitespace-nowrap">ห้ามใช้</span>,
              t.legendRenalDanger
            )}
          </>)}
        </div>

        {/* Footer */}
        <div className="p-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-slate-800 dark:bg-slate-700 hover:bg-slate-700 dark:hover:bg-slate-600 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer"
          >
            {t.close || 'ปิด'}
          </button>
        </div>
      </div>
    </div>
  );
}

// MODAL 1: SIDE-BY-SIDE DRUG COMPARE MODAL
// ==========================================
function DrugCompareModal({ compareList, onClose, onRemove, onClear, onOpenDetail, lang = 'th', t = DLD_TRANSLATIONS.th }) {
  const isEn = lang === 'en';
  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in">
      <div className="bg-white dark:bg-slate-900 w-full max-w-6xl h-[92vh] rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden">
        {/* Modal Header */}
        <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3 shrink-0">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center space-x-2">
              <CompareIcon className="w-5 h-5 text-indigo-600" />
              <span>{isEn ? `Side-by-Side Drug Comparison (${compareList.length} items)` : `ตารางเปรียบเทียบยาแบบ Side-by-Side (${compareList.length} รายการ)`}</span>
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              {isEn ? "Compare lipid-lowering efficacy, mechanism, renal dosing, and clinical pearls" : "เปรียบเทียบประสิทธิภาพ ผลลดไขมัน กลไก การขับทางไต และข้อควรระวัง"}
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={onClear}
              className="text-xs text-rose-600 hover:underline font-semibold px-2 py-1"
            >
              {isEn ? "Clear All" : "ล้างทั้งหมด"}
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <XIcon className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body: Scrollable Comparison Grid */}
        <div className="flex-1 overflow-auto p-4 sm:p-6 text-xs">
          <div className="min-w-[600px] grid grid-cols-1 divide-y divide-slate-100 dark:divide-slate-800">
            {/* Row 0: Country Availability & Regulatory Status */}
            <div className="py-2.5">
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1.5">
                {t.countriesLabel || 'Countries Availability'} (TH, US, UK, EU, JP)
              </div>
              <div className={`grid gap-4 ${compareList.length === 2 ? 'grid-cols-2' : compareList.length === 3 ? 'grid-cols-3' : 'grid-cols-4'}`}>
                {compareList.map(drug => (
                  <div key={drug.id} className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
                    <CountryLines drug={drug} t={t} lang={lang} showAll={true} />
                    <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-1 truncate">
                      {trEn(DLD_REG_STATUS[drug.id]?.us?.fda || '', lang)}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Row 1: Drug Headers */}
            <div className={`grid gap-4 pb-4 ${compareList.length === 2 ? 'grid-cols-2' : compareList.length === 3 ? 'grid-cols-3' : 'grid-cols-4'}`}>
              {compareList.map(drug => (
                <div key={drug.id} className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 relative flex flex-col justify-between">
                  <div>
                    <button
                      onClick={() => onRemove(drug)}
                      className="absolute top-2 right-2 text-slate-400 hover:text-rose-500"
                      title={isEn ? "Remove" : "นำออก"}
                    >
                      <XIcon className="w-4 h-4" />
                    </button>
                    <span className="text-[10px] font-bold text-teal-600 dark:text-teal-400 uppercase tracking-wider block">
                      {drug.className}
                    </span>
                    <div className="mt-1.5 mb-1">
                      <div className="p-1.5 rounded-xl bg-white dark:bg-slate-700/80 border border-slate-200 dark:border-slate-600 inline-block shadow-2xs">
                        <DrugPicture drug={drug} className="w-10 h-10" />
                      </div>
                    </div>
                    <h4 className="text-base font-bold text-slate-900 dark:text-white mt-0.5">
                      {drug.name}
                    </h4>
                    <p className="text-[11px] text-slate-500 mb-2 truncate">
                      {drug.genericName}
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {drug.brandNames.map(b => (
                        <span key={b} className="text-[9px] px-1 py-0.5 rounded bg-white dark:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-600">
                          {b}
                        </span>
                      ))}
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      onClose();
                      onOpenDetail(drug);
                    }}
                    className="mt-3 text-teal-600 dark:text-teal-400 hover:underline font-bold text-[11px] text-left"
                  >
                    {isEn ? "Full Details →" : "ดูข้อมูลฉบับเต็ม →"}
                  </button>
                </div>
              ))}
            </div>

            {/* Row 2: Statin Intensity & NLEM */}
            <div className={`grid gap-4 py-3 ${compareList.length === 2 ? 'grid-cols-2' : compareList.length === 3 ? 'grid-cols-3' : 'grid-cols-4'}`}>
              {compareList.map(drug => (
                <div key={drug.id}>
                  <span className="text-[10px] text-slate-400 uppercase font-bold block mb-1">{isEn ? "Intensity & NLEM" : "ระดับความแรง & สิทธิ์"}</span>
                  <div className="font-bold text-slate-800 dark:text-slate-200">{drug.intensityLabel && drug.intensityLabel.includes('Withdrawn') && isEn ? 'Withdrawn Drug (Worldwide Aug 2001)' : drug.intensityLabel}</div>
                  <div className="text-[11px] text-blue-600 dark:text-blue-400 font-semibold">{formatNlemFull(drug, lang)}</div>
                </div>
              ))}
            </div>

            {/* Row 3: Daily Dose Range & Intensity Breakdown */}
            <div className={`grid gap-4 py-3 ${compareList.length === 2 ? 'grid-cols-2' : compareList.length === 3 ? 'grid-cols-3' : 'grid-cols-4'}`}>
              {compareList.map(drug => (
                <div key={drug.id}>
                  <span className="text-[10px] text-slate-400 uppercase font-bold block mb-1">{isEn ? "Dosage & Intensity" : "ขนาดยา & ระดับความแรง"}</span>
                  {drug.intensityDosing ? (
                    <div className="space-y-1 mb-1">
                      {drug.intensityDosing.high && (
                        <div className="text-[11px]">
                          <span className="font-bold text-rose-700 dark:text-rose-400">High: </span>
                          <span className="font-semibold text-slate-900 dark:text-white">{formatDose(drug.intensityDosing.$1, lang)}</span>
                        </div>
                      )}
                      {drug.intensityDosing.moderate && (
                        <div className="text-[11px]">
                          <span className="font-bold text-amber-700 dark:text-amber-400">Mod: </span>
                          <span className="font-semibold text-slate-900 dark:text-white">{formatDose(drug.intensityDosing.$1, lang)}</span>
                        </div>
                      )}
                      {drug.intensityDosing.low && (
                        <div className="text-[11px]">
                          <span className="font-bold text-emerald-700 dark:text-emerald-400">Low: </span>
                          <span className="font-semibold text-slate-900 dark:text-white">{formatDose(drug.intensityDosing.$1, lang)}</span>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="font-bold text-slate-900 dark:text-white mb-1">{formatDose(drug.nonStatinDose || drug.doseRange, lang)}</div>
                  )}
                  <div className="text-[11px] text-slate-500">{isEn ? 'Max: ' : 'สูงสุด: '}{formatDose(drug.maxDose, lang)}</div>                  <div className="text-[10px] text-slate-400 mt-0.5">{isEn ? 'Timing: ' : 'เวลาทาน: '}{formatTiming(drug.timing, lang)}</div>
                </div>
              ))}
            </div>

            {/* Row 4: Lipid Effects */}
            <div className={`grid gap-4 py-3 ${compareList.length === 2 ? 'grid-cols-2' : compareList.length === 3 ? 'grid-cols-3' : 'grid-cols-4'}`}>
              {compareList.map(drug => (
                <div key={drug.id}>
                  <span className="text-[10px] text-slate-400 uppercase font-bold block mb-1">{isEn ? "Lipid Efficacy" : "ผลต่อระดับไขมัน"}</span>
                  <div className="font-black text-teal-600 dark:text-teal-400 text-sm">LDL: {formatLdlEffect(drug.ldlEffect, lang)}</div>
                  <div className="text-[11px] text-slate-600 dark:text-slate-400">TG: {formatLdlEffect(drug.tgEffect, lang)}</div>
                  <div className="text-[11px] text-slate-600 dark:text-slate-400">HDL: {formatLdlEffect(drug.hdlEffect, lang)}</div>
                </div>
              ))}
            </div>

            {/* Row 5: Renal Safety & Adjustments */}
            <div className={`grid gap-4 py-3 ${compareList.length === 2 ? 'grid-cols-2' : compareList.length === 3 ? 'grid-cols-3' : 'grid-cols-4'}`}>
              {compareList.map(drug => (
                <div key={drug.id}>
                  <span className="text-[10px] text-slate-400 uppercase font-bold block mb-1">{isEn ? "Renal Safety & Dosing" : "การปรับขนาดยาในโรคไต"}</span>
                  <div className={`font-semibold ${drug.renalSafety === 'safe' ? 'text-emerald-700 dark:text-emerald-400' : drug.renalSafety === 'danger' ? 'text-rose-600' : 'text-amber-700 dark:text-amber-400'}`}>
                    {formatRenalDosing(drug.renalDosing, lang)}
                  </div>
                </div>
              ))}
            </div>

            {/* Row 6: Metabolism & Major Drug Interactions */}
            <div className={`grid gap-4 py-3 ${compareList.length === 2 ? 'grid-cols-2' : compareList.length === 3 ? 'grid-cols-3' : 'grid-cols-4'}`}>
              {compareList.map(drug => (
                <div key={drug.id}>
                  <span className="text-[10px] text-slate-400 uppercase font-bold block mb-1">{isEn ? "Metabolism & Interactions" : "เมแทบอลิซึม & ยาตีกัน"}</span>
                  <div className="font-medium text-slate-700 dark:text-slate-300 mb-1">{trEn(drug.cypMetabolism, lang)}</div>
                  <ul className="text-[11px] text-slate-500 dark:text-slate-400 list-disc list-inside space-y-0.5">
                    {drug.drugInteractions.slice(0, 2).map((inter, i) => (
                      <li key={i} className="truncate">{inter}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Row 7: Clinical Pearls */}
            <div className={`grid gap-4 py-3 ${compareList.length === 2 ? 'grid-cols-2' : compareList.length === 3 ? 'grid-cols-3' : 'grid-cols-4'}`}>
              {compareList.map(drug => (
                <div key={drug.id}>
                  <span className="text-[10px] text-slate-400 uppercase font-bold block mb-1">{isEn ? "Clinical Pearls" : "จุดเด่นทางคลินิก (Clinical Pearls)"}</span>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-800/40 p-2.5 rounded-xl border border-slate-100 dark:border-slate-800">
                    💡 {formatPearls(drug, lang)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// MODAL 2: FULL DRUG DETAIL MODAL
// ==========================================
function DrugDetailModal({ drug, onClose, isComparing, onToggleCompare, lang = 'th', t = DLD_TRANSLATIONS.th }) {
  const [modalTab, setModalTab] = useState('overview'); // 'overview' | 'regulatory' | 'dosing' | 'safety' | 'monitoring'

  const tabList = [
    { id: 'overview', label: lang === 'en' ? 'Overview & Efficacy' : 'ภาพรวม & ผลต่อไขมัน' },
    { id: 'regulatory', label: lang === 'en' ? 'FDA & Global Approvals' : 'อย. & สากล (FDA & Global)' },
    { id: 'dosing', label: lang === 'en' ? 'Dosing & Renal' : 'ขนาดยา & ปรับตามไต' },
    { id: 'safety', label: lang === 'en' ? 'Interactions & Safety' : 'ยาตีกัน & ผลข้างเคียง' },
    { id: 'monitoring', label: lang === 'en' ? 'Monitoring & Pearls' : 'การติดตาม & ไขข้อสงสัย' }
  ];

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in">
      <div className="bg-white dark:bg-slate-900 w-full max-w-3xl h-[92vh] rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 flex items-start justify-between gap-3 shrink-0">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300 max-w-full break-words">
                {drug.className}
              </span>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border max-w-full break-words ${
                drug.nlem === 'ก' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                drug.nlem === 'ค' || drug.nlem === 'จ2' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                'bg-slate-100 text-slate-600 border-slate-200'
              }`}>
                {formatNlemFull(drug, lang)}
              </span>
            </div>
            <div className="flex items-center gap-3.5 mt-1.5">
              <div className="p-2 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-2xs shrink-0">
                <DrugPicture drug={drug} className="w-12 h-12 sm:w-14 sm:h-14" />
              </div>
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-tight">
                  {drug.name}
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                  {drug.genericName}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5 mt-1.5">
              <span className="text-xs text-slate-400 font-medium">{lang === 'en' ? 'Thai Brands:' : 'ชื่อการค้าในไทย:'}</span>
              {drug.brandNames.map(b => (
                <span key={b} className="text-xs font-semibold px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-md">
                  {b}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-2 mt-2">
              <span className="text-xs text-slate-400 font-medium whitespace-nowrap">{t.countriesLabel || 'FDA'}:</span>
              <CountryLines drug={drug} t={t} lang={lang} showAll={true} />
            </div>
          </div>

          <div className="flex items-center space-x-2 shrink-0">
            <button
              onClick={onToggleCompare}
              className={`px-3 py-1.5 rounded-xl border text-xs font-bold flex items-center space-x-1 transition-colors ${
                isComparing
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-indigo-400'
              }`}
            >
              {isComparing ? <CheckIcon className="w-3.5 h-3.5" /> : <CompareIcon className="w-3.5 h-3.5" />}
              <span>{isComparing ? (lang === "en" ? "Selected" : "อยู่ในรายการเทียบ") : (lang === "en" ? "Compare" : "เลือกเปรียบเทียบ")}</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg"
            >
              <XIcon className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Navigation Tabs */}
        <div className="flex flex-wrap gap-x-3 px-4 sm:px-5 pt-2 border-b border-slate-100 dark:border-slate-800 text-xs font-semibold">
          {tabList.map(tabItem => (
            <button
              key={tabItem.id}
              onClick={() => setModalTab(tabItem.id)}
              className={`pb-2.5 px-2 border-b-2 transition-all whitespace-nowrap cursor-pointer ${
                modalTab === tabItem.id
                  ? 'border-teal-600 text-teal-600 dark:text-teal-400 font-bold'
                  : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              {tabItem.label}
            </button>
          ))}
        </div>

        {/* Modal Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 text-xs space-y-4">
          {modalTab === 'overview' && (
            <div className="space-y-4 fluent-enter">
              {/* Stat Cards */}
              <div className="grid grid-cols-3 gap-3">
                <div className="p-3 bg-teal-50 dark:bg-teal-950/40 rounded-xl border border-teal-200 dark:border-teal-800/80 text-center">
                  <span className="text-[10px] text-teal-600 font-bold uppercase block">{lang === "en" ? "LDL Reduction" : "ลด LDL-C"}</span>
                  <span className="text-lg font-black text-teal-700 dark:text-teal-300">{formatLdlEffect(drug.ldlEffect, lang)}</span>
                </div>
                <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700 text-center">
                  <span className="text-[10px] text-slate-400 font-bold uppercase block">{lang === "en" ? "TG Reduction" : "ลด Triglycerides"}</span>
                  <span className="text-lg font-bold text-slate-800 dark:text-slate-200">{formatLdlEffect(drug.tgEffect, lang)}</span>
                </div>
                <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700 text-center">
                  <span className="text-[10px] text-slate-400 font-bold uppercase block">{lang === "en" ? "HDL Increase" : "เพิ่ม HDL-C"}</span>
                  <span className="text-lg font-bold text-slate-800 dark:text-slate-200">{formatLdlEffect(drug.hdlEffect, lang)}</span>
                </div>
              </div>

              {/* NLEM details */}
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-1">
                <span className="font-bold text-slate-900 dark:text-white block">{lang === 'en' ? 'National List of Essential Medicines (Thailand NLEM Note)' : 'ข้อบ่งชี้ตามบัญชียาหลักแห่งชาติ (NLEM Note)'}</span>                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{formatNlemNote(drug, lang)}</p>
              </div>

              {/* Pearls Box */}
              <div className="p-4 rounded-xl bg-amber-50/70 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/80 text-amber-900 dark:text-amber-200 leading-relaxed">
                <span className="font-bold block mb-1">💡 {lang === 'en' ? 'Clinical Pearls:' : 'ข้อคิดสำคัญทางคลินิก (Clinical Pearls):'}</span>                {formatPearls(drug, lang)}
              </div>

              {/* International Approval Summary Banner */}
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 flex flex-wrap items-center justify-between gap-2.5">
                <div>
                  <span className="font-bold text-slate-900 dark:text-white block text-xs">
                    {t.fdaStatusTitle || 'สถานะการรับรองจาก อย. ทั่วโลก (FDA & Global Approvals)'}
                  </span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">
                    {DLD_REG_STATUS[drug.id]?.us?.fda ? `US FDA: ${trEn(DLD_REG_STATUS[drug.id].us.fda, lang)} (${DLD_REG_STATUS[drug.id].us.date || ''})` : (lang === 'en' ? '5 major jurisdictions' : 'ครอบคลุม 5 ภูมิภาคหลัก')}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <CountryLines drug={drug} t={t} lang={lang} showAll={true} />
                  <button
                    onClick={() => setModalTab('regulatory')}
                    className="text-[11px] font-bold text-teal-600 dark:text-teal-400 hover:underline cursor-pointer"
                  >
                    {lang === 'en' ? 'View all 5 countries →' : 'ดูทั้ง 5 ประเทศ →'}
                  </button>
                </div>
              </div>
            </div>
          )}

          {modalTab === 'regulatory' && (
            <div className="space-y-4 fluent-enter">
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div>
                    <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                      {t.regSectionTitle || 'สถานะการขึ้นทะเบียนและอนุญาตใช้ในระดับสากล'}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {t.regSectionSub || 'ข้อมูลการขึ้นทะเบียนยาใน 5 หน่วยงานกำกับดูแลหลัก (อย. ไทย, US FDA, UK MHRA, EU EMA, Japan PMDA)'}
                    </p>
                  </div>
                  <CountryLines drug={drug} t={t} lang={lang} showAll={true} className="shrink-0" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {REG_COUNTRIES.map(r => {
                  const reg = DLD_REG_STATUS[drug.id]?.[r] || { s: 'never' };
                  const source = REG_SOURCE[r] || { name: r.toUpperCase(), org: r.toUpperCase(), url: '#' };
                  const isCurrent = reg.s === 'current';
                  const isPast = reg.s === 'past';
                  
                  return (
                    <div
                      key={r}
                      className={`p-3.5 rounded-xl border flex flex-col justify-between transition-all ${
                        isCurrent
                          ? 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-2xs'
                          : isPast
                          ? 'bg-amber-50/30 dark:bg-amber-950/20 border-amber-200 dark:border-amber-900/60'
                          : 'bg-slate-50/60 dark:bg-slate-900/40 border-slate-200/60 dark:border-slate-800/60 opacity-80'
                      }`}
                    >
                      <div>
                        {/* Card Top */}
                        <div className="flex items-center justify-between gap-2 mb-2 pb-2 border-b border-slate-100 dark:border-slate-800">
                          <div className="flex items-center gap-2">
                            <span className={`text-[11px] font-black px-2 py-0.5 rounded-md ${COUNTRY_COLORS[r]?.chip || ''}`}>
                              {source.code}
                            </span>
                            <div>
                              <div className="font-bold text-xs text-slate-900 dark:text-white leading-tight">
                                {lang === 'en' ? source.name : source.nameTh}
                              </div>
                              <div className="text-[10px] text-slate-400 dark:text-slate-500">
                                {lang === 'en' ? source.org : source.orgTh}
                              </div>
                            </div>
                          </div>
                          <StatusChip drug={drug} r={r} t={t} lang={lang} />
                        </div>

                        {/* Status Description */}
                        <div className="text-xs font-semibold mb-2 flex items-center gap-1.5">
                          <span className={`w-2 h-2 rounded-full shrink-0 ${isCurrent ? 'bg-emerald-500' : isPast ? 'bg-amber-500' : 'bg-slate-400'}`}></span>
                          <span className={isCurrent ? 'text-emerald-700 dark:text-emerald-300' : isPast ? 'text-amber-700 dark:text-amber-300' : 'text-slate-500 dark:text-slate-400'}>
                            {t.regStatusText?.[reg.s] || reg.s}
                          </span>
                        </div>

                        {/* Details */}
                        <div className="space-y-1.5 text-xs">
                          {reg.fda && (
                            <div className="bg-slate-50 dark:bg-slate-800/60 rounded-lg p-2 border border-slate-100 dark:border-slate-800">
                              <span className="text-[10px] font-bold text-slate-400 uppercase block">
                                {t.regApprovalDetail || 'เลขทะเบียน / รายละเอียดการอนุมัติ'}:
                              </span>
                              <span className="font-semibold text-slate-800 dark:text-slate-200">
                                {trEn(reg.fda, lang)}
                              </span>
                              {reg.date && (
                                <span className="text-slate-500 dark:text-slate-400 text-[11px] ml-1.5">
                                  ({reg.date})
                                </span>
                              )}
                            </div>
                          )}

                          {reg.s !== 'never' && (
                            <div className="mt-2">
                              <span className="text-[10px] font-bold text-slate-400 uppercase block">{t.namesToggle}:</span>
                              {r === 'th' && DLD_TH_ALL_HOLDERS[drug.id]
                                ? <ThHolderList id={drug.id} />
                                : <span className="font-medium text-slate-700 dark:text-slate-300">{holderIn(drug.id, r)}</span>}
                            </div>
                          )}

                          {reg.p && reg.p.length > 0 && (
                            <div className="mt-2">
                              <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">
                                {t.regTradeNames || 'ชื่อการค้าในประเทศนี้'}:
                              </span>
                              <div className="flex flex-wrap gap-1">
                                {reg.p.map((brand, bIdx) => (
                                  <span
                                    key={bIdx}
                                    className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700/80"
                                  >
                                    {brand}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Official link */}
                      {source.url && source.url !== '#' && (
                        <div className="mt-3 pt-2 border-t border-slate-100 dark:border-slate-800/80 flex justify-end">
                          <a
                            href={source.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[11px] font-bold text-teal-600 dark:text-teal-400 hover:text-teal-700 dark:hover:text-teal-300 hover:underline cursor-pointer"
                          >
                            <span>{t.officialPortal || 'Official Register'} ({source.org})</span>
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                          </a>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {modalTab === 'dosing' && (
            <div className="space-y-4 fluent-enter">
              {/* Dose Range per Intensity Breakdown for Statins */}
              {drug.intensityDosing && (
                <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/40 space-y-2.5">
                  <div className="font-bold text-sm text-slate-900 dark:text-white flex items-center justify-between">
                    <span>{lang === "en" ? "Statin Intensity by Dosage" : "ขนาดยาตามระดับความแรง (Statin Intensity by Dosage)"}</span>
                    <span className="text-teal-600 dark:text-teal-400 text-xs font-semibold">{formatLdlEffect(drug.ldlEffect, lang)}</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    <div className={`p-3 rounded-xl border ${drug.intensityDosing.high ? 'bg-rose-50/70 dark:bg-rose-950/40 border-rose-200 dark:border-rose-900 text-rose-900 dark:text-rose-200' : 'bg-slate-100/50 dark:bg-slate-800/30 border-slate-200/50 dark:border-slate-800 text-slate-400'}`}>
                      <span className="text-[10px] font-bold uppercase block">{lang === "en" ? "High Intensity (≥ 50%)" : "High Intensity (ลด ≥ 50%)"}</span>
                      <span className="text-sm font-extrabold block mt-1">{formatDose(drug.intensityDosing.high, lang) || (lang === 'en' ? 'No dose at this intensity' : 'ไม่มีขนาดยาในระดับนี้')}</span>
                    </div>
                    <div className={`p-3 rounded-xl border ${drug.intensityDosing.moderate ? 'bg-amber-50/70 dark:bg-amber-950/40 border-amber-200 dark:border-amber-900 text-amber-900 dark:text-amber-200' : 'bg-slate-100/50 dark:bg-slate-800/30 border-slate-200/50 dark:border-slate-800 text-slate-400'}`}>
                      <span className="text-[10px] font-bold uppercase block">{lang === "en" ? "Moderate (30-49%)" : "Moderate (ลด 30-49%)"}</span>
                      <span className="text-sm font-extrabold block mt-1">{formatDose(drug.intensityDosing.moderate, lang) || (lang === 'en' ? 'No dose at this intensity' : 'ไม่มีขนาดยาในระดับนี้')}</span>
                    </div>
                    <div className={`p-3 rounded-xl border ${drug.intensityDosing.low ? 'bg-emerald-50/70 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-900 text-emerald-900 dark:text-emerald-200' : 'bg-slate-100/50 dark:bg-slate-800/30 border-slate-200/50 dark:border-slate-800 text-slate-400'}`}>
                      <span className="text-[10px] font-bold uppercase block">{lang === "en" ? "Low Intensity (< 30%)" : "Low Intensity (ลด < 30%)"}</span>
                      <span className="text-sm font-extrabold block mt-1">{formatDose(drug.intensityDosing.low, lang) || (lang === 'en' ? 'No dose at this intensity' : 'ไม่มีขนาดยาในระดับนี้')}</span>
                    </div>
                  </div>
                </div>
              )}

              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/40 space-y-2">
                <div className="font-bold text-sm text-slate-900 dark:text-white">{lang === "en" ? "Dosage & Administration" : "ขนาดยาและการบริหารยา"}</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-slate-400 block text-[11px]">{lang === "en" ? "Standard Dose:" : "ขนาดปกติ:"}</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">{formatDose(drug.doseRange, lang)}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[11px]">{lang === "en" ? "Max Dose:" : "ขนาดยาสูงสุด:"}</span>
                    <span className="font-bold text-rose-600 dark:text-rose-400">{formatDose(drug.maxDose, lang)}</span>
                  </div>
                  <div className="sm:col-span-2" data-cost>
                    <span className="text-slate-400 block text-[11px]">{lang === "en" ? "Cost level:" : "ระดับราคา:"}</span>
                    <PriceTag drug={drug} lang={lang} />
                  </div>
                  <div className="sm:col-span-2" data-strengths>
                    <span className="text-slate-400 block text-[11px]">{lang === "en" ? "Strengths registered in Thailand (Thai FDA, 22 Dec 2026):" : "ความแรงที่ขึ้นทะเบียนในไทย (อย. 22 ธ.ค. 2569):"}</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">{DLD_REG_STATUS[drug.id]?.th?.s === 'current' ? drug.strengths.join(' · ') : (lang === 'en' ? 'N/A (no current Thai registration)' : 'N/A (ไม่มีทะเบียนในไทยขณะนี้)')}</span>
                  </div>
                  <div className="sm:col-span-2">
                    <span className="text-slate-400 block text-[11px]">{lang === "en" ? "Administration Timing:" : "เวลาที่ควรรับประทาน:"}</span>
                    <span className="font-medium text-slate-700 dark:text-slate-300">{formatTiming(drug.timing, lang)}</span>
                  </div>
                </div>
              </div>

              {/* Renal and Hepatic Dosing */}
              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2">
                <div className="font-bold text-sm text-slate-900 dark:text-white">{lang === "en" ? "Renal & Hepatic Dose Adjustments" : "การปรับขนาดยาในผู้ป่วยโรคไตและตับ"}</div>
                <div className="space-y-2 text-xs">
                  <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/60">
                    <span className="font-bold text-slate-800 dark:text-slate-200 block mb-0.5">{lang === "en" ? "Renal Impairment:" : "ภาวะไตเสื่อม (Renal Impairment):"}</span>
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{formatRenalDosing(drug.renalDosing, lang)}</p>
                    {CPG_RENAL_MAX[drug.id] && (
                      <div className="mt-2" data-cpg-renal>
                        <span className="block text-[11px] font-semibold text-slate-700 dark:text-slate-300 mb-1">{lang === 'en' ? 'Thai CPG 2567 maximum per day (mg unless shown)' : 'ขนาดสูงสุดต่อวัน แนวทางไทย พ.ศ. 2567 (mg หากไม่ระบุหน่วย)'}</span>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                          {['eGFR ≥ 60', 'eGFR 45-59', 'eGFR < 45', lang === 'en' ? 'Transplant' : 'ปลูกถ่ายไต'].map((label, i) => {
                            const v = CPG_RENAL_MAX[drug.id][i];
                            return (
                              <div key={label} className="p-1.5 rounded-md border border-slate-200 dark:border-slate-700">
                                <span className="block text-[10px] text-slate-500 dark:text-slate-400">{label}</span>
                                <span className={`font-bold ${v === 'x' ? 'text-rose-600 dark:text-rose-400' : 'text-slate-800 dark:text-slate-200'}`}>{v === 'x' ? (lang === 'en' ? 'Do not use' : 'ไม่ควรใช้') : v || (lang === 'en' ? 'No data' : 'ไม่มีข้อมูล')}</span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/60">
                    <span className="font-bold text-slate-800 dark:text-slate-200 block mb-0.5">{lang === "en" ? "Hepatic Impairment:" : "ภาวะตับผิดปกติ (Hepatic Impairment):"}</span>
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{formatRenalDosing(drug.hepaticDosing, lang)}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {modalTab === 'safety' && (
            <div className="space-y-4 fluent-enter">
              {/* Pregnancy Warning */}
              <div className="p-3 bg-rose-50 dark:bg-rose-950/40 rounded-xl border border-rose-300 dark:border-rose-900 text-rose-900 dark:text-rose-200 font-bold flex items-center space-x-2">
                <ShieldAlertIcon className="w-4 h-4 text-rose-600 shrink-0" />
                <span>{lang === "en" ? "Pregnancy & Lactation: " : "การตั้งครรภ์: "}{formatPregnancy(drug.pregnancy, lang)}</span>
              </div>

              {/* Drug Interactions */}
              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2">
                <div className="font-bold text-sm text-slate-900 dark:text-white">                  {lang === 'en' ? `Drug-Drug Interactions via ${trEn(drug.cypMetabolism, lang)}` : `ปฏิกิริยาระหว่างยา (Drug Interactions) ผ่าน ${drug.cypMetabolism}`}                </div>
                <ul className="list-disc list-inside space-y-1.5 text-slate-700 dark:text-slate-300">
                  {drug.drugInteractions.map((inter, i) => (
                    <li key={i} className="leading-relaxed">{formatInteraction(inter, lang)}</li>
                  ))}
                </ul>
              </div>

              {/* Adverse Effects */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
                  <span className="font-bold text-slate-800 dark:text-slate-200 block mb-1">{lang === "en" ? "Common Adverse Effects:" : "ผลข้างเคียงที่พบบ่อย:"}</span>
                  <ul className="list-disc list-inside space-y-1 text-slate-600 dark:text-slate-400 text-[11px]">
                    {drug.adverseEffects.common.map((adv, i) => (
                      <li key={i}>{trEn(adv, lang)}</li>
                    ))}
                  </ul>
                </div>
                <div className="p-3.5 rounded-xl bg-rose-50/50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900">
                  <span className="font-bold text-rose-700 dark:text-rose-400 block mb-1">{lang === "en" ? "Rare / Serious Adverse Effects:" : "ผลข้างเคียงรุนแรงที่ต้องระวัง:"}</span>
                  <ul className="list-disc list-inside space-y-1 text-rose-800 dark:text-rose-300 text-[11px]">
                    {drug.adverseEffects.rare.map((adv, i) => (
                      <li key={i}>{trEn(adv, lang)}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {modalTab === 'monitoring' && (
            <div className="space-y-4 fluent-enter">
              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/40 space-y-2">
                <div className="font-bold text-sm text-slate-900 dark:text-white">{lang === "en" ? "Laboratory Monitoring Recommendations" : "การตรวจติดตามทางห้องปฏิบัติการ (Monitoring Recommendations)"}</div>
                <ul className="space-y-1.5 list-disc list-inside text-slate-700 dark:text-slate-300">
                  {drug.monitoring.map((mon, i) => (
                    <li key={i} className="leading-relaxed">{formatMonitoring(mon, lang)}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        {/* Sources & verification */}
        <details className="mt-4 pt-2 border-t border-slate-200 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400">
          <summary className="cursor-pointer font-semibold">{lang === 'en' ? 'Sources & verification' : 'แหล่งข้อมูลและการตรวจสอบ'}</summary>
          <ul className="mt-1.5 space-y-0.5 list-disc list-inside">
            {DLD_SOURCES.map(src => (
              <li key={src.id}>{lang === 'en' ? src.en : src.th} <span className="text-slate-400">({src.date})</span></li>
            ))}
          </ul>
          {DLD_UNVERIFIED[drug.id] && (
            <p className="mt-1.5 font-semibold text-amber-700 dark:text-amber-400">
              {lang === 'en' ? 'Not verified for this drug: Thai FDA registration' : 'ยังไม่ได้ยืนยันสำหรับยานี้: เลขทะเบียน อย.'}
            </p>
          )}
          <p className="mt-1.5">{lang === 'en' ? 'Dosing, interaction and safety text comes from product labels and standard references and is not cited per line.' : 'ขนาดยา ปฏิกิริยาระหว่างยา และข้อมูลความปลอดภัย มาจากเอกสารกำกับยาและตำรามาตรฐาน ไม่ได้อ้างอิงรายบรรทัด'}</p>
        </details>
        </div>


        {/* Modal Footer */}
        <div className="p-3 sm:p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/80 flex justify-end shrink-0">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-800 dark:text-slate-100 rounded-xl text-xs font-semibold transition-colors"
          >
            {t.close || (lang === "en" ? "Close" : "ปิดหน้าต่าง")}
          </button>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// MODAL 3: CHANGELOG & VERSION HISTORY (Like Bronchodilator App)
// ==========================================
function ChangelogModal({ onClose, lang = 'th' }) {
  const isEn = lang === 'en';
  return (
    <div className="fixed inset-0 z-50 bg-slate-900/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 animate-in fade-in">
      <div className="bg-white dark:bg-slate-900 w-full max-w-2xl max-h-[90vh] rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden animate-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-5 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 rounded-t-2xl shrink-0">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-xl">
              <HistoryIcon className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-tight">
                {isEn ? "Version Changelog & Clinical Updates" : "ประวัติการอัปเดต (Update Changelog)"}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {isEn ? "Version history, guideline alignments, and medical enhancements" : "ประวัติเวอร์ชัน ฟีเจอร์ใหม่ และการปรับปรุงทางการแพทย์"}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <XIcon className="w-5 h-5" />
          </button>
        </div>

        {/* Changelog Entries */}
        <div className="p-4 sm:p-6 flex-1 overflow-y-auto space-y-4 bg-slate-50/50 dark:bg-slate-950/40 text-xs">
          {DLD_CHANGELOG.map((log, idx) => {
            const feats = isEn ? (log.featuresEn || log.features || log.highlights || []) : (log.features || log.highlights || []);
            const bugs = isEn ? (log.bugsEn || log.bugs || []) : (log.bugs || []);
            return (
              <div
                key={log.version}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 shadow-xs relative"
              >
                {idx === 0 && (
                  <div className="absolute top-0 right-0 bg-emerald-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-bl-lg rounded-tr-xl uppercase tracking-wider">
                    Latest
                  </div>
                )}

                {/* Version & Date */}
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3 border-b border-slate-100 dark:border-slate-800 pb-2.5">
                  <div className="flex items-center space-x-2">
                    <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                      {log.version}
                    </h3>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${log.typeBadge || 'bg-teal-100 text-teal-800 border-teal-200'}`}>
                      {log.type || 'Feature Release'}
                    </span>
                  </div>
                  <span className="text-xs font-semibold text-slate-400">
                    {isEn ? (log.dateEn || log.date) : log.date}
                  </span>
                </div>

                {/* Features */}
                {feats.length > 0 && (
                  <div className="mb-3">
                    <span className="text-[11px] font-bold text-teal-600 dark:text-teal-400 uppercase tracking-wider mb-1.5 flex items-center space-x-1.5">
                      <SparklesIcon className="w-3.5 h-3.5" />
                      <span>{isEn ? "New Features & Enhancements" : "ฟีเจอร์ใหม่ & การอัปเดต (New Features)"}</span>
                    </span>
                    <ul className="text-slate-700 dark:text-slate-300 space-y-1.5 pl-4 list-disc text-xs leading-relaxed">
                      {feats.map((feat, i) => (
                        <li key={i}>{feat}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Bug Fixes */}
                {bugs.length > 0 && (
                  <div>
                    <span className="text-[11px] font-bold text-rose-500 uppercase tracking-wider mb-1.5 flex items-center space-x-1.5">
                      <CheckIcon className="w-3.5 h-3.5" />
                      <span>{isEn ? "Bug Fixes & Corrections" : "การแก้ไขข้อผิดพลาด (Bug Fixes)"}</span>
                    </span>
                    <ul className="text-slate-700 dark:text-slate-300 space-y-1.5 pl-4 list-disc text-xs leading-relaxed">
                      {bugs.map((bug, i) => (
                        <li key={i}>{bug}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Modal Footer */}
        <div className="p-3 sm:p-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 flex justify-end shrink-0">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-800 dark:text-slate-100 rounded-xl text-xs font-semibold transition-colors cursor-pointer"
          >
            {isEn ? "Close" : "ปิดหน้าต่าง"}
          </button>
        </div>
      </div>
    </div>
  );
}

// Mount the App
ReactDOM.render(<App />, document.getElementById('root'));
