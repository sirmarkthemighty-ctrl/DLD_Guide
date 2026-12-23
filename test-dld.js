#!/usr/bin/env node
// Regression test for dld-guide.html's data and logic. Run: node test-dld.js
// Loads dld-src/data.js in a vm and pulls the format* helpers out of dld-src/app.jsx, so it needs no browser.
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const SRC = path.join(__dirname, 'dld-src');
const dataSrc = fs.readFileSync(path.join(SRC, 'data.js'), 'utf8');
const appSrc = fs.readFileSync(path.join(SRC, 'app.jsx'), 'utf8');
const hasThai = s => /[฀-๿]/.test(s);

let failed = 0, passed = 0;
function check(name, ok, detail) {
  if (ok) { passed++; return; }
  failed++;
  console.log('FAIL ' + name + (detail ? ' -> ' + detail : ''));
}

// ---- load data + the pure helper functions from app.jsx ----
function fnSource(name) {
  const i = appSrc.indexOf('function ' + name + '(');
  if (i < 0) throw new Error('missing function ' + name);
  return appSrc.slice(i, appSrc.indexOf('\n}\n', i) + 3);
}
const helpers = ['trEn', 'nlemLetter', 'formatDose', 'formatLdlEffect', 'formatTiming', 'formatRenalDosing',
  'formatNlemFull', 'formatNlemNote', 'formatNonStatinRole', 'formatPearls', 'formatPregnancy',
  'formatInteraction', 'formatMonitoring'];
const ctx = {};
vm.createContext(ctx);
vm.runInContext(dataSrc + '\n' + helpers.map(fnSource).join('\n') + `
this.T = { DLD_LSM_COMPARE, DLD_LSM_ESC, DLD_LSM_ACC, DLD_DDI, DLD_DDI_STATINS, DLD_LSM, DLD_PRICE, priceLevel, DLD_TH_ALL_HOLDERS, DLD_TH_GENERIC, DLD_RHABDO, CPG_RENAL_MAX, WIZARD_CAPS, wizardPlan, wizardNeed, wizardIntensity, wizardDoses, DLD_DRUGS, DLD_REG_STATUS, RISK_CATEGORIES, DLD_EN_TR, RCPT_RECS, DLD_SOURCES, GUIDELINES, COMPARE_TOPICS, COMPARE_TABLE, calculatePrevent, preventBand, calculateScore2, score2Band, simFromDrugs, ldlNearby, ESC_AVERAGE, escAverage, simGroups, LDL_AGENTS, LDL_COMBOS, LDL_MIN_REDUCTION, ldlFigure, simulateLdl, DLD_CHANGELOG, FOLLOWUP_GUIDE, FOLLOWUP_GUIDE_EN,
  calculateThaiCvRisk, formatDose, formatLdlEffect, formatTiming, formatRenalDosing, formatNlemFull, formatNlemNote,
  formatNonStatinRole, formatPearls, formatPregnancy, formatInteraction, formatMonitoring, trEn };`, ctx);
const T = ctx.T;
const drug = id => T.DLD_DRUGS.find(d => d.id === id);

// ---- 1. data shape ----
check('29 drugs', T.DLD_DRUGS.length === 29, String(T.DLD_DRUGS.length));
const ids = T.DLD_DRUGS.map(d => d.id);
check('unique drug ids', new Set(ids).size === ids.length);
const REQUIRED = ['id', 'name', 'brandNames', 'classId', 'intensity', 'nlem', 'nlemFull', 'nlemNote', 'doseRange', 'ldlEffect',
  'renalDosing', 'hepaticDosing', 'drugInteractions', 'adverseEffects', 'pregnancy', 'pearls', 'monitoring'];
for (const d of T.DLD_DRUGS) {
  for (const k of REQUIRED) check(`${d.id}.${k} present`, d[k] !== undefined && d[k] !== null && d[k] !== '');
  check(`${d.id} nlem value`, ['ก', 'ค', 'จ2', 'non-nlem'].includes(d.nlem), d.nlem);
  const reg = T.DLD_REG_STATUS[d.id];
  check(`${d.id} has Thai reg entry`, reg && reg.th && ['current', 'past', 'never'].includes(reg.th.s));
}
check('pemafibrate: contraindications and English text', /Cyclosporine/.test(drug('pemafibrate').drugInteractions[0]) && drug('pemafibrate').renalSafety === 'danger');
check('6 risk tiers', Object.keys(T.RISK_CATEGORIES).join() === 'ascvd,acs,high,ldl190,moderate,low', Object.keys(T.RISK_CATEGORIES).join());

