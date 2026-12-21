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
    appTitle: 'Thai DLD Guide',
    appSubtitle: 'แนวทางเวชปฏิบัติการรักษาภาวะไขมันในเลือดผิดปกติ พ.ศ. 2567 (TAS / RCPT)',
    guidelineBadge: 'TAS / RCPT 2024',
    guidelineDesc: 'คำแนะนำการใช้ยาลดไขมัน ปรับยาตามความเสี่ยง Thai CV Risk',
    searchPlaceholder: 'ค้นหาชื่อยา ยี่ห้อ หรือกลุ่มยา',
    toolsLabel: 'คู่มือและเครื่องมือ:',
    calculatorBtn: 'Thai CV Risk Calculator',
    calcShort: 'ความเสี่ยง',
    simShort: 'ลด LDL',
    simBtn: 'จำลองการลด LDL',
    cmpShort: 'แนวทาง',
    cmpBtn: 'เทียบแนวทาง',
    wizardShort: 'เริ่มยา',
    followupShort: 'ติดตาม',
    wizardBtn: 'แนวทางเริ่มยา (Wizard)',
    followupBtn: 'การติดตาม & จัดการปวดกล้ามเนื้อ (SAMS)',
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
    discLink: 'เป็นเครื่องมือช่วยตัดสินใจเท่านั้น: อ่านข้อจำกัดความรับผิดชอบและเอกสารอ้างอิง',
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
    appTitle: 'Thai DLD Guide',
    appSubtitle: 'Thai Clinical Practice Guidelines for Dyslipidemia 2024 (TAS / RCPT)',
    guidelineBadge: 'TAS / RCPT 2024',
    guidelineDesc: 'Lipid-lowering drug directory and risk-stratified treatment guidelines',
    searchPlaceholder: 'Search drug, brand or class',
    toolsLabel: 'Clinical Guides & Tools:',
    calculatorBtn: 'Thai CV Risk Calculator',
    calcShort: 'Risk',
    simShort: 'LDL sim',
    simBtn: 'LDL Simulator',
    cmpShort: 'Guidelines',
    cmpBtn: 'Compare Guidelines',
    wizardShort: 'Wizard',
    followupShort: 'Follow-up',
    wizardBtn: 'Treatment Wizard',
    followupBtn: 'Monitoring & SAMS Protocol',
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
    discLink: 'Decision support only: read disclaimer & references',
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
        {code} †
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

