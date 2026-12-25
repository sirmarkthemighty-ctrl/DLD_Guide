// Thai Dyslipidemia Clinical Practice Guidelines 2024 / 2025
// Data definition for Thai DLD Guide App

const DLD_META = {
  titleTh: "คู่มือการรักษาภาวะไขมันในเลือดผิดปกติและการประเมินความเสี่ยง CVD",
  titleEn: "Thai Dyslipidemia & Cardiovascular Risk Guide",
  subTitle: "อ้างอิงแนวทางเวชปฏิบัติราชวิทยาลัยอายุรแพทย์ฯ, สมาคมหลอดเลือดแดงแห่งประเทศไทย (TAS) และ Thai CV Risk Score",
  version: "2024 - 2025 Edition",
  nlemVersion: "บัญชียาหลักแห่งชาติ พ.ศ. 2566 - 2567",
  disclaimer: "สำหรับบุคลากรทางการแพทย์ เพื่อสนับสนุนการตัดสินใจทางคลินิกเท่านั้น"
};

const DLD_DRUG_CLASSES = [
  { id: 'all', labelTh: 'ยาทั้งหมด (MIMS / อย.)', labelEn: 'All Drugs', count: 28 },
  { id: 'statin', labelTh: 'Statins (HMG-CoA Reductase Inhibitors)', labelEn: 'Statins', color: 'indigo' },
  { id: 'ezetimibe', labelTh: 'Cholesterol Absorption Inhibitor', labelEn: 'Ezetimibe', color: 'emerald' },
  { id: 'combination', labelTh: 'Fixed-Dose Combinations (FDCs)', labelEn: 'FDCs', color: 'purple' },
  { id: 'pcsk9', labelTh: 'PCSK9 Inhibitors & siRNA', labelEn: 'PCSK9i / siRNA', color: 'rose' },
  { id: 'fibrate', labelTh: 'Fibrates (PPAR-α Agonists)', labelEn: 'Fibrates', color: 'amber' },
  { id: 'acli', labelTh: 'ACL Inhibitor (Bempedoic Acid)', labelEn: 'ACL Inhibitors', color: 'sky' },
  { id: 'omega3', labelTh: 'Omega-3 Fatty Acids (EPA/DHA)', labelEn: 'Omega-3', color: 'teal' },
  { id: 'bile_acid', labelTh: 'Bile Acid Sequestrants', labelEn: 'Bile Acid', color: 'cyan' },
  { id: 'novel_biologic', labelTh: 'Novel Biologics & HoFH (ANGPTL3 / MTP)', labelEn: 'Novel / HoFH', color: 'pink' },
];

const DLD_STATIN_INTENSITIES = [
  { id: 'all', label: 'ทุกระดับความแรง', labelTh: 'ทุกระดับความแรง', labelEn: 'All Intensities' },
  { id: 'high', label: 'High Intensity (ลด LDL ≥ 50%)', labelTh: 'High Intensity (ลด LDL ≥ 50%)', labelEn: 'High Intensity (≥ 50% LDL reduction)', color: 'rose' },
  { id: 'moderate', label: 'Moderate Intensity (ลด LDL 30-49%)', labelTh: 'Moderate Intensity (ลด LDL 30-49%)', labelEn: 'Moderate Intensity (30-49% LDL reduction)', color: 'amber' },
  { id: 'low', label: 'Low Intensity (ลด LDL < 30%)', labelTh: 'Low Intensity (ลด LDL < 30%)', labelEn: 'Low Intensity (< 30% LDL reduction)', color: 'emerald' },
  { id: 'non_statin', label: 'Non-Statin Therapies', labelTh: 'Non-Statin Therapies (ยานอกกลุ่ม Statin)', labelEn: 'Non-Statin Therapies', color: 'slate' }
];

const DLD_DRUGS = [
  {
    id: 'atorvastatin',
    name: 'Atorvastatin',
    genericName: 'Atorvastatin calcium',
    brandNames: ['Lipitor', 'Lipostat', 'Xarator', 'Atorvin', 'Zarator'],
    classId: 'statin',
    className: 'Statin',
    intensity: 'high',
    intensities: ['high', 'moderate'],
    intensityLabel: 'High & Moderate Intensity',
    intensityDosing: {
      high: '40 - 80 mg/วัน',
      moderate: '10 - 20 mg/วัน',
      low: null
    },
    nlem: 'ก',
    nlemFull: 'บัญชียาหลักแห่งชาติ บัญชี ก (เฉพาะเม็ด 40 mg ตามเงื่อนไข)',
    nlemNote: 'เฉพาะเม็ด 40 mg (High intensity) ตามเงื่อนไขบัญชีฯ 2569: ใช้ Simvastatin 40 mg 3-6 เดือนแล้ว LDL-C ไม่ถึงเป้าหมาย, FH, ACS/ASCVD ภายใน 12 เดือน หรือทน Simvastatin ไม่ได้ (ALT > 3x ULN / CPK > 5x ULN)',
    strengths: ['10 mg', '20 mg', '40 mg', '80 mg'],
    doseRange: '10 - 80 mg รับประทานวันละ 1 ครั้ง',
    maxDose: '80 mg/day (ในคนไทยและเอเชียส่วนใหญ่ใช้ 20-40 mg ได้ผลดี)',
    timing: 'รับประทานเวลาใดก็ได้ของวัน พร้อมอาหารหรือไม่ก็ได้ (Half-life ยาว ~14 ชม.)',
    ldlEffect: 'ลด 37% - 55%',
    ldlPercentNum: 50,
    tgEffect: 'ลด 19% - 37%',
    hdlEffect: 'เพิ่ม 5% - 9%',
    solubility: 'Lipophilic',
    cypMetabolism: 'CYP3A4 (Substrate สำคัญ)',
    renalSafety: 'safe',
    renalDosing: 'ไม่ต้องปรับขนาดยาในผู้ป่วยไตเสื่อมทุกระยะ รวมถึง ESRD และฟอกเลือด (ขับออกทางไต < 2%)',
    hepaticDosing: 'ห้ามใช้ใน Active liver disease หรือ unexplained persistent LFT elevation',
    drugInteractions: [
      'Gemfibrozil: หลีกเลี่ยงการใช้ร่วมกัน (เสี่ยง Myopathy / Rhabdomyolysis)',
      'Cyclosporine: ไม่แนะนำให้ใช้ร่วมกัน (ฉลาก US; MIMS ระบุเป็นข้อห้ามใช้)',
      'ระวังและจำกัดขนาดยาเมื่อใช้ร่วมกับ CYP3A4 inhibitors (เช่น Clarithromycin, Erythromycin, Itraconazole, Ketoconazole, Posaconazole, Voriconazole, Fluconazole, HIV Protease Inhibitors)',
      'Clarithromycin, Itraconazole, Darunavir + Ritonavir: ไม่ควรใช้ Atorvastatin เกิน 20 mg/day',
      'Glecaprevir + Pibrentasvir (HCV): หลีกเลี่ยงการใช้ร่วมกัน',
      'หลีกเลี่ยง Grapefruit juice ปริมาณมาก (> 1.2 ลิตร/วัน)',
      'Colchicine, Fibrate อื่น (เช่น Fenofibrate), Niacin ≥ 1 g/day: เพิ่มความเสี่ยง Myopathy ชั่งประโยชน์และติดตามอาการกล้ามเนื้อ',
      'Fusidic acid ชนิดให้ทางระบบ: ห้ามใช้ร่วมกับ Statin และเว้น 7 วันหลังหยุด Fusidic acid (เสี่ยง Rhabdomyolysis)'
    ],
    adverseEffects: {
      common: ['Myalgia / Muscle discomfort (3-5%)', 'Dyspepsia / Abdominal pain', 'Diarrhea', 'Mild AST/ALT elevation (< 3x ULN)'],
      rare: ['Rhabdomyolysis (< 0.1%)', 'Clinically significant drug-induced liver injury (DILI)', 'New-onset Diabetes Mellitus (เล็กน้อยในผู้ที่มีความเสี่ยงเบาหวานเดิม)']
    },
    monitoring: [
      'ALT/AST: ตรวจก่อนเริ่มยา; ตรวจซ้ำที่ 4-12 สัปดาห์หลังเริ่มยาหรือปรับขนาด หรือเมื่อมีอาการทางตับ',
      'Creatine Kinase (CK): ตรวจก่อนเริ่มยาในผู้ป่วยกลุ่มเสี่ยง; ตรวจซ้ำเมื่อมีอาการปวดเมื่อยกล้ามเนื้อ อ่อนแรง หรือปัสสาวะสีชาเข้ม',
      'Lipid Profile: ตรวจติดตามที่ 4-12 สัปดาห์หลังเริ่มยา/ปรับขนาดยา, หลังจากถึงเป้าหมายตรวจทุก 3-12 เดือน'
    ],
    pregnancy: 'โดยทั่วไปให้หยุดยาเมื่อตั้งครรภ์ และไม่ใช้ขณะให้นมบุตร (ESC: ห้ามใช้ยาลดไขมัน; ACC/AHA 2026 และฉลาก US ปัจจุบัน: ไม่ถือเป็นข้อห้ามเด็ดขาด พิจารณาเป็นรายบุคคล)',
    pearls: 'เป็น Statin ตัวเลือกอันดับหนึ่งในผู้ป่วย CKD หรือฟอกไต เนื่องจากขับออกทางตับเกือบ 100% ไม่ต้องปรับลดขนาดยาตามค่าไต'
  },
  {
    id: 'rosuvastatin',
    name: 'Rosuvastatin',
    genericName: 'Rosuvastatin calcium',
    brandNames: ['Crestor', 'Rosuvas', 'Rovator', 'Crestar', 'Rosuvast'],
    classId: 'statin',
    className: 'Statin',
    intensity: 'high',
    intensities: ['high', 'moderate'],
    intensityLabel: 'High & Moderate Intensity',
    intensityDosing: {
      high: '20 mg/วัน (ไทย/เอเชีย)',
      moderate: '5 - 10 mg/วัน',
      low: null
    },
    nlem: 'non-nlem',
    nlemFull: 'ยานอกบัญชียาหลักแห่งชาติ (ไม่มีในบัญชียาหลักฯ พ.ศ. 2569)',
    nlemNote: 'ไม่อยู่ในบัญชียาหลักฯ 2569 ใช้ในผู้ป่วยที่ทน Atorvastatin ไม่ได้ หรือมี drug interaction กับ CYP3A4 (ต้องจ่ายเอง/เบิกตามสิทธิของ รพ.)',
    strengths: ['10 mg', '20 mg'],
    doseRange: '5 - 20 mg รับประทานวันละ 1 ครั้ง (ขนาดยาสูงสุดในคนไทยคือ 20 mg)',
    maxDose: '20 mg/day ในชาวเอเชีย (US FDA อนุญาต 40 mg ในคนผิวขาว แต่คนเอเชียมีระดับยาในเลือดสูงกว่า 2 เท่า)',
    timing: 'รับประทานเวลาใดก็ได้ของวัน พร้อมหรือไม่พร้อมอาหาร (Half-life ยาว ~19 ชม.)',
    ldlEffect: 'ลด 45% - 63%',
    ldlPercentNum: 55,
    tgEffect: 'ลด 20% - 28%',
    hdlEffect: 'เพิ่ม 8% - 14%',
    solubility: 'Hydrophilic (จับกล้ามเนื้อน้อยกว่า lipophilic statin)',
    cypMetabolism: 'CYP2C9 (เล็กน้อย ~10%), ไม่ผ่าน CYP3A4 จึงมี drug interactions น้อยกว่า',
    renalSafety: 'caution',
    renalDosing: 'CrCl < 30 mL/min: เริ่ม 5 mg วันละครั้ง และขนาดสูงสุดไม่เกิน 10 mg/day; ขับออกทางไต ~10%',
    hepaticDosing: 'ห้ามใช้ใน Active liver disease หรือ unexplained persistent LFT elevation',
    drugInteractions: [
      'Cyclosporine: ระดับยา Rosuvastatin สูงขึ้น 7 เท่า (จำกัดขนาดไม่เกิน 5 mg/day)',
      'Gemfibrozil: ระดับยา Rosuvastatin สูงขึ้น 2 เท่า (หลีกเลี่ยงการใช้ร่วมกัน)',
      'Atazanavir + Ritonavir, Lopinavir + Ritonavir, Glecaprevir + Pibrentasvir: ไม่เกิน Rosuvastatin 10 mg/day (เริ่ม 5 mg)',
      'Darunavir + Ritonavir: ใช้ Rosuvastatin ขนาดต่ำสุดเท่าที่จำเป็น และติดตามอาการกล้ามเนื้อ',
      'Antacids (Al/Mg hydroxide): ลดการดูดซึมยา Rosuvastatin ลง 50% (ควรทานห่างกันอย่างน้อย 2 ชม.)',
      'Warfarin: อาจเพิ่มค่า INR เล็กน้อย ต้องติดตาม INR เมื่อเริ่มยาหรือปรับขนาด',
      'Colchicine, Fibrate อื่น (เช่น Fenofibrate), Niacin ≥ 1 g/day: เพิ่มความเสี่ยง Myopathy ชั่งประโยชน์และติดตามอาการกล้ามเนื้อ',
      'Fusidic acid ชนิดให้ทางระบบ: ห้ามใช้ร่วมกับ Statin และเว้น 7 วันหลังหยุด Fusidic acid (เสี่ยง Rhabdomyolysis)'
    ],
    adverseEffects: {
      common: ['Myalgia', 'Headache', 'Nausea / Abdominal pain', 'Asthenia'],
      rare: ['Proteinuria / Hematuria (ชั่วคราวที่ขนาดยาสูง)', 'Rhabdomyolysis', 'Immune-mediated necrotizing myopathy (IMNM)']
    },
    monitoring: [
      'ALT/AST: ตรวจที่ baseline และเมื่อมีอาการทางคลินิก',
      'Lipid Profile: ติดตามที่ 4-12 สัปดาห์หลังเริ่มยา',
      'Urine protein: ตรวจติดตามหากใช้ขนาด 20-40 mg'
    ],
    pregnancy: 'โดยทั่วไปให้หยุดยาเมื่อตั้งครรภ์ และไม่ใช้ขณะให้นมบุตร (ESC: ห้ามใช้ยาลดไขมัน; ACC/AHA 2026 และฉลาก US ปัจจุบัน: ไม่ถือเป็นข้อห้ามเด็ดขาด พิจารณาเป็นรายบุคคล)',
    pearls: 'เป็น Statin ที่ลด LDL-C ได้แรงที่สุดมิลลิกรัมต่อมิลลิกรัม ไม่ผ่าน CYP3A4 จึงปลอดภัยกว่าเมื่อต้องใช้ร่วมกับยาต้านไวรัสหรือยาที่มี CYP3A4 interaction ในคนไทยแนะนำเริ่มต้น 5-10 mg และสูงสุดไม่เกิน 20 mg/day'
  },
  {
    id: 'simvastatin',
    name: 'Simvastatin',
    genericName: 'Simvastatin',
    brandNames: ['Zocor', 'Bestatin', 'Eucor', 'Simva-GPO', 'Zocord'],
    classId: 'statin',
    className: 'Statin',
    intensity: 'moderate',
    intensities: ['moderate', 'low'],
    intensityLabel: 'Moderate & Low Intensity',
    intensityDosing: {
      high: null,
      moderate: '20 - 40 mg/วัน',
      low: '10 mg/วัน'
    },
    nlem: 'ก',
    nlemFull: 'บัญชียาหลักแห่งชาติ บัญชี ก (ยาพื้นฐานอันดับ 1 ในรพ.รัฐและสิทธิบัตรทอง)',
    nlemNote: 'ยาอันดับแรกสำหรับผู้ป่วยความเสี่ยงปานกลางหรือเริ่มต้นรักษาไขมันในเลือด',
    strengths: ['10 mg', '20 mg', '40 mg'],
    doseRange: '10 - 40 mg รับประทานวันละ 1 ครั้ง',
    maxDose: '40 mg/day (ห้ามเริ่มใช้ขนาด 80 mg/day เนื่องจากเสี่ยง Rhabdomyolysis สูงมาก)',
    timing: 'รับประทานก่อนนอน (Evening/Bedtime) เนื่องจาก Half-life สั้น ~2-3 ชม. และตับสังเคราะห์คอเลสเตอรอลช่วงกลางคืน',
    ldlEffect: 'ลด 26% - 41%',
    ldlPercentNum: 35,
    tgEffect: 'ลด 12% - 24%',
    hdlEffect: 'เพิ่ม 5% - 10%',
    solubility: 'Lipophilic (Prodrug เปลี่ยนเป็น beta-hydroxy acid ในตับ)',
    cypMetabolism: 'CYP3A4 (Substrate สำคัญ ไวต่อยาอื่นมากที่สุด)',
    renalSafety: 'caution',
    renalDosing: 'CrCl < 30 mL/min: เริ่ม 5-10 mg/day และติดตามการทำงานของไตและกล้ามเนื้ออย่างใกล้ชิด',
    hepaticDosing: 'ห้ามใช้ใน Active liver disease หรือ transaminases สูงผิดปกติเรื้อรัง',
    drugInteractions: [
      'ห้ามใช้ร่วมกับ: Gemfibrozil, Cyclosporine, Danazol, Itraconazole, Ketoconazole, Posaconazole, Voriconazole, Erythromycin, Clarithromycin, HIV PIs',
      'Amiodarone, Amlodipine, Ranolazine, Bempedoic acid: ไม่ควรใช้ Simvastatin เกิน 20 mg/day',
      'Diltiazem, Verapamil, Dronedarone: ไม่ควรใช้ Simvastatin เกิน 10 mg/day',
      'Lomitapide: ลดขนาด Simvastatin ลงครึ่งหนึ่ง โดยทั่วไปไม่เกิน 20 mg/day',
      'Glecaprevir + Pibrentasvir (HCV): หลีกเลี่ยงการใช้ร่วมกัน',
      'Grapefruit juice: หลีกเลี่ยง',
      'Warfarin: ตรวจ INR ก่อนเริ่มยาและทุกครั้งที่ปรับขนาด',
      'Colchicine, Fibrate อื่น (เช่น Fenofibrate), Niacin ≥ 1 g/day: เพิ่มความเสี่ยง Myopathy ชั่งประโยชน์และติดตามอาการกล้ามเนื้อ (Niacin ในคนเชื้อสายจีน: ไม่แนะนำ)',
      'Fusidic acid ชนิดให้ทางระบบ: ห้ามใช้ร่วมกับ Statin และเว้น 7 วันหลังหยุด Fusidic acid (เสี่ยง Rhabdomyolysis)'
    ],
    adverseEffects: {
      common: ['Myalgia / Muscle stiffness', 'Elevated ALT/AST', 'GI upset', 'Headache'],
      rare: ['Rhabdomyolysis (พบบ่อยกว่า statin ตัวอื่นหากใช้ 80 mg หรือมี drug interaction)']
    },
    monitoring: [
      'ALT/AST: Baseline และติดตามตามอาการ',
      'Lipid Profile: ติดตามที่ 4-12 สัปดาห์',
      'ประเมินอาการปวดเมื่อยกล้ามเนื้อทุกครั้งที่มาตรวจ'
    ],
    pregnancy: 'โดยทั่วไปให้หยุดยาเมื่อตั้งครรภ์ และไม่ใช้ขณะให้นมบุตร (ESC: ห้ามใช้ยาลดไขมัน; ACC/AHA 2026 และฉลาก US ปัจจุบัน: ไม่ถือเป็นข้อห้ามเด็ดขาด พิจารณาเป็นรายบุคคล)',
    pearls: 'ยาบัญชี ก ยอดนิยม ราคาประหยัด เหมาะกับ Moderate Risk แต่ต้องระวัง drug interaction มากที่สุดผ่าน CYP3A4 และไม่ควรให้ขนาด 80 mg เด็ดขาด หากลด LDL ไม่ลงควรเปลี่ยนเป็น Atorvastatin หรือเติม Ezetimibe'
  },
  {
    id: 'pitavastatin',
    name: 'Pitavastatin',
    genericName: 'Pitavastatin calcium',
    brandNames: ['Livalo'],
    classId: 'statin',
    className: 'Statin',
    intensity: 'moderate',
    intensities: ['moderate'],
    intensityLabel: 'Moderate Intensity',
    intensityDosing: {
      high: null,
      moderate: '1 - 4 mg/วัน',
      low: null
    },
    nlem: 'non-nlem',
    nlemFull: 'ยานอกบัญชียาหลักแห่งชาติ',
    nlemNote: 'ยานอกบัญชี มักเลือกใช้ในผู้ป่วยเบาหวาน/เสี่ยงเบาหวานสูง หรือมี drug interactions หลายตัว',
    strengths: ['2 mg', '4 mg'],
    doseRange: '1 - 4 mg รับประทานวันละ 1 ครั้ง',
    maxDose: '4 mg/day',
    timing: 'รับประทานเวลาใดก็ได้ พร้อมหรือไม่พร้อมอาหาร (Half-life ~12 ชม.)',
    ldlEffect: 'ลด 30% - 44%',
    ldlPercentNum: 40,
    tgEffect: 'ลด 15% - 22%',
    hdlEffect: 'เพิ่ม 5% - 10%',
    solubility: 'Lipophilic',
    cypMetabolism: 'ผ่าน Glucuronidation (UGT1A3/2B7) และ CYP2C9 เล็กน้อย แทบไม่ผ่าน CYP3A4',
    renalSafety: 'caution',
    renalDosing: 'CrCl 15-59 mL/min หรือ ESRD ที่ฟอกไต: เริ่ม 1 mg/day สูงสุดไม่เกิน 2 mg/day',
    hepaticDosing: 'ห้ามใช้ใน Active liver disease',
    drugInteractions: [
      'ห้ามใช้ร่วมกับ Cyclosporine (ระดับยาพุ่งสูง 4.6 เท่า)',
      'Erythromycin: ขนาดยาสูงสุดของ Pitavastatin ไม่เกิน 1 mg/day',
      'แทบไม่มีปฏิกิริยากับ CYP3A4 inhibitors (เช่น Azoles, Clarithromycin, Diltiazem)',
      'Gemfibrozil: หลีกเลี่ยงการใช้ร่วมกัน (เสี่ยง Myopathy / Rhabdomyolysis)',
      'Rifampin: ไม่เกิน Pitavastatin 2 mg/day',
      'Glecaprevir + Pibrentasvir (HCV): ใช้ Pitavastatin ขนาดต่ำสุด',
      'Colchicine, Fibrate อื่น (เช่น Fenofibrate), Niacin ≥ 1 g/day: เพิ่มความเสี่ยง Myopathy ชั่งประโยชน์และติดตามอาการกล้ามเนื้อ',
      'Fusidic acid ชนิดให้ทางระบบ: ห้ามใช้ร่วมกับ Statin และเว้น 7 วันหลังหยุด Fusidic acid (เสี่ยง Rhabdomyolysis)'
    ],
    adverseEffects: {
      common: ['Back pain', 'Constipation', 'Diarrhea', 'Myalgia'],
      rare: ['Rhabdomyolysis', 'Hypersensitivity']
    },
    monitoring: ['LFTs และ Lipid profile ตามมาตรฐาน'],
    pregnancy: 'โดยทั่วไปให้หยุดยาเมื่อตั้งครรภ์ และไม่ใช้ขณะให้นมบุตร (ESC: ห้ามใช้ยาลดไขมัน; ACC/AHA 2026 และฉลาก US ปัจจุบัน: ไม่ถือเป็นข้อห้ามเด็ดขาด พิจารณาเป็นรายบุคคล)',
    pearls: 'ผ่าน CYP metabolism น้อยมาก จึงมี interaction ผ่าน CYP3A4 น้อย ทั้งนี้ Statin ทุกตัวอาจเพิ่ม HbA1c / น้ำตาลในเลือด ควรติดตามในผู้ที่เสี่ยงเบาหวาน'
  },
  {
    id: 'pravastatin',
    name: 'Pravastatin',
    genericName: 'Pravastatin sodium',
    brandNames: ['Mevalotin', 'Pravachol'],
    classId: 'statin',
    className: 'Statin',
    intensity: 'moderate',
    intensities: ['moderate', 'low'],
    intensityLabel: 'Moderate & Low Intensity',
    intensityDosing: {
      high: null,
      moderate: '40 mg/วัน',
      low: '10 - 20 mg/วัน'
    },
    nlem: 'non-nlem',
    nlemFull: 'ยานอกบัญชียาหลักแห่งชาติ (ไม่มีในบัญชียาหลักฯ พ.ศ. 2569)',
    nlemNote: 'ไม่อยู่ในบัญชียาหลักฯ 2569 ตัวเลือกสำคัญในผู้ติดเชื้อ HIV ที่ได้รับยาต้านไวรัสสูตรที่มี Protease Inhibitors',
    strengths: ['20 mg', '40 mg'],
    doseRange: '10 - 40 mg วันละ 1 ครั้ง (ปรับได้ถึง 80 mg ในรายที่จำเป็น)',
    maxDose: '40 - 80 mg/day',
    timing: 'รับประทานก่อนนอน (Evening/Bedtime)',
    ldlEffect: 'ลด 20% - 37%',
    ldlPercentNum: 30,
    tgEffect: 'ลด 10% - 20%',
    hdlEffect: 'เพิ่ม 3% - 10%',
    solubility: 'Hydrophilic (ชอบน้ำ ไม่ละลายในไขมัน จึงแทบไม่ผ่าน blood-brain barrier หรือกล้ามเนื้อ)',
    cypMetabolism: 'ไม่ผ่าน Cytochrome P450! ขับออกทางตับ (Sulfation) และไต',
    renalSafety: 'caution',
    renalDosing: 'Severe renal impairment (CrCl < 30 mL/min): เริ่มต้น 10 mg/day',
    hepaticDosing: 'ห้ามใช้ใน Active liver disease',
    drugInteractions: [
      'Cyclosporine: ขนาด Pravastatin สูงสุดไม่เกิน 20 mg/day',
      'Gemfibrozil: หลีกเลี่ยงการใช้ร่วมกัน (เสี่ยง Myopathy / Rhabdomyolysis)',
      'Clarithromycin, Erythromycin, Bempedoic acid: ไม่เกิน Pravastatin 40 mg/day',
      'Darunavir + Ritonavir: ใช้ Pravastatin ขนาดต่ำสุดเท่าที่จำเป็น และติดตามอาการกล้ามเนื้อ',
      'Glecaprevir + Pibrentasvir (HCV): ลดขนาด Pravastatin ลงครึ่งหนึ่ง',
      'ไม่ผ่าน CYP3A4 จึงแทบไม่มีปฏิกิริยากับ Azoles',
      'Colchicine, Fibrate อื่น (เช่น Fenofibrate), Niacin ≥ 1 g/day: เพิ่มความเสี่ยง Myopathy ชั่งประโยชน์และติดตามอาการกล้ามเนื้อ',
      'Fusidic acid ชนิดให้ทางระบบ: ห้ามใช้ร่วมกับ Statin และเว้น 7 วันหลังหยุด Fusidic acid (เสี่ยง Rhabdomyolysis)'
    ],
    adverseEffects: {
      common: ['Nausea', 'Rash', 'Headache', 'Myalgia (อุบัติการณ์ต่ำกว่า Statin อื่น)'],
      rare: ['Rhabdomyolysis (พบน้อยมาก)']
    },
    monitoring: ['LFTs และ Lipid profile ตามมาตรฐาน'],
    pregnancy: 'โดยทั่วไปให้หยุดยาเมื่อตั้งครรภ์ และไม่ใช้ขณะให้นมบุตร (ESC: ห้ามใช้ยาลดไขมัน; ACC/AHA 2026 และฉลาก US ปัจจุบัน: ไม่ถือเป็นข้อห้ามเด็ดขาด พิจารณาเป็นรายบุคคล)',
    pearls: 'เป็น Statin ที่ไม่ผ่านเอนไซม์ CYP ในตับเลย จึงเป็นยาหลักในคนไข้ HIV/AIDS ที่ทานยาต้าน Protease Inhibitors หรือคนไข้ที่มีปัญหาปวดกล้ามเนื้อจาก lipophilic statin ตัวอื่น'
  },
  {
    id: 'fluvastatin',
    name: 'Fluvastatin',
    genericName: 'Fluvastatin sodium',
    brandNames: ['Lescol', 'Lescol XL'],
    classId: 'statin',
    className: 'Statin',
    intensity: 'low',
    intensities: ['moderate', 'low'],
    intensityLabel: 'Moderate & Low Intensity',
    intensityDosing: {
      high: null,
      moderate: '80 mg XL (หรือ 40 mg bid)',
      low: '20 - 40 mg/วัน'
    },
    nlem: 'non-nlem',
    nlemFull: 'ยานอกบัญชียาหลักแห่งชาติ',
    nlemNote: 'ยานอกบัญชี ปัจจุบันใช้น้อยลง มักใช้ในรายที่ทนยาตัวอื่นไม่ได้หรือมีปัญหาไต/ตับจำเพาะ',
    strengths: ['40 mg', '80 mg (XL)'],
    doseRange: '20 - 40 mg ก่อนนอน หรือ 80 mg XL วันละ 1 ครั้งเวลาใดก็ได้',
    maxDose: '80 mg/day',
    timing: 'Regular: ก่อนนอน; XL: เวลาใดก็ได้พร้อมหรือไม่พร้อมอาหาร',
    ldlEffect: 'ลด 22% - 36%',
    ldlPercentNum: 28,
    tgEffect: 'ลด 10% - 18%',
    hdlEffect: 'เพิ่ม 3% - 8%',
    solubility: 'Hydrophilic / Lipophilic balance',
    cypMetabolism: 'CYP2C9 เป็นหลัก (ไม่ผ่าน CYP3A4)',
    renalSafety: 'safe',
    renalDosing: 'ไม่ต้องปรับขนาดยาในผู้ป่วยโรคไต (ขับออกทางไต < 6%)',
    hepaticDosing: 'ห้ามใช้ใน Active liver disease',
    drugInteractions: [
      'Gemfibrozil: หลีกเลี่ยงการใช้ร่วมกัน (เสี่ยง Myopathy / Rhabdomyolysis)',
      'Cyclosporine: ไม่เกิน Fluvastatin 20 mg วันละ 2 ครั้ง; ชนิด XL: หลีกเลี่ยง',
      'Fluconazole (CYP2C9 inhibitor): ไม่เกิน Fluvastatin 20 mg วันละ 2 ครั้ง; ชนิด XL: หลีกเลี่ยง',
      'Glecaprevir + Pibrentasvir (HCV): ใช้ Fluvastatin ขนาดต่ำสุด',
      'Warfarin: ตรวจ INR ก่อนเริ่มยาและทุกครั้งที่ปรับขนาด',
      'Colchicine, Fibrate อื่น (เช่น Fenofibrate), Niacin ≥ 1 g/day: เพิ่มความเสี่ยง Myopathy ชั่งประโยชน์และติดตามอาการกล้ามเนื้อ',
      'Fusidic acid ชนิดให้ทางระบบ: ห้ามใช้ร่วมกับ Statin และเว้น 7 วันหลังหยุด Fusidic acid (เสี่ยง Rhabdomyolysis)'
    ],
    adverseEffects: {
      common: ['Dyspepsia', 'Headache', 'Abdominal pain'],
      rare: ['Rhabdomyolysis']
    },
    monitoring: ['LFTs และ Lipid profile'],
    pregnancy: 'โดยทั่วไปให้หยุดยาเมื่อตั้งครรภ์ และไม่ใช้ขณะให้นมบุตร (ESC: ห้ามใช้ยาลดไขมัน; ACC/AHA 2026 และฉลาก US ปัจจุบัน: ไม่ถือเป็นข้อห้ามเด็ดขาด พิจารณาเป็นรายบุคคล)',
    pearls: 'ขับออกทางไตน้อยมาก จึงไม่ต้องปรับขนาดยาในโรคไต แต่ประสิทธิภาพในการลด LDL ต่ำกว่า Atorvastatin และ Rosuvastatin'
  },
  {
    id: 'ezetimibe',
    name: 'Ezetimibe',
    genericName: 'Ezetimibe',
    brandNames: ['Ezetrol', 'Zetia', 'Ezetimibe GPO', 'Zient'],
    classId: 'ezetimibe',
    className: 'Cholesterol Absorption Inhibitor',
    intensity: 'non_statin',
    intensities: ['non_statin'],
    intensityLabel: 'Non-Statin (Add-on / Monotherapy)',
    intensityDosing: null,
    nonStatinRole: 'ยับยั้ง NPC1L1 เสริม Statin ลด LDL เพิ่ม ~25% หรือ Monotherapy เมื่อทน Statin ไม่ได้',
    nonStatinDose: '10 mg วันละ 1 ครั้ง',
    nlem: 'ค',
    nlemFull: 'บัญชียาหลักแห่งชาติ บัญชี ค (ตามเงื่อนไข)',
    nlemNote: 'เงื่อนไขบัญชีฯ 2569: Sitosterolemia (ข้อบ่งชี้แรก) หรือผู้ป่วย ASCVD ที่ได้ Statin แล้ว LDL-C ยังสูงกว่าเป้าหมาย (ACS: 55, โรคหลอดเลือดหัวใจเรื้อรัง: 70 mg/dL) ติดตามหลัง 4-6 สัปดาห์',
    strengths: ['10 mg'],
    doseRange: '10 mg รับประทานวันละ 1 ครั้ง',
    maxDose: '10 mg/day',
    timing: 'รับประทานเวลาใดก็ได้ พร้อมหรือไม่พร้อมอาหาร',
    ldlEffect: 'ลด 10% - 18% (เมื่อเสริมกับ Statin จะลด LDL เพิ่มอีก ~25%)',
    ldlPercentNum: 18,
    tgEffect: 'ลด 5% - 10%',
    hdlEffect: 'เพิ่ม 1% - 3%',
    solubility: 'Lipophilic',
    cypMetabolism: 'Glucuronidation ในลำไส้เล็กและตับ (ไม่ผ่าน CYP450)',
    renalSafety: 'safe',
    renalDosing: 'ไม่ต้องปรับขนาดยาในผู้ป่วยโรคไตทุกระยะ หรือผู้ป่วยฟอกเลือด',
    hepaticDosing: 'Child-Pugh A: ไม่ต้องปรับขนาด; Child-Pugh B หรือ C: ไม่แนะนำให้ใช้',
    drugInteractions: [
      'Cyclosporine: เพิ่มระดับยา Ezetimibe ในเลือด (ควรติดตามใกล้ชิด)',
      'Bile acid sequestrants (Cholestyramine): ลดการดูดซึม Ezetimibe (ควรทาน Ezetimibe ก่อนอย่างน้อย 2 ชม. หรือหลัง 4 ชม.)',
      'Fenofibrate: สามารถให้ร่วมกันได้เพื่อลด LDL + TG'
    ],
    adverseEffects: {
      common: ['Diarrhea / GI discomfort', 'Fatigue', 'Arthralgia'],
      rare: ['Hepatotoxicity (เมื่อใช้ร่วมกับ Statin)', 'Pancreatitis', 'Thrombocytopenia']
    },
    monitoring: ['LFTs เมื่อใช้ร่วมกับ Statin; ตรวจติดตาม Lipid panel ที่ 4-12 สัปดาห์'],
    pregnancy: 'Category C (ใช้เฉพาะเมื่อประโยชน์เหนือกว่าความเสี่ยงอย่างชัดเจน)',
    pearls: 'กลไกยับยั้งโปรตีน NPC1L1 ที่ลำไส้เล็ก ทำให้ลดการดูดซึม Cholesterol เมื่อใช้คู่กับ Statin จะเสริมฤทธิ์กันได้อย่างดีเยี่ยม (Dual Inhibition: ตับ + ลำไส้) เพิ่มการลด LDL ได้อีก ~25% โดยไม่เพิ่มความเสี่ยงปวดกล้ามเนื้อ'
  },
  {
    id: 'atorva_eze',
    name: 'Atorvastatin + Ezetimibe',
    genericName: 'Atorvastatin / Ezetimibe FDC',
    brandNames: ['Atozet', 'Liptruzet'],
    classId: 'combination',
    className: 'Fixed-Dose Combination (FDC)',
    intensity: 'high',
    intensities: ['high'],
    intensityLabel: 'High Intensity FDC',
    intensityDosing: {
      high: '10/10, 20/10, 40/10, 80/10 mg/วัน',
      moderate: null,
      low: null
    },
    nlem: 'non-nlem',
    nlemFull: 'ยานอกบัญชียาหลักแห่งชาติ (เบิกแยก Atorvastatin + Ezetimibe ในบัญชี ค ได้)',
    nlemNote: 'ช่วยเพิ่มความร่วมมือในการกินยา (Adherence) เม็ดเดียววันละครั้ง',
    strengths: ['10/10 mg', '20/10 mg', '40/10 mg'],
    doseRange: '1 เม็ด วันละ 1 ครั้ง',
    maxDose: '80/10 mg/day (ทั่วไปใช้ 20/10 หรือ 40/10 mg)',
    timing: 'รับประทานเวลาใดก็ได้ พร้อมหรือไม่พร้อมอาหาร',
    ldlEffect: 'ลด 50% - 60%',
    ldlPercentNum: 60,
    tgEffect: 'ลด 30% - 40%',
    hdlEffect: 'เพิ่ม 5% - 9%',
    solubility: 'Lipophilic combo',
    cypMetabolism: 'CYP3A4 (ส่วนของ Atorvastatin)',
    renalSafety: 'safe',
    renalDosing: 'ไม่ต้องปรับขนาดยาในโรคไตทุกระยะ',
    hepaticDosing: 'ห้ามใช้ใน Active liver disease หรือ Child-Pugh B/C',
    drugInteractions: [
      'Gemfibrozil: หลีกเลี่ยงการใช้ร่วมกัน (เสี่ยง Myopathy / Rhabdomyolysis)',
      'Cyclosporine: ไม่แนะนำให้ใช้ร่วมกัน (ฉลาก US; MIMS ระบุเป็นข้อห้ามใช้)',
      'ระวังและจำกัดขนาดยาเมื่อใช้ร่วมกับ CYP3A4 inhibitors (เช่น Clarithromycin, Erythromycin, Itraconazole, Ketoconazole, Posaconazole, Voriconazole, Fluconazole, HIV Protease Inhibitors)',
      'Clarithromycin, Itraconazole, Darunavir + Ritonavir: ไม่ควรใช้ Atorvastatin เกิน 20 mg/day',
      'Glecaprevir + Pibrentasvir (HCV): หลีกเลี่ยงการใช้ร่วมกัน',
      'หลีกเลี่ยง Grapefruit juice ปริมาณมาก (> 1.2 ลิตร/วัน)',
      'Colchicine, Fibrate อื่น (เช่น Fenofibrate), Niacin ≥ 1 g/day: เพิ่มความเสี่ยง Myopathy ชั่งประโยชน์และติดตามอาการกล้ามเนื้อ',
      'Fusidic acid ชนิดให้ทางระบบ: ห้ามใช้ร่วมกับ Statin และเว้น 7 วันหลังหยุด Fusidic acid (เสี่ยง Rhabdomyolysis)'
    ],
    adverseEffects: {
      common: ['Myalgia', 'Diarrhea', 'Mild transaminitis'],
      rare: ['Rhabdomyolysis']
    },
    monitoring: ['LFTs, Lipid profile ที่ 4-12 สัปดาห์'],
    pregnancy: 'โดยทั่วไปให้หยุดยาเมื่อตั้งครรภ์ และไม่ใช้ขณะให้นมบุตร (ESC: ห้ามใช้ยาลดไขมัน; ACC/AHA 2026 และฉลาก US ปัจจุบัน: ไม่ถือเป็นข้อห้ามเด็ดขาด พิจารณาเป็นรายบุคคล)',
    pearls: 'การรวม Atorvastatin + Ezetimibe ช่วยให้ผู้ป่วย ACS / Very High-risk ASCVD บรรลุเป้าหมาย LDL < 55 mg/dL ได้รวดเร็ว โดยไม่ต้องดันขนาด Statin ไปถึง 80 mg จึงลดความเสี่ยงกล้ามเนื้ออักเสบ'
  },
  {
    id: 'rosuva_eze',
    name: 'Rosuvastatin + Ezetimibe',
    genericName: 'Rosuvastatin / Ezetimibe FDC',
    brandNames: ['Ezuvas', 'Lypstaplus', 'Rosuzet'],
    classId: 'combination',
    className: 'Fixed-Dose Combination (FDC)',
    intensity: 'high',
    intensities: ['high'],
    intensityLabel: 'High Intensity FDC',
    intensityDosing: {
      high: '5/10, 10/10, 20/10 mg/วัน',
      moderate: null,
      low: null
    },
    nlem: 'non-nlem',
    nlemFull: 'ยานอกบัญชียาหลักแห่งชาติ',
    nlemNote: 'สูตรผสมที่ลด LDL ได้สูงสุดถึง 65-72%',
    strengths: ['5/10 mg', '10/10 mg', '20/10 mg'],
    doseRange: '1 เม็ด วันละ 1 ครั้ง',
    maxDose: '20/10 mg/day',
    timing: 'รับประทานเวลาใดก็ได้ พร้อมหรือไม่พร้อมอาหาร',
    ldlEffect: 'ลด 60% - 72%',
    ldlPercentNum: 65,
    tgEffect: 'ลด 25% - 35%',
    hdlEffect: 'เพิ่ม 8% - 15%',
    solubility: 'Hydrophilic / Lipophilic',
    cypMetabolism: 'CYP2C9 เล็กน้อย (Interaction ต่ำ)',
    renalSafety: 'caution',
    renalDosing: 'CrCl < 30 mL/min: เริ่มขนาดต่ำ 5/10 mg และระวังการใช้',
    hepaticDosing: 'ห้ามใช้ใน Active liver disease',
    drugInteractions: [
      'Cyclosporine: ระดับยา Rosuvastatin สูงขึ้น 7 เท่า (จำกัดขนาดไม่เกิน 5 mg/day)',
      'Gemfibrozil: ระดับยา Rosuvastatin สูงขึ้น 2 เท่า (หลีกเลี่ยงการใช้ร่วมกัน)',
      'Atazanavir + Ritonavir, Lopinavir + Ritonavir, Glecaprevir + Pibrentasvir: ไม่เกิน Rosuvastatin 10 mg/day (เริ่ม 5 mg)',
      'Darunavir + Ritonavir: ใช้ Rosuvastatin ขนาดต่ำสุดเท่าที่จำเป็น และติดตามอาการกล้ามเนื้อ',
      'Antacids (Al/Mg hydroxide): ลดการดูดซึมยา Rosuvastatin ลง 50% (ควรทานห่างกันอย่างน้อย 2 ชม.)',
      'Warfarin: อาจเพิ่มค่า INR เล็กน้อย ต้องติดตาม INR เมื่อเริ่มยาหรือปรับขนาด',
      'Colchicine, Fibrate อื่น (เช่น Fenofibrate), Niacin ≥ 1 g/day: เพิ่มความเสี่ยง Myopathy ชั่งประโยชน์และติดตามอาการกล้ามเนื้อ',
      'Fusidic acid ชนิดให้ทางระบบ: ห้ามใช้ร่วมกับ Statin และเว้น 7 วันหลังหยุด Fusidic acid (เสี่ยง Rhabdomyolysis)'
    ],
    adverseEffects: {
      common: ['Headache', 'Myalgia', 'GI upset'],
      rare: ['Rhabdomyolysis']
    },
    monitoring: ['LFTs, Renal function, Lipid profile'],
    pregnancy: 'โดยทั่วไปให้หยุดยาเมื่อตั้งครรภ์ และไม่ใช้ขณะให้นมบุตร (ESC: ห้ามใช้ยาลดไขมัน; ACC/AHA 2026 และฉลาก US ปัจจุบัน: ไม่ถือเป็นข้อห้ามเด็ดขาด พิจารณาเป็นรายบุคคล)',
    pearls: 'สูตรผสมที่แรงที่สุดในท้องตลาด เหมาะกับผู้ป่วยที่ต้องการลด LDL-C ลงเกิน 65% จาก baseline เช่น ผู้ป่วย ACS ร่วมกับเบาหวาน'
  },
  {
    id: 'fenofibrate',
    name: 'Fenofibrate',
    genericName: 'Fenofibrate',
    brandNames: ['Lipanthyl', 'Lipanthyl Penta', 'Fenomax', 'Supralip', 'Fenofibrate GPO'],
    classId: 'fibrate',
    className: 'Fibrate (PPAR-α Agonist)',
    intensity: 'non_statin',
    intensities: ['non_statin'],
    intensityLabel: 'Non-Statin (Triglyceride-Lowering Fibrate)',
    intensityDosing: null,
    nonStatinRole: 'ลด TG 20-35% ปลอดภัยเมื่อใช้ร่วมกับ Statin (ป้องกัน Pancreatitis)',
    nonStatinDose: '145 - 200 mg วันละ 1 ครั้ง พร้อมอาหาร',
    nlem: 'ค',
    nlemFull: 'บัญชียาหลักแห่งชาติ บัญชี ค',
    nlemNote: 'ข้อบ่งใช้หลัก: Severe Hypertriglyceridemia (TG ≥ 500 mg/dL) เพื่อป้องกันตับอ่อนอักเสบ หรือ High-risk ที่มี High TG + Low HDL',
    strengths: ['100 mg capsule', '145 mg tablet', '160 mg tablet', '200 mg capsule', '300 mg capsule', '135 mg modified-release capsule (choline fenofibrate)'],
    doseRange: '145 - 200 mg รับประทานวันละ 1 ครั้ง',
    maxDose: '200 mg/day (micronized) หรือ 145 mg/day (nanoparticle)',
    timing: 'พร้อมอาหาร (Micro-formulations ดูดซึมดีขึ้นเมื่อทานพร้อมอาหาร)',
    ldlEffect: 'ลด 5% - 20% (แต่อาจเพิ่ม LDL ในผู้ป่วย Very High TG จากการเร่ง VLDL catabolism)',
    ldlPercentNum: 10,
    tgEffect: 'ลด 20% - 35%',
    hdlEffect: 'เพิ่ม 6% - 18%',
    solubility: 'Lipophilic (Prodrug เปลี่ยนเป็น Fenofibric acid)',
    cypMetabolism: 'Glucuronidation (ไม่ยับยั้ง OATP1B1 จึงเหมาะกว่า Gemfibrozil เมื่อใช้ร่วมกับ Statin)',
    renalSafety: 'danger',
    renalDosing: 'แนวทางไทย 2567: eGFR 45-59 ไม่เกิน 100 mg/day (nano 72.5); eGFR < 45 หรือปลูกถ่ายไต ไม่ควรใช้ (ฉลากยา: ห้ามใช้เมื่อ eGFR < 30)',
    hepaticDosing: 'ห้ามใช้ใน Severe hepatic impairment หรือ Gallbladder disease',
    drugInteractions: [
      'ใช้ร่วมกับ Statin ได้ (เหมาะกว่า Gemfibrozil) แต่เพิ่มความเสี่ยง Myopathy ติดตามอาการกล้ามเนื้อ',
      'Warfarin: เสริมฤทธิ์กัน ทำให้ INR สูงขึ้น ต้องลดขนาด Warfarin ลง 30-50% และติดตาม INR',
      'Cyclosporine: เพิ่มความเสี่ยงไตเสื่อม'
    ],
    adverseEffects: {
      common: ['Dyspepsia / Nausea', 'Reversible Serum Creatinine elevation', 'Mild LFT elevation', 'Gallstones (นิ่วถุงน้ำดี)'],
      rare: ['Pancreatitis', 'Myopathy / Rhabdomyolysis (ต่ำมากเมื่อเทียบกับ Gemfibrozil)']
    },
    monitoring: [
      'Serum Creatinine / eGFR: ตรวจที่ 3 เดือน และทุก 6 เดือน (หาก Cr เพิ่มขึ้น > 30% ต้องหยุดยา)',
      'LFTs: ตรวจติดตามทุก 3-6 เดือน'
    ],
    pregnancy: 'Category C',
    pearls: 'เป็น Fibrate ตัวเลือกเดียวที่ปลอดภัยในการใช้ร่วมกับ Statin (ต่างจาก Gemfibrozil ที่ห้ามใช้ร่วมเด็ดขาด) และเป็นยาหลักเมื่อ TG ≥ 500 mg/dL เพื่อป้องกัน Acute Pancreatitis ระวังการใช้ในโรคไตเรื้อรัง'
  },
  {
    id: 'gemfibrozil',
    name: 'Gemfibrozil',
    genericName: 'Gemfibrozil',
    brandNames: ['Lopid', 'Gemfibrozil GPO', 'Minilip'],
    classId: 'fibrate',
    className: 'Fibrate (PPAR-α Agonist)',
    intensity: 'non_statin',
    intensities: ['non_statin'],
    intensityLabel: 'Non-Statin (Triglyceride-Lowering Fibrate)',
    intensityDosing: null,
    nonStatinRole: 'ลด TG 20-35% (⚠️ ไม่แนะนำให้ใช้ร่วมกับ Statin เสี่ยง Rhabdomyolysis)',
    nonStatinDose: '600 mg วันละ 2 ครั้ง ก่อนอาหารเช้า-เย็น 30 นาที',
    nlem: 'ก',
    nlemFull: 'บัญชียาหลักแห่งชาติ บัญชี ก',
    nlemNote: 'ยาบัญชี ก ลด TG ได้ดี แต่มีข้อห้ามสำคัญคือ ห้ามใช้ร่วมกับ Statin เด็ดขาด',
    strengths: ['300 mg capsule', '600 mg tablet', '900 mg tablet'],
    doseRange: '600 mg รับประทานวันละ 2 ครั้ง ก่อนอาหารเช้าและเย็น 30 นาที',
    maxDose: '1200 mg/day',
    timing: 'รับประทานก่อนอาหาร 30 นาที (เช้า-เย็น)',
    ldlEffect: 'เปลี่ยนแปลงไม่แน่นอน (-5% ถึง +15%)',
    ldlPercentNum: 0,
    tgEffect: 'ลด 20% - 35%',
    hdlEffect: 'เพิ่ม 6% - 18%',
    solubility: 'Lipophilic',
    cypMetabolism: 'ยับยั้ง CYP2C8 และยับยั้ง OATP1B1 hepatic uptake transporter อย่างรุนแรง',
    renalSafety: 'danger',
    renalDosing: 'แนวทางไทย 2567: eGFR < 45 ไม่เกิน 600 mg/day; ฉลากยา: ห้ามใช้ในไตเสื่อมรุนแรง',
    hepaticDosing: 'ห้ามใช้ใน Severe hepatic impairment, Biliary cirrhosis หรือ Gallbladder disease',
    drugInteractions: [
      '⚠️ หลีกเลี่ยงการใช้ร่วมกับ STATIN ทุกตัว (ห้ามใช้ร่วมกับ Simvastatin) เพราะยับยั้งการจับของ Statin เข้าตับ ทำให้ระดับ Statin ในกระแสเลือดพุ่งสูงหลายเท่า เกิด Rhabdomyolysis ไตวาย และเสียชีวิตได้',
      'ห้ามใช้ร่วมกับ Repaglinide (ทำให้เกิดภาวะ Severe Hypoglycemia จาก CYP2C8 inhibition)',
      'Warfarin: เสริมฤทธิ์กัน ต้องลดขนาด Warfarin ลงครึ่งหนึ่ง'
    ],
    adverseEffects: {
      common: ['Dyspepsia / Abdominal pain', 'Diarrhea', 'Nausea/Vomiting'],
      rare: ['Severe Rhabdomyolysis (โดยเฉพาะเมื่อมี statin)', 'Gallstones', 'Cholestatic jaundice']
    },
    monitoring: ['LFTs, CBC, Lipid panel, Renal function'],
    pregnancy: 'Category C',
    pearls: '⚠️ ข้อห้ามสำคัญระดับประเทศ: ห้ามจ่าย Gemfibrozil คู่กับ Statin เด็ดขาด หากจำเป็นต้องให้ Fibrate ร่วมกับ Statin ต้องสั่งเป็น Fenofibrate เท่านั้น'
  },
  {
    id: 'evolocumab',
    name: 'Evolocumab',
    genericName: 'Evolocumab (Monoclonal Antibody)',
    brandNames: ['Repatha'],
    classId: 'pcsk9',
    className: 'PCSK9 Inhibitor (Monoclonal Antibody)',
    intensity: 'non_statin',
    intensities: ['non_statin'],
    intensityLabel: 'Non-Statin (PCSK9 Inhibitor mAb)',
    intensityDosing: null,
    nonStatinRole: 'ลด LDL 55-65% (เมื่อรวมกับ Statin ลดได้ถึง 75-85%)',
    nonStatinDose: '140 mg SC ทุก 2 สัปดาห์ หรือ 420 mg SC เดือนละ 1 ครั้ง',
    nlem: 'non-nlem',
    nlemFull: 'ยานอกบัญชียาหลักแห่งชาติ (มีโครงการเข้าถึงยาในบางรพ.ศูนย์)',
    nlemNote: 'ใช้ใน Very High-risk ASCVD ASCVD หรือ HeFH ที่ได้ Max Statin + Ezetimibe แล้ว LDL ยังไม่ถึงเป้าหมาย หรือ Severe Statin Intolerance',
    strengths: ['140 mg / 1 mL prefilled autoinjector (SureClick)'],
    doseRange: '140 mg ฉีดใต้ผิวหนัง (SC) ทุก 2 สัปดาห์ หรือ 420 mg SC เดือนละ 1 ครั้ง',
    maxDose: '140 mg Q2W หรือ 420 mg Monthly',
    timing: 'ฉีดเข้าใต้ผิวหนังบริเวณหน้าท้อง ต้นขา หรือต้นแขน',
    ldlEffect: 'ลด 55% - 65% (เมื่อเติมเข้ากับ Statin จะลด LDL รวมได้ถึง 75-85%)',
    ldlPercentNum: 60,
    tgEffect: 'ลด 15% - 25%',
    hdlEffect: 'เพิ่ม 6% - 10%',
    solubility: 'Biologic (IgG2 monoclonal antibody)',
    cypMetabolism: 'Catabolized เป็นเปปไทด์และกรดอะมิโน ไม่ผ่านตับ CYP450',
    renalSafety: 'safe',
    renalDosing: 'ไม่ต้องปรับขนาดยาในผู้ป่วยไตเสื่อมทุกระดับ รวมถึง ESRD ที่ฟอกไต',
    hepaticDosing: 'ไม่ต้องปรับขนาดยาใน Mild-to-moderate hepatic impairment',
    drugInteractions: ['ไม่มีปฏิกิริยากับยากลุ่ม Cytochrome P450 หรือยากินทั่วไป'],
    adverseEffects: {
      common: ['Injection site reaction (แดง คัน ปวด บริเวณที่ฉีด ~3% ใกล้เคียงยาหลอก)', 'Nasopharyngitis / Upper respiratory symptoms', 'Back pain', 'Flu-like symptoms'],
      rare: ['Allergic reaction / Urticaria (< 1%)']
    },
    monitoring: ['Lipid panel ที่ 4-12 สัปดาห์หลังเริ่มฉีด (ลด LDL ได้รวดเร็วมากภายใน 2 สัปดาห์)'],
    pregnancy: 'ข้อมูลในมนุษย์ไม่เพียงพอ (IgG ข้ามรกได้) ควรหลีกเลี่ยงหากไม่จำเป็น',
    pearls: 'ยับยั้งโปรตีน PCSK9 ทำให้ LDL Receptors บนผิวเซลล์ตับไม่ถูกทำลาย จึงนำ LDL ออกจากเลือดได้มหาศาล ฉีดง่ายเดือนละ 2 ครั้ง ปลอดภัย ไร้ปัญหาปวดกล้ามเนื้อ แต่ราคาสูง'
  },
  {
    id: 'alirocumab',
    name: 'Alirocumab',
    genericName: 'Alirocumab (Monoclonal Antibody)',
    brandNames: ['Praluent'],
    classId: 'pcsk9',
    className: 'PCSK9 Inhibitor (Monoclonal Antibody)',
    intensity: 'non_statin',
    intensities: ['non_statin'],
    intensityLabel: 'Non-Statin (PCSK9 Inhibitor mAb)',
    intensityDosing: null,
    nonStatinRole: 'ลด LDL 50-60% ลดอุบัติการณ์ MACE ซ้ำใน Post-ACS',
    nonStatinDose: '75 - 150 mg SC ทุก 2 สัปดาห์',
    nlem: 'non-nlem',
    nlemFull: 'ยานอกบัญชียาหลักแห่งชาติ',
    nlemNote: 'ลดความเสี่ยง Major Adverse Cardiovascular Events (MACE) ในผู้ป่วยหลัง Acute Coronary Syndrome',
    strengths: ['75 mg / 1 mL', '150 mg / 1 mL prefilled pen'],
    doseRange: 'เริ่ม 75 mg SC ทุก 2 สัปดาห์; หากต้องการลด LDL เพิ่มปรับเป็น 150 mg SC ทุก 2 สัปดาห์',
    maxDose: '150 mg Q2W หรือ 300 mg Monthly',
    timing: 'ฉีดเข้าใต้ผิวหนัง (SC) ทุก 2 สัปดาห์',
    ldlEffect: 'ลด 50% - 60%',
    ldlPercentNum: 55,
    tgEffect: 'ลด 12% - 18%',
    hdlEffect: 'เพิ่ม 5% - 8%',
    solubility: 'Biologic (IgG1 fully human monoclonal antibody)',
    cypMetabolism: 'Degraded through protein catabolism',
    renalSafety: 'safe',
    renalDosing: 'ไม่ต้องปรับขนาดยาในผู้ป่วยโรคไต',
    hepaticDosing: 'ไม่ต้องปรับขนาดใน Mild-moderate hepatic impairment',
    drugInteractions: ['ไม่มี CYP interactions'],
    adverseEffects: {
      common: ['Injection site reactions', 'Pruritus', 'Flu-like symptoms'],
      rare: ['Hypersensitivity vasculitis']
    },
    monitoring: ['Lipid panel ติดตามที่ 4-8 สัปดาห์'],
    pregnancy: 'หลีกเลี่ยงในสตรีมีครรภ์',
    pearls: 'การศึกษา ODYSSEY OUTCOMES: ลด MACE ในผู้ป่วยหลัง ACS (HR 0.85) และพบ all-cause mortality ต่ำกว่า ในระดับ nominal'
  },
  {
    id: 'inclisiran',
    name: 'Inclisiran',
    genericName: 'Inclisiran sodium (small interfering RNA - siRNA)',
    brandNames: ['Sybrava', 'Leqvio'],
    classId: 'pcsk9',
    className: 'siRNA (PCSK9 mRNA Silencer)',
    intensity: 'non_statin',
    intensities: ['non_statin'],
    intensityLabel: 'Non-Statin (siRNA Gene Silencer)',
    intensityDosing: null,
    nonStatinRole: 'สลาย PCSK9 mRNA ในตับ ลด LDL ~50-55% ฉีดเพียงปีละ 2 ครั้ง',
    nonStatinDose: '284 mg SC เข็มแรก, เดือนที่ 3, จากนั้นทุก 6 เดือน',
    nlem: 'non-nlem',
    nlemFull: 'ยานอกบัญชียาหลักแห่งชาติ',
    nlemNote: 'นวัตกรรมชีววัตถุ siRNA ฉีดเพียงปีละ 2 ครั้งโดยแพทย์/พยาบาล',
    strengths: ['284 mg / 1.5 mL prefilled syringe'],
    doseRange: '284 mg SC เข็มแรก, ตามด้วยเข็มที่ 2 ที่ 3 เดือน, จากนั้นฉีดทุก 6 เดือน',
    maxDose: '284 mg ทุก 6 เดือน',
    timing: 'ฉีดใต้ผิวหนังโดยบุคลากรทางการแพทย์ (Clinic/Hospital administration)',
    ldlEffect: 'ลด 50% - 55% อย่างต่อเนื่องยาวนานตลอดทั้งปี',
    ldlPercentNum: 52,
    tgEffect: 'ลด 10% - 15%',
    hdlEffect: 'เพิ่ม 6% - 9%',
    solubility: 'Chemically synthesized double-stranded siRNA conjugated with GalNAc',
    cypMetabolism: 'Targeted uptake เข้าสู่ตับผ่าน ASGPR receptor ไม่ผ่าน CYP',
    renalSafety: 'safe',
    renalDosing: 'ไม่ต้องปรับขนาดยาในไตเสื่อมระดับเล็กน้อยถึงรุนแรง; ยังไม่มีการศึกษาใน ESRD; ไม่ควรฟอกเลือดภายใน 72 ชม. หลังฉีด',
    hepaticDosing: 'ไม่ต้องปรับขนาดใน Mild-moderate hepatic impairment',
    drugInteractions: ['ไม่มีปฏิกิริยากับยาตัวอื่น'],
    adverseEffects: {
      common: ['Injection site adverse reactions (เจ็บ/แดง บริเวณที่ฉีด ~8%)', 'Arthralgia', 'Urinary tract infection'],
      rare: ['Hypersensitivity']
    },
    monitoring: ['Lipid profile ติดตามก่อนนัดฉีดเข็มถัดไป'],
    pregnancy: 'หลีกเลี่ยงในสตรีมีครรภ์',
    pearls: 'อาศัยกลไก RNA interference เข้าไปสลาย mRNA ของยีน PCSK9 ในเซลล์ตับโดยตรง ทำให้หยุดการผลิต PCSK9 ฉีดเพียงปีละ 2 ครั้ง ช่วยลดปัญหาคนไข้ลืมกินยาหรือฉีดยา'
  },
  {
    id: 'bempedoic',
    name: 'Bempedoic Acid',
    genericName: 'Bempedoic acid',
    brandNames: ['Nexletol', 'Nilemdo'],
    classId: 'acli',
    className: 'ATP-Citrate Lyase (ACL) Inhibitor',
    intensity: 'non_statin',
    intensities: ['non_statin'],
    intensityLabel: 'Non-Statin (ACL Inhibitor)',
    intensityDosing: null,
    nonStatinRole: 'ยับยั้ง ACL ในตับ ลด LDL 15-25% ไม่ผ่านกล้ามเนื้อ จึงไม่ทำให้ปวดกล้ามเนื้อ',
    nonStatinDose: '180 mg วันละ 1 ครั้ง',
    nlem: 'non-nlem',
    nlemFull: 'ยานอกบัญชียาหลักแห่งชาติ',
    nlemNote: 'ตัวเลือกอันดับหนึ่งสำหรับผู้ป่วยที่ทน Statin ไม่ได้จากอาการปวดกล้ามเนื้อ (Statin-Intolerant Patients)',
    strengths: ['180 mg'],
    doseRange: '180 mg รับประทานวันละ 1 ครั้ง',
    maxDose: '180 mg/day',
    timing: 'รับประทานเวลาใดก็ได้ พร้อมหรือไม่พร้อมอาหาร',
    ldlEffect: 'ลด 15% - 25% (เมื่อใช้ร่วมกับ Ezetimibe ลดได้ ~35-40%)',
    ldlPercentNum: 20,
    tgEffect: 'ลดเล็กน้อย (-5%)',
    hdlEffect: 'ลดเล็กน้อย (-5%)',
    solubility: 'Small molecule prodrug',
    cypMetabolism: 'เปลี่ยนเป็น Active form (ETC-1002-CoA) โดยเอนไซม์ ACSVL1 ซึ่งพบเฉพาะในตับ (ไม่มีในกล้ามเนื้อ)',
    renalSafety: 'caution',
    renalDosing: 'CrCl < 30 mL/min หรือ ESRD: ข้อมูลจำกัด ควรติดตามอาการอย่างใกล้ชิด',
    hepaticDosing: 'Severe hepatic impairment: ไม่แนะนำ',
    drugInteractions: [
      'Simvastatin: หลีกเลี่ยงการใช้ร่วมกับ Simvastatin > 20 mg/day (ระดับ Simvastatin สูงขึ้น 2 เท่า)',
      'Pravastatin: หลีกเลี่ยง Pravastatin > 40 mg/day',
      'ไม่เพิ่มความเข้มข้นของ Atorvastatin หรือ Rosuvastatin อย่างมีนัยสำคัญ'
    ],
    adverseEffects: {
      common: ['Hyperuricemia (กรดยูริกในเลือดสูงขึ้นเฉลี่ย 0.8 mg/dL)', 'Gout flare (กำเริบของโรคเกาต์ ~1.5%)', 'Abdominal pain', 'Muscle spasms'],
      rare: ['Tendon rupture (เอ็นฉีกขาด เช่น Achilles tendon ~0.5%)', 'Elevated hepatic transaminases']
    },
    monitoring: ['Serum Uric acid (โดยเฉพาะในผู้ที่มีประวัติโรคเกาต์เดิม)', 'LFTs, Lipid profile'],
    pregnancy: 'Contraindicated (ห้ามใช้ในหญิงมีครรภ์)',
    pearls: 'ยับยั้งเอนไซม์ ACL ในวิถีสังเคราะห์ Cholesterol ก่อนหน้า HMG-CoA reductase ความพิเศษคือยาเป็น Prodrug ที่จะถูกเปลี่ยนเป็นรูปออกฤทธิ์ได้เฉพาะในตับเท่านั้น เพราะกล้ามเนื้อลายไม่มีเอนไซม์ ACSVL1 จึง ไม่ทำให้เกิดอาการปวดกล้ามเนื้อ (No Statin-associated muscle symptoms) แต่ต้องระวังโรคเกาต์กำเริบ'
  },
  {
    id: 'icosapent',
    name: 'Icosapent Ethyl',
    genericName: 'Icosapent ethyl (Highly purified EPA)',
    brandNames: ['Epadel S900', 'Vascepa'],
    classId: 'omega3',
    className: 'Purified Omega-3 Fatty Acid (EPA)',
    intensity: 'non_statin',
    intensities: ['non_statin'],
    intensityLabel: 'Non-Statin (Purified EPA Omega-3)',
    intensityDosing: null,
    nonStatinRole: 'ลด TG 20-35% และลด MACE / CV Death 25% (REDUCE-IT study)',
    nonStatinDose: '2 g (2 แคปซูล) วันละ 2 ครั้ง พร้อมอาหาร (4 g/day)',
    nlem: 'non-nlem',
    nlemFull: 'ยานอกบัญชียาหลักแห่งชาติ',
    nlemNote: 'ลดอุบัติการณ์โรคหัวใจและหลอดเลือดในผู้ป่วยที่มี Established ASCVD หรือ DM + Risk factors ที่มี TG 135-499 mg/dL ขณะได้รับ Statin',
    strengths: ['900 mg soft capsule (ethyl icosapentate, Epadel S900)'],
    doseRange: '2 กรัม (2 แคปซูล) รับประทานวันละ 2 ครั้ง พร้อมอาหาร',
    maxDose: '4 g/day',
    timing: 'รับประทานพร้อมอาหารหรือหลังอาหารทันที (อาหารช่วยให้การดูดซึมดีขึ้น)',
    ldlEffect: 'ไม่เพิ่ม LDL-C (ต่างจากน้ำมันปลาทั่วไปที่มี DHA ซึ่งอาจดัน LDL สูงขึ้น)',
    ldlPercentNum: 0,
    tgEffect: 'ลด 20% - 35%',
    hdlEffect: 'ไม่มีผลเปลี่ยนแปลงอย่างมีนัยสำคัญ',
    solubility: 'Lipophilic ethyl ester',
    cypMetabolism: 'De-esterified เป็น active EPA และ metabolized ผ่าน beta-oxidation',
    renalSafety: 'safe',
    renalDosing: 'ไม่ต้องปรับขนาดยาในผู้ป่วยโรคไต',
    hepaticDosing: 'ติดตาม ALT/AST ในผู้ป่วยตับเสื่อม',
    drugInteractions: ['Antiplatelets / Anticoagulants: อาจเพิ่มความเสี่ยงเลือดออกเล็กน้อย (ติดตามอาการเลือดออกผิดปกติ)'],
    adverseEffects: {
      common: ['Peripheral edema', 'Constipation', 'Musculoskeletal pain', 'Gout'],
      rare: ['Atrial Fibrillation / Flutter (AF ที่ต้องนอนโรงพยาบาล 3% เทียบกับยาหลอก 2%)', 'Serious bleeding events (พบน้อย)']
    },
    monitoring: ['ติดตามอาการใจสั่น/ชีพจรผิดปกติ (ตรวจคัดกรอง Atrial Fibrillation)', 'Lipid panel'],
    pregnancy: 'ใช้ได้เมื่อจำเป็น',
    pearls: 'ผลการศึกษา REDUCE-IT พิสูจน์ว่าบริสุทธิ์ EPA ขนาด 4 g/day ลด MACE ลงถึง 25% และลด CV Death 20% ในคนไข้ที่คุม LDL ได้แล้วแต่ยังมี TG สูง (135-499 mg/dL) ต่างจากน้ำมันปลาทั่วไป (Fish Oil เม็ดรวม) ที่ไม่พบประโยชน์ต่อหัวใจ'
  },
  {
    id: 'cholestyramine',
    name: 'Cholestyramine',
    genericName: 'Cholestyramine resin',
    brandNames: ['Questran', 'Questran Light'],
    classId: 'bile_acid',
    className: 'Bile Acid Sequestrant',
    intensity: 'non_statin',
    intensities: ['non_statin'],
    intensityLabel: 'Non-Statin (Bile Acid Sequestrant)',
    intensityDosing: null,
    nonStatinRole: 'ไม่ดูดซึมเข้าร่างกาย ลด LDL 15-25% ปลอดภัยในหญิงมีครรภ์ (ระวัง TG สูงขึ้น)',
    nonStatinDose: '4 - 16 g/วัน แบ่งให้ 1-2 ครั้งก่อนอาหาร',
    nlem: 'ก',
    nlemFull: 'บัญชียาหลักแห่งชาติ บัญชี ก',
    nlemNote: 'ใช้ในหญิงตั้งครรภ์ที่มีไขมันสูงรุนแรง หรือผู้ที่ทนยาตัวอื่นไม่ได้ หรือรักษาอาการคันจาก Cholestasis',
    strengths: ['ซองละ 4 กรัม (Powder for oral suspension)'],
    doseRange: '4 - 16 กรัม/วัน แบ่งให้วันละ 1-2 ครั้งก่อนอาหาร',
    maxDose: '24 g/day (MIMS: ได้ถึง 36 g/day ตามผลิตภัณฑ์)',
    timing: 'ผสมน้ำเปล่า น้ำผลไม้ รับประทานก่อนอาหาร',
    ldlEffect: 'ลด 15% - 25%',
    ldlPercentNum: 20,
    tgEffect: '⚠️ อาจเพิ่ม Triglycerides 10% - 20% (ห้ามใช้หาก TG > 300-400 mg/dL)',
    hdlEffect: 'เพิ่ม 3% - 5%',
    solubility: 'Insoluble resin (ไม่ถูกดูดซึมเข้าสู่กระแสเลือดเลย ออกฤทธิ์เฉพาะในลำไส้)',
    cypMetabolism: 'ไม่มีการดูดซึมสู่ระบบไหลเวียนโลหิต',
    renalSafety: 'safe',
    renalDosing: 'ไม่ต้องปรับขนาดยาในผู้ป่วยโรคไต (ไม่ออกฤทธิ์เชิงระบบ)',
    hepaticDosing: 'ปลอดภัยในโรคตับ (ช่วยขับ bile acid ลดอาการคัน)',
    drugInteractions: [
      'จับกับยาอื่นในทางเดินอาหาร: ต้องทานยาอื่นก่อน Cholestyramine อย่างน้อย 1 ชั่วโมง หรือทานหลัง Cholestyramine 4-6 ชั่วโมง',
      'ลดการดูดซึมวิตามินที่ละลายในไขมัน (A, D, E, K), Digoxin, Warfarin, Levothyroxine'
    ],
    adverseEffects: {
      common: ['Constipation (ท้องผูกพบบ่อย)', 'Abdominal bloating / Flatulence', 'Nausea / Fullness'],
      rare: ['Hyperchloremic metabolic acidosis (เมื่อใช้ขนาดสูง)', 'Bowel obstruction']
    },
    monitoring: ['Triglycerides (ห้ามใช้ถ้า TG > 400 mg/dL หรือระวังถ้า TG > 200 mg/dL)'],
    pregnancy: 'ไม่ถูกดูดซึมเข้าร่างกาย; ESC: พิจารณาใช้ได้ใน Severe FH (ฉลาก US ไม่ระบุ Pregnancy Category) ระวังการดูดซึมวิตามินที่ละลายในไขมันลดลง',
    pearls: 'ไม่ถูกดูดซึมเข้าสู่ร่างกาย จึงเป็นกลุ่มยาที่อาจพิจารณาในหญิงตั้งครรภ์ที่เป็น Severe FH ข้อเสียคือท้องผูกบ่อย ทานยาก และอาจทำให้ TG สูงขึ้น ห้ามใช้ในคนไข้ที่มี TG สูงเดิม ทานยาอื่นก่อนอย่างน้อย 1 ชม. หรือหลัง 4-6 ชม.'
  },

  // ==========================================
  // ADDITIONAL DRUGS FROM MIMS THAILAND & REGULATORY DATABASES
  // ==========================================
  {
    id: 'simva_eze',
    name: 'Simvastatin + Ezetimibe',
    genericName: 'Simvastatin / Ezetimibe Fixed-Dose Combination',
    brandNames: ['Vytorin', 'Ezetrol-Simva', 'Simvador Plus'],
    classId: 'combination',
    className: 'Statin + Ezetimibe FDC',
    intensity: 'high',
    intensities: ['high', 'moderate'],
    intensityLabel: 'High & Moderate Intensity FDC',
    intensityDosing: {
      high: '10/40 mg/วัน (ลด LDL ~55%)',
      moderate: '10/10 mg - 10/20 mg/วัน (ลด LDL 45-52%)',
      low: null
    },
    nlem: 'non-nlem',
    nlemFull: 'ยานอกบัญชียาหลักแห่งชาติ (ไม่มีในบัญชียาหลักฯ พ.ศ. 2569) (เบิกแยก Simvastatin บัญชี ก + Ezetimibe บัญชี ค)',
    nlemNote: 'ใช้ในผู้ป่วยที่ไม่สามารถควบคุมระดับ LDL-C ได้ตามเป้าหมายด้วย Statin ขนาดสูง หรือทนผลข้างเคียงของ Statin ขนาดสูงไม่ได้',
    strengths: ['10/10 mg', '20/10 mg', '40/10 mg'],
    doseRange: '1 เม็ด (10/10 - 10/40 mg) รับประทานวันละ 1 ครั้ง ก่อนนอน',
    maxDose: '10/40 mg/day (ห้ามใช้ขนาด 10/80 mg)',
    timing: 'รับประทานก่อนนอน (Evening/Bedtime) พร้อมอาหารหรือไม่ก็ได้',
    ldlEffect: 'ลด 45% - 60%',
    ldlPercentNum: 52,
    tgEffect: 'ลด 23% - 31%',
    hdlEffect: 'เพิ่ม 7% - 10%',
    solubility: 'Lipophilic (Simvastatin) / Lipophilic-neutral (Ezetimibe)',
    cypMetabolism: 'CYP3A4 (ส่วนของ Simvastatin)',
    renalSafety: 'caution',
    renalDosing: 'CrCl < 30 mL/min: เริ่มด้วย 10/10 mg/day และติดตามอย่างใกล้ชิด',
    hepaticDosing: 'ห้ามใช้ใน Active liver disease หรือ transaminases สูงผิดปกติเรื้อรัง',
    drugInteractions: [
      'ห้ามใช้ร่วมกับ: Gemfibrozil, Cyclosporine, Danazol, Itraconazole, Ketoconazole, Posaconazole, Voriconazole, Erythromycin, Clarithromycin, HIV PIs',
      'Amiodarone, Amlodipine, Ranolazine, Bempedoic acid: ไม่ควรใช้ Simvastatin เกิน 20 mg/day (ใช้ไม่เกินสูตร 10/20 mg)',
      'Diltiazem, Verapamil, Dronedarone: ไม่ควรใช้ Simvastatin เกิน 10 mg/day (ใช้ไม่เกินสูตร 10/10 mg)',
      'Lomitapide: ลดขนาด Simvastatin ลงครึ่งหนึ่ง โดยทั่วไปไม่เกิน 20 mg/day',
      'Glecaprevir + Pibrentasvir (HCV): หลีกเลี่ยงการใช้ร่วมกัน',
      'Grapefruit juice: หลีกเลี่ยง',
      'Warfarin: ตรวจ INR ก่อนเริ่มยาและทุกครั้งที่ปรับขนาด',
      'Colchicine, Fibrate อื่น (เช่น Fenofibrate), Niacin ≥ 1 g/day: เพิ่มความเสี่ยง Myopathy ชั่งประโยชน์และติดตามอาการกล้ามเนื้อ (Niacin ในคนเชื้อสายจีน: ไม่แนะนำ)',
      'Fusidic acid ชนิดให้ทางระบบ: ห้ามใช้ร่วมกับ Statin และเว้น 7 วันหลังหยุด Fusidic acid (เสี่ยง Rhabdomyolysis)'
    ],
    adverseEffects: {
      common: ['Myalgia / Muscle discomfort', 'Elevated ALT/AST', 'Headache', 'Abdominal pain'],
      rare: ['Rhabdomyolysis', 'Immune-mediated necrotizing myopathy (IMNM)', 'Pancreatitis']
    },
    monitoring: [
      'ALT/AST: Baseline และติดตามตามอาการ',
      'Lipid Profile: ติดตามที่ 4-12 สัปดาห์หลังเริ่มยา',
      'CK: ตรวจเมื่อมีอาการปวดกล้ามเนื้อผิดปกติ'
    ],
    pregnancy: 'โดยทั่วไปให้หยุดยาเมื่อตั้งครรภ์ และไม่ใช้ขณะให้นมบุตร (ESC: ห้ามใช้ยาลดไขมัน; ACC/AHA 2026 และฉลาก US ปัจจุบัน: ไม่ถือเป็นข้อห้ามเด็ดขาด พิจารณาเป็นรายบุคคล)',
    pearls: 'MIMS Thailand FDC ยอดนิยมที่ผ่านการพิสูจน์ใน IMPROVE-IT Trial ว่าการเพิ่ม Ezetimibe ใน Simvastatin ช่วยลด Cardiovascular Events ได้จริงในผู้ป่วย Post-ACS'
  },
  {
    id: 'bempedoic_eze',
    name: 'Bempedoic Acid + Ezetimibe',
    genericName: 'Bempedoic acid / Ezetimibe FDC',
    brandNames: ['Nexlizet', 'Nustendi'],
    classId: 'combination',
    className: 'ACL Inhibitor + Ezetimibe FDC',
    intensity: 'moderate',
    intensities: ['moderate'],
    intensityLabel: 'Moderate Intensity Oral Non-Statin',
    intensityDosing: {
      high: null,
      moderate: '180/10 mg วันละ 1 เม็ด (ลด LDL 38-40%)',
      low: null
    },
    nlem: 'non-nlem',
    nlemFull: 'ยานอกบัญชียาหลักแห่งชาติ (Non-NLEM)',
    nlemNote: 'ทางเลือกยารับประทานแบบ Non-statin FDC สำหรับผู้ป่วย Statin-intolerant หรือผู้ที่ต้องการลด LDL เพิ่มเติม',
    strengths: ['180 mg Bempedoic acid / 10 mg Ezetimibe'],
    doseRange: '1 เม็ด (180/10 mg) รับประทานวันละ 1 ครั้ง พร้อมหรือไม่พร้อมอาหาร',
    maxDose: '1 เม็ด (180/10 mg) ต่อวัน',
    timing: 'รับประทานเวลาใดก็ได้ของวัน พร้อมอาหารหรือไม่ก็ได้',
    ldlEffect: 'ลด 35% - 40%',
    ldlPercentNum: 38,
    tgEffect: 'ลด 5% - 10%',
    hdlEffect: 'เพิ่ม 2% - 5%',
    solubility: 'Water-soluble Prodrug (Bempedoic) / Lipid (Ezetimibe)',
    cypMetabolism: 'Glucuronidation (UGT2B7) / ไม่ผ่าน CYP450',
    renalSafety: 'safe',
    renalDosing: 'CrCl ≥ 30 mL/min: ไม่ต้องปรับขนาดยา; CrCl < 30 หรือฟอกเลือด: ข้อมูลจำกัดแต่ไม่พบการสะสม',
    hepaticDosing: 'ตับบกพร่องเล็กน้อยถึงปานกลางไม่ต้องปรับยา; ตับบกพร่องรุนแรง (Child-Pugh C) ยังไม่มีข้อมูล',
    drugInteractions: [
      'Simvastatin: ห้ามใช้เกิน 20 mg/day ร่วมกับ Bempedoic acid',
      'Pravastatin: ห้ามใช้เกิน 40 mg/day ร่วมกับ Bempedoic acid',
      'Cyclosporine: ระวังระดับ Ezetimibe สูงขึ้น'
    ],
    adverseEffects: {
      common: ['Hyperuricemia / อาการกำเริบของโรคเกาต์ (Gout flares)', 'ปวดกล้ามเนื้อ (พบน้อยกว่า statin มาก)', 'Constipation'],
      rare: ['Tendon rupture (เอ็นร้อยหวายขาด โดยเฉพาะผู้สูงอายุหรือใช้สเตียรอยด์)']
    },
    monitoring: [
      'Uric acid: ตรวจระดับกรดยูริก โดยเฉพาะผู้ที่มีประวัติโรคเกาต์',
      'Lipid Profile: ติดตามที่ 4-12 สัปดาห์'
    ],
    pregnancy: 'Contraindicated (ห้ามใช้ในสตรีมีครรภ์และสตรีให้นมบุตร)',
    pearls: 'สุดยอดการผสมผสานยารับประทาน Non-statin สองกลไกเสริมฤทธิ์กัน (ยับยั้ง ACL ในตับ + บล็อกการดูดซึมที่ลำไส้ผ่าน NPC1L1) ลด LDL ได้ใกล้เคียง Statin ปานกลางโดยไม่ทำให้เกิดอาการปวดกล้ามเนื้อจาก Statin'
  },
  {
    id: 'omega3_ee',
    name: 'Omega-3 Acid Ethyl Esters',
    genericName: 'Omega-3-acid ethyl esters 90 (EPA 460 mg + DHA 380 mg)',
    brandNames: ['Omacor', 'Lovaza', 'Lotriga'],
    classId: 'omega3',
    className: 'Omega-3 Fatty Acids (EPA/DHA)',
    intensity: 'non_statin',
    intensities: [],
    intensityLabel: 'Triglyceride Lowering Agent',
    intensityDosing: null,
    nlem: 'non-nlem',
    nlemFull: 'ยานอกบัญชียาหลักแห่งชาติ (Non-NLEM; Omacor อย. 1C 84/55)',
    nlemNote: 'ข้อบ่งใช้หลักคือรักษาภาวะ Severe Hypertriglyceridemia (TG ≥ 500 mg/dL) เพื่อป้องกันตับอ่อนอักเสบเฉียบพลัน (Acute Pancreatitis)',
    strengths: ['1,000 mg soft capsule (EPA 460 mg + DHA 380 mg)'],
    doseRange: '2 - 4 g (2 - 4 แคปซูล) ต่อวัน พร้อมอาหาร (แบ่งทานวันละ 1-2 ครั้ง)',
    maxDose: '4 g (4 แคปซูล) ต่อวัน',
    timing: 'รับประทานพร้อมอาหารทันทีเพื่อเพิ่มการดูดซึม',
    ldlEffect: 'อาจเพิ่มขึ้นถึง ~45% เมื่อ TG ≥ 500 (เนื่องจาก DHA)',
    ldlPercentNum: -5,
    tgEffect: 'ลด 20% - 45%',
    hdlEffect: 'เพิ่ม 5% - 10%',
    solubility: 'Lipophilic',
    cypMetabolism: 'Hepatic beta-oxidation / Minimal CYP450',
    renalSafety: 'safe',
    renalDosing: 'ไม่ต้องปรับขนาดยาในผู้ป่วยโรคไตหรือผู้ป่วยฟอกเลือด',
    hepaticDosing: 'ติดตาม ALT/AST ในผู้ป่วยโรคตับเป็นระยะ',
    drugInteractions: [
      'Anticoagulants / Antiplatelets (Warfarin, DOACs, ASA, Clopidogrel): ขนาดยาสูง 4 g/day อาจเพิ่ม bleeding time เล็กน้อย',
      'ไม่มี CYP450 interaction ที่สำคัญ'
    ],
    adverseEffects: {
      common: ['Fishy taste / เรอมีกลิ่นคาวปลา (Erutaction)', 'Dyspepsia / แน่นท้อง', 'Nausea'],
      rare: ['Atrial Fibrillation (เพิ่มความเสี่ยง AF เล็กน้อยที่ขนาด 4 g/day)', 'Mild bleeding risk']
    },
    monitoring: [
      'Lipid Profile: ติดตาม Triglycerides และ LDL-C (ระวัง LDL-C สูงขึ้นจาก DHA)',
      'ECG: สังเกตอาการใจสั่นจาก Atrial Fibrillation'
    ],
    pregnancy: 'Category C (ใช้เมื่อประโยชน์เหนือกว่าความเสี่ยง)',
    pearls: 'MIMS Thailand ยอดนิยม Omacor ประกอบด้วยทั้ง EPA และ DHA เหมาะอย่างยิ่งสำหรับลดไตรกลีเซอไรด์ที่สูงวิกฤต (TG ≥ 500) ต่างจาก Icosapent ethyl (Vascepa) ที่มีเฉพาะ EPA บริสุทธิ์ซึ่งไม่เพิ่ม LDL-C'
  },
  // Label: Kowa SmPC (Singapore, revised 18 Nov 2022); outcomes: PROMINENT, N Engl J Med 2022 (PMID 36342113).
  {
    "id": "pemafibrate",
    "name": "Pemafibrate",
    "genericName": "Pemafibrate",
    "brandNames": [
      "Parmodia"
    ],
    "classId": "fibrate",
    "className": "Fibrate (Selective PPAR-α Modulator)",
    "intensity": "non_statin",
    "intensities": [
      "non_statin"
    ],
    "intensityLabel": "Non-Statin (Triglyceride-Lowering Fibrate)",
    "intensityDosing": null,
    "nonStatinRole": "ลด TG (เทียบยาหลอกราว 26%) แต่ไม่ลดเหตุการณ์หัวใจและหลอดเลือด (PROMINENT)",
    "nonStatinDose": "0.1 mg วันละ 2 ครั้ง (สูงสุด 0.2 mg วันละ 2 ครั้ง)",
    "nlem": "non-nlem",
    "nlemFull": "ไม่อยู่ในบัญชียาหลักแห่งชาติ",
    "nlemNote": "ยานอกบัญชียาหลักแห่งชาติ",
    "strengths": [
      "0.1 mg film-coated tablet"
    ],
    "doseRange": "0.1 - 0.2 mg วันละ 2 ครั้ง",
    "maxDose": "0.4 mg/day",
    "timing": "เช้าและเย็น พร้อมหรือไม่พร้อมอาหารก็ได้",
    "ldlEffect": "อาจเพิ่ม LDL-C และ ApoB (PROMINENT: ApoB +4.8%)",
    "ldlPercentNum": 0,
    "tgEffect": "ลด 26% เทียบยาหลอก (PROMINENT); ลด 47% - 52% จากค่าเริ่มต้นใน 12 สัปดาห์ (การศึกษาในญี่ปุ่น)",
    "hdlEffect": "เพิ่ม (ฉลากยาไม่ระบุร้อยละ)",
    "solubility": "N/A",
    "cypMetabolism": "CYP2C8, CYP2C9, CYP3A; OATP1B1/1B3 substrate",
    "renalSafety": "danger",
    "renalDosing": "ฉลากฉบับไทย: ห้ามใช้เมื่อ eGFR < 30 mL/min/1.73 m²; ฉลากสิงคโปร์ (2022): ใช้ด้วยความระวังเมื่อ eGFR < 30 ลดขนาดหรือเว้นช่วงให้ห่างขึ้น ไม่เกิน 0.2 mg/วัน",
    "hepaticDosing": "ห้ามใช้ใน Child-Pugh B หรือ C และทางเดินน้ำดีอุดตัน; Child-Pugh A ใช้ด้วยความระวังและพิจารณาลดขนาด",
    "drugInteractions": [
      "⚠️ ห้ามใช้ร่วมกับ Cyclosporine หรือ Rifampicin (ระดับ Pemafibrate สูงขึ้น)",
      "Statin: ใช้ด้วยความระวัง หยุด Pemafibrate หากสงสัยพิษต่อกล้ามเนื้อ",
      "Clopidogrel, Clarithromycin, ยาต้าน HIV กลุ่ม protease inhibitor, Fluconazole: ระดับ Pemafibrate สูงขึ้น พิจารณาลดขนาด",
      "Cholestyramine / Colestimide: รับประทานห่างกันให้นานที่สุด",
      "ยาเหนี่ยวนำ CYP3A ฤทธิ์แรง (Carbamazepine, Phenobarbital, Phenytoin, St John’s wort): อาจลดฤทธิ์ยา"
    ],
    "adverseEffects": {
      "common": [
        "นิ่วในถุงน้ำดี (1.4%)",
        "เบาหวาน (1.4%)",
        "CK สูง (0.8%)"
      ],
      "rare": [
        "Rhabdomyolysis (มีรายงานกับยาลดไขมันกลุ่มอื่น)",
        "PROMINENT: เหตุการณ์ไม่พึงประสงค์ทางไตและลิ่มเลือดอุดตันหลอดเลือดดำพบมากกว่ายาหลอก"
      ]
    },
    "monitoring": [
      "ระดับไขมัน: ตรวจเป็นระยะ หากตอบสนองไม่พอให้พิจารณาวิธีอื่น",
      "LFT และการทำงานของไต: ตรวจเป็นระยะ; CK เมื่อมีอาการทางกล้ามเนื้อ"
    ],
    "pregnancy": "ห้ามใช้ในสตรีมีครรภ์หรืออาจตั้งครรภ์; หลีกเลี่ยงในหญิงให้นมบุตร",
    "pearls": "PROMINENT (ผู้ป่วยเบาหวาน 10,497 ราย TG 200-499): ลด TG ได้แต่ไม่ลดเหตุการณ์หัวใจและหลอดเลือด (HR 1.03) และ ApoB สูงขึ้น; ข้อห้ามอื่น: นิ่วในถุงน้ำดี"
  },
  {
    id: 'bezafibrate',
    name: 'Bezafibrate',
    genericName: 'Bezafibrate',
    brandNames: ['Bezalip', 'Bezalip Retard', 'Bezatol SR'],
    classId: 'fibrate',
    className: 'Fibrate (Pan-PPAR Agonist)',
    intensity: 'non_statin',
    intensities: [],
    intensityLabel: 'Fibrate (TG Lowering & HDL Raising)',
    intensityDosing: null,
    nlem: 'non-nlem',
    nlemFull: 'ยานอกบัญชียาหลักแห่งชาติ (ไม่มีในบัญชียาหลักฯ พ.ศ. 2569)',
    nlemNote: 'ใช้รักษาภาวะไตรกลีเซอไรด์สูงเด่น หรือ Mixed Hyperlipidemia ที่ไม่ตอบสนองต่อการปรับพฤติกรรม',
    strengths: ['200 mg tablet', '400 mg sustained-release (Bezalip Retard)'],
    doseRange: '200 mg วันละ 3 ครั้ง หรือ Retard 400 mg วันละ 1 ครั้ง หลังอาหาร',
    maxDose: '400 mg/day (Retard) หรือ 600 mg/day (IR)',
    timing: 'รับประทานพร้อมหรือหลังอาหารทันที',
    ldlEffect: 'ลด 5% - 15%',
    ldlPercentNum: 10,
    tgEffect: 'ลด 30% - 50%',
    hdlEffect: 'เพิ่ม 10% - 20%',
    solubility: 'Lipophilic',
    cypMetabolism: 'Glucuronidation ผ่าน UGT1A9 และ UGT2B7 (ไม่แย่งทางเดียวกับ Statin)',
    renalSafety: 'caution',
    renalDosing: 'ชนิด 200 mg (IR): CrCl 40-60 mL/min ไม่เกิน 400 mg/day; CrCl 15-40: 200 mg ทุก 1-2 วัน; CrCl < 15 หรือฟอกเลือด: ห้ามใช้. สูตร Retard 400 mg: ห้ามใช้เมื่อ CrCl < 60 mL/min',
    hepaticDosing: 'ห้ามใช้ใน Severe hepatic impairment หรือ Gallbladder disease',
    drugInteractions: [
      'Warfarin: แย่งจับ albumin เสริมฤทธิ์ INR สูงขึ้น ต้องลดขนาด Warfarin ลง 30-50%',
      'Statins: มีความปลอดภัยสูงกว่า Gemfibrozil เมื่อใช้ร่วมกับ Statin เนื่องจากไม่บล็อก UGT1A1/1A3',
      'Cyclosporine: เพิ่มความเสี่ยง Nephrotoxicity'
    ],
    adverseEffects: {
      common: ['Dyspepsia', 'Nausea', 'Abdominal pain', 'Transient increase in Serum Creatinine'],
      rare: ['Rhabdomyolysis', 'Gallstones (นิ่วในถุงน้ำดี)', 'Cholestatic jaundice']
    },
    monitoring: [
      'Cr / eGFR: ตรวจติดตามที่ 1-3 เดือนหลังเริ่มยา (อาจพบ Cr สูงขึ้น 10-15% ชั่วคราว)',
      'ALT/AST: Baseline และติดตามตามอาการ',
      'Lipid Profile: ติดตามที่ 4-12 สัปดาห์'
    ],
    pregnancy: 'Category C (ห้ามใช้ในสตรีมีครรภ์และให้นมบุตร)',
    pearls: 'Fibrate มาตรฐานใน MIMS Thailand และใช้แพร่หลายในญี่ปุ่น (Bezatol SR) มีคุณสมบัติเด่นคือเป็น Pan-PPAR (α, γ, δ) agonist และปลอดภัยในการให้ร่วมกับ Statin มากกว่า Gemfibrozil ชัดเจน'
  },
  {
    id: 'ciprofibrate',
    name: 'Ciprofibrate',
    genericName: 'Ciprofibrate',
    brandNames: ['Lipanor', 'Modalim'],
    classId: 'fibrate',
    className: 'Fibrate (PPAR-α Agonist)',
    intensity: 'non_statin',
    intensities: [],
    intensityLabel: 'Fibrate (TG Lowering)',
    intensityDosing: null,
    nlem: 'non-nlem',
    nlemFull: 'ยานอกบัญชียาหลักแห่งชาติ',
    nlemNote: 'ใช้รักษาภาวะไขมันในเลือดสูงชนิด Severe Hypertriglyceridemia หรือ Mixed Hyperlipidemia',
    strengths: ['100 mg capsule'],
    doseRange: '100 mg รับประทานวันละ 1 ครั้ง',
    maxDose: '100 mg/day (ห้ามเพิ่มขนาดยา)',
    timing: 'รับประทานเวลาใดก็ได้ พร้อมหรือหลังอาหาร',
    ldlEffect: 'ลด 10% - 20%',
    ldlPercentNum: 15,
    tgEffect: 'ลด 25% - 40%',
    hdlEffect: 'เพิ่ม 10% - 15%',
    solubility: 'Lipophilic (Half-life ยาวมาก ~80 ชม.)',
    cypMetabolism: 'Hepatic glucuronidation',
    renalSafety: 'caution',
    renalDosing: 'CrCl 30-80 mL/min: ลดเป็น 100 mg วันเว้นวัน; CrCl < 30 mL/min: ไม่แนะนำให้ใช้ (ห้ามใช้ตามฉลากบางฉบับ)',
    hepaticDosing: 'ห้ามใช้ใน Severe hepatic impairment',
    drugInteractions: [
      'Warfarin: เสริมฤทธิ์ anticoagulant ต้องปรับลดขนาดยาและติดตาม INR',
      'Statins: ระวังความเสี่ยง Myopathy จาก half-life ที่ยาวมาก'
    ],
    adverseEffects: {
      common: ['Dyspepsia', 'Nausea', 'Headache', 'Dizziness', 'Skin rash'],
      rare: ['Rhabdomyolysis', 'Myositis', 'Elevated transaminases']
    },
    monitoring: [
      'Renal function (BUN, Cr): ก่อนเริ่มยาและติดตามเป็นระยะ',
      'ALT/AST: Baseline และติดตามเป็นระยะ',
      'CK: ตรวจทันทีหากมีอาการปวดกล้ามเนื้อ'
    ],
    pregnancy: 'Contraindicated (ห้ามใช้ในสตรีมีครรภ์และสตรีให้นมบุตร)',
    pearls: 'Fibrate ใน MIMS Thailand ที่มี Half-life ยาวนานที่สุด (~80 ชั่วโมง) ทำให้รับประทานเพียงวันละ 1 เม็ด 100 mg สะดวกสำหรับผู้ป่วย แต่ต้องระวังการสะสมในผู้ป่วยไตเสื่อม'
  },
  {
    id: 'colesevelam',
    name: 'Colesevelam',
    genericName: 'Colesevelam hydrochloride',
    brandNames: ['Welchol', 'Cholestagel'],
    classId: 'bile_acid',
    className: 'Bile Acid Sequestrant (2nd Gen Polymer)',
    intensity: 'non_statin',
    intensities: [],
    intensityLabel: 'Bile Acid Sequestrant & Glycemic Control',
    intensityDosing: null,
    nlem: 'non-nlem',
    nlemFull: 'ยานอกบัญชียาหลักแห่งชาติ (Non-NLEM)',
    nlemNote: 'Bile acid sequestrant รุ่นใหม่ที่ไม่ดูดซึมเข้ากระแสเลือด ลด LDL-C และช่วยลดระดับน้ำตาลสะสม HbA1c ในผู้ป่วยเบาหวานชนิดที่ 2',
    strengths: ['625 mg tablet', '3.75 g powder for oral suspension'],
    doseRange: '3.75 g/day (6 เม็ดต่อวัน รับประทานครั้งเดียว หรือแบ่ง 3 เม็ดวันละ 2 ครั้ง พร้อมอาหาร)',
    maxDose: '3.75 g (6 เม็ด) ต่อวัน (MIMS: 4.375 g ตามผลิตภัณฑ์)',
    timing: 'รับประทานพร้อมอาหารและน้ำดื่มเต็มแก้ว',
    ldlEffect: 'ลด 15% - 18%',
    ldlPercentNum: 16,
    tgEffect: 'อาจเพิ่ม TG 5% - 10% (ห้ามใช้หาก TG > 500 mg/dL; ระวังหาก TG > 300)',
    hdlEffect: 'เพิ่ม 3% - 5%',
    solubility: 'Insoluble high-capacity hydrogel (ไม่ดูดซึมเข้าร่างกาย)',
    cypMetabolism: 'None (ขับออกทางอุจจาระ 100%)',
    renalSafety: 'safe',
    renalDosing: 'ไม่ต้องปรับขนาดยา ปลอดภัยในผู้ป่วยโรคไตทุกระยะและผู้ป่วยฟอกเลือด',
    hepaticDosing: 'ไม่ต้องปรับขนาดยา ปลอดภัยในโรคตับ',
    drugInteractions: [
      'ไม่รบกวนการดูดซึมของ Statins ส่วนใหญ่ สามารถรับประทานพร้อมกันได้',
      'Levothyroxine, Glyburide, Oral contraceptives, Cyclosporine: ควรเว้นระยะห่างอย่างน้อย 4 ชั่วโมง',
      'Warfarin: INR อาจลดลง ต้องติดตาม INR บ่อยขึ้นเมื่อเริ่มยา'
    ],
    adverseEffects: {
      common: ['Constipation (พบน้อยกว่า Cholestyramine มาก)', 'Dyspepsia', 'Nausea'],
      rare: ['Bowel obstruction', 'Hypertriglyceridemia-induced pancreatitis (หาก baseline TG สูง)']
    },
    monitoring: [
      'Baseline Fasting Triglycerides: ห้ามใช้หาก TG > 500 mg/dL และระวังเมื่อ TG > 300 mg/dL',
      'Lipid Profile: ติดตามที่ 4-12 สัปดาห์',
      'HbA1c: ติดตามในผู้ป่วยเบาหวาน (มักลดลง ~0.5%)'
    ],
    pregnancy: 'ไม่ถูกดูดซึมเข้าร่างกาย คาดว่าทารกไม่ได้รับยา (ฉลาก US); ระวังการดูดซึมวิตามินที่ละลายในไขมันลดลง',
    pearls: 'Bile Acid Sequestrant ยุคใหม่ที่พัฒนาแก้ไขข้อเสียของ Cholestyramine: รสชาติดีกว่า ไม่สากคอ ไม่รบกวนวิตามินที่ละลายในไขมันเท่ารุ่นเดิม และมีข้อบ่งชี้พิเศษลดน้ำตาล HbA1c ในเบาหวาน T2D'
  },
  {
    id: 'lovastatin',
    name: 'Lovastatin',
    genericName: 'Lovastatin',
    brandNames: ['Mevacor', 'Altoprev'],
    classId: 'statin',
    className: 'Statin (1st Generation)',
    intensity: 'moderate',
    intensities: ['moderate', 'low'],
    intensityLabel: 'Moderate & Low Intensity (Historical Landmark)',
    intensityDosing: {
      high: null,
      moderate: '40 mg/วัน (ลด LDL ~34%)',
      low: '20 mg/วัน (ลด LDL ~24%)'
    },
    nlem: 'non-nlem',
    nlemFull: 'ไม่พบทะเบียนชื่อ Mevacor ใน อย. (ปัจจุบันทดแทนด้วย Simvastatin / Atorvastatin ในรพ.รัฐ)',
    nlemNote: 'Statin ตัวแรกของโลกที่ได้รับการรับรองจาก US FDA ในปี 1987 เป็นรากฐานประวัติศาสตร์การรักษาโรคหลอดเลือดหัวใจ',
    strengths: ['20 mg', '40 mg tablet'],
    doseRange: '20 - 40 mg วันละ 1 ครั้ง พร้อมอาหารเย็น (Evening meal)',
    maxDose: '80 mg/day (หรือ 20-40 mg หากใช้ร่วมกับยาที่มี interaction)',
    timing: 'รับประทานพร้อมอาหารเย็นทันที (อาหารช่วยเพิ่มการดูดซึม 50%)',
    ldlEffect: 'ลด 21% - 38%',
    ldlPercentNum: 30,
    tgEffect: 'ลด 10% - 20%',
    hdlEffect: 'เพิ่ม 5% - 9%',
    solubility: 'Lipophilic Prodrug (สกัดจากรา Aspergillus terreus)',
    cypMetabolism: 'CYP3A4 (Substrate ไวต่อยาอื่น)',
    renalSafety: 'caution',
    renalDosing: 'CrCl < 30 mL/min: ระวังหากใช้ขนาด > 20 mg/day',
    hepaticDosing: 'ห้ามใช้ใน Active liver disease',
    drugInteractions: [
      'ห้ามใช้ร่วมกับ: Itraconazole, Ketoconazole, Posaconazole, Voriconazole, Erythromycin, Clarithromycin, HIV PIs',
      'Gemfibrozil, Cyclosporine, Glecaprevir + Pibrentasvir: หลีกเลี่ยงการใช้ร่วมกัน',
      'Diltiazem, Verapamil, Danazol, Dronedarone: ไม่เกิน Lovastatin 20 mg/day (เริ่ม 10 mg)',
      'Amiodarone: ไม่เกิน Lovastatin 40 mg/day',
      'Ranolazine, Grapefruit juice: เพิ่มความเสี่ยง Myopathy ใช้ด้วยความระวัง',
      'Lomitapide: พิจารณาลดขนาด Lovastatin',
      'Warfarin: ตรวจ INR ก่อนเริ่มยาและทุกครั้งที่ปรับขนาด',
      'Colchicine, Fibrate อื่น (เช่น Fenofibrate), Niacin ≥ 1 g/day: เพิ่มความเสี่ยง Myopathy ชั่งประโยชน์และติดตามอาการกล้ามเนื้อ',
      'Fusidic acid ชนิดให้ทางระบบ: ห้ามใช้ร่วมกับ Statin และเว้น 7 วันหลังหยุด Fusidic acid (เสี่ยง Rhabdomyolysis)'
    ],
    adverseEffects: {
      common: ['Myalgia', 'GI discomfort', 'Headache', 'Elevated ALT/AST'],
      rare: ['Rhabdomyolysis', 'Immune-mediated necrotizing myopathy']
    },
    monitoring: [
      'ALT/AST: Baseline และติดตามตามอาการ',
      'Lipid Profile: ติดตามที่ 4-12 สัปดาห์'
    ],
    pregnancy: 'โดยทั่วไปให้หยุดยาเมื่อตั้งครรภ์ และไม่ใช้ขณะให้นมบุตร (ESC: ห้ามใช้ยาลดไขมัน; ACC/AHA 2026 และฉลาก US ปัจจุบัน: ไม่ถือเป็นข้อห้ามเด็ดขาด พิจารณาเป็นรายบุคคล)',
    pearls: 'Statin ขนานแรกของโลก (สกัดจากเชื้อราธรรมชาติโดย Merck) ในอดีตมีจำหน่ายใน MIMS Thailand อย่างแพร่หลาย ปัจจุบันโรงพยาบาลรัฐส่วนใหญ่ปรับมาใช้ Simvastatin GPO แทน'
  },
  {
    id: 'cerivastatin',
    name: 'Cerivastatin',
    genericName: 'Cerivastatin sodium',
    brandNames: ['Baycol', 'Lipobay'],
    classId: 'statin',
    className: 'Statin (Withdrawn Worldwide in 2001)',
    intensity: 'high',
    intensities: ['high'],
    intensityLabel: 'Withdrawn Drug (ถอนทะเบียนทั่วโลก สิงหาคม 2544)',
    intensityDosing: {
      high: '0.4 - 0.8 mg/วัน (ถอนทะเบียนแล้ว)',
      moderate: null,
      low: null
    },
    nlem: 'non-nlem',
    nlemFull: 'ถอนทะเบียนตำรับยาทั่วโลกตั้งแต่ ส.ค. 2544 (Withdrawn Drug)',
    nlemNote: '⚠️ บทเรียนสำคัญที่สุดในประวัติศาสตร์ความปลอดภัยทางยา: ถูกถอนทะเบียนหลังพบรายงานการเสียชีวิตจาก Rhabdomyolysis รุนแรง โดยเฉพาะเมื่อใช้ร่วมกับ Gemfibrozil',
    strengths: ['0.1 mg', '0.2 mg', '0.3 mg', '0.4 mg', '0.8 mg'],
    doseRange: 'ถอนทะเบียนแล้ว - ห้ามใช้ (Withdrawn)',
    maxDose: '0 mg (Withdrawn globally in Aug 2001)',
    timing: 'ถอนทะเบียนแล้ว - ห้ามใช้',
    ldlEffect: 'ลด 28% - 50% (อดีต)',
    ldlPercentNum: 40,
    tgEffect: 'ลด 15% - 25%',
    hdlEffect: 'เพิ่ม 8% - 10%',
    solubility: 'Synthetic Statin',
    cypMetabolism: 'CYP3A4 and CYP2C8 (Glucuronidation sensitive)',
    renalSafety: 'contraindicated',
    renalDosing: 'ถอนทะเบียนแล้ว - ห้ามใช้',
    hepaticDosing: 'ถอนทะเบียนแล้ว - ห้ามใช้',
    drugInteractions: [
      'Gemfibrozil: เพิ่มระดับ Cerivastatin ในเลือดสูงขึ้นกว่า 5-10 เท่า และยับยั้ง Glucuronidation จนเกิด Rhabdomyolysis เสียชีวิต',
      'CYP3A4/CYP2C8 inhibitors'
    ],
    adverseEffects: {
      common: ['Severe Rhabdomyolysis', 'Acute Kidney Injury', 'Myoglobinuria'],
      rare: ['Fatal Rhabdomyolysis (อัตราการเสียชีวิตสูงกว่า statin อื่น 50 เท่า)']
    },
    monitoring: [
      'ยานี้ถูกถอนออกจากระบบสาธารณสุขทั่วโลกแล้ว เป็นกรณีศึกษาเพื่อความปลอดภัยในการหลีกเลี่ยง Statin + Gemfibrozil'
    ],
    pregnancy: 'Category X (Contraindicated / Withdrawn)',
    pearls: '⚠️ Landmark Safety Case: กรณีศึกษา Cerivastatin (Baycol/Lipobay) เป็นเหตุผลหลักที่แนวทางเวชปฏิบัติสากลทั่วโลกห้ามใช้ Gemfibrozil ร่วมกับ Statin และให้เปลี่ยนมาใช้ Fenofibrate แทนอย่างเด็ดขาด'
  },
  {
    id: 'niacin_er',
    name: 'Niacin ER (Nicotinic Acid)',
    genericName: 'Extended-release nicotinic acid (Vitamin B3)',
    brandNames: ['Niaspan', 'Nicobid', 'Slo-Niacin'],
    classId: 'non_statin',
    className: 'Nicotinic Acid / Vitamin B3 Derivative',
    intensity: 'non_statin',
    intensities: [],
    intensityLabel: 'HDL Raising & TG Lowering (Historic)',
    intensityDosing: null,
    nlem: 'non-nlem',
    nlemFull: 'ยกเลิกทะเบียน อย. แล้ว (Niaspan 2551); ปัจจุบันไม่มีจำหน่ายทางการ',
    nlemNote: 'ยาที่เพิ่มระดับ HDL-C ได้สูงที่สุดในประวัติศาสตร์ แต่การศึกษาขนาดใหญ่ (AIM-HIGH และ HPS2-THRIVE) ไม่พบประโยชน์ในการลด CV events เพิ่มเติมเมื่อใช้ร่วมกับ Statin',
    strengths: ['500 mg', '750 mg', '1,000 mg ER tablets'],
    doseRange: 'เริ่ม 500 mg ก่อนนอน ปรับขึ้นได้ถึง 1,000 - 2,000 mg/day',
    maxDose: '2,000 mg/day',
    timing: 'รับประทานก่อนนอน พร้อมของว่างไขมันต่ำ (Low-fat snack)',
    ldlEffect: 'ลด 10% - 20%',
    ldlPercentNum: 15,
    tgEffect: 'ลด 20% - 40%',
    hdlEffect: 'เพิ่ม 15% - 35% (เพิ่ม HDL ได้สูงสุด)',
    solubility: 'Water-soluble vitamin',
    cypMetabolism: 'Conjugation with glycine / Non-CYP hepatic pathways',
    renalSafety: 'caution',
    renalDosing: 'ระวังในโรคไตขั้นรุนแรง',
    hepaticDosing: 'ห้ามใช้ใน Significant or unexplained hepatic dysfunction หรือ Active PUD',
    drugInteractions: [
      'Statins: เพิ่มความเสี่ยง Myopathy ติดตามอาการกล้ามเนื้อ; Simvastatin ในคนเชื้อสายจีนไม่แนะนำให้ใช้ร่วม',
      'Alcohol / Hot drinks: เพิ่มอาการ Flushing รุนแรง ห้ามดื่มพร้อมยา',
      'Antidiabetic drugs: Niacin อาจทำให้ระดับน้ำตาลในเลือดสูงขึ้น (Hyperglycemia)'
    ],
    adverseEffects: {
      common: ['Flushing / หน้าแดง ร้อนวูบวาบ คันตามผิวหนัง (mediated by PGD2)', 'Hyperglycemia / น้ำตาลขึ้น', 'Hyperuricemia / ยูริกขึ้น'],
      rare: ['Hepatotoxicity (พบบ่อยในสูตร Sustained Release ทั่วไป แต่สูตร ER Niaspan พบน้อยกว่า)', 'Peptic ulcer reactivation', 'Macular edema']
    },
    monitoring: [
      'Fasting blood glucose / HbA1c: ติดตามความเสี่ยงเบาหวานกำเริบ',
      'Uric acid: ระวังโรคเกาต์กำเริบ',
      'ALT/AST: Baseline และติดตามทุก 6-12 สัปดาห์ในปีแรก'
    ],
    pregnancy: 'Category C (Category X ในขนาดรักษาไขมัน)',
    pearls: 'เทคนิคทางคลินิกดั้งเดิม: การรับประทาน Aspirin 325 mg หรือ Ibuprofen 30 นาทีก่อนทาน Niaspan จะช่วยบล็อก Prostaglandin D2 ทำให้ลดอาการหน้าแดงร้อนวูบวาบ (Flushing) ได้อย่างมีนัยสำคัญ'
  },
  {
    id: 'evinacumab',
    name: 'Evinacumab',
    genericName: 'Evinacumab-dgnb (Recombinant human monoclonal antibody)',
    brandNames: ['Evkeeza'],
    classId: 'novel_biologic',
    className: 'ANGPTL3 Inhibitor Monoclonal Antibody',
    intensity: 'high',
    intensities: ['high'],
    intensityLabel: 'Novel Biologic (HoFH Therapy)',
    intensityDosing: {
      high: '15 mg/kg IV drip ทุก 4 สัปดาห์ (ลด LDL 45-50% แม้ใน HoFH)',
      moderate: null,
      low: null
    },
    nlem: 'non-nlem',
    nlemFull: 'ยังไม่ขึ้นทะเบียนในไทย (ยานำเข้าเฉพาะราย Orphan Drug / Named Patient)',
    nlemNote: 'นวัตกรรมชีววัตถุแอนติบอดีสำหรับผู้ป่วยโรคทางพันธุกรรมไขมันสูงรุนแรง Homozygous Familial Hypercholesterolemia (HoFH) อายุตั้งแต่ 5 ปีขึ้นไป',
    strengths: ['15 mg/mL solution for IV infusion (vial 345 mg/23 mL หรือ 1,200 mg/80 mL)'],
    doseRange: '15 mg/kg ฉีดเข้าหลอดเลือดดำ (IV infusion) นาน 60 นาที ทุก 4 สัปดาห์',
    maxDose: '15 mg/kg ทุก 4 สัปดาห์',
    timing: 'IV Infusion ในโรงพยาบาลหรือศูนย์บริการเฉพาะทาง',
    ldlEffect: 'ลด 45% - 50% (ลด LDL-C ลงได้ครึ่งหนึ่งโดยไม่ต้องพึ่งพา LDL Receptor)',
    ldlPercentNum: 48,
    tgEffect: 'ลด 50% - 60%',
    hdlEffect: 'ลด 20% - 30% (เป็นลักษณะเฉพาะของ ANGPTL3 inhibition)',
    solubility: 'IgG4 Monoclonal Antibody',
    cypMetabolism: 'Catabolism เข้าสู่ Amino acids ไม่ผ่าน CYP450',
    renalSafety: 'safe',
    renalDosing: 'ไม่ต้องปรับขนาดยาในผู้ป่วยโรคไต (แอนติบอดีโมเลกุลใหญ่ไม่ถูกกรองออกทางไต)',
    hepaticDosing: 'ไม่ต้องปรับขนาดยาในโรคตับ',
    drugInteractions: [
      'ไม่มี CYP450 หรือ P-gp interaction สามารถใช้ร่วมกับ Statin, Ezetimibe, PCSK9i ได้อย่างปลอดภัย'
    ],
    adverseEffects: {
      common: ['Nasopharyngitis', 'Flu-like symptoms', 'Dizziness', 'Rhinorrhea', 'Nausea'],
      rare: ['Anaphylaxis / Severe hypersensitivity reactions', 'Infusion-related reactions']
    },
    monitoring: [
      'Infusion site / Vital signs: สังเกตอาการแพ้ระหว่างและหลังการให้ยา 30 นาที',
      'Lipid Profile: ติดตามการตอบสนองที่ 4 และ 12 สัปดาห์'
    ],
    pregnancy: 'Contraindicated (Embryo-fetal toxicity ในสัตว์ทดลอง ห้ามใช้ในสตรีมีครรภ์)',
    pearls: 'ความก้าวหน้าทางการแพทย์ระดับพลิกโฉม (Game Changer): ยับยั้ง Angiopoietin-like protein 3 (ANGPTL3) ซึ่งกระตุ้น LPL และ EL ทำให้ตับกำจัดไขมันได้โดยไม่ต้องพึ่งพา LDL Receptor จึงได้ผลแม้ในคนไข้ที่เป็น Null/Null HoFH ที่ยา Statin และ PCSK9i ใช้ไม่ได้ผล'
  },
  {
    id: 'lomitapide',
    name: 'Lomitapide',
    genericName: 'Lomitapide mesylate',
    brandNames: ['Juxtapid', 'Lojuxta'],
    classId: 'novel_biologic',
    className: 'Microsomal Triglyceride Transfer Protein (MTP) Inhibitor',
    intensity: 'high',
    intensities: ['high'],
    intensityLabel: 'MTP Inhibitor (Specialized HoFH)',
    intensityDosing: {
      high: '5 - 60 mg/วัน (ลด LDL ~40-50% ใน HoFH)',
      moderate: null,
      low: null
    },
    nlem: 'non-nlem',
    nlemFull: 'ยังไม่ขึ้นทะเบียนในไทย (เข้าถึงเฉพาะทางภายใต้การควบคุมพิเศษ REMS)',
    nlemNote: 'ใช้เฉพาะในผู้ป่วย Homozygous Familial Hypercholesterolemia (HoFH) ภายใต้โปรแกรมติดตามความปลอดภัยพิเศษ REMS',
    strengths: ['5 mg', '10 mg', '20 mg', '30 mg', '40 mg', '60 mg capsules'],
    doseRange: 'เริ่ม 5 mg วันละ 1 ครั้ง ค่อยๆ ปรับขึ้นทุก 4 สัปดาห์จนถึงขนาดเป้าหมาย (สูงสุด 60 mg/day)',
    maxDose: '60 mg/day',
    timing: 'รับประทานวันละ 1 ครั้ง พร้อมน้ำเปล่า ขณะท้องว่าง ก่อนนอนอย่างน้อย 2 ชั่วโมงหลังอาหารเย็น',
    ldlEffect: 'ลด 40% - 50%',
    ldlPercentNum: 45,
    tgEffect: 'ลด 40% - 50%',
    hdlEffect: 'ลด ~7%',
    solubility: 'Lipophilic synthetic compound',
    cypMetabolism: 'CYP3A4 (Major substrate)',
    renalSafety: 'safe',
    renalDosing: 'ESRD หรือฟอกเลือด: ห้ามใช้เกิน 40 mg/day; ไตเสื่อมระดับอื่นไม่ต้องปรับยา',
    hepaticDosing: 'ห้ามใช้เด็ดขาดใน Moderate to severe hepatic impairment หรือ ALT/AST ผิดปกติเรื้อรัง',
    drugInteractions: [
      'Strong/Moderate CYP3A4 Inhibitors (Ketoconazole, Clarithromycin, Diltiazem): ห้ามใช้ร่วมกัน',
      'Warfarin: เพิ่มระดับ Warfarin เกือบ 30% ต้องติดตาม INR อย่างใกล้ชิด',
      'Simvastatin: ลดขนาดลงครึ่งหนึ่งเมื่อเริ่ม Lomitapide โดยทั่วไปไม่เกิน 20 mg/day',
      'Lovastatin: พิจารณาลดขนาด',
      'อาหารไขมันสูง: ทำให้เกิดอาการทางเดินอาหารรุนแรง (ต้องคุมไขมันในอาหาร < 20% ของพลังงานทั้งหมด)'
    ],
    adverseEffects: {
      common: ['Diarrhea / Steatorrhea (ถ่ายเป็นมัน)', 'Nausea', 'Vomiting', 'Abdominal pain', 'Flatulence'],
      rare: ['Hepatotoxicity (Black Box Warning: ไขมันพอกตับรุนแรงและเอนไซม์ตับขึ้นสูง)']
    },
    monitoring: [
      'ALT/AST, Alk Phos, Total Bilirubin: ก่อนเริ่มยา และทุกเดือนในปีแรก จากนั้นทุก 3 เดือน',
      'Liver fat / FibroScan: ตรวจติดตามไขมันพอกตับและพังผืดในตับเป็นระยะ',
      'Lipid Profile: ติดตามทุก 4-8 สัปดาห์ระหว่างปรับขนาดยา'
    ],
    pregnancy: 'Category X (ห้ามใช้ในสตรีมีครรภ์โดยเด็ดขาด เสี่ยงพิการแต่กำเนิด); Boxed warning คือ Hepatotoxicity',
    pearls: 'ยับยั้งเอนไซม์ MTP ในเซลล์ตับและลำไส้ ทำให้ตับไม่สามารถประกอบร่าง VLDL และลำไส้ไม่สามารถสร้าง Chylomicrons ได้ ลด LDL ได้สูงมากแต่มีผลข้างเคียงเด่นคือไขมันคั่งในตับ (Hepatic steatosis) และถ่ายเหลวมีไขมันปนหากคนไข้ไม่คุมอาหารไขมันต่ำ'
  }

];

const THAI_CV_RISK_FACTORS = {
  ageRange: { min: 30, max: 70 },
  sbpRange: { min: 70, max: 220 },
  cholRange: { min: 100, max: 400 },
  hdlRange: { min: 20, max: 100 },
  waistRange: { min: 50, max: 150 },
  heightRange: { min: 120, max: 210 }
};

// Official Rama Thai CV Risk Score Coefficients (EGAT Study) - verified against rama.mahidol.ac.th scripts/formular.js (v2.5, 2021)
// Model 1 (Lab-based with Total Cholesterol):
// FullScore = 0.08183*Age + 0.39499*Sex(M=1,F=0) + 0.02084*SBP + 0.69974*DM + 0.00212*Chol + 0.41916*Smoking
// Risk(%) = (1 - 0.964588^exp(FullScore - 7.04423)) * 100
//
// Model 2 (Non-Lab with Waist/Height):
// FullScore = 0.079*Age + 0.128*Sex(M=1,F=0) + 0.019350987*SBP + 0.58454*DM + 3.512566*(Waist/Height) + 0.459*Smoking
// Risk(%) = (1 - 0.964588^exp(FullScore - 7.712325)) * 100
//
// Model 3 (Waist circumference only, no height):
// FullScore = 0.08372*Age + 0.05988*Sex(M=1,F=0) + 0.02034*SBP + 0.59953*DM + 0.01283*Waist(cm) + 0.459*Smoking
// Risk(%) = (1 - 0.964588^exp(FullScore - 7.31047)) * 100
function calculateThaiCvRisk({ age, sex, sbp, dm, smoking, tc, waist, height, model }) {
  const ageVal = Number(age);
  const sexVal = sex === 'male' ? 1 : 0;
  const sbpVal = Number(sbp);
  const dmVal = dm ? 1 : 0;
  const smokeVal = smoking ? 1 : 0;

  if (model === 'lab') {
    const tcVal = Number(tc);
    const fullScore = (0.08183 * ageVal) +
                      (0.39499 * sexVal) +
                      (0.02084 * sbpVal) +
                      (0.69974 * dmVal) +
                      (0.00212 * tcVal) +
                      (0.41916 * smokeVal);
    const exponent = Math.exp(fullScore - 7.04423);
    const risk = (1 - Math.pow(0.964588, exponent)) * 100;
    return Math.min(Math.max(Math.round(risk * 10) / 10, 0.5), 95);
  } else if (model === 'waist') {
    const fullScore = (0.08372 * ageVal) +
                      (0.05988 * sexVal) +
                      (0.02034 * sbpVal) +
                      (0.59953 * dmVal) +
                      (0.01283 * Number(waist)) +
                      (0.459 * smokeVal);
    const exponent = Math.exp(fullScore - 7.31047);
    const risk = (1 - Math.pow(0.964588, exponent)) * 100;
    return Math.min(Math.max(Math.round(risk * 10) / 10, 0.5), 95);
  } else {
    const waistVal = Number(waist);
    const heightVal = Number(height);
    const whtr = heightVal > 0 ? (waistVal / heightVal) : 0.5;
    const fullScore = (0.079 * ageVal) +
                      (0.128 * sexVal) +
                      (0.019350987 * sbpVal) +
                      (0.58454 * dmVal) +
                      (3.512566 * whtr) +
                      (0.459 * smokeVal);
    const exponent = Math.exp(fullScore - 7.712325);
    const risk = (1 - Math.pow(0.964588, exponent)) * 100;
    return Math.min(Math.max(Math.round(risk * 10) / 10, 0.5), 95);
  }
}

// AHA PREVENT base model (Khan SS et al. Circulation 2024;149:430-449, doi 10.1161/CIRCULATIONAHA.123.067626).
// Coefficients of Supplemental Table S12 as packaged in the open-source R package preventr (MIT);
// checked in test-dld.js against the worked examples of the paper and of the package.
const PREVENT_COEF = {"10":{"female_total_cvd":{"age":0.7939329,"nonHdl":0.0305239,"hdl":-0.1606857,"sbpLo":-0.2394003,"sbpHi":0.3600781,"dm":0.8667604,"smoke":0.5360739,"egfrLo":0.6045917,"egfrHi":0.0433769,"bptx":0.3151672,"statin":-0.1477655,"bptxSbpHi":-0.0663612,"statinNonHdl":0.1197879,"ageNonHdl":-0.0819715,"ageHdl":0.0306769,"ageSbpHi":-0.0946348,"ageDm":-0.27057,"ageSmoke":-0.078715,"ageEgfrLo":-0.1637806,"c":-3.307728},"male_total_cvd":{"age":0.7688528,"nonHdl":0.0736174,"hdl":-0.0954431,"sbpLo":-0.4347345,"sbpHi":0.3362658,"dm":0.7692857,"smoke":0.4386871,"egfrLo":0.5378979,"egfrHi":0.0164827,"bptx":0.288879,"statin":-0.1337349,"bptxSbpHi":-0.0475924,"statinNonHdl":0.150273,"ageNonHdl":-0.0517874,"ageHdl":0.0191169,"ageSbpHi":-0.1049477,"ageDm":-0.2251948,"ageSmoke":-0.0895067,"ageEgfrLo":-0.1543702,"c":-3.031168},"female_ascvd":{"age":0.719883,"nonHdl":0.1176967,"hdl":-0.151185,"sbpLo":-0.0835358,"sbpHi":0.3592852,"dm":0.8348585,"smoke":0.4831078,"egfrLo":0.4864619,"egfrHi":0.0397779,"bptx":0.2265309,"statin":-0.0592374,"bptxSbpHi":-0.0395762,"statinNonHdl":0.0844423,"ageNonHdl":-0.0567839,"ageHdl":0.0325692,"ageSbpHi":-0.1035985,"ageDm":-0.2417542,"ageSmoke":-0.0791142,"ageEgfrLo":-0.1671492,"c":-3.819975},"male_ascvd":{"age":0.7099847,"nonHdl":0.1658663,"hdl":-0.1144285,"sbpLo":-0.2837212,"sbpHi":0.3239977,"dm":0.7189597,"smoke":0.3956973,"egfrLo":0.3690075,"egfrHi":0.0203619,"bptx":0.2036522,"statin":-0.0865581,"bptxSbpHi":-0.0322916,"statinNonHdl":0.114563,"ageNonHdl":-0.0300005,"ageHdl":0.0232747,"ageSbpHi":-0.0927024,"ageDm":-0.2018525,"ageSmoke":-0.0970527,"ageEgfrLo":-0.1217081,"c":-3.500655}},"30":{"female_total_cvd":{"age":0.5503079,"age2":-0.0928369,"nonHdl":0.0409794,"hdl":-0.1663306,"sbpLo":-0.1628654,"sbpHi":0.3299505,"dm":0.6793894,"smoke":0.3196112,"egfrLo":0.1857101,"egfrHi":0.0553528,"bptx":0.2894,"statin":-0.075688,"bptxSbpHi":-0.056367,"statinNonHdl":0.1071019,"ageNonHdl":-0.0751438,"ageHdl":0.0301786,"ageSbpHi":-0.0998776,"ageDm":-0.3206166,"ageSmoke":-0.1607862,"ageEgfrLo":-0.1450788,"c":-1.318827},"male_total_cvd":{"age":0.4627309,"age2":-0.0984281,"nonHdl":0.0836088,"hdl":-0.1029824,"sbpLo":-0.2140352,"sbpHi":0.2904325,"dm":0.5331276,"smoke":0.2141914,"egfrLo":0.1155556,"egfrHi":0.0603775,"bptx":0.232714,"statin":-0.0272112,"bptxSbpHi":-0.0384488,"statinNonHdl":0.134192,"ageNonHdl":-0.0511759,"ageHdl":0.0165865,"ageSbpHi":-0.1101437,"ageDm":-0.2585943,"ageSmoke":-0.1566406,"ageEgfrLo":-0.1166776,"c":-1.148204},"female_ascvd":{"age":0.4669202,"age2":-0.0893118,"nonHdl":0.1256901,"hdl":-0.1542255,"sbpLo":-0.0018093,"sbpHi":0.322949,"dm":0.6296707,"smoke":0.268292,"egfrLo":0.100106,"egfrHi":0.0499663,"bptx":0.1875292,"statin":0.0152476,"bptxSbpHi":-0.0276123,"statinNonHdl":0.0736147,"ageNonHdl":-0.0521962,"ageHdl":0.0316918,"ageSbpHi":-0.1046101,"ageDm":-0.2727793,"ageSmoke":-0.1530907,"ageEgfrLo":-0.1299149,"c":-1.974074},"male_ascvd":{"age":0.3994099,"age2":-0.0937484,"nonHdl":0.1744643,"hdl":-0.120203,"sbpLo":-0.0665117,"sbpHi":0.2753037,"dm":0.4790257,"smoke":0.1782635,"egfrLo":-0.0218789,"egfrHi":0.0602553,"bptx":0.1421182,"statin":0.0135996,"bptxSbpHi":-0.0218265,"statinNonHdl":0.1013148,"ageNonHdl":-0.0312619,"ageHdl":0.020673,"ageSbpHi":-0.0920935,"ageDm":-0.2159947,"ageSmoke":-0.1548811,"ageEgfrLo":-0.0712547,"c":-1.736444}}};
const PREVENT_RANGES = { age: [30, 79], tc: [130, 320], hdl: [20, 100], sbp: [90, 180], egfr: [15, 140] };
function calculatePrevent({ age, sex, tc, hdl, sbp, egfr, dm, smoking, bpTx, statin }) {
  const input = { age, tc, hdl, sbp, egfr };
  const invalid = Object.keys(PREVENT_RANGES).filter(k => {
    const v = input[k], [lo, hi] = PREVENT_RANGES[k];
    return v === '' || v == null || !(Number(v) >= lo && Number(v) <= hi);
  });
  if (invalid.length) return { invalid };
  const a = (Number(age) - 55) / 10;
  const x = {
    age: a, age2: a * a,
    nonHdl: (Number(tc) - Number(hdl)) * 0.02586 - 3.5,
    hdl: (Number(hdl) * 0.02586 - 1.3) / 0.3,
    sbpLo: (Math.min(sbp, 110) - 110) / 20,
    sbpHi: (Math.max(sbp, 110) - 130) / 20,
    dm: dm ? 1 : 0, smoke: smoking ? 1 : 0, bptx: bpTx ? 1 : 0, statin: statin ? 1 : 0,
    egfrLo: (Math.min(egfr, 60) - 60) / -15,
    egfrHi: (Math.max(egfr, 60) - 90) / -15,
    c: 1
  };
  Object.assign(x, {
    bptxSbpHi: x.bptx * x.sbpHi, statinNonHdl: x.statin * x.nonHdl,
    ageNonHdl: a * x.nonHdl, ageHdl: a * x.hdl, ageSbpHi: a * x.sbpHi,
    ageDm: a * x.dm, ageSmoke: a * x.smoke, ageEgfrLo: a * x.egfrLo
  });
  const risk = (model) => {
    const z = Object.entries(model).reduce((sum, [k, b]) => sum + b * x[k], 0);
    return Math.round(Math.exp(z) / (1 + Math.exp(z)) * 1000) / 10;
  };
  const at = (years) => ({ cvd: risk(PREVENT_COEF[years][sex + '_total_cvd']), ascvd: risk(PREVENT_COEF[years][sex + '_ascvd']) });
  // 30-year estimates are only reliable up to age 59
  return { ten: at('10'), thirty: Number(age) <= 59 ? at('30') : null };
}
// Risk bands on the 10-year PREVENT-ASCVD estimate, as used by the 2026 ACC/AHA guideline
function preventBand(ascvd) {
  return ascvd >= 10 ? 'high' : ascvd >= 5 ? 'intermediate' : ascvd >= 3 ? 'borderline' : 'low';
}

// SCORE2, ages 40-69 (SCORE2 working group, Eur Heart J 2021;42:2439-2454, doi 10.1093/eurheartj/ehab309).
// Constants as written in the open-source R package RiskScorescvd (MIT). test-dld.js checks them against the paper's
// example (low and very high region, both sexes). The moderate and high region scales have no published example here.
// SCORE2-OP (70 and over) is not included: its baseline survival and region scales could not be checked.
const SCORE2_CONST = {
  male: { b: [0.3742, 0.6012, 0.2777, 0.1458, -0.2698, -0.0755, -0.0255, -0.0281, 0.0426], s0: 0.9605,
    scale: { low: [-0.5699, 0.7476], moderate: [-0.1565, 0.8009], high: [0.3207, 0.9360], veryhigh: [0.5836, 0.8294] } },
  female: { b: [0.4648, 0.7744, 0.3131, 0.1002, -0.2606, -0.1088, -0.0277, -0.0226, 0.0613], s0: 0.9776,
    scale: { low: [-0.7380, 0.7019], moderate: [-0.3143, 0.7701], high: [0.5710, 0.9369], veryhigh: [0.9412, 0.8329] } }
};
const SCORE2_RANGES = { age: [40, 69], sbp: [80, 250], tc: [100, 500], hdl: [10, 150] };
function calculateScore2({ age, sex, smoking, sbp, tc, hdl, region }) {
  const input = { age, sbp, tc, hdl };
  const invalid = Object.keys(SCORE2_RANGES).filter(k => {
    const v = input[k], [lo, hi] = SCORE2_RANGES[k];
    return v === '' || v == null || !(Number(v) >= lo && Number(v) <= hi);
  });
  if (invalid.length) return { invalid };
  const { b, s0, scale } = SCORE2_CONST[sex];
  const a = (Number(age) - 60) / 5, s = smoking ? 1 : 0, p = (Number(sbp) - 120) / 20,
    c = Number(tc) * 0.02586 - 6, h = (Number(hdl) * 0.02586 - 1.3) / 0.5;
  const lp = [a, s, p, c, h, a * s, a * p, a * c, a * h].reduce((sum, x, i) => sum + b[i] * x, 0);
  const raw = 1 - Math.pow(s0, Math.exp(lp));
  const [s1, s2] = scale[region];
  return { risk: Math.round((1 - Math.exp(-Math.exp(s1 + s2 * Math.log(-Math.log(1 - raw))))) * 1000) / 10 };
}
// Risk categories of the 2025 ESC/EAS update (Table 3), same cut-offs at all ages
function score2Band(risk) {
  return risk >= 20 ? 'veryhigh' : risk >= 10 ? 'high' : risk >= 2 ? 'moderate' : 'low';
}

// Drugs picked in the list, translated into the simulator's agents
const STATIN_TIER = { low: 'statin_low', moderate: 'statin_mod', high: 'statin_high' };
const statinTiers = (d) => (d.id !== 'cerivastatin' && d.intensityDosing ? ['low', 'moderate', 'high'].filter(k => d.intensityDosing[k]) : []);
// tiers: the dose chosen per drug id (highest intensity otherwise); chosen: the statin the user picked
function simFromDrugs(drugs, tiers = {}, chosen = null) {
  const statin = (d) => STATIN_TIER[tiers[d.id] || (d.intensity === 'high' ? 'high' : d.intensity === 'low' ? 'low' : 'moderate')];
  const agentsOf = (d) => {
    if (d.id === 'cerivastatin') return [];
    if (d.classId === 'statin') return [statin(d)];
    if (d.id === 'bempedoic_eze') return ['bempedoic', 'ezetimibe'];
    if (d.id === 'bempedoic' || d.id === 'ezetimibe' || d.id === 'inclisiran') return [d.id];
    if (d.id === 'evolocumab' || d.id === 'alirocumab') return ['pcsk9_mab'];
    if (/^(atorva|rosuva|simva)_eze$/.test(d.id)) return [statin(d), 'ezetimibe'];
    return [];
  };
  const rows = drugs.map(d => ({ drug: d, agents: agentsOf(d) }));
  // one statin counts: the user's pick, else the one lowering LDL-C most (intensity first, then the top of its range)
  const statinOf = (r) => r.agents.find(a => a.startsWith('statin'));
  const rank = (r) => ['statin_low', 'statin_mod', 'statin_high'].indexOf(statinOf(r)) * 1000
    + Math.max(0, ...(String(r.drug.ldlEffect).match(/\d+/g) || []).slice(0, 2).map(Number));
  const statinRows = rows.filter(statinOf);
  const counted = statinRows.find(r => r.drug.id === chosen) || [...statinRows].sort((a, b) => rank(b) - rank(a))[0];
  // one statin and one PCSK9-directed drug at a time
  const ids = counted ? [statinOf(counted)] : [];
  for (const id of rows.flatMap(r => r.agents)) {
    const group = LDL_AGENTS.find(a => a.id === id).group;
    if (!ids.some(x => LDL_AGENTS.find(a => a.id === x).group === group)) ids.push(id);
  }
  return { rows, ids, statinId: counted ? counted.drug.id : null };
}

// Maximum daily dose by kidney function, Thai CPG 2567 table 2.3: [eGFR >= 60, 45-59, < 45, transplant]. 'x' = do not use, null = no data.
const CPG_RENAL_MAX = {
  atorvastatin: ['40-80', '40-80', '20-40', '20'],
  fluvastatin: ['80', '80', null, '80'],
  pitavastatin: ['4', '4', '2', null],
  pravastatin: ['40', '40', '20', '20'],
  rosuvastatin: ['40', '20', '10', '5'],
  simvastatin: ['40', '40', '20-40', '20'],
  simva_eze: ['40/10', '40/10', '20/10', '20/10'],
  cholestyramine: ['16 g', '16 g', '16 g', '16 g'],
  fenofibrate: ['300 (micronized 200; nano 145)', '100 (nano 72.5)', 'x', 'x'],
  gemfibrozil: ['1,200', '1,200', '600', '600'],
  ezetimibe: ['10', '10', '10', '10'],
  niacin_er: ['2,000', '2,000', '1,000', null],
  omega3_ee: ['4,000', '4,000', '4,000', '4,000'],
  icosapent: ['4,000', '4,000', '4,000', '4,000'],
  alirocumab: ['75-150', '75-150', '75-150', '75-150'],
  evolocumab: ['140-420', '140-420', '140-420', '140-420'],
  inclisiran: ['284', '284', '284', '284']
};

// Published rhabdomyolysis rates shown on the drug cards. A drug with no entry shows N/A: no figure was found, none is assumed.
// Graham DJ et al. JAMA 2004;292:2585 (doi 10.1001/jama.292.21.2585): hospitalised cases per 10,000 person-years. US labels (openFDA, read 21 Dec 2026): trial incidence.
const GRAHAM_STATIN = { v: '0.0044% / year', th: 'รวม atorvastatin, pravastatin, simvastatin แบบใช้เดี่ยว (JAMA 2004)', en: 'Atorvastatin, pravastatin and simvastatin pooled, used alone (JAMA 2004)' };
const GRAHAM_FIBRATE = { v: '0.028% / year', th: 'กลุ่ม fibrate ใช้เดี่ยว; ร่วมกับ statin ข้างต้น 0.06% / ปี (JAMA 2004)', en: 'Fibrates as a group, used alone; with those statins 0.06% / year (JAMA 2004)' };
const DLD_RHABDO = {
  atorvastatin: GRAHAM_STATIN,
  pravastatin: GRAHAM_STATIN,
  simvastatin: { v: '0.0044% / year', th: GRAHAM_STATIN.th + '. ขนาด 80 mg: 0.4% ในการทดลอง (20 mg: ประมาณ 0%)', en: GRAHAM_STATIN.en + '. At 80 mg: 0.4% in a trial (20 mg: about 0%)' },
  cerivastatin: { v: '0.053% / year', th: 'ใช้เดี่ยว; ร่วมกับ fibrate ประมาณ 10% / ปี (JAMA 2004)', en: 'Used alone; with a fibrate about 10% / year (JAMA 2004)' },
  fenofibrate: GRAHAM_FIBRATE,
  gemfibrozil: GRAHAM_FIBRATE,
  simva_eze: { v: '0.09%', th: 'เทียบยาหลอก 0.02%, ติดตามมัธยฐาน 4.9 ปี (ฉลากยาสหรัฐ)', en: 'Versus 0.02% on placebo, median 4.9 years (US label)' }
};

// Drugs with a generic of this ingredient (or combination) currently registered in Thailand: Thai FDA drug search by ingredient,
// 22 Dec 2026 ("NG" registrations; gemfibrozil and fenofibrate also older non-originator registrations). Not listed = none seen or not a generic-type product.
const DLD_TH_GENERIC = ['atorvastatin', 'rosuvastatin', 'simvastatin', 'pitavastatin', 'pravastatin', 'ezetimibe', 'simva_eze', 'fenofibrate', 'gemfibrozil'];

// Every company with a current Thai registration of the drug (statuses "คงอยู่" or "ปลด SMP"), with its brands: Thai FDA drug
// search by ingredient, 22 Dec 2026. The register gives company names in Thai only; English forms are written here.
const DLD_TH_ALL_HOLDERS = {
  atorvastatin: [['Viatris (Thailand)', 'Lipitor'], ['Viatris Healthcare (Thailand)', 'Xarator'], ['Siam Pharmaceutical', 'Lipostat'], ['Government Pharmaceutical Organization (GPO)', 'Astorva'], ['Sandoz (Thailand)', 'Atorvastatin Sandoz, Xantor'], ['Unison', 'Atorvin'], ['T.O. Chemicals (1979)', 'Tovastin'], ['T. Man Pharma', 'Attor'], ['Millimed', 'Chlovas'], ['Millimed BFS', 'X-Tin, Avotas, Chlovas-Zis, Chlovas, Milistat']],
  rosuvastatin: [['AstraZeneca (Thailand)', 'Crestor, Vivacor'], ['Sandoz (Thailand)', 'Rosuvastatin Sandoz, Rosucor'], ['Siam Pharmaceutical', 'Surotin'], ['Government Pharmaceutical Organization (GPO)', 'Innorosu'], ['Millimed BFS', 'Zuvator, K-Zuva'], ['Millimed', 'K-Zuva'], ['Unison', 'Otagil'], ['Macrophar', 'Rostin, Cholestor'], ['Community Pharmacy PCL', 'Rovas'], ['Pond Chemical', 'Rosuva'], ['T.O. Chemicals (1979)', 'Rovastor, Rovastor 20'], ['Atlantic Pharmaceutical', 'Rostatin'], ['Polipharm', 'Crestatin'], ['Berlin Pharmaceutical Industry', 'Rosetta'], ['Lotus Pharmaceutical (Thailand)', 'Rosuvastatin Lotus'], ['Torrent Pharma (Thailand)', 'Rostor'], ['Pharmaland (1982)', 'Rosmi'], ['Taisho Pharmaceutical (Thailand)', 'Rosuvastatin Taisho'], ['Viva Healthcare', 'Rosiva']],
  simvastatin: [['Organon (Thailand)', 'Zocor'], ['Government Pharmaceutical Organization (GPO)', 'Zimva'], ['Siam Pharmaceutical', 'Lochol'], ['Berlin Pharmaceutical Industry', 'Bestatin'], ['Greater Pharma', 'Eucor'], ['Inter Pharma PCL', 'Zimmex']],
  pitavastatin: [['Biolab', 'Livalo'], ['Biopharm Chemicals', 'Livalo'], ['Unison', 'Pitasor'], ['Polipharm', 'Livtatin'], ['Nichi-Iko (Thailand)', 'NIKP-Pitavastatin']],
  pravastatin: [['Daiichi Sankyo (Thailand)', 'Mevalotin Protect'], ['Sandoz (Thailand)', 'Pravastatin Sandoz'], ['Unison', 'Vogdia'], ['Berlin Pharmaceutical Industry', 'Prava']],
  ezetimibe: [['Organon (Thailand)', 'Ezetrol, Zetia'], ['Government Pharmaceutical Organization (GPO)', 'Ezetimibe GPO, Innoezet'], ['Sandoz (Thailand)', 'Ezetimibe Sandoz, Ezomib'], ['Millimed BFS', 'EZB'], ['Siam Pharmaceutical', 'Mibeaz'], ['Berlin Pharmaceutical Industry', 'Zettrol'], ['Lotus Pharmaceutical (Thailand)', 'Ezetimibe Lotus'], ['Viva Healthcare', 'Ezet-10'], ['Ranbaxy (Thailand)', 'Ezentia']],
  atorva_eze: [['Organon (Thailand)', 'Atozet, Liptruzet']],
  rosuva_eze: [['Sandoz (Thailand)', 'Ezuvas'], ['Daewoong Pharmaceutical (Thailand)', 'Crezet'], ['Abbott Laboratories', 'Lypstaplus'], ['Sanofi-Aventis (Thailand)', 'Suvezen']],
  simva_eze: [['Organon (Thailand)', 'Vytorin'], ['Lotus Pharmaceutical (Thailand)', 'Co-Ezetimibe Lotus'], ['Pharmaland (1982)', 'Ezta-SM']],
  bempedoic: [['Daiichi Sankyo (Thailand)', 'Nexletol']],
  bempedoic_eze: [['Daiichi Sankyo (Thailand)', 'Nexlizet']],
  pemafibrate: [['Kowa (Thailand)', 'Parmodia']],
  fenofibrate: [['Abbott Laboratories', 'Lipanthyl, Supralip, Trilipix'], ['Government Pharmaceutical Organization (GPO)', 'Fenofibrate GPO'], ['Unison', 'Lexemin, Omnipix'], ['Polipharm', 'Lofibrate'], ['T.O. Chemicals (1979)', 'Lipothin'], ['Berlin Pharmaceutical Industry', 'Fibril'], ['Ranbaxy (Thailand)', 'Stanlip'], ['Umeda', 'Febrate'], ['Pinyo Pharmacy', 'Lipidof'], ['Apcar Pharmalab (Thailand)', 'Lipofib'], ['Caspa Pharmaceutical (Thailand)', 'Fenochol']],
  gemfibrozil: [['Pfizer (Thailand)', 'Lopid O.D.'], ['Olic (Thailand)', 'Lopid'], ['T. Man Pharma', 'Delipid'], ['Millimed', 'Milpid'], ['Community Pharmacy PCL', 'Lesdown'], ['Berlin Pharmaceutical Industry', 'Hidil'], ['Umeda', 'G.F.B., Deopid'], ['Medicine Products', 'Dropid'], ['T.O. Pharma', 'Locholes'], ['V.S. Pharma (1971)', 'Fibropid'], ['Seven Stars Pharmaceutical', 'Starfizil, Kressfizil, Lipidess, Gemfi Star'], ['Utopian', 'Tolip'], ['General Drugs House', 'Gozid'], ['President Inter Pharma', 'Pipbozil'], ['Patar Lab (2517)', 'U-Pid'], ['Chemephan Medical', 'Cocithin'], ['Pharmasant Laboratories', 'Polyxit'], ['Forty-Two Siam Medicare', 'Lopicare'], ['New Life Pharma', 'Lopat'], ['Advanced Pharmaceutical Manufacturing', 'Brozil'], ['Charoen Bhaesaj Lab', 'Ronox'], ['Laemthong Medical Pharmaceutical', 'Manobrozil']],
  evolocumab: [['Amgen (Thailand)', 'Repatha']],
  alirocumab: [['Sanofi-Aventis (Thailand)', 'Praluent']],
  inclisiran: [['Novartis (Thailand)', 'Sybrava']],
  icosapent: [['Thai Meiji Pharmaceutical', 'Epadel S900']],
  omega3_ee: [['Abbott Laboratories', 'Omacor']]
};

// Thai national reference price (ราคากลางยา, Ministry of Public Health, announcement of 25 Aug 2025; dmsic.moph.go.th,
// read 22 Dec 2026), THB per tablet / capsule / pen incl. VAT. monthly = [cheapest, dearest] usual regimen per month.
// A drug with no entry has no reference price for its form: the app shows N/A.
const perDay = (unit, n = 1) => unit * n * 30;
const DLD_PRICE = {
  atorvastatin: { monthly: [perDay(2.5), perDay(5)] }, // 10-80 mg once daily; ฿2.50-5 per tablet
  rosuvastatin: { monthly: [perDay(7.18), perDay(8.56)] }, // 10-20 mg once daily; ฿7.18-8.56 per tablet (no price for 5 mg)
  simvastatin: { monthly: [perDay(0.6), perDay(1.5)] }, // 10-40 mg once daily; ฿0.60-1.50 per tablet
  pitavastatin: { monthly: [perDay(11.35), perDay(22.7)] }, // 2-4 mg once daily; ฿11.35-22.70 per tablet
  pravastatin: { monthly: [perDay(10.7), perDay(11)] }, // 20-40 mg once daily; ฿10.70-11 per tablet
  fluvastatin: { monthly: [perDay(21.77), perDay(21.77)] }, // 80 mg SR once daily; ฿21.77 per tablet
  ezetimibe: { monthly: [perDay(5.35), perDay(5.35)] }, // 10 mg once daily; ฿5.35 per tablet
  simva_eze: { monthly: [perDay(16.55), perDay(17.4)] }, // 1 tablet daily (10/10 to 40/10 mg); ฿16.55-17.40 per tablet
  fenofibrate: { monthly: [perDay(3.33), perDay(17.67)] }, // once daily, 135-200 mg; ฿3.33-17.67 per tablet or capsule, by formulation
  gemfibrozil: { monthly: [perDay(1.2, 2), perDay(1.2, 2)] }, // 600 mg twice daily; ฿1.20 per tablet
  bezafibrate: { monthly: [perDay(1.7, 3), perDay(1.7, 3)] }, // 200 mg three times daily; ฿1.70 per tablet (no price for the 400 mg retard)
  evolocumab: { monthly: [4488.65 * 26 / 12, 4488.65 * 26 / 12] }, // 140 mg every 2 weeks; ฿4,488.65 per pen
  alirocumab: { monthly: [3959.86 * 26 / 12, 4399.84 * 26 / 12] }, // 75-150 mg every 2 weeks; ฿3,959.86-4,399.84 per pen
  inclisiran: { monthly: [46010 / 6, 46010 / 6] }, // maintenance, 1 injection every 6 months; ฿46,010 per syringe (first year has 3 injections)
  icosapent: { monthly: [perDay(53.5, 4), perDay(53.5, 4)] }, // 4 sachets of 900 mg daily (3.6 g); ฿53.50 per sachet
  omega3_ee: { monthly: [perDay(28.44, 2), perDay(28.44, 4)] }, // 2-4 g daily; ฿28.44 per 1 g capsule
  cholestyramine: { monthly: [perDay(20), perDay(20, 4)] } // 4-16 g daily (1-4 sachets); ฿20 per 4 g sachet
};
// Price level from the cheapest usual regimen: under 200, 200-999, 1,000-4,999, 5,000 THB a month and over.
const priceLevel = id => DLD_PRICE[id] ? 1 + [200, 1000, 5000].filter(x => DLD_PRICE[id].monthly[0] >= x).length : 0;

// ---- Statin interactions (Follow-up > Drug-Drug Interactions). Checked 22-23 Dec 2026 against: RCPT 2024 CPG appendix 1
// (PMC11650434: simvastatin limits; gemfibrozil with statins not recommended); current US labels via openFDA (Zocor 2025,
// Lipitor 2024, Crestor 2026, Livalo 2026, pravastatin, fluvastatin and lovastatin generics 2026, Mavyret 2025,
// Nexletol 2026, Juxtapid 2026, Prezista 2026); keep each drug's drugInteractions in step (test-dld.js checks);
// MHRA Drug Safety Update (fusidic acid). Cells: X contraindicated, A avoid, S stop the statin, M monitor or weigh the
// risk, - no limit found in these sources, any other text = maximum dose in mg/day.
const DLD_DDI_STATINS = [['simvastatin', 'Simva'], ['atorvastatin', 'Atorva'], ['rosuvastatin', 'Rosuva'], ['pitavastatin', 'Pitava'], ['pravastatin', 'Prava'], ['fluvastatin', 'Fluva'], ['lovastatin', 'Lova']];
const DLD_DDI = [
  ['Gemfibrozil', 'X A A* A A A A', 'Raises statin exposure and can cause myopathy by itself. Thai CPG: not recommended with any statin; use fenofibrate if a fibrate is needed. *Rosuvastatin: if unavoidable, start 5 and do not exceed 10 mg.', 'เพิ่มระดับ statin และทำให้กล้ามเนื้ออักเสบได้เอง แนวทางไทยไม่แนะนำร่วมกับ statin ทุกชนิด หากต้องใช้ fibrate ให้ใช้ fenofibrate *Rosuvastatin: หากเลี่ยงไม่ได้ เริ่ม 5 และไม่เกิน 10 mg'],
  ['Fenofibrate and other fibrates', 'M M M M M M M', 'Fibrates can cause myopathy by themselves. Weigh the benefit and watch for muscle symptoms.', 'fibrate ทำให้กล้ามเนื้ออักเสบได้เอง ชั่งประโยชน์และติดตามอาการกล้ามเนื้อ'],
  ['Cyclosporine', 'X A 5 X 20 40* A', 'Blocks statin uptake and breakdown (rosuvastatin exposure 7-fold). *Fluvastatin: 20 mg twice daily at most; avoid the XL form.', 'ยับยั้งการนำเข้าตับและการกำจัด statin (rosuvastatin สูงขึ้น 7 เท่า) *Fluvastatin: ไม่เกิน 20 mg วันละ 2 ครั้ง หลีกเลี่ยงชนิด XL'],
  ['Clarithromycin', 'X 20 - - 40 - X', 'Strong CYP3A4 inhibitor. If it cannot be avoided, stop simvastatin or lovastatin for the course.', 'ยับยั้ง CYP3A4 อย่างแรง หากเลี่ยงไม่ได้ให้หยุด simvastatin หรือ lovastatin ระหว่างรับยา'],
  ['Erythromycin', 'X M - 1 40 - X', 'CYP3A4 and transporter inhibitor.', 'ยับยั้ง CYP3A4 และตัวขนส่งยา'],
  ['Itraconazole', 'X 20 - - - - X', 'Strong CYP3A4 inhibitor.', 'ยับยั้ง CYP3A4 อย่างแรง'],
  ['Ketoconazole, posaconazole, voriconazole', 'X M - - - - X', 'Strong CYP3A4 inhibitors.', 'ยับยั้ง CYP3A4 อย่างแรง'],
  ['Fluconazole', '- M - - - 40* -', '*Fluvastatin: 20 mg twice daily at most; avoid the XL form.', '*Fluvastatin: ไม่เกิน 20 mg วันละ 2 ครั้ง หลีกเลี่ยงชนิด XL'],
  ['Darunavir + ritonavir', 'X 20 M - M - X', 'HIV protease inhibitor. Rosuvastatin and pravastatin: use the lowest necessary dose and watch for muscle symptoms.', 'ยาต้านไวรัส HIV กลุ่ม protease inhibitor; rosuvastatin และ pravastatin ใช้ขนาดต่ำสุดเท่าที่จำเป็น และติดตามอาการกล้ามเนื้อ'],
  ['Lopinavir + ritonavir', 'X M 10 - - - X', 'HIV protease inhibitor. Rosuvastatin: start 5 mg.', 'ยาต้านไวรัส HIV กลุ่ม protease inhibitor; rosuvastatin เริ่ม 5 mg'],
  ['Atazanavir + ritonavir', 'X - 10 - - - X', 'HIV protease inhibitor. Rosuvastatin: start 5 mg.', 'ยาต้านไวรัส HIV กลุ่ม protease inhibitor; rosuvastatin เริ่ม 5 mg'],
  ['Glecaprevir + pibrentasvir (HCV)', 'A A 10 low half low A', 'From the Mavyret label. Pravastatin: halve the dose. Pitavastatin and fluvastatin: lowest approved dose.', 'จากฉลาก Mavyret; pravastatin ลดขนาดครึ่งหนึ่ง; pitavastatin และ fluvastatin ใช้ขนาดต่ำสุด'],
  ['Amiodarone', '20 - - - - - 40', 'Raises myopathy risk.', 'เพิ่มความเสี่ยงกล้ามเนื้ออักเสบ'],
  ['Amlodipine', '20 - - - - - -', 'Raises simvastatin exposure.', 'เพิ่มระดับ simvastatin'],
  ['Diltiazem, verapamil', '10 - - - - - 20', 'CYP3A4 inhibitors.', 'ยับยั้ง CYP3A4'],
  ['Dronedarone', '10 - - - - - 20', 'Raises myopathy risk.', 'เพิ่มความเสี่ยงกล้ามเนื้ออักเสบ'],
  ['Ranolazine', '20 - - - - - M', 'Raises myopathy risk.', 'เพิ่มความเสี่ยงกล้ามเนื้ออักเสบ'],
  ['Danazol', 'X - - - - - 20', 'Raises myopathy risk.', 'เพิ่มความเสี่ยงกล้ามเนื้ออักเสบ'],
  ['Bempedoic acid', '20 - - - 40 - -', 'Raises simvastatin and pravastatin levels.', 'เพิ่มระดับ simvastatin และ pravastatin'],
  ['Lomitapide', '20* - - - - - M', 'About doubles simvastatin exposure. *Simvastatin: halve the dose; 40 mg only if 80 mg was taken long term before. Lovastatin: consider a lower dose.', 'เพิ่มระดับ simvastatin ประมาณ 2 เท่า *Simvastatin: ลดขนาดลงครึ่งหนึ่ง; 40 mg เฉพาะผู้ที่เคยใช้ 80 mg มานาน; lovastatin พิจารณาลดขนาด'],
  ['Rifampicin', '- - - 2 - - -', 'Raises peak pitavastatin level.', 'เพิ่มระดับสูงสุดของ pitavastatin'],
  ['Fusidic acid (systemic)', 'S S S S S S S', 'Risk of fatal rhabdomyolysis. Stop the statin for the whole course; restart 7 days after the last dose. MHRA: the effect could apply to some or all statins.', 'เสี่ยง rhabdomyolysis ถึงชีวิต หยุด statin ตลอดการรักษา เริ่มใหม่ได้ 7 วันหลังยาเม็ดสุดท้าย MHRA: อาจเกิดได้กับ statin ทุกชนิด'],
  ['Colchicine', 'M M M M M M M', 'Myopathy and rhabdomyolysis reported.', 'มีรายงานกล้ามเนื้ออักเสบและ rhabdomyolysis'],
  ['Niacin (1 g/day or more)', 'M M M M M M M', 'Added myopathy risk; greater with simvastatin in Chinese patients (not recommended).', 'เพิ่มความเสี่ยงกล้ามเนื้ออักเสบ; simvastatin ในคนเชื้อสายจีนไม่แนะนำให้ใช้ร่วม'],
  ['Grapefruit juice', 'A M - - - - M', 'Raises simvastatin, lovastatin and atorvastatin levels (atorvastatin: above 1.2 L/day).', 'เพิ่มระดับ simvastatin, lovastatin และ atorvastatin (atorvastatin: เกินวันละ 1.2 ลิตร)'],
  ['Warfarin', 'M - M - - M M', 'Check INR before starting and after each change of statin dose.', 'ตรวจ INR ก่อนเริ่มและทุกครั้งที่ปรับขนาด statin']
];

// ---- Lifestyle modification (LSM Guide). RCPT 2024 CPG, "non-pharmacological treatment" (PMC11650434).
// Each item: [EN, TH, strength ('++' strongly recommended, '+' recommended), class, level].
const DLD_LSM = [
  { id: 'diet', en: 'Diet for everyone', th: 'อาหารสำหรับทุกคน', items: [
    ['Vegetables, fruit, unrefined grains; protein from fish, seafood, poultry and low-fat dairy (DASH / Mediterranean pattern)', 'ผัก ผลไม้ ธัญพืชไม่ขัดสี โปรตีนจากปลา อาหารทะเล สัตว์ปีก และนมไขมันต่ำ (แนว DASH / Mediterranean)', '++', 'I', 'A'],
    ['Less red meat, processed meat, sweets and sugar-sweetened drinks', 'ลดเนื้อแดง เนื้อแปรรูป ของหวาน และเครื่องดื่มใส่น้ำตาล', '++', 'I', 'A'],
    ['Cut calories to lose weight if overweight or obese', 'จำกัดพลังงานเพื่อลดน้ำหนัก หากน้ำหนักเกินหรืออ้วน', '++', 'I', 'A']] },
  { id: 'ldl', en: 'To lower LDL-C', th: 'เพื่อลด LDL-C', items: [
    ['Saturated fat below 7% of daily energy (animal fat, lard, palm oil, coconut oil, butter)', 'ไขมันอิ่มตัวน้อยกว่า 7% ของพลังงานต่อวัน (ไขมันสัตว์ น้ำมันหมู น้ำมันปาล์ม น้ำมันมะพร้าว เนย)', '++', 'I', 'A'],
    ['Replace saturated fat with unsaturated fat (olive, rice bran, soybean oil)', 'แทนด้วยไขมันไม่อิ่มตัว (น้ำมันมะกอก น้ำมันรำข้าว น้ำมันถั่วเหลือง)', '++', 'I', 'A'],
    ['Avoid trans fat (margarine, shortening and baked goods made with them)', 'เลี่ยงไขมันทรานส์ (มาการีน เนยขาว และเบเกอรีที่ใช้)', '++', 'I', 'A'],
    ['Eat more dietary fibre', 'เพิ่มใยอาหาร', '++', 'I', 'A'],
    ['Plant stanol supplement, 2 g a day', 'ผลิตภัณฑ์เสริม plant stanol วันละ 2 g', '+', 'IIa', 'A']] },
  { id: 'tg', en: 'To lower triglycerides', th: 'เพื่อลดไตรกลีเซอไรด์', items: [
    ['No alcohol', 'งดเครื่องดื่มแอลกอฮอล์', '++', 'I', 'A'],
    ['Eat less carbohydrate', 'ลดคาร์โบไฮเดรต', '++', 'I', 'A'],
    ['Sugar below 10% of daily energy', 'น้ำตาลน้อยกว่า 10% ของพลังงานต่อวัน', '+', 'IIa', 'B'],
    ['Familial chylomicronaemia: fat below 10-15 g a day, plus 30 g a day of MCT oil', 'Familial chylomicronemia: ไขมันน้อยกว่าวันละ 10-15 g ร่วมกับน้ำมัน MCT วันละ 30 g', '+', 'IIa', 'C']] },
  { id: 'act', en: 'Exercise and smoking', th: 'การออกกำลังกายและบุหรี่', items: [
    ['Moderate aerobic exercise 150-300 minutes a week (brisk walking, jogging, swimming, cycling)', 'ออกกำลังกายแบบแอโรบิกระดับปานกลาง สัปดาห์ละ 150-300 นาที (เดินเร็ว วิ่งเหยาะ ว่ายน้ำ ปั่นจักรยาน)', '++', 'IIa', 'A'],
    ['Stop smoking, or refer to a stop-smoking clinic', 'เลิกบุหรี่ หรือส่งต่อคลินิกเลิกบุหรี่', '++', 'I', 'B']] }
];

// The other guidelines, items as [EN, TH, badge]. ESC/EAS 2019 Table 7 (targets) and Table 8 (effect size + evidence
// level) with the 2025 focused update on supplements; ACC/AHA 2026 section 4.1 (class of recommendation · level).
const DLD_LSM_ESC = [
  { id: 'ldl', en: 'Effect on total and LDL cholesterol', th: 'ผลต่อคอเลสเตอรอลรวมและ LDL', items: [
    ['Avoid dietary trans fats', 'เลี่ยงไขมันทรานส์', '++ A'],
    ['Reduce saturated fat', 'ลดไขมันอิ่มตัว', '++ A'],
    ['Increase dietary fibre', 'เพิ่มใยอาหาร', '++ A'],
    ['Foods enriched with phytosterols', 'อาหารเสริม phytosterol', '++ A'],
    ['Red yeast rice (see the 2025 note on supplements)', 'ข้าวยีสต์แดง (ดูข้อความเรื่องอาหารเสริม ปี 2025)', '++ A'],
    ['Reduce excess body weight', 'ลดน้ำหนักส่วนเกิน', '++ A'],
    ['Reduce dietary cholesterol', 'ลดคอเลสเตอรอลในอาหาร', '+ B'],
    ['More habitual physical activity', 'ออกกำลังกายสม่ำเสมอมากขึ้น', '+ B']] },
  { id: 'tg', en: 'Effect on triglycerides', th: 'ผลต่อไตรกลีเซอไรด์', items: [
    ['Reduce alcohol', 'ลดแอลกอฮอล์', '+++ A'],
    ['More habitual physical activity', 'ออกกำลังกายสม่ำเสมอมากขึ้น', '++ A'],
    ['Reduce total carbohydrate', 'ลดคาร์โบไฮเดรตรวม', '++ A'],
    ['Omega-3 supplements', 'ผลิตภัณฑ์เสริม omega-3', '++ A'],
    ['Reduce mono- and disaccharides (sugars)', 'ลดน้ำตาลโมเลกุลเดี่ยวและคู่', '++ B'],
    ['Reduce excess body weight', 'ลดน้ำหนักส่วนเกิน', '+ A'],
    ['Replace saturated with mono- or polyunsaturated fat', 'แทนไขมันอิ่มตัวด้วยไขมันไม่อิ่มตัว', '+ B']] },
  { id: 'hdl', en: 'Effect on raising HDL cholesterol', th: 'ผลต่อการเพิ่ม HDL', items: [
    ['More habitual physical activity', 'ออกกำลังกายสม่ำเสมอมากขึ้น', '+++ A'],
    ['Avoid dietary trans fats', 'เลี่ยงไขมันทรานส์', '++ A'],
    ['Reduce excess body weight', 'ลดน้ำหนักส่วนเกิน', '++ A'],
    ['Replace carbohydrate with unsaturated fat', 'แทนคาร์โบไฮเดรตด้วยไขมันไม่อิ่มตัว', '++ A'],
    ['Those who drink may continue in moderation', 'ผู้ที่ดื่มอยู่แล้วดื่มได้ในปริมาณพอประมาณ', '++ B'],
    ['Stop smoking', 'เลิกบุหรี่', '+ B']] },
  { id: 'act', en: 'Targets for prevention', th: 'เป้าหมายในการป้องกันโรค', items: [
    ['No tobacco in any form', 'ไม่สัมผัสยาสูบทุกรูปแบบ', ''],
    ['Moderately vigorous activity 3.5-7 hours a week, or 30-60 minutes most days', 'ออกกำลังกายค่อนข้างหนัก สัปดาห์ละ 3.5-7 ชั่วโมง หรือวันละ 30-60 นาทีเกือบทุกวัน', ''],
    ['BMI 20-25; waist under 94 cm (men) and 80 cm (women)', 'BMI 20-25; รอบเอวน้อยกว่า 94 cm (ชาย) และ 80 cm (หญิง)', '']] },
  { id: 'supp', en: 'Supplements (2025 update)', th: 'อาหารเสริม (ปรับปรุงปี 2025)', items: [
    ['Do not use supplements or vitamins without documented safety and significant LDL-C lowering to reduce ASCVD risk', 'ไม่แนะนำอาหารเสริมหรือวิตามินที่ไม่มีข้อมูลความปลอดภัยและไม่ลด LDL-C อย่างมีนัยสำคัญ เพื่อลดความเสี่ยง ASCVD', 'III·B']] }
];

const DLD_LSM_ACC = [
  { id: 'diet', en: 'For everyone', th: 'สำหรับทุกคน', items: [
    ['Lifelong healthy eating, regular activity, healthy weight, healthy sleep, stress management and no tobacco (children and healthy adults)', 'กินอาหารดี ออกกำลังกายสม่ำเสมอ คุมน้ำหนัก นอนให้ดี จัดการความเครียด และไม่ใช้ยาสูบตลอดชีวิต (เด็กและผู้ใหญ่สุขภาพดี)', '1·A']] },
  { id: 'ldl', en: 'To lower LDL-C', th: 'เพื่อลด LDL-C', items: [
    ['Fruit, vegetables, nuts, legumes, whole grains and fibre; replace saturated and trans fats with mono- and polyunsaturated fats', 'ผัก ผลไม้ ถั่ว ธัญพืชไม่ขัดสี และใยอาหาร แทนไขมันอิ่มตัวและไขมันทรานส์ด้วยไขมันไม่อิ่มตัว', '1·B-R']] },
  { id: 'tg', en: 'Triglycerides', th: 'ไตรกลีเซอไรด์', items: [
    ['TG 150-499: little added sugar, refined carbohydrate and saturated fat; minimal alcohol', 'TG 150-499: ลดน้ำตาลเติม แป้งขัดสี และไขมันอิ่มตัว ดื่มแอลกอฮอล์ให้น้อยที่สุด', '1·A'],
    ['TG 500-999: as above, no alcohol, and an individual limit on total fat', 'TG 500-999: เหมือนข้างต้น งดแอลกอฮอล์ และจำกัดไขมันรวมรายบุคคล', '1·B-NR'],
    ['TG 1,000 or more: very low total fat and refined carbohydrate; no alcohol or added sugar', 'TG ตั้งแต่ 1,000: ไขมันรวมและแป้งขัดสีต่ำมาก งดแอลกอฮอล์และน้ำตาลเติม', '1·B-NR'],
    ['TG 150 or more (175 non-fasting): 5-10% weight loss, 150 minutes a week of activity and resistance exercise on 2 days', 'TG ตั้งแต่ 150 (ไม่งดอาหาร 175): ลดน้ำหนัก 5-10% ออกกำลังกายสัปดาห์ละ 150 นาที และฝึกแรงต้าน 2 วัน', '1·B-NR']] },
  { id: 'act', en: 'Weight and exercise', th: 'น้ำหนักและการออกกำลังกาย', items: [
    ['Overweight or obese: counselling and treatment to lose weight and keep it off', 'น้ำหนักเกินหรืออ้วน: ให้คำปรึกษาและรักษาเพื่อลดและคงน้ำหนัก', '1·B-NR'],
    ['150 minutes a week of moderate-to-vigorous aerobic exercise plus resistance exercise on 2 days', 'แอโรบิกระดับปานกลางถึงหนักสัปดาห์ละ 150 นาที ร่วมกับฝึกแรงต้าน 2 วัน', '1·B-R']] },
  { id: 'supp', en: 'Supplements', th: 'อาหารเสริม', items: [
    ['Dietary supplements are not recommended to lower LDL-C or triglycerides', 'ไม่แนะนำอาหารเสริมเพื่อลด LDL-C หรือไตรกลีเซอไรด์', '3: No benefit·B-R']] }
];

// Side by side, from the same sections as the three tabs: [topic EN, topic TH, Thai, ESC/EAS, ACC/AHA];
// a cell is [EN, TH, badge] or null when those sections say nothing.
const DLD_LSM_COMPARE = [
  ['Eating pattern', 'รูปแบบอาหาร',
    ['Vegetables, fruit, unrefined grains; fish, poultry, low-fat dairy (DASH / Mediterranean)', 'ผัก ผลไม้ ธัญพืชไม่ขัดสี ปลา สัตว์ปีก นมไขมันต่ำ (DASH / Mediterranean)', '++ I·A'],
    ['Low in saturated fat; wholegrains, vegetables, fruit, fish', 'ไขมันอิ่มตัวต่ำ เน้นธัญพืชเต็มเมล็ด ผัก ผลไม้ ปลา', ''],
    ['Fruit, vegetables, nuts, legumes, whole grains, fibre', 'ผัก ผลไม้ ถั่ว ธัญพืชเต็มเมล็ด ใยอาหาร', '1·B-R']],
  ['Saturated fat', 'ไขมันอิ่มตัว',
    ['Below 7% of energy; replace with unsaturated fat', 'น้อยกว่า 7% ของพลังงาน แทนด้วยไขมันไม่อิ่มตัว', '++ I·A'],
    ['Reduce (LDL-C)', 'ลด (LDL-C)', '++ A'],
    ['Replace with mono- and polyunsaturated fat', 'แทนด้วยไขมันไม่อิ่มตัว', '1·B-R']],
  ['Trans fat', 'ไขมันทรานส์',
    ['Avoid', 'เลี่ยง', '++ I·A'], ['Avoid (LDL-C)', 'เลี่ยง (LDL-C)', '++ A'], ['Replace with unsaturated fat', 'แทนด้วยไขมันไม่อิ่มตัว', '1·B-R']],
  ['Fibre', 'ใยอาหาร',
    ['Eat more', 'เพิ่ม', '++ I·A'], ['Eat more (LDL-C)', 'เพิ่ม (LDL-C)', '++ A'], ['Emphasise', 'เน้น', '1·B-R']],
  ['Plant sterols / stanols', 'Plant sterol / stanol',
    ['Stanols 2 g a day', 'Stanol วันละ 2 g', '+ IIa·A'],
    ['Phytosterol foods lower LDL-C; 2025: about 10% at up to 2 g a day, no outcome data', 'อาหารเสริม phytosterol ลด LDL-C; ปี 2025: ลดราว 10% ที่ไม่เกินวันละ 2 g ยังไม่มีข้อมูลผลลัพธ์ทางคลินิก', '++ A'],
    ['Falls under supplements: not recommended', 'นับเป็นอาหารเสริม: ไม่แนะนำ', '3·B-R']],
  ['Other supplements', 'อาหารเสริมอื่น',
    null,
    ['Not without documented safety and LDL-C lowering (red yeast rice: lowers LDL-C, no proven outcome benefit)', 'ไม่แนะนำหากไม่มีข้อมูลความปลอดภัยและการลด LDL-C (ข้าวยีสต์แดง: ลด LDL-C แต่ไม่พิสูจน์ผลลัพธ์ทางคลินิก)', 'III·B'],
    ['Not recommended for LDL-C or TG', 'ไม่แนะนำเพื่อลด LDL-C หรือ TG', '3·B-R']],
  ['Alcohol', 'แอลกอฮอล์',
    ['None (for TG)', 'งด (เพื่อลด TG)', '++ I·A'],
    ['Reduce (TG). Those who drink may continue in moderation (HDL-C)', 'ลด (TG) ผู้ที่ดื่มอยู่แล้วดื่มได้พอประมาณ (HDL-C)', '+++ A / ++ B'],
    ['Minimal at TG 150-499; none at 500 or more', 'TG 150-499 ดื่มน้อยที่สุด; ตั้งแต่ 500 งด', '1']],
  ['Carbohydrate and sugar', 'คาร์โบไฮเดรตและน้ำตาล',
    ['Less carbohydrate (++ I·A); sugar below 10% of energy', 'ลดคาร์โบไฮเดรต (++ I·A); น้ำตาลน้อยกว่า 10% ของพลังงาน', '+ IIa·B'],
    ['Less carbohydrate (++ A) and sugars (TG)', 'ลดคาร์โบไฮเดรต (++ A) และน้ำตาล (TG)', '++ B'],
    ['Little added sugar and refined carbohydrate (TG)', 'ลดน้ำตาลเติมและแป้งขัดสี (TG)', '1·A']],
  ['Exercise', 'การออกกำลังกาย',
    ['Aerobic 150-300 minutes a week', 'แอโรบิกสัปดาห์ละ 150-300 นาที', '++ IIa·A'],
    ['3.5-7 hours a week, or 30-60 minutes most days', 'สัปดาห์ละ 3.5-7 ชั่วโมง หรือวันละ 30-60 นาทีเกือบทุกวัน', ''],
    ['150 minutes a week plus resistance exercise on 2 days', 'สัปดาห์ละ 150 นาที และฝึกแรงต้าน 2 วัน', '1·B-R']],
  ['Body weight', 'น้ำหนักตัว',
    ['Cut calories if overweight or obese', 'จำกัดพลังงานหากน้ำหนักเกินหรืออ้วน', '++ I·A'],
    ['BMI 20-25; waist under 94 cm (men), 80 cm (women)', 'BMI 20-25; รอบเอวน้อยกว่า 94 cm (ชาย) 80 cm (หญิง)', ''],
    ['Counsel and treat if overweight; 5-10% loss for high TG', 'ให้คำปรึกษาและรักษาหากน้ำหนักเกิน; TG สูงลด 5-10%', '1·B-NR']],
  ['Smoking', 'บุหรี่',
    ['Stop, or refer to a clinic', 'เลิก หรือส่งต่อคลินิก', '++ I·B'], ['No tobacco in any form', 'ไม่สัมผัสยาสูบทุกรูปแบบ', ''], ['Avoid tobacco, lifelong', 'ไม่ใช้ยาสูบตลอดชีวิต', '1·A']],
  ['Very high TG / FCS', 'TG สูงมาก / FCS',
    ['FCS: fat below 10-15 g a day plus MCT oil 30 g', 'FCS: ไขมันน้อยกว่าวันละ 10-15 g ร่วมกับน้ำมัน MCT 30 g', '+ IIa·C'],
    null,
    ['TG 1,000 or more: very low fat and refined carbohydrate; no alcohol or added sugar', 'TG ตั้งแต่ 1,000: ไขมันและแป้งขัดสีต่ำมาก งดแอลกอฮอล์และน้ำตาลเติม', '1·B-NR']],
  ['Sleep and stress', 'การนอนและความเครียด',
    null, null, ['Healthy sleep and stress management', 'นอนให้ดีและจัดการความเครียด', '1·A']]
];

// ---- Treatment Wizard logic (Thai CPG 2567: recommendations p.23-28, appendix 1, table 2.3, flowcharts 1-5) ----
// Daily statin doses in mg by intensity (table 1.1).
const WIZARD_DOSES = {
  atorvastatin: { high: [40, 80], moderate: [10, 20] },
  rosuvastatin: { high: [20, 20], moderate: [5, 10] },
  simvastatin: { moderate: [20, 40], low: [10, 10] },
  pravastatin: { moderate: [40, 40], low: [10, 20] }
};
// Maximum daily dose by kidney function (table 2.3). '3b5' and 'dialysis' share the eGFR < 45 column.
const WIZARD_CAPS = {
  atorvastatin: { g60: 80, '3a': 80, '3b5': 40, dialysis: 40, kt: 20 },
  rosuvastatin: { g60: 40, '3a': 20, '3b5': 10, dialysis: 10, kt: 5 },
  simvastatin: { g60: 40, '3a': 40, '3b5': 40, dialysis: 40, kt: 20 },
  pravastatin: { g60: 40, '3a': 40, '3b5': 20, dialysis: 20, kt: 20 }
};

// group: acs | ccs | stroke_athero | stroke_other | fh | dm | none
function wizardPlan({ group, ldl, kidney = 'g60', dmOld = true, dmRf2 = false, risk = 'low', age50 = false, age75 = false, onStatin = false }) {
  const p = { kind: 'statin', target: null, cut: null, cutOr: false, intensity: 'moderate', adjust: false, steps: [], notes: [], page: '' };
  const say = (list, th, en) => list.push({ th, en });
  const secondary = ['acs', 'ccs', 'stroke_athero', 'stroke_other'].includes(group);
  const pcsk9 = () => say(p.steps, 'ยังไม่ถึงเป้าเมื่อใช้ ezetimibe ร่วมแล้ว: พิจารณาส่งต่อเพื่อให้ PCSK9 inhibitor', 'Still not at target on ezetimibe: consider referral for a PCSK9 inhibitor');

  if (!secondary && kidney === 'dialysis') {
    p.page = 'p.25';
    if (!onStatin) {
      p.kind = 'no_start'; p.intensity = null;
      say(p.notes, 'ผู้ป่วยฟอกเลือด/ล้างไตทางช่องท้องที่ไม่เคยได้ยาลดไขมัน: ไม่แนะนำให้เริ่ม statin หรือ statin/ezetimibe', 'On dialysis and never treated: do not start a statin or statin/ezetimibe');
    } else {
      say(p.notes, 'ได้ statin อยู่ก่อนฟอกไต: ให้ต่อ และปรับขนาดยาให้เหมาะสม (ขนาดด้านล่างไม่เกินเพดานตามการทำงานของไต)', 'Already on a statin before dialysis: continue it and adjust the dose (doses below stay within the kidney limits)');
    }
    return p;
  }

  if (group === 'acs') {
    Object.assign(p, { target: 55, cut: 50, intensity: age75 ? 'moderate' : 'high', page: 'p.26' });
    say(p.notes, 'เริ่มโดยเร็วที่สุดหากไม่มีข้อห้าม; อายุ > 75 ปี หรือทนยาขนาดสูงไม่ได้ ให้ใช้ moderate intensity', 'Start as early as possible if not contraindicated; use moderate intensity if age > 75 or high intensity is not tolerated');
    say(p.steps, 'ติดตาม LDL-C ที่ 4-6 สัปดาห์: ไม่ถึงเป้าให้เพิ่ม ezetimibe', 'Recheck LDL-C at 4-6 weeks: add ezetimibe if not at target');
    pcsk9();
  } else if (group === 'ccs') {
    Object.assign(p, { target: 70, cut: 50, adjust: true, page: 'p.26' });
    say(p.notes, 'พิจารณาเป้า < 55 mg/dL หากทำได้; ปรับขนาด statin จนถึงเป้าหมาย', 'Consider < 55 mg/dL if achievable; titrate the statin to goal');
    say(p.steps, 'ติดตาม LDL-C ที่ 4-12 สัปดาห์: ไม่ถึงเป้าให้เพิ่ม ezetimibe', 'Recheck LDL-C at 4-12 weeks: add ezetimibe if not at target');
    pcsk9();
  } else if (group === 'stroke_athero') {
    Object.assign(p, { target: 70, intensity: 'high', page: 'p.26' });
    say(p.notes, 'ให้ high intensity statin ร่วมกับ ezetimibe ตามความเหมาะสม', 'High-intensity statin, with ezetimibe as appropriate');
    say(p.steps, 'ความเสี่ยงสูงมาก และ LDL-C ยัง ≥ 70 เมื่อได้ statin สูงสุด + ezetimibe: พิจารณาส่งต่อเพื่อให้ PCSK9 inhibitor', 'Very high risk and LDL-C still ≥ 70 on maximum statin + ezetimibe: consider referral for a PCSK9 inhibitor');
  } else if (group === 'stroke_other') {
    p.page = 'p.26';
    if (ldl >= 100) Object.assign(p, { target: 100, intensity: 'high' });
    else { p.intensity = 'moderate_high'; say(p.notes, 'LDL-C < 100: แนวทางไม่กำหนดเป้าหมาย LDL-C', 'LDL-C < 100: the guideline sets no LDL-C target'); }
    say(p.notes, 'ใช้กับ stroke/TIA ที่ไม่ได้เกิดจากลิ่มเลือดจากหัวใจ; cardioembolic stroke พิจารณาเมื่อมีปัจจัยเสี่ยงอื่น', 'For non-cardioembolic stroke/TIA; in cardioembolic stroke consider a statin only with other risk factors');
  } else if (group === 'fh') {
    Object.assign(p, { target: 70, cut: 50, intensity: 'high', page: 'p.24' });
    say(p.steps, 'ติดตาม LDL-C ที่ 4-12 สัปดาห์: ไม่ถึงเป้าให้เพิ่ม ezetimibe', 'Recheck LDL-C at 4-12 weeks: add ezetimibe if not at target');
    pcsk9();
  } else if (group === 'dm' && dmOld) {
    Object.assign(p, { page: 'p.24', adjust: true }, dmRf2 ? { target: 70, cut: 50 } : { target: 100, cut: ldl >= 190 ? 50 : 30 });
    say(p.steps, 'ปรับ statin เพิ่มไม่ได้แล้วแต่ยังไม่ถึงเป้า: เพิ่ม ezetimibe', 'If the statin cannot be increased and LDL-C is not at target: add ezetimibe');
    if (dmRf2) pcsk9();
    say(p.notes, 'ถึงเป้า LDL-C แล้วแต่ TG 150-499 และมีปัจจัยเสี่ยง ≥ 1 ข้อ: แนะนำ pure EPA; ไม่แนะนำ fibrate หรือ niacin ร่วมกับ statin', 'At LDL-C target but TG 150-499 with ≥ 1 risk factor: pure EPA; do not add a fibrate or niacin to the statin');
  } else if (ldl >= 190) {
    Object.assign(p, { target: 100, cut: 50, page: 'p.23' });
    say(p.notes, 'สงสัย FH (ตรวจประวัติครอบครัว, xanthoma) และสาเหตุทุติยภูมิ; หากเป็น FH ให้เลือกกลุ่ม FH', 'Look for FH (family history, xanthoma) and secondary causes; if FH, choose the FH group');
    say(p.steps, 'ติดตาม LDL-C ที่ 4-12 สัปดาห์: ไม่ถึงเป้าให้เปลี่ยนเป็น high intensity statin', 'Recheck LDL-C at 4-12 weeks: step up to a high-intensity statin if not at target');
  } else if (group === 'dm') {
    p.page = 'p.25';
    say(p.notes, 'เบาหวานอายุ < 40 ปี: ปรับพฤติกรรม 3-6 เดือนก่อน', 'Diabetes under 40: lifestyle change for 3-6 months first');
    if (ldl < 100) { p.kind = 'lifestyle'; p.intensity = null; }
    else {
      Object.assign(p, { kind: 'after_tlc', target: 100, adjust: true });
      say(p.notes, `หากหลังปรับพฤติกรรม LDL-C ยัง ≥ 100: ${dmRf2 ? 'แนะนำให้ statin (IIa)' : 'อาจให้ statin (IIb)'}`, `If LDL-C is still ≥ 100 after lifestyle change: ${dmRf2 ? 'give a statin (IIa)' : 'a statin may be given (IIb)'}`);
    }
  } else if (kidney === 'kt') {
    p.page = 'p.25';
    say(p.notes, 'ปลูกถ่ายไต: ให้ statin ในขนาดที่เหมาะสม โดยไม่คำนึงถึงเป้าหมาย LDL-C', 'Kidney transplant: a statin at a suitable dose, regardless of LDL-C target');
  } else if ((kidney === '3a' || kidney === '3b5') && age50 && ldl >= 100) {
    Object.assign(p, { target: 100, cut: 30, cutOr: true, intensity: 'low_moderate', page: 'p.25' });
    say(p.notes, 'ใช้ low-to-moderate intensity statin หรือ statin/ezetimibe', 'Low-to-moderate intensity statin, or statin/ezetimibe');
  } else if (risk === 'high' || risk === 'enhancer') {
    Object.assign(p, { target: 100, cut: 30, intensity: 'low_moderate', page: 'p.23-24' });
    if (risk === 'enhancer') say(p.notes, 'Thai CV risk < 10% แต่มี subclinical atherosclerosis หรือ risk enhancer: อาจให้ statin (IIb B)', 'Thai CV risk < 10% with subclinical atherosclerosis or a risk enhancer: a statin may be given (IIb B)');
    say(p.steps, 'ปรับชนิด/ขนาดยาสูงสุดที่ทนได้จนถึงเป้า (ผังแนวทาง: high-intensity statin หากไม่ถึงเป้า)', 'Titrate to the maximum tolerated dose until at target (flowchart: high-intensity statin if not at target)');
  } else {
    p.kind = 'lifestyle'; p.intensity = null; p.page = 'p.24';
    say(p.notes, 'Thai CV risk < 10% และไม่มี subclinical atherosclerosis: ปรับพฤติกรรมอย่างต่อเนื่อง', 'Thai CV risk < 10% without subclinical atherosclerosis: continue lifestyle change');
  }
  return p;
}

// Required LDL-C reduction (%): the larger of the guideline minimum and what the "< target" needs.
function wizardNeed(plan, ldl) {
  if (plan.cutOr || (plan.target === null && plan.cut === null)) return plan.cut;
  const toTarget = plan.target === null ? 0 : Math.max(Math.floor((ldl - plan.target) / ldl * 100) + 1, 0);
  return Math.max(plan.cut || 0, toTarget);
}

function wizardIntensity(plan, ldl) {
  return plan.adjust && wizardNeed(plan, ldl) >= 50 ? 'high' : plan.intensity;
}

// Statin choices for an intensity, clipped to the kidney-function maximum. Simvastatin is left out with HIV protease inhibitors.
function wizardDoses(intensity, kidney = 'g60', hivPi = false) {
  const levels = { high: ['high'], moderate: ['moderate'], moderate_high: ['moderate', 'high'], low_moderate: ['low', 'moderate'] }[intensity] || [];
  return Object.keys(WIZARD_DOSES).flatMap(id => {
    if (hivPi && id === 'simvastatin') return [];
    const ranges = levels.map(l => WIZARD_DOSES[id][l]).filter(Boolean);
    if (!ranges.length) return [];
    const lo = Math.min(...ranges.map(r => r[0])), hi = Math.max(...ranges.map(r => r[1])), cap = WIZARD_CAPS[id][kidney];
    return [{ id, lo: Math.min(lo, cap), hi: Math.min(hi, cap), capped: hi > cap, belowIntensity: lo > cap }];
  });
}

const RISK_CATEGORIES = {
  ascvd: {
    id: 'ascvd',
    nameTh: 'Established ASCVD (ป้องกันทุติยภูมิ)',
    nameEn: 'Established ASCVD (Secondary Prevention)',
    badgeColor: 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 border border-rose-200 dark:border-rose-900',
    targetLdl: '< 70 mg/dL (< 55 ถ้าทำได้)',
    targetLdlEn: '< 70 mg/dL (< 55 if feasible)',
    targetLdlNum: 70,
    targetNonHdl: 'ไม่ได้กำหนดไว้ในแนวทางไทย 2024 (N/A)',
    targetNonHdlEn: 'Not specified in Thai CPG 2024 (N/A)',
    reductionNeeded: 'ลด LDL ลงอย่างน้อย 50% จากระดับเริ่มต้น',
    reductionNeededEn: 'Reduce LDL-C by ≥ 50% from baseline',
    description: 'ACS, โรคหลอดเลือดหัวใจเรื้อรัง (CCS), สโตรก/TIA จากหลอดเลือดใหญ่ตีบ > 50% หรือ PAD ที่มีอาการ. ACS ตั้งเป้า < 55; CCS ตั้งเป้า < 70 (< 55 หากทำได้)',
    descriptionEn: 'ACS, chronic coronary syndrome, ischemic stroke/TIA from large-vessel stenosis > 50%, or symptomatic PAD. ACS: target < 55; CCS: target < 70 (< 55 if feasible).',
    treatment: 'เริ่ม High-intensity Statin ทันที (ACS เริ่มให้เร็วที่สุดโดยไม่ต้องรอผล LDL) หากไม่ถึงเป้าหมายให้เพิ่ม Ezetimibe แล้วพิจารณา PCSK9 inhibitor',
    treatmentEn: 'Start high-intensity statin immediately (in ACS as early as possible regardless of LDL-C); add ezetimibe, then consider a PCSK9 inhibitor if not at target.'
  },
  acs: {
    id: 'acs',
    nameTh: 'ACS ภายใน 12 เดือน (ป้องกันทุติยภูมิ)',
    nameEn: 'ACS within 12 months (Secondary Prevention)',
    badgeColor: 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 border border-rose-200 dark:border-rose-900',
    targetLdl: '< 55 mg/dL',
    targetLdlEn: '< 55 mg/dL',
    targetLdlNum: 55,
    targetNonHdl: 'ไม่ได้กำหนดไว้ในแนวทางไทย 2024 (N/A)',
    targetNonHdlEn: 'Not specified in Thai CPG 2024 (N/A)',
    reductionNeeded: 'ลด LDL ลงอย่างน้อย 50% จากระดับเริ่มต้น',
    reductionNeededEn: 'Reduce LDL-C by ≥ 50% from baseline',
    description: 'Acute coronary syndrome (RCPT 2024: เป้าหมาย LDL-C < 55 mg/dL)',
    descriptionEn: 'Acute coronary syndrome (RCPT 2024: target LDL-C < 55 mg/dL).',
    treatment: 'เริ่ม High-intensity Statin ให้เร็วที่สุดโดยไม่ต้องรอผล LDL-C; หากไม่ถึงเป้าหมายใน 4-6 สัปดาห์ให้เพิ่ม Ezetimibe แล้วพิจารณา PCSK9 inhibitor',
    treatmentEn: 'Start high-intensity statin as early as possible regardless of LDL-C; if not at target by 4-6 weeks add ezetimibe, then consider a PCSK9 inhibitor.'
  },
  high: {
    id: 'high',
    nameTh: 'High Risk (เบาหวานที่มีปัจจัยเสี่ยง ≥ 2 หรือ FH)',
    nameEn: 'High Risk (DM with ≥ 2 risk factors, or FH)',
    badgeColor: 'bg-orange-100 text-orange-800 dark:bg-orange-950 dark:text-orange-300 border border-orange-200 dark:border-orange-900',
    targetLdl: '< 70 mg/dL',
    targetLdlEn: '< 70 mg/dL',
    targetLdlNum: 70,
    targetNonHdl: 'ไม่ได้กำหนดไว้ในแนวทางไทย 2024 (N/A)',
    targetNonHdlEn: 'Not specified in Thai CPG 2024 (N/A)',
    reductionNeeded: 'ลด LDL ลงอย่างน้อย 50% จากระดับเริ่มต้น',
    reductionNeededEn: 'Reduce LDL-C by ≥ 50% from baseline',
    description: 'เบาหวานอายุ ≥ 40 ปี ที่มีปัจจัยเสี่ยง ASCVD ≥ 2 ข้อ หรือ Familial Hypercholesterolemia (FH)',
    descriptionEn: 'Diabetes age ≥ 40 with ≥ 2 ASCVD risk factors, or familial hypercholesterolemia (FH).',
    treatment: 'เริ่ม High-intensity Statin (หรือ Moderate-intensity ขนาดสูงสุดที่ทนได้) หากไม่ถึงเป้าหมายให้เพิ่ม Ezetimibe',
    treatmentEn: 'Start high-intensity statin (or maximum tolerated moderate-intensity); add ezetimibe if not at target.'
  },
  ldl190: {
    id: 'ldl190',
    nameTh: 'LDL-C ≥ 190 mg/dL (ป้องกันปฐมภูมิ)',
    nameEn: 'LDL-C ≥ 190 mg/dL (Primary Prevention)',
    badgeColor: 'bg-orange-100 text-orange-800 dark:bg-orange-950 dark:text-orange-300 border border-orange-200 dark:border-orange-900',
    targetLdl: '< 100 mg/dL',
    targetLdlEn: '< 100 mg/dL',
    targetLdlNum: 100,
    targetNonHdl: 'ไม่ได้กำหนดไว้ในแนวทางไทย 2024 (N/A)',
    targetNonHdlEn: 'Not specified in Thai CPG 2024 (N/A)',
    reductionNeeded: 'ลด LDL ลงอย่างน้อย 50% จากระดับเริ่มต้น (FH: เป้าหมาย < 70)',
    reductionNeededEn: 'Reduce LDL-C by ≥ 50% from baseline (FH: target < 70)',
    description: 'LDL-C ≥ 190 mg/dL โดยไม่มี ASCVD ควรสงสัย FH และตรวจคัดกรองบุคคลในครอบครัว',
    descriptionEn: 'LDL-C ≥ 190 mg/dL without ASCVD; suspect FH and consider family cascade screening.',
    treatment: 'เริ่ม Statin ระดับ Moderate ขึ้นไป (มักต้อง High-intensity) และเพิ่ม Ezetimibe หากไม่ถึงเป้าหมาย',
    treatmentEn: 'Start at least a moderate-intensity statin (often high-intensity); add ezetimibe if not at target.'
  },
  moderate: {
    id: 'moderate',
    nameTh: 'Thai CV Risk ≥ 10% / CKD / เบาหวานปัจจัยเสี่ยง 0-1',
    nameEn: 'Thai CV Risk ≥ 10% / CKD / DM with 0-1 risk factors',
    badgeColor: 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 border border-amber-200 dark:border-amber-900',
    targetLdl: '< 100 mg/dL',
    targetLdlEn: '< 100 mg/dL',
    targetLdlNum: 100,
    targetNonHdl: 'ไม่ได้กำหนดไว้ในแนวทางไทย 2024 (N/A)',
    targetNonHdlEn: 'Not specified in Thai CPG 2024 (N/A)',
    reductionNeeded: 'ลด LDL ลงอย่างน้อย 30% จากระดับเริ่มต้น',
    reductionNeededEn: 'Reduce LDL-C by ≥ 30% from baseline',
    description: 'Thai CV Risk Score ≥ 10%, เบาหวานอายุ ≥ 40 ปี ที่มีปัจจัยเสี่ยง 0-1 ข้อ หรือ CKD ระยะ 3a-5 (ไม่ฟอกไต) อายุ ≥ 50 ปี และ LDL ≥ 100',
    descriptionEn: 'Thai CV Risk Score ≥ 10%, diabetes age ≥ 40 with 0-1 risk factors, or CKD stage 3a-5 (non-dialysis) age ≥ 50 with LDL-C ≥ 100.',
    treatment: 'ปรับพฤติกรรมชีวิต (TLC) ร่วมกับ Low-to-moderate intensity Statin',
    treatmentEn: 'Therapeutic lifestyle changes plus low-to-moderate intensity statin.'
  },
  low: {
    id: 'low',
    nameTh: 'Low Risk (Thai CV Risk < 10%)',
    nameEn: 'Low Risk (Thai CV Risk < 10%)',
    badgeColor: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-900',
    targetLdl: '< 100 mg/dL (เฉพาะเมื่อมีปัจจัยเสริมความเสี่ยง)',
    targetLdlEn: '< 100 mg/dL (only with a risk enhancer)',
    targetLdlNum: 100,
    targetNonHdl: 'ไม่ได้กำหนดไว้ในแนวทางไทย 2024 (N/A)',
    targetNonHdlEn: 'Not specified in Thai CPG 2024 (N/A)',
    reductionNeeded: 'ปรับพฤติกรรมชีวิต; ให้ Statin ได้เฉพาะเมื่อมี subclinical atherosclerosis, ประวัติครอบครัวโรคหัวใจก่อนวัย หรือภาวะอักเสบเรื้อรัง (ลด LDL ≥ 30%, IIb B)',
    reductionNeededEn: 'Lifestyle modification; a statin may be used only with subclinical atherosclerosis, family history of premature CVD or chronic inflammation (≥ 30% lowering, IIb B)',
    description: 'Thai CV Risk < 10% ไม่มีโรคร่วมสำคัญ',
    descriptionEn: 'Thai CV Risk < 10% without major comorbidity.',
    treatment: 'เน้นปรับพฤติกรรม (TLC) และออกกำลังกาย; พิจารณา Statin (Class IIb) หากมี subclinical atherosclerosis หรือ risk enhancers',
    treatmentEn: 'Focus on lifestyle changes and exercise; a statin may be considered (Class IIb) with subclinical atherosclerosis or risk enhancers.'
  }
};

const INITIAL_GUIDE_STEPS = [
  {
    step: 1,
    titleTh: "คัดกรองภาวะเร่งด่วนและปัจจัยเสี่ยงพิเศษ (Emergency & Red Flags)",
    titleEn: "Step 1: Emergency & Red Flags",
    description: "ตรวจสอบว่าผู้ป่วยมีภาวะฉุกเฉินหรือความผิดปกติของไขมันที่ต้องได้รับการจัดการจำเพาะหรือไม่",
    items: [
      {
        id: 'ascvd',
        question: 'มีประวัติ Established ASCVD (ACS, สโตรก, หลอดเลือดหัวใจ/สมอง/แขนขาตีบ)?',
        action: 'จัดอยู่ในกลุ่ม Secondary Prevention ทันที -> เริ่ม High-Intensity Statin โดยไม่ต้องคำนวณคะแนนความเสี่ยง เป้าหมาย LDL < 70 mg/dL (ACS หรือทำได้: < 55) และลด ≥ 50%'
      },
      {
        id: 'severe_tg',
        question: 'ระดับ Triglyceride ในเลือดสูงวิกฤต (TG ≥ 500 mg/dL)?',
        action: '⚠️ เร่งด่วน: ความเสี่ยงหลักคือ ตับอ่อนอักเสบเฉียบพลัน (Acute Pancreatitis) -> ต้องเริ่ม Fenofibrate 160-200 mg/day ควบคู่กับการงดอาหารมัน แป้ง น้ำตาล แอลกอฮอล์ทันที เมื่อ TG ลดลงต่ำกว่า 500 จึงพิจารณาปรับรักษา LDL-C ต่อ'
      },
      {
        id: 'severe_ldl',
        question: 'ระดับ LDL เริ่มต้นสูงมากเดี่ยวๆ (LDL-C ≥ 190 mg/dL)?',
        action: 'สงสัยภาวะ Familial Hypercholesterolemia (FH) -> เริ่ม Statin ระดับ Moderate-High เป้าหมาย LDL < 100 mg/dL (FH < 70) และลด ≥ 50% เพิ่ม Ezetimibe หากไม่ถึงเป้า และตรวจคัดกรองบุคคลในครอบครัว (Cascade Screening)'
      }
    ]
  },
  {
    step: 2,
    titleTh: "ประเมินความเสี่ยงและกำหนดระดับเป้าหมาย LDL-C (Target Setting)",
    titleEn: "Step 2: Risk Stratification & Targets",
    description: "คำนวณ Thai CV Risk Score 10 ปี หรือใช้เกณฑ์ทางคลินิกเพื่อกำหนดเป้าหมาย",
    summary: [
      { risk: 'Established ASCVD (ACS / CCS)', ldl: '< 70 mg/dL (ACS หรือทำได้: < 55), ลด ≥ 50%', nonHdl: 'N/A', statin: 'High Intensity Statin (+ Ezetimibe / PCSK9i)' },
      { risk: 'High Risk (DM ≥ 2 RF / FH)', ldl: '< 70 mg/dL (ลด ≥ 50%)', nonHdl: 'N/A', statin: 'High or Moderate Intensity Statin' },
      { risk: 'LDL-C ≥ 190', ldl: '< 100 mg/dL (ลด ≥ 50%)', nonHdl: 'N/A', statin: 'Moderate-High Intensity Statin' },
      { risk: 'Thai CV Risk ≥ 10% / CKD / DM 0-1 RF', ldl: '< 100 mg/dL (ลด ≥ 30%)', nonHdl: 'N/A', statin: 'Low-Moderate Intensity Statin' },
      { risk: 'Low Risk (< 10%)', ldl: '< 100 mg/dL (เมื่อมีปัจจัยเสริมความเสี่ยง)', nonHdl: 'N/A', statin: 'Lifestyle Modification (TLC)' }
    ]
  },
  {
    step: 3,
    titleTh: "เลือกชนิดและขนาดยาเริ่มต้นตามสิทธิ์และข้อจำกัดของผู้ป่วย",
    titleEn: "Step 3: Statin Selection & Dosing",
    description: "เลือก Statin ตามระดับการลด LDL ที่ต้องการและคำนึงถึงบัญชียาหลักแห่งชาติ (NLEM)",
    recommendations: [
      {
        situation: 'ต้องการลด LDL ≥ 50% (High Intensity)',
        drugs: ['Atorvastatin 40 - 80 mg/day (NLEM บัญชี ก เฉพาะเม็ด 40 mg ตามเงื่อนไข)', 'Rosuvastatin 20 mg/day (ยานอกบัญชียาหลักฯ 2569)', 'Atorvastatin 20 mg + Ezetimibe 10 mg (Combo)']
      },
      {
        situation: 'ต้องการลด LDL 30 - 49% (Moderate Intensity)',
        drugs: ['Simvastatin 20 - 40 mg/day (NLEM บัญชี ก - First-line ในสิทธิบัตรทอง)', 'Atorvastatin 10 - 20 mg/day', 'Rosuvastatin 5 - 10 mg/day']
      },
      {
        situation: 'ผู้ป่วยโรคไตเรื้อรังรุนแรง (eGFR < 30 หรือฟอกไต)',
        drugs: ['Atorvastatin 10 - 40 mg/day (ปลอดภัย ไม่ต้องปรับลดขนาด)', 'หลีกเลี่ยง Fenofibrate ใน eGFR < 30', 'ห้ามใช้ Gemfibrozil เด็ดขาด']
      },
      {
        situation: 'ผู้ติดเชื้อ HIV ที่ได้รับยาต้านไวรัสกลุ่ม Protease Inhibitors',
        drugs: ['Pravastatin 20 - 40 mg/day (ยานอกบัญชียาหลักฯ 2569 - ไม่ผ่าน CYP3A4)', 'Rosuvastatin 5 - 10 mg/day']
      }
    ]
  }
];

const FOLLOWUP_GUIDE = {
  timeline: [
    {
      period: 'ก่อนเริ่มยา',
      title: 'การตรวจพื้นฐาน (Baseline)',
      tasks: [
        'Lipid Profile พื้นฐาน',
        'AST / ALT เพื่อแยกตับอักเสบรุนแรง (RCPT 2024)'
      ]
    },
    {
      period: '4 - 12 สัปดาห์หลังเริ่มยา หรือปรับขนาดยา',
      title: 'ประเมินประสิทธิภาพและความปลอดภัยระยะแรก',
      tasks: [
        'ตรวจซ้ำ Lipid Panel: คำนวณร้อยละการลดลงของ LDL-C จาก baseline และดูว่าถึง Target Goal หรือไม่',
        'ซักประวัติอาการไม่พึงประสงค์: ปวดเมื่อยกล้ามเนื้อ (Myalgia), อ่อนเพลีย, ปัสสาวะสีเข้ม',
        'ตรวจ LFT (ALT): หากมีอาการผิดปกติทางเดินอาหาร ปวดใต้ชายโครงขวา หรือตาเหลือง',
        'ตรวจ CK: เฉพาะเมื่อผู้ป่วยมีอาการปวดกล้ามเนื้อ หรืออ่อนแรงผิดปกติ'
      ]
    },
    {
      period: 'ทุก 3 - 12 เดือน (เมื่อถึงเป้าหมายแล้ว)',
      title: 'การติดตามระยะยาวและการคงสภาพยา',
      tasks: [
        'ตรวจติดตาม Lipid Panel ทุก 3-12 เดือน (RCPT 2024)',
        'ประเมินความสม่ำเสมอในการรับประทานยา (Adherence)',
        'ประเมินวิถีชีวิต: การคุมอาหาร การออกกำลังกาย และการสูบบุหรี่'
      ]
    }
  ],
  notAtGoal: {
    title: 'กรณีระดับ LDL-C ยังไม่ถึงเป้าหมาย (Treatment Escalation)',
    ruleOf6: 'กฎ 6% (Rule of 6%): การเพิ่มขนาดยา Statin ขึ้นเท่าตัว (เช่น จาก 20 เป็น 40 หรือ 40 เป็น 80 mg) จะช่วยลด LDL ได้เพิ่มขึ้นเพียง ~6% เท่านั้น แต่เพิ่มความเสี่ยงต่อผลข้างเคียง',
    steps: [
      {
        step: 1,
        title: 'ตรวจเช็คความสม่ำเสมอ (Adherence) และพฤติกรรม',
        desc: 'คนไข้ลืมทานยาหรือไม่? ปรับพฤติกรรมอาหารมันและของทอดจริงจังหรือไม่?'
      },
      {
        step: 2,
        title: 'เพิ่มยา Ezetimibe 10 mg/day (NLEM บัญชี ค)',
        desc: 'การเสริม Ezetimibe เข้าไป จะช่วยลด LDL เพิ่มได้อีก ~25% ทันที โดยไม่เพิ่มความเสี่ยงปวดกล้ามเนื้อ ถือเป็นวิธีที่คุ้มค่าและมีประสิทธิภาพสูงสุด'
      },
      {
        step: 3,
        title: 'พิจารณา Bempedoic Acid 180 mg หรือฉีด PCSK9 Inhibitor',
        desc: 'PCSK9 inhibitor: ASCVD ที่ LDL-C ≥ 70 mg/dL ทั้งที่ได้ Statin + Ezetimibe (I, A) หรือ FH ที่ LDL-C ≥ 100 (IIa, A); Bempedoic acid + Ezetimibe เมื่อทน Statin ไม่ได้ (IIb, B)'
      }
    ]
  },
  sams: {
    title: 'แนวทางจัดการอาการปวดกล้ามเนื้อจาก Statin (SAMS Protocol)',
    definition: 'Statin-Associated Muscle Symptoms (SAMS) พบอาการปวดกล้ามเนื้อได้ประมาณ 10-15% (แนวทางไทย 2567) มักเป็นแบบ bilateral กล้ามเนื้อมัดใหญ่ (ต้นขา น่อง แขน) เกิดขึ้นภายใน 4-12 สัปดาห์หลังเริ่มยา',
    steps: [
      {
        name: '1. ประเมินระดับความรุนแรงและตรวจวัด Creatine Kinase (CK)',
        details: [
          'CK < 4x ULN ไม่มีอาการรุนแรง: สามารถประเมินต่อได้',
          'CK 4x - 10x ULN: หยุดยาชั่วคราว ติดตาม CK จนกว่าจะปกติ',
          'CK > 10x ULN หรือปัสสาวะสีโค้ก: สงสัย Rhabdomyolysis -> หยุดยาทันที ให้ IV hydration ตรวจค่าไตและการทำงานของกล้ามเนื้อฉุกเฉิน'
        ]
      },
      {
        name: '2. ระยะหยุดพักยา (Washout Period 2 - 4 สัปดาห์)',
        details: 'หยุด Statin นาน 2-4 สัปดาห์จนกว่าอาการปวดเมื่อยจะหายสนิท เพื่อยืนยันว่าอาการเกิดจากยาจริงหรือไม่ (หาก CK > 4-5x ULN ให้หยุดจนกว่า CK จะกลับเป็นปกติ ซึ่งอาจนานกว่า 4 สัปดาห์)'
      },
      {
        name: '3. กลยุทธ์การเริ่มยากลับใหม่ (Rechallenge Strategy)',
        details: [
          'แนวทางไทย 2567: ลองกลับไปใช้ statin ชนิดเดิม ขนาดเดิมหรือลดลงก่อน หากอาการหรือ CK กลับมาผิดปกติอีก แสดงว่าน่าจะเกิดจาก statin',
          'เปลี่ยนชนิด Statin: เปลี่ยนจาก Lipophilic (Simvastatin, Atorvastatin) เป็น Hydrophilic (Rosuvastatin หรือ Pravastatin)',
          'ใช้ยาขนาดต่ำ หรือเว้นวัน (Alternate-Day Dosing): เช่น Rosuvastatin 5-10 mg สัปดาห์ละ 2-3 ครั้ง (เนื่องจากมี half-life ยาว 19 ชม.)',
          'ใช้ Pitavastatin 1-2 mg/day หรือ Pravastatin 20-40 mg/day',
          'หากทน Statin ไม่ได้เลย (Complete Intolerance): ให้ใช้ Ezetimibe 10 mg/day ร่วมกับ Bempedoic Acid 180 mg/day หรือ PCSK9i'
        ]
      }
    ]
  },
  liverSafety: {
    title: 'ความปลอดภัยต่อตับและเกณฑ์การหยุดยา',
    criteria: [
      'AST/ALT เพิ่มขึ้นเล็กน้อย (< 3x ULN): ไม่เป็นอันตรายต่อตับ (Benign Transaminitis) ให้ยาต่อได้และนัดตรวจซ้ำใน 4-8 สัปดาห์',
      'AST/ALT สูงเกิน 3x ของค่าปกติสูงสุด (ULN) ติดต่อกัน 2 ครั้ง: ให้หยุดยา Statin หรือลดขนาดยาลงครึ่งหนึ่ง หาสาเหตุอื่นร่วม (เช่น แอลกอฮอล์ ไวรัสตับอักเสบ ไขมันพอกตับ ยาสมุนไพร) เมื่อค่าตับกลับมาปกติ จึงค่อยพิจารณาเริ่มยาตัวอื่นขนาดต่ำ'
    ]
  }
};



const FOLLOWUP_GUIDE_EN = {
  timeline: [
    {
      period: 'Before starting',
      title: 'Baseline tests',
      tasks: [
        'Baseline lipid panel',
        'AST / ALT to exclude severe hepatitis (RCPT 2024)'
      ]
    },
    {
      period: '4 - 12 weeks after initiation or dose escalation',
      title: 'Initial Efficacy & Safety Evaluation',
      tasks: [
        'Repeat Lipid Panel: Calculate percentage LDL-C reduction from baseline and verify if Target Goal is achieved',
        'Assess adverse symptoms: Muscle aches/weakness (Myalgia), fatigue, dark/tea-colored urine',
        'Liver Function Test (ALT): If patient develops abdominal discomfort, RUQ pain, or jaundice',
        'Serum Creatine Kinase (CK): Only indicated if patient reports muscle symptoms or unexplained weakness'
      ]
    },
    {
      period: 'Every 3 - 12 months (Once at target goal)',
      title: 'Long-term Maintenance & Monitoring',
      tasks: [
        'Lipid Panel every 3-12 months (RCPT 2024)',
        'Evaluate medication adherence',
        'Reinforce therapeutic lifestyle changes: diet, exercise, and smoking cessation'
      ]
    }
  ],
  notAtGoal: {
    title: 'When LDL-C Goal is Not Achieved (Treatment Escalation)',
    ruleOf6: 'Rule of 6%: Doubling the statin dose (e.g. 20 to 40 mg, or 40 to 80 mg) yields only an additional ~6% LDL reduction while increasing adverse effect risk.',
    steps: [
      {
        step: 1,
        title: 'Assess Medication Adherence and Lifestyle',
        desc: 'Check adherence barriers: missed doses, drug affordability, or high saturated fat/trans fat intake.'
      },
      {
        step: 2,
        title: 'Add Ezetimibe 10 mg/day (Thailand NLEM Category C)',
        desc: 'Adding Ezetimibe provides an immediate incremental LDL reduction of about 25% without increasing myopathy risk; highest efficacy and cost-effective add-on.'
      },
      {
        step: 3,
        title: 'Consider Bempedoic Acid 180 mg or PCSK9 Inhibitor',
        desc: 'PCSK9 inhibitor: ASCVD with LDL-C ≥ 70 mg/dL on statin + ezetimibe (I, A) or FH with LDL-C ≥ 100 (IIa, A); bempedoic acid + ezetimibe when statins are not tolerated (IIb, B).'
      }
    ]
  },
  sams: {
    title: 'Statin-Associated Muscle Symptoms (SAMS Protocol)',
    definition: 'Statin-Associated Muscle Symptoms (SAMS) are reported by about 10-15% of patients (Thai CPG 2567), typically bilateral large proximal muscle groups (thighs, calves, upper arms), developing within 4-12 weeks of starting therapy.',
    steps: [
      {
        name: '1. Severity Assessment & Creatine Kinase (CK) Measurement',
        details: [
          'CK < 4x ULN without severe symptoms: Reassurance and proceed with clinical monitoring',
          'CK 4x - 10x ULN: Temporarily withhold statin and monitor CK until normalized',
          'CK > 10x ULN or dark urine: Suspect Rhabdomyolysis -> Immediately stop statin, aggressive IV hydration, check renal function emergently'
        ]
      },
      {
        name: '2. Statin Washout Period (2 - 4 Weeks)',
        details: 'Discontinue statin for 2-4 weeks until muscle symptoms completely resolve to confirm causality (if CK > 4-5x ULN, stay off until CK normalises, which may take longer than 4 weeks).'
      },
      {
        name: '3. Statin Rechallenge & Alternative Strategy',
        details: [
          'Thai CPG 2567: first retry the same statin at the same or a lower dose; if symptoms or CK rise again, the statin is the likely cause',
          'Switch statin type: Transition from Lipophilic (Simvastatin, Atorvastatin) to Hydrophilic (Rosuvastatin or Pravastatin)',
          'Low-dose or Alternate-Day Dosing: e.g. Rosuvastatin 5-10 mg 2-3 times weekly (due to long 19-hr half-life)',
          'Trial Pitavastatin 1-2 mg/day or Pravastatin 20-40 mg/day',
          'Complete Statin Intolerance: Initiate Ezetimibe 10 mg/day ± Bempedoic Acid 180 mg/day or PCSK9 inhibitor'
        ]
      }
    ]
  },
  liverSafety: {
    title: 'Hepatic Safety & Discontinuation Thresholds',
    criteria: [
      'Mild AST/ALT elevation (< 3x ULN): Benign transaminitis without hepatic injury; continue current regimen and recheck in 4-8 weeks',
      'AST/ALT > 3x ULN on 2 consecutive tests: Withhold statin or halve dose; investigate alternative causes (alcohol, viral hepatitis, NAFLD/NASH, herbal supplements); reinitiate low dose once transaminases normalize'
    ]
  }
};

const DLD_REFERENCES = [
  {
    id: 1,
    title: 'แนวทางเวชปฏิบัติการรักษาภาวะไขมันในเลือดผิดปกติเพื่อป้องกันโรคหัวใจและหลอดเลือด พ.ศ. 2559 / ฉบับปรับปรุง 2567',
    authors: 'สมาคมหลอดเลือดแดงแห่งประเทศไทย (Thai Atherosclerosis Society: TAS) ร่วมกับ ราชวิทยาลัยอายุรแพทย์แห่งประเทศไทย',
    year: '2024',
    linkText: 'RCPT CPG 2024 (Asian Biomedicine)',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11650434/',
    note: 'แนวทางหลักสำหรับการดูแลรักษาภาวะไขมันผิดปกติในผู้ป่วยไทย เกณฑ์การจัดกลุ่มความเสี่ยง และเป้าหมาย LDL-C'
  },
  {
    id: 2,
    title: 'โครงการศึกษาประเมินความเสี่ยงต่อการเกิดโรคหัวใจและหลอดเลือดในคนไทย (Thai CV Risk Score / EGAT Study)',
    authors: 'คณะแพทยศาสตร์โรงพยาบาลรามาธิบดี มหาวิทยาลัยมหิดล ร่วมกับ กระทรวงสาธารณสุข',
    year: '2014 - ปัจจุบัน',
    linkText: 'Rama Thai CV Risk Calculator',
    url: 'https://www.rama.mahidol.ac.th/cardio_vascular_risk/thai_cv_risk_score/',
    note: 'แบบประเมินความเสี่ยงต่อการเกิดโรคหัวใจและหลอดเลือดในระยะเวลา 10 ปี สำหรับประชากรไทย โดยใช้ค่า Total Cholesterol หรือสัดส่วนรอบเอวต่อส่วนสูง'
  },
  {
    id: 3,
    title: 'บัญชียาหลักแห่งชาติ พ.ศ. 2569 (ประกาศ 12 ก.พ. 2569)',
    authors: 'คณะกรรมการพัฒนาระบบยาแห่งชาติ ประเทศไทย',
    year: '2569',
    linkText: 'NLEM 2569 (ndp.fda.moph.go.th)',
    url: 'https://ndp.fda.moph.go.th/nlem/69-1',
    note: 'เกณฑ์การเบิกจ่ายยาในระบบประกันสุขภาพถ้วนหน้า สิทธิประกันสังคม และสิทธิข้าราชการ (หมวด 2.12: Simvastatin, Gemfibrozil, Cholestyramine, Atorvastatin 40 mg บัญชี ก; Fenofibrate, Ezetimibe บัญชี ค; Rosuvastatin, Pravastatin ไม่อยู่ในบัญชี)'
  },
  {
    id: 4,
    title: '2019 ESC/EAS Guidelines for the management of dyslipidaemias: lipid modification to reduce cardiovascular risk',
    authors: 'Mach F, Baigent C, Catapano AL, Koskinas KC, et al. European Heart Journal (2020) 41, 111–188',
    year: '2020',
    linkText: 'Eur Heart J 2020;41:111-188',
    url: 'https://doi.org/10.1093/eurheartj/ehz455',
    note: 'ต้นแบบการกำหนดเป้าหมาย LDL-C ตามระดับความเสี่ยง: < 55 mg/dL ใน Very-high risk และ < 40 mg/dL ใน Extreme risk'
  },
  {
    id: 5,
    title: '2018 AHA/ACC/AACVPR/AAPA/ABC/ACPM/ADA/AGS/APhA/ASPC/NLA/PCNA Guideline on the Management of Blood Cholesterol',
    authors: 'Grundy SM, Stone NJ, Bailey AL, Beam C, et al. Circulation. 2019;139:e1082–e1143',
    year: '2019',
    linkText: 'Circulation 2019;139:e1082-e1143',
    url: 'https://doi.org/10.1161/CIR.0000000000000625',
    note: 'การจำแนกระดับความแรงของ Statin (High, Moderate, Low Intensity) และคำแนะนำการใช้ Non-statin add-on therapy'
  }
];


// ==========================================
// REGULATORY STATUS & COUNTRY AVAILABILITY (TH, US, UK, EU, JP)
// Style of Bronchodilator & DM Guide apps
// ==========================================
const REG_COUNTRIES = ['th', 'us', 'uk', 'eu', 'jp'];

const REG_SOURCE = {
  th: { code: 'TH', name: 'Thailand', nameTh: 'ไทย (อย.)', org: 'Thai FDA', orgTh: 'สำนักงานคณะกรรมการอาหารและยา (อย.)', url: 'https://pertento.fda.moph.go.th/FDA_SEARCH_DRUG/SEARCH_DRUG/FRM_SEARCH_DRUG.aspx' },
  us: { code: 'US', name: 'United States', nameTh: 'สหรัฐฯ (US FDA)', org: 'US FDA', orgTh: 'US FDA Drugs@FDA', url: 'https://www.accessdata.fda.gov/scripts/cder/daf/' },
  uk: { code: 'UK', name: 'United Kingdom', nameTh: 'สหราชอาณาจักร (MHRA)', org: 'MHRA / NHS', orgTh: 'NHS dm+d / MHRA (สหราชอาณาจักร)', url: 'https://dmd-browser.nhsbsa.nhs.uk/' },
  eu: { code: 'EU', name: 'European Union', nameTh: 'สหภาพยุโรป (EMA)', org: 'EMA', orgTh: 'European Medicines Agency (EMA)', url: 'https://www.ema.europa.eu/en/medicines' },
  jp: { code: 'JP', name: 'Japan', nameTh: 'ญี่ปุ่น (PMDA)', org: 'PMDA', orgTh: 'PMDA ญี่ปุ่น (Pharmaceuticals and Medical Devices Agency)', url: 'https://www.pmda.go.jp/PmdaSearch/iyakuSearch/' }
};

const COUNTRY_COLORS = {
  th: { on: 'bg-emerald-600 text-white shadow-xs', off: 'text-emerald-700 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-950/40', chip: 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300' },
  us: { on: 'bg-blue-600 text-white shadow-xs', off: 'text-blue-700 dark:text-blue-300 hover:bg-blue-50 dark:hover:bg-blue-950/40', chip: 'border-blue-300 bg-blue-50 text-blue-800 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-300' },
  uk: { on: 'bg-rose-600 text-white shadow-xs', off: 'text-rose-700 dark:text-rose-300 hover:bg-rose-50 dark:hover:bg-rose-950/40', chip: 'border-rose-300 bg-rose-50 text-rose-800 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-300' },
  eu: { on: 'bg-amber-500 text-white shadow-xs', off: 'text-amber-700 dark:text-amber-300 hover:bg-amber-50 dark:hover:bg-amber-950/40', chip: 'border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-300' },
  jp: { on: 'bg-violet-600 text-white shadow-xs', off: 'text-violet-700 dark:text-violet-300 hover:bg-violet-50 dark:hover:bg-violet-950/40', chip: 'border-violet-300 bg-violet-50 text-violet-800 dark:border-violet-800 dark:bg-violet-950/60 dark:text-violet-300' },
};

// Licence holders, read 21 Dec 2026. TH: Thai FDA register (holder of the main brand). US: Drugs@FDA sponsor.
// EU: European Commission Union Register (centrally authorised, checked against EMA EPAR pages); "IE:" = Irish HPRA holder of a nationally authorised product; "FR:" = holder in the French public medicines database. UK: emc or MHRA SmPC section 7. JP: package insert
// listing on KEGG MEDICUS. A missing entry shows as N/A: it was not read, not assumed.
const DLD_HOLDERS = {
  "atorvastatin": {
    "th": {
      "th": "บริษัท เวียร์ทริศ (ประเทศไทย) จำกัด",
      "en": "Viatris (Thailand)"
    },
    "us": "Upjohn",
    "uk": "Viatris Products Limited",
    "jp": "Viatris Pharmaceuticals Japan (ヴィアトリス製薬)",
    "eu": "IE: Viatris Healthcare Limited"
  },
  "rosuvastatin": {
    "th": {
      "th": "บริษัท แอสตร้าเซนเนก้า (ประเทศไทย) จำกัด",
      "en": "AstraZeneca (Thailand)"
    },
    "us": "AstraZeneca",
    "uk": "AstraZeneca UK Limited",
    "jp": "AstraZeneca K.K. (アストラゼネカ)",
    "eu": "IE: Grunenthal Pharma Limited"
  },
  "simvastatin": {
    "th": {
      "th": "บริษัท ออร์กานอน (ประเทศไทย) จำกัด",
      "en": "Organon (Thailand)"
    },
    "us": "Organon",
    "uk": "Organon Pharma (UK) Limited",
    "jp": "Organon K.K. (オルガノン)",
    "eu": "IE: Organon Pharma (Ireland) Limited"
  },
  "pitavastatin": {
    "th": {
      "th": "บริษัท ไบโอแลป จำกัด; บริษัท ไบโอฟาร์ม เคมิคัลส์ จำกัด",
      "en": "Biolab; Biopharm Chemicals"
    },
    "us": "Kowa Co",
    "jp": "Kowa (興和)",
    "eu": "IE: Kowa Pharmaceutical Europe GmbH",
    "uk": "Kowa Pharmaceutical Europe Co. Ltd"
  },
  "pravastatin": {
    "th": {
      "th": "บริษัท ไดอิจิ ซังเคียว (ประเทศไทย) จำกัด",
      "en": "Daiichi Sankyo (Thailand)"
    },
    "us": "Bristol Myers Squibb",
    "jp": "Daiichi Sankyo (第一三共)",
    "uk": {
      "th": "ยาสามัญหลายบริษัท (ทะเบียน Lipostat ถูกยกเลิกแล้ว)",
      "en": "Several generic makers (the Lipostat licence is cancelled)"
    },
    "eu": "FR: Sanofi Winthrop Industrie (Vasten, repealed 2024)"
  },
  "fluvastatin": {
    "th": {
      "th": "บริษัท โนวาร์ตีส (ประเทศไทย) จำกัด",
      "en": "Novartis (Thailand)"
    },
    "us": "Novartis",
    "jp": "Sun Pharma Japan (サンファーマ)",
    "eu": "IE: Ethyx Pharmaceuticals",
    "uk": "Novartis Ireland Limited"
  },
  "ezetimibe": {
    "th": {
      "th": "บริษัท ออร์กานอน (ประเทศไทย) จำกัด",
      "en": "Organon (Thailand)"
    },
    "us": "Organon",
    "jp": "Organon K.K. (オルガノン)",
    "eu": "IE: Organon Pharma (Ireland) Limited",
    "uk": "Organon Pharma (UK) Limited"
  },
  "atorva_eze": {
    "th": {
      "th": "บริษัท ออร์กานอน (ประเทศไทย) จำกัด",
      "en": "Organon (Thailand)"
    },
    "us": "Organon",
    "jp": "Organon K.K. (オルガノン)",
    "eu": "IE: Organon Pharma (Ireland) Limited",
    "uk": "Organon Pharma (UK) Limited"
  },
  "rosuva_eze": {
    "th": {
      "th": "บริษัท แซนดอส (ประเทศไทย) จำกัด",
      "en": "Sandoz (Thailand)"
    },
    "us": "Althera Pharms",
    "jp": "Organon K.K. (オルガノン)",
    "eu": "FR: Sanofi Winthrop Industrie (Suvreza)"
  },
  "fenofibrate": {
    "th": {
      "th": "บริษัท แอ๊บบอต ลาบอแรตอรีส จำกัด",
      "en": "Abbott Laboratories (Thailand)"
    },
    "us": "AbbVie",
    "eu": "IE: Viatris Healthcare Limited",
    "uk": "Viatris Products Limited",
    "jp": "Viatris (ヴィアトリス製薬, Tricor); ASKA (あすか製薬, Lipidil)"
  },
  "pemafibrate": {
    "th": {
      "th": "Kowa (Thailand)",
      "en": "Kowa (Thailand)"
    },
    "jp": "Kowa (興和)"
  },
  "gemfibrozil": {
    "th": {
      "th": "บริษัท โอลิค (ประเทศไทย) จำกัด; บริษัท ไฟเซอร์ (ประเทศไทย) จำกัด",
      "en": "Olic (Thailand); Pfizer (Thailand)"
    },
    "us": "Pfizer Pharms",
    "eu": "IE: Pfizer Healthcare Ireland Unlimited Company",
    "uk": "Pfizer Limited"
  },
  "evolocumab": {
    "th": {
      "th": "บริษัท แอมเจน (ประเทศไทย) จำกัด",
      "en": "Amgen (Thailand)"
    },
    "us": "Amgen Inc",
    "eu": "Amgen Europe B.V.",
    "jp": "Amgen K.K. (アムジェン)",
    "uk": "Amgen Limited"
  },
  "alirocumab": {
    "th": {
      "th": "บริษัท ซาโนฟี่-อเวนตีส (ประเทศไทย) จำกัด",
      "en": "Sanofi-Aventis (Thailand)"
    },
    "us": "Regeneron Pharmaceuticals",
    "eu": "Sanofi Winthrop Industrie",
    "uk": "Aventis Pharma Limited (Sanofi)"
  },
  "inclisiran": {
    "th": {
      "th": "บริษัท โนวาร์ตีส (ประเทศไทย) จำกัด",
      "en": "Novartis (Thailand)"
    },
    "us": "Novartis",
    "eu": "Novartis Europharm Limited",
    "jp": "Novartis Pharma K.K. (ノバルティスファーマ)",
    "uk": "Novartis Pharmaceuticals UK Limited"
  },
  "bempedoic": {
    "th": {
      "th": "บริษัท ไดอิจิ ซังเคียว (ประเทศไทย) จำกัด",
      "en": "Daiichi Sankyo (Thailand)"
    },
    "us": "Esperion Therapeutics",
    "eu": "Daiichi Sankyo Europe GmbH",
    "jp": "Otsuka Pharmaceutical (大塚製薬)",
    "uk": "Daiichi Sankyo UK Ltd"
  },
  "icosapent": {
    "th": {
      "th": "บริษัท ไทยเมจิฟาร์มาซิวติคัล จำกัด",
      "en": "Thai Meiji Pharmaceutical"
    },
    "us": "Amarin Pharms",
    "eu": "Recordati Industria Chimica e Farmaceutica S.p.A.",
    "jp": "Mochida Pharmaceutical (持田製薬)",
    "uk": "Recordati Industria Chimica e Farmaceutica S.p.A."
  },
  "cholestyramine": {
    "th": {
      "th": "บริษัท โอลิค (ประเทศไทย) จำกัด; บริษัท บริสตอล-ไมเยอร์ส สควิบบ์ ฟาร์มา (ประเทศไทย) จำกัด",
      "en": "Olic (Thailand); Bristol-Myers Squibb (Thailand)"
    },
    "us": "Bristol Myers",
    "jp": "Sanofi K.K. (サノフィ)",
    "eu": "IE: CHEPLAPHARM Arzneimittel GmbH",
    "uk": "Neon Healthcare Limited"
  },
  "simva_eze": {
    "th": {
      "th": "บริษัท ออร์กานอน (ประเทศไทย) จำกัด",
      "en": "Organon (Thailand)"
    },
    "us": "Organon",
    "eu": "IE: Organon Pharma (Ireland) Limited",
    "uk": "Organon Pharma (UK) Limited"
  },
  "bempedoic_eze": {
    "th": {
      "th": "บริษัท ไดอิจิ ซังเคียว (ประเทศไทย) จำกัด",
      "en": "Daiichi Sankyo (Thailand)"
    },
    "us": "Esperion Therapeutics",
    "eu": "Daiichi Sankyo Europe GmbH",
    "uk": "Daiichi Sankyo UK Ltd"
  },
  "omega3_ee": {
    "th": {
      "th": "บริษัท แอ๊บบอต ลาบอแรตอรีส จำกัด",
      "en": "Abbott Laboratories (Thailand)"
    },
    "us": "Waylis Therapeutics",
    "jp": "Takeda Pharmaceutical (武田薬品工業)",
    "eu": "IE: BASF AS",
    "uk": "BASF AS"
  },
  "bezafibrate": {
    "th": {
      "th": "บริษัท สีลมการแพทย์ จำกัด",
      "en": "Silom Medical"
    },
    "jp": "Kissei Pharmaceutical (キッセイ薬品工業)",
    "uk": {
      "th": "พบเฉพาะยานำเข้าคู่ขนาน (parallel import) บน MHRA",
      "en": "Only parallel-imported packs found on MHRA"
    },
    "eu": "FR: Arrow Génériques (Befizal)"
  },
  "colesevelam": {
    "us": "Cosette",
    "eu": "CHEPLAPHARM Arzneimittel GmbH",
    "uk": "Neon Healthcare Ltd"
  },
  "lovastatin": {
    "us": "Merck"
  },
  "cerivastatin": {
    "th": {
      "th": "บริษัท ไบเออร์ไทย จำกัด",
      "en": "Bayer Thai"
    },
    "us": "Bayer Pharms"
  },
  "niacin_er": {
    "th": {
      "th": "บริษัท เมอร์ค จำกัด; บริษัท แอ๊บบอต ลาบอแรตอรีส จำกัด",
      "en": "Merck (Thailand); Abbott Laboratories (Thailand)"
    },
    "us": "AbbVie",
    "eu": "Merck Sharp & Dohme (Tredaptive, withdrawn)"
  },
  "evinacumab": {
    "us": "Regeneron Pharmaceuticals",
    "eu": "Ultragenyx Germany GmbH",
    "jp": "Ultragenyx Japan",
    "uk": "Ultragenyx Germany GmbH"
  },
  "lomitapide": {
    "us": "Chiesi",
    "uk": "Chiesi Limited",
    "eu": "Chiesi Farmaceutici S.p.A.",
    "jp": "Recordati Rare Diseases Japan"
  },
  "ciprofibrate": {
    "uk": {
      "th": "พบเฉพาะยานำเข้าคู่ขนาน (parallel import) บน MHRA",
      "en": "Only parallel-imported packs found on MHRA"
    },
    "eu": "FR: Sanofi Winthrop Industrie (Lipanor)"
  }
};

const DLD_REG_STATUS = {
  atorvastatin: {
    th: { s: 'current', p: ['Lipitor', 'Lipostat', 'Xarator', 'Atorvin', 'Atorvastatin Sandoz'], fda: 'ขึ้นทะเบียนแล้ว (อย. Lipitor 1C 72/63 - 75/63)', date: '1998' },
    us: { s: 'current', p: ['Lipitor'], fda: 'FDA Approved (NDA 020702)', date: 'Dec 1996' },
    uk: { s: 'current', p: ['Lipitor', 'Atorvastatin'], fda: 'MHRA Authorized', date: '1997' },
    eu: { s: 'current', p: ['Sortis', 'Tahor', 'Lipitor'], fda: 'EMA MRP Authorized', date: '1997', url: 'https://www.ema.europa.eu/en/medicines' },
    jp: { s: 'current', p: ['Lipitor (リピトール錠)'], fda: 'PMDA Approved', date: 'May 2000' }
  },
  rosuvastatin: {
    th: { s: 'current', p: ['Crestor', 'Rosuvastatin Sandoz'], fda: 'ขึ้นทะเบียนแล้ว (อย. Crestor 1C 32/57, 33/57)', date: '2004' },
    us: { s: 'current', p: ['Crestor', 'Ezallor Sprinkle'], fda: 'FDA Approved (NDA 021366)', date: 'Aug 2003' },
    uk: { s: 'current', p: ['Crestor'], fda: 'MHRA Authorized', date: '2003' },
    eu: { s: 'current', p: ['Crestor'], fda: 'EMA MRP Authorized', date: '2002' },
    jp: { s: 'current', p: ['Crestor (クレストール錠)'], fda: 'PMDA Approved', date: 'Dec 2004' }
  },
  simvastatin: {
    th: { s: 'current', p: ['Zocor', 'Simvastatin GPO', 'Lochol'], fda: 'ขึ้นทะเบียนแล้ว (อย. Zocor 1C 32/55, 34/55, 35/55)', date: '1992' },
    us: { s: 'current', p: ['Zocor', 'Flolipid'], fda: 'FDA Approved (NDA 019766)', date: 'Dec 1991' },
    uk: { s: 'current', p: ['Zocor', 'Simvador'], fda: 'MHRA Authorized', date: '1989' },
    eu: { s: 'current', p: ['Zocor', 'Zocord'], fda: 'EMA Authorized', date: '1988' },
    jp: { s: 'current', p: ['Lipovas (リポバス錠)'], fda: 'PMDA Approved', date: '1991' }
  },
  pitavastatin: {
    th: { s: 'current', p: ['Livalo', 'Livtatin', 'Pitasor'], fda: 'ขึ้นทะเบียนแล้ว (อย. Livalo 1C 53/54 [2 mg], 1C 29/64 [4 mg])', date: '2008' },
    us: { s: 'current', p: ['Livalo', 'Zypitamag'], fda: 'FDA Approved (NDA 022363)', date: 'Aug 2009' },
    uk: { s: 'current', p: ['Livazo'], fda: 'MHRA Authorized', date: '2010' },
    eu: { s: 'current', p: ['Livazo'], fda: 'EMA MRP Authorized', date: '2010' },
    jp: { s: 'current', p: ['Livalo (リバロ錠)'], fda: 'PMDA Approved (Original Kowa)', date: 'Sep 2003' }
  },
  pravastatin: {
    th: { s: 'current', p: ['Mevalotin', 'Pravastatin Sandoz', 'Vogdia'], fda: 'ขึ้นทะเบียนแล้ว (อย. Mevalotin Protect 1C 115/56, 116/56)', date: '1991' },
    us: { s: 'current', p: ['Pravachol'], fda: 'FDA Approved (NDA 019898)', date: 'Oct 1991' },
    uk: { s: 'current', p: ['Pravastatin (generic)'], fda: 'MHRA Authorized', date: '1990' },
    eu: { s: 'current', p: ['Pravachol', 'Mevalotin', 'Elisor'], fda: 'EMA Authorized', date: '1990' },
    jp: { s: 'current', p: ['Mevalotin (メバロチン錠)'], fda: 'PMDA Approved (Original Sankyo)', date: '1989' }
  },
  fluvastatin: {
    th: { s: 'past', p: ['Lescol', 'Lescol XL'], fda: 'ยกเลิกทะเบียนแล้ว (อย. Lescol 1C 205/41, 206/41 ยกเลิก 2546; Lescol XL 1C 126/47 ยกเลิก)', date: '1996' },
    us: { s: 'current', p: ['Lescol', 'Lescol XL'], fda: 'FDA Approved (NDA 020261)', date: 'Dec 1993' },
    uk: { s: 'current', p: ['Lescol', 'Lescol XL'], fda: 'MHRA Authorized', date: '1994' },
    eu: { s: 'current', p: ['Lescol', 'Lescol XL', 'Cranoc'], fda: 'EMA Authorized', date: '1994' },
    jp: { s: 'current', p: ['Lochol (ローコール錠)'], fda: 'PMDA Approved', date: '1998' }
  },
  ezetimibe: {
    th: { s: 'current', p: ['Ezetrol'], fda: 'ขึ้นทะเบียนแล้ว (อย. Ezetrol 1C 24/47)', date: '2004' },
    us: { s: 'current', p: ['Zetia'], fda: 'FDA Approved (NDA 021445)', date: 'Oct 2002' },
    uk: { s: 'current', p: ['Ezetrol'], fda: 'MHRA Authorized', date: '2003' },
    eu: { s: 'current', p: ['Ezetrol'], fda: 'EMA MRP Authorized', date: '2003' },
    jp: { s: 'current', p: ['Zetia (ゼチーア錠)'], fda: 'PMDA Approved', date: 'Apr 2007' }
  },
  atorva_eze: {
    th: { s: 'current', p: ['Atozet'], fda: 'ขึ้นทะเบียนแล้ว (อย. Atozet 2C 8/61, 10/64, 11/64)', date: '2016' },
    us: { s: 'past', p: ['Liptruzet (Withdrawn commercially in US)'], fda: 'FDA Approved 2013 (NDA 200153; Discontinued)', date: 'May 2013' },
    uk: { s: 'current', p: ['Atozet'], fda: 'MHRA Authorized', date: '2014' },
    eu: { s: 'current', p: ['Atozet', 'Zoletorv'], fda: 'EMA Decentralised Authorized', date: '2014' },
    jp: { s: 'current', p: ['Atozet (アトーゼット配合錠)'], fda: 'PMDA Approved', date: 'Sep 2021' }
  },
  rosuva_eze: {
    th: { s: 'current', p: ['Ezuvas', 'Lypstaplus'], fda: 'ขึ้นทะเบียนแล้ว (อย. Ezuvas 2C 2/67, 3/67, 4/67)', date: '2021' },
    us: { s: 'past', p: ['Roszet'], fda: 'FDA Approved (NDA 213072); listed as discontinued in Drugs@FDA (checked 12/2026)', date: 'Mar 2021' },
    uk: { s: 'never', p: [], fda: 'ไม่พบผลิตภัณฑ์สูตรผสมนี้ในฐานข้อมูล MHRA (ตรวจ 21 ธ.ค. 2569)', date: 'None' },
    eu: { s: 'current', p: ['Lipocomb', 'Rosumibe', 'Delipost'], fda: 'EMA MRP Authorized', date: '2014' },
    jp: { s: 'current', p: ['Rosuzet (ロスゼット配合錠)'], fda: 'PMDA Approved', date: 'May 2020' }
  },
  fenofibrate: {
    th: { s: 'current', p: ['Lipanthyl', 'Fenofibrate GPO'], fda: 'ขึ้นทะเบียนแล้ว (อย. Lipanthyl 200 micronized 1C 206/53)', date: '1998' },
    us: { s: 'current', p: ['Tricor', 'Trilipix', 'Antara', 'Fenoglide'], fda: 'FDA Approved (NDA 021656)', date: 'Feb 1998' },
    uk: { s: 'current', p: ['Lipantil', 'Supralip'], fda: 'MHRA Authorized', date: '1994' },
    eu: { s: 'current', p: ['Lipanthyl', 'Secalip'], fda: 'EMA Authorized', date: '1990' },
    jp: { s: 'current', p: ['Tricor (トライコア錠)', 'Lipidil (リピディル錠)'], fda: 'PMDA Approved', date: '2011' }
  },
  pemafibrate: {
    th: { s: 'current', p: ['Parmodia'], fda: 'ขึ้นทะเบียนแล้ว (อย. Parmodia 0.1 mg 1C 15105/65)', date: '2022' },
    us: { s: 'never', p: [], fda: 'ยังไม่ได้รับอนุมัติ (Breakthrough Therapy สำหรับ PBC ปี 2026 ไม่ใช่การอนุมัติ)', date: 'None' },
    uk: { s: 'never', p: [], fda: 'ไม่พบการขึ้นทะเบียนในสหราชอาณาจักร', date: 'None' },
    eu: { s: 'never', p: [], fda: 'ไม่พบการขึ้นทะเบียนในสหภาพยุโรป', date: 'None' },
    jp: { s: 'current', p: ['Parmodia (パルモディア)'], fda: 'PMDA Approved', date: '2017' }
  },
  gemfibrozil: {
    th: { s: 'current', p: ['Lopid', 'Gemfibrozil GPO'], fda: 'ขึ้นทะเบียนแล้ว (อย. Lopid 1A 420/40, 421/40; Lopid O.D. 1C 308/51)', date: '1986' },
    us: { s: 'current', p: ['Lopid'], fda: 'FDA Approved (NDA 018422)', date: 'Dec 1981' },
    uk: { s: 'current', p: ['Lopid'], fda: 'MHRA Authorized', date: '1982' },
    eu: { s: 'current', p: ['Lopid', 'Gevilon'], fda: 'EMA Authorized', date: '1982' },
    jp: { s: 'never', p: [], fda: 'ไม่พบการขึ้นทะเบียนในญี่ปุ่น (PMDA นิยมใช้ bezafibrate)', date: 'None' }
  },
  evolocumab: {
    th: { s: 'current', p: ['Repatha SureClick'], fda: 'ขึ้นทะเบียนแล้ว (อย. Repatha 1C 4/62)', date: '2016' },
    us: { s: 'current', p: ['Repatha SureClick', 'Repatha Pushtronex'], fda: 'FDA Approved (BLA 125522)', date: 'Aug 2015' },
    uk: { s: 'current', p: ['Repatha'], fda: 'MHRA Authorized', date: '2015' },
    eu: { s: 'current', p: ['Repatha'], fda: 'EMA Centralised (EU/1/15/1016)', date: 'Jul 2015', url: 'https://www.ema.europa.eu/en/medicines/human/EPAR/repatha' },
    jp: { s: 'current', p: ['Repatha (レパーサ皮下注)'], fda: 'PMDA Approved', date: 'Jan 2016' }
  },
  alirocumab: {
    th: { s: 'current', p: ['Praluent Pen'], fda: 'ขึ้นทะเบียนแล้ว (อย. Praluent 1C 15001/62, 15002/62, 44/60) ได้รับอนุมัติตั้งแต่ 18 พ.ค. 2564; ปลด SMP = พ้นการติดตามความปลอดภัย', date: '18 May 2021' },
    us: { s: 'current', p: ['Praluent Pen'], fda: 'FDA Approved (BLA 125559)', date: 'Jul 2015' },
    uk: { s: 'current', p: ['Praluent'], fda: 'MHRA Authorized', date: '2015' },
    eu: { s: 'current', p: ['Praluent'], fda: 'EMA Centralised (EU/1/15/1031)', date: 'Sep 2015', url: 'https://www.ema.europa.eu/en/medicines/human/EPAR/praluent' } ,
    jp: { s: 'past', p: ['Praluent'], fda: 'หยุดจำหน่ายในญี่ปุ่นตั้งแต่ปี 2563 จากคำตัดสินคดีสิทธิบัตร', date: '2016' }
  },
  inclisiran: {
    th: { s: 'current', p: ['Sybrava'], fda: 'ขึ้นทะเบียนแล้ว (อย. Sybrava 1C 15001/66)', date: '2023' },
    us: { s: 'current', p: ['Leqvio'], fda: 'FDA Approved (NDA 214012)', date: 'Dec 2021' },
    uk: { s: 'current', p: ['Leqvio'], fda: 'MHRA Authorized (NICE Greenlight)', date: 'Sep 2021' },
    eu: { s: 'current', p: ['Leqvio'], fda: 'EMA Centralised (EU/1/20/1494)', date: 'Dec 2020', url: 'https://www.ema.europa.eu/en/medicines/human/EPAR/leqvio' },
    jp: { s: 'current', p: ['Leqvio (レクビオ皮下注)'], fda: 'PMDA Approved', date: 'Sep 2023' }
  },
  bempedoic: {
    th: { s: 'current', p: ['Nexletol'], fda: 'ขึ้นทะเบียนแล้ว (อย. Nexletol 1C 15011/67)', date: '2024' },
    us: { s: 'current', p: ['Nexletol', 'Nexlizet'], fda: 'FDA Approved (NDA 211616)', date: 'Feb 2020' },
    uk: { s: 'current', p: ['Nilemdo', 'Nustendi'], fda: 'MHRA Authorized', date: 'Dec 2020' },
    eu: { s: 'current', p: ['Nilemdo', 'Nustendi'], fda: 'EMA Centralised (EU/1/20/1449)', date: 'Apr 2020', url: 'https://www.ema.europa.eu/en/medicines/human/EPAR/nilemdo' },
    jp: { s: 'current', p: ['Nexletol (ネクセトール錠)'], fda: 'PMDA Approved (Otsuka)', date: 'Sep 2024' }
  },
  icosapent: {
    th: { s: 'current', p: ['Epadel S900'], fda: 'ขึ้นทะเบียนแล้ว (อย. Epadel S900 1C 83/63)', date: '2023' },
    us: { s: 'current', p: ['Vascepa'], fda: 'FDA Approved (NDA 202057; CV Risk 2019)', date: 'Jul 2012 / Dec 2019' },
    uk: { s: 'current', p: ['Vazkepa'], fda: 'MHRA Authorized', date: '2021' },
    eu: { s: 'current', p: ['Vazkepa'], fda: 'EMA Centralised (EU/1/20/1506)', date: 'Mar 2021', url: 'https://www.ema.europa.eu/en/medicines/human/EPAR/vazkepa' },
    jp: { s: 'current', p: ['Epadel (エパデールS)'], fda: 'PMDA Approved (Original Mochida)', date: 'Apr 1990' }
  },
  cholestyramine: {
    th: { s: 'past', p: ['Questran', 'Questran Light'], fda: 'ยกเลิกทะเบียนแล้ว (อย. Questran 1A 1469/28, 1B 52/29 ยกเลิก 2537; Questran Light 1C 19/52 ยกเลิก 2556)', date: '1995' },
    us: { s: 'current', p: ['Questran', 'Prevalite'], fda: 'FDA Approved (NDA 016640)', date: 'Aug 1973' },
    uk: { s: 'current', p: ['Questran', 'Questran Light'], fda: 'MHRA Authorized', date: '1974' },
    eu: { s: 'current', p: ['Questran', 'Colestyramine'], fda: 'EMA Authorized', date: '1974' },
    jp: { s: 'current', p: ['Questran (クエストラン粉末)'], fda: 'PMDA Approved', date: '1983' }
  },
  simva_eze: {
    th: { s: 'current', p: ['Vytorin', 'Ezetrol-Simva'], fda: 'ขึ้นทะเบียนแล้ว (อย. Vytorin 2C 20/48, 21/48, 22/48)', date: '2005' },
    us: { s: 'current', p: ['Vytorin'], fda: 'FDA Approved (NDA 021687)', date: 'Jul 2004' },
    uk: { s: 'current', p: ['Inegy'], fda: 'MHRA Authorized', date: '2004' },
    eu: { s: 'current', p: ['Inegy', 'Goltor'], fda: 'EMA MRP Authorized', date: '2004' },
    jp: { s: 'never', p: [], fda: 'ไม่พบผลิตภัณฑ์สูตรผสมนี้ใน KEGG MEDICUS (ตรวจ 21 ธ.ค. 2569)', date: 'None' }
  },
  bempedoic_eze: {
    th: { s: 'current', p: ['Nexlizet'], fda: 'ขึ้นทะเบียนแล้ว (อย. Nexlizet 2C 15025/67)', date: '2024' },
    us: { s: 'current', p: ['Nexlizet'], fda: 'FDA Approved (NDA 211617)', date: 'Feb 2020' },
    uk: { s: 'current', p: ['Nustendi'], fda: 'MHRA Authorized', date: '2020' },
    eu: { s: 'current', p: ['Nustendi'], fda: 'EMA Authorized (EMA/H/C/004924)', date: 'Mar 2020' },
    jp: { s: 'never', p: [], fda: 'ไม่พบสูตรผสมนี้ใน KEGG MEDICUS มีเฉพาะ bempedoic acid ชนิดเดี่ยว (ตรวจ 21 ธ.ค. 2569)', date: 'None' }
  },
  omega3_ee: {
    th: { s: 'current', p: ['Omacor'], fda: 'ขึ้นทะเบียนแล้ว (อย. Omacor 1C 84/55)', date: '2005' },
    us: { s: 'current', p: ['Lovaza'], fda: 'FDA Approved (NDA 021654)', date: 'Nov 2004' },
    uk: { s: 'current', p: ['Omacor'], fda: 'MHRA Authorized', date: '2002' },
    eu: { s: 'current', p: ['Omacor'], fda: 'EMA Authorized', date: '2001' },
    jp: { s: 'current', p: ['Lotriga (ロトリガ粒状カプセル)'], fda: 'PMDA Approved (Takeda)', date: 'Nov 2012' }
  },
  bezafibrate: {
    th: { s: 'past', p: ['Bezalip', 'Bezalip Retard'], fda: 'ยกเลิกทะเบียนแล้ว (อย. Bezalip 1C 44/58, 164/54; Bezalip Retard 1C 45/58, 159/51 ยกเลิก 2550-2562) · ตรวจ อย. 21 ธ.ค. 2569: ทะเบียนทั้ง 30 รายการยกเลิกแล้ว (MIMS ยังแสดงยี่ห้อ Bezamil, Polyzalip, Raset)', date: '1985' },
    us: { s: 'never', p: [], fda: 'ไม่เคยได้รับการขึ้นทะเบียนในสหรัฐฯ (US FDA นิยมใช้ Fenofibrate)', date: 'None' },
    uk: { s: 'current', p: ['Bezalip', 'Bezalip-Mono'], fda: 'MHRA Authorized', date: '1982' },
    eu: { s: 'current', p: ['Bezalip', 'Cedur'], fda: 'EMA Authorized', date: '1980' },
    jp: { s: 'current', p: ['Bezatol SR (ベザトールSR錠)'], fda: 'PMDA Approved (Kissei)', date: '1991' }
  },
  ciprofibrate: {
    th: { s: 'never', p: [], fda: 'ไม่พบ Lipanor ในฐานข้อมูล อย. (ค้นด้วยชื่อการค้า ณ 3 พ.ย. 2569)', date: '1998' },
    us: { s: 'never', p: [], fda: 'ไม่เคยได้รับการขึ้นทะเบียนในสหรัฐฯ', date: 'None' },
    uk: { s: 'current', p: ['Modalim'], fda: 'MHRA Authorized', date: '1991' },
    eu: { s: 'current', p: ['Lipanor'], fda: 'EMA Authorized', date: '1990' },
    jp: { s: 'never', p: [], fda: 'ไม่มีการขึ้นทะเบียนในญี่ปุ่น', date: 'None' }
  },
  colesevelam: {
    th: { s: 'past', p: ['Welchol (เคยนำเข้าเฉพาะคราว)'], fda: 'เคยนำเข้าเฉพาะคราว (ไม่มีทะเบียนปกติ)', date: '2010' },
    us: { s: 'current', p: ['Welchol'], fda: 'FDA Approved (NDA 021176)', date: 'May 2000' },
    uk: { s: 'current', p: ['Cholestagel'], fda: 'MHRA Authorized', date: '2004' },
    eu: { s: 'current', p: ['Cholestagel'], fda: 'EMA Authorized (EMA/H/C/000506)', date: 'Mar 2004' },
    jp: { s: 'never', p: [], fda: 'ไม่มีทะเบียนในญี่ปุ่น', date: 'None' }
  },
  lovastatin: {
    th: { s: 'never', p: [], fda: 'ไม่พบทะเบียน lovastatin ในฐานข้อมูล อย. (ค้นด้วยชื่อสารสำคัญ ณ 21 ธ.ค. 2569)', date: 'None' },
    us: { s: 'current', p: ['Mevacor', 'Altoprev'], fda: 'FDA Approved 1st Statin (NDA 019643)', date: 'Aug 1987' },
    uk: { s: 'past', p: ['Mevacor'], fda: 'MHRA Discontinued', date: '1990' },
    eu: { s: 'past', p: ['Mevacor'], fda: 'Discontinued in EU', date: '1989' },
    jp: { s: 'never', p: [], fda: 'ไม่มีจำหน่ายในญี่ปุ่น', date: 'None' }
  },
  cerivastatin: {
    th: { s: 'past', p: ['Lipobay', 'Baycol'], fda: 'ยกเลิกทะเบียนแล้ว (อย. Lipobay 1C 148/41, 149/41, 66/44 ยกเลิก 2545); ถอนทั่วโลก ส.ค. 2544 (Rhabdomyolysis)', date: '1998 †' },
    us: { s: 'past', p: ['Baycol'], fda: 'Withdrawn Worldwide (NDA 020740; Aug 2001)', date: 'Jun 1997 †' },
    uk: { s: 'past', p: ['Lipobay'], fda: 'Withdrawn 2001', date: '1997 †' },
    eu: { s: 'past', p: ['Lipobay'], fda: 'Withdrawn 2001', date: '1997 †' },
    jp: { s: 'past', p: ['Baycol (バイコール錠)'], fda: 'Withdrawn 2001 (Takeda / Bayer)', date: '1999 †' }
  },
  niacin_er: {
    th: { s: 'past', p: ['Niaspan'], fda: 'ยกเลิกทะเบียนแล้ว (อย. Niaspan 1C 39/49 - 42/49 ยกเลิก 2551) · ตรวจ อย. 21 ธ.ค. 2569: Nicotinic Acid ของ Greater Pharma (1A 2567/28) หมดอายุ ไม่พบยาเดี่ยวที่ทะเบียนคงอยู่', date: '2003' },
    us: { s: 'current', p: ['Niaspan'], fda: 'FDA Approved (NDA 020381)', date: 'Jul 1997' },
    uk: { s: 'past', p: ['Niaspan'], fda: 'Withdrawn following HPS2-THRIVE', date: '2013 †' },
    eu: { s: 'past', p: ['Tredaptive / Niaspan'], fda: 'EMA Suspension 2013', date: '2013 †' },
    jp: { s: 'never', p: [], fda: 'ไม่เคยได้รับการขึ้นทะเบียน', date: 'None' }
  },
  evinacumab: {
    th: { s: 'never', p: [], fda: 'ยังไม่ขึ้นทะเบียนในไทย (เข้าถึงเฉพาะราย HoFH ผ่าน Named-Patient Program)', date: 'None' },
    us: { s: 'current', p: ['Evkeeza'], fda: 'FDA Approved Orphan (BLA 761181)', date: 'Feb 2021' },
    uk: { s: 'current', p: ['Evkeeza'], fda: 'MHRA Authorized', date: '2021' },
    eu: { s: 'current', p: ['Evkeeza'], fda: 'EMA Authorized (EMA/H/C/005448)', date: 'Jun 2021' },
    jp: { s: 'current', p: ['Evkeeza (エヴキーザ点滴静注)'], fda: 'PMDA Approved (Ultragenyx)', date: '2023' }
  },
  lomitapide: {
    th: { s: 'never', p: [], fda: 'ยังไม่ขึ้นทะเบียนในไทย (ใช้เฉพาะทางในผู้ป่วย HoFH)', date: 'None' },
    us: { s: 'current', p: ['Juxtapid'], fda: 'FDA Approved with REMS (NDA 203858)', date: 'Dec 2012' },
    uk: { s: 'current', p: ['Lojuxta'], fda: 'MHRA Authorized', date: '2013' },
    eu: { s: 'current', p: ['Lojuxta'], fda: 'EMA Authorized (EMA/H/C/002578)', date: 'Jul 2013' },
    jp: { s: 'current', p: ['Juxtapid (ジャクスタピッドカプセル)'], fda: 'PMDA Approved (Amryt/Aegerion)', date: 'Sep 2016' }
  }
};

// English translations for Thai-only clinical strings (whole-string lookup used by the format* helpers in EN mode)
const DLD_EN_TR = {
  "0.1 mg วันละ 2 ครั้ง (สูงสุด 0.2 mg วันละ 2 ครั้ง)": "0.1 mg twice daily (maximum 0.2 mg twice daily)",
  "ยานอกบัญชียาหลักแห่งชาติ": "Not on the Thai National List of Essential Medicines",
  "0.1 - 0.2 mg วันละ 2 ครั้ง": "0.1 - 0.2 mg twice daily",
  "เช้าและเย็น พร้อมหรือไม่พร้อมอาหารก็ได้": "Morning and evening, with or without food",
  "อาจเพิ่ม LDL-C และ ApoB (PROMINENT: ApoB +4.8%)": "May raise LDL-C and ApoB (PROMINENT: ApoB +4.8%)",
  "ลด 26% เทียบยาหลอก (PROMINENT); ลด 47% - 52% จากค่าเริ่มต้นใน 12 สัปดาห์ (การศึกษาในญี่ปุ่น)": "Reduces 26% vs placebo (PROMINENT); 47% - 52% from baseline at 12 weeks (Japanese trial)",
  "เพิ่ม (ฉลากยาไม่ระบุร้อยละ)": "Increases (no percentage given in the label)",
  "ฉลากฉบับไทย: ห้ามใช้เมื่อ eGFR < 30 mL/min/1.73 m²; ฉลากสิงคโปร์ (2022): ใช้ด้วยความระวังเมื่อ eGFR < 30 ลดขนาดหรือเว้นช่วงให้ห่างขึ้น ไม่เกิน 0.2 mg/วัน": "Thai label: contraindicated at eGFR < 30 mL/min/1.73 m²; Singapore label (2022): caution at eGFR < 30, lower dose or longer interval, no more than 0.2 mg/day",
  "ห้ามใช้ใน Child-Pugh B หรือ C และทางเดินน้ำดีอุดตัน; Child-Pugh A ใช้ด้วยความระวังและพิจารณาลดขนาด": "Contraindicated in Child-Pugh B or C and biliary obstruction; use with caution in Child-Pugh A and consider a lower dose",
  "⚠️ ห้ามใช้ร่วมกับ Cyclosporine หรือ Rifampicin (ระดับ Pemafibrate สูงขึ้น)": "⚠️ Contraindicated with cyclosporine or rifampicin (raises pemafibrate levels)",
  "Statin: ใช้ด้วยความระวัง หยุด Pemafibrate หากสงสัยพิษต่อกล้ามเนื้อ": "Statins: use with caution; stop pemafibrate if muscle toxicity is suspected",
  "Clopidogrel, Clarithromycin, ยาต้าน HIV กลุ่ม protease inhibitor, Fluconazole: ระดับ Pemafibrate สูงขึ้น พิจารณาลดขนาด": "Clopidogrel, clarithromycin, HIV protease inhibitors, fluconazole: raise pemafibrate levels; consider a lower dose",
  "Cholestyramine / Colestimide: รับประทานห่างกันให้นานที่สุด": "Cholestyramine / colestimide: take as far apart as possible",
  "ยาเหนี่ยวนำ CYP3A ฤทธิ์แรง (Carbamazepine, Phenobarbital, Phenytoin, St John’s wort): อาจลดฤทธิ์ยา": "Strong CYP3A inducers (carbamazepine, phenobarbital, phenytoin, St John’s wort): may reduce efficacy",
  "นิ่วในถุงน้ำดี (1.4%)": "Cholelithiasis (1.4%)",
  "เบาหวาน (1.4%)": "Diabetes mellitus (1.4%)",
  "CK สูง (0.8%)": "Raised CK (0.8%)",
  "Rhabdomyolysis (มีรายงานกับยาลดไขมันกลุ่มอื่น)": "Rhabdomyolysis (reported with other lipid-lowering drugs)",
  "PROMINENT: เหตุการณ์ไม่พึงประสงค์ทางไตและลิ่มเลือดอุดตันหลอดเลือดดำพบมากกว่ายาหลอก": "PROMINENT: more renal adverse events and venous thromboembolism than placebo",
  "ระดับไขมัน: ตรวจเป็นระยะ หากตอบสนองไม่พอให้พิจารณาวิธีอื่น": "Lipids: check periodically; if the response is inadequate, consider other treatment",
  "LFT และการทำงานของไต: ตรวจเป็นระยะ; CK เมื่อมีอาการทางกล้ามเนื้อ": "LFTs and renal function: check periodically; CK if muscle symptoms",
  "ห้ามใช้ในสตรีมีครรภ์หรืออาจตั้งครรภ์; หลีกเลี่ยงในหญิงให้นมบุตร": "Contraindicated in pregnancy or possible pregnancy; avoid while breast-feeding",
  "ขึ้นทะเบียนแล้ว (อย. Parmodia 0.1 mg 1C 15105/65)": "Registered (Thai FDA, Parmodia 0.1 mg 1C 15105/65)",
  "ยังไม่ได้รับอนุมัติ (Breakthrough Therapy สำหรับ PBC ปี 2026 ไม่ใช่การอนุมัติ)": "Not approved (2026 Breakthrough Therapy designation for PBC is not an approval)",
  "ไม่พบการขึ้นทะเบียนในสหราชอาณาจักร": "No UK authorisation found",
  "ไม่พบการขึ้นทะเบียนในสหภาพยุโรป": "No EU authorisation found",
 "ขึ้นทะเบียนแล้ว (อย. Praluent 1C 15001/62, 15002/62, 44/60) ได้รับอนุมัติตั้งแต่ 18 พ.ค. 2564; ปลด SMP = พ้นการติดตามความปลอดภัย": "Registered (Thai FDA Praluent 1C 15001/62, 15002/62, 44/60). This drug has been approved since 18 May 2021 (B.E. 2564); released from safety monitoring (SMP)",
 "Fusidic acid ชนิดให้ทางระบบ: ห้ามใช้ร่วมกับ Statin และเว้น 7 วันหลังหยุด Fusidic acid (เสี่ยง Rhabdomyolysis)": "Systemic fusidic acid: do not give with a statin, and wait 7 days after stopping it (rhabdomyolysis risk)",
 "Cyclosporine: ไม่แนะนำให้ใช้ร่วมกัน (ฉลาก US; MIMS ระบุเป็นข้อห้ามใช้)": "Cyclosporine: combination not recommended (US label; MIMS lists it as contraindicated)",
 "ไม่ต้องปรับขนาดยาในไตเสื่อมระดับเล็กน้อยถึงรุนแรง; ยังไม่มีการศึกษาใน ESRD; ไม่ควรฟอกเลือดภายใน 72 ชม. หลังฉีด": "No dose adjustment in mild to severe renal impairment; not studied in end-stage kidney disease; avoid haemodialysis for at least 72 hours after a dose",
 "24 g/day (MIMS: ได้ถึง 36 g/day ตามผลิตภัณฑ์)": "24 g/day (MIMS: up to 36 g/day, varies by product)",
 "3.75 g (6 เม็ด) ต่อวัน (MIMS: 4.375 g ตามผลิตภัณฑ์)": "3.75 g (6 tablets) per day (MIMS: 4.375 g, varies by product)",
 "ยกเลิกทะเบียนแล้ว (อย. Bezalip 1C 44/58, 164/54; Bezalip Retard 1C 45/58, 159/51 ยกเลิก 2550-2562) · ตรวจ อย. 21 ธ.ค. 2569: ทะเบียนทั้ง 30 รายการยกเลิกแล้ว (MIMS ยังแสดงยี่ห้อ Bezamil, Polyzalip, Raset)": "Registration cancelled (Thai FDA Bezalip 1C 44/58, 164/54; Bezalip Retard 1C 45/58, 159/51 cancelled 2007-2019). Thai FDA checked 21 Dec 2026: all 30 registrations are cancelled (MIMS still lists Bezamil, Polyzalip and Raset)",
 "ยกเลิกทะเบียนแล้ว (อย. Niaspan 1C 39/49 - 42/49 ยกเลิก 2551) · ตรวจ อย. 21 ธ.ค. 2569: Nicotinic Acid ของ Greater Pharma (1A 2567/28) หมดอายุ ไม่พบยาเดี่ยวที่ทะเบียนคงอยู่": "Registration cancelled (Thai FDA Niaspan 1C 39/49 - 42/49 cancelled 2008). Thai FDA checked 21 Dec 2026: Greater Pharma Nicotinic Acid (1A 2567/28) has expired; no current single-ingredient registration found",
 "โดยทั่วไปให้หยุดยาเมื่อตั้งครรภ์ และไม่ใช้ขณะให้นมบุตร (ESC: ห้ามใช้ยาลดไขมัน; ACC/AHA 2026 และฉลาก US ปัจจุบัน: ไม่ถือเป็นข้อห้ามเด็ดขาด พิจารณาเป็นรายบุคคล)": "Generally stop in pregnancy and do not use while breastfeeding (ESC: no lipid-lowering drugs; ACC/AHA 2026 and current US labels: no longer an absolute contraindication, decide case by case)",
 "ไม่ถูกดูดซึมเข้าร่างกาย; ESC: พิจารณาใช้ได้ใน Severe FH (ฉลาก US ไม่ระบุ Pregnancy Category) ระวังการดูดซึมวิตามินที่ละลายในไขมันลดลง": "Not absorbed; ESC: may be considered in severe FH (the US label gives no pregnancy category). Watch for reduced fat-soluble vitamin absorption",
 "ไม่ถูกดูดซึมเข้าร่างกาย คาดว่าทารกไม่ได้รับยา (ฉลาก US); ระวังการดูดซึมวิตามินที่ละลายในไขมันลดลง": "Not absorbed, so fetal exposure is not expected (US label). Watch for reduced fat-soluble vitamin absorption",
 "ข้อมูลในมนุษย์ไม่เพียงพอ (IgG ข้ามรกได้) ควรหลีกเลี่ยงหากไม่จำเป็น": "Insufficient human data (IgG crosses the placenta); avoid unless necessary",
 "Gemfibrozil: หลีกเลี่ยงการใช้ร่วมกัน (เสี่ยง Myopathy / Rhabdomyolysis)": "Gemfibrozil: avoid combination (myopathy / rhabdomyolysis risk)",
 "Rifampin: ไม่เกิน Pitavastatin 2 mg/day": "Rifampin: do not exceed pitavastatin 2 mg/day",
 "Warfarin: INR อาจลดลง ต้องติดตาม INR บ่อยขึ้นเมื่อเริ่มยา": "Warfarin: INR may fall; monitor INR often when starting",
 "อาจเพิ่ม TG 5% - 10% (ห้ามใช้หาก TG > 500 mg/dL; ระวังหาก TG > 300)": "May raise TG 5% - 10% (contraindicated if TG > 500 mg/dL; caution above 300)",
 "อาจเพิ่มขึ้นถึง ~45% เมื่อ TG ≥ 500 (เนื่องจาก DHA)": "May increase up to about 45% when TG ≥ 500 (due to DHA)",
 "ลด 5% - 20% (แต่อาจเพิ่ม LDL ในผู้ป่วย Very High TG จากการเร่ง VLDL catabolism)": "Reduces 5% - 20% (may raise LDL in very high TG)",
 "ลด 10% - 18% (เมื่อเสริมกับ Statin จะลด LDL เพิ่มอีก ~25%)": "Reduces 10% - 18% (about 25% more when added to a statin)",
 "80 mg/day (ในคนไทยและเอเชียส่วนใหญ่ใช้ 20-40 mg ได้ผลดี)": "80 mg/day (most Thai/Asian patients do well on 20-40 mg)",
 "หลีกเลี่ยง Grapefruit juice ปริมาณมาก (> 1.2 ลิตร/วัน)": "Avoid large amounts of grapefruit juice (> 1.2 L/day)",
 "ALT/AST: ตรวจก่อนเริ่มยา; ตรวจซ้ำที่ 4-12 สัปดาห์หลังเริ่มยาหรือปรับขนาด หรือเมื่อมีอาการทางตับ": "ALT/AST: check before starting; repeat 4-12 weeks after starting or changing dose, or if liver symptoms occur",
 "Creatine Kinase (CK): ตรวจก่อนเริ่มยาในผู้ป่วยกลุ่มเสี่ยง; ตรวจซ้ำเมื่อมีอาการปวดเมื่อยกล้ามเนื้อ อ่อนแรง หรือปัสสาวะสีชาเข้ม": "Creatine kinase (CK): check before starting in high-risk patients; repeat if muscle pain, weakness or dark urine occurs",
 "Lipid Profile: ตรวจติดตามที่ 4-12 สัปดาห์หลังเริ่มยา/ปรับขนาดยา, หลังจากถึงเป้าหมายตรวจทุก 3-12 เดือน": "Lipid profile: check 4-12 weeks after starting or changing dose, then every 3-12 months once at goal",
 "5 - 20 mg รับประทานวันละ 1 ครั้ง (ขนาดยาสูงสุดในคนไทยคือ 20 mg)": "5 - 20 mg once daily (maximum dose in Thai patients is 20 mg)",
 "20 mg/day ในชาวเอเชีย (US FDA อนุญาต 40 mg ในคนผิวขาว แต่คนเอเชียมีระดับยาในเลือดสูงกว่า 2 เท่า)": "20 mg/day in Asians (US FDA allows 40 mg in Caucasians, but Asians have about 2-fold higher plasma levels)",
 "CrCl < 30 mL/min: เริ่ม 5 mg วันละครั้ง และขนาดสูงสุดไม่เกิน 10 mg/day; ขับออกทางไต ~10%": "CrCl < 30 mL/min: start 5 mg once daily, maximum 10 mg/day; ~10% renally excreted",
 "Cyclosporine: ระดับยา Rosuvastatin สูงขึ้น 7 เท่า (จำกัดขนาดไม่เกิน 5 mg/day)": "Cyclosporine: rosuvastatin levels increase 7-fold (limit to 5 mg/day)",
 "Gemfibrozil: ระดับยา Rosuvastatin สูงขึ้น 2 เท่า (หลีกเลี่ยงการใช้ร่วมกัน)": "Gemfibrozil: rosuvastatin levels increase 2-fold (avoid combination)",
 "Warfarin: อาจเพิ่มค่า INR เล็กน้อย ต้องติดตาม INR เมื่อเริ่มยาหรือปรับขนาด": "Warfarin: may raise INR slightly; monitor INR when starting or changing dose",
 "ALT/AST: ตรวจที่ baseline และเมื่อมีอาการทางคลินิก": "ALT/AST: check at baseline and when clinically indicated",
 "Lipid Profile: ติดตามที่ 4-12 สัปดาห์หลังเริ่มยา": "Lipid profile: check 4-12 weeks after starting",
 "Urine protein: ตรวจติดตามหากใช้ขนาด 20-40 mg": "Urine protein: monitor if using 20-40 mg",
 "40 mg/day (ห้ามเริ่มใช้ขนาด 80 mg/day เนื่องจากเสี่ยง Rhabdomyolysis สูงมาก)": "40 mg/day (do not start 80 mg/day because of very high rhabdomyolysis risk)",
 "CrCl < 30 mL/min: เริ่ม 5-10 mg/day และติดตามการทำงานของไตและกล้ามเนื้ออย่างใกล้ชิด": "CrCl < 30 mL/min: start 5-10 mg/day and monitor renal and muscle function closely",
 "ALT/AST: Baseline และติดตามตามอาการ": "ALT/AST: baseline, then as symptoms indicate",
 "Lipid Profile: ติดตามที่ 4-12 สัปดาห์": "Lipid profile: check at 4-12 weeks",
 "ประเมินอาการปวดเมื่อยกล้ามเนื้อทุกครั้งที่มาตรวจ": "Ask about muscle pain at every visit",
 "CrCl 15-59 mL/min หรือ ESRD ที่ฟอกไต: เริ่ม 1 mg/day สูงสุดไม่เกิน 2 mg/day": "CrCl 15-59 mL/min or ESRD on dialysis: start 1 mg/day, maximum 2 mg/day",
 "ห้ามใช้ร่วมกับ Cyclosporine (ระดับยาพุ่งสูง 4.6 เท่า)": "Contraindicated with cyclosporine (levels rise 4.6-fold)",
 "Erythromycin: ขนาดยาสูงสุดของ Pitavastatin ไม่เกิน 1 mg/day": "Erythromycin: limit pitavastatin to 1 mg/day",
 "แทบไม่มีปฏิกิริยากับ CYP3A4 inhibitors (เช่น Azoles, Clarithromycin, Diltiazem)": "Minimal interaction with CYP3A4 inhibitors (e.g. azoles, clarithromycin, diltiazem)",
 "LFTs และ Lipid profile ตามมาตรฐาน": "LFTs and lipid profile as standard",
 "10 - 40 mg วันละ 1 ครั้ง (ปรับได้ถึง 80 mg ในรายที่จำเป็น)": "10 - 40 mg once daily (up to 80 mg if needed)",
 "Severe renal impairment (CrCl < 30 mL/min): เริ่มต้น 10 mg/day": "Severe renal impairment (CrCl < 30 mL/min): start 10 mg/day",
 "Cyclosporine: ขนาด Pravastatin สูงสุดไม่เกิน 20 mg/day": "Cyclosporine: limit pravastatin to 20 mg/day",
 "20 - 40 mg ก่อนนอน หรือ 80 mg XL วันละ 1 ครั้งเวลาใดก็ได้": "20 - 40 mg at bedtime or 80 mg XL once daily, at any time of day",
 "80 mg XL (หรือ 40 mg bid)": "80 mg XL (or 40 mg twice daily)",
 "ไม่ต้องปรับขนาดยาในผู้ป่วยโรคไต (ขับออกทางไต < 6%)": "No dose adjustment in renal disease (< 6% renally excreted)",
 "LFTs และ Lipid profile": "LFTs and lipid profile",
 "ไม่ต้องปรับขนาดยาในผู้ป่วยโรคไตทุกระยะ หรือผู้ป่วยฟอกเลือด": "No dose adjustment in any stage of renal disease, including hemodialysis",
 "Cyclosporine: เพิ่มระดับยา Ezetimibe ในเลือด (ควรติดตามใกล้ชิด)": "Cyclosporine: raises ezetimibe levels (monitor closely)",
 "Bile acid sequestrants (Cholestyramine): ลดการดูดซึม Ezetimibe (ควรทาน Ezetimibe ก่อนอย่างน้อย 2 ชม. หรือหลัง 4 ชม.)": "Bile acid sequestrants (cholestyramine): reduce ezetimibe absorption (take ezetimibe at least 2 h before or 4 h after)",
 "Fenofibrate: สามารถให้ร่วมกันได้เพื่อลด LDL + TG": "Fenofibrate: can be co-administered to lower LDL + TG",
 "LFTs เมื่อใช้ร่วมกับ Statin; ตรวจติดตาม Lipid panel ที่ 4-12 สัปดาห์": "LFTs when used with a statin; check lipid panel at 4-12 weeks",
  "80/10 mg/day (ทั่วไปใช้ 20/10 หรือ 40/10 mg)": "80/10 mg/day (20/10 or 40/10 mg commonly used)",
 "ไม่ต้องปรับขนาดยาในโรคไตทุกระยะ": "No dose adjustment in any stage of renal disease",
 "LFTs, Lipid profile ที่ 4-12 สัปดาห์": "LFTs and lipid profile at 4-12 weeks",
 "CrCl < 30 mL/min: เริ่มขนาดต่ำ 5/10 mg และระวังการใช้": "CrCl < 30 mL/min: start at the low dose 5/10 mg and use with caution",
 "Warfarin: เสริมฤทธิ์กัน ทำให้ INR สูงขึ้น ต้องลดขนาด Warfarin ลง 30-50% และติดตาม INR": "Warfarin: potentiated, INR rises; reduce warfarin dose by 30-50% and monitor INR",
 "Cyclosporine: เพิ่มความเสี่ยงไตเสื่อม": "Cyclosporine: increased risk of renal impairment",
 "Serum Creatinine / eGFR: ตรวจที่ 3 เดือน และทุก 6 เดือน (หาก Cr เพิ่มขึ้น > 30% ต้องหยุดยา)": "Serum creatinine / eGFR: check at 3 months, then every 6 months (stop if creatinine rises > 30%)",
 "LFTs: ตรวจติดตามทุก 3-6 เดือน": "LFTs: check every 3-6 months",
 "เปลี่ยนแปลงไม่แน่นอน (-5% ถึง +15%)": "Variable effect (-5% to +15%)",
 "600 mg รับประทานวันละ 2 ครั้ง ก่อนอาหารเช้าและเย็น 30 นาที": "600 mg twice daily, 30 minutes before breakfast and dinner",
 "600 mg วันละ 2 ครั้ง ก่อนอาหารเช้า-เย็น 30 นาที": "600 mg twice daily, 30 minutes before breakfast and dinner",
 "⚠️ หลีกเลี่ยงการใช้ร่วมกับ STATIN ทุกตัว (ห้ามใช้ร่วมกับ Simvastatin) เพราะยับยั้งการจับของ Statin เข้าตับ ทำให้ระดับ Statin ในกระแสเลือดพุ่งสูงหลายเท่า เกิด Rhabdomyolysis ไตวาย และเสียชีวิตได้": "⚠️ Avoid combination with ALL statins (contraindicated with simvastatin): it blocks hepatic uptake of statins, raising statin levels several-fold, causing rhabdomyolysis, renal failure and death",
 "ห้ามใช้ร่วมกับ Repaglinide (ทำให้เกิดภาวะ Severe Hypoglycemia จาก CYP2C8 inhibition)": "Contraindicated with repaglinide (severe hypoglycemia via CYP2C8 inhibition)",
 "Warfarin: เสริมฤทธิ์กัน ต้องลดขนาด Warfarin ลงครึ่งหนึ่ง": "Warfarin: potentiated; reduce warfarin dose by half",
 "ลด 55% - 65% (เมื่อเติมเข้ากับ Statin จะลด LDL รวมได้ถึง 75-85%)": "Reduces 55% - 65% (up to 75-85% total LDL reduction when added to a statin)",
 "ไม่ต้องปรับขนาดยาในผู้ป่วยไตเสื่อมทุกระดับ รวมถึง ESRD ที่ฟอกไต": "No dose adjustment in any stage of renal disease, including ESRD on dialysis",
 "ไม่มีปฏิกิริยากับยากลุ่ม Cytochrome P450 หรือยากินทั่วไป": "No interaction with cytochrome P450 drugs or common oral drugs",
 "Lipid panel ที่ 4-12 สัปดาห์หลังเริ่มฉีด (ลด LDL ได้รวดเร็วมากภายใน 2 สัปดาห์)": "Lipid panel 4-12 weeks after starting injections (LDL falls very quickly, within 2 weeks)",
 "เริ่ม 75 mg SC ทุก 2 สัปดาห์; หากต้องการลด LDL เพิ่มปรับเป็น 150 mg SC ทุก 2 สัปดาห์": "Start 75 mg SC every 2 weeks; if more LDL reduction is needed, increase to 150 mg SC every 2 weeks",
 "ไม่ต้องปรับขนาดยาในผู้ป่วยโรคไต": "No dose adjustment in renal disease",
 "หลีกเลี่ยงในสตรีมีครรภ์": "Avoid in pregnancy",
 "Lipid panel ติดตามที่ 4-8 สัปดาห์": "Lipid panel at 4-8 weeks",
 "284 mg SC เข็มแรก, ตามด้วยเข็มที่ 2 ที่ 3 เดือน, จากนั้นฉีดทุก 6 เดือน": "284 mg SC first dose, second dose at 3 months, then every 6 months",
 "ฉีดใต้ผิวหนังโดยบุคลากรทางการแพทย์ (Clinic/Hospital administration)": "Subcutaneous injection by a healthcare professional (clinic/hospital administration)",
 "ไม่มีปฏิกิริยากับยาตัวอื่น": "No interaction with other drugs",
 "Lipid profile ติดตามก่อนนัดฉีดเข็มถัดไป": "Lipid profile before the next scheduled injection",
 "ลด 15% - 25% (เมื่อใช้ร่วมกับ Ezetimibe ลดได้ ~35-40%)": "Reduces 15% - 25% (about 35-40% when combined with ezetimibe)",
 "CrCl < 30 mL/min หรือ ESRD: ข้อมูลจำกัด ควรติดตามอาการอย่างใกล้ชิด": "CrCl < 30 mL/min or ESRD: limited data; monitor closely",
 "Simvastatin: หลีกเลี่ยงการใช้ร่วมกับ Simvastatin > 20 mg/day (ระดับ Simvastatin สูงขึ้น 2 เท่า)": "Simvastatin: avoid doses above 20 mg/day (simvastatin levels rise 2-fold)",
 "Pravastatin: หลีกเลี่ยง Pravastatin > 40 mg/day": "Pravastatin: avoid doses above 40 mg/day",
 "ไม่เพิ่มความเข้มข้นของ Atorvastatin หรือ Rosuvastatin อย่างมีนัยสำคัญ": "Does not significantly raise atorvastatin or rosuvastatin levels",
 "Serum Uric acid (โดยเฉพาะในผู้ที่มีประวัติโรคเกาต์เดิม)": "Serum uric acid (especially in patients with prior gout)",
 "2 กรัม (2 แคปซูล) รับประทานวันละ 2 ครั้ง พร้อมอาหาร": "2 g (2 capsules) twice daily with meals",
 "2 g (2 แคปซูล) วันละ 2 ครั้ง พร้อมอาหาร (4 g/day)": "2 g (2 capsules) twice daily with meals (4 g/day)",
 "ใช้ได้เมื่อจำเป็น": "Use when necessary",
 "Antiplatelets / Anticoagulants: อาจเพิ่มความเสี่ยงเลือดออกเล็กน้อย (ติดตามอาการเลือดออกผิดปกติ)": "Antiplatelets / anticoagulants: slightly increased bleeding risk (watch for abnormal bleeding)",
 "ติดตามอาการใจสั่น/ชีพจรผิดปกติ (ตรวจคัดกรอง Atrial Fibrillation)": "Monitor for palpitations / irregular pulse (screen for atrial fibrillation)",
 "4 - 16 กรัม/วัน แบ่งให้วันละ 1-2 ครั้งก่อนอาหาร": "4 - 16 g/day in 1-2 divided doses before meals",
 "4 - 16 g/วัน แบ่งให้ 1-2 ครั้งก่อนอาหาร": "4 - 16 g/day in 1-2 divided doses before meals",
 "ไม่ต้องปรับขนาดยาในผู้ป่วยโรคไต (ไม่ออกฤทธิ์เชิงระบบ)": "No dose adjustment in renal disease (not systemically active)",
 "จับกับยาอื่นในทางเดินอาหาร: ต้องทานยาอื่นก่อน Cholestyramine อย่างน้อย 1 ชั่วโมง หรือทานหลัง Cholestyramine 4-6 ชั่วโมง": "Binds other drugs in the gut: take other drugs at least 1 hour before or 4-6 hours after cholestyramine",
 "ลดการดูดซึมวิตามินที่ละลายในไขมัน (A, D, E, K), Digoxin, Warfarin, Levothyroxine": "Reduces absorption of fat-soluble vitamins (A, D, E, K), digoxin, warfarin, levothyroxine",
 "Triglycerides (ห้ามใช้ถ้า TG > 400 mg/dL หรือระวังถ้า TG > 200 mg/dL)": "Triglycerides (do not use if TG > 400 mg/dL; use caution if TG > 200 mg/dL)",
 "10/40 mg/day (ห้ามใช้ขนาด 10/80 mg)": "10/40 mg/day (10/80 mg must not be used)",
 "CrCl < 30 mL/min: เริ่มด้วย 10/10 mg/day และติดตามอย่างใกล้ชิด": "CrCl < 30 mL/min: start 10/10 mg/day and monitor closely",
 "Lipid Profile: ติดตามที่ 4-12 สัปดาห์หลังเริ่มยา": "Lipid profile: check 4-12 weeks after starting",
 "CK: ตรวจเมื่อมีอาการปวดกล้ามเนื้อผิดปกติ": "CK: check if unusual muscle pain occurs",
 "1 เม็ด (180/10 mg) รับประทานวันละ 1 ครั้ง พร้อมหรือไม่พร้อมอาหาร": "1 tablet (180/10 mg) once daily, with or without food",
 "1 เม็ด (180/10 mg) ต่อวัน": "1 tablet (180/10 mg) daily",
 "180/10 mg วันละ 1 เม็ด (ลด LDL 38-40%)": "180/10 mg once daily (reduces LDL 38-40%)",
 "CrCl ≥ 30 mL/min: ไม่ต้องปรับขนาดยา; CrCl < 30 หรือฟอกเลือด: ข้อมูลจำกัดแต่ไม่พบการสะสม": "CrCl ≥ 30 mL/min: no dose adjustment; CrCl < 30 or on dialysis: limited data but no accumulation observed",
 "Simvastatin: ห้ามใช้เกิน 20 mg/day ร่วมกับ Bempedoic acid": "Simvastatin: do not exceed 20 mg/day with bempedoic acid",
 "Pravastatin: ห้ามใช้เกิน 40 mg/day ร่วมกับ Bempedoic acid": "Pravastatin: do not exceed 40 mg/day with bempedoic acid",
 "Cyclosporine: ระวังระดับ Ezetimibe สูงขึ้น": "Cyclosporine: watch for raised ezetimibe levels",
 "Uric acid: ตรวจระดับกรดยูริก โดยเฉพาะผู้ที่มีประวัติโรคเกาต์": "Uric acid: check levels, especially in patients with a history of gout",
 "Lipid Profile: ติดตามที่ 4-12 สัปดาห์": "Lipid profile: check at 4-12 weeks",
 "2 - 4 g (2 - 4 แคปซูล) ต่อวัน พร้อมอาหาร (แบ่งทานวันละ 1-2 ครั้ง)": "2 - 4 g (2 - 4 capsules) daily with meals (once or twice daily)",
 "4 g (4 แคปซูล) ต่อวัน": "4 g (4 capsules) daily",
 "ไม่ต้องปรับขนาดยาในผู้ป่วยโรคไตหรือผู้ป่วยฟอกเลือด": "No dose adjustment in renal disease or hemodialysis",
 "Category C (ใช้เมื่อประโยชน์เหนือกว่าความเสี่ยง)": "Category C (use when benefit outweighs risk)",
 "Anticoagulants / Antiplatelets (Warfarin, DOACs, ASA, Clopidogrel): ขนาดยาสูง 4 g/day อาจเพิ่ม bleeding time เล็กน้อย": "Anticoagulants / antiplatelets (warfarin, DOACs, aspirin, clopidogrel): 4 g/day may slightly prolong bleeding time",
 "ไม่มี CYP450 interaction ที่สำคัญ": "No significant CYP450 interaction",
 "Lipid Profile: ติดตาม Triglycerides และ LDL-C (ระวัง LDL-C สูงขึ้นจาก DHA)": "Lipid profile: monitor triglycerides and LDL-C (LDL-C may rise because of DHA)",
 "ECG: สังเกตอาการใจสั่นจาก Atrial Fibrillation": "ECG: watch for palpitations from atrial fibrillation",
 "200 mg วันละ 3 ครั้ง หรือ Retard 400 mg วันละ 1 ครั้ง หลังอาหาร": "200 mg three times daily, or Retard 400 mg once daily, after meals",
 "ชนิด 200 mg (IR): CrCl 40-60 mL/min ไม่เกิน 400 mg/day; CrCl 15-40: 200 mg ทุก 1-2 วัน; CrCl < 15 หรือฟอกเลือด: ห้ามใช้. สูตร Retard 400 mg: ห้ามใช้เมื่อ CrCl < 60 mL/min": "200 mg (IR): CrCl 40-60 mL/min max 400 mg/day; CrCl 15-40: 200 mg every 1-2 days; CrCl < 15 or dialysis: contraindicated. Retard 400 mg: contraindicated if CrCl < 60 mL/min",
 "Category C (ห้ามใช้ในสตรีมีครรภ์และให้นมบุตร)": "Category C (do not use in pregnancy or breastfeeding)",
 "Warfarin: แย่งจับ albumin เสริมฤทธิ์ INR สูงขึ้น ต้องลดขนาด Warfarin ลง 30-50%": "Warfarin: displaces albumin binding and raises INR; reduce warfarin dose by 30-50%",
 "Statins: มีความปลอดภัยสูงกว่า Gemfibrozil เมื่อใช้ร่วมกับ Statin เนื่องจากไม่บล็อก UGT1A1/1A3": "Statins: safer than gemfibrozil with statins because it does not block UGT1A1/1A3",
 "Cyclosporine: เพิ่มความเสี่ยง Nephrotoxicity": "Cyclosporine: increased risk of nephrotoxicity",
 "Cr / eGFR: ตรวจติดตามที่ 1-3 เดือนหลังเริ่มยา (อาจพบ Cr สูงขึ้น 10-15% ชั่วคราว)": "Cr / eGFR: check 1-3 months after starting (creatinine may rise transiently by 10-15%)",
 "100 mg/day (ห้ามเพิ่มขนาดยา)": "100 mg/day (do not increase the dose)",
 "CrCl 30-80 mL/min: ลดเป็น 100 mg วันเว้นวัน; CrCl < 30 mL/min: ไม่แนะนำให้ใช้ (ห้ามใช้ตามฉลากบางฉบับ)": "CrCl 30-80 mL/min: reduce to 100 mg every other day; CrCl < 30 mL/min: not recommended (contraindicated per some labels)",
 "Warfarin: เสริมฤทธิ์ anticoagulant ต้องปรับลดขนาดยาและติดตาม INR": "Warfarin: potentiates anticoagulant effect; reduce dose and monitor INR",
 "Statins: ระวังความเสี่ยง Myopathy จาก half-life ที่ยาวมาก": "Statins: risk of myopathy because of the very long half-life",
 "Renal function (BUN, Cr): ก่อนเริ่มยาและติดตามเป็นระยะ": "Renal function (BUN, creatinine): before starting and periodically",
 "ALT/AST: Baseline และติดตามเป็นระยะ": "ALT/AST: baseline and periodically",
 "CK: ตรวจทันทีหากมีอาการปวดกล้ามเนื้อ": "CK: check immediately if muscle pain occurs",
 "3.75 g/day (6 เม็ดต่อวัน รับประทานครั้งเดียว หรือแบ่ง 3 เม็ดวันละ 2 ครั้ง พร้อมอาหาร)": "3.75 g/day (6 tablets daily as a single dose, or 3 tablets twice daily with meals)",
 "ไม่ต้องปรับขนาดยา ปลอดภัยในผู้ป่วยโรคไตทุกระยะและผู้ป่วยฟอกเลือด": "No dose adjustment; safe in all stages of renal disease and in hemodialysis",
 "ไม่รบกวนการดูดซึมของ Statins ส่วนใหญ่ สามารถรับประทานพร้อมกันได้": "Does not interfere with absorption of most statins; can be taken together",
 "Levothyroxine, Glyburide, Oral contraceptives, Cyclosporine: ควรเว้นระยะห่างอย่างน้อย 4 ชั่วโมง": "Levothyroxine, glyburide, oral contraceptives, cyclosporine: separate by at least 4 hours",
 "Baseline Fasting Triglycerides: ห้ามใช้หาก TG > 500 mg/dL และระวังเมื่อ TG > 300 mg/dL": "Baseline fasting triglycerides: do not use if TG > 500 mg/dL; use caution if TG > 300 mg/dL",
 "HbA1c: ติดตามในผู้ป่วยเบาหวาน (มักลดลง ~0.5%)": "HbA1c: monitor in diabetic patients (usually falls ~0.5%)",
 "20 - 40 mg วันละ 1 ครั้ง พร้อมอาหารเย็น (Evening meal)": "20 - 40 mg once daily with the evening meal",
 "CrCl < 30 mL/min: ระวังหากใช้ขนาด > 20 mg/day": "CrCl < 30 mL/min: use caution with doses > 20 mg/day",
 "ถอนทะเบียนแล้ว - ห้ามใช้ (Withdrawn)": "Withdrawn - do not use",
 "ถอนทะเบียนแล้ว - ห้ามใช้": "Withdrawn - do not use",
 "Gemfibrozil: เพิ่มระดับ Cerivastatin ในเลือดสูงขึ้นกว่า 5-10 เท่า และยับยั้ง Glucuronidation จนเกิด Rhabdomyolysis เสียชีวิต": "Gemfibrozil: raises cerivastatin levels more than 5-10-fold and inhibits glucuronidation, causing fatal rhabdomyolysis",
 "ยานี้ถูกถอนออกจากระบบสาธารณสุขทั่วโลกแล้ว เป็นกรณีศึกษาเพื่อความปลอดภัยในการหลีกเลี่ยง Statin + Gemfibrozil": "This drug was withdrawn from healthcare systems worldwide; it is a safety case study for avoiding statin + gemfibrozil",
 "เริ่ม 500 mg ก่อนนอน ปรับขึ้นได้ถึง 1,000 - 2,000 mg/day": "Start 500 mg at bedtime; titrate up to 1,000 - 2,000 mg/day",
 "ระวังในโรคไตขั้นรุนแรง": "Use caution in severe renal disease",
 "Alcohol / Hot drinks: เพิ่มอาการ Flushing รุนแรง ห้ามดื่มพร้อมยา": "Alcohol / hot drinks: worsen flushing; do not take together",
 "Antidiabetic drugs: Niacin อาจทำให้ระดับน้ำตาลในเลือดสูงขึ้น (Hyperglycemia)": "Antidiabetic drugs: niacin may raise blood glucose (hyperglycemia)",
 "Fasting blood glucose / HbA1c: ติดตามความเสี่ยงเบาหวานกำเริบ": "Fasting blood glucose / HbA1c: monitor for worsening diabetes",
 "Uric acid: ระวังโรคเกาต์กำเริบ": "Uric acid: watch for gout flares",
 "ALT/AST: Baseline และติดตามทุก 6-12 สัปดาห์ในปีแรก": "ALT/AST: baseline, then every 6-12 weeks in the first year",
 "ลด 45% - 50% (ลด LDL-C ลงได้ครึ่งหนึ่งโดยไม่ต้องพึ่งพา LDL Receptor)": "Reduces 45% - 50% (halves LDL-C independently of the LDL receptor)",
 "15 mg/kg ฉีดเข้าหลอดเลือดดำ (IV infusion) นาน 60 นาที ทุก 4 สัปดาห์": "15 mg/kg IV infusion over 60 minutes every 4 weeks",
 "15 mg/kg IV drip ทุก 4 สัปดาห์ (ลด LDL 45-50% แม้ใน HoFH)": "15 mg/kg IV infusion every 4 weeks (reduces LDL 45-50% even in HoFH)",
 "ไม่ต้องปรับขนาดยาในผู้ป่วยโรคไต (แอนติบอดีโมเลกุลใหญ่ไม่ถูกกรองออกทางไต)": "No dose adjustment in renal disease (large antibody is not filtered by the kidney)",
 "Contraindicated (Embryo-fetal toxicity ในสัตว์ทดลอง ห้ามใช้ในสตรีมีครรภ์)": "Contraindicated (embryo-fetal toxicity in animals; do not use in pregnancy)",
 "ไม่มี CYP450 หรือ P-gp interaction สามารถใช้ร่วมกับ Statin, Ezetimibe, PCSK9i ได้อย่างปลอดภัย": "No CYP450 or P-gp interaction; can be used safely with statins, ezetimibe and PCSK9 inhibitors",
 "Infusion site / Vital signs: สังเกตอาการแพ้ระหว่างและหลังการให้ยา 30 นาที": "Infusion site / vital signs: watch for allergic reactions during and for 30 minutes after infusion",
 "Lipid Profile: ติดตามการตอบสนองที่ 4 และ 12 สัปดาห์": "Lipid profile: check response at 4 and 12 weeks",
 "เริ่ม 5 mg วันละ 1 ครั้ง ค่อยๆ ปรับขึ้นทุก 4 สัปดาห์จนถึงขนาดเป้าหมาย (สูงสุด 60 mg/day)": "Start 5 mg once daily; titrate up every 4 weeks to the target dose (maximum 60 mg/day)",
 "5 - 60 mg/วัน (ลด LDL ~40-50% ใน HoFH)": "5 - 60 mg/day (reduces LDL ~40-50% in HoFH)",
 "ESRD หรือฟอกเลือด: ห้ามใช้เกิน 40 mg/day; ไตเสื่อมระดับอื่นไม่ต้องปรับยา": "ESRD or dialysis: do not exceed 40 mg/day; no adjustment for other degrees of renal impairment",
 "Category X (ห้ามใช้ในสตรีมีครรภ์โดยเด็ดขาด เสี่ยงพิการแต่กำเนิด); Boxed warning คือ Hepatotoxicity": "Category X (strictly contraindicated in pregnancy, risk of birth defects); boxed warning is hepatotoxicity",
 "Strong/Moderate CYP3A4 Inhibitors (Ketoconazole, Clarithromycin, Diltiazem): ห้ามใช้ร่วมกัน": "Strong/moderate CYP3A4 inhibitors (ketoconazole, clarithromycin, diltiazem): contraindicated",
 "Warfarin: เพิ่มระดับ Warfarin เกือบ 30% ต้องติดตาม INR อย่างใกล้ชิด": "Warfarin: raises warfarin levels by almost 30%; monitor INR closely",
 "อาหารไขมันสูง: ทำให้เกิดอาการทางเดินอาหารรุนแรง (ต้องคุมไขมันในอาหาร < 20% ของพลังงานทั้งหมด)": "High-fat diet: causes severe GI symptoms (keep dietary fat < 20% of total energy)",
 "ALT/AST, Alk Phos, Total Bilirubin: ก่อนเริ่มยา และทุกเดือนในปีแรก จากนั้นทุก 3 เดือน": "ALT/AST, alkaline phosphatase, total bilirubin: before starting and monthly in the first year, then every 3 months",
 "Liver fat / FibroScan: ตรวจติดตามไขมันพอกตับและพังผืดในตับเป็นระยะ": "Liver fat / FibroScan: periodically monitor hepatic steatosis and fibrosis",
 "Lipid Profile: ติดตามทุก 4-8 สัปดาห์ระหว่างปรับขนาดยา": "Lipid profile: check every 4-8 weeks during dose titration",
 "CYP3A4 (Substrate สำคัญ)": "CYP3A4 (major substrate)",
 "CYP2C9 (เล็กน้อย ~10%), ไม่ผ่าน CYP3A4 จึงมี drug interactions น้อยกว่า": "CYP2C9 (minor, ~10%); not metabolized by CYP3A4, so fewer drug interactions",
 "CYP3A4 (Substrate สำคัญ ไวต่อยาอื่นมากที่สุด)": "CYP3A4 (major substrate, most sensitive to other drugs)",
 "ผ่าน Glucuronidation (UGT1A3/2B7) และ CYP2C9 เล็กน้อย แทบไม่ผ่าน CYP3A4": "Glucuronidation (UGT1A3/2B7) and minor CYP2C9; almost no CYP3A4",
 "ไม่ผ่าน Cytochrome P450! ขับออกทางตับ (Sulfation) และไต": "Not metabolized by cytochrome P450; eliminated by the liver (sulfation) and kidney",
 "CYP2C9 เป็นหลัก (ไม่ผ่าน CYP3A4)": "Mainly CYP2C9 (not CYP3A4)",
 "Glucuronidation ในลำไส้เล็กและตับ (ไม่ผ่าน CYP450)": "Glucuronidation in the small intestine and liver (not CYP450)",
 "CYP3A4 (ส่วนของ Atorvastatin)": "CYP3A4 (atorvastatin component)",
 "CYP2C9 เล็กน้อย (Interaction ต่ำ)": "Minor CYP2C9 (low interaction potential)",
 "ยับยั้ง CYP2C8 และยับยั้ง OATP1B1 hepatic uptake transporter อย่างรุนแรง": "Strongly inhibits CYP2C8 and the OATP1B1 hepatic uptake transporter",
 "Catabolized เป็นเปปไทด์และกรดอะมิโน ไม่ผ่านตับ CYP450": "Catabolized to peptides and amino acids; not hepatic CYP450",
 "Targeted uptake เข้าสู่ตับผ่าน ASGPR receptor ไม่ผ่าน CYP": "Targeted uptake into the liver via the ASGPR receptor; not CYP",
 "เปลี่ยนเป็น Active form (ETC-1002-CoA) โดยเอนไซม์ ACSVL1 ซึ่งพบเฉพาะในตับ (ไม่มีในกล้ามเนื้อ)": "Converted to the active form (ETC-1002-CoA) by ACSVL1, found only in the liver (absent in muscle)",
 "De-esterified เป็น active EPA และ metabolized ผ่าน beta-oxidation": "De-esterified to active EPA and metabolized by beta-oxidation",
 "ไม่มีการดูดซึมสู่ระบบไหลเวียนโลหิต": "Not absorbed into the systemic circulation",
 "CYP3A4 (ส่วนของ Simvastatin)": "CYP3A4 (simvastatin component)",
 "Glucuronidation (UGT2B7) / ไม่ผ่าน CYP450": "Glucuronidation (UGT2B7) / not CYP450",
 "Glucuronidation ผ่าน UGT1A9 และ UGT2B7 (ไม่แย่งทางเดียวกับ Statin)": "Glucuronidation via UGT1A9 and UGT2B7 (does not compete with statin pathway)",
 "None (ขับออกทางอุจจาระ 100%)": "None (100% excreted in feces)",
 "CYP3A4 (Substrate ไวต่อยาอื่น)": "CYP3A4 (substrate, sensitive to other drugs)",
 "Catabolism เข้าสู่ Amino acids ไม่ผ่าน CYP450": "Catabolized to amino acids; not CYP450",
 "ห้ามใช้ใน Active liver disease หรือ unexplained persistent LFT elevation": "Contraindicated in active liver disease or unexplained persistent LFT elevation",
 "ห้ามใช้ใน Active liver disease หรือ transaminases สูงผิดปกติเรื้อรัง": "Contraindicated in active liver disease or chronically abnormal transaminases",
 "ห้ามใช้ใน Active liver disease": "Contraindicated in active liver disease",
 "Child-Pugh A: ไม่ต้องปรับขนาด; Child-Pugh B หรือ C: ไม่แนะนำให้ใช้": "Child-Pugh A: no adjustment; Child-Pugh B or C: not recommended",
 "ห้ามใช้ใน Active liver disease หรือ Child-Pugh B/C": "Contraindicated in active liver disease or Child-Pugh B/C",
 "ห้ามใช้ใน Severe hepatic impairment หรือ Gallbladder disease": "Contraindicated in severe hepatic impairment or gallbladder disease",
 "ห้ามใช้ใน Severe hepatic impairment, Biliary cirrhosis หรือ Gallbladder disease": "Contraindicated in severe hepatic impairment, biliary cirrhosis or gallbladder disease",
 "ไม่ต้องปรับขนาดยาใน Mild-to-moderate hepatic impairment": "No dose adjustment in mild-to-moderate hepatic impairment",
 "ไม่ต้องปรับขนาดใน Mild-moderate hepatic impairment": "No dose adjustment in mild-to-moderate hepatic impairment",
 "Severe hepatic impairment: ไม่แนะนำ": "Severe hepatic impairment: not recommended",
 "ติดตาม ALT/AST ในผู้ป่วยตับเสื่อม": "Monitor ALT/AST in hepatic impairment",
 "ปลอดภัยในโรคตับ (ช่วยขับ bile acid ลดอาการคัน)": "Safe in liver disease (helps remove bile acids and relieves itching)",
 "ตับบกพร่องเล็กน้อยถึงปานกลางไม่ต้องปรับยา; ตับบกพร่องรุนแรง (Child-Pugh C) ยังไม่มีข้อมูล": "No adjustment in mild-to-moderate hepatic impairment; no data in severe impairment (Child-Pugh C)",
 "ติดตาม ALT/AST ในผู้ป่วยโรคตับเป็นระยะ": "Monitor ALT/AST periodically in liver disease",
 "ห้ามใช้ใน Severe hepatic impairment": "Contraindicated in severe hepatic impairment",
 "ไม่ต้องปรับขนาดยา ปลอดภัยในโรคตับ": "No dose adjustment; safe in liver disease",
 "ห้ามใช้ใน Significant or unexplained hepatic dysfunction หรือ Active PUD": "Contraindicated in significant or unexplained hepatic dysfunction or active peptic ulcer disease",
 "ไม่ต้องปรับขนาดยาในโรคตับ": "No dose adjustment in liver disease",
 "ห้ามใช้เด็ดขาดใน Moderate to severe hepatic impairment หรือ ALT/AST ผิดปกติเรื้อรัง": "Strictly contraindicated in moderate-to-severe hepatic impairment or chronically abnormal ALT/AST",
 "New-onset Diabetes Mellitus (เล็กน้อยในผู้ที่มีความเสี่ยงเบาหวานเดิม)": "New-onset diabetes mellitus (small risk in those already at risk of diabetes)",
 "Proteinuria / Hematuria (ชั่วคราวที่ขนาดยาสูง)": "Proteinuria / hematuria (transient at high doses)",
 "Rhabdomyolysis (พบบ่อยกว่า statin ตัวอื่นหากใช้ 80 mg หรือมี drug interaction)": "Rhabdomyolysis (more frequent than with other statins at 80 mg or with drug interactions)",
 "Myalgia (อุบัติการณ์ต่ำกว่า Statin อื่น)": "Myalgia (lower incidence than other statins)",
 "Rhabdomyolysis (พบน้อยมาก)": "Rhabdomyolysis (very rare)",
 "Hepatotoxicity (เมื่อใช้ร่วมกับ Statin)": "Hepatotoxicity (when combined with a statin)",
 "Gallstones (นิ่วถุงน้ำดี)": "Gallstones",
 "Myopathy / Rhabdomyolysis (ต่ำมากเมื่อเทียบกับ Gemfibrozil)": "Myopathy / rhabdomyolysis (very low compared with gemfibrozil)",
 "Severe Rhabdomyolysis (โดยเฉพาะเมื่อมี statin)": "Severe rhabdomyolysis (especially with a statin)",
 "Injection site reaction (แดง คัน ปวด บริเวณที่ฉีด ~3% ใกล้เคียงยาหลอก)": "Injection site reaction (redness, itching, pain; ~3%, similar to placebo)",
 "Injection site adverse reactions (เจ็บ/แดง บริเวณที่ฉีด ~8%)": "Injection site adverse reactions (pain/redness; ~8%)",
 "Hyperuricemia (กรดยูริกในเลือดสูงขึ้นเฉลี่ย 0.8 mg/dL)": "Hyperuricemia (mean serum uric acid rise 0.8 mg/dL)",
 "Gout flare (กำเริบของโรคเกาต์ ~1.5%)": "Gout flare (~1.5%)",
 "Tendon rupture (เอ็นฉีกขาด เช่น Achilles tendon ~0.5%)": "Tendon rupture (e.g. Achilles tendon, ~0.5%)",
 "Atrial Fibrillation / Flutter (AF ที่ต้องนอนโรงพยาบาล 3% เทียบกับยาหลอก 2%)": "Atrial fibrillation / flutter (hospitalisation 3% vs 2% on placebo)",
 "Serious bleeding events (พบน้อย)": "Serious bleeding events (uncommon)",
 "Constipation (ท้องผูกพบบ่อย)": "Constipation (common)",
 "Hyperchloremic metabolic acidosis (เมื่อใช้ขนาดสูง)": "Hyperchloremic metabolic acidosis (at high doses)",
 "Hyperuricemia / อาการกำเริบของโรคเกาต์ (Gout flares)": "Hyperuricemia / gout flares",
 "ปวดกล้ามเนื้อ (พบน้อยกว่า statin มาก)": "Muscle pain (much less common than with statins)",
 "Tendon rupture (เอ็นร้อยหวายขาด โดยเฉพาะผู้สูงอายุหรือใช้สเตียรอยด์)": "Tendon rupture (Achilles tendon, especially in the elderly or with steroids)",
 "Fishy taste / เรอมีกลิ่นคาวปลา (Erutaction)": "Fishy taste / fishy eructation",
 "Dyspepsia / แน่นท้อง": "Dyspepsia / bloating",
 "Atrial Fibrillation (เพิ่มความเสี่ยง AF เล็กน้อยที่ขนาด 4 g/day)": "Atrial fibrillation (small increase at 4 g/day)",
 "Gallstones (นิ่วในถุงน้ำดี)": "Gallstones",
 "Constipation (พบน้อยกว่า Cholestyramine มาก)": "Constipation (much less than cholestyramine)",
 "Hypertriglyceridemia-induced pancreatitis (หาก baseline TG สูง)": "Hypertriglyceridemia-induced pancreatitis (if baseline TG is high)",
 "Fatal Rhabdomyolysis (อัตราการเสียชีวิตสูงกว่า statin อื่น 50 เท่า)": "Fatal rhabdomyolysis (death rate 50-fold higher than other statins)",
 "Flushing / หน้าแดง ร้อนวูบวาบ คันตามผิวหนัง (mediated by PGD2)": "Flushing / hot flashes / skin itching (mediated by PGD2)",
 "Hyperglycemia / น้ำตาลขึ้น": "Hyperglycemia",
 "Hyperuricemia / ยูริกขึ้น": "Hyperuricemia",
 "Hepatotoxicity (พบบ่อยในสูตร Sustained Release ทั่วไป แต่สูตร ER Niaspan พบน้อยกว่า)": "Hepatotoxicity (common with generic sustained-release forms, less with ER Niaspan)",
 "Diarrhea / Steatorrhea (ถ่ายเป็นมัน)": "Diarrhea / steatorrhea (fatty stools)",
 "Hepatotoxicity (Black Box Warning: ไขมันพอกตับรุนแรงและเอนไซม์ตับขึ้นสูง)": "Hepatotoxicity (boxed warning: severe hepatic steatosis and raised liver enzymes)",
 "ยานอกบัญชี มักเลือกใช้ในผู้ป่วยเบาหวาน/เสี่ยงเบาหวานสูง หรือมี drug interactions หลายตัว": "Non-NLEM; often chosen in diabetic or high diabetes-risk patients, or those on many interacting drugs",
 "ยานอกบัญชี ปัจจุบันใช้น้อยลง มักใช้ในรายที่ทนยาตัวอื่นไม่ได้หรือมีปัญหาไต/ตับจำเพาะ": "Non-NLEM; now less used, mainly when other drugs are not tolerated or with specific renal/hepatic problems",
 "ช่วยเพิ่มความร่วมมือในการกินยา (Adherence) เม็ดเดียววันละครั้ง": "Improves adherence with one tablet once daily",
 "สูตรผสมที่ลด LDL ได้สูงสุดถึง 65-72%": "Combination that lowers LDL by up to 65-72%",
 "ใช้ใน Very High-risk ASCVD ASCVD หรือ HeFH ที่ได้ Max Statin + Ezetimibe แล้ว LDL ยังไม่ถึงเป้าหมาย หรือ Severe Statin Intolerance": "Use in very high-risk ASCVD or HeFH not at LDL goal on maximum statin + ezetimibe, or with severe statin intolerance",
 "ลดความเสี่ยง Major Adverse Cardiovascular Events (MACE) ในผู้ป่วยหลัง Acute Coronary Syndrome": "Reduces major adverse cardiovascular events (MACE) after acute coronary syndrome",
 "นวัตกรรมชีววัตถุ siRNA ฉีดเพียงปีละ 2 ครั้งโดยแพทย์/พยาบาล": "Innovative siRNA therapy given only twice a year by a doctor/nurse",
 "ตัวเลือกอันดับหนึ่งสำหรับผู้ป่วยที่ทน Statin ไม่ได้จากอาการปวดกล้ามเนื้อ (Statin-Intolerant Patients)": "First choice for patients who cannot tolerate statins because of muscle pain (statin-intolerant patients)",
 "ลดอุบัติการณ์โรคหัวใจและหลอดเลือดในผู้ป่วยที่มี Established ASCVD หรือ DM + Risk factors ที่มี TG 135-499 mg/dL ขณะได้รับ Statin": "Reduces cardiovascular events in patients with established ASCVD, or diabetes plus risk factors, with TG 135-499 mg/dL on a statin",
 "ใช้ในหญิงตั้งครรภ์ที่มีไขมันสูงรุนแรง หรือผู้ที่ทนยาตัวอื่นไม่ได้ หรือรักษาอาการคันจาก Cholestasis": "Used in pregnant women with severe hyperlipidemia, in those who cannot tolerate other drugs, or for cholestatic itching",
 "ใช้ในผู้ป่วยที่ไม่สามารถควบคุมระดับ LDL-C ได้ตามเป้าหมายด้วย Statin ขนาดสูง หรือทนผลข้างเคียงของ Statin ขนาดสูงไม่ได้": "For patients not at LDL-C goal on high-dose statin, or who cannot tolerate high-dose statins",
 "ทางเลือกยารับประทานแบบ Non-statin FDC สำหรับผู้ป่วย Statin-intolerant หรือผู้ที่ต้องการลด LDL เพิ่มเติม": "Oral non-statin FDC option for statin-intolerant patients or those needing further LDL reduction",
 "ข้อบ่งใช้หลักคือรักษาภาวะ Severe Hypertriglyceridemia (TG ≥ 500 mg/dL) เพื่อป้องกันตับอ่อนอักเสบเฉียบพลัน (Acute Pancreatitis)": "Main indication is severe hypertriglyceridemia (TG ≥ 500 mg/dL) to prevent acute pancreatitis",
 "ใช้รักษาภาวะไตรกลีเซอไรด์สูงเด่น หรือ Mixed Hyperlipidemia ที่ไม่ตอบสนองต่อการปรับพฤติกรรม": "For predominant hypertriglyceridemia or mixed hyperlipidemia not responding to lifestyle changes",
 "ใช้รักษาภาวะไขมันในเลือดสูงชนิด Severe Hypertriglyceridemia หรือ Mixed Hyperlipidemia": "For severe hypertriglyceridemia or mixed hyperlipidemia",
 "Bile acid sequestrant รุ่นใหม่ที่ไม่ดูดซึมเข้ากระแสเลือด ลด LDL-C และช่วยลดระดับน้ำตาลสะสม HbA1c ในผู้ป่วยเบาหวานชนิดที่ 2": "Newer bile acid sequestrant that is not absorbed into the blood; lowers LDL-C and HbA1c in type 2 diabetes",
 "Statin ตัวแรกของโลกที่ได้รับการรับรองจาก US FDA ในปี 1987 เป็นรากฐานประวัติศาสตร์การรักษาโรคหลอดเลือดหัวใจ": "The first statin approved by the US FDA (1987); a historic foundation of coronary disease treatment",
 "ยาที่เพิ่มระดับ HDL-C ได้สูงที่สุดในประวัติศาสตร์ แต่การศึกษาขนาดใหญ่ (AIM-HIGH และ HPS2-THRIVE) ไม่พบประโยชน์ในการลด CV events เพิ่มเติมเมื่อใช้ร่วมกับ Statin": "The most HDL-C-raising drug in history, but large trials (AIM-HIGH, HPS2-THRIVE) showed no additional CV benefit on top of statins",
 "นวัตกรรมชีววัตถุแอนติบอดีสำหรับผู้ป่วยโรคทางพันธุกรรมไขมันสูงรุนแรง Homozygous Familial Hypercholesterolemia (HoFH) อายุตั้งแต่ 5 ปีขึ้นไป": "Antibody biologic for severe genetic hypercholesterolemia: homozygous familial hypercholesterolemia (HoFH), age 5 years and older",
 "ใช้เฉพาะในผู้ป่วย Homozygous Familial Hypercholesterolemia (HoFH) ภายใต้โปรแกรมติดตามความปลอดภัยพิเศษ REMS": "Only for homozygous familial hypercholesterolemia (HoFH), under the special REMS safety program",
 "⚠️ อาจเพิ่ม Triglycerides 10% - 20% (ห้ามใช้หาก TG > 300-400 mg/dL)": "⚠️ May raise triglycerides 10% - 20% (do not use if TG > 300-400 mg/dL)",
 "ไม่มีผลเปลี่ยนแปลงอย่างมีนัยสำคัญ": "No significant change",
 "Withdrawn Drug (ถอนทะเบียนทั่วโลก สิงหาคม 2544)": "Withdrawn drug (worldwide, August 2001)",
 "ขึ้นทะเบียนแล้ว (อย. Lipitor 1C 72/63 - 75/63)": "Registered (Thai FDA Lipitor 1C 72/63 - 75/63)",
 "ขึ้นทะเบียนแล้ว (อย. Crestor 1C 32/57, 33/57)": "Registered (Thai FDA Crestor 1C 32/57, 33/57)",
 "ขึ้นทะเบียนแล้ว (อย. Zocor 1C 32/55, 34/55, 35/55)": "Registered (Thai FDA Zocor 1C 32/55, 34/55, 35/55)",
 "ขึ้นทะเบียนแล้ว (อย. Livalo 1C 53/54 [2 mg], 1C 29/64 [4 mg])": "Registered (Thai FDA Livalo 1C 53/54 [2 mg], 1C 29/64 [4 mg])",
 "ขึ้นทะเบียนแล้ว (อย. Mevalotin Protect 1C 115/56, 116/56)": "Registered (Thai FDA Mevalotin Protect 1C 115/56, 116/56)",
 "ยกเลิกทะเบียนแล้ว (อย. Lescol 1C 205/41, 206/41 ยกเลิก 2546; Lescol XL 1C 126/47 ยกเลิก)": "Registration cancelled (Thai FDA Lescol 1C 205/41, 206/41 cancelled 2003; Lescol XL 1C 126/47 cancelled)",
 "ขึ้นทะเบียนแล้ว (อย. Ezetrol 1C 24/47)": "Registered (Thai FDA Ezetrol 1C 24/47)",
 "ขึ้นทะเบียนแล้ว (อย. Atozet 2C 8/61, 10/64, 11/64)": "Registered (Thai FDA Atozet 2C 8/61, 10/64, 11/64)",
 "ขึ้นทะเบียนแล้ว (อย. Ezuvas 2C 2/67, 3/67, 4/67)": "Registered (Thai FDA Ezuvas 2C 2/67, 3/67, 4/67)",
 "ขึ้นทะเบียนแล้ว (อย. Lipanthyl 200 micronized 1C 206/53)": "Registered (Thai FDA Lipanthyl 200 micronized 1C 206/53)",
 "ขึ้นทะเบียนแล้ว (อย. Lopid 1A 420/40, 421/40; Lopid O.D. 1C 308/51)": "Registered (Thai FDA Lopid 1A 420/40, 421/40; Lopid O.D. 1C 308/51)",
 "ขึ้นทะเบียนแล้ว (อย. Repatha 1C 4/62)": "Registered (Thai FDA Repatha 1C 4/62)",
 "ขึ้นทะเบียนแล้ว (อย. Sybrava 1C 15001/66)": "Registered (Thai FDA Sybrava 1C 15001/66)",
 "ขึ้นทะเบียนแล้ว (อย. Nexletol 1C 15011/67)": "Registered (Thai FDA Nexletol 1C 15011/67)",
 "ขึ้นทะเบียนแล้ว (อย. Epadel S900 1C 83/63)": "Registered (Thai FDA Epadel S900 1C 83/63)",
 "ยกเลิกทะเบียนแล้ว (อย. Questran 1A 1469/28, 1B 52/29 ยกเลิก 2537; Questran Light 1C 19/52 ยกเลิก 2556)": "Registration cancelled (Thai FDA Questran 1A 1469/28, 1B 52/29 cancelled 1994; Questran Light 1C 19/52 cancelled 2013)",
 "ขึ้นทะเบียนแล้ว (อย. Vytorin 2C 20/48, 21/48, 22/48)": "Registered (Thai FDA Vytorin 2C 20/48, 21/48, 22/48)",
 "ขึ้นทะเบียนแล้ว (อย. Nexlizet 2C 15025/67)": "Registered (Thai FDA Nexlizet 2C 15025/67)",
 "ขึ้นทะเบียนแล้ว (อย. Omacor 1C 84/55)": "Registered (Thai FDA Omacor 1C 84/55)",
 "ไม่พบ Lipanor ในฐานข้อมูล อย. (ค้นด้วยชื่อการค้า ณ 3 พ.ย. 2569)": "Lipanor not found in the Thai FDA database (searched by trade name on 3 Nov 2026)",
 "เคยนำเข้าเฉพาะคราว (ไม่มีทะเบียนปกติ)": "Previously imported on a case-by-case basis (no regular registration)",
 "หยุดจำหน่ายในญี่ปุ่นตั้งแต่ปี 2563 จากคำตัดสินคดีสิทธิบัตร": "Sales stopped in Japan in 2020 after a patent ruling",
 "ไม่พบผลิตภัณฑ์สูตรผสมนี้ใน KEGG MEDICUS (ตรวจ 21 ธ.ค. 2569)": "No product with this combination found on KEGG MEDICUS (checked 21 Dec 2026)",
 "ไม่พบสูตรผสมนี้ใน KEGG MEDICUS มีเฉพาะ bempedoic acid ชนิดเดี่ยว (ตรวจ 21 ธ.ค. 2569)": "Combination not found on KEGG MEDICUS; only single-agent bempedoic acid is listed (checked 21 Dec 2026)",
 "ไม่พบผลิตภัณฑ์สูตรผสมนี้ในฐานข้อมูล MHRA (ตรวจ 21 ธ.ค. 2569)": "No product with this combination found on MHRA Products (checked 21 Dec 2026)",
 "แนวทางไทย 2567: eGFR 45-59 ไม่เกิน 100 mg/day (nano 72.5); eGFR < 45 หรือปลูกถ่ายไต ไม่ควรใช้ (ฉลากยา: ห้ามใช้เมื่อ eGFR < 30)": "Thai CPG 2567: eGFR 45-59 maximum 100 mg/day (nano-technology 72.5); eGFR below 45 or kidney transplant, do not use (drug label: contraindicated below 30)",
 "แนวทางไทย 2567: eGFR < 45 ไม่เกิน 600 mg/day; ฉลากยา: ห้ามใช้ในไตเสื่อมรุนแรง": "Thai CPG 2567: maximum 600 mg/day below eGFR 45; drug label: contraindicated in severe renal impairment",
 "ไม่พบทะเบียน lovastatin ในฐานข้อมูล อย. (ค้นด้วยชื่อสารสำคัญ ณ 21 ธ.ค. 2569)": "No lovastatin registration in the Thai FDA database (searched by active substance, 21 Dec 2026)",
 "ยกเลิกทะเบียนแล้ว (อย. Lipobay 1C 148/41, 149/41, 66/44 ยกเลิก 2545); ถอนทั่วโลก ส.ค. 2544 (Rhabdomyolysis)": "Registration cancelled (Thai FDA Lipobay 1C 148/41, 149/41, 66/44 cancelled 2002); withdrawn worldwide Aug 2001 (rhabdomyolysis)",
 "ยังไม่ขึ้นทะเบียนในไทย (เข้าถึงเฉพาะราย HoFH ผ่าน Named-Patient Program)": "Not registered in Thailand (access only via named-patient program for HoFH)",
 "ยังไม่ขึ้นทะเบียนในไทย (ใช้เฉพาะทางในผู้ป่วย HoFH)": "Not registered in Thailand (specialist use in HoFH patients)",
 "ไม่พบการขึ้นทะเบียนในญี่ปุ่น (PMDA นิยมใช้ bezafibrate)": "Not registered in Japan (PMDA prefers bezafibrate)",
 "ไม่มีการขึ้นทะเบียนในญี่ปุ่น": "Not registered in Japan",
 "ไม่มีทะเบียนในญี่ปุ่น": "Not registered in Japan",
 "ไม่มีจำหน่ายในญี่ปุ่น": "Not marketed in Japan",
 "ไม่เคยได้รับการขึ้นทะเบียน": "Never approved",
 "ไม่เคยได้รับการขึ้นทะเบียนในสหรัฐฯ (US FDA นิยมใช้ Fenofibrate)": "Never approved in the US (US FDA prefers fenofibrate)",
 "ไม่เคยได้รับการขึ้นทะเบียนในสหรัฐฯ": "Never approved in the US",
 "ลดเล็กน้อย (-5%)": "Slight reduction (-5%)",
 "เพิ่ม 15% - 35% (เพิ่ม HDL ได้สูงสุด)": "Increases 15% - 35% (the strongest HDL-raising effect)",
 "ลด 20% - 30% (เป็นลักษณะเฉพาะของ ANGPTL3 inhibition)": "Reduces 20% - 30% (characteristic of ANGPTL3 inhibition)",
 "Colchicine, Fibrate อื่น (เช่น Fenofibrate), Niacin ≥ 1 g/day: เพิ่มความเสี่ยง Myopathy ชั่งประโยชน์และติดตามอาการกล้ามเนื้อ": "Colchicine, other fibrates (e.g. fenofibrate), niacin ≥ 1 g/day: added myopathy risk; weigh the benefit and watch for muscle symptoms",
 "Colchicine, Fibrate อื่น (เช่น Fenofibrate), Niacin ≥ 1 g/day: เพิ่มความเสี่ยง Myopathy ชั่งประโยชน์และติดตามอาการกล้ามเนื้อ (Niacin ในคนเชื้อสายจีน: ไม่แนะนำ)": "Colchicine, other fibrates (e.g. fenofibrate), niacin ≥ 1 g/day: added myopathy risk; weigh the benefit and watch for muscle symptoms (niacin in Chinese patients: not recommended)",
 "Glecaprevir + Pibrentasvir (HCV): หลีกเลี่ยงการใช้ร่วมกัน": "Glecaprevir + pibrentasvir (HCV): avoid combination",
 "Warfarin: ตรวจ INR ก่อนเริ่มยาและทุกครั้งที่ปรับขนาด": "Warfarin: check INR before starting and after each dose change",
 "ระวังและจำกัดขนาดยาเมื่อใช้ร่วมกับ CYP3A4 inhibitors (เช่น Clarithromycin, Erythromycin, Itraconazole, Ketoconazole, Posaconazole, Voriconazole, Fluconazole, HIV Protease Inhibitors)": "Caution and dose limits with CYP3A4 inhibitors (e.g. clarithromycin, erythromycin, itraconazole, ketoconazole, posaconazole, voriconazole, fluconazole, HIV protease inhibitors)",
 "Clarithromycin, Itraconazole, Darunavir + Ritonavir: ไม่ควรใช้ Atorvastatin เกิน 20 mg/day": "Clarithromycin, itraconazole, darunavir + ritonavir: do not exceed atorvastatin 20 mg/day",
 "Atazanavir + Ritonavir, Lopinavir + Ritonavir, Glecaprevir + Pibrentasvir: ไม่เกิน Rosuvastatin 10 mg/day (เริ่ม 5 mg)": "Atazanavir + ritonavir, lopinavir + ritonavir, glecaprevir + pibrentasvir: do not exceed rosuvastatin 10 mg/day (start 5 mg)",
 "Darunavir + Ritonavir: ใช้ Rosuvastatin ขนาดต่ำสุดเท่าที่จำเป็น และติดตามอาการกล้ามเนื้อ": "Darunavir + ritonavir: use the lowest necessary rosuvastatin dose and watch for muscle symptoms",
 "ห้ามใช้ร่วมกับ: Gemfibrozil, Cyclosporine, Danazol, Itraconazole, Ketoconazole, Posaconazole, Voriconazole, Erythromycin, Clarithromycin, HIV PIs": "Contraindicated with: gemfibrozil, cyclosporine, danazol, itraconazole, ketoconazole, posaconazole, voriconazole, erythromycin, clarithromycin, HIV PIs",
 "Lomitapide: ลดขนาด Simvastatin ลงครึ่งหนึ่ง โดยทั่วไปไม่เกิน 20 mg/day": "Lomitapide: halve the simvastatin dose; usual maximum 20 mg/day",
 "Grapefruit juice: หลีกเลี่ยง": "Grapefruit juice: avoid",
 "Amiodarone, Amlodipine, Ranolazine, Bempedoic acid: ไม่ควรใช้ Simvastatin เกิน 20 mg/day": "Amiodarone, amlodipine, ranolazine, bempedoic acid: do not exceed simvastatin 20 mg/day",
 "Diltiazem, Verapamil, Dronedarone: ไม่ควรใช้ Simvastatin เกิน 10 mg/day": "Diltiazem, verapamil, dronedarone: do not exceed simvastatin 10 mg/day",
 "Amiodarone, Amlodipine, Ranolazine, Bempedoic acid: ไม่ควรใช้ Simvastatin เกิน 20 mg/day (ใช้ไม่เกินสูตร 10/20 mg)": "Amiodarone, amlodipine, ranolazine, bempedoic acid: do not exceed simvastatin 20 mg/day (use no more than the 10/20 mg combination)",
 "Diltiazem, Verapamil, Dronedarone: ไม่ควรใช้ Simvastatin เกิน 10 mg/day (ใช้ไม่เกินสูตร 10/10 mg)": "Diltiazem, verapamil, dronedarone: do not exceed simvastatin 10 mg/day (use no more than the 10/10 mg combination)",
 "Glecaprevir + Pibrentasvir (HCV): ใช้ Pitavastatin ขนาดต่ำสุด": "Glecaprevir + pibrentasvir (HCV): use the lowest pitavastatin dose",
 "Clarithromycin, Erythromycin, Bempedoic acid: ไม่เกิน Pravastatin 40 mg/day": "Clarithromycin, erythromycin, bempedoic acid: do not exceed pravastatin 40 mg/day",
 "Darunavir + Ritonavir: ใช้ Pravastatin ขนาดต่ำสุดเท่าที่จำเป็น และติดตามอาการกล้ามเนื้อ": "Darunavir + ritonavir: use the lowest necessary pravastatin dose and watch for muscle symptoms",
 "Glecaprevir + Pibrentasvir (HCV): ลดขนาด Pravastatin ลงครึ่งหนึ่ง": "Glecaprevir + pibrentasvir (HCV): halve the pravastatin dose",
 "ไม่ผ่าน CYP3A4 จึงแทบไม่มีปฏิกิริยากับ Azoles": "Not metabolized by CYP3A4, so minimal interaction with azoles",
 "Cyclosporine: ไม่เกิน Fluvastatin 20 mg วันละ 2 ครั้ง; ชนิด XL: หลีกเลี่ยง": "Cyclosporine: do not exceed fluvastatin 20 mg twice daily; XL: avoid",
 "Fluconazole (CYP2C9 inhibitor): ไม่เกิน Fluvastatin 20 mg วันละ 2 ครั้ง; ชนิด XL: หลีกเลี่ยง": "Fluconazole (CYP2C9 inhibitor): do not exceed fluvastatin 20 mg twice daily; XL: avoid",
 "Glecaprevir + Pibrentasvir (HCV): ใช้ Fluvastatin ขนาดต่ำสุด": "Glecaprevir + pibrentasvir (HCV): use the lowest fluvastatin dose",
 "ห้ามใช้ร่วมกับ: Itraconazole, Ketoconazole, Posaconazole, Voriconazole, Erythromycin, Clarithromycin, HIV PIs": "Contraindicated with: itraconazole, ketoconazole, posaconazole, voriconazole, erythromycin, clarithromycin, HIV PIs",
 "Gemfibrozil, Cyclosporine, Glecaprevir + Pibrentasvir: หลีกเลี่ยงการใช้ร่วมกัน": "Gemfibrozil, cyclosporine, glecaprevir + pibrentasvir: avoid combination",
 "Diltiazem, Verapamil, Danazol, Dronedarone: ไม่เกิน Lovastatin 20 mg/day (เริ่ม 10 mg)": "Diltiazem, verapamil, danazol, dronedarone: do not exceed lovastatin 20 mg/day (start 10 mg)",
 "Amiodarone: ไม่เกิน Lovastatin 40 mg/day": "Amiodarone: do not exceed lovastatin 40 mg/day",
 "Ranolazine, Grapefruit juice: เพิ่มความเสี่ยง Myopathy ใช้ด้วยความระวัง": "Ranolazine, grapefruit juice: added myopathy risk; use with caution",
 "Lomitapide: พิจารณาลดขนาด Lovastatin": "Lomitapide: consider a lower lovastatin dose",
 "ใช้ร่วมกับ Statin ได้ (เหมาะกว่า Gemfibrozil) แต่เพิ่มความเสี่ยง Myopathy ติดตามอาการกล้ามเนื้อ": "Can be used with statins (preferred over gemfibrozil), but adds myopathy risk; watch for muscle symptoms",
 "Statins: เพิ่มความเสี่ยง Myopathy ติดตามอาการกล้ามเนื้อ; Simvastatin ในคนเชื้อสายจีนไม่แนะนำให้ใช้ร่วม": "Statins: added myopathy risk; watch for muscle symptoms. Not recommended with simvastatin in Chinese patients",
 "80 mg/day (หรือ 20-40 mg หากใช้ร่วมกับยาที่มี interaction)": "80 mg/day (or 20-40 mg if taken with interacting drugs)",
 "Glucuronidation (ไม่ยับยั้ง OATP1B1 จึงเหมาะกว่า Gemfibrozil เมื่อใช้ร่วมกับ Statin)": "Glucuronidation (does not inhibit OATP1B1, so preferred over gemfibrozil with statins)",
 "Simvastatin: ลดขนาดลงครึ่งหนึ่งเมื่อเริ่ม Lomitapide โดยทั่วไปไม่เกิน 20 mg/day": "Simvastatin: halve the dose when starting lomitapide; usual maximum 20 mg/day",
 "Lovastatin: พิจารณาลดขนาด": "Lovastatin: consider a lower dose"
};

// RCPT 2024 recommendations shown in the Follow-up tab. s = strength (++ strongly recommend, + recommend, - not recommend, -- strongly not recommend), c = class, l = evidence level
const RCPT_RECS = [
 {
  "id": "addon",
  "titleTh": "ยาเสริมเมื่อ LDL-C ไม่ถึงเป้าหมาย",
  "titleEn": "Add-on therapy when LDL-C is not at goal",
  "items": [
   {
    "th": "Ezetimibe: เพิ่มเมื่อ LDL-C ยังสูงกว่าเป้าหมายแม้ได้ Statin ขนาดสูงสุดที่ทนได้อย่างน้อย 2-3 เดือน",
    "en": "Ezetimibe: add when LDL-C stays above target despite the maximum tolerated statin for at least 2-3 months",
    "s": "+",
    "c": "I",
    "l": "A"
   },
   {
    "th": "ACS: เพิ่ม Ezetimibe ภายใน 4-6 สัปดาห์หากยังไม่ถึงเป้าหมาย",
    "en": "ACS: add ezetimibe within 4-6 weeks if the target is not met",
    "s": "+",
    "c": "I",
    "l": "B"
   },
   {
    "th": "CKD ระยะ 4-5 ที่ไม่ได้ฟอกไต และทน Statin ขนาดสูงไม่ได้: เพิ่ม Ezetimibe",
    "en": "CKD stage 4-5 not on dialysis and unable to tolerate high-dose statin: add ezetimibe",
    "s": "+",
    "c": "I",
    "l": "A"
   },
   {
    "th": "ไม่แนะนำให้ใช้ Ezetimibe เดี่ยว ยกเว้นทน Statin ไม่ได้",
    "en": "Ezetimibe monotherapy is not recommended unless statin is not tolerated",
    "s": "-",
    "c": "III",
    "l": "C"
   },
   {
    "th": "PCSK9 inhibitor: ASCVD ที่ LDL-C ≥ 70 mg/dL ทั้งที่ได้ Statin + Ezetimibe",
    "en": "PCSK9 inhibitor: established ASCVD with LDL-C ≥ 70 mg/dL on statin + ezetimibe",
    "s": "+",
    "c": "I",
    "l": "A"
   },
   {
    "th": "PCSK9 inhibitor: ทน Statin ไม่ได้ (ร่วมกับ Ezetimibe)",
    "en": "PCSK9 inhibitor: statin intolerance (with ezetimibe)",
    "s": "+",
    "c": "I",
    "l": "A"
   },
   {
    "th": "PCSK9 inhibitor: FH ที่ LDL-C ≥ 100 mg/dL",
    "en": "PCSK9 inhibitor: FH with LDL-C ≥ 100 mg/dL",
    "s": "+",
    "c": "IIa",
    "l": "A"
   },
   {
    "th": "PCSK9 inhibitor: เบาหวานความเสี่ยงสูงที่ LDL-C ยังเกินเป้าหมายแม้ได้ Statin สูงสุด + Ezetimibe",
    "en": "PCSK9 inhibitor: high-risk diabetes above target on maximum statin + ezetimibe",
    "s": "+",
    "c": "I",
    "l": "A"
   },
   {
    "th": "Bempedoic acid + Ezetimibe: เมื่อมีผลข้างเคียงจาก Statin",
    "en": "Bempedoic acid + ezetimibe: when statins cause adverse effects",
    "s": "+",
    "c": "IIb",
    "l": "B"
   },
   {
    "th": "Cholestyramine: เสริมได้เมื่อใช้ PCSK9 inhibitor ไม่ได้",
    "en": "Cholestyramine: may be added when a PCSK9 inhibitor cannot be used",
    "s": "+",
    "c": "IIb",
    "l": "C"
   }
  ]
 },
 {
  "id": "tg",
  "titleTh": "ไตรกลีเซอไรด์สูง",
  "titleEn": "High triglycerides",
  "items": [
   {
    "th": "Fibrate: TG ขณะอดอาหาร > 500 mg/dL เพื่อป้องกันตับอ่อนอักเสบเฉียบพลัน",
    "en": "Fibrate: fasting TG > 500 mg/dL to prevent acute pancreatitis",
    "s": "++",
    "c": "I",
    "l": "A"
   },
   {
    "th": "Omega-3 ขนาด > 2 g/วัน: เมื่อ TG > 500 mg/dL",
    "en": "Omega-3 > 2 g/day: when TG > 500 mg/dL",
    "s": "+",
    "c": "IIa",
    "l": "A"
   },
   {
    "th": "EPA บริสุทธิ์ 4 g/วัน: ผู้ป่วยเสี่ยงสูงที่ TG ยัง 150-499 mg/dL หลังได้ Statin",
    "en": "Pure EPA 4 g/day: high-risk patients with TG still 150-499 mg/dL on a statin",
    "s": "+",
    "c": "IIa",
    "l": "B"
   },
   {
    "th": "Pure EPA: เบาหวานอายุ ≥ 40 ปี ปัจจัยเสี่ยง ≥ 1 ข้อ LDL-C ถึงเป้าแล้วแต่ TG ยังสูง",
    "en": "Pure EPA: diabetes age ≥ 40 with ≥ 1 risk factor, LDL-C at target but TG still high",
    "s": "+",
    "c": "IIa",
    "l": "B"
   },
   {
    "th": "ไม่แนะนำให้ใช้ Gemfibrozil ร่วมกับ Statin",
    "en": "Gemfibrozil with a statin is not recommended",
    "s": "-",
    "c": "III",
    "l": "B"
   },
   {
    "th": "เบาหวาน: ไม่แนะนำเพิ่ม Fibrate หรือ Niacin กับ Statin เพื่อลด TG",
    "en": "Diabetes: adding a fibrate or niacin to a statin to lower TG is not recommended",
    "s": "-",
    "c": "III",
    "l": "A"
   },
   {
    "th": "ห้ามใช้ Cholestyramine เมื่อ TG > 500 mg/dL",
    "en": "Cholestyramine when TG > 500 mg/dL: strongly not recommended",
    "s": "--",
    "c": "III",
    "l": "C"
   }
  ]
 },
 {
  "id": "special",
  "titleTh": "กลุ่มผู้ป่วยพิเศษ",
  "titleEn": "Special populations",
  "items": [
   {
    "th": "CKD ระยะ 3b-5: ระวังการใช้ Statin ขนาดสูงเมื่อการทำงานของไตลดลง",
    "en": "CKD stage 3b-5: use caution with high-intensity statins as kidney function declines",
    "s": "++",
    "c": "I",
    "l": "A"
   },
   {
    "th": "CKD ระยะ ≥ 3a อายุ ≥ 50 ปี LDL-C ≥ 100: เป้าหมาย < 100 mg/dL หรือลด ≥ 30% ด้วย Statin ขนาดต่ำ-ปานกลาง หรือ Statin + Ezetimibe",
    "en": "CKD stage ≥ 3a, age ≥ 50, LDL-C ≥ 100: target < 100 mg/dL or ≥ 30% reduction with low-to-moderate statin or statin + ezetimibe",
    "s": "++",
    "c": "I",
    "l": "A"
   },
   {
    "th": "ฟอกไต: ไม่แนะนำให้เริ่ม Statin หรือ Statin + Ezetimibe ใหม่",
    "en": "Dialysis: starting a statin or statin + ezetimibe is not recommended",
    "s": "-",
    "c": "III",
    "l": "B"
   },
   {
    "th": "ใช้ Statin อยู่แล้วและเริ่มฟอกไต: ให้ใช้ต่อได้",
    "en": "Already on a statin when dialysis starts: continue it",
    "s": "+",
    "c": "IIa",
    "l": "C"
   },
   {
    "th": "ปลูกถ่ายไต: ใช้ Statin ขนาดที่เหมาะสม",
    "en": "Kidney transplant: statin at an appropriate dose",
    "s": "+",
    "c": "IIa",
    "l": "B"
   },
   {
    "th": "ACS ที่อายุ > 75 ปีหรือทนขนาดสูงไม่ได้: ให้ Statin ขนาดปานกลาง",
    "en": "ACS with age > 75 or intolerance: use a moderate-intensity statin",
    "note": { "th": "อายุ > 75 ปี: ระวังการใช้ Statin ขนาดสูง (หมายเหตุในภาคผนวก ไม่ระบุเกรด)", "en": "Age > 75: caution with high-intensity statins (appendix note, no grade given)" },
    "s": "++",
    "c": "I",
    "l": "A"
   }
  ]
 }
];

// Where the reference data was last checked (shown in the drug detail "Sources" box)
const DLD_SOURCES = [
 {
  "id": "pema",
  "th": "ฉลากยา Parmodia (Kowa SmPC สิงคโปร์ ฉบับ 18 พ.ย. 2022) และการศึกษา PROMINENT (N Engl J Med 2022;387:1923)",
  "en": "Parmodia label (Kowa SmPC, Singapore, revised 18 Nov 2022) and PROMINENT (N Engl J Med 2022;387:1923)",
  "date": "2026-12-22"
 },
 {
  "id": "rcpt",
  "th": "แนวทางเวชปฏิบัติ RCPT 2024 (Asian Biomedicine): เป้าหมาย LDL-C, ความแรง Statin (ตาราง A1.1), ยาเสริม, TG, กลุ่มพิเศษ",
  "en": "RCPT 2024 CPG (Asian Biomedicine): LDL-C targets, statin intensity (Table A1.1), add-on therapy, TG, special populations",
  "date": "2026-11-02"
 },
 {
  "id": "aha",
  "th": "AHA/ACC 2018 (ตรวจสอบระดับความแรง Statin ซ้ำ)",
  "en": "AHA/ACC 2018 (cross-check of statin intensity)",
  "date": "2026-11-02"
 },
 {
  "id": "rama",
  "th": "สูตร Rama Thai CV Risk Score v2.5 (formular.js, 2021)",
  "en": "Rama Thai CV Risk Score v2.5 equation (formular.js, 2021)",
  "date": "2026-11-02"
 },
 {
  "id": "nlem",
  "th": "บัญชียาหลักแห่งชาติ พ.ศ. 2569 (ประกาศ 12 ก.พ. 2569) หมวด 2.12",
  "en": "National List of Essential Medicines 2569 (announced 12 Feb 2026), section 2.12",
  "date": "2026-11-03"
 },
 {
  "id": "fda",
  "th": "ฐานข้อมูลทะเบียนตำรับยา อย. (ค้นด้วยชื่อการค้า)",
  "en": "Thai FDA drug registration database (searched by trade name)",
  "date": "2026-11-03"
 },
 {
  "id": "mims",
  "th": "MIMS Thailand (รายชื่อยี่ห้อ)",
  "en": "MIMS Thailand (brand lists)",
  "date": "2026-11-03"
 }
];

// Drugs whose Thai FDA registration could not be confirmed (see DLD_SOURCES)
const DLD_UNVERIFIED = {"ciprofibrate":["reg"]};

// LDL lowering simulator. Every figure is from the abstract of a cited trial (PubMed, checked 2026-12-21).
// Nothing is calculated for combinations: they show a trial figure or "unknown".
// Ranges are [low, high] % LDL-C reduction. alone = from untreated LDL-C; on = further lowering on top of a statin.
const LDL_AGENTS = [
  { id: 'statin_low', group: 'statin', name: 'Low-intensity statin', alone: [18, 18], on: null,
    trials: [{ text: 'MEGA (Lancet 2006): pravastatin 10-20 mg, -18%', doi: '10.1016/S0140-6736(06)69472-5' }] },
  { id: 'statin_mod', group: 'statin', name: 'Moderate-intensity statin', alone: [38, 38], on: null,
    trials: [{ text: 'CURVES (Am J Cardiol 1998): atorvastatin 10 mg, -38%', doi: '10.1016/s0002-9149(97)00965-x' }] },
  { id: 'statin_high', group: 'statin', name: 'High-intensity statin', alone: [51, 51], on: null,
    trials: [{ text: 'CURVES (Am J Cardiol 1998): atorvastatin 40 mg, -51%', doi: '10.1016/s0002-9149(97)00965-x' }] },
  { id: 'ezetimibe', group: 'ezetimibe', name: 'Ezetimibe 10 mg', alone: [18.6, 18.6], on: [23, 23],
    trials: [{ text: 'On statin: IMPROVE-IT (NEJM 2015), simvastatin, LDL-C 69.5 to 53.7 mg/dL', doi: '10.1056/NEJMoa1410489' },
      { text: 'Alone: Pandor meta-analysis (J Intern Med 2009)', doi: '10.1111/j.1365-2796.2008.02062.x' }] },
  { id: 'bempedoic', group: 'bempedoic', name: 'Bempedoic acid 180 mg', alone: [21, 21], on: [18, 18],
    trials: [{ text: 'On statin: CLEAR Harmony (NEJM 2019)', doi: '10.1056/NEJMoa1803917' },
      { text: 'Statin-intolerant: CLEAR Outcomes (NEJM 2023)', doi: '10.1056/NEJMoa2215024' }] },
  { id: 'pcsk9_mab', group: 'pcsk9', name: 'PCSK9 antibody (evolocumab, alirocumab)', alone: [55, 57], on: [59, 59],
    trials: [{ text: 'On statin: FOURIER (NEJM 2017), evolocumab', doi: '10.1056/NEJMoa1615664' },
      { text: 'Alone: MENDEL-2 (J Am Coll Cardiol 2014), evolocumab', doi: '10.1016/j.jacc.2014.03.018' }] },
  { id: 'inclisiran', group: 'pcsk9', name: 'Inclisiran', alone: null, on: [50, 52],
    trials: [{ text: 'On statin: ORION-10 / ORION-11 (NEJM 2020), day 510', doi: '10.1056/NEJMoa1912387' }] }
];

// Combinations tested directly. statin: allowed intensities, or 'any' (statin or none). add: the non-statin drugs.
// kind total = from untreated LDL-C; addon = further lowering on top of background therapy.
const LDL_COMBOS = [
  { statin: ['statin_mod'], add: ['ezetimibe'], kind: 'total', range: [50, 50],
    trials: [{ text: 'Atorvastatin 10 mg + ezetimibe (Ballantyne, Circulation 2003)', doi: '10.1161/01.CIR.0000068312.21969.C8' }] },
  { statin: ['statin_high'], add: ['ezetimibe'], kind: 'total', range: [60, 70],
    trials: [{ text: 'Atorvastatin + ezetimibe, up to -60% (Ballantyne, Circulation 2003)', doi: '10.1161/01.CIR.0000068312.21969.C8' },
      { text: 'Rosuvastatin 40 mg + ezetimibe, -70% (EXPLORER, Am J Cardiol 2007)', doi: '10.1016/j.amjcard.2006.10.022' }] },
  { statin: ['statin_low', 'statin_mod', 'statin_high'], add: ['bempedoic'], kind: 'addon', range: [18, 18],
    trials: [{ text: 'CLEAR Harmony (NEJM 2019)', doi: '10.1056/NEJMoa1803917' }] },
  { statin: ['statin_mod', 'statin_high'], add: ['pcsk9_mab'], kind: 'addon', range: [63, 75],
    trials: [{ text: 'Evolocumab + statin, 12 weeks (LAPLACE-2, JAMA 2014)', doi: '10.1001/jama.2014.4030' }] },
  { statin: ['statin_low', 'statin_mod', 'statin_high'], add: ['inclisiran'], kind: 'addon', range: [50, 52],
    trials: [{ text: 'ORION-10 / ORION-11 (NEJM 2020)', doi: '10.1056/NEJMoa1912387' }] },
  { statin: 'any', add: ['bempedoic', 'ezetimibe'], kind: 'addon', range: [38, 38],
    trials: [{ text: 'Bempedoic acid + ezetimibe fixed dose (Ballantyne, Eur J Prev Cardiol 2020)', doi: '10.1177/2047487319864671' }] }
];
// minimum % reduction that goes with each risk tier's target (RCPT 2024, same wording as RISK_CATEGORIES)
const LDL_MIN_REDUCTION = { ascvd: 50, acs: 50, high: 50, ldl190: 50, moderate: 30, low: 30 };

// The trial figure for a selection: { kind: 'none' | 'total' | 'addon' | 'unknown', range, trials }
function ldlFigure(ids) {
  const picked = LDL_AGENTS.filter(a => ids.includes(a.id));
  if (!picked.length) return { kind: 'none', range: [0, 0], trials: [] };
  if (picked.length === 1) {
    const a = picked[0];
    return a.alone ? { kind: 'total', range: a.alone, trials: a.trials } : { kind: 'unknown', trials: [] };
  }
  const statin = picked.find(a => a.group === 'statin');
  const add = picked.filter(a => a.group !== 'statin').map(a => a.id).sort().join();
  const c = LDL_COMBOS.find(x => [...x.add].sort().join() === add && (x.statin === 'any' || (statin && x.statin.includes(statin.id))));
  return c ? { kind: c.kind, range: c.range, trials: c.trials } : { kind: 'unknown', trials: [] };
}

// When a selection has no trial figure: the combinations with one that share its add-on drugs, closest first
function ldlNearby(ids) {
  if (ldlFigure(ids).kind !== 'unknown') return [];
  const picked = LDL_AGENTS.filter(a => ids.includes(a.id));
  const adds = picked.filter(a => a.group !== 'statin').map(a => a.id);
  const statin = picked.find(a => a.group === 'statin');
  const score = (c) => c.add.filter(x => adds.includes(x)).length * 10 - c.add.filter(x => !adds.includes(x)).length
    + (statin && c.statin !== 'any' && c.statin.includes(statin.id) ? 1 : 0);
  return LDL_COMBOS.filter(c => c.add.some(x => adds.includes(x))).sort((a, b) => score(b) - score(a));
}

// Average LDL-C reduction by regimen, read from Figure 2 of the 2025 ESC/EAS focused update
// (doi 10.1093/eurheartj/ehaf190). Approximate class averages, shown beside trial figures, never instead of them.
// Keys are the agent ids, sorted. The figure has no low-intensity statin and no inclisiran.
const ESC_AVERAGE = {
  'statin_mod': 30, 'statin_high': 50, 'ezetimibe': 20, 'bempedoic': 23, 'pcsk9_mab': 60,
  'bempedoic,ezetimibe': 38, 'ezetimibe,statin_high': 60, 'bempedoic,statin_high': 58,
  'bempedoic,ezetimibe,statin_high': 68, 'ezetimibe,pcsk9_mab': 70, 'bempedoic,ezetimibe,pcsk9_mab': 75,
  'pcsk9_mab,statin_high': 75, 'ezetimibe,pcsk9_mab,statin_high': 80,
  'bempedoic,ezetimibe,pcsk9_mab,statin_high': 86
};
const escAverage = (ids) => ESC_AVERAGE[[...ids].sort().join()] || null;

// Projected LDL-C and target status; only a 'total' figure (or no drug) can be projected from untreated LDL-C
const SIM_EXTRA = {
 "esc": [
  {
   "id": "vhr",
   "nameTh": "ความเสี่ยงสูงมาก (รวม ASCVD)",
   "nameEn": "Very high risk (includes ASCVD)",
   "target": 55,
   "minPct": 50
  },
  {
   "id": "recurrent",
   "nameTh": "เกิดเหตุการณ์ซ้ำใน 2 ปี (IIb)",
   "nameEn": "Second event within 2 years (IIb)",
   "target": 40,
   "minPct": 0
  },
  {
   "id": "high",
   "nameTh": "ความเสี่ยงสูง",
   "nameEn": "High risk",
   "target": 70,
   "minPct": 50
  },
  {
   "id": "moderate",
   "nameTh": "ความเสี่ยงปานกลาง",
   "nameEn": "Moderate risk",
   "target": 100,
   "minPct": 0
  },
  {
   "id": "low",
   "nameTh": "ความเสี่ยงต่ำ",
   "nameEn": "Low risk",
   "target": 116,
   "minPct": 0
  }
 ],
 "acc": [
  {
   "id": "vhr",
   "nameTh": "ASCVD ความเสี่ยงสูงมาก",
   "nameEn": "ASCVD, very high risk",
   "target": 55,
   "minPct": 0
  },
  {
   "id": "ascvd",
   "nameTh": "ASCVD ที่ไม่ใช่ความเสี่ยงสูงมาก",
   "nameEn": "ASCVD, not very high risk",
   "target": 70,
   "minPct": 50
  },
  {
   "id": "sevfh",
   "nameTh": "LDL-C ≥ 190 + HeFH/ปัจจัยเสี่ยง/CAC",
   "nameEn": "LDL-C ≥ 190 with HeFH/risk features",
   "target": 70,
   "minPct": 0
  },
  {
   "id": "sev",
   "nameTh": "LDL-C ≥ 190 ไม่มีปัจจัยเพิ่ม",
   "nameEn": "LDL-C ≥ 190, no added features",
   "target": 100,
   "minPct": 0
  },
  {
   "id": "dmrf",
   "nameTh": "เบาหวาน + ปัจจัยเสี่ยงหลายข้อ",
   "nameEn": "Diabetes with multiple risk factors",
   "target": 70,
   "minPct": 50
  },
  {
   "id": "dm",
   "nameTh": "เบาหวาน อายุ 40-75 ปี",
   "nameEn": "Diabetes aged 40-75",
   "target": 100,
   "minPct": 30
  },
  {
   "id": "p10",
   "nameTh": "PREVENT 10 ปี ≥ 10%",
   "nameEn": "PREVENT 10-year ≥ 10%",
   "target": 70,
   "minPct": 0
  },
  {
   "id": "p3",
   "nameTh": "PREVENT 10 ปี 3 ถึง < 10%",
   "nameEn": "PREVENT 10-year 3% to < 10%",
   "target": 100,
   "minPct": 0
  }
 ]
};
function simGroups(gl) {
  return gl === 'rcpt'
    ? Object.values(RISK_CATEGORIES).map(c => ({ id: c.id, nameTh: c.nameTh, nameEn: c.nameEn, target: c.targetLdlNum, minPct: LDL_MIN_REDUCTION[c.id] }))
    : SIM_EXTRA[gl];
}
function simulateLdl(baseline, ids, riskId, gl = 'rcpt') {
  const f = ldlFigure(ids);
  const { target, minPct } = simGroups(gl).find(x => x.id === riskId);
  const goal = Math.min(target, baseline * (1 - minPct / 100));
  if (f.kind !== 'total' && f.kind !== 'none') return { ...f, target, minPct, goal, projected: null, status: 'unknown', morePct: null };
  const after = (pct) => baseline * (1 - pct / 100);
  const meets = (pct) => after(pct) < target && pct >= minPct;
  const status = meets(f.range[0]) ? 'met' : !meets(f.range[1]) ? 'not' : 'depends';
  const morePct = status === 'met' ? 0 : Math.max((1 - goal / after(f.range[0])) * 100, 0);
  return { ...f, target, minPct, goal, projected: [after(f.range[1]), after(f.range[0])], status, morePct };
}

// Guideline comparison. rows: null = the guideline text has not been read yet (never fill from memory).
// Colours follow the country chips: TH emerald, EU amber, US blue.
const GUIDELINES = [
  { id: 'rcpt', name: 'RCPT 2024', badge: 'bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-950 dark:text-emerald-300 dark:border-emerald-900', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11650434/' },
  { id: 'esc', name: 'ESC/EAS 2025', badge: 'bg-amber-100 text-amber-900 border-amber-200 dark:bg-amber-950 dark:text-amber-300 dark:border-amber-900', url: 'https://doi.org/10.1093/eurheartj/ehaf190' },
  { id: 'acc', name: 'ACC/AHA 2026', badge: 'bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-950 dark:text-blue-300 dark:border-blue-900', url: 'https://doi.org/10.1016/j.jacc.2025.11.016' }
];
const grade = (it) => ({ th: it.th, en: it.en, grade: `${it.s} · ${it.c} · ${it.l}` });
const rcptGroup = (id) => RCPT_RECS.find(g => g.id === id).items.flatMap(it => (it.note ? [grade(it), it.note] : [grade(it)]));
// ESC: 2019 ESC/EAS with the 2025 focused update. ACC: 2026 ACC/AHA (class of recommendation only). PDFs in dld-docs/.
const ESC_ROWS = {
 "ldl": [
  {
   "th": "ความเสี่ยงสูงมาก (รวม ASCVD), ป้องกันทุติยภูมิ: < 55 mg/dL และลด ≥ 50%",
   "en": "Very high risk (includes ASCVD), secondary prevention: < 55 mg/dL and ≥ 50% lowering",
   "grade": "I · A"
  },
  {
   "th": "ความเสี่ยงสูงมาก ป้องกันปฐมภูมิ ไม่มี FH: < 55 mg/dL และลด ≥ 50%",
   "en": "Very high risk, primary prevention without FH: < 55 mg/dL and ≥ 50% lowering",
   "grade": "I · C"
  },
  {
   "th": "เกิดเหตุการณ์หลอดเลือดครั้งที่สองภายใน 2 ปีขณะได้ statin ขนาดสูงสุดที่ทนได้: อาจตั้งเป้า < 40 mg/dL",
   "en": "Second vascular event within 2 years on maximally tolerated statin: a goal of < 40 mg/dL may be considered",
   "grade": "IIb · B"
  },
  {
   "th": "ความเสี่ยงสูง: < 70 mg/dL และลด ≥ 50%",
   "en": "High risk: < 70 mg/dL and ≥ 50% lowering",
   "grade": "I · A"
  },
  {
   "th": "ความเสี่ยงปานกลาง: ควรพิจารณา < 100 mg/dL",
   "en": "Moderate risk: < 100 mg/dL should be considered",
   "grade": "IIa · A"
  },
  {
   "th": "ความเสี่ยงต่ำ: อาจพิจารณา < 116 mg/dL",
   "en": "Low risk: < 116 mg/dL may be considered",
   "grade": "IIb · A"
  }
 ],
 "addon": [
  {
   "th": "ให้ high-intensity statin จนถึงขนาดสูงสุดที่ทนได้เพื่อให้ถึงเป้า",
   "en": "High-intensity statin up to the highest tolerated dose to reach the goal",
   "grade": "I · A"
  },
  {
   "th": "ไม่ถึงเป้าด้วย statin ขนาดสูงสุด: เพิ่ม ezetimibe",
   "en": "Goal not reached on maximal statin: add ezetimibe",
   "grade": "I · B"
  },
  {
   "th": "ป้องกันทุติยภูมิ ความเสี่ยงสูงมาก ยังไม่ถึงเป้าด้วย statin + ezetimibe: เพิ่ม PCSK9 mAb",
   "en": "Very high risk, secondary prevention, not at goal on statin + ezetimibe: add a PCSK9 mAb",
   "grade": "I · A"
  },
  {
   "th": "ผู้ที่ใช้ statin ไม่ได้: ใช้ยา non-statin ที่มีหลักฐานลดเหตุการณ์ (ezetimibe, PCSK9 mAb, bempedoic acid)",
   "en": "Statin not tolerated: non-statin therapy with proven CV benefit (ezetimibe, PCSK9 mAb, bempedoic acid)",
   "grade": "I · A"
  },
  {
   "th": "ความเสี่ยงสูงหรือสูงมาก: ควรพิจารณาเพิ่ม bempedoic acid ร่วมกับ statin ขนาดสูงสุด (มีหรือไม่มี ezetimibe)",
   "en": "High or very high risk: adding bempedoic acid to maximal statin ± ezetimibe should be considered",
   "grade": "IIa · C"
  },
  {
   "th": "ACS ที่ใช้ยาลดไขมันอยู่ก่อนแล้ว: เพิ่มความเข้มข้นของการรักษาระหว่างนอนโรงพยาบาล",
   "en": "ACS already on lipid-lowering therapy: intensify during the index admission",
   "grade": "I · C"
  },
  {
   "th": "ACS ที่ยังไม่เคยรักษาและคาดว่า statin อย่างเดียวไม่ถึงเป้า: ควรพิจารณาเริ่ม high-intensity statin + ezetimibe ระหว่างนอนโรงพยาบาล",
   "en": "Treatment-naive ACS not expected to reach goal on statin alone: high-intensity statin + ezetimibe during admission should be considered",
   "grade": "IIa · B"
  }
 ],
 "tg": [
  {
   "th": "ความเสี่ยงสูงและ TG > 200 mg/dL: statin เป็นยาตัวแรก",
   "en": "High risk with TG > 200 mg/dL: statin is the first drug",
   "grade": "I · B"
  },
  {
   "th": "ความเสี่ยงสูงหรือสูงมาก TG 135-499 mg/dL ขณะได้ statin: ควรพิจารณา icosapent ethyl 2 × 2 g/วัน",
   "en": "High or very high risk, TG 135-499 mg/dL on a statin: icosapent ethyl 2 × 2 g/day should be considered",
   "grade": "IIa · B"
  },
  {
   "th": "ป้องกันปฐมภูมิ ถึงเป้า LDL-C แล้วแต่ TG > 200 mg/dL: อาจเพิ่ม fenofibrate หรือ bezafibrate",
   "en": "Primary prevention at LDL-C goal with TG > 200 mg/dL: fenofibrate or bezafibrate may be added",
   "grade": "IIb · B"
  },
  {
   "th": "ความเสี่ยงสูง ถึงเป้า LDL-C แล้วแต่ TG > 200 mg/dL: อาจเพิ่ม fenofibrate หรือ bezafibrate",
   "en": "High risk at LDL-C goal with TG > 200 mg/dL: fenofibrate or bezafibrate may be added",
   "grade": "IIb · C"
  },
  {
   "th": "TG > 750 mg/dL จาก familial chylomicronaemia syndrome: ควรพิจารณา volanesorsen",
   "en": "TG > 750 mg/dL due to familial chylomicronaemia syndrome: volanesorsen should be considered",
   "grade": "IIa · B"
  }
 ],
 "special": [
  {
   "th": "เบาหวานชนิดที่ 2 ความเสี่ยงสูงมาก: < 55 mg/dL และลด ≥ 50%; ความเสี่ยงสูง: < 70 mg/dL และลด ≥ 50%",
   "en": "Type 2 diabetes: very high risk < 55 mg/dL, high risk < 70 mg/dL, both with ≥ 50% lowering"
  },
  {
   "th": "CKD ระยะ 3-5 ที่ยังไม่ฟอกไต: statin หรือ statin + ezetimibe",
   "en": "Non-dialysis CKD stage 3-5: statin or statin + ezetimibe",
   "grade": "I · A"
  },
  {
   "th": "ฟอกไตและไม่มี ASCVD: ไม่แนะนำให้เริ่ม statin",
   "en": "Dialysis without ASCVD: starting a statin is not recommended",
   "grade": "III · A"
  },
  {
   "th": "FH ความเสี่ยงสูงมากที่ยังไม่ถึงเป้าด้วย statin + ezetimibe: เพิ่ม PCSK9 mAb",
   "en": "Very-high-risk FH not at goal on statin + ezetimibe: add a PCSK9 mAb",
   "grade": "I · C"
  }
 ],
 "lpa": [
  {
   "th": "ควรพิจารณาตรวจ Lp(a) อย่างน้อยหนึ่งครั้งในผู้ใหญ่ทุกคน",
   "en": "Lp(a) measurement should be considered at least once in every adult",
   "grade": "IIa · C"
  },
  {
   "th": "Lp(a) > 50 mg/dL (105 nmol/L) ควรถือเป็นปัจจัยเสริมความเสี่ยง",
   "en": "Lp(a) > 50 mg/dL (105 nmol/L) should be considered a risk-enhancing factor",
   "grade": "IIa · B"
  }
 ]
};
const ACC_ROWS = {
 "ldl": [
  {
   "th": "ASCVD ความเสี่ยงสูงมาก: < 55 mg/dL (non-HDL-C < 85)",
   "en": "ASCVD at very high risk: < 55 mg/dL (non-HDL-C < 85)",
   "grade": "COR 1"
  },
  {
   "th": "ASCVD ที่ไม่ใช่ความเสี่ยงสูงมาก: high-intensity statin ลด ≥ 50% เป้า < 70 mg/dL (non-HDL-C < 100)",
   "en": "ASCVD not at very high risk: high-intensity statin, ≥ 50% lowering, goal < 70 mg/dL (non-HDL-C < 100)",
   "grade": "COR 1"
  },
  {
   "th": "LDL-C ≥ 190 mg/dL ไม่มี ASCVD และไม่มีปัจจัยเสี่ยงเพิ่ม: < 100 mg/dL",
   "en": "LDL-C ≥ 190 mg/dL, no ASCVD or added risk features: < 100 mg/dL",
   "grade": "COR 1"
  },
  {
   "th": "LDL-C ≥ 190 mg/dL ร่วมกับ HeFH, ปัจจัยเสี่ยง ASCVD หรือ coronary calcification: < 70 mg/dL",
   "en": "LDL-C ≥ 190 mg/dL with HeFH, ASCVD risk factors or coronary calcification: < 70 mg/dL",
   "grade": "COR 1"
  },
  {
   "th": "เบาหวาน อายุ 40-75 ปี: moderate-intensity statin ลด 30-49% เป้า < 100 mg/dL",
   "en": "Diabetes aged 40-75: moderate-intensity statin, 30-49% lowering, goal < 100 mg/dL",
   "grade": "COR 1"
  },
  {
   "th": "เบาหวานที่มีปัจจัยเสี่ยง ASCVD หลายข้อ: high-intensity statin ลด ≥ 50% เป้า < 70 mg/dL",
   "en": "Diabetes with multiple ASCVD risk factors: high-intensity statin, ≥ 50% lowering, goal < 70 mg/dL",
   "grade": "COR 2a"
  },
  {
   "th": "ป้องกันปฐมภูมิ PREVENT 10 ปี ≥ 10%: เป้า < 70 mg/dL",
   "en": "Primary prevention, PREVENT 10-year risk ≥ 10%: goal < 70 mg/dL"
  },
  {
   "th": "ป้องกันปฐมภูมิ PREVENT 3 ถึง < 10%: เป้า < 100 mg/dL",
   "en": "Primary prevention, PREVENT 3% to < 10%: goal < 100 mg/dL"
  }
 ],
 "addon": [
  {
   "th": "ASCVD ความเสี่ยงสูงมาก: เพิ่ม ezetimibe และ/หรือ PCSK9 mAb บน statin ขนาดสูงสุดที่ทนได้",
   "en": "ASCVD at very high risk: add ezetimibe and/or a PCSK9 mAb to maximally tolerated statin",
   "grade": "COR 1"
  },
  {
   "th": "ASCVD ความเสี่ยงสูงมาก: สมเหตุผลที่จะเพิ่ม bempedoic acid",
   "en": "ASCVD at very high risk: reasonable to add bempedoic acid",
   "grade": "COR 2a"
  },
  {
   "th": "ASCVD ความเสี่ยงสูงมาก ใช้ evolocumab/alirocumab ไม่ได้หรือต้องการฉีดห่างกว่า: สมเหตุผลที่จะใช้ inclisiran",
   "en": "ASCVD at very high risk, unable to use evolocumab or alirocumab or preferring less frequent dosing: inclisiran is reasonable",
   "grade": "COR 2a"
  },
  {
   "th": "ASCVD ที่ไม่ใช่ความเสี่ยงสูงมาก: สมเหตุผลที่จะเพิ่ม ezetimibe, PCSK9 mAb หรือ bempedoic acid เพื่อให้ถึง < 55 mg/dL",
   "en": "ASCVD not at very high risk: reasonable to add ezetimibe, a PCSK9 mAb or bempedoic acid to reach < 55 mg/dL",
   "grade": "COR 2a"
  }
 ],
 "tg": [
  {
   "th": "อายุ 40-75 ปี ไม่มี ASCVD หรือเบาหวาน TG 150-499 mg/dL: ประเมินความเสี่ยงด้วย PREVENT เพื่อตัดสินใจร่วมเรื่องอาหารและ statin",
   "en": "Aged 40-75 without ASCVD or diabetes, TG 150-499 mg/dL: estimate PREVENT risk to guide the discussion on lifestyle and statin",
   "grade": "COR 1"
  },
  {
   "th": "ASCVD ที่ยังไม่ถึงเป้าบน statin และ TG 150-999 mg/dL: เพิ่มความเข้มข้นของการลด LDL-C",
   "en": "ASCVD above goal on statin with TG 150-999 mg/dL: intensify LDL-C lowering",
   "grade": "COR 1"
  },
  {
   "th": "familial chylomicronemia syndrome และ TG ≥ 1000 mg/dL: olezarsen ร่วมกับการคุมอาหาร",
   "en": "Familial chylomicronemia syndrome with TG ≥ 1000 mg/dL: olezarsen with diet",
   "grade": "COR 1"
  }
 ],
 "special": [
  {
   "th": "CKD ระยะ 3 ขึ้นไปร่วมกับ ASCVD: ลด ≥ 50% เป้า < 55 mg/dL",
   "en": "CKD stage 3 or higher with ASCVD: ≥ 50% lowering, goal < 55 mg/dL",
   "grade": "COR 1"
  },
  {
   "th": "ตั้งครรภ์และ TG ≥ 500 mg/dL: สมเหตุผลที่จะใช้ fibrate (หลังไตรมาสแรก) หรือ omega-3 ethyl esters ขนาดสูง",
   "en": "Pregnancy with TG ≥ 500 mg/dL: fibrate (after the first trimester) or high-dose omega-3 ethyl esters is reasonable",
   "grade": "COR 2a"
  }
 ],
 "lpa": [
  {
   "th": "ตรวจ Lp(a) อย่างน้อยหนึ่งครั้งในผู้ใหญ่ทุกคน",
   "en": "Measure Lp(a) at least once in all adults",
   "grade": "COR 1"
  },
  {
   "th": "Lp(a) ≥ 125 nmol/L (≥ 50 mg/dL): ควบคุมปัจจัยเสี่ยงที่แก้ไขได้ให้ดีตั้งแต่เนิ่น",
   "en": "Lp(a) ≥ 125 nmol/L (≥ 50 mg/dL): optimal early control of modifiable risk factors",
   "grade": "COR 1"
  },
  {
   "th": "ASCVD และ Lp(a) สูงที่ยังไม่ถึงเป้าบน statin ขนาดสูงสุด: เพิ่ม PCSK9 mAb",
   "en": "ASCVD with high Lp(a) above goal on maximal statin: add a PCSK9 mAb",
   "grade": "COR 1"
  }
 ]
};
// Side-by-side table, a short form of the rows below. A cell is [value, condition] in each language;
// null = not in this app's summary. "strict" marks the lowest target, only where the groups really match.
const COMPARE_TABLE = [
 {
  "id": "ldl",
  "th": "เป้าหมาย LDL-C (mg/dL)",
  "en": "LDL-C targets (mg/dL)",
  "rows": [
   {
    "th": "มี ASCVD",
    "en": "Established ASCVD",
    "cells": [
     {
      "th": [
       "< 70",
       "< 55 ถ้าทำได้ · ACS < 55"
      ],
      "en": [
       "< 70",
       "< 55 if feasible · ACS < 55"
      ]
     },
     {
      "th": [
       "< 55",
       "และลด ≥ 50%"
      ],
      "en": [
       "< 55",
       "and ≥ 50% lowering"
      ],
      "grade": "I · A",
      "strict": true
     },
     {
      "th": [
       "< 55",
       "เสี่ยงสูงมาก; อื่น ๆ < 70 และลด ≥ 50%"
      ],
      "en": [
       "< 55",
       "very high risk; others < 70 and ≥ 50% lowering"
      ]
     }
    ]
   },
   {
    "th": "เกิดเหตุการณ์ซ้ำ",
    "en": "Recurrent event",
    "cells": [
     null,
     {
      "th": [
       "< 40",
       "อาจตั้งเป้านี้"
      ],
      "en": [
       "< 40",
       "may be considered"
      ],
      "grade": "IIb · B"
     },
     null
    ]
   },
   {
    "th": "LDL-C ≥ 190 / FH",
    "en": "LDL-C ≥ 190 / FH",
    "cells": [
     {
      "th": [
       "< 100",
       "LDL ≥ 190; ถ้าเป็น FH < 70"
      ],
      "en": [
       "< 100",
       "LDL ≥ 190; FH < 70"
      ]
     },
     {
      "th": [
       "< 70",
       "FH; มี ASCVD หรือปัจจัยเสี่ยงอื่น < 55"
      ],
      "en": [
       "< 70",
       "FH; with ASCVD or another risk factor < 55"
      ]
     },
     {
      "th": [
       "< 100",
       "มี HeFH/ปัจจัยเสี่ยง/CAC < 70"
      ],
      "en": [
       "< 100",
       "with HeFH, risk factors or CAC < 70"
      ]
     }
    ]
   },
   {
    "th": "เบาหวาน",
    "en": "Diabetes",
    "cells": [
     {
      "th": [
       "< 70",
       "ปัจจัยเสี่ยง ≥ 2; 0-1 ข้อ < 100"
      ],
      "en": [
       "< 70",
       "≥ 2 risk factors; 0-1 < 100"
      ]
     },
     {
      "th": [
       "< 70",
       "เสี่ยงสูง; เสี่ยงสูงมาก < 55"
      ],
      "en": [
       "< 70",
       "high risk; very high risk < 55"
      ]
     },
     {
      "th": [
       "< 100",
       "อายุ 40-75; ปัจจัยเสี่ยงหลายข้อ < 70"
      ],
      "en": [
       "< 100",
       "aged 40-75; multiple risk factors < 70"
      ]
     }
    ]
   },
   {
    "th": "CKD (ไม่ฟอกไต)",
    "en": "CKD (no dialysis)",
    "cells": [
     {
      "th": [
       "< 100",
       "ระยะ ≥ 3a อายุ ≥ 50 หรือลด ≥ 30%"
      ],
      "en": [
       "< 100",
       "stage ≥ 3a, age ≥ 50, or ≥ 30% lowering"
      ]
     },
     {
      "th": [
       "< 70",
       "eGFR 30-59; eGFR < 30 ให้ < 55"
      ],
      "en": [
       "< 70",
       "eGFR 30-59; eGFR < 30: < 55"
      ]
     },
     {
      "th": [
       "< 55",
       "ระยะ ≥ 3 ร่วมกับ ASCVD"
      ],
      "en": [
       "< 55",
       "stage ≥ 3 with ASCVD"
      ]
     }
    ]
   },
   {
    "th": "ป้องกันปฐมภูมิตามคะแนนเสี่ยง",
    "en": "Primary prevention by risk score",
    "cells": [
     {
      "th": [
       "< 100",
       "Thai CV ≥ 10%; < 10% เฉพาะเมื่อมีปัจจัยเสริม (IIb)"
      ],
      "en": [
       "< 100",
       "Thai CV ≥ 10%; < 10% only with a risk enhancer (IIb)"
      ]
     },
     {
      "th": [
       "< 70",
       "SCORE2 10-20%; ≥ 20% < 55; 2-10% < 100; < 2% < 116"
      ],
      "en": [
       "< 70",
       "SCORE2 10-20%; ≥ 20%: < 55; 2-10%: < 100; < 2%: < 116"
      ]
     },
     {
      "th": [
       "< 70",
       "PREVENT ≥ 10%; 3-10% < 100"
      ],
      "en": [
       "< 70",
       "PREVENT ≥ 10%; 3-10%: < 100"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "addon",
  "th": "ยาเสริม",
  "en": "Add-on therapy",
  "rows": [
   {
    "th": "ยาเสริมตัวแรก",
    "en": "First add-on",
    "cells": [
     {
      "th": [
       "Ezetimibe",
       ""
      ],
      "en": [
       "Ezetimibe",
       ""
      ],
      "grade": "I · A"
     },
     {
      "th": [
       "Ezetimibe",
       ""
      ],
      "en": [
       "Ezetimibe",
       ""
      ],
      "grade": "I · B"
     },
     {
      "th": [
       "Ezetimibe / PCSK9 mAb",
       "เสี่ยงสูงมาก: อย่างใดอย่างหนึ่งหรือทั้งสอง"
      ],
      "en": [
       "Ezetimibe / PCSK9 mAb",
       "very high risk: one or both"
      ],
      "grade": "COR 1"
     }
    ]
   },
   {
    "th": "PCSK9 mAb",
    "en": "PCSK9 mAb",
    "cells": [
     {
      "th": [
       "LDL ≥ 70",
       "ASCVD บน statin + ezetimibe"
      ],
      "en": [
       "LDL ≥ 70",
       "ASCVD on statin + ezetimibe"
      ],
      "grade": "I · A"
     },
     {
      "th": [
       "ไม่ถึงเป้า",
       "ทุติยภูมิ เสี่ยงสูงมาก บน statin + ezetimibe"
      ],
      "en": [
       "Above goal",
       "secondary, very high risk, on statin + ezetimibe"
      ],
      "grade": "I · A"
     },
     {
      "th": [
       "เสี่ยงสูงมาก",
       "ASCVD"
      ],
      "en": [
       "Very high risk",
       "ASCVD"
      ],
      "grade": "COR 1"
     }
    ]
   },
   {
    "th": "Bempedoic acid",
    "en": "Bempedoic acid",
    "cells": [
     {
      "th": [
       "มีผลข้างเคียง",
       "จาก statin: ร่วมกับ ezetimibe"
      ],
      "en": [
       "Adverse effects",
       "from statin: with ezetimibe"
      ],
      "grade": "IIb · B"
     },
     {
      "th": [
       "ใช้ statin ไม่ได้",
       "หรือเสริมในเสี่ยงสูง/สูงมาก (IIa · C)"
      ],
      "en": [
       "Statin intolerance",
       "or add in high or very high risk (IIa · C)"
      ],
      "grade": "I · B"
     },
     {
      "th": [
       "เสี่ยงสูงมาก",
       "ASCVD"
      ],
      "en": [
       "Very high risk",
       "ASCVD"
      ],
      "grade": "COR 2a"
     }
    ]
   },
   {
    "th": "Inclisiran",
    "en": "Inclisiran",
    "cells": [
     null,
     null,
     {
      "th": [
       "เสี่ยงสูงมาก",
       "เมื่อใช้ PCSK9 mAb ไม่ได้"
      ],
      "en": [
       "Very high risk",
       "when a PCSK9 mAb is not an option"
      ],
      "grade": "COR 2a"
     }
    ]
   }
  ]
 },
 {
  "id": "tg",
  "th": "ไตรกลีเซอไรด์",
  "en": "Triglycerides",
  "rows": [
   {
    "th": "TG สูง",
    "en": "High TG",
    "cells": [
     {
      "th": [
       "TG > 500",
       "ให้ fibrate"
      ],
      "en": [
       "TG > 500",
       "fibrate"
      ],
      "grade": "I · A"
     },
     {
      "th": [
       "TG > 200",
       "ถึงเป้า LDL แล้ว: อาจให้ fenofibrate/bezafibrate"
      ],
      "en": [
       "TG > 200",
       "at LDL goal: fenofibrate or bezafibrate may be used"
      ],
      "grade": "IIb"
     },
     {
      "th": [
       "TG 150-999",
       "ASCVD: ลด LDL ให้เข้มขึ้น"
      ],
      "en": [
       "TG 150-999",
       "ASCVD: intensify LDL lowering"
      ],
      "grade": "COR 1"
     }
    ]
   },
   {
    "th": "EPA ขนาดสูง",
    "en": "High-dose EPA",
    "cells": [
     {
      "th": [
       "TG 150-499",
       "หลังได้ statin: 4 g/วัน"
      ],
      "en": [
       "TG 150-499",
       "after statin: 4 g/day"
      ],
      "grade": "IIa · B"
     },
     {
      "th": [
       "TG 135-499",
       "เสี่ยงสูง: icosapent ethyl 4 g/วัน"
      ],
      "en": [
       "TG 135-499",
       "high risk: icosapent ethyl 4 g/day"
      ],
      "grade": "IIa · B"
     },
     null
    ]
   }
  ]
 },
 {
  "id": "lpa",
  "th": "Lp(a) และไต",
  "en": "Lp(a) and dialysis",
  "rows": [
   {
    "th": "ตรวจ Lp(a)",
    "en": "Measuring Lp(a)",
    "cells": [
     null,
     {
      "th": [
       "1 ครั้ง",
       "ผู้ใหญ่ทุกคน"
      ],
      "en": [
       "Once",
       "every adult"
      ],
      "grade": "IIa · C"
     },
     {
      "th": [
       "1 ครั้ง",
       "ผู้ใหญ่ทุกคน"
      ],
      "en": [
       "Once",
       "every adult"
      ],
      "grade": "COR 1"
     }
    ]
   },
   {
    "th": "Lp(a) สูง",
    "en": "High Lp(a)",
    "cells": [
     null,
     {
      "th": [
       "> 50 mg/dL",
       "105 nmol/L"
      ],
      "en": [
       "> 50 mg/dL",
       "105 nmol/L"
      ],
      "grade": "IIa · B"
     },
     {
      "th": [
       "≥ 50 mg/dL",
       "125 nmol/L"
      ],
      "en": [
       "≥ 50 mg/dL",
       "125 nmol/L"
      ]
     }
    ]
   },
   {
    "th": "ฟอกไต",
    "en": "Dialysis",
    "cells": [
     {
      "th": [
       "ไม่เริ่ม statin",
       ""
      ],
      "en": [
       "No new statin",
       ""
      ],
      "grade": "III · B"
     },
     {
      "th": [
       "ไม่เริ่ม statin",
       "ถ้าไม่มี ASCVD"
      ],
      "en": [
       "No new statin",
       "if no ASCVD"
      ],
      "grade": "III · A"
     },
     null
    ]
   }
  ]
 }
];
const COMPARE_TOPICS = [
  { id: 'ldl', th: 'เป้าหมาย LDL-C', en: 'LDL-C targets', rows: { rcpt: Object.values(RISK_CATEGORIES).map(c => ({ th: `${c.nameTh}: ${c.targetLdl}`, en: `${c.nameEn}: ${c.targetLdlEn}` })), esc: ESC_ROWS.ldl, acc: ACC_ROWS.ldl } },
  { id: 'addon', th: 'ยาเสริม', en: 'Add-on therapy', rows: { rcpt: rcptGroup('addon'), esc: ESC_ROWS.addon, acc: ACC_ROWS.addon } },
  { id: 'tg', th: 'ไตรกลีเซอไรด์', en: 'Triglycerides', rows: { rcpt: rcptGroup('tg'), esc: ESC_ROWS.tg, acc: ACC_ROWS.tg } },
  { id: 'special', th: 'กลุ่มพิเศษ', en: 'Special groups', rows: { rcpt: rcptGroup('special'), esc: ESC_ROWS.special, acc: ACC_ROWS.special } },
  { id: 'lpa', th: 'Lp(a)', en: 'Lp(a)', rows: { rcpt: [{ th: 'ไม่พบในส่วนของแนวทางที่อ่านได้', en: 'Not found in the part of the guideline that was read' }], esc: ESC_ROWS.lpa, acc: ACC_ROWS.lpa } }
];

const APP_VERSION = "v1.7.3";

const DLD_CHANGELOG = [
  {
    version: 'v1.7.3',
    type: 'Feature',
    typeBadge: 'bg-teal-100 text-teal-800 dark:bg-teal-900/60 dark:text-teal-300 border-teal-200 dark:border-teal-700',
    date: '25 ธันวาคม 2569 (2026)',
    dateEn: 'December 25, 2026',
    title: 'เปิดที่ยาที่ค้นหาจากหน้าแรก',
    titleEn: 'Opens at the drug searched on the home page',
    features: [
      'ค้นหาชื่อยาที่หน้าแรกของ MED Library แล้วแตะแอปนี้ แอปจะเปิดที่ยานั้นทันที',
      'Atorvastatin: แก้ป้ายบัญชียาหลักฯ ภาษาอังกฤษเป็นเฉพาะเม็ด 40 mg ตามเงื่อนไข ให้ตรงกับภาษาไทย (เดิมระบุว่าเบิกได้เต็มที่)'
    ],
    featuresEn: [
      'Search for a drug on the MED Library home page and tap this app: it opens at that drug.',
      'Atorvastatin: the English NLEM label now says 40 mg tablet only, with criteria, as in Thai. It said fully covered.'
    ],
    bugs: [],
    bugsEn: []
  },
  {
    version: 'v1.7.2',
    type: 'Design',
    typeBadge: 'bg-teal-100 text-teal-800 dark:bg-teal-900/60 dark:text-teal-300 border-teal-200 dark:border-teal-700',
    date: '24 ธันวาคม 2569 (2026)',
    dateEn: 'December 24, 2026',
    title: 'หน้าตาเหมือนแอปอื่นใน MED Library',
    titleEn: 'Same look as the other MED Library apps',
    features: [
      'สีพื้นหน้าและสีของโหมดมืดเหมือนแอปอื่น เนื้อหาทางคลินิกไม่เปลี่ยน',
      'เลขเวอร์ชันย้ายไปอยู่ด้านล่างของหน้า เหมือนหน้าแรกของ MED Library แตะเพื่อเปิดประวัติการอัปเดตนี้'
    ],
    featuresEn: [
      'Page and dark mode colours now match the other apps. No clinical content changed.',
      'The version number is now at the bottom of the page, as on the MED Library home page. Tap it to open this update log.'
    ],
    bugs: [],
    bugsEn: []
  },
  {
    version: 'v1.7.1',
    type: 'Fact-check',
    typeBadge: 'bg-teal-100 text-teal-800 dark:bg-teal-900/60 dark:text-teal-300 border-teal-200 dark:border-teal-700',
    date: '23 ธันวาคม 2569 (2026)',
    dateEn: 'December 23, 2026',
    title: 'Drug pages and the statin interaction table now agree',
    titleEn: 'Drug pages and the statin interaction table now agree',
    features: [
      'ตารางยาตีกันของ statin: เพิ่ม bempedoic acid และ lomitapide; darunavir + ritonavir ระวังเมื่อใช้กับ rosuvastatin และ pravastatin; fluvastatin XL ให้เลี่ยงเมื่อใช้ cyclosporine หรือ fluconazole',
      'หน้ารายละเอียด statin ทุกตัวแสดงยาตีกันครบตามตาราง'
    ],
    featuresEn: [
      'Statin interaction table: added bempedoic acid and lomitapide; darunavir + ritonavir is now Watch with rosuvastatin and pravastatin; avoid fluvastatin XL with cyclosporine or fluconazole',
      'Every statin page now lists the interactions shown in the table'
    ],
    bugs: [
      'แก้ให้ตรงฉลาก: simvastatin + ezetimibe ห้ามใช้กับ cyclosporine; lovastatin ไม่เกิน 20 mg กับ diltiazem หรือ verapamil; gemfibrozil กับ atorvastatin หรือ lovastatin ให้เลี่ยง; simvastatin เลี่ยง grapefruit juice',
      'ถอนข้อความว่า fenofibrate ร่วมกับ statin หรือ pravastatin ร่วมกับ protease inhibitor "ปลอดภัย" ในรายการยาตีกัน เปลี่ยนเป็นติดตามอาการกล้ามเนื้อ'
    ],
    bugsEn: [
      'Corrected to match labels: simvastatin + ezetimibe is contraindicated with cyclosporine; lovastatin maximum 20 mg with diltiazem or verapamil; gemfibrozil with atorvastatin or lovastatin is Avoid; simvastatin: avoid grapefruit juice',
      'Interaction lists no longer call fenofibrate with statins, or pravastatin with protease inhibitors, "safe"; they now say to watch for muscle symptoms'
    ]
  },
  {
    version: 'v1.7.0',
    type: 'Feature Release',
    typeBadge: 'bg-teal-100 text-teal-800 dark:bg-teal-900/60 dark:text-teal-300 border-teal-200 dark:border-teal-700',
    date: '21 ธันวาคม 2569 (2026)',
    dateEn: 'December 21, 2026',
    title: 'LDL simulator, guideline comparison, PREVENT risk score',
    titleEn: 'LDL simulator, guideline comparison, PREVENT risk score',
    features: [
      'หน้ารายละเอียดยาแสดงความแรงที่ขึ้นทะเบียนในไทย (ตรวจทะเบียน อย. 22 ธ.ค. 2569); ปรับชื่อการค้า lovastatin',
      'ผล TG/HDL ของ fenofibrate และ gemfibrozil ใช้ตัวเลขกลุ่ม fibrate ตามแนวทางไทย 2567 (TG ลด 20-35%, HDL เพิ่ม 6-18%)',
      'เพิ่มอัตราการเกิด rhabdomyolysis ท้ายการ์ดยา (ไม่มีตัวเลขตีพิมพ์ = N/A)',
      'ตรวจกับแนวทางไทย 2567: เพิ่มตารางขนาดสูงสุดตามการทำงานของไตในข้อมูลยา, อายุเบาหวาน ≥ 40, เกณฑ์ LDL ≥, ข้อบ่งชี้ pure EPA, การลอง statin เดิมซ้ำ, นัดตรวจ 4-12 สัปดาห์ และแก้ตัวเลขผลข้างเคียง',
      'Treatment Wizard สร้างใหม่ตามแนวทางไทย 2567: เลือกกลุ่มผู้ป่วย, คิด % ที่ต้องลด, จำกัดขนาดตามไต, ฟอกไต/CKD/เบาหวาน/stroke, เตือน fenofibrate ในไตเสื่อม และแก้ป้าย NLEM',
      'แก้สถานะ: Praluent ในญี่ปุ่นเป็น "เคยมี"; Simva+Eze และ Bempedoic+Eze ในญี่ปุ่น และ Rosuva+Eze ในอังกฤษ เป็น "ไม่เคยมี" (ไม่พบผลิตภัณฑ์)',
      'Lovastatin แสดงเป็น "ไม่เคยขึ้นทะเบียน" ในไทย: ไม่พบทะเบียนในฐานข้อมูล อย.',
      'แสดงผู้รับอนุญาตแยกตามประเทศ (N/A = ยังไม่ได้ตรวจ) และแก้เลขที่คำขอ US ของ Praluent, Roszet กับชื่อ Nexletol ภาษาญี่ปุ่น',
      'ประเทศและสถานะ อย. แสดงแบบเดียวกับ Bronchodilator guide: เริ่มที่ประเทศไทย แสดงชื่อการค้าแยกตามประเทศที่เลือก และปิดได้',
      'เทียบกับ MIMS ไทย: เพิ่มคำเตือน Fusidic acid และ Cyclosporine, หมายเหตุขนาดยาสูงสุด และหมายเหตุทะเบียนยา',
      'ตรวจเนื้อหาเทียบฉลาก FDA สหรัฐฯ และแนวทาง: แก้คำแนะนำในสตรีมีครรภ์ ปฏิกิริยาระหว่างยา การปรับยาในโรคไต และผลต่อไขมันของยาหลายตัว',
      'การติดตาม: เพิ่มการตรวจ AST/ALT ก่อนเริ่มยา และตรวจไขมันทุก 3-12 เดือนเมื่อถึงเป้าหมาย',
      'เปลี่ยนชื่อเป็น Dyslipidemia Guide และคำโปรยระบุแนวทาง RCPT, ESC/EAS, ACC/AHA',
      'ปุ่ม "คะแนนความเสี่ยง" เลือกได้ระหว่าง Thai CV Risk, PREVENT (สหรัฐอเมริกา) และ SCORE2 (ยุโรป อายุ 40-69 ปี)',
      'เลือกยาในรายการแล้วกดปุ่ม "จำลองการลด LDL" ข้างปุ่มเปรียบเทียบ จะแสดงค่าของยาที่เลือกไว้',
      'เพิ่มปุ่มสนับสนุน (PromptPay)',
      'ตรวจทานเนื้อหา: แก้เกรด ACC/AHA (COR 1) สำหรับ ASCVD เสี่ยงสูงมาก, เป้า LDL กลุ่มเสี่ยงต่ำของ RCPT, เกรดคำแนะนำอายุ > 75 ปี, %ลด LDL ของ Atorvastatin + Ezetimibe และขนาด Pravastatin ระดับปานกลาง',
      'ข้อมูลผู้ป่วยใช้ร่วมกันทั้งสามคะแนนความเสี่ยง',
      'เพิ่มหรือลบยาได้จากในตัวจำลอง LDL',
      'ตัวจำลอง LDL: แสดงค่าเฉลี่ยจาก ESC/EAS 2025 (Figure 2) แยกจากตัวเลขจากการศึกษา',
      'ตัวจำลอง LDL: เพิ่มมุมมองตารางสูตรยาและ % ที่ลด LDL (เลือกยาแบบเดียวกับหน้าจำลอง)',
      'ตัวจำลอง LDL: นับ Statin ที่ลด LDL ได้มากกว่าก่อน และเลือกขนาดยาของ Statin ได้',
      'ตัวจำลอง LDL: รวมรายการยาเป็นรายการเดียว แสดงผลลัพธ์ก่อน และพับรายละเอียด',
      'ตัวจำลอง LDL: ส่วนเลือกยาแบบกะทัดรัด',
      'ตัวจำลอง LDL: ผลจำลองและตารางอยู่ในหน้าเดียวกัน',
      'ตัวจำลอง LDL: ตารางแสดงสูตรที่เลือกก่อน สูตรอื่นพับไว้',
      'ตัวจำลอง LDL: สองคอลัมน์บนคอมพิวเตอร์ แถบแสดง LDL เทียบเป้า และช่องกรอกอยู่แถวเดียว',
      'ตัวจำลอง LDL: บอกชัดว่ายาใดไม่ถูกนับ (Statin ครั้งละหนึ่ง) และไฮไลต์แถวที่ตรงในตาราง',
      'ตัวจำลอง LDL: เมื่อไม่มีตัวเลขของสูตรที่เลือก จะแสดงสูตรใกล้เคียงที่มีผลการศึกษา',
      'เพิ่มยา Pemafibrate (Parmodia)',
      'เพิ่มคู่มือปรับพฤติกรรม (LSM) แยกแท็บตามแนวทางไทย 2567, ESC/EAS 2019/2025 และ ACC/AHA 2026 พร้อมตารางเปรียบเทียบ',
      'ตารางยาตีกันของ statin แบบค้นหาได้ ตรวจกับแนวทางไทยและฉลากยาทางการ',
      'เพิ่มระดับราคา (฿) จากราคากลางยา กระทรวงสาธารณสุข (25 ส.ค. 2568) พร้อมการเรียงตามราคา',
      'แผงตัวกรองเปิดและปิดแบบเคลื่อนไหวลื่นไหล',
      'แผงตัวกรองแบ่งเป็นแถว ยา / ทะเบียน / ทางคลินิก และแสดงเครื่องหมายถูกเฉพาะปุ่มที่เปิด',
      'แสดงผู้รับอนุญาตในไทยครบทุกบริษัทพร้อมชื่อการค้า และปิดปุ่มผู้รับอนุญาตเป็นค่าเริ่มต้น',
      'บรรทัดผู้รับอนุญาตแสดงชื่อการค้าคู่กับชื่อบริษัทเป็นภาษาอังกฤษ',
      'การ์ดยาบอกว่ามียาสามัญ (generic) ที่บรรทัดของไทย (ตรวจทะเบียน อย. 22 ธ.ค. 2569)',
      'การ์ดยาแสดงผลต่อ TG และ HDL-C',
      'ตารางเทียบแนวทางอ่านง่ายขึ้น: หัวตารางค้างอยู่ด้านบน ตัวเลขเป้าหมายเด่น สีประจำแนวทาง และปุ่มข้ามไปหัวข้อ',
      'เปลี่ยนชื่อปุ่มติดตาม & SAMS เป็น การติดตาม',
      'ตัดปุ่ม FDCs ในแถวกลุ่มยาออก ใช้ตัวกรอง ยาเดี่ยว / FDC แทน',
      'ตัวจำลอง LDL: พับแหล่งอ้างอิง จัดกลุ่ม Statin ให้เลือกได้หนึ่ง และมีแถบผลลัพธ์ติดด้านล่าง',
      'ตัวจำลอง LDL: มีช่องติ๊กเลือกยา และแตะทั้งกล่องได้โดยไม่เปิดลิงก์โดยไม่ตั้งใจ',
      'PREVENT และ SCORE2 ใช้รูปแบบเดียวกับ Thai CV Risk: ข้อมูลผู้ป่วยด้านซ้าย ผลด้านขวา',
      'ตัวกรองใหม่: ยาเดี่ยว / FDC',
      'เรียงตามกลุ่มยาเป็นค่าเริ่มต้น',
      'เทียบแนวทาง: เพิ่มมุมมองตารางที่เทียบทั้งสามแนวทางข้างกัน (เปิดมาเป็นตาราง)',
      'หน้าต่างป๊อปอัปมีขนาดคงที่เมื่อสลับมุมมอง และมีการเคลื่อนไหวแบบ Fluent',
      'การ์ดยาตัดข้อความซ้ำ มีหัวข้อกลุ่มยา และแสดงกล่องโรคไตเฉพาะเมื่อมีข้อควรระวัง',
      'การ์ด Statin แสดงช่อง Low / Mod / High ครบ ช่องที่ไม่มีขนาดยาเป็นสีเทา และตัดข้อความความแรงที่ซ้ำออก',
      'การ์ดยาใช้รูปแบบเดียวกับ Bronchodilator Guide',
      'หน้าจอมือถือกระชับขึ้น: ตัวกรองพับไว้ หัวเรื่องและการ์ดสั้นลง เครื่องมือเรียงแถวเดียว',
      'เครื่องมือใหม่ "จำลองการลด LDL": เลือก Statin ตามความแรง, Ezetimibe, Bempedoic acid, PCSK9 antibody หรือ Inclisiran; เมื่อเลือกหลายตัวจะแสดงตัวเลขจากการศึกษาเท่านั้น ถ้าไม่มีจะแสดงว่าไม่ทราบ',
      'ยาแต่ละตัวแสดง % ที่ลด LDL-C พร้อมการศึกษาอ้างอิงและลิงก์ DOI',
      'ใส่ LDL เริ่มต้นและกลุ่มเสี่ยง เพื่อดู LDL ที่คาดว่าจะได้ เทียบเป้าหมาย และส่วนที่ยังต้องลด',
      'หน้าใหม่ "เทียบแนวทาง" มีป้ายบอกที่มา RCPT / ESC / ACC ครอบคลุม RCPT 2024, ESC/EAS 2019+2025 และ ACC/AHA 2026; ตัวจำลองเลือกเป้าหมายตามแนวทางได้'
    ],
    featuresEn: [
      'Drug details show the strengths registered in Thailand (Thai FDA register, 22 Dec 2026); lovastatin brand names corrected',
      'Fenofibrate TG/HDL changes shown as in the Thai CPG 2567 fibrate row (TG down 20-35%, HDL up 6-18%); gemfibrozil too',
      'Rhabdomyolysis rate added at the bottom of each drug card (N/A where no published figure was found)',
      'Checked against the Thai CPG 2567: kidney maximum-dose table added to drug details; diabetes age ≥ 40, LDL thresholds, pure EPA indications, same-statin rechallenge, 4-12 week recheck and side-effect figures corrected',
      'Treatment Wizard rebuilt on the Thai CPG 2567: patient groups, required % reduction, kidney dose limits, dialysis/CKD/diabetes/stroke paths, fenofibrate kidney warning and corrected NLEM labels',
      'Status corrections: Praluent in Japan is now past; simvastatin+ezetimibe and bempedoic acid+ezetimibe in Japan, and rosuvastatin+ezetimibe in the UK, now show as never (no product found)',
      'Lovastatin now shows as never registered in Thailand: no registration found in the Thai FDA database',
      'Licence holder shown per country (N/A = not yet read); corrected US application numbers for Praluent and Roszet, and the Japanese name of Nexletol',
      'Countries and FDA status now work as in the Bronchodilator guide: Thailand by default, one line of trade names per selected country, with a switch to hide it',
      'Checked against MIMS Thailand: added fusidic acid and cyclosporine warnings, maximum-dose notes and registration notes',
      'Content audit against US labels and guidelines: corrected pregnancy advice, interactions, kidney dosing and several lipid effects',
      'Follow-up: added baseline AST/ALT, and lipid testing every 3-12 months at goal',
      'Renamed to Dyslipidemia Guide; the subtitle names the RCPT, ESC/EAS and ACC/AHA guidelines',
      'The "Risk Score" button offers Thai CV Risk, PREVENT (USA) or SCORE2 (Europe, ages 40-69)',
      'Selected drugs carry into the LDL simulator with their values, from a button beside Compare',
      'Donate button (PromptPay)',
      'Content audit: ACC/AHA COR 1 for very-high-risk ASCVD, the RCPT low-risk LDL target, the age > 75 grade, atorvastatin + ezetimibe LDL lowering and the pravastatin moderate dose corrected',
      'Patient values are shared by all three risk scores',
      'Drugs can be added or removed inside the LDL simulator',
      'LDL simulator: ESC/EAS 2025 average reductions (Figure 2), shown separately from trial figures',
      'LDL simulator: a table view of regimens and their LDL-C reduction, with the same drug picker',
      'Added pemafibrate (Parmodia)',
      'New Lifestyle (LSM) Guide with tabs for the Thai CPG 2024, ESC/EAS 2019/2025 and ACC/AHA 2026, and a side-by-side view',
      'Searchable statin interaction table, checked against the Thai CPG and official drug labels',
      'Cost level ($) from the Thai national reference price (25 Aug 2025), with sorting by cost',
      'The filter panel opens and closes with a smooth animation',
      'Filter panel grouped into Drug, Availability and Clinical rows; ticks show only on switched-on buttons',
      'Every Thai licence holder is listed with its brands; the licence holder button is off by default',
      'Licence holder lines show the brand name beside the company, in English in both languages',
      'Drug cards show "Generic available" on the Thailand line (Thai FDA register checked 22 Dec 2026)',
      'LDL simulator: the stronger statin is counted first, and statin doses can be chosen',
      'LDL simulator: one drug list, the result first, extra detail folded away',
      'LDL simulator: a compact drug picker',
      'LDL simulator: the result and the table share one view',
      'LDL simulator: the table shows your regimen first, with the others folded',
      'LDL simulator: two columns on computers, an LDL-to-target bar, and inputs on one row',
      'LDL simulator: uncounted drugs are labelled (one statin at a time) and the matching table row is highlighted',
      'LDL simulator: when a selection has no trial figure, related combinations that have one are listed',
      'Drug cards show TG and HDL-C changes',
      'Easier comparison table: pinned header, large targets, guideline tints and jump buttons',
      'The Monitoring & SAMS button is now Follow-up',
      'Removed the FDCs class button; use the single drug / FDC filter',
      'LDL simulator: folded sources, statins as one choice, and a result bar pinned at the bottom',
      'LDL simulator: checkboxes, and tapping a box no longer opens a source link by mistake',
      'PREVENT and SCORE2 use the Thai CV Risk layout: inputs on the left, results on the right',
      'New filter: single drug / FDC',
      'Drugs are sorted by class by default',
      'Compare guidelines: a table view showing all three side by side, shown first',
      'Pop-ups keep one size while switching views, with Fluent motion',
      'Less repeated text on cards, class headings, and a kidney box only when there is a warning',
      'Statin cards show all Low / Mod / High boxes, greyed when there is no dose; repeated intensity text removed',
      'Drug cards restyled to match the Bronchodilator Guide',
      'Tighter phone layout: filters start closed, shorter header and cards, tools in one row',
      'New "LDL simulator" tool: pick a statin by intensity, ezetimibe, bempedoic acid, a PCSK9 antibody or inclisiran; combinations show trial figures only, otherwise unknown',
      'Each drug shows its % LDL-C reduction, the trial behind it and a DOI link',
      'Enter baseline LDL-C and risk group to see the projected LDL-C against the target and how much lowering is still needed',
      'New "Compare guidelines" screen with RCPT / ESC / ACC source badges; covers RCPT 2024, ESC/EAS 2019 + 2025 and ACC/AHA 2026; the simulator can use any of their targets'
    ],
    bugs: [],
    bugsEn: []
  },
  {
    version: 'v1.5.2',
    type: 'Fact-check & English',
    typeBadge: 'bg-teal-100 text-teal-800 dark:bg-teal-900/60 dark:text-teal-300 border-teal-200 dark:border-teal-700',
    date: '3 พฤศจิกายน 2569 (2026)',
    dateEn: 'November 3, 2026',
    title: 'Verified registrations, RCPT 2024 recommendations, full English mode',
    titleEn: 'Verified registrations, RCPT 2024 recommendations, full English mode',
    features: [
      'เพิ่มข้อแนะนำ RCPT 2024 ในแท็บติดตามผล: ยาเสริมเมื่อ LDL-C ไม่ถึงเป้า, ไตรกลีเซอไรด์สูง และกลุ่มพิเศษ (CKD, ฟอกไต, อายุ > 75 ปี) พร้อม Strength/Class/Level',
      'เพิ่มกล่อง "แหล่งข้อมูลและการตรวจสอบ" ในหน้ารายละเอียดยาทุกตัว พร้อมวันที่ตรวจ และระบุยาที่ยังไม่ยืนยันเลขทะเบียน',
      'โหมดภาษาอังกฤษแปลครบทุกหน้า (313 ข้อความ) และเพิ่มสคริปต์ทดสอบ test-dld.js',
      'เครื่องคำนวณ: เพิ่มตัวเลือก ACS ภายใน 12 เดือน (เป้าหมาย LDL-C < 55 mg/dL); ประวัติการอัปเดตเก่าแปลเป็นภาษาอังกฤษแล้ว'
    ],
    featuresEn: [
      'Added RCPT 2024 recommendations in the Follow-up tab: add-on therapy when LDL-C is not at goal, high triglycerides and special populations (CKD, dialysis, age > 75) with strength/class/evidence level',
      'Added a "Sources & verification" box to every drug detail page with check dates and the drugs whose registration is still unconfirmed',
      'English mode now fully translated (313 strings); added the test-dld.js regression test',
      'Calculator: new "ACS within 12 months" option (target LDL-C < 55 mg/dL); older changelog entries translated to English'
    ],
    bugs: [
      'ปรับ UI ตามมาตรฐาน Bedside UI: ปุ่มเครื่องมือเป็นไทล์สีอ่อนแถวเดียว (มือถือแสดงไอคอน + ชื่อสั้น), ชิปกลุ่มยาสั้นลงและขึ้นบรรทัดใหม่ไม่เลื่อนข้าง, สีประเทศ UK/JP ในหน้าสัญลักษณ์ตรงกับชิปประเทศ, ปุ่มปิดหน้ารายละเอียดยาไม่หลุดขอบจอ',
      'ตัดลิงก์ Google Fonts ออก (ตามกฎ offline) ใช้ฟอนต์ระบบพร้อมฟอนต์ไทยสำรอง (Leelawadee UI, Noto Sans Thai, Thonburi, Tahoma)',
      'แก้เลย์เอาต์บนมือถือ: แท็บในหน้ารายละเอียดยาแถวเดียวเลื่อนข้าง เปลี่ยนเป็นขึ้นบรรทัดใหม่, ชื่อสามัญบนการ์ดไม่ถูกตัด, กล่อง Sources ไม่บีบหัว/ท้ายหน้าต่าง',
      'ปรับความถี่ติดตาม Lipid เป็นทุก 3-12 เดือน และเกณฑ์เพิ่ม PCSK9i / Bempedoic acid ตามแนวทาง; แก้ลิงก์อ้างอิง RCPT และ Rama Thai CV Risk'
    ],
    bugsEn: [
      'Bedside UI alignment: tool buttons are soft-tint tiles in one row (icon + short name on phones), drug-class chips are shorter and wrap instead of scrolling sideways, UK/JP colours in the key match the country chips, and the drug detail close button no longer slips off the screen',
      'Removed the Google Fonts link (offline rule); the app now uses system fonts with Thai fallbacks (Leelawadee UI, Noto Sans Thai, Thonburi, Tahoma)',
      'Phone layout: the detail-page tab strip wraps instead of scrolling sideways, generic names on cards are no longer cut, and the Sources box no longer squeezes the dialog header and footer',
      'Lipid follow-up interval is now every 3-12 months and PCSK9i / bempedoic acid criteria follow the guideline; fixed the RCPT and Rama Thai CV Risk reference links'
    ]
  },
  {
    version: 'v1.5.1',
    type: 'Fact-check & UI',
    typeBadge: 'bg-teal-100 text-teal-800 dark:bg-teal-900/60 dark:text-teal-300 border-teal-200 dark:border-teal-700',
    date: '2 พฤศจิกายน 2569 (2026)',
    dateEn: 'November 2, 2026',
    title: 'Soft-tint palette & Thai CPG 2024 risk tiers',
    titleEn: 'Soft-tint palette & Thai CPG 2024 risk tiers',
    features: [
      'ปรับสีป้ายสถานะและปุ่มกรองเป็นโทนสีอ่อน (soft tint) เหมือน Bronchodilator App',
      'ปรับระดับความเสี่ยงและเป้าหมาย LDL-C ให้ตรงกับแนวทางเวชปฏิบัติ RCPT 2024 (ASCVD < 70 [ACS < 55], DM ≥ 2 RF/FH < 70, Thai CV Risk ≥ 10% < 100)'
    ],
    featuresEn: [
      'Status badges and filter chips now use soft tints, matching the Bronchodilator App',
      'Risk tiers and LDL-C targets aligned with the RCPT 2024 CPG (ASCVD < 70 [ACS < 55], DM with ≥ 2 risk factors/FH < 70, Thai CV Risk ≥ 10% < 100)'
    ],
    bugs: [
      'แก้สูตร Thai CV Risk: baseline survival 0.964588 (เดิม 0.978296) และค่าคงที่ Non-lab 7.712325 ตามเครื่องคำนวณทางการของ Rama (ตัวอย่าง: ชาย 55 ปี SBP 135 TC 220 จาก 6.6% เป็น 10.6%)',
      'SAMS: เพิ่มหมายเหตุระยะหยุดยาเมื่อ CK > 4-5x ULN',
      'ตรวจเลขทะเบียนตำรับยากับฐานข้อมูล อย. (pertento.fda.moph.go.th): เลขเดิมหลายรายการผิด จึงแก้เป็นเลขจริง; Lescol, Questran, Bezalip ยกเลิกทะเบียนแล้ว; ไม่พบ Lipanor',
      'ตรวจรายชื่อยี่ห้อกับ MIMS Thailand: แก้รายการยี่ห้อที่ไม่พบ (Atorva, Torvast, E-Zero, Pravachol, Rosuzet, Suvezen, Vascepa) และ Nexlizet มีใน MIMS ไทยแล้ว',
      'ตรวจ NLEM ตามบัญชียาหลักแห่งชาติ พ.ศ. 2569: Atorvastatin 40 mg และ Cholestyramine เป็นบัญชี ก; Rosuvastatin, Pravastatin, Bezafibrate, Simva+Eze ไม่อยู่ในบัญชี',
      'แก้ข้อความ backslash-n ที่หลุดแสดงบนหน้าจอ (84 จุด) และปรับข้อมูลยา: Simvastatin/Grapefruit, Pravastatin+Clarithromycin, Gemfibrozil, Colesevelam, Lomitapide',
      'เครื่องคำนวณ: ช่วงอายุ 30-70 / SBP 70-220 ตาม Rama, แสดง "> 30%", เพิ่มโมเดลรอบเอวอย่างเดียว; Wizard: เพิ่ม ACS (< 55), FH และเบาหวาน ≥ 2 RF',
      'Pitavastatin 1 mg จัดเป็น Moderate intensity; Rosuvastatin High intensity คือ 20 mg (ตาม RCPT 2024)'
    ],
    bugsEn: [
      'Fixed Thai CV Risk formula: baseline survival 0.964588 (was 0.978296) and non-lab constant 7.712325, matching the official Rama calculator (e.g. 55-yr-old man, SBP 135, TC 220: 6.6% -> 10.6%)',
      'SAMS: added note that washout lasts until CK normalises when CK > 4-5x ULN',
      'Registration numbers checked against the Thai FDA database: many old numbers were wrong and are corrected; Lescol, Questran and Bezalip are cancelled; Lipanor not found',
      'Thai brand lists checked against MIMS Thailand: removed brands not found there (Atorva, Torvast, E-Zero, Pravachol, Rosuzet, Suvezen, Vascepa); Nexlizet is listed in MIMS Thailand',
      'NLEM checked against the 2026 (B.E. 2569) list: atorvastatin 40 mg and cholestyramine are Category A; rosuvastatin, pravastatin, bezafibrate and simva+eze are not listed',
      'Removed stray backslash-n text shown in the UI (84 places) and corrected drug notes: simvastatin/grapefruit, pravastatin+clarithromycin, gemfibrozil, colesevelam, lomitapide',
      'Calculator: age 30-70 / SBP 70-220 per Rama, "> 30%" display, waist-only model; Wizard: added ACS (< 55), FH and DM with ≥ 2 risk factors',
      'Pitavastatin 1-4 mg is moderate intensity; rosuvastatin high intensity is 20 mg (per RCPT 2024)'
    ]
  },
  {
    version: 'v1.5.0',
    type: 'Feature Release',
    typeBadge: 'bg-teal-100 text-teal-800 dark:bg-teal-900/60 dark:text-teal-300 border-teal-200 dark:border-teal-700',
    date: '30 ตุลาคม 2569 (2026)',
    dateEn: 'October 30, 2026',
    title: 'FDA Status Filter & MIMS Thailand Dyslipidemia Expansion',
    titleEn: 'FDA Status Filter & MIMS Thailand Dyslipidemia Expansion',
    features: [
      'เพิ่มตัวกรอง FDA Status (ปัจจุบัน / เคยมี / ไม่เคยมี) แบบเดียวกับ Bronchodilator App สำหรับกรองสถานะทะเบียนยา',
      'เพิ่มรายการยาจาก MIMS Thailand และฐานข้อมูลสากลครบ 28 รายการ (เพิ่ม Simva+Eze [Vytorin], Bempedoic+Eze [Nexlizet], Omacor [Omega-3 EE], Bezafibrate [Bezalip], Ciprofibrate [Lipanor], Colesevelam [Welchol], Lovastatin [Mevacor], Cerivastatin [Baycol/Lipobay], Niaspan [Niacin ER], Evinacumab [Evkeeza], Lomitapide [Juxtapid])',
      'เพิ่มข้อมูลประวัติศาสตร์ความปลอดภัย Cerivastatin (ถอนทะเบียนทั่วโลก ส.ค. 2544 จาก Rhabdomyolysis รุนแรงเมื่อใช้ร่วมกับ Gemfibrozil)',
      'เพิ่มรูปภาพกราฟิก SVG จำลองเม็ดยาและขวดยาชีววัตถุความละเอียดสูงครบทั้ง 28 รายการ'
    ],
    featuresEn: [
      'Added FDA Status Filter (Current / Past / Never) consistent with Bronchodilator App layout',
      'Expanded drug database to 28 agents including MIMS Thailand & global formulary (Simva+Eze, Nexlizet, Omacor, Bezalip, Lipanor, Welchol, Mevacor, Cerivastatin, Niaspan, Evkeeza, Lomitapide)',
      'Added historical safety case study for Cerivastatin (withdrawn globally Aug 2001 due to fatal rhabdomyolysis with gemfibrozil)',
      'High-resolution SVG dosage forms and biological vial illustrations for all 28 agents'
    ],
    bugs: [
      'ปรับปรุงการแสดงผลภาษาอังกฤษให้สมบูรณ์ครบทุกส่วน (Full bilingual localization audit)'
    ],
    bugsEn: [
      'Comprehensive bilingual audit: resolved all untranslated Thai strings across calculator, wizard, monitoring, and formulary views'
    ]
  },
  {
    version: "v1.4.0",
    type: "Feature Release",
    typeBadge: "bg-teal-100 text-teal-800 dark:bg-teal-900/60 dark:text-teal-300 border-teal-200 dark:border-teal-700",
    date: "30 ตุลาคม 2569",
    dateEn: "October 30, 2026",
    features: [
      "Countries Availability & Regulatory Status: แสดงสถานะการขึ้นทะเบียนและอนุญาตใช้ยาใน 5 ประเทศ/ภูมิภาคหลัก (TH: อย. ไทย, US: US FDA, UK: MHRA, EU: EMA, JP: PMDA) สอดคล้องกับมาตรฐาน Bronchodilator app",
      "Interactive Country Filter: เพิ่มปุ่มคัดกรองยาตามประเทศที่วางจำหน่าย (All, TH, US, UK, EU, JP) ที่แถบเครื่องมือหลัก",
      "Regulatory Detail Panel: เพิ่มหน้าต่างแสดงข้อมูลเลขทะเบียน อย., ปีที่ US FDA อนุมัติ (NDA/BLA), ชื่อการค้าในต่างประเทศ และลิงก์ไปยังฐานข้อมูลกำกับดูแลทางการใน Drug Detail Modal",
      "Side-by-side Regulatory Comparison: เพิ่มการเปรียบเทียบสถานะการอนุญาตในต่างประเทศในตารางเทียบยา (Drug Compare Modal)"
    ],
    bugs: [],
    featuresEn: [
      "Countries Availability & Regulatory Status: shows registration and approval status in 5 regions (TH: Thai FDA, US: US FDA, UK: MHRA, EU: EMA, JP: PMDA), matching the Bronchodilator app standard",
      "Interactive Country Filter: toolbar buttons to filter drugs by country of availability (All, TH, US, UK, EU, JP)",
      "Regulatory Detail Panel: the drug detail dialog shows Thai FDA registration details, US FDA approval year (NDA/BLA), overseas brand names and links to the official regulator databases",
      "Side-by-side Regulatory Comparison: compare overseas approval status in the drug comparison table"
],
    bugsEn: []
  },

  {
    version: "v1.3.0",
    type: "Clinical Update",
    typeBadge: "bg-blue-100 text-blue-800 dark:bg-blue-900/60 dark:text-blue-300 border-blue-200 dark:border-blue-700",
    date: "30 ตุลาคม 2569",
    dateEn: "October 30, 2026",
    features: [
      "Dose Range per Statin Intensity: เพิ่มการแจกแจงขนาดยาตามระดับความแรงลงบนการ์ดยาทุกใบ (High ≥50%, Moderate 30-49%, Low <30%) เพื่อความถูกต้องตามหลักคลินิกที่ระดับความแรงขึ้นกับขนาดยาที่ใช้",
      "Multi-Intensity Statins: ปรับการแสดงผลยา Statin ที่ให้ความแรงได้หลายระดับ เช่น Atorvastatin (High 40-80 mg, Moderate 10-20 mg) และ Simvastatin (Moderate 20-40 mg, Low 10 mg)",
      "Non-Statin Regimen Display: ออกแบบบล็อกขนาดยาเฉพาะสำหรับยานอกกลุ่ม Statin แสดงขนาดยามาตรฐานและบทบาททางคลินิก (Add-on ลด LDL หรือยาลดไตรกลีเซอไรด์)",
      "Enhanced List & Table Views: ผสานข้อมูลขนาดยาแยกตามระดับความแรงลงในทั้ง List view และ Table view อย่างเป็นระบบ",
      "Multi-Intensity Filter: ตัวกรองระดับความแรงสามารถตรวจจับยาที่ให้ความแรงในระดับนั้นๆ ได้อย่างแม่นยำ (เช่น Atorvastatin ปรากฏทั้งเมื่อเลือก High และ Moderate)"
    ],
    bugs: [
      "แก้ไขการแสดงผล Dose Range ที่ถูกตัดทอนใน Tile View"
    ],
    featuresEn: [
      "Dose Range per Statin Intensity: every drug card now breaks doses down by intensity (High ≥ 50%, Moderate 30-49%, Low < 30%), because intensity depends on the dose used",
      "Multi-Intensity Statins: statins that span several intensities are shown correctly, e.g. atorvastatin (High 40-80 mg, Moderate 10-20 mg) and simvastatin (Moderate 20-40 mg, Low 10 mg)",
      "Non-Statin Regimen Display: a dedicated dose block for non-statin drugs showing the standard dose and clinical role (LDL add-on or triglyceride lowering)",
      "Enhanced List & Table Views: intensity-specific doses are included in both the list and table views",
      "Multi-Intensity Filter: the intensity filter now detects drugs at each intensity (e.g. atorvastatin appears under both High and Moderate)"
],
    bugsEn: ["Fixed truncated dose range display in the tile view"]
  },
  {
    version: "v1.2.0",
    type: "Feature Release",
    typeBadge: "bg-teal-100 text-teal-800 dark:bg-teal-900/60 dark:text-teal-300 border-teal-200 dark:border-teal-700",
    date: "30 ตุลาคม 2569",
    dateEn: "October 30, 2026",
    features: [
      "Persistent Drug Formulary: บัญชียาลดไขมันแสดงผลเป็นหน้าจอหลักตลอดเวลา ไม่ต้องกดสลับแท็บ สามารถเลือกชมได้ทั้ง Tile (การ์ด), List (รายการแถว), และ Table (ตารางเปรียบเทียบ)",
      "Pop-up Dialog Guides: แปลงเครื่องมือ Thai CV Risk Calculator, Initial Treatment Wizard, และ Follow-up & SAMS Protocol ให้เปิดขึ้นมาเป็นหน้าต่าง Pop-up modal สะดวกต่อการเรียกใช้ระหว่างดูรายการยา",
      "Table View Redesign: ขยายความกว้างตาราง (min-w 1260px) และตรึงคอลัมน์ชื่อยา (Sticky left-0) คอลัมน์ขนาดยาและวิธีใช้ไม่อัดแน่นหรือตัดคำผิดรูป",
      "Version & Changelog Modal: เพิ่มปุ่มแสดงเลขเวอร์ชันที่แถบหัวเรื่อง พร้อมหน้าต่างประวัติการอัปเดตและประเภทเวอร์ชัน (Feature, Clinical, Patch) ตามมาตรฐาน Bronchodilator app"
    ],
    bugs: [
      "แก้ไขการบีบอัดข้อความในตาราง (Table View) ที่ทำให้คอลัมน์ขนาดยาถูกบีบแคบจนขึ้นบรรทัดใหม่ 7-8 บรรทัด"
    ],
    featuresEn: [
      "Persistent Drug Formulary: the lipid-lowering drug list is always the main screen with no tab switching; choose Tile, List or Table view",
      "Pop-up Dialog Guides: Thai CV Risk Calculator, Initial Treatment Wizard and Follow-up & SAMS Protocol open as pop-up dialogs for quick use while browsing drugs",
      "Table View Redesign: wider table (min-w 1260px) with a sticky drug-name column so dose and usage columns are not cramped or broken mid-word",
      "Version & Changelog Modal: the version button in the header opens the update history with version types (Feature, Clinical, Patch), matching the Bronchodilator app"
],
    bugsEn: ["Fixed table text compression that squeezed the dose column into 7-8 wrapped lines"]
  },
  {
    version: "v1.1.0",
    type: "Clinical Update",
    typeBadge: "bg-blue-100 text-blue-800 dark:bg-blue-900/60 dark:text-blue-300 border-blue-200 dark:border-blue-700",
    date: "29 ตุลาคม 2569",
    dateEn: "October 29, 2026",
    features: [
      "Thai CV Risk Score: คำนวณความเสี่ยงโรคหัวใจและหลอดเลือด 10 ปี ตามสมการวิจัยของคณะแพทยศาสตร์โรงพยาบาลรามาธิบดี และการศึกษา EGAT รองรับทั้งสูตรเจาะเลือด (Total Cholesterol) และสูตรไม่เจาะเลือด (สัดส่วนรอบเอวต่อส่วนสูง)",
      "Clinical Override Detection: ตรวจจับอัตโนมัติหากมี Established ASCVD, Severe CKD (eGFR < 30), หรือ เบาหวานที่มี Target organ damage เพื่อจัดเข้ากลุ่ม Very High Risk ทันที",
      "One-click OPD Note Copy: ปุ่มคัดลอกผลการประเมินความเสี่ยงและเป้าหมาย LDL จัดรูปแบบพร้อมวางลงใน EMR / เวชระเบียนผู้ป่วยนอก"
    ],
    bugs: [],
    featuresEn: [
      "Thai CV Risk Score: 10-year cardiovascular risk using the Ramathibodi / EGAT equations, with both a lipid-based (total cholesterol) model and a non-laboratory model",
      "Clinical Override Detection: automatically detects established ASCVD, severe CKD (eGFR < 30) or diabetes with target organ damage and places the patient straight into the Very High Risk group",
      "One-click OPD Note Copy: copy the risk assessment and LDL target, formatted for pasting into the EMR / outpatient record"
],
    bugsEn: []
  },
  {
    version: "v1.0.0",
    type: "Initial Release",
    typeBadge: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-300 border-emerald-200 dark:border-emerald-700",
    date: "28 ตุลาคม 2569",
    dateEn: "October 28, 2026",
    features: [
      "Full Drug Formulary: บัญชียาลดไขมัน 18 รายการครอบคลุม Statins, Ezetimibe, FDCs, PCSK9i, Fibrates, ACLi, Omega-3, และ Bile acid sequestrants",
      "สิทธิ์การรักษา NLEM: ระบุชัดเจนตามบัญชียาหลักแห่งชาติ พ.ศ. 2566-2567 (บัญชี ก, ค, จ2 และยานอกบัญชี)",
      "Side-by-side Drug Comparison: แถบเปรียบเทียบยาด้านล่าง สามารถเลือกยา 2-4 ตัวมาวางเทียบกันแบบ Head-to-Head",
      "Clinical References: รวบรวมแนวทางเวชปฏิบัติจากราชวิทยาลัยอายุรแพทย์ฯ, สมาคมหลอดเลือดแดงแห่งประเทศไทย (TAS), ESC/EAS 2020 และ AHA/ACC 2019"
    ],
    bugs: [],
    featuresEn: [
      "Full Drug Formulary: 18 lipid-lowering drugs covering statins, ezetimibe, FDCs, PCSK9 inhibitors, fibrates, ACL inhibitor, omega-3 and bile acid sequestrants",
      "NLEM coverage: marked per the National List of Essential Medicines 2023-2024 (categories A, C, J2 and non-NLEM)",
      "Side-by-side Drug Comparison: the bottom bar lets you select 2-4 drugs for head-to-head comparison",
      "Clinical References: guideline collection from the Royal College of Physicians, the Thai Atherosclerosis Society (TAS), ESC/EAS 2020 and AHA/ACC 2019"
],
    bugsEn: []
  }
];