// ---- 2. clinical facts that were corrected (guard against regressions) ----
check('rosuvastatin high = 20 mg', /^20 mg/.test(drug('rosuvastatin').intensityDosing.high), drug('rosuvastatin').intensityDosing.high);
check('pitavastatin is moderate only', drug('pitavastatin').intensityDosing.low === null && /^1 - 4/.test(drug('pitavastatin').intensityDosing.moderate));
check('atorvastatin NLEM A (2569)', drug('atorvastatin').nlem === 'ก');
check('cholestyramine NLEM A (2569)', drug('cholestyramine').nlem === 'ก');
for (const id of ['rosuvastatin', 'pravastatin', 'bezafibrate', 'simva_eze']) check(`${id} not on NLEM 2569`, drug(id).nlem === 'non-nlem');
check('simvastatin / gemfibrozil NLEM A', drug('simvastatin').nlem === 'ก' && drug('gemfibrozil').nlem === 'ก');
check('fenofibrate / ezetimibe NLEM C', drug('fenofibrate').nlem === 'ค' && drug('ezetimibe').nlem === 'ค');
check('Lescol, Questran, Bezalip registrations are cancelled', ['fluvastatin', 'cholestyramine', 'bezafibrate'].every(id => T.DLD_REG_STATUS[id].th.s === 'past'));
check('Nexlizet is registered in Thailand', T.DLD_REG_STATUS.bempedoic_eze.th.s === 'current');
check('LDL targets (RCPT 2024)', T.RISK_CATEGORIES.ascvd.targetLdlNum === 70 && T.RISK_CATEGORIES.acs.targetLdlNum === 55 && T.RISK_CATEGORIES.high.targetLdlNum === 70 &&
  T.RISK_CATEGORIES.ldl190.targetLdlNum === 100 && T.RISK_CATEGORIES.moderate.targetLdlNum === 100);

// current registrations must quote a real-looking Thai FDA number
for (const d of T.DLD_DRUGS) {
  const th = T.DLD_REG_STATUS[d.id].th;
  if (th.s === 'current' && /อย\./.test(th.fda)) check(`${d.id} registration number format`, /\b[12][ABC] \d+\/\d{2}\b/.test(th.fda), th.fda);
}