const CountryLines = ({ drug, t, lang = 'th', regions = REG_COUNTRIES, showAll = false, className = '' }) => {
  if (!drug) return null;
  const list = REG_COUNTRIES.filter(r => {
    if (showAll || !regions || regions.length === 0) return true;
    const reg = DLD_REG_STATUS[drug?.id]?.[r] || { s: 'never' };
    return reg.s !== 'never' || regions.includes(r);
  });
  return (
    <div className={`flex flex-wrap items-center gap-1 min-w-0 ${className}`}>
      {list.map(r => (
        <StatusChip key={r} drug={drug} r={r} t={t} lang={lang} />
      ))}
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
  const [selectedCountries, setSelectedCountries] = useState(['th', 'us', 'uk', 'eu', 'jp']);
  const TH_STATUSES = ['current', 'past', 'never'];
  const [thStatus, setThStatus] = useState(['current']); // 'current' | 'past' | 'never'
  const [nlemOnly, setNlemOnly] = useState(false);
  const [renalSafeOnly, setRenalSafeOnly] = useState(false);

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
  const [sortOrder, setSortOrder] = useState('ldlDesc'); // 'ldlDesc' | 'nameAsc' | 'nameDesc'

  const toggleCountry = (code) => {
    setSelectedCountries(prev => {
      if (prev.includes(code)) {
        if (prev.length === 1) return prev; // keep at least one
        return prev.filter(c => c !== code);
      } else {
        return [...prev, code];
      }
    });
  };

  const toggleAllCountries = () => {
    if (selectedCountries.length === REG_COUNTRIES.length) {
      setSelectedCountries(['th']); // default to Thailand
    } else {
      setSelectedCountries([...REG_COUNTRIES]);
    }
  };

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
      if (nlemOnly && drug.nlem === 'non-nlem') return false;
      // Renal safe only
      if (renalSafeOnly && drug.renalSafety !== 'safe') return false;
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
      return 0;
    });
  }, [searchTerm, selectedClass, selectedIntensities, selectedCountries, nlemOnly, renalSafeOnly, sortOrder]);

  return (
    <div id="main-app-container" className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 flex flex-col font-sans transition-colors duration-150">
      {/* Top Header (Styled like Bronchodilator app) */}
      <header className="mb-3 md:mb-4 pt-3 md:pt-4 max-w-7xl mx-auto w-full px-3.5 sm:px-6">
        <div className="relative pr-32 sm:pr-48">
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
          <div className="absolute top-0 right-0 flex items-center gap-1.5 md:gap-2 z-20 print:hidden" data-top-controls>
            <button
              onClick={() => setIsChangelogOpen(true)}
              className="text-[10px] font-bold text-slate-500 dark:text-slate-400 bg-white dark:bg-slate-800 shadow-xs px-2.5 py-1.5 rounded-full border border-slate-200 dark:border-slate-700 flex items-center gap-1.5 hover:bg-slate-50 dark:hover:bg-slate-700 hover:text-indigo-600 transition-all cursor-pointer"
              title={t.changelogTitle}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              {APP_VERSION}
            </button>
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
          thStatus={thStatus}
          onToggleThStatus={toggleThStatus}
          TH_STATUSES={TH_STATUSES}
          nlemOnly={nlemOnly}
          setNlemOnly={setNlemOnly}
          renalSafeOnly={renalSafeOnly}
          setRenalSafeOnly={setRenalSafeOnly}
          sortOrder={sortOrder}
          setSortOrder={setSortOrder}
          compareList={compareList}
          onToggleCompare={toggleCompare}
          onOpenDetail={setSelectedDrugDetail}
          onClearFilters={() => {
            setSearchTerm('');
            setSelectedClass('all');
            setSelectedIntensities([]);
            setNlemOnly(false);
            setRenalSafeOnly(false);
            setSelectedCountries([...REG_COUNTRIES]);
            setThStatus(['current']);
          }}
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
                onClick={() => setIsCompareOpen(true)}
                className="bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-1.5 rounded-lg font-bold transition-colors shadow-sm text-xs leading-tight flex items-center justify-center gap-1.5 cursor-pointer w-full sm:w-auto"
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

      {/* Pop-up Modal: Thai CV Risk Calculator */}
      {activeModal === 'calculator' && (
        <div className="fixed inset-0 z-50 bg-slate-900/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in">
          <div className="bg-white dark:bg-slate-900 w-full max-w-5xl max-h-[92vh] rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden animate-in zoom-in-95 duration-150">
            <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between shrink-0 bg-slate-50 dark:bg-slate-800/60">
              <div className="flex items-center space-x-2.5">
                <div className="p-2 bg-teal-100 dark:bg-teal-900/60 text-teal-700 dark:text-teal-300 rounded-xl">
                  <CalculatorIcon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white leading-tight">
                    {lang === 'en' ? 'Thai CV Risk Score Calculator (Ramathibodi / EGAT)' : 'เครื่องคำนวณ Thai CV Risk Score (Ramathibodi / EGAT)'}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {lang === 'en' ? '10-year cardiovascular risk assessment and LDL-C targets for Thai population' : 'ประเมินความเสี่ยงโรคหัวใจและหลอดเลือดใน 10 ปี พร้อมกำหนดเป้าหมาย LDL-C'}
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
              <ThaiCvRiskCalculatorTab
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
          <div className="bg-white dark:bg-slate-900 w-full max-w-4xl max-h-[92vh] rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden animate-in zoom-in-95 duration-150">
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
                    {lang === 'en' ? 'Emergency screening and statin intensity selection matching required % LDL reduction' : 'คัดกรองภาวะฉุกเฉินและเลือกระดับความแรงยา Statin ให้สอดคล้องกับ % LDL ที่ต้องลด'}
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
          <div className="bg-white dark:bg-slate-900 w-full max-w-3xl max-h-[92vh] rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden animate-in zoom-in-95 duration-150">
            <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3 shrink-0 bg-slate-50 dark:bg-slate-800/60">
              <h3 className="text-base font-bold text-slate-900 dark:text-white leading-tight">{lang === 'en' ? 'LDL Lowering Simulator' : 'จำลองการลด LDL-C'}</h3>
              <button onClick={() => setActiveModal(null)} aria-label={lang === 'en' ? 'Close' : 'ปิด'} title={lang === 'en' ? 'Close' : 'ปิด'}
                className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                <XIcon className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 sm:p-5">
              <LdlSimulatorTab lang={lang} />
            </div>
          </div>
        </div>
      )}

      {/* Pop-up Modal: guideline comparison */}
      {activeModal === 'compare' && (
        <div className="fixed inset-0 z-50 bg-slate-900/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in">
          <div className="bg-white dark:bg-slate-900 w-full max-w-3xl max-h-[92vh] rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden animate-in zoom-in-95 duration-150">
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

      {/* Pop-up Modal: Follow-up & SAMS Protocol */}
      {activeModal === 'followup' && (
        <div className="fixed inset-0 z-50 bg-slate-900/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in">
          <div className="bg-white dark:bg-slate-900 w-full max-w-4xl max-h-[92vh] rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden animate-in zoom-in-95 duration-150">
            <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between shrink-0 bg-slate-50 dark:bg-slate-800/60">
              <div className="flex items-center space-x-2.5">
                <div className="p-2 bg-amber-100 dark:bg-amber-900/60 text-amber-800 dark:text-amber-300 rounded-xl">
                  <ActivityIcon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white leading-tight">
                    {lang === 'en' ? 'Monitoring & SAMS Protocol' : 'การติดตามผล & จัดการปวดกล้ามเนื้อ (SAMS Protocol)'}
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
  if (drug.id === 'ezetimibe') return 'Inhibits NPC1L1; adds 15-20% LDL reduction with statin or monotherapy in statin intolerance';
  if (drug.id === 'fenofibrate') return 'Reduces TG 30-55%; safe in combination with statin (pancreatitis prevention)';
  if (drug.id === 'gemfibrozil') return 'Reduces TG 35-50% (⚠️ Strictly contraindicated with statins due to rhabdomyolysis risk)';
  if (drug.id === 'evolocumab') return 'Reduces LDL 55-65% (up to 75-85% when combined with statin)';
  if (drug.id === 'alirocumab') return 'Reduces LDL 50-60%; reduces recurrent MACE in post-ACS patients';
  if (drug.id === 'inclisiran') return 'Silences hepatic PCSK9 mRNA; reduces LDL ~50-55% with twice-yearly dosing';
  if (drug.id === 'bempedoic') return 'Hepatic ACL inhibitor; reduces LDL 15-25% without muscle activation (no myopathy)';
  if (drug.id === 'icosapent') return 'Reduces TG 20-35% and reduces MACE / CV death by 25% (REDUCE-IT study)';
  if (drug.id === 'cholestyramine') return 'Non-systemic bile acid binder; reduces LDL 15-25%; safe in pregnancy';
  if (drug.id === 'omega3_ee') return 'Reduces TG 20-45% for severe hypertriglyceridemia (TG ≥ 500 mg/dL)';
  if (drug.id === 'bezafibrate') return 'Pan-PPAR agonist (α, δ, γ); reduces TG and raises HDL; safe with statin';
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
  if (drug.id === 'pitavastatin') return 'Minimal effect on blood glucose and HbA1c (lowest risk of new-onset diabetes among statins) with negligible CYP metabolism.';
  if (drug.id === 'pravastatin') return 'Zero hepatic CYP metabolism, making it the safest statin with HIV protease inhibitors or in patients with lipophilic statin intolerance.';
  if (drug.id === 'fluvastatin') return 'Minimal renal clearance (<6%), but lower LDL-lowering efficacy compared to Atorvastatin or Rosuvastatin.';
  if (drug.id === 'ezetimibe') return 'Inhibits intestinal NPC1L1 transporter. Combining with statin achieves dual inhibition (liver + intestine), adding ~20% LDL reduction without myopathy risk.';
  if (drug.id === 'atorva_eze') return 'Fixed-dose combination helps ACS / Very High-risk ASCVD patients reach LDL target (< 70, ACS < 55 mg/dL) rapidly without escalating statin to 80 mg.';
  if (drug.id === 'rosuva_eze') return 'Most potent oral combination therapy available, achieving up to 65-72% LDL-C reduction.';
  if (drug.id === 'fenofibrate') return 'Fibrate of choice when combining with statin (does not inhibit OATP1B1 glucuronidation, unlike gemfibrozil).';
  if (drug.id === 'gemfibrozil') return '⚠️ Landmark safety warning: avoid combining with any statin (contraindicated with simvastatin) because of severe rhabdomyolysis and acute kidney injury risk. If a fibrate is needed with a statin, use fenofibrate.';
  if (drug.id === 'cerivastatin') return '⚠️ Landmark Historic Safety Case: Baycol was withdrawn globally in August 2001 after fatal rhabdomyolysis cases when co-prescribed with gemfibrozil.';
  if (drug.id === 'evolocumab') return 'Inhibits PCSK9 so hepatic LDL receptors are not degraded, removing large amounts of LDL from blood. Easy subcutaneous injection every 2 weeks, safe and free of muscle symptoms, but expensive.';
  if (drug.id === 'alirocumab') return 'The ODYSSEY OUTCOMES trial showed reduced all-cause mortality and recurrent ACS in post-ACS patients at very high risk.';
  if (drug.id === 'bempedoic') return 'Inhibits ATP citrate lyase (ACL), upstream of HMG-CoA reductase in cholesterol synthesis. A prodrug activated only in the liver (skeletal muscle lacks the ACSVL1 enzyme), so it does not cause statin-type muscle symptoms. Monitor uric acid; tendon rupture has been reported.';
  if (drug.id === 'icosapent') return 'REDUCE-IT showed pure EPA 4 g/day reduced MACE by 25% and CV death by 20% in patients with controlled LDL but TG 135-499 mg/dL. Unlike general fish oil, it does not raise LDL-C. Monitor for atrial fibrillation.';
  if (drug.id === 'cholestyramine') return 'Not absorbed, so it is the safest lipid-lowering option in pregnancy. Drawbacks: constipation, poor palatability, and it can raise triglycerides (avoid when TG is high). Separate other drugs by at least 1 hour before or 4-6 hours after.';
  if (drug.id === 'simva_eze') return 'Popular Thai FDC; IMPROVE-IT showed adding ezetimibe to simvastatin reduces cardiovascular events after ACS. Same simvastatin interaction limits apply (no 10/80 mg).';
  if (drug.id === 'bempedoic_eze') return 'Oral non-statin combination with two complementary mechanisms (hepatic ACL inhibition plus intestinal NPC1L1 blockade), lowering LDL-C close to a moderate-intensity statin without statin-type muscle symptoms. Monitor uric acid.';
  if (drug.id === 'omega3_ee') return 'Contains both EPA and DHA; suited to severe hypertriglyceridemia (TG ≥ 500 mg/dL). Unlike pure EPA (icosapent ethyl), DHA can raise LDL-C. Monitor for atrial fibrillation at 4 g/day.';
  if (drug.id === 'bezafibrate') return 'Pan-PPAR (α, γ, δ) agonist that lowers TG and raises HDL; safer than gemfibrozil with statins. Renal dose adjustment is required (Retard form contraindicated at CrCl < 60 mL/min). Registration cancelled in Thailand.';
  if (drug.id === 'ciprofibrate') return 'Very long half-life (~80 hours) allows once-daily 100 mg dosing, but it accumulates in renal impairment. No Thai FDA registration found for Lipanor.';
  if (drug.id === 'colesevelam') return 'Second-generation bile acid sequestrant: better tolerated than cholestyramine, fewer fat-soluble vitamin effects, and also lowers HbA1c in type 2 diabetes (~0.5%). Avoid if TG > 500 mg/dL; not marketed in Thailand.';
  if (drug.id === 'lovastatin') return 'The first statin (fungal-derived, Merck). Once widely available, now largely replaced by simvastatin and atorvastatin in public hospitals.';
  if (drug.id === 'niacin_er') return 'Historic broad lipid modulator that raises HDL-C, but AIM-HIGH and HPS2-THRIVE showed no additional CV benefit on top of statins. Taking aspirin or ibuprofen 30 minutes beforehand reduces flushing. Registration cancelled in Thailand.';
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
    .replace(/ห้ามใช้ร่วมกับ Gemfibrozil \(เสี่ยง Rhabdomyolysis สูงมาก\)/g, 'Strictly contraindicated with Gemfibrozil (high rhabdomyolysis risk)')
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

function DrugTileCard({ drug, isComparing, onToggleCompare, onOpenDetail, lang = 'th', t = DLD_TRANSLATIONS.th, regions = REG_COUNTRIES }) {
  return (
    <div
      onClick={() => onOpenDetail(drug)}
      className={`group cursor-pointer rounded-2xl border transition-all duration-150 p-4 flex flex-col justify-between bg-white dark:bg-slate-900 shadow-xs hover:shadow-md relative ${
        isComparing
          ? 'border-indigo-500 dark:border-indigo-500 ring-2 ring-indigo-500/20 bg-indigo-50/10'
          : 'border-slate-200 dark:border-slate-800 hover:border-teal-400 dark:hover:border-teal-600'
      }`}
    >
      <div>
        {/* Top Badges & Compare Toggle */}
        <div className="flex items-start justify-between gap-2 mb-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {/* Intensity Badge */}
            {drug.intensityDosing ? (
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${
                drug.intensities?.includes('high') && !drug.intensities?.includes('moderate')
                  ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 border-rose-200 dark:border-rose-900'
                  : drug.intensities?.includes('high') && drug.intensities?.includes('moderate')
                  ? 'bg-gradient-to-r from-rose-50 to-amber-50 dark:from-rose-950/60 dark:to-amber-950/60 text-slate-800 dark:text-slate-200 border-rose-200 dark:border-rose-900/60'
                  : 'bg-gradient-to-r from-amber-50 to-emerald-50 dark:from-amber-950/60 dark:to-emerald-950/60 text-slate-800 dark:text-slate-200 border-amber-200 dark:border-amber-900/60'
              }`}>
                {trEn(drug.intensityLabel, lang)}
              </span>
            ) : (
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                {drug.className}
              </span>
            )}

            {/* NLEM Badge */}
            <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md border ${
              drug.nlem === 'ก'
                ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800'
                : drug.nlem === 'ค' || drug.nlem === 'จ2'
                ? 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-800'
                : 'bg-slate-50 text-slate-500 border-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700'
            }`}>
              {drug.nlem === 'non-nlem' ? (lang === 'en' ? 'Non-NLEM' : 'ยานอกบัญชี') : `${lang === 'en' ? 'NLEM ' : 'บัญชี '}${nlemLetter(drug.nlem, lang)}`}
            </span>
            {DLD_REG_STATUS[drug.id]?.th?.s === 'past' && (
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-amber-50 text-amber-800 border border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-900">
                {lang === 'en' ? 'TH † Discontinued' : 'TH † เคยมีทะเบียน'}
              </span>
            )}
            {DLD_REG_STATUS[drug.id]?.th?.s === 'never' && (
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-slate-100 text-slate-500 border border-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700">
                {lang === 'en' ? 'TH ⊘ Unregistered' : 'TH ⊘ ยังไม่ขึ้นทะเบียน'}
              </span>
            )}
          </div>

          {/* Action buttons (matching Bronchodilator: Compare + Details) */}
          <div className="flex items-center gap-1.5 shrink-0" data-card-actions>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleCompare(drug);
              }}
              className={`flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-bold tracking-wider uppercase transition-colors border cursor-pointer ${
                isComparing
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-2xs'
                  : 'bg-white dark:bg-slate-800 text-slate-400 border-slate-200 dark:border-slate-700 hover:border-indigo-300 hover:text-indigo-600 shadow-2xs'
              }`}
              title={isComparing ? (lang === 'en' ? 'Remove from compare' : 'นำออกจากการเปรียบเทียบ') : (lang === 'en' ? 'Select to compare' : 'เลือกเปรียบเทียบ')}
            >
              {isComparing ? <CheckIcon className="w-3 h-3" /> : <CompareIcon className="w-3 h-3" />}
              <span className="hidden sm:inline">{isComparing ? (t.selected || 'เลือกแล้ว') : (t.select || 'เทียบ')}</span>
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onOpenDetail(drug);
              }}
              className="flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-bold tracking-wider uppercase border border-indigo-100 dark:border-indigo-900/60 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 shadow-2xs transition-colors cursor-pointer"
            >
              <span>{t.detailBtn || (lang === 'en' ? 'Details' : 'รายละเอียด')}</span>
              <span aria-hidden="true">›</span>
            </button>
          </div>
        </div>

        {/* Drug Picture & Name Header */}
        <div className="flex items-center gap-3 mb-2.5">
          <div className="p-1.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-100 dark:border-slate-800 shrink-0 shadow-2xs group-hover:scale-105 transition-transform">
            <DrugPicture drug={drug} className="w-11 h-11" />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors leading-tight">
              {drug.name}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 break-words mt-0.5">
              {drug.genericName}
            </p>
          </div>
        </div>

        {/* Thai Brand Pills */}
        <div className="flex flex-wrap gap-1 mb-2">
          {drug.brandNames.map(b => (
            <span key={b} className="text-[10px] px-1.5 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-md">
              {b}
            </span>
          ))}
        </div>

        {/* Countries Availability & FDA Approval Badges */}
        <div className="flex items-center gap-1.5 mb-2.5">
          <span className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 whitespace-nowrap">{t.countriesLabel || 'FDA'}:</span>
          <CountryLines drug={drug} t={t} lang={lang} regions={regions} />
        </div>

        {/* Dose Range per Intensity Breakdown (or Non-Statin Regimen) */}
        {drug.intensityDosing ? (
          <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-2.5 mb-2.5 border border-slate-200/80 dark:border-slate-800">
            <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5 pb-1 border-b border-slate-200/60 dark:border-slate-700/60">
              <span>{lang === "en" ? "Statin Intensity by Dosage" : "ขนาดยาตามความแรง (Intensity)"}</span>
              <span className="text-teal-700 dark:text-teal-300 font-semibold lowercase">
                LDL {formatLdlEffect(drug.ldlEffect, lang)}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {/* Low Intensity */}
              <div className={`p-1.5 rounded-lg border text-center flex flex-col justify-between ${
                drug.intensityDosing.low
                  ? 'bg-emerald-50/90 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-900/60 text-emerald-900 dark:text-emerald-200'
                  : 'bg-slate-100/50 dark:bg-slate-800/30 border-slate-200/40 dark:border-slate-800 text-slate-400 dark:text-slate-500'
              }`}>
                <span className="text-[10px] font-bold leading-none block">
                  Low <span className="text-[9px] opacity-75">(&lt;30%)</span>
                </span>
                <span className="font-extrabold text-[11px] mt-1 leading-tight break-words">
                  {formatDose(drug.intensityDosing.low, lang)}
                </span>
              </div>

              {/* Moderate Intensity */}
              <div className={`p-1.5 rounded-lg border text-center flex flex-col justify-between ${
                drug.intensityDosing.moderate
                  ? 'bg-amber-50/90 dark:bg-amber-950/40 border-amber-200 dark:border-amber-900/60 text-amber-900 dark:text-amber-200'
                  : 'bg-slate-100/50 dark:bg-slate-800/30 border-slate-200/40 dark:border-slate-800 text-slate-400 dark:text-slate-500'
              }`}>
                <span className="text-[10px] font-bold leading-none block">
                  Mod <span className="text-[9px] opacity-75">(30-49%)</span>
                </span>
                <span className="font-extrabold text-[11px] mt-1 leading-tight break-words">
                  {formatDose(drug.intensityDosing.moderate, lang)}
                </span>
              </div>

              {/* High Intensity */}
              <div className={`p-1.5 rounded-lg border text-center flex flex-col justify-between ${
                drug.intensityDosing.high
                  ? 'bg-rose-50/90 dark:bg-rose-950/40 border-rose-200 dark:border-rose-900/60 text-rose-900 dark:text-rose-200'
                  : 'bg-slate-100/50 dark:bg-slate-800/30 border-slate-200/40 dark:border-slate-800 text-slate-400 dark:text-slate-500'
              }`}>
                <span className="text-[10px] font-bold leading-none block">
                  High <span className="text-[9px] opacity-75">(≥50%)</span>
                </span>
                <span className="font-extrabold text-[11px] mt-1 leading-tight break-words">
                  {formatDose(drug.intensityDosing.high, lang)}
                </span>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-2.5 mb-2.5 border border-slate-200/80 dark:border-slate-800">
            <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5 pb-1 border-b border-slate-200/60 dark:border-slate-700/60">
              <span>{lang === "en" ? "Dosage & Role (Non-Statin)" : "ขนาดยาและการออกฤทธิ์ (Non-Statin)"}</span>
              <span className="text-teal-700 dark:text-teal-300 font-semibold lowercase">
                {formatLdlEffect(drug.ldlEffect, lang)}              </span>            </div>            <div className="space-y-1">              <div className="flex items-baseline justify-between gap-1 text-xs">                <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase font-bold shrink-0">{lang === "en" ? "Dose:" : "ขนาดยา:"}</span>                <span className="font-bold text-slate-900 dark:text-white text-right text-[11px] sm:text-xs">                  {drug.nonStatinDose ? formatDose(drug.nonStatinDose, lang) : getDoseDisplay(drug, lang)}
                </span>
              </div>
              <div className="text-[11px] text-slate-600 dark:text-slate-400 leading-tight">
                {formatNonStatinRole(drug, lang) || formatTiming(drug.timing, lang)}
              </div>
            </div>
          </div>
        )}

        {/* Renal Safety Pill */}
        <div className="text-[11px] mb-2 flex items-center space-x-1.5">
          {drug.renalSafety === 'safe' && (
            <span className="text-emerald-700 dark:text-emerald-400 flex items-center space-x-1 font-medium">
              <CheckIcon className="w-3.5 h-3.5" />
              <span>{lang === "en" ? "No renal adjustment needed / Dialysis safe" : "ไม่ต้องปรับขนาดยาในโรคไต/ฟอกเลือด"}</span>
            </span>
          )}
          {drug.renalSafety === 'caution' && (
            <span className="text-amber-700 dark:text-amber-400 flex items-center space-x-1 font-medium">
              <AlertTriangleIcon className="w-3.5 h-3.5" />
              <span>{lang === "en" ? "Dose reduction if CrCl < 30 mL/min" : "ปรับลดขนาดยาใน CrCl < 30 mL/min"}</span>
            </span>
          )}
          {drug.renalSafety === 'danger' && (
            <span className="text-rose-700 dark:text-rose-400 flex items-center space-x-1 font-bold">
              <AlertTriangleIcon className="w-3.5 h-3.5" />
              <span>{lang === "en" ? "Contraindicated in Severe CKD / eGFR < 30" : "ห้ามใช้ใน Severe CKD / eGFR < 30"}</span>
            </span>
          )}
        </div>
      </div>

      {/* Card Bottom: Pearl snippet & detail arrow */}
      <div className="pt-2.5 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs">
        <span className="text-slate-500 dark:text-slate-400 truncate max-w-[85%] text-[11px]">
          💡 {formatPearls(drug, lang).slice(0, 38)}...
        </span>
        <ChevronRightIcon className="w-4 h-4 text-slate-400 group-hover:text-teal-600 transition-transform group-hover:translate-x-0.5" />
      </div>
    </div>
  );
}

function DrugDirectoryTab({
  drugs,
  totalAvailable = 0,
  totalInDatabase = DLD_DRUGS.length,
  onOpenCalculator = () => {},
  onOpenWizard = () => {},
  onOpenFollowup = () => {},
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
  onToggleThStatus = () => {},
  TH_STATUSES = ['current', 'past', 'never'],
  nlemOnly,
  setNlemOnly,
  renalSafeOnly,
  setRenalSafeOnly,
  sortOrder,
  setSortOrder,
  compareList,
  onToggleCompare,
  onOpenDetail,
  onClearFilters,
  lang = 'th',
  t = DLD_TRANSLATIONS.th
}) {
  const [filtersOpen, setFiltersOpen] = useState(true);

  // Active filter count for the Filters button badge (matching Bronchodilator)
  const activeFilterCount = (
    (selectedClass !== 'all' ? 1 : 0) +
    (selectedIntensities.length > 0 ? 1 : 0) +
    (selectedCountries.length < REG_COUNTRIES.length ? 1 : 0) +
    (thStatus.length !== 1 || thStatus[0] !== 'current' ? 1 : 0) +
    (nlemOnly ? 1 : 0) +
    (renalSafeOnly ? 1 : 0) +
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
  if (selectedCountries.length < REG_COUNTRIES.length) {
    activeFilterChips.push({
      key: 'countries',
      label: `${lang === 'en' ? 'Country' : 'ประเทศ'}: ${selectedCountries.map(c => c.toUpperCase()).join(', ')}`,
      onRemove: () => onToggleAllCountries()
    });
  }
  if (thStatus.length !== 1 || thStatus[0] !== 'current') {
    activeFilterChips.push({
      key: 'thStatus',
      label: `${t.thRegLabel}: ${thStatus.map(s => t.thRegOpts[s]).join(', ')}`,
      onRemove: () => onToggleThStatus('current')
    });
  }
  if (nlemOnly) {
    activeFilterChips.push({
      key: 'nlem',
      label: t.nlemFilter,
      onRemove: () => setNlemOnly(false)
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
        <div className="grid grid-cols-3 sm:grid-cols-5 gap-1.5 sm:gap-2 w-full">
          <button
            onClick={onOpenCalculator}
            className="flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1.5 bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/40 dark:hover:bg-rose-950/70 border border-rose-200 dark:border-rose-900 text-rose-700 dark:text-rose-300 px-1.5 py-1.5 sm:px-3 sm:py-2 rounded-xl font-bold shadow-xs transition-all active:scale-95 text-[11px] sm:text-sm leading-tight cursor-pointer"
            title={t.calculatorBtn}
            aria-label={t.calculatorBtn}
          >
            <CalculatorIcon className="w-4 h-4 shrink-0" />
            <span className="sm:hidden">{t.calcShort}</span>
            <span className="hidden sm:inline truncate">{t.calculatorBtn}</span>
          </button>
          <button
            onClick={onOpenWizard}
            className="flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1.5 bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/40 dark:hover:bg-emerald-950/70 border border-emerald-200 dark:border-emerald-900 text-emerald-700 dark:text-emerald-300 px-1.5 py-1.5 sm:px-3 sm:py-2 rounded-xl font-bold shadow-xs transition-all active:scale-95 text-[11px] sm:text-sm leading-tight cursor-pointer"
            title={t.wizardBtn}
            aria-label={t.wizardBtn}
          >
            <CompassIcon className="w-4 h-4 shrink-0" />
            <span className="sm:hidden">{t.wizardShort}</span>
            <span className="hidden sm:inline truncate">{t.wizardBtn}</span>
          </button>
          <button
            onClick={onOpenFollowup}
            className="flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1.5 bg-violet-50 hover:bg-violet-100 dark:bg-violet-950/40 dark:hover:bg-violet-950/70 border border-violet-200 dark:border-violet-900 text-violet-700 dark:text-violet-300 px-1.5 py-1.5 sm:px-3 sm:py-2 rounded-xl font-bold shadow-xs transition-all active:scale-95 text-[11px] sm:text-sm leading-tight cursor-pointer"
            title={t.followupBtn}
            aria-label={t.followupBtn}
          >
            <ActivityIcon className="w-4 h-4 shrink-0" />
            <span className="sm:hidden">{t.followupShort}</span>
            <span className="hidden sm:inline truncate">{t.followupBtn}</span>
          </button>
          <button
            onClick={onOpenSimulator}
            data-open-simulator
            className="flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1.5 bg-sky-50 hover:bg-sky-100 dark:bg-sky-950/40 dark:hover:bg-sky-950/70 border border-sky-200 dark:border-sky-900 text-sky-700 dark:text-sky-300 px-1.5 py-1.5 sm:px-3 sm:py-2 rounded-xl font-bold shadow-xs transition-all active:scale-95 text-[11px] sm:text-sm leading-tight cursor-pointer"
            title={t.simBtn}
            aria-label={t.simBtn}
          >
            <ArrowUpDownIcon className="w-4 h-4 shrink-0" />
            <span className="sm:hidden">{t.simShort}</span>
            <span className="hidden sm:inline truncate">{t.simBtn}</span>
          </button>
          <button
            onClick={onOpenCompare}
            data-open-compare
            className="flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1.5 bg-amber-50 hover:bg-amber-100 dark:bg-amber-950/40 dark:hover:bg-amber-950/70 border border-amber-200 dark:border-amber-900 text-amber-800 dark:text-amber-300 px-1.5 py-1.5 sm:px-3 sm:py-2 rounded-xl font-bold shadow-xs transition-all active:scale-95 text-[11px] sm:text-sm leading-tight cursor-pointer"
            title={t.cmpBtn}
            aria-label={t.cmpBtn}
          >
            <BookOpenIcon className="w-4 h-4 shrink-0" />
            <span className="sm:hidden">{t.cmpShort}</span>
            <span className="hidden sm:inline truncate">{t.cmpBtn}</span>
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
      {filtersOpen && (
        <div className="bg-white dark:bg-slate-900 p-3 sm:p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-2.5 animate-in fade-in duration-150">

        {/* Drug Class Filter Chips */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          {DLD_DRUG_CLASSES.map(cls => (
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

        {/* Secondary Filters: Countries Availability, Statin Intensity & Quick Toggles */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100 dark:border-slate-800/60 text-xs">
          {/* Countries Filter Toggle Group (matching Bronchodilator app) */}
          <div className="flex bg-slate-100 dark:bg-slate-800 p-0.5 rounded-xl border border-slate-200 dark:border-slate-700 items-center h-7 gap-0.5 shadow-2xs">
            <span className="pl-1.5 pr-0.5 text-[10px] font-bold text-slate-400 dark:text-slate-500 whitespace-nowrap">
              {t.countriesLabel}:
            </span>
            <button
              onClick={onToggleAllCountries}
              className={`h-full px-1.5 rounded-lg flex items-center justify-center text-[10px] font-bold transition-all whitespace-nowrap cursor-pointer ${
                selectedCountries.length === REG_COUNTRIES.length
                  ? 'bg-slate-700 text-white shadow-2xs'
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
                ? ['bg-emerald-600 text-white shadow-2xs', 'text-emerald-700 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-950/40']
                : k === 'past'
                ? ['bg-amber-500 text-white shadow-2xs', 'text-amber-700 dark:text-amber-300 hover:bg-amber-50 dark:hover:bg-amber-950/40']
                : ['bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-600', 'text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'];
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
          <div className="flex bg-slate-100 dark:bg-slate-800 p-0.5 rounded-xl border border-slate-200 dark:border-slate-700 items-center h-7 gap-0.5 shadow-2xs" data-nlem-group>
            <button
              onClick={() => setNlemOnly(!nlemOnly)}
              title={lang === 'en' ? 'Show only medicines in Thailand NLEM (National List of Essential Medicines)' : 'แสดงเฉพาะยาในบัญชียาหลักแห่งชาติ'}
              className={`h-full px-2 rounded-lg flex items-center justify-center gap-1 text-[10px] font-bold transition-all whitespace-nowrap cursor-pointer ${
                nlemOnly
                  ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-900'
                  : 'text-emerald-700 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-950/40'
              }`}
            >
              <CheckIcon className="w-3 h-3" />
              <span>{t.nlemFilter || (lang === 'en' ? 'NLEM Only' : 'บัญชียาหลัก (NLEM)')}</span>
            </button>
          </div>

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
              <CheckIcon className="w-3 h-3" />
              <span>{t.renalSafeFilter || (lang === 'en' ? 'Renal Safe' : 'ปลอดภัยในโรคไต')}</span>
            </button>
          </div>

          {(searchTerm || selectedClass !== 'all' || selectedIntensities.length > 0 || selectedCountries.length < REG_COUNTRIES.length || thStatus.length !== 1 || thStatus[0] !== 'current' || nlemOnly || renalSafeOnly) && (
            <button
              onClick={onClearFilters}
              className="text-rose-600 dark:text-rose-400 hover:underline font-semibold ml-auto cursor-pointer text-xs"
            >
              {t.clearAll}
            </button>
          )}
        </div>
      </div>
      )} {/* End filtersOpen */}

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
            {t.noDrugsFound}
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
          {drugs.map(drug => (
            <DrugTileCard
              key={drug.id}
              drug={drug}
              lang={lang}
              t={t}
              regions={selectedCountries}
              isComparing={compareList.some(d => d.id === drug.id)}
              onToggleCompare={onToggleCompare}
              onOpenDetail={onOpenDetail}
            />
          ))}
        </div>
      )}

      {/* VIEW MODE 2: LIST VIEW */}
      {viewMode === 'list' && drugs.length > 0 && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800/80 overflow-hidden shadow-xs">
          {drugs.map(drug => {
            const isComparing = compareList.some(d => d.id === drug.id);
            return (
              <div
                key={drug.id}
                onClick={() => onOpenDetail(drug)}
                className={`p-3.5 sm:p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer transition-colors flex items-center justify-between gap-3 ${
                  isComparing ? 'bg-indigo-50/20 dark:bg-indigo-950/20' : ''
                }`}
              >
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  <div className="p-1.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-100 dark:border-slate-800 shrink-0 shadow-2xs">
                    <DrugPicture drug={drug} className="w-10 h-10" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5 mb-1">
                      <span className="text-sm font-bold text-slate-900 dark:text-white hover:text-teal-600 transition-colors">
                        {drug.name}
                      </span>
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        ({drug.genericName})
                      </span>

                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md border ${
                        drug.nlem === 'ก'
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950 dark:text-emerald-300'
                          : drug.nlem === 'ค' || drug.nlem === 'จ2'
                          ? 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950 dark:text-blue-300'
                          : 'bg-slate-100 text-slate-500 border-slate-200 dark:bg-slate-800 dark:text-slate-400'
                      }`}>
                        {drug.nlem === 'non-nlem' ? (lang === 'en' ? 'Non-NLEM' : 'ยานอกบัญชี') : `${lang === 'en' ? 'NLEM ' : 'บัญชี '}${nlemLetter(drug.nlem, lang)}`}
                      </span>
                    </div>

                    {/* Countries Availability */}
                    <div className="flex items-center gap-1.5 my-1">
                      <CountryLines drug={drug} t={t} lang={lang} regions={selectedCountries} />
                    </div>

                    {drug.intensityDosing ? (
                      <div className="flex flex-wrap items-center gap-1.5 mt-1 text-[11px]">
                        {drug.intensityDosing.low && (
                          <span className="px-1.5 py-0.5 rounded-md bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-900 font-medium">
                            Low (&lt;30%): <strong>{formatDose(drug.intensityDosing.$1, lang)}</strong>
                          </span>
                        )}
                        {drug.intensityDosing.moderate && (
                          <span className="px-1.5 py-0.5 rounded-md bg-amber-50 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-200 dark:border-amber-900 font-medium">
                            Mod (30-49%): <strong>{formatDose(drug.intensityDosing.moderate, lang)}</strong>
                          </span>
                        )}
                        {drug.intensityDosing.high && (
                          <span className="px-1.5 py-0.5 rounded-md bg-rose-50 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300 border border-rose-200 dark:border-rose-900 font-medium">
                            High (≥50%): <strong>{formatDose(drug.intensityDosing.high, lang)}</strong>
                          </span>
                        )}
                        <span className="font-semibold text-teal-700 dark:text-teal-400 ml-1">
                          LDL {formatLdlEffect(drug.ldlEffect, lang)}
                        </span>
                        <span className="text-slate-400">• {drug.brandNames.slice(0, 3).join(', ')}</span>
                      </div>
                    ) : (
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 dark:text-slate-400 mt-1">
                        <span className="font-semibold text-teal-700 dark:text-teal-400">
                          {formatLdlEffect(drug.ldlEffect, lang)}
                        </span>
                        <span>•</span>
                        <span className="font-medium text-slate-800 dark:text-slate-200">
                          {lang === 'en' ? 'Dose: ' : 'ขนาด: '} {drug.nonStatinDose ? formatDose(drug.nonStatinDose, lang) : getDoseDisplay(drug, lang)}
                        </span>
                        <span>•</span>
                        <span className="text-slate-400">{formatNonStatinRole(drug, lang) || drug.brandNames.slice(0, 3).join(', ')}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex items-center space-x-2 shrink-0">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleCompare(drug);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold border flex items-center space-x-1 cursor-pointer ${
                      isComparing
                        ? 'bg-indigo-600 text-white border-indigo-600'
                        : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-indigo-300'
                    }`}
                  >
                    {isComparing ? <CheckIcon className="w-3.5 h-3.5" /> : <CompareIcon className="w-3.5 h-3.5" />}
                    <span>{isComparing ? t.compared : t.compare}</span>
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenDetail(drug);
                    }}
                    className="p-1.5 text-slate-400 hover:text-teal-600 cursor-pointer"
                  >
                    <ChevronRightIcon className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* VIEW MODE 3: TABLE VIEW */}
      {viewMode === 'table' && drugs.length > 0 && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden">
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
                              {drug.brandNames.join(', ')}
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
                        <CountryLines drug={drug} t={t} lang={lang} regions={selectedCountries} />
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
                            {drug.intensityDosing.low && (
                              <span className="inline-block px-1.5 py-0.5 rounded-md text-[10px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-900">
                                Low (&lt;30%)
                              </span>
                            )}
                            {drug.intensityDosing.moderate && (
                              <span className="inline-block px-1.5 py-0.5 rounded-md text-[10px] font-bold bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 border border-amber-200 dark:border-amber-900">
                                Mod (30-49%)
                              </span>
                            )}
                            {drug.intensityDosing.high && (
                              <span className="inline-block px-1.5 py-0.5 rounded-md text-[10px] font-bold bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 border border-rose-200 dark:border-rose-900">
                                High (≥50%)
                              </span>
                            )}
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
function ThaiCvRiskCalculatorTab({ onSelectDrugTab, onShowToast, lang = 'th', t = DLD_TRANSLATIONS.th }) {
  const isEn = lang === 'en';
  const [model, setModel] = useState('lab'); // 'lab' | 'nonLab' | 'waist'
  const [age, setAge] = useState(55);
  const [sex, setSex] = useState('male');
  const [smoking, setSmoking] = useState(false);
  const [dm, setDm] = useState(false);
  const [sbp, setSbp] = useState(135);
  const [tc, setTc] = useState(220);
  const [hdl, setHdl] = useState(45);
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

  const riskDisplay = calculatedRisk > 30 ? '> 30' : calculatedRisk; // official calculator shows "over 30"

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
- DM age > 40 with ≥ 2 risk factors: ${hasDmTargetOrgan ? 'Yes' : 'No'}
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
- DM age > 40 with ≥ 2 risk factors: ${hasDmTargetOrgan ? 'ใช่' : 'ไม่มี'}
- Familial hypercholesterolemia: ${hasFh ? 'ใช่' : 'ไม่มี'}

ผลการประเมินความเสี่ยง Thai CV Risk 10 ปี: ${riskDisplay}%
ระดับความเสี่ยง: ${isEn ? (riskCategory.nameEn || riskCategory.nameTh) : riskCategory.nameTh}
เป้าหมายการรักษา:
- ระดับเป้าหมาย LDL-C: ${riskCategory.targetLdl} (${riskCategory.reductionNeeded})
- ระดับเป้าหมาย Non-HDL-C: ${riskCategory.targetNonHdl}
แนวทางการรักษาแนะนำ: ${riskCategory.treatment}
อ้างอิง: Thai Dyslipidemia Guidelines (TAS/RCPT) & Rama Thai CV Risk Score`;

    navigator.clipboard.writeText(text);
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
                    {isEn ? "CKD stage 3a-5, not on dialysis (age ≥ 50, LDL-C > 100)" : "CKD ระยะ 3a-5 ที่ไม่ได้ฟอกไต (อายุ ≥ 50 ปี, LDL-C > 100)"}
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
                    {isEn ? "Diabetes age > 40 with ≥ 2 ASCVD risk factors" : "เบาหวานอายุ > 40 ปี ที่มีปัจจัยเสี่ยง ASCVD ≥ 2 ข้อ"}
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
                {riskDisplay}%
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
                <span className="font-bold">{isEn ? "< 100 mg/dL (if treated)" : "< 100 mg/dL (ถ้าเริ่มยา)"}</span>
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
function LdlSimulatorTab({ lang = 'th' }) {
  const isEn = lang === 'en';
  const [baseline, setBaseline] = useState(160);
  const [riskId, setRiskId] = useState('ascvd');
  const [ids, setIds] = useState(['statin_high']);
  const [gl, setGl] = useState('rcpt');
  const pickGl = (id) => { setGl(id); setRiskId(simGroups(id)[0].id); };
  const base = Math.min(Math.max(Number(baseline) || 0, 1), 1000);
  const r = simulateLdl(base, ids, riskId, gl);
  // one statin intensity and one PCSK9-directed drug at a time
  const toggle = (agent) => setIds(prev => prev.includes(agent.id)
    ? prev.filter(id => id !== agent.id)
    : [...prev.filter(id => LDL_AGENTS.find(a => a.id === id).group !== agent.group), agent.id]);
  const unknown = isEn ? 'Unknown' : 'ไม่ทราบ';
  const span = (v) => Math.round(v[0]) === Math.round(v[1]) ? String(Math.round(v[0])) : `${Math.round(v[0])}-${Math.round(v[1])}`;
  const pct = (v) => (v ? `−${span(v)}%` : unknown);
  // each drug's own figures, shown whatever else is picked
  const own = (a) => a.group === 'statin'
    ? pct(a.alone)
    : `${isEn ? 'on statin' : 'ร่วมกับ statin'} ${pct(a.on)} · ${isEn ? 'alone' : 'ยาเดี่ยว'} ${pct(a.alone)}`;
  const picked = LDL_AGENTS.filter(a => ids.includes(a.id));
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
    <a key={t.text} href={`https://doi.org/${t.doi}`} target="_blank" rel="noopener noreferrer" className="block mt-0.5 text-[11px] text-slate-500 dark:text-slate-400 underline decoration-dotted break-words">{t.text}</a>
  ));

  return (
    <div className="max-w-3xl mx-auto space-y-4 text-xs">
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="font-bold text-slate-700 dark:text-slate-300">{isEn ? 'Targets by' : 'เป้าหมายตาม'}</span>
        {GUIDELINES.map(g => (
          <button key={g.id} type="button" onClick={() => pickGl(g.id)} aria-pressed={g.id === gl} data-sim-gl={g.id}
            className={`px-3 py-1 rounded-full font-bold border cursor-pointer ${g.id === gl ? g.badge : 'bg-slate-100 text-slate-500 border-transparent dark:bg-slate-800 dark:text-slate-400'}`}>
            {g.name}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <label className="block">
          <span className="block font-bold text-slate-700 dark:text-slate-300 mb-1">{isEn ? 'Baseline LDL-C before treatment (mg/dL)' : 'LDL-C เริ่มต้นก่อนรักษา (mg/dL)'}</span>
          <input type="number" inputMode="numeric" min="1" max="1000" value={baseline} onChange={(e) => setBaseline(e.target.value)}
            className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-base font-bold" />
        </label>
        <label className="block">
          <span className="block font-bold text-slate-700 dark:text-slate-300 mb-1">{isEn ? 'Risk group' : 'กลุ่มความเสี่ยง'}</span>
          <select value={riskId} onChange={(e) => setRiskId(e.target.value)}
            className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-semibold">
            {simGroups(gl).map(c => <option key={c.id} value={c.id}>{isEn ? c.nameEn : c.nameTh}</option>)}
          </select>
        </label>
      </div>

      {/* Result */}
      <div data-sim-result className={`rounded-2xl border p-4 ${tone}`}>
        {picked.length > 1 && <div className="mb-2 text-center font-bold text-slate-700 dark:text-slate-300">{isEn ? 'Combination (trial figures only)' : 'สูตรร่วม (เฉพาะตัวเลขจากการศึกษา)'}</div>}
        <div className="grid grid-cols-3 gap-2 text-center">
          {cell(isEn ? 'Projected LDL-C' : 'LDL-C ที่คาดว่าจะได้', r.projected ? span(r.projected) : unknown)}
          {cell(isEn ? 'Lowering' : 'ลดลง', r.kind === 'total' || r.kind === 'none' ? `${span(r.range)}%` : unknown)}
          <div>
            {cell(isEn ? 'Target' : 'เป้าหมาย', `<${r.target}`)}
            {r.minPct > 0 && <div className="text-[10px] text-slate-500">{isEn ? `and ≥ ${r.minPct}% lowering` : `และลด ≥ ${r.minPct}%`}</div>}
            <SourceBadge id={gl} />
          </div>
        </div>
        <p className="mt-2 text-center font-bold text-slate-900 dark:text-white">{verdict}</p>
        {r.kind === 'addon' && (
          <p data-sim-addon className="mt-1 text-center text-slate-700 dark:text-slate-300">
            {isEn
              ? `Trial figure: ${span(r.range)}% further lowering on top of background therapy. No trial figure for the total from untreated LDL-C.`
              : `ตัวเลขจากการศึกษา: ลดเพิ่มอีก ${span(r.range)}% จากยาที่ใช้อยู่ ไม่มีตัวเลขผลรวมจาก LDL-C ก่อนรักษา`}
          </p>
        )}
        {picked.length > 1 && <div className="text-center">{sources(r.trials)}</div>}
        {picked.length > 0 && (
          <ul data-sim-separate className="mt-3 pt-2 border-t border-slate-200 dark:border-slate-700 space-y-0.5 text-slate-700 dark:text-slate-300">
            {picked.map(a => <li key={a.id} className="flex flex-wrap justify-between gap-x-2"><span>{a.name}</span><span className="font-bold">{own(a)}</span></li>)}
          </ul>
        )}
      </div>

      {/* Drug picker with each drug's own figures and trials */}
      <div className="space-y-1.5">
        {LDL_AGENTS.map(a => {
          const on = ids.includes(a.id);
          return (
            <div key={a.id} className={`rounded-xl border p-2.5 ${on ? 'bg-teal-50 border-teal-300 dark:bg-teal-950/50 dark:border-teal-800' : 'bg-white border-slate-200 dark:bg-slate-900 dark:border-slate-700'}`}>
              <button type="button" onClick={() => toggle(a)} aria-pressed={on} data-sim-agent={a.id} className="w-full flex flex-wrap items-center justify-between gap-x-2 text-left cursor-pointer">
                <span className="font-bold text-sm text-slate-900 dark:text-white">{on ? '✓ ' : '+ '}{a.name}</span>
                <span className="font-black text-teal-700 dark:text-teal-300">{own(a)}</span>
              </button>
              {sources(a.trials)}
            </div>
          );
        })}
      </div>

      <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
        {isEn
          ? 'Trial averages in the trial patients; response differs, so recheck lipids 4-12 weeks after any change. Combinations without a direct trial figure are shown as unknown. Targets follow RCPT 2024.'
          : 'เป็นค่าเฉลี่ยจากผู้ป่วยในการศึกษา ผู้ป่วยแต่ละรายตอบสนองต่างกัน ควรตรวจไขมันซ้ำ 4-12 สัปดาห์หลังปรับยา สูตรร่วมที่ไม่มีตัวเลขจากการศึกษาจะแสดงว่าไม่ทราบ เป้าหมายตาม RCPT 2024'}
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
  const topic = COMPARE_TOPICS.find(x => x.id === topicId);
  return (
    <div className="max-w-3xl mx-auto space-y-3 text-xs">
      <div className="flex flex-wrap gap-1.5">
        {COMPARE_TOPICS.map(x => (
          <button key={x.id} type="button" onClick={() => setTopicId(x.id)} aria-pressed={x.id === topicId} data-cmp-topic={x.id}
            className={`px-3 py-1 rounded-full font-semibold border cursor-pointer ${x.id === topicId ? 'bg-teal-100 text-teal-800 border-teal-200 dark:bg-teal-950 dark:text-teal-300 dark:border-teal-900' : 'bg-slate-100 text-slate-600 border-transparent dark:bg-slate-800 dark:text-slate-400'}`}>
            {isEn ? x.en : x.th}
          </button>
        ))}
      </div>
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
  );
}

// ==========================================
// TAB 3: INITIAL TREATMENT WIZARD
// ==========================================
function TreatmentWizardTab({ onOpenDrugDetail, lang = 'th', t = DLD_TRANSLATIONS.th }) {
  const isEn = lang === 'en';
  const [currentStep, setCurrentStep] = useState(1);
  const [hasAscvd, setHasAscvd] = useState(false);
  const [isVeryHighTg, setIsVeryHighTg] = useState(false);
  const [isLdlOver190, setIsLdlOver190] = useState(false);
  const [isAcs, setIsAcs] = useState(false);
  const [isFh, setIsFh] = useState(false);
  const [hasDm2rf, setHasDm2rf] = useState(false);
  const [baselineLdl, setBaselineLdl] = useState(160);
  const [renalStatus, setRenalStatus] = useState('normal'); // 'normal' | 'ckd3' | 'ckd45'
  const [hivPi, setHivPi] = useState(false);

  // Calculate needed % reduction
  const targetLdl = hasAscvd ? (isAcs ? 55 : 70) : (isFh || hasDm2rf) ? 70 : 100; // RCPT 2024
  const neededReductionPercent = Math.max(Math.round(((baselineLdl - targetLdl) / baselineLdl) * 100), 0);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Wizard Header */}
      <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
        <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center space-x-2">
          <CompassIcon className="w-5 h-5 text-teal-600" />
          <span>{isEn ? "Initial Treatment Selection Wizard" : "แนวทางการเริ่มต้นยาทีละขั้นตอน (Initial Treatment Wizard)"}</span>
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          {isEn ? "Clinical decision support to select starting statin intensity, dosage, and combination therapy" : "ระบบช่วยตัดสินใจทางคลินิกเพื่อเลือกสูตรยาและขนาดยาเริ่มต้นที่ตรงตามเป้าหมายและสิทธิ์การรักษาของคนไข้"}
        </p>

        {/* Step Indicator Tracker */}
        <div className="grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
          {[
            { num: 1, labelTh: 'คัดกรองเร่งด่วน', labelEn: 'Emergency Screen' },
            { num: 2, labelTh: 'ข้อมูลและค่าไต', labelEn: 'Profile & Renal' },
            { num: 3, labelTh: 'สูตรยาที่แนะนำ', labelEn: 'Recommended Therapy' }
          ].map(s => (
            <button
              key={s.num}
              onClick={() => setCurrentStep(s.num)}
              className={`p-2 sm:p-2.5 rounded-xl text-center text-[11px] sm:text-xs leading-tight font-bold transition-all border break-words ${
                currentStep === s.num
                  ? 'bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300 border border-teal-200 dark:border-teal-900'
                  : currentStep > s.num
                  ? 'bg-teal-50 dark:bg-teal-950/40 border-teal-200 dark:border-teal-800 text-teal-700 dark:text-teal-300'
                  : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700 text-slate-400'
              }`}
            >
              <span>{isEn ? `Step ${s.num}: ${s.labelEn}` : `ขั้นที่ ${s.num}: ${s.labelTh}`}</span>
            </button>
          ))}
        </div>
      </div>

      {/* STEP 1: Emergency & High Risk Screen */}
      {currentStep === 1 && (
        <div className="bg-white dark:bg-slate-900 p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4 animate-in fade-in">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center space-x-2">
            <span className="w-6 h-6 rounded-full bg-teal-100 text-teal-700 dark:bg-teal-900 dark:text-teal-300 inline-flex items-center justify-center text-xs font-bold">1</span>
            <span>{isEn ? "Step 1: Emergency Screening & High-Risk Red Flags" : "ตรวจสอบภาวะฉุกเฉินหรือความผิดปกติระดับวิกฤต (Red Flags)"}</span>
          </h3>

          <div className="space-y-3 text-xs">
            {/* Red Flag 1: ASCVD */}
            <label className={`flex items-start space-x-3 p-3.5 rounded-xl border cursor-pointer transition-colors ${
              hasAscvd ? 'bg-rose-50/80 dark:bg-rose-950/40 border-rose-400' : 'border-slate-200 dark:border-slate-700'
            }`}>
              <input
                type="checkbox"
                checked={hasAscvd}
                onChange={(e) => setHasAscvd(e.target.checked)}
                className="rounded text-rose-600 focus:ring-rose-500 w-4 h-4 mt-0.5"
              />
              <div>
                <span className="font-bold text-slate-900 dark:text-white block text-sm">
                  {isEn ? "1. Established ASCVD (CAD, ACS, PCI/CABG, Stroke, TIA, PAD)" : "1. ผู้ป่วยมีภาวะ Established ASCVD (โรคหลอดเลือดหัวใจหรือสมองตีบ)"}
                </span>
                <span className="text-slate-500 dark:text-slate-400 text-xs mt-0.5 block">
                  {isEn ? "History of Acute Coronary Syndrome, MI, Stable CAD, Stroke/TIA, or Peripheral Artery Disease" : "ประวัติ Acute Coronary Syndrome (ACS), กล้ามเนื้อหัวใจขาดเลือด, สโตรก/TIA, หรือหลอดเลือดแดงส่วนปลายตีบ (PAD)"}
                </span>
              </div>
            </label>

            {hasAscvd && (
              <label className={`flex items-start space-x-3 p-3 ml-6 rounded-xl border cursor-pointer transition-colors ${
                isAcs ? 'bg-rose-50/80 dark:bg-rose-950/40 border-rose-400' : 'border-slate-200 dark:border-slate-700'
              }`}>
                <input
                  type="checkbox"
                  checked={isAcs}
                  onChange={(e) => setIsAcs(e.target.checked)}
                  className="rounded text-rose-600 focus:ring-rose-500 w-4 h-4 mt-0.5"
                />
                <div>
                  <span className="font-bold text-slate-900 dark:text-white block">
                    {isEn ? "Acute coronary syndrome (target LDL-C < 55 mg/dL)" : "Acute coronary syndrome (เป้าหมาย LDL-C < 55 mg/dL)"}
                  </span>
                  <span className="text-slate-500 dark:text-slate-400 text-xs mt-0.5 block">
                    {isEn ? "Start high-intensity statin as early as possible regardless of LDL-C. Stroke/TIA: LDL-C ≥ 100 → high-intensity statin; < 100 → moderate-to-high." : "เริ่ม High-intensity Statin ให้เร็วที่สุดโดยไม่ต้องรอผล LDL-C. สโตรก/TIA: LDL-C ≥ 100 → High-intensity; < 100 → Moderate-High"}
                  </span>
                </div>
              </label>
            )}

            {/* Red Flag 2: Severe TG */}
            <label className={`flex items-start space-x-3 p-3.5 rounded-xl border cursor-pointer transition-colors ${
              isVeryHighTg ? 'bg-amber-50/80 dark:bg-amber-950/40 border-amber-400' : 'border-slate-200 dark:border-slate-700'
            }`}>
              <input
                type="checkbox"
                checked={isVeryHighTg}
                onChange={(e) => setIsVeryHighTg(e.target.checked)}
                className="rounded text-amber-600 focus:ring-amber-500 w-4 h-4 mt-0.5"
              />
              <div>
                <span className="font-bold text-amber-800 dark:text-amber-300 block text-sm">
                  {isEn ? "2. Severe Hypertriglyceridemia (TG ≥ 500 mg/dL)" : "2. ระดับ Triglyceride สูงวิกฤต (TG ≥ 500 mg/dL)"}
                </span>
                <span className="text-slate-500 dark:text-slate-400 text-xs mt-0.5 block">
                  {isEn ? "⚠️ Major risk: Acute Pancreatitis. Priority is to lower TG with Fenofibrate before addressing LDL-C." : "⚠️ ความเสี่ยงสำคัญคือ ตับอ่อนอักเสบเฉียบพลัน (Acute Pancreatitis) ต้องให้ความสำคัญอันดับหนึ่งก่อนการลด LDL"}
                </span>
              </div>
            </label>

            {/* Red Flag 3: Severe LDL */}
            <label className={`flex items-start space-x-3 p-3.5 rounded-xl border cursor-pointer transition-colors ${
              isLdlOver190 ? 'bg-blue-50/80 dark:bg-blue-950/40 border-blue-400' : 'border-slate-200 dark:border-slate-700'
            }`}>
              <input
                type="checkbox"
                checked={isLdlOver190}
                onChange={(e) => setIsLdlOver190(e.target.checked)}
                className="rounded text-blue-600 focus:ring-blue-500 w-4 h-4 mt-0.5"
              />
              <div>
                <span className="font-bold text-slate-900 dark:text-white block text-sm">
                  {isEn ? "3. Severe Isolated Hypercholesterolemia (Baseline LDL ≥ 190 mg/dL or TC > 310)" : "3. ระดับ LDL เริ่มต้นสูงเดี่ยวๆ มากกว่า 190 mg/dL (หรือ Total Chol > 310)"}
                </span>
                <span className="text-slate-500 dark:text-slate-400 text-xs mt-0.5 block">
                  {isEn ? "Suspect Familial Hypercholesterolemia (FH) -> High Risk, initiate High-Intensity Statin + Ezetimibe" : "สงสัยภาวะไขมันสูงจากกรรมพันธุ์ (Familial Hypercholesterolemia - HeFH) จัดเป็น High Risk ทันที"}
                </span>
              </div>
            </label>

            {/* Red Flag 4: FH */}
            <label className={`flex items-start space-x-3 p-3.5 rounded-xl border cursor-pointer transition-colors ${
              isFh ? 'bg-blue-50/80 dark:bg-blue-950/40 border-blue-400' : 'border-slate-200 dark:border-slate-700'
            }`}>
              <input
                type="checkbox"
                checked={isFh}
                onChange={(e) => setIsFh(e.target.checked)}
                className="rounded text-blue-600 focus:ring-blue-500 w-4 h-4 mt-0.5"
              />
              <div>
                <span className="font-bold text-slate-900 dark:text-white block text-sm">
                  {isEn ? "4. Familial hypercholesterolemia (FH)" : "4. Familial hypercholesterolemia (FH)"}
                </span>
                <span className="text-slate-500 dark:text-slate-400 text-xs mt-0.5 block">
                  {isEn ? "Target LDL-C < 70 mg/dL with ≥ 50% reduction (RCPT 2024)" : "เป้าหมาย LDL-C < 70 mg/dL และลด ≥ 50% (RCPT 2024)"}
                </span>
              </div>
            </label>

            {/* Red Flag 5: DM >= 2 risk factors */}
            <label className={`flex items-start space-x-3 p-3.5 rounded-xl border cursor-pointer transition-colors ${
              hasDm2rf ? 'bg-blue-50/80 dark:bg-blue-950/40 border-blue-400' : 'border-slate-200 dark:border-slate-700'
            }`}>
              <input
                type="checkbox"
                checked={hasDm2rf}
                onChange={(e) => setHasDm2rf(e.target.checked)}
                className="rounded text-blue-600 focus:ring-blue-500 w-4 h-4 mt-0.5"
              />
              <div>
                <span className="font-bold text-slate-900 dark:text-white block text-sm">
                  {isEn ? "5. Diabetes, age > 40, with ≥ 2 ASCVD risk factors" : "5. เบาหวาน อายุ > 40 ปี ที่มีปัจจัยเสี่ยง ASCVD ≥ 2 ข้อ"}
                </span>
                <span className="text-slate-500 dark:text-slate-400 text-xs mt-0.5 block">
                  {isEn ? "Target LDL-C < 70 mg/dL with ≥ 50% reduction (0-1 risk factors: < 100, ≥ 30%)" : "เป้าหมาย LDL-C < 70 mg/dL และลด ≥ 50% (ปัจจัยเสี่ยง 0-1 ข้อ: < 100, ลด ≥ 30%)"}
                </span>
              </div>
            </label>
          </div>

          <div className="flex justify-end pt-3">
            <button
              onClick={() => setCurrentStep(2)}
              className="px-5 py-2.5 bg-teal-600 text-white rounded-xl text-xs font-bold hover:bg-teal-700 transition-colors flex items-center space-x-1.5"
            >
              <span>{isEn ? "Next: Baseline Labs ›" : "ขั้นตอนถัดไป (ระบุค่าตรวจ)"}</span>
              <ChevronRightIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 2: Baseline Labs & Constraints */}
      {currentStep === 2 && (
        <div className="bg-white dark:bg-slate-900 p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-5 animate-in fade-in">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center space-x-2">
            <span className="w-6 h-6 rounded-full bg-teal-100 text-teal-700 dark:bg-teal-900 dark:text-teal-300 inline-flex items-center justify-center text-xs font-bold">2</span>
            <span>{isEn ? "Step 2: Baseline LDL-C & Organ Safety Assessment" : "ระบุระดับ LDL ปัจจุบันและการทำงานของไต"}</span>
          </h3>

          <div className="space-y-4 text-xs">
            {/* Baseline LDL Input */}
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-slate-700 dark:text-slate-300">{isEn ? "Patient Baseline LDL-C (mg/dL)" : "ระดับ LDL-C ก่อนเริ่มยา (Baseline LDL)"}</span>
                <span className="text-base font-bold text-teal-600 dark:text-teal-400">{baselineLdl} mg/dL</span>
              </div>
              <input
                type="range"
                min="70"
                max="300"
                step="5"
                value={baselineLdl}
                onChange={(e) => setBaselineLdl(Number(e.target.value))}
                className="w-full accent-teal-600"
              />
              <div className="flex justify-between text-[10px] text-slate-400">
                <span>70</span>
                <span>100</span>
                <span>130</span>
                <span>160</span>
                <span>190</span>
                <span>300 mg/dL</span>
              </div>
            </div>

            {/* Renal Function */}
            <div>
              <span className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                {isEn ? "Renal Function (eGFR / CrCl)" : "การทำงานของไต (Renal Function / eGFR)"}
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setRenalStatus('normal')}
                  className={`p-3 rounded-xl border text-left transition-colors ${
                    renalStatus === 'normal'
                      ? 'border-teal-500 bg-teal-50 dark:bg-teal-950/40 text-teal-900 dark:text-teal-200 font-bold'
                      : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  <div className="font-bold">{isEn ? "Normal or Mild CKD" : "ไตปกติหรือเสื่อมเล็กน้อย"}</div>
                  <div className="text-[10px] text-slate-500">eGFR ≥ 60 mL/min</div>
                </button>

                <button
                  type="button"
                  onClick={() => setRenalStatus('ckd3')}
                  className={`p-3 rounded-xl border text-left transition-colors ${
                    renalStatus === 'ckd3'
                      ? 'border-teal-500 bg-teal-50 dark:bg-teal-950/40 text-teal-900 dark:text-teal-200 font-bold'
                      : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  <div className="font-bold">{isEn ? "Moderate CKD (Stage 3)" : "CKD ระยะ 3"}</div>
                  <div className="text-[10px] text-slate-500">eGFR 30 - 59 mL/min</div>
                </button>

                <button
                  type="button"
                  onClick={() => setRenalStatus('ckd45')}
                  className={`p-3 rounded-xl border text-left transition-colors ${
                    renalStatus === 'ckd45'
                      ? 'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200 font-bold'
                      : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  <div className="font-bold text-rose-600">{isEn ? "Severe CKD / Dialysis" : "Severe CKD / ไตวาย"}</div>
                  <div className="text-[10px] text-slate-500">{isEn ? "eGFR < 30 or Dialysis" : "eGFR < 30 หรือฟอกไต"}</div>
                </button>
              </div>
            </div>

            {/* Special Population: HIV Protease Inhibitor */}
            <label className="flex items-center space-x-2 p-3 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/40 cursor-pointer">
              <input
                type="checkbox"
                checked={hivPi}
                onChange={(e) => setHivPi(e.target.checked)}
                className="rounded text-teal-600 focus:ring-teal-500 w-4 h-4"
              />
              <div>
                <span className="font-semibold text-slate-800 dark:text-slate-200 block">
                  {isEn ? "HIV Patient on Protease Inhibitors (e.g. Lopinavir, Darunavir, Atazanavir)" : "ผู้ป่วยติดเชื้อ HIV ที่ได้รับยาต้านไวรัสกลุ่ม Protease Inhibitors (เช่น Lopinavir, Darunavir, Atazanavir)"}
                </span>
                <span className="text-[11px] text-slate-500">
                  {isEn ? "Potent CYP3A4 inhibition: avoid Simvastatin/Atorvastatin; prefer Rosuvastatin or Pravastatin" : "มีปฏิกิริยายับยั้ง CYP3A4 รุนแรง จำเป็นต้องเลือก Statin ที่ไม่ผ่าน CYP3A4"}
                </span>
              </div>
            </label>
          </div>

          <div className="flex justify-between pt-3">
            <button
              onClick={() => setCurrentStep(1)}
              className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-xl text-xs font-semibold"
            >
              {isEn ? "‹ Back" : "ย้อนกลับ"}
            </button>
            <button
              onClick={() => setCurrentStep(3)}
              className="px-5 py-2.5 bg-teal-600 text-white rounded-xl text-xs font-bold hover:bg-teal-700 transition-colors flex items-center space-x-1.5"
            >
              <span>{isEn ? "View Recommended Regimen ›" : "ดูผลวิเคราะห์และสูตรยาแนะนำ"}</span>
              <ChevronRightIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: Recommended Regimen */}
      {currentStep === 3 && (
        <div className="bg-white dark:bg-slate-900 p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-5 animate-in fade-in">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center space-x-2">
              <span className="w-6 h-6 rounded-full bg-teal-600 text-white inline-flex items-center justify-center text-xs font-bold">3</span>
              <span>{isEn ? "Step 3: Recommended Drug Therapy & Dosing Strategy" : "สูตรยาและคำแนะนำทางคลินิกที่เหมาะสมที่สุด"}</span>
            </h3>
            <button
              onClick={() => setCurrentStep(1)}
              className="text-xs text-teal-600 hover:underline font-semibold"
            >
              {isEn ? "Reset" : "ปรับค่าใหม่"}
            </button>
          </div>

          {/* Special Scenario: Severe TG First */}
          {isVeryHighTg && (
            <div className="p-4 bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 rounded-2xl text-xs space-y-2">
              <div className="flex items-center space-x-1.5 font-bold text-amber-900 dark:text-amber-200">
                <AlertTriangleIcon className="w-4 h-4 text-amber-600" />
                <span>{isEn ? "Urgent Action for Severe Triglyceride ≥ 500 mg/dL:" : "คำแนะนำเร่งด่วนสำหรับภาวะ Triglyceride ≥ 500 mg/dL:"}</span>
              </div>
              <p className="text-amber-800 dark:text-amber-300 leading-relaxed">
                {isEn ? (
                  <>Primary objective is <strong>acute pancreatitis prevention</strong>. Prompt initiation of <strong>Fenofibrate 145-200 mg/day</strong> (NLEM Category C) with strict dietary fat/alcohol restriction is advised. Defer statin titration until TG drops &lt; 500 mg/dL, then reassess LDL targets.</>
                ) : (
                  <>เป้าหมายอันดับแรกคือ <strong>ป้องกันตับอ่อนอักเสบเฉียบพลัน</strong> แนะนำเริ่ม <strong>Fenofibrate 145-200 mg/day</strong> (NLEM บัญชี ค) พร้อมควบคุมอาหารไขมันต่ำและงดแอลกอฮอล์เด็ดขาด ชะลอการให้ Statin ไว้ก่อนจนกว่าระดับ TG จะลดลงต่ำกว่า 500 mg/dL จึงเริ่มประเมินเป้าหมาย LDL ต่อไป</>
                )}
              </p>
              <div className="text-[11px] text-amber-700 dark:text-amber-400 font-semibold">
                {isEn ? "⚠️ Gemfibrozil is strictly contraindicated with any statin (severe rhabdomyolysis risk). Use Fenofibrate if combination is needed." : "⚠️ ห้ามใช้ Gemfibrozil ร่วมกับ Statin เด็ดขาด หากต้องใช้คู่กันต้องเป็น Fenofibrate เท่านั้น"}
              </div>
            </div>
          )}

          {/* Goal Metrics Banner */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-slate-50 dark:bg-slate-800/60 p-4 rounded-xl text-xs">
            <div>
              <span className="text-[10px] text-slate-400 font-bold uppercase block">Baseline LDL</span>
              <span className="text-base font-bold text-slate-800 dark:text-slate-200">{baselineLdl} mg/dL</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 font-bold uppercase block">Target LDL Goal</span>
              <span className="text-base font-black text-rose-600 dark:text-rose-400">&lt; {targetLdl} mg/dL</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 font-bold uppercase block">{isEn ? "Required Reduction" : "ต้องการลด LDL"}</span>
              <span className="text-base font-bold text-teal-600 dark:text-teal-400">{isEn ? `${neededReductionPercent}% reduction` : `ลดลง ${neededReductionPercent}%`}</span>
            </div>
          </div>

          {/* Recommended Drugs Cards */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
              {isEn ? "Recommended Lipid-Lowering Regimens (Matching NLEM & Renal Safety):" : "ยาลดไขมันทางเลือกที่แนะนำ (ตามเกณฑ์ NLEM และความปลอดภัยของไต):"}
            </h4>

            {/* Option 1: Atorvastatin (High/Moderate Intensity) */}
            <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/40 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div>
                <div className="flex items-center space-x-2">
                  <span className="font-bold text-slate-900 dark:text-white text-sm">Atorvastatin</span>
                  <span className="text-[10px] px-1.5 py-0.2 rounded-md bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 font-bold">
                    {neededReductionPercent >= 50 ? '40 - 80 mg/day (High)' : '20 - 40 mg/day (Mod)'}
                  </span>
                  <span className="text-[10px] px-1.5 py-0.2 rounded-md bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300 font-bold">                    {isEn ? 'NLEM C' : 'NLEM ค'}                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  {isEn ? (
                    <>Reduces LDL by ~50% • <strong>Safest in renal impairment / hemodialysis</strong>; hepatic elimination, no renal dose adjustment required</>
                  ) : (
                    <>ลด LDL ได้ ~50% • <strong>ปลอดภัยที่สุดในโรคไต/ฟอกเลือด</strong> ขับออกทางตับ ไม่ต้องปรับลดขนาด</>
                  )}
                </p>
              </div>
              <button
                onClick={() => onOpenDrugDetail('atorvastatin')}
                className="px-3 py-1.5 bg-teal-50 dark:bg-teal-950 text-teal-700 dark:text-teal-300 border border-teal-200 dark:border-teal-800 rounded-lg text-xs font-bold hover:bg-teal-100"
              >
                {isEn ? "View Drug" : "ดูข้อมูลยา"}
              </button>
            </div>

            {/* Option 2: Rosuvastatin (High Intensity) */}
            <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/40 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div>
                <div className="flex items-center space-x-2">
                  <span className="font-bold text-slate-900 dark:text-white text-sm">Rosuvastatin</span>
                  <span className="text-[10px] px-1.5 py-0.2 rounded-md bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 font-bold">
                    {renalStatus === 'ckd45' ? (isEn ? '5 - 10 mg/day (CKD 4-5)' : '5 - 10 mg/day (ไตเสื่อม)') : '10 - 20 mg/day'}
                  </span>
                  <span className="text-[10px] px-1.5 py-0.2 rounded-md bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300 font-bold">
                    {isEn ? 'NLEM C' : 'NLEM ค'}
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  {isEn ? "Highest LDL efficacy (50-60%) • Non-CYP3A4 metabolism with minimal drug interactions (max 10 mg/day in severe renal impairment)" : "ลด LDL ได้สูงที่สุด (50-60%) • ไม่ผ่าน CYP3A4 จึงมี drug interactions น้อย (ในไตเสื่อมรุนแรงไม่เกิน 10 mg)"}
                </p>
              </div>
              <button
                onClick={() => onOpenDrugDetail('rosuvastatin')}
                className="px-3 py-1.5 bg-teal-50 dark:bg-teal-950 text-teal-700 dark:text-teal-300 border border-teal-200 dark:border-teal-800 rounded-lg text-xs font-bold hover:bg-teal-100"
              >
                {isEn ? "View Drug" : "ดูข้อมูลยา"}
              </button>
            </div>

            {/* Option 3: Simvastatin (First line for moderate risk / NLEM A) */}
            {neededReductionPercent < 45 && renalStatus !== 'ckd45' && !hivPi && (
              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/40 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-slate-900 dark:text-white text-sm">Simvastatin</span>
                    <span className="text-[10px] px-1.5 py-0.2 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 font-bold">
                      {isEn ? "20 - 40 mg at bedtime" : "20 - 40 mg ก่อนนอน"}
                    </span>
                    <span className="text-[10px] px-1.5 py-0.2 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 font-bold">
                      {isEn ? "NLEM A (Core first-line)" : "NLEM ก (ยาพื้นฐานอันดับ 1)"}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    {isEn ? "Reduces LDL by ~30-40% • Take at bedtime, highly cost-effective, fully covered under all healthcare schemes" : "ลด LDL ได้ ~30-40% • ทานก่อนนอน ราคาประหยัด เบิกได้ทุกสิทธิการรักษา"}
                  </p>
                </div>
                <button
                  onClick={() => onOpenDrugDetail('simvastatin')}
                  className="px-3 py-1.5 bg-teal-50 dark:bg-teal-950 text-teal-700 dark:text-teal-300 border border-teal-200 dark:border-teal-800 rounded-lg text-xs font-bold hover:bg-teal-100"
                >
                  {isEn ? "View Drug" : "ดูข้อมูลยา"}
                </button>
              </div>
            )}

            {/* Option 4: HIV Special case Pravastatin */}
            {hivPi && (
              <div className="p-4 rounded-xl border border-blue-300 dark:border-blue-800 bg-blue-50/60 dark:bg-blue-950/30 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-blue-900 dark:text-blue-200 text-sm">{isEn ? "Pravastatin (Preferred in HIV Protease Inhibitor regimens)" : "Pravastatin (ตัวเลือกสำคัญใน HIV PI)"}</span>
                    <span className="text-[10px] px-1.5 py-0.2 rounded-md bg-blue-200 text-blue-900 font-bold">
                      {isEn ? "20 - 40 mg at bedtime" : "20 - 40 mg ก่อนนอน"}
                    </span>
                    <span className="text-[10px] px-1.5 py-0.2 rounded-md bg-blue-100 text-blue-800 font-bold">
                      {isEn ? "NLEM J2" : "NLEM จ2"}
                    </span>
                  </div>
                  <p className="text-xs text-blue-800 dark:text-blue-300 mt-1">
                    {isEn ? "No hepatic CYP metabolism; safest statin profile when combined with HIV protease inhibitors" : "ไม่ผ่านเอนไซม์ CYP ในตับเลย จึงปลอดภัยสูงสุดเมื่อใช้ร่วมกับยาต้านไวรัสกลุ่ม Protease Inhibitors"}
                  </p>
                </div>
                <button
                  onClick={() => onOpenDrugDetail('pravastatin')}
                  className="px-3 py-1.5 bg-blue-600 text-white rounded-lg text-xs font-bold hover:bg-blue-700"
                >
                  {isEn ? "View Drug" : "ดูข้อมูลยา"}
                </button>
              </div>
            )}

            {/* Combination Advice if need > 60% reduction */}
            {neededReductionPercent >= 60 && (
              <div className="p-4 rounded-xl border border-purple-200 dark:border-purple-800/60 bg-purple-50/60 dark:bg-purple-950/30 text-xs space-y-1.5">
                <div className="font-bold text-purple-900 dark:text-purple-200 flex items-center space-x-1.5">
                  <span>💡 {isEn ? "Special Recommendation: Target LDL Reduction > 60%" : "คำแนะนำพิเศษ: ต้องการลด LDL เกิน 60%"}</span>
                </div>
                <p className="text-purple-800 dark:text-purple-300 leading-relaxed">
                  {isEn ? (
                    <>When LDL reduction requirement exceeds 60%, statin monotherapy is unlikely to reach goal. Consider initiating <strong>Upfront Statin + Ezetimibe 10 mg</strong> from the outset (e.g. Atorvastatin 20-40 mg + Ezetimibe 10 mg), adding ~20% incremental LDL lowering without increasing myopathy risk.</>
                  ) : (
                    <>เนื่องจากคนไข้ต้องการลด LDL มากกว่า 60% การใช้ Statin ตัวเดียวอาจไม่ถึงเป้าหมาย แนะนำให้พิจารณาเริ่ม <strong>Upfront Statin + Ezetimibe 10 mg</strong> ตั้งแต่เริ่มต้น (เช่น Atorvastatin 20-40 mg + Ezetimibe 10 mg) ซึ่งจะเพิ่มการลด LDL ได้อีก ~20% โดยไม่เพิ่มความเสี่ยงต่อกล้ามเนื้ออักเสบ</>
                  )}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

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
        <div className="bg-white dark:bg-slate-900 p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-5 animate-in fade-in">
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
        <div className="bg-white dark:bg-slate-900 p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-5 animate-in fade-in">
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
        <div className="bg-white dark:bg-slate-900 p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-5 animate-in fade-in">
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
                    <span className="text-slate-700 dark:text-slate-300 leading-relaxed">{isEn ? it.en : it.th}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION 4: DRUG INTERACTIONS */}
      {activeSection === 'interactions' && (
        <div className="bg-white dark:bg-slate-900 p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-5 animate-in fade-in">
          <div>
            <h3 className="text-base font-bold text-rose-600 dark:text-rose-400 flex items-center space-x-2">
              <AlertTriangleIcon className="w-5 h-5" />
              <span>{isEn ? "Critical Clinical Drug-Drug Interactions" : "ข้อห้ามและปฏิกิริยาระหว่างยาที่สำคัญทางคลินิก (Drug-Drug Interactions)"}</span>
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              {isEn ? "Essential high-risk medication contraindications to verify prior to prescribing" : "จุดอันตรายที่แพทย์และเภสัชกรต้องตรวจสอบก่อนสั่งยาทุกครั้ง"}
            </p>
          </div>

          <div className="space-y-3 text-xs">
            {/* Danger 1: Gemfibrozil + Statin */}
            <div className="p-4 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-300 dark:border-rose-800 text-rose-900 dark:text-rose-200 space-y-1.5">
              <div className="font-bold text-sm flex items-center space-x-1.5">
                <span>{isEn ? "⛔ Avoid Gemfibrozil with all Statins (contraindicated with simvastatin)" : "⛔ หลีกเลี่ยง Gemfibrozil คู่กับ Statin ทุกชนิด (ห้ามใช้คู่กับ Simvastatin) (Contraindicated)"}</span>
              </div>
              <p className="text-xs text-rose-800 dark:text-rose-300 leading-relaxed">
                {isEn ? (
                  <>Gemfibrozil strongly inhibits the hepatic OATP1B1 transporter, preventing statin hepatic uptake and elevating systemic exposure 4- to 6-fold, resulting in <strong>Severe Rhabdomyolysis</strong>, acute kidney injury, and death. If a fibrate must be combined with a statin, <strong>prescribe Fenofibrate only</strong>.</>
                ) : (
                  <>Gemfibrozil จะไปยับยั้งตัวขนส่ง OATP1B1 ที่ตับ ทำให้ Statin เข้าตับไม่ได้และคั่งในกระแสเลือดสูงขึ้น 4-6 เท่า ส่งผลให้เกิด <strong>กล้ามเนื้อสลายขั้นรุนแรง (Severe Rhabdomyolysis)</strong> ไตวายเฉียบพลัน และเสียชีวิต หากจำเป็นต้องให้ Fibrate ร่วมกับ Statin <strong>ต้องสั่งจ่ายเป็น Fenofibrate เท่านั้น</strong></>
                )}
              </p>
            </div>

            {/* Danger 2: CYP3A4 inhibitors */}
            <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 text-amber-900 dark:text-amber-200 space-y-1.5">
              <div className="font-bold text-sm">
                {isEn ? "⚠️ CYP3A4 Inhibitors with Simvastatin / Atorvastatin" : "⚠️ CYP3A4 Inhibitors กับ Simvastatin / Atorvastatin"}
              </div>
              <p className="text-xs text-amber-800 dark:text-amber-300 leading-relaxed">
                {isEn ? (
                  <>Macrolide antibiotics (Clarithromycin, Erythromycin), Azole antifungals (Itraconazole, Ketoconazole), and HIV protease inhibitors markedly elevate Simvastatin levels. Avoid combination or switch to <strong>Pravastatin or Rosuvastatin</strong>.</>
                ) : (
                  <>ยาปฏิชีวนะกลุ่ม Macrolides (Clarithromycin, Erythromycin), ยาต้านเชื้อรากลุ่ม Azoles (Itraconazole, Ketoconazole), ยาต้านไวรัส HIV Protease Inhibitors จะเพิ่มระดับ Simvastatin สูงขึ้นมหาศาล แนะนำหลีกเลี่ยงหรือเปลี่ยนเป็น <strong>Pravastatin หรือ Rosuvastatin</strong></>
                )}
              </p>
            </div>

            {/* Danger 3: Amiodarone & Diltiazem */}
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 space-y-1.5">
              <div className="font-bold text-sm">
                {isEn ? "💊 Simvastatin Dose Caps with Cardiovascular Medications" : "💊 ข้อจำกัดขนาด Simvastatin เมื่อใช้ร่วมกับยาโรคหัวใจ"}
              </div>
              <ul className="list-disc list-inside space-y-1 text-slate-600 dark:text-slate-300">
                {isEn ? (
                  <>
                    <li>When co-prescribed with <strong>Amlodipine or Amiodarone</strong>: Maximum Simvastatin dose is <strong>20 mg/day</strong></li>
                    <li>When co-prescribed with <strong>Diltiazem or Verapamil</strong>: Maximum Simvastatin dose is <strong>10 mg/day</strong></li>
                  </>
                ) : (
                  <>
                    <li>เมื่อใช้ร่วมกับ <strong>Amlodipine หรือ Amiodarone</strong>: ขนาด Simvastatin ต้องไม่เกิน <strong>20 mg/day</strong></li>
                    <li>เมื่อใช้ร่วมกับ <strong>Diltiazem หรือ Verapamil</strong>: ขนาด Simvastatin ต้องไม่เกิน <strong>10 mg/day</strong></li>
                  </>
                )}
              </ul>
            </div>
          </div>
        </div>
      )}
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
      <div className="bg-white dark:bg-slate-900 w-full max-w-6xl max-h-[92vh] rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden">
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
      <div className="bg-white dark:bg-slate-900 w-full max-w-3xl max-h-[92vh] rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden">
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
            <div className="space-y-4 animate-in fade-in">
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
            <div className="space-y-4 animate-in fade-in">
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
            <div className="space-y-4 animate-in fade-in">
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
            <div className="space-y-4 animate-in fade-in">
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
            <div className="space-y-4 animate-in fade-in">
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