// ---- Treatment Wizard (Thai CPG 2567) ----
const W = o => { const x = { group: 'none', ldl: 160, ...o }; const p = T.wizardPlan(x); return { ...p, level: T.wizardIntensity(p, x.ldl) }; };
const dose = (level, kidney, hiv) => Object.fromEntries(T.wizardDoses(level, kidney, hiv).map(d => [d.id, d.lo === d.hi ? String(d.lo) : d.lo + '-' + d.hi]));
const is = (name, got, want) => check('wizard ' + name, JSON.stringify(got) === JSON.stringify(want), JSON.stringify(got));
const pick = p => [p.kind, p.target, p.cut, p.level];
is('ACS keeps 50% at low baseline', pick(W({ group: 'acs', ldl: 100 })), ['statin', 55, 50, 'high']);
is('ACS over 75', W({ group: 'acs', age75: true }).level, 'moderate');
is('CCS', pick(W({ group: 'ccs', ldl: 100 })), ['statin', 70, 50, 'high']);
is('stroke, no stenosis, LDL >= 100', pick(W({ group: 'stroke_other', ldl: 120 })), ['statin', 100, null, 'high']);
is('stroke, LDL < 100: no target', pick(W({ group: 'stroke_other', ldl: 90 })), ['statin', null, null, 'moderate_high']);
is('stroke with stenosis', pick(W({ group: 'stroke_athero' })), ['statin', 70, null, 'high']);
is('LDL 200 starts moderate', pick(W({ ldl: 200 })), ['statin', 100, 50, 'moderate']);
is('FH', pick(W({ group: 'fh', ldl: 200 })), ['statin', 70, 50, 'high']);
is('DM >= 2 risk factors', pick(W({ group: 'dm', dmRf2: true, ldl: 120 })), ['statin', 70, 50, 'high']);
is('DM 0-1 risk factors', pick(W({ group: 'dm', ldl: 130 })), ['statin', 100, 30, 'moderate']);
is('DM under 40', W({ group: 'dm', dmOld: false, ldl: 130 }).kind, 'after_tlc');
is('low risk gets no drug', [W({}).kind, T.wizardDoses(W({}).level).length], ['lifestyle', 0]);
is('risk >= 10%', pick(W({ risk: 'high' })), ['statin', 100, 30, 'low_moderate']);
is('CKD 3 age 50', [W({ kidney: '3a', age50: true }).level, W({ kidney: '3a', age50: true }).cutOr], ['low_moderate', true]);
is('dialysis, never treated', [W({ kidney: 'dialysis', risk: 'high' }).kind, W({ kidney: 'dialysis', group: 'dm' }).kind], ['no_start', 'no_start']);
is('dialysis, secondary prevention', W({ kidney: 'dialysis', group: 'acs' }).kind, 'statin');
is('high doses', dose('high'), { atorvastatin: '40-80', rosuvastatin: '20' });
is('moderate doses', dose('moderate'), { atorvastatin: '10-20', rosuvastatin: '5-10', simvastatin: '20-40', pravastatin: '40' });
is('eGFR < 45 limits', dose('high', '3b5'), { atorvastatin: '40', rosuvastatin: '10' });
is('HIV PI drops simvastatin', 'simvastatin' in dose('moderate', 'g60', true), false);

// kidney table on drug cards agrees with the Wizard's caps
for (const [id, cap] of Object.entries(T.WIZARD_CAPS)) {
  const row = T.CPG_RENAL_MAX[id];
  check('renal table matches wizard cap ' + id, ['g60', '3a', '3b5', 'kt'].every((k, i) => Number(row[i].split('-').pop()) === cap[k]), JSON.stringify(row));
}
check('renal table ids are drugs', Object.keys(T.CPG_RENAL_MAX).every(id => drug(id)));

check('generic list: drugs currently registered in TH', T.DLD_TH_GENERIC.every(id => drug(id) && T.DLD_REG_STATUS[id].th.s === 'current'));

check('Thai holder lists: current TH drugs, Latin text only', Object.entries(T.DLD_TH_ALL_HOLDERS).every(([id, r]) => drug(id) && T.DLD_REG_STATUS[id].th.s === 'current' && !/[\u0E00-\u0E7F]/.test(r.join())));
check('every current TH drug has a holder list', T.DLD_DRUGS.every(d => T.DLD_REG_STATUS[d.id].th.s !== 'current' || T.DLD_TH_ALL_HOLDERS[d.id]));

check('prices: known drugs, ordered positive ranges', Object.entries(T.DLD_PRICE).every(([id, p]) => drug(id) && p.monthly[0] > 0 && p.monthly[1] >= p.monthly[0]));
check('price levels', T.priceLevel('simvastatin') === 1 && T.priceLevel('pitavastatin') === 2 && T.priceLevel('omega3_ee') === 3 && T.priceLevel('inclisiran') === 4 && T.priceLevel('rosuva_eze') === 0);

check('interaction rows: one known code per statin, both languages', T.DLD_DDI.every(r => r[1].split(' ').length === T.DLD_DDI_STATINS.length && r[1].split(' ').every(c => /^([XASM-]\*?|\d+\*?|low|half)$/.test(c)) && r[2] && r[3]));
check('simvastatin limits match the Thai CPG', [['Amiodarone', '20'], ['Amlodipine', '20'], ['Ranolazine', '20'], ['Diltiazem, verapamil', '10'], ['Cyclosporine', 'X'], ['Gemfibrozil', 'X'], ['Clarithromycin', 'X'], ['Danazol', 'X']].every(([n, v]) => T.DLD_DDI.find(r => r[0] === n)[1].split(' ')[0] === v));
// every limit in the interaction table must also be named on that statin's page (and its ezetimibe combination)
const HIV_PI = /ritonavir$/i;
const DDI_ON_PAGE = { 'Fenofibrate and other fibrates': ['fibrate'], 'Rifampicin': ['rifamp'], 'Fusidic acid (systemic)': ['fusidic'], 'Niacin (1 g/day or more)': ['niacin'], 'Glecaprevir + pibrentasvir (HCV)': ['glecaprevir'] };
T.DLD_DDI_STATINS.forEach(([id], i) => [id, { simvastatin: 'simva_eze', atorvastatin: 'atorva_eze', rosuvastatin: 'rosuva_eze' }[id]].filter(Boolean).forEach(page => {
  const text = drug(page).drugInteractions.join(' ').toLowerCase();
  for (const [name, cells] of T.DLD_DDI) {
    if (cells.split(' ')[i] === '-') continue;
    const words = DDI_ON_PAGE[name] || name.toLowerCase().split(/, | \+ /);
    const ok = words.every(w => text.includes(w)) || (HIV_PI.test(name) && /hiv (pis|protease)/.test(text));
    check(`${page} page names ${name}`, ok);
  }
}));
check('interaction doses match the labels', /Diltiazem, Verapamil, Danazol, Dronedarone: ไม่เกิน Lovastatin 20 mg/.test(drug('lovastatin').drugInteractions.join()) && /^ห้ามใช้ร่วมกับ:.*Cyclosporine/.test(drug('simva_eze').drugInteractions[0]));
check('ESC and ACC lifestyle items: both languages', [...T.DLD_LSM_ESC, ...T.DLD_LSM_ACC].every(g => g.items.length && g.items.every(i => i.length === 3 && i[0] && i[1])));
check('lifestyle comparison: three guideline cells per topic', T.DLD_LSM_COMPARE.every(r => r.length === 5 && r.slice(2).some(Boolean) && r.slice(2).every(c => c === null || (c.length === 3 && c[0] && c[1]))));
check('lifestyle items are graded', T.DLD_LSM.every(g => g.items.length && g.items.every(i => i[0] && i[1] && /^\+\+?$/.test(i[2]) && /^(I|IIa|IIb)$/.test(i[3]) && /^[ABC]$/.test(i[4]))));

check('rhabdo rates belong to drugs and have both languages', Object.entries(T.DLD_RHABDO).every(([id, r]) => drug(id) && /%/.test(r.v) && r.th && r.en));

check('strengths follow the Thai FDA register', !drug('simvastatin').strengths.includes('80 mg') && drug('fenofibrate').strengths.includes('160 mg tablet'));

// ---- 3. Thai CV Risk Score (equation from Rama formular.js v2.5) ----
const ref = { age: 55, sex: 'male', sbp: 135, dm: false, smoking: false, tc: 220, waist: 88, height: 165 };
check('lab model reference = 10.6%', T.calculateThaiCvRisk({ ...ref, model: 'lab' }) === 10.6, String(T.calculateThaiCvRisk({ ...ref, model: 'lab' })));
check('waist/height model reference = 11.8%', T.calculateThaiCvRisk({ ...ref, model: 'nonLab' }) === 11.8);
check('waist-only model reference = 11.6%', T.calculateThaiCvRisk({ ...ref, model: 'waist' }) === 11.6);
check('very high profile exceeds 30%', T.calculateThaiCvRisk({ age: 70, sex: 'male', sbp: 220, dm: true, smoking: true, tc: 220, model: 'lab' }) > 30);
const base = T.calculateThaiCvRisk({ ...ref, model: 'lab' });
check('risk rises with age', T.calculateThaiCvRisk({ ...ref, age: 65, model: 'lab' }) > base);
check('risk rises with diabetes', T.calculateThaiCvRisk({ ...ref, dm: true, model: 'lab' }) > base);
check('risk rises with smoking', T.calculateThaiCvRisk({ ...ref, smoking: true, model: 'lab' }) > base);
check('women have lower risk', T.calculateThaiCvRisk({ ...ref, sex: 'female', model: 'lab' }) < base);

// ---- 4. English mode ----
// every translation key must still match a source string, otherwise the English silently falls back to Thai
const sources = new Set();
(function walk(v) {
  if (typeof v === 'string') sources.add(v);
  else if (Array.isArray(v)) v.forEach(walk);
  else if (v && typeof v === 'object') Object.values(v).forEach(walk);
})([T.DLD_DRUGS, T.DLD_REG_STATUS]);
for (const key of Object.keys(T.DLD_EN_TR)) check('stale translation key: ' + key.slice(0, 50), sources.has(key));

const en = (fn, v) => (Array.isArray(v) ? v : [v]).filter(x => typeof x === 'string').map(x => T[fn](x, 'en'));
for (const d of T.DLD_DRUGS) {
  const out = {
    ldlEffect: en('formatLdlEffect', d.ldlEffect), tgEffect: en('formatLdlEffect', d.tgEffect), hdlEffect: en('formatLdlEffect', d.hdlEffect),
    doseRange: en('formatDose', d.doseRange), maxDose: en('formatDose', d.maxDose), nonStatinDose: en('formatDose', d.nonStatinDose || ''),
    timing: en('formatTiming', d.timing), renalDosing: en('formatRenalDosing', d.renalDosing), hepaticDosing: en('formatRenalDosing', d.hepaticDosing),
    pregnancy: en('formatPregnancy', d.pregnancy), interactions: en('formatInteraction', d.drugInteractions), monitoring: en('formatMonitoring', d.monitoring),
    cyp: [T.trEn(d.cypMetabolism, 'en')], adverse: [...d.adverseEffects.common, ...d.adverseEffects.rare].map(x => T.trEn(x, 'en')),
    pearls: [T.formatPearls(d, 'en')], nlemNote: [T.formatNlemNote(d, 'en')], nlemFull: [T.formatNlemFull(d, 'en')],
    role: d.nonStatinRole ? [T.formatNonStatinRole(d, 'en')] : [],
    reg: [T.trEn(T.DLD_REG_STATUS[d.id].th.fda, 'en'), T.trEn(T.DLD_REG_STATUS[d.id].us.fda || '', 'en')],
    intensity: Object.values(d.intensityDosing || {}).filter(Boolean).map(x => T.formatDose(x, 'en'))
  };
  for (const [field, vals] of Object.entries(out)) for (const v of vals) check(`${d.id}.${field} has no Thai in English mode`, !hasThai(v), v.slice(0, 80));
}

// ---- 5. guideline content ----
check('RCPT groups', T.RCPT_RECS.map(g => g.id).join() === 'addon,tg,special');
for (const g of T.RCPT_RECS) for (const it of g.items) {
  check('RCPT item complete', it.th && it.en && ['++', '+', '-', '--'].includes(it.s) && ['I', 'IIa', 'IIb', 'III'].includes(it.c) && ['A', 'B', 'C'].includes(it.l), it.en);
  check('RCPT English item has no Thai', !hasThai(it.en), it.en);
}
const appVersion = /APP_VERSION\s*=\s*"([^"]+)"/.exec(dataSrc)[1];
const topVersion = /version:\s*['"]([^'"]+)['"]/.exec(dataSrc.slice(dataSrc.indexOf('const DLD_CHANGELOG')))[1];
check('changelog top entry matches APP_VERSION', appVersion === topVersion, appVersion + ' vs ' + topVersion);
check('every changelog entry has English text', T.DLD_CHANGELOG.every(e => e.featuresEn && e.featuresEn.length && e.featuresEn.every(x => !hasThai(x)) && (e.bugsEn || []).every(x => !hasThai(x))));
check('changelog: equal EN and TH line counts', T.DLD_CHANGELOG.every(e => (e.features || []).length === (e.featuresEn || []).length && (e.bugs || []).length === (e.bugsEn || []).length), T.DLD_CHANGELOG.filter(e => (e.features || []).length !== (e.featuresEn || []).length || (e.bugs || []).length !== (e.bugsEn || []).length).map(e => e.version).join());
check('sources have check dates', T.DLD_SOURCES.every(s => /^\d{4}-\d{2}-\d{2}$/.test(s.date)));
check('follow-up guides match in structure', T.FOLLOWUP_GUIDE.notAtGoal.steps.length === T.FOLLOWUP_GUIDE_EN.notAtGoal.steps.length);

// ---- LDL lowering simulator ----
const cited = x => x.trials.length && x.trials.every(t => t.text && /^10\./.test(t.doi));
check('every agent and combination cites a trial and DOI', T.LDL_AGENTS.every(cited) && T.LDL_COMBOS.every(cited));
check('no drug leaves baseline unchanged', T.simulateLdl(160, [], 'ascvd').projected[0] === 160);
check('single statin uses its own figure', T.ldlFigure(['statin_high']).range.join() === '51,51');
check('single ezetimibe uses the monotherapy figure', T.ldlFigure(['ezetimibe']).range[0] === 18.6);
check('inclisiran alone is unknown', T.ldlFigure(['inclisiran']).kind === 'unknown');
check('tested pair shows the trial total', T.ldlFigure(['statin_high', 'ezetimibe']).range.join() === '60,70');
check('untested combination is unknown, not calculated', ['statin_low,ezetimibe', 'statin_high,ezetimibe,pcsk9_mab', 'ezetimibe,pcsk9_mab', 'statin_low,pcsk9_mab']
  .every(x => T.simulateLdl(160, x.split(','), 'ascvd').status === 'unknown' && T.ldlFigure(x.split(',')).kind === 'unknown'));
const addon = T.simulateLdl(160, ['statin_high', 'pcsk9_mab'], 'ascvd');
check('add-on figure is not turned into a projected LDL', addon.kind === 'addon' && addon.projected === null && addon.range.join() === '63,75');
const s1 = T.simulateLdl(160, ['statin_high'], 'ascvd');
check('not at target: states what is still needed', s1.status === 'not' && Math.abs((1 - s1.morePct / 100) * s1.projected[1] - s1.goal) < 0.1);
check('a range that straddles the target says depends', T.simulateLdl(160, ['statin_high', 'ezetimibe'], 'ascvd').status === 'met' && T.simulateLdl(200, ['statin_high', 'ezetimibe'], 'ascvd').status === 'depends');
check('below target but under the minimum % is not met', T.simulateLdl(65, [], 'ascvd').status === 'not');
check('every risk tier has a minimum reduction', Object.keys(T.RISK_CATEGORIES).every(k => T.LDL_MIN_REDUCTION[k] >= 30));

// ---- guideline comparison ----
check('three labelled guidelines', T.GUIDELINES.map(g => g.id).join() === 'rcpt,esc,acc' && T.GUIDELINES.every(g => g.name && /^https:/.test(g.url)));
for (const topic of T.COMPARE_TOPICS) {
  check(topic.id + ': has Thai guideline rows', topic.rows.rcpt && topic.rows.rcpt.length > 0);
  check(topic.id + ': every guideline is rows or explicitly not added', T.GUIDELINES.every(g => topic.rows[g.id] === null || (topic.rows[g.id] || []).every(r => r.th && r.en && !hasThai(r.en))));
}

check('all guideline columns filled', T.COMPARE_TOPICS.every(x => T.GUIDELINES.every(g => x.rows[g.id] && x.rows[g.id].length)));
for (const g of T.GUIDELINES) for (const c of T.simGroups(g.id)) check(g.id + '/' + c.id + ': simulator target', c.target > 0 && c.minPct >= 0 && T.simulateLdl(200, [], c.id, g.id).target === c.target);
check('ESC very high risk is 55, ACC ASCVD not very high is 70', T.simGroups('esc')[0].target === 55 && T.simGroups('acc')[1].target === 70);

// ---- PREVENT: published worked examples ----
{
  const w = { age: 50, sex: 'female', tc: 240, hdl: 55, sbp: 160, egfr: 90, dm: false, smoking: false, bpTx: true, statin: false };
  const eq = (name, got, ten, thirty) => check(name + ' ' + JSON.stringify(got), got.ten.cvd === ten[0] && got.ten.ascvd === ten[1] && Math.round(got.thirty.cvd) === Math.round(thirty[0]) && Math.round(got.thirty.ascvd) === Math.round(thirty[1]));
  eq('PREVENT paper example', T.calculatePrevent(w), [5.4, 3.6], [31, 20]);
  eq('PREVENT paper example, smoker', T.calculatePrevent({ ...w, smoking: true }), [9.3, 6.0], [40, 26]);
  eq('PREVENT preventr example', T.calculatePrevent({ ...w, tc: 200, hdl: 45, dm: true }), [14.7, 9.2], [53, 35.4]);
  check('PREVENT out of range gives no number', T.calculatePrevent({ ...w, age: 29 }).invalid[0] === 'age' && T.calculatePrevent({ ...w, sbp: '' }).invalid[0] === 'sbp');
  check('PREVENT no 30-year above 59', T.calculatePrevent({ ...w, age: 60 }).thirty === null);
  check('PREVENT bands', [2.9, 3, 5, 10].map(T.preventBand).join() === 'low,borderline,intermediate,high');
}

// ---- SCORE2: the paper's example, 50-year-old smoker, SBP 140, TC 5.5 and HDL 1.3 mmol/L ----
{
  const p = { age: 50, smoking: true, sbp: 140, tc: 5.5 / 0.02586, hdl: 1.3 / 0.02586 };
  for (const [sex, region, want] of [['male', 'low', 5.9], ['male', 'veryhigh', 14.0], ['female', 'low', 4.2], ['female', 'veryhigh', 13.7]]) {
    const got = T.calculateScore2({ ...p, sex, region }).risk;
    check(`SCORE2 ${sex} ${region}: ${got} vs ${want}`, got === want);
  }
  // Supplement, methods Table 4: TC 6.3 and HDL 1.4 mmol/L, all four regions
  const s = { ...p, tc: 6.3 / 0.02586, hdl: 1.4 / 0.02586 };
  for (const [sex, wants] of [['male', [6.3, 8.1, 8.8, 15.1]], ['female', [4.3, 5.2, 7.1, 14.1]]]) {
    const got = ['low', 'moderate', 'high', 'veryhigh'].map(region => T.calculateScore2({ ...s, sex, region }).risk);
    check(`SCORE2 supplement ${sex}: ${got} vs ${wants}`, got.join() === wants.join());
  }
  check('SCORE2 70+ gives no number',T.calculateScore2({ ...p, age: 70, sex: 'male', region: 'low' }).invalid[0] === 'age');
  check('SCORE2 bands', [1.9, 2, 10, 20].map(T.score2Band).join() === 'low,moderate,high,veryhigh');
}
// ---- selected drugs -> simulator ----
{
  const pick = (...ids) => T.simFromDrugs(ids.map(id => T.DLD_DRUGS.find(d => d.id === id))).ids.join();
  check('atorvastatin + ezetimibe', pick('atorvastatin', 'ezetimibe') === 'statin_high,ezetimibe');
  check('two statins count the stronger one, whichever was picked first', pick('pravastatin', 'rosuvastatin') === 'statin_high' && pick('atorvastatin', 'rosuvastatin') === 'statin_high'
    && T.simFromDrugs(['atorvastatin', 'rosuvastatin'].map(id => T.DLD_DRUGS.find(d => d.id === id))).statinId === 'rosuvastatin');
  const two = ['atorvastatin', 'pravastatin'].map(id => T.DLD_DRUGS.find(d => d.id === id));
  check('a picked statin and dose win over the stronger one', T.simFromDrugs(two, {}, 'pravastatin').statinId === 'pravastatin' && T.simFromDrugs(two, { atorvastatin: 'moderate' }).ids.join() === 'statin_mod');
  check('FDC splits', pick('rosuva_eze') === 'statin_high,ezetimibe' && pick('bempedoic_eze') === 'bempedoic,ezetimibe');
  check('fibrate has no agent', pick('fenofibrate') === '');
}

check('compare table: three cells per row, both languages, no Thai in English', T.COMPARE_TABLE.every(sec => sec.rows.every(r => r.th && r.en && r.cells.length === 3 && r.cells.every(c => c === null || (c.th[0] && c.en[0] && !hasThai(c.en.join(' ')))))));
check('only one row marks a strictest target, and it is the lowest', T.COMPARE_TABLE.flatMap(s => s.rows).filter(r => r.cells.some(c => c && c.strict)).map(r => r.en).join() === 'Established ASCVD');

{
  const near = T.ldlNearby(['statin_low', 'ezetimibe']);
  check('low statin + ezetimibe lists moderate and high statin + ezetimibe first', near[0].add.join() === 'ezetimibe' && near[1].add.join() === 'ezetimibe' && near.slice(0, 2).map(c => c.statin[0]).sort().join() === 'statin_high,statin_mod');
  check('a selection with a figure lists nothing', T.ldlNearby(['statin_high', 'ezetimibe']).length === 0);
}

check('ESC averages: every key is a sorted set of real agents, one statin at most', Object.keys(T.ESC_AVERAGE).every(k => { const ids = k.split(','); return [...ids].sort().join() === k && ids.every(i => T.LDL_AGENTS.some(a => a.id === i)) && ids.filter(i => i.startsWith('statin')).length <= 1; }));
check('ESC averages match Figure 2 at both ends', Object.keys(T.ESC_AVERAGE).length === 14 && T.escAverage(['statin_mod']) === 30 && T.escAverage(['statin_high', 'pcsk9_mab', 'ezetimibe', 'bempedoic']) === 86);
check('ESC average absent for a regimen the figure does not show', T.escAverage(['statin_low', 'ezetimibe']) === null && T.escAverage(['inclisiran']) === null);

// ---- content audit 2026-12-21 ----
const accRow = (topic, re) => T.COMPARE_TOPICS.find(x => x.id === topic).rows.acc.find(r => re.test(r.en));
check('ACC very-high-risk goal and ezetimibe / PCSK9 mAb are COR 1', accRow('ldl', /^ASCVD at very high risk/).grade === 'COR 1' && accRow('addon', /add ezetimibe and\/or a PCSK9/).grade === 'COR 1');
check('ACC bempedoic and inclisiran stay COR 2a', accRow('addon', /bempedoic acid$/).grade === 'COR 2a' && accRow('addon', /inclisiran is reasonable/).grade === 'COR 2a');
check('Thai low risk target needs a risk enhancer', /risk enhancer/.test(T.RISK_CATEGORIES.low.targetLdlEn));
check('atorvastatin + ezetimibe 50-60%', drug('atorva_eze').ldlEffect === 'ลด 50% - 60%');
check('pravastatin moderate 40 mg', drug('pravastatin').intensityDosing.moderate === '40 mg/วัน');

// ---- 6. source hygiene ----
// a literal backslash-n typed inside JSX text renders on screen (this happened in 22 places)
const bs = String.fromCharCode(92) + 'n';
const jsxNewline = appSrc.split('\n').filter(l => l.includes(bs) && /\\n\s+[<{]/.test(l) && !/`/.test(l));
check('no literal backslash-n in JSX text', jsxNewline.length === 0, jsxNewline.slice(0, 2).map(l => l.trim().slice(0, 60)).join(' | '));
// the guide must work offline on hospital intranets: nothing may be loaded from a remote host
const shell = fs.readFileSync(path.join(SRC, 'shell.html'), 'utf8');
const remote = (shell.match(/<(?:script|link)[^>]+(?:src|href)=["']https?:\/\/[^"']+/gi) || []);
check('no remote scripts, stylesheets or fonts in shell', remote.length === 0 && !/fonts\.(googleapis|gstatic)\.com/.test(shell), remote.join(' | '));
const built = path.join(__dirname, 'dld-guide.html');
check('built dld-guide.html exists', fs.existsSync(built));
if (fs.existsSync(built)) {
  const html = fs.readFileSync(built, 'utf8');
  check('built file contains app version', html.includes(/APP_VERSION\s*=\s*"([^"]+)"/.exec(dataSrc)[1]));
  check('built file is newer than sources', fs.statSync(built).mtimeMs >= Math.max(fs.statSync(path.join(SRC, 'data.js')).mtimeMs, fs.statSync(path.join(SRC, 'app.jsx')).mtimeMs) - 1000, 'run node build-dld.js');
}

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
