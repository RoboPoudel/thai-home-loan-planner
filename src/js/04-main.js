
/* ---------- data ---------- */
const BANKS=[
 {n:'GH Bank (ธอส.)',y:[.0323,.0323,.0323],mrr:.06145,margin:-.0125,ltv:1.00,term:40,c:'3-year avg of the GH Bank Saensuk 2026 promotion',u:'https://www.ghbank.co.th'},
 {n:'Government Savings Bank (ออมสิน)',y:[.04245,.04245,.04245],mrr:.06045,margin:-.0125,ltv:1.10,term:40,c:'Purchase, build, renovate or refinance',u:'https://www.gsb.or.th'},
 {n:'Krungthai (กรุงไทย)',y:[.022,.031,.031],mrr:.06845,margin:-.0125,ltv:1.00,term:40,c:'New homes; loan-protection insurance; yrs 2–3 derived',u:'https://krungthai.com'},
 {n:'Bangkok Bank (กรุงเทพ)',y:[.0299,.0299,.0299],mrr:.065,margin:-.0125,ltv:1.00,term:30,c:'New homes from partner developers',u:'https://www.bangkokbank.com'},
 {n:'Kasikorn (กสิกรไทย)',y:[.0199,.03775,.03775],mrr:.0658,margin:-.0125,ltv:1.00,term:30,c:'Apply by 31 Dec 2026; insurance required; yrs 2–3 derived',u:'https://www.kasikornbank.com'},
 {n:'SCB (ไทยพาณิชย์)',y:[.0255,.027,.027],mrr:.06575,margin:-.0125,ltv:1.00,term:30,c:'New homes; term + age max 65',u:'https://www.scb.co.th'},
 {n:'Krungsri (กรุงศรี)',y:[.048,.048,.048],mrr:.0667,margin:-.0125,ltv:1.10,term:30,c:'Loans of 5M THB or more',u:'https://www.krungsri.com'},
 {n:'Kiatnakin Phatra (KKP)',y:[.02892,.02892,.02892],mrr:.074,margin:-.0125,ltv:1.10,term:40,c:'New homes from designated developers',u:'https://www.kkpfg.com'},
 {n:'ttb',y:[.033,.033,.033],mrr:null,margin:-.0113,ltv:1.00,term:30,c:'Fixed 3.30% for 3 years; MRR estimated',u:'https://www.ttbbank.com'},
 {n:'UOB – foreigners',y:[.065,.065,.065],mrr:.065,margin:0,ltv:.70,term:30,c:'Estimate for foreign buyers, freehold condos',u:'https://www.uob.co.th'},
 {n:'ICBC Thai – foreigners',y:[.065,.065,.065],mrr:.065,margin:0,ltv:.60,term:30,c:'Estimate, case by case',u:'https://www.icbcthai.com'}];
BANKS[8].mrr=BANKS.slice(0,8).reduce((s,b)=>s+b.mrr,0)/8;
const DOCS=[['h','Identity & personal','ข้อมูลส่วนตัว'],
 ['SBF','Copy of Thai ID card or government official card','สำเนาบัตรประชาชน หรือบัตรข้าราชการ'],
 ['SBF','Copy of house registration (ทะเบียนบ้าน)','สำเนาทะเบียนบ้าน'],
 ['SBF',"Spouse's ID card and house registration (if married)",'สำเนาบัตรประชาชนและทะเบียนบ้านของคู่สมรส (ถ้าสมรส)'],
 ['SBFWN','Marriage / divorce certificate or name-change record (if any)','สำเนาทะเบียนสมรส / หย่า หรือใบเปลี่ยนชื่อ-สกุล (ถ้ามี)'],
 ['WN','Passport – photo page, visa and latest entry stamp','หนังสือเดินทาง – หน้ารูปถ่าย วีซ่า และตราประทับเข้าเมืองล่าสุด'],
 ['W','Valid non-immigrant visa and Thai work permit','วีซ่า non-immigrant และใบอนุญาตทำงาน'],
 ['N','Proof of your address abroad','หลักฐานที่อยู่ในต่างประเทศ'],
 ['h','Income – employees','รายได้ – พนักงาน'],
 ['SW','Salary certificate issued within 1–3 months','หนังสือรับรองเงินเดือน ออกไม่เกิน 1–3 เดือน'],
 ['SW','Latest payslip (6–12 months if commission/overtime)','สลิปเงินเดือนล่าสุด (6–12 เดือนหากมีคอมมิชชัน/โอที)'],
 ['SWN','Bank statements, last 6 months','รายการเดินบัญชีย้อนหลัง 6 เดือน'],
 ['SFW','50 Tawi and PND 90/91 with receipts, last 2 years','50 ทวิ และ ภ.ง.ด.90/91 พร้อมใบเสร็จ ย้อนหลัง 2 ปี'],
 ['h','Income – business owners & freelancers','รายได้ – เจ้าของกิจการและฟรีแลนซ์'],
 ['B','Company registration, shareholder list and memorandum (within 3 months)','หนังสือรับรองบริษัท บัญชีผู้ถือหุ้น และบริคณห์สนธิ (ไม่เกิน 3 เดือน)'],
 ['BF','Bank statements 6 months – personal and business','รายการเดินบัญชี 6 เดือน – บัญชีส่วนตัวและกิจการ'],
 ['B','PP.30 with receipts and PP.20 (if VAT-registered)','ภ.พ.30 พร้อมใบเสร็จ และ ภ.พ.20 (ถ้าจด VAT)'],
 ['BF','PND 90/91 with tax receipts','ภ.ง.ด.90/91 พร้อมใบเสร็จ'],
 ['BF','3–4 photos of your business or workspace','รูปถ่ายกิจการหรือที่ทำงาน 3–4 รูป'],
 ['h','Foreign buyers','ผู้ซื้อชาวต่างชาติ'],
 ['N','Home-country income proof (payslips, tax return, statements), translated','หลักฐานรายได้จากต่างประเทศ พร้อมคำแปล'],
 ['WN','FET form for transfers above USD 50,000','แบบฟอร์ม FET สำหรับเงินโอนเกิน 50,000 ดอลลาร์สหรัฐ'],
 ['WN','Juristic-person letter confirming the 49% foreign quota','หนังสือนิติบุคคลยืนยันโควตาต่างชาติ 49%'],
 ['h','Property','หลักประกัน'],
 ['SBFWN','Title deed or condo title deed, all pages','โฉนดที่ดินหรือหนังสือกรรมสิทธิ์ห้องชุด ทุกหน้า'],
 ['SBFWN','Sale and purchase agreement and down-payment receipts','สัญญาจะซื้อจะขาย และใบเสร็จเงินดาวน์'],
 ['SBFWN','Building permit / map of the property','ใบอนุญาตปลูกสร้าง / แผนที่ตั้งทรัพย์'],
 ['SBFWN','Existing mortgage contract (if refinancing)','สัญญาจำนองเดิม (กรณีรีไฟแนนซ์)']];
/* ---------- i18n ---------- */
const TH={dev_by:'พัฒนาโดย',app:'วางแผนสินเชื่อบ้าน',tag:'วางแผน เทียบธนาคาร ทดสอบภาวะวิกฤต และเตรียมยื่นกู้',t_plan:'แผน',t_banks:'ดอกเบี้ยธนาคาร',t_afford:'ความสามารถผ่อน',t_costs:'ค่าใช้จ่ายและภาษี',t_stress:'ทดสอบดอกเบี้ยขึ้น',t_invest:'ลงทุนหรือโปะ',t_docs:'เอกสาร',t_summary:'สรุป',
loan:'เงินกู้ของคุณ',loan_s:'แก้ไขช่องสีน้ำเงินได้',price:'ราคาบ้าน (บาท)',down:'เงินดาวน์ (บาท)',years:'ระยะเวลา (ปี)',start:'งวดแรก',rate:'อัตราดอกเบี้ย',rate_s:'คงที่ ตั้งเอง หรือข้อเสนอธนาคาร',rmode:'ประเภทดอกเบี้ย',o_fixed:'คงที่ – อัตราเดียว',o_steps:'ลอยตัว – ตั้งขั้นเอง',o_bank:'ลอยตัว – ข้อเสนอธนาคาร',frate:'ดอกเบี้ยต่อปี (%)',addstep:'+ เพิ่มช่วง',steps_h:'"ปีที่ 3" = ใช้อัตรานี้ตั้งแต่งวดแรกของปีที่ 3 ได้สูงสุด 20 ช่วง',bank:'ธนาคาร',
extra:'การโปะเพิ่ม',extra_s:'จ่ายมากขึ้นเพื่อหมดเร็วและประหยัดดอกเบี้ย',xtype:'รูปแบบ',xfreq:'ความถี่',o_amt:'จำนวนเงิน',o_pinst:'% ของค่างวด',o_pbal:'% ของยอดหนี้',o_every:'ทุกเดือน',o_yearly:'ปีละครั้ง',xval:'จำนวน (บาท)',lump:'โปะก้อนครั้งเดียว',lumpat:'พร้อมงวดที่',
bal:'ยอดหนี้คงเหลือตามเวลา',bal_s:'โปะเพิ่มเทียบไม่โปะ',lg_with:'โปะเพิ่ม',lg_without:'ไม่โปะ',split:'ค่างวดแต่ละปีไปที่ไหน',split_s:'ดอกเบี้ยลดลงเมื่อยอดหนี้ลด',lg_prin:'เงินต้น',lg_int:'ดอกเบี้ย',cmp:'เทียบโปะเพิ่มกับไม่โปะ',
banks_h:'เทียบข้อเสนอสินเชื่อบ้านธนาคารไทย',banks_s:'ตามยอดกู้และระยะเวลาของคุณ ไม่รวมการโปะ กด "ใช้" เพื่อวางแผนกับธนาคารนั้น',banks_n:'อัตราโปรโมชันที่ประกาศ ณ 3 พ.ย. 2569 (ตารางบน sansiri.com; ttb จาก ttbbank.com) "หลังปีที่ 3" = MRR + ส่วนต่าง; −1.25% เป็นสมมติฐานหากธนาคารไม่ระบุ MRR ของ ttb เป็นค่าประมาณ แถว UOB/ICBC เป็นค่าประมาณสำหรับชาวต่างชาติ โปรโมชันมีเงื่อนไข – ยืนยันกับธนาคาร',banks_c:'ดอกเบี้ยรวมแต่ละธนาคาร',
fin:'การเงินของคุณ',fin_s:'จำนวนต่อเดือน (บาท)',inc:'รายได้ต่อเดือน',coinc:'รายได้ผู้กู้ร่วม',debts:'หนี้อื่นต่อเดือน',dsr:'เพดาน DSR (%)',trate:'อัตราทดสอบของธนาคาร (%)',living:'ค่าใช้จ่ายดำรงชีวิต',dsr_h:'DSR = ภาระหนี้ต่อเดือนทั้งหมด ÷ รายได้ แต่ละธนาคารกำหนดเพดานและอัตราทดสอบเอง – สอบถามธนาคาร',
costs_h:'ซื้อและเป็นเจ้าของ',costs_s:'บาท',apprais:'ราคาประเมินทางราชการ',tdate:'วันโอน',thai:'บุคคลสัญชาติไทย?',yes:'ใช่',no:'ไม่ใช่',share:'สัดส่วนค่าโอนที่คุณจ่าย (%)',other1:'ค่าประเมินและอื่น ๆ ครั้งเดียว',yearlyc:'ประกันและค่าส่วนกลางต่อปี',taxinc:'เงินได้สุทธิต่อปี',borrowers:'จำนวนผู้กู้',fee_n:'ค่าโอนและค่าจดจำนอง 0.01% (ปกติ 2% และ 1%) ถึง 30 มิ.ย. 2570 สำหรับที่อยู่อาศัยไม่เกิน 7 ล้านบาทที่บุคคลไทยซื้อ ส่วนลดค่าจดจำนองต้องจดวันเดียวกับวันโอน ดอกเบี้ยบ้านลดหย่อนภาษีได้สูงสุด 100,000 บาทต่อปี เฉลี่ยตามผู้กู้ร่วม',taxy:'ภาษีที่ประหยัดรายปี',
stress_h:'ถ้าดอกเบี้ยขึ้น',stress_s:'รวมการโปะของคุณด้วย',sfrom:'ดอกเบี้ยขึ้นตั้งแต่ปีที่',scustom:'ทดสอบเอง: ขึ้น (%)',stress_n:'บวกส่วนที่ขึ้นทุกอัตราตั้งแต่ปีนั้น (ปกติคือเมื่อหมดโปร) DSR ใช้ข้อมูลจากแท็บความสามารถผ่อน',st_c:'ค่างวดสูงสุดแต่ละกรณี',
inv_h:'ลงทุนหรือโปะ?',inv_s:'งบเท่ากันทุกเดือน',ix:'เงินเหลือต่อเดือน',iret:'ผลตอบแทนต่อปี (%)',itax:'ภาษีผลตอบแทน (%)',inv_n:'แบบโปะ: นำเงินเหลือโปะ และเมื่อหมดหนี้นำงบทั้งหมดไปลงทุน แบบลงทุน: ผ่อนปกติและลงทุนเงินเหลือตั้งแต่วันแรก ใช้แผนดอกเบี้ยของคุณ ไม่รวมการโปะในแท็บแผน',iv_c:'เงินลงทุนตามเวลา',lg_prepay:'โปะแล้วลงทุน',lg_inv:'ลงทุนตั้งแต่วันแรก',
docs_h:'รายการเอกสาร',docs_s:'เอกสารที่ธนาคารไทยขอ – ติ๊กเมื่อเตรียมแล้ว',atype:'ฉันเป็น',a_s:'คนไทย – พนักงาน',a_b:'คนไทย – เจ้าของกิจการ',a_f:'คนไทย – ฟรีแลนซ์',a_w:'ชาวต่างชาติ – ทำงานในไทย',a_n:'ชาวต่างชาติ – ไม่มีถิ่นพำนักในไทย',fx_h:'ผู้ซื้อชาวต่างชาติ – ข้อควรรู้',fx1:'ชาวต่างชาติซื้อคอนโดได้ภายในโควตา 49% แต่ซื้อที่ดินไม่ได้',fx2:'มีไม่กี่ธนาคารที่ให้ชาวต่างชาติกู้ (UOB, ICBC; อื่น ๆ มักต้องมีใบอนุญาตทำงานหรือคู่สมรสคนไทย) คาดดอกเบี้ย 5–8% และดาวน์ 30–50%',fx3:'นำเงินเข้าเป็นสกุลต่างประเทศ ขอ FET สำหรับเงินโอนเกิน 50,000 ดอลลาร์',fx4:'ชาวต่างชาติไม่ได้สิทธิค่าธรรมเนียม 0.01% – เตรียมค่าโอน 2%',
sum_h:'สรุปสินเชื่อบ้านของคุณ',sum_s:'คัดลอกไปส่งให้ครอบครัวหรือเจ้าหน้าที่สินเชื่อ',copy:'คัดลอกสรุป',sum_n:'ประมาณการจากข้อมูลของคุณ อัตราและค่าธรรมเนียมเปลี่ยนแปลงได้ ไม่ใช่คำแนะนำทางการเงิน – ยืนยันกับธนาคารก่อนเซ็นสัญญา',foot:'ข้อมูลที่กรอกเก็บไว้ในเบราว์เซอร์นี้เท่านั้น ไฟล์ Excel มีหน้าเพิ่มเติมและ 8 ภาษา',
k_inst:'ค่างวดต่อเดือน',k_payoff:'ผ่อนหมดเมื่อ',k_int:'ดอกเบี้ยรวม',k_saved:'ดอกเบี้ยที่ประหยัด',s_first:'งวดแรก รวมโปะ',s_years:'ปี',s_months:'เดือน',s_ofloan:'ของยอดกู้',s_sooner:'งวดเร็วขึ้น',s_addx:'เพิ่มการโปะเพื่อประหยัด',
c_row:'',c_with:'โปะเพิ่ม',c_without:'ไม่โปะ',c_diff:'ส่วนต่าง',r_first:'ค่างวดแรก',r_n:'จำนวนงวด',r_payoff:'วันผ่อนหมด',r_paid:'ยอดจ่ายรวม',r_int:'ดอกเบี้ยรวม',
b_bank:'ธนาคาร',b_y1:'ปี 1',b_y2:'ปี 2',b_y3:'ปี 3',b_after:'หลังปี 3',b_first:'ค่างวดแรก',b_tot:'ดอกเบี้ยรวม',b_cond:'เงื่อนไข',b_use:'ใช้',b_using:'ใช้อยู่',b_lim:'เกินเกณฑ์',
a_dsr:'ภาระหนี้ต่อรายได้',a_left:'เงินเหลือต่อเดือน',a_max:'วงเงินกู้สูงสุด',a_maxp:'ราคาบ้านสูงสุด',a_hi:'ค่างวดสูงสุดตามแผน',a_tot:'รายได้รวม',a_maxi:'ค่างวดสูงสุดตามเพดาน',a_room:'ส่วนที่ยังกู้เพิ่มได้',a_ok:'✓ สบาย – ภาระหนี้อยู่ในเพดานอย่างปลอดภัย',a_tight:'● อยู่ในเพดานแต่ตึงมือ – ควรมีเงินสำรอง',a_over:'⚠ เกินเพดาน – ธนาคารอาจให้กู้น้อยลง',a_need:'ใส่รายได้ต่อเดือน',
k_cash:'เงินสดวันโอน',k_true:'ค่าใช้จ่ายจริงต่อเดือน',k_tax1:'ภาษีที่ประหยัดปีแรก',k_taxall:'ภาษีที่ประหยัดตลอดสัญญา',c_elig:'ได้สิทธิ 0.01%?',c_tf:'ค่าโอน (ส่วนของคุณ)',c_mf:'ค่าจดจำนอง',c_sd:'อากรแสตมป์สัญญากู้',c_oth:'ค่าใช้จ่ายครั้งเดียวอื่น',c_fees:'ค่าธรรมเนียมรวม',c_down:'เงินดาวน์',c_saved:'ประหยัดจากมาตรการ 0.01%',t_year:'ปี',t_int:'ดอกเบี้ย (ส่วนของคุณ)',t_ded:'ยอดลดหย่อน',t_saved:'ภาษีที่ประหยัด',
st_today:'วันนี้',st_custom:'ทดสอบเอง',st_hi:'ค่างวดสูงสุด',st_up:'เพิ่มจากวันนี้',st_int:'ดอกเบี้ยรวม',st_payoff:'ผ่อนหมดเมื่อ',st_dsr:'DSR',st_ok:'ในเพดาน?',st_allok:'✓ ยังอยู่ในเพดาน DSR แม้ดอกเบี้ยขึ้น 3%',st_bad:'⚠ ดอกเบี้ยขึ้น {x} จะเกินเพดาน DSR – ควรมีเงินสำรองหรือวางแผนรีไฟแนนซ์',
iv_pre:'โปะดีกว่า',iv_inv:'ลงทุนดีกว่า',iv_by:'ประมาณ {x} บาท เมื่อครบสัญญา การโปะเหมือนได้ผลตอบแทนแน่นอน ~{r} ต่อปี',k_pre:'โปะ: เงินลงทุนตอนจบ',k_inv:'ลงทุน: เงินลงทุนตอนจบ',k_pay:'โปะ: ผ่อนหมดเมื่อ',k_isav:'โปะ: ดอกเบี้ยที่ประหยัด',
d_ready:'พร้อมแล้ว {a} จาก {b} รายการ',copied:'คัดลอกแล้ว',copyfail:'คัดลอกไม่ได้ – เลือกข้อความแล้วคัดลอกเอง',
sm_price:'ราคาบ้าน',sm_loan:'ยอดกู้',sm_term:'ระยะเวลา',sm_rate:'ดอกเบี้ย',sm_inst:'ค่างวดแรก',sm_hi:'ค่างวดสูงสุด',sm_payoff:'ผ่อนหมดเมื่อ',sm_int:'ดอกเบี้ยรวม',sm_saved:'ประหยัดจากการโปะ',sm_dsr:'DSR',sm_cash:'เงินสดวันโอน',sm_tax:'ภาษีที่ประหยัดตลอดสัญญา',sm_best:'ธนาคารดอกเบี้ยรวมต่ำสุด',sm_st:'ถ้าดอกเบี้ยขึ้น 2%: ค่างวดสูงสุด',sm_iv:'ลงทุนหรือโปะ',sm_docs:'เอกสารพร้อม'};
const EN={k_inst:'Monthly installment',k_payoff:'Loan paid off',k_int:'Total interest',k_saved:'Interest saved',s_first:'first payment incl. extra',s_years:'years',s_months:'months',s_ofloan:'of the loan',s_sooner:'payments sooner',s_addx:'Add an extra payment to save',
c_row:'',c_with:'With extra',c_without:'Without extra',c_diff:'Difference',r_first:'First installment',r_n:'Number of payments',r_payoff:'Paid off',r_paid:'Total paid',r_int:'Total interest',
b_bank:'Bank',b_y1:'Year 1',b_y2:'Year 2',b_y3:'Year 3',b_after:'After yr 3',b_first:'First installment',b_tot:'Total interest',b_cond:'Conditions',b_use:'Use',b_using:'In use',b_lim:'over limit',
a_dsr:'Debt-to-income',a_left:'Money left each month',a_max:'Max loan',a_maxp:'Max property price',a_hi:'Highest installment in your plan',a_tot:'Total income',a_maxi:'Max installment within limit',a_room:'Room left vs your loan',a_ok:'✓ Comfortable – your debt payments are well inside your limit',a_tight:'● Within your limit, but tight – keep an emergency fund',a_over:'⚠ Above your limit – a bank may lend less',a_need:'Enter your monthly income',
k_cash:'Cash at transfer',k_true:'True monthly cost',k_tax1:'Tax saved, year 1',k_taxall:'Tax saved over the loan',c_elig:'0.01% fee measure applies?',c_tf:'Transfer fee (your share)',c_mf:'Mortgage registration fee',c_sd:'Loan stamp duty',c_oth:'Other one-time costs',c_fees:'Total fees',c_down:'Down payment',c_saved:'Saved by the 0.01% measure',t_year:'Year',t_int:'Interest (your share)',t_ded:'Deduction',t_saved:'Tax saved',
st_today:'Today',st_custom:'Your test',st_hi:'Highest installment',st_up:'Increase vs today',st_int:'Total interest',st_payoff:'Paid off',st_dsr:'DSR',st_ok:'Within limit?',st_allok:'✓ You stay within your DSR limit even if rates rise 3%',st_bad:'⚠ A {x} rise would push you over your DSR limit – keep a buffer or plan to refinance',
iv_pre:'Prepaying wins',iv_inv:'Investing wins',iv_by:'by about {x} THB when the term ends. Prepaying is like a guaranteed ~{r} a year.',k_pre:'Prepay: investments at the end',k_inv:'Invest: investments at the end',k_pay:'Prepay: paid off',k_isav:'Prepay: interest saved',
d_ready:'{a} of {b} documents ready',copied:'Copied',copyfail:"Couldn't copy – select the text and copy it",yes:'Yes',no:'No',
sm_price:'Property price',sm_loan:'Loan amount',sm_term:'Term',sm_rate:'Interest rate',sm_inst:'First installment',sm_hi:'Highest installment',sm_payoff:'Paid off',sm_int:'Total interest',sm_saved:'Saved by extra payments',sm_dsr:'Debt-to-income',sm_cash:'Cash at transfer',sm_tax:'Tax saved over the loan',sm_best:'Lowest total interest',sm_st:'If rates rise 2%: highest installment',sm_iv:'Invest vs prepay',sm_docs:'Documents ready'};
let LANG='en';
const LANGS={};
const LOC={en:'en-GB',th:'th-TH',my:'my-MM',ne:'ne-NP',hi:'hi-IN',vi:'vi-VN',zh:'zh-CN',ja:'ja-JP'};
const DICT=()=>LANG==='en'?null:LANGS[LANG];
let CURR=(()=>{try{return JSON.parse(localStorage.getItem('thlp_curr'))||'THB';}catch(e){return 'THB';}})();
const CURSYM={THB:'฿',MMK:'Ks',USD:'$',EUR:'€',GBP:'£',JPY:'¥',CNY:'¥',INR:'₹',NPR:'Rs',VND:'₫',SGD:'S$',AUD:'A$',LAK:'₭',KHR:'៛',MYR:'RM',KRW:'₩',HKD:'HK$',PHP:'₱',IDR:'Rp'};
const CS=()=>CURSYM[CURR]||CURR;
function curfix(s){ if(CURR==='THB') return s; if(Array.isArray(s)) return s.map(curfix); if(typeof s!=='string') return s; return s.replace(/\bTHB\b/g,CURR).replace(/บาท/g,CURR).replace(/฿/g,CS()); }
const T=k=>{ const d=DICT(); return curfix(d&&d[k]!=null?d[k]:(EN[k]!=null?EN[k]:(DEFAULT[k]||k))); };
const DEFAULT={}; document.querySelectorAll('[data-t]').forEach(el=>DEFAULT[el.dataset.t]=el.textContent);
function applyLang(){
  document.documentElement.lang=LANG;
  const d=DICT(); document.querySelectorAll('[data-t]').forEach(el=>{ el.textContent=curfix(d&&d[el.dataset.t]?d[el.dataset.t]:DEFAULT[el.dataset.t]); });
  $('lang').value=LANG;
  render();
}
/* ---------- state ---------- */
const $=id=>document.getElementById(id);
let STEPS=[{from:1,rate:3},{from:3,rate:4.5},{from:5,rate:5.5}];
let BANK=5, DOCDONE={};
const store={get(k){try{return JSON.parse(localStorage.getItem('thlp_'+k));}catch(e){return null;}},set(k,v){try{localStorage.setItem('thlp_'+k,JSON.stringify(v));}catch(e){}}};
const IDS=['price','down','years','start','rmode','frate','xtype','xfreq','xval','lump','lumpat','inc','coinc','debts','dsr','trate','living','apprais','tdate','thai','share','other1','yearly','taxinc','borrowers','sfrom','scustom','ix','iret','itax','atype'];
function num(id){ const v=parseFloat($(id).value); return isFinite(v)?v:0; }
function incFX(){ const c=$('inccur'), f=$('fxrate'); if(!c||!f||c.value===CURR) return 1; const v=parseFloat(f.value); return isFinite(v)&&v>0?v:1; }
function plan(extra){
  const p={price:num('price'),down:num('down'),years:Math.max(1,num('years')),ppy:12,rmode:$('rmode').value,frate:num('frate')/100,
    xtype:$('xtype').value,xfreq:$('xfreq').value,xval:$('xtype').value==='amount'?num('xval'):num('xval')/100,lump:num('lump'),lumpAt:Math.max(1,Math.round(num('lumpat'))),shock:0,shockFrom:4};
  if(p.rmode==='steps') p.steps=STEPS.filter(s=>isFinite(s.from)&&isFinite(s.rate)).map(s=>({from:s.from,rate:s.rate/100})).sort((a,b)=>a.from-b.from);
  if(p.rmode==='bank') p.steps=bankSteps(BANKS[BANK]);
  if(p.rmode!=='fixed' && (!p.steps||!p.steps.length)) p.steps=[{from:1,rate:.05}];
  return Object.assign(p,extra||{});
}
/* ---------- formatting ---------- */
const fm=(x,d=0)=>isFinite(x)?x.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d}):'–';
const pc=(x,d=2)=>isFinite(x)?(x*100).toFixed(d)+'%':'–';
function dateOf(k){ const [y,m]=($('start').value||'2027-01').split('-').map(Number); const d=new Date(y,m-1+(k-1),1); return d.toLocaleDateString(LOC[LANG]||'en-GB',{month:'short',year:'numeric'}); }
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function tiles(el,arr){ $(el).innerHTML=arr.map(t=>`<div class="tile ${t.good?'good':''}"><div class="k">${esc(t.k)}</div><div class="v num">${esc(t.v)}</div><div class="s">${esc(t.s||'')}</div></div>`).join(''); }
function kv(el,arr){ $(el).innerHTML=arr.map(([a,b])=>`<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join(''); }
/* ---------- charts (SVG) ---------- */
function lineChart(el,series,opt){
  const W=760,H=260,P={l:64,r:14,t:12,b:28}; const all=series.flatMap(s=>s.pts);
  const xmin=opt.xmin||0, xmax=Math.max(...all.map(p=>p[0]),xmin+1), ymax=Math.max(...all.map(p=>p[1]),1)*1.05;
  const X=x=>P.l+(x-xmin)/(xmax-xmin)*(W-P.l-P.r), Y=y=>H-P.b-y/ymax*(H-P.t-P.b);
  let g=''; const ticks=4;
  for(let i=0;i<=ticks;i++){const v=ymax/ticks*i; g+=`<line x1="${P.l}" x2="${W-P.r}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)"/><text x="${P.l-6}" y="${Y(v)+4}" text-anchor="end">${fm(v)}</text>`;}
  const step=Math.max(1,Math.ceil((xmax-xmin)/10)); for(let x=xmin;x<=xmax;x+=step) g+=`<text x="${X(x)}" y="${H-8}" text-anchor="middle">${x}</text>`;
  series.forEach(s=>{ const d=s.pts.map((p,i)=>(i?'L':'M')+X(p[0]).toFixed(1)+','+Y(p[1]).toFixed(1)).join('');
    if(s.fill) g+=`<path d="${d}L${X(s.pts[s.pts.length-1][0])},${Y(0)}L${X(s.pts[0][0])},${Y(0)}Z" fill="${s.color}" opacity=".12"/>`;
    g+=`<path d="${d}" fill="none" stroke="${s.color}" stroke-width="${s.w||2.5}" ${s.dash?'stroke-dasharray="6 5"':''}/>`;
    const e=s.pts[s.pts.length-1]; g+=`<circle cx="${X(e[0])}" cy="${Y(e[1])}" r="3.5" fill="${s.color}"/>`; });
  $(el).innerHTML=`<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="${esc(opt.label)}">${g}</svg>`;
}
function barChart(el,items,opt){
  const W=760, rowH=opt.horizontal?26:0;
  if(opt.horizontal){
    const H=items.length*rowH+20, P=200, max=Math.max(1,...items.map(i=>i.v))*1.12;
    let g=''; items.forEach((it,i)=>{ const y=i*rowH+6, w=(it.v/max)*(W-P-20);
      g+=`<text x="${P-8}" y="${y+14}" text-anchor="end">${esc(it.l)}</text><rect x="${P}" y="${y+2}" width="${w}" height="${rowH-8}" rx="4" fill="${it.c||'var(--accent)'}"/><text x="${P+w+6}" y="${y+14}">${fm(it.v)}</text>`; });
    $(el).innerHTML=`<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="${esc(opt.label)}">${g}</svg>`; return;
  }
  const H=240,P={l:64,b:28,t:18}, max=Math.max(1,...items.map(i=>i.v))*1.15, bw=(W-P.l-20)/items.length;
  let g=''; for(let i=0;i<=4;i++){const v=max/4*i,y=H-P.b-v/max*(H-P.b-P.t); g+=`<line x1="${P.l}" x2="${W-10}" y1="${y}" y2="${y}" stroke="var(--line)"/><text x="${P.l-6}" y="${y+4}" text-anchor="end">${fm(v)}</text>`;}
  items.forEach((it,i)=>{ const h=it.v/max*(H-P.b-P.t), x=P.l+i*bw+bw*.18, y=H-P.b-h;
    g+=`<rect x="${x}" y="${y}" width="${bw*.64}" height="${h}" rx="4" fill="${it.c||'var(--accent)'}"/><text x="${x+bw*.32}" y="${y-5}" text-anchor="middle">${fm(it.v)}</text><text x="${x+bw*.32}" y="${H-8}" text-anchor="middle">${esc(it.l)}</text>`; });
  $(el).innerHTML=`<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="${esc(opt.label)}">${g}</svg>`;
}
function stackChart(el,years){
  const W=760,H=240,P={l:64,b:28,t:10}, max=Math.max(...years.map(y=>y.p+y.i),1)*1.08, bw=(W-P.l-14)/years.length;
  let g=''; for(let i=0;i<=4;i++){const v=max/4*i,y=H-P.b-v/max*(H-P.b-P.t); g+=`<line x1="${P.l}" x2="${W-10}" y1="${y}" y2="${y}" stroke="var(--line)"/><text x="${P.l-6}" y="${y+4}" text-anchor="end">${fm(v)}</text>`;}
  years.forEach((y,i)=>{ const hp=y.p/max*(H-P.b-P.t), hi=y.i/max*(H-P.b-P.t), x=P.l+i*bw+bw*.15, base=H-P.b;
    g+=`<rect x="${x}" y="${base-hp}" width="${bw*.7}" height="${hp}" fill="var(--accent)"/><rect x="${x}" y="${base-hp-hi}" width="${bw*.7}" height="${hi}" fill="var(--chart-3)"/>`;
    if(years.length<=20||i%2===0) g+=`<text x="${x+bw*.35}" y="${H-8}" text-anchor="middle">${i+1}</text>`; });
  $(el).innerHTML=`<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Principal and interest by year">${g}</svg>`;
}
/* ---------- render ---------- */
function stepsUI(){
  $('steps').innerHTML=STEPS.map((s,i)=>`<div class="st"><input aria-label="From year" type="number" min="1" value="${s.from}" data-i="${i}" data-f="from"><input aria-label="Rate %" type="number" step="0.01" value="${s.rate}" data-i="${i}" data-f="rate"><button class="x" data-del="${i}" aria-label="Remove">×</button></div>`).join('');
}
function render(){
  const mode=$('rmode').value;
  $('f-fixed').style.display=mode==='fixed'?'':'none'; $('f-steps').style.display=mode==='steps'?'':'none'; $('f-bank').style.display=mode==='bank'?'':'none';
  $('xval-l').textContent=$('xtype').value==='amount'?T('xv_amt'):T('xv_pct');
  const b=BANKS[BANK]; $('bankinfo').textContent=`${pc(b.y[0])} → ${pc(b.y[1])} → ${pc(b.y[2])} → ${pc(b.mrr+b.margin)} · ${b.c}`;
  const P=plan(), S=schedule(P), B0=schedule(P,{noExtra:true}), L=S.L;
  const saved=B0.tint-S.tint, mo=S.count%12, yr=Math.floor(S.count/12);
  tiles('plan-tiles',[{k:T('k_inst'),v:fm(S.first,2),s:T('s_first')},{k:T('k_payoff'),v:dateOf(S.count),s:`${yr} ${T('s_years')} ${mo} ${T('s_months')}`},
    {k:T('k_int'),v:fm(S.tint),s:pc(S.tint/L,1)+' '+T('s_ofloan')},{k:T('k_saved'),v:fm(saved),s:saved>0?(B0.count-S.count)+' '+T('s_sooner'):T('s_addx'),good:true}]);
  const pts=r=>{const a=[[0,L]];for(let y=1;y<=P.years;y++){const k=y*12;a.push([y,k<=r.rows.length?Math.max(0,r.rows[k-1].beg-(r.rows[k-1].paid-r.rows[k-1].int)):0]);}return a;};
  lineChart('ch-balance',[{pts:pts(B0),color:'var(--chart-2)',dash:true,w:2},{pts:pts(S),color:'var(--accent)',fill:true}],{label:'Loan balance'});
  const yrs=[]; S.rows.forEach(r=>{const y=Math.floor((r.k-1)/12); yrs[y]=yrs[y]||{p:0,i:0}; yrs[y].i+=r.int; yrs[y].p+=r.paid-r.int;}); stackChart('ch-split',yrs);
  $('cmp').innerHTML=`<tr><th></th><th>${T('c_with')}</th><th>${T('c_without')}</th><th>${T('c_diff')}</th></tr>`+
    [[T('r_first'),S.first,B0.first,2],[T('r_n'),S.count,B0.count,0],[T('r_paid'),S.tpaid,B0.tpaid,0],[T('r_int'),S.tint,B0.tint,0]].map(([l,a,c,d])=>`<tr><td>${l}</td><td>${fm(a,d)}</td><td>${fm(c,d)}</td><td>${fm(a-c,d)}</td></tr>`).join('')+
    `<tr><td>${T('r_payoff')}</td><td>${dateOf(S.count)}</td><td>${dateOf(B0.count)}</td><td></td></tr>`;
  // banks
  const BR=BANKS.map((bk,i)=>{const r=schedule(Object.assign({},P,{rmode:'bank',steps:bankSteps(bk)}),{noExtra:true}); return {i,bk,first:r.first,tot:r.tint};});
  const best=Math.min(...BR.map(x=>x.tot));
  $('banktbl').innerHTML=`<tr><th>${T('b_bank')}</th><th>${T('b_y1')}</th><th>${T('b_y2')}</th><th>${T('b_y3')}</th><th>${T('b_after')}</th><th>LTV</th><th>${T('b_first')}</th><th>${T('b_tot')}</th><th></th><th style="text-align:left">${T('b_cond')}</th></tr>`+
    BR.map(x=>{const bk=x.bk, ltvBad=P.price>0 && L/P.price>bk.ltv, termBad=P.years>bk.term, inUse=P.rmode==='bank'&&BANK===x.i;
      return `<tr class="${inUse?'pick':''} ${x.tot===best?'best':''}"><td><a href="${bk.u}" target="_blank" rel="noopener">${esc(bk.n)}</a></td><td>${pc(bk.y[0])}</td><td>${pc(bk.y[1])}</td><td>${pc(bk.y[2])}</td><td>${pc(bk.mrr+bk.margin)}</td>
      <td>${pc(bk.ltv,0)} ${ltvBad?`<span class="pill bad">${T('b_lim')}</span>`:''}${termBad?`<span class="pill bad">${bk.term}y</span>`:''}</td><td>${fm(x.first)}</td><td class="tot">${fm(x.tot)}</td>
      <td>${inUse?`<span class="pill good">${T('b_using')}</span>`:`<button class="btn" data-use="${x.i}">${T('b_use')}</button>`}</td><td style="text-align:left;font-size:12px;color:var(--muted)">${esc(bk.c)}</td></tr>`;}).join('');
  barChart('ch-banks',[...BR].sort((a,b)=>a.tot-b.tot).map(x=>({l:x.bk.n,v:x.tot,c:x.tot===best?'var(--good)':'var(--accent)'})),{horizontal:true,label:'Total interest by bank'});
  // affordability
  const inc=(num('inc')+num('coinc'))*incFX(), debts=num('debts'), lim=num('dsr')/100, hi=B0.hi, dsrv=inc?(hi+debts)/inc:0, left=inc-hi-debts;
  const maxi=Math.max(0,inc*lim-debts), maxl=maxi?pmt(num('trate')/1200,P.years*12,1)**-1*maxi:0;
  const ab=$('aff-banner'); ab.className='banner '+(!inc?'warn':dsrv<=lim*.8?'good':dsrv<=lim?'warn':'bad'); ab.textContent=!inc?T('a_need'):dsrv<=lim*.8?T('a_ok'):dsrv<=lim?T('a_tight'):T('a_over');
  tiles('aff-tiles',[{k:T('a_dsr'),v:pc(dsrv,1),s:'≤ '+pc(lim,0)},{k:T('a_left'),v:fm(left)},{k:T('a_max'),v:fm(maxl)},{k:T('a_maxp'),v:fm(maxl+P.down)}]);
  kv('aff-kv',[[T('a_tot'),fm(inc)],[T('a_hi'),fm(hi,2)],[T('a_maxi'),fm(maxi,2)],[T('a_room'),fm(maxl-L)]]);
  // costs & tax
  const elig=$('thai').value==='yes' && P.price<=7e6 && num('apprais')<=7e6 && $('tdate').value<='2027-06-30';
  const tf=num('apprais')*(elig?.0001:.02)*num('share')/100, mf=L*(elig?.0001:.01), sd=Math.min(L*.0005,10000), oth=num('other1'), fees=tf+mf+sd+oth;
  const savedFee=elig?(num('apprais')*.02*num('share')/100-tf)+(L*.01-mf):0;
  const nb=Math.max(1,Math.round(num('borrowers'))), ti=num('taxinc'); const tax=yrs.map((y,i)=>{const own=y.i/nb, ded=Math.min(100000/nb,own); return {y:i+1,own,ded,s:pit(ti)-pit(Math.max(0,ti-ded))};});
  const taxAll=tax.reduce((s,t)=>s+t.s,0);
  tiles('cost-tiles',[{k:T('k_cash'),v:fm(fees+P.down)},{k:T('k_true'),v:fm(S.first+num('yearly')/12)},{k:T('k_tax1'),v:fm(tax[0]?tax[0].s:0),good:true},{k:T('k_taxall'),v:fm(taxAll),good:true}]);
  kv('cost-kv',[[T('c_elig'),elig?T('yes'):T('no')],[T('c_tf'),fm(tf,2)],[T('c_mf'),fm(mf,2)],[T('c_sd'),fm(sd,2)],[T('c_oth'),fm(oth,2)],[T('c_fees'),fm(fees,2)],[T('c_down'),fm(P.down)],[T('c_saved'),fm(savedFee)]]);
  $('taxtbl').innerHTML=`<tr><th>${T('t_year')}</th><th>${T('t_int')}</th><th>${T('t_ded')}</th><th>${T('t_saved')}</th></tr>`+tax.map(t=>`<tr><td>${t.y}</td><td>${fm(t.own)}</td><td>${fm(t.ded)}</td><td style="color:var(--good)">${fm(t.s)}</td></tr>`).join('');
  // stress
  const shocks=[0,.01,.02,.03,num('scustom')/100], sf=Math.max(1,Math.round(num('sfrom')));
  const SR=shocks.map(s=>schedule(Object.assign({},P,{shock:s,shockFrom:sf})));
  const heads=[T('st_today'),'+1%','+2%','+3%',T('st_custom')+' +'+pc(shocks[4],1)];
  const dsrs=SR.map(r=>inc?(r.hi+debts)/inc:0);
  $('sttbl').innerHTML=`<tr><th></th>${heads.map(h=>`<th>${h}</th>`).join('')}</tr>`+
    [[T('st_hi'),r=>fm(r.hi,2)],[T('st_up'),r=>fm(r.hi-SR[0].hi,2)],[T('st_int'),r=>fm(r.tint)],[T('st_payoff'),r=>dateOf(r.count)]].map(([l,f])=>`<tr><td>${l}</td>${SR.map(r=>`<td>${f(r)}</td>`).join('')}</tr>`).join('')+
    `<tr><td>${T('st_dsr')}</td>${dsrs.map(d=>`<td>${pc(d,1)}</td>`).join('')}</tr><tr><td>${T('st_ok')}</td>${dsrs.map(d=>`<td>${!inc?'–':d<=lim?`<span class="pill good">✓</span>`:`<span class="pill bad">⚠</span>`}</td>`).join('')}</tr>`;
  const firstBad=dsrs.slice(0,4).findIndex(d=>inc&&d>lim); const sb=$('st-banner');
  sb.className='banner '+(firstBad<0?'good':'bad'); sb.textContent=firstBad<0?T('st_allok'):T('st_bad').replace('{x}',pc(shocks[firstBad],0));
  barChart('ch-stress',SR.map((r,i)=>({l:heads[i].split(' +')[0],v:r.hi,c:dsrs[i]>lim&&inc?'var(--bad)':'var(--chart-3)'})),{label:'Highest installment'});
  // invest vs prepay
  const iv=investVsPrepay(P,num('ix'),num('iret')/100,num('itax')/100); const win=iv.A>=iv.B;
  const vb=$('iv-banner'); vb.className='banner '+(win?'good':'warn'); vb.textContent=(win?T('iv_pre'):T('iv_inv'))+' '+T('iv_by').replace('{x}',fm(Math.abs(iv.A-iv.B))).replace('{r}',pc(iv.avg,1));
  tiles('iv-tiles',[{k:T('k_pre'),v:fm(iv.A),good:win},{k:T('k_inv'),v:fm(iv.B),good:!win},{k:T('k_pay'),v:dateOf(iv.payoffK)},{k:T('k_isav'),v:fm(iv.saved)}]);
  lineChart('ch-invest',[{pts:[[0,0],...iv.pathB.map((v,i)=>[i+1,v])],color:'var(--chart-3)'},{pts:[[0,0],...iv.pathA.map((v,i)=>[i+1,v])],color:'var(--good)'}],{label:'Investments over time'});
  // documents
  const at=$('atype').value; let tot=0,done=0;
  $('doclist').innerHTML=DOCS.map((d,i)=>{ if(d[0]==='h') return `<div class="secthead">${esc(docTxt(d,i))}</div>`;
    const on=d[0].includes(at), ck=!!DOCDONE[i]; if(on){tot++; if(ck) done++;}
    return `<label class="doc ${on?'':'off'} ${ck?'done':''}"><input type="checkbox" data-doc="${i}" ${ck?'checked':''} ${on?'':'disabled'}><span><span class="t">${esc(docTxt(d,i))}</span></span></label>`; }).join('');
  $('docprog-t').textContent=T('d_ready').replace('{a}',done).replace('{b}',tot); $('docprog').style.width=(tot?done/tot*100:0)+'%';
  // summary
  const rateTxt=P.rmode==='fixed'?pc(P.frate)+' fixed':P.rmode==='bank'?b.n:P.steps.map(s=>pc(s.rate)).join(' → ');
  const bestB=BR.find(x=>x.tot===best).bk.n;
  const SUM=[[T('sm_price'),fm(P.price)],[T('sm_loan'),fm(L)],[T('sm_term'),P.years+' '+T('s_years')],[T('sm_rate'),rateTxt],[T('sm_inst'),fm(S.first,2)],[T('sm_hi'),fm(B0.hi,2)],
    [T('sm_payoff'),dateOf(S.count)],[T('sm_int'),fm(S.tint)],[T('sm_saved'),fm(saved)],[T('sm_dsr'),pc(dsrv,1)],[T('sm_cash'),fm(fees+P.down)],[T('sm_tax'),fm(taxAll)],
    [T('sm_best'),bestB],[T('sm_st'),fm(SR[2].hi)],[T('sm_iv'),win?T('iv_pre'):T('iv_inv')],[T('sm_docs'),done+'/'+tot]];
  kv('sum-kv',SUM); window.__sum=SUM.map(([a,b])=>a+': '+b).join('\n');
  window.__R={P,S,B0,BR,best,SR,dsrv,lim,inc,debts,fees,taxAll,done,tot,rateTxt,iv,win,heads,sf};
  renderExtras();
  IDS.forEach(id=>store.set(id,$(id).value)); store.set('steps',STEPS); store.set('bank',BANK); store.set('docs',DOCDONE); store.set('lang',LANG);
}
/* ---------- new features: data ---------- */
const JR_TXT={
 booking:['Book the home','Pay the booking fee; ask the developer which banks they partner with','จองบ้าน','จ่ายเงินจอง ถามโครงการว่าร่วมกับธนาคารใดบ้าง'],
 spa:['Sign the sale & purchase agreement','Pay the contract deposit; keep every receipt','ทำสัญญาจะซื้อจะขาย','จ่ายเงินทำสัญญา เก็บใบเสร็จทุกใบ'],
 docs:['Gather your documents','Use the Documents tab checklist','เตรียมเอกสาร','ใช้รายการในแท็บเอกสาร'],
 apply:['Apply to 2–3 banks','Compare offers in Bank rates; bring the information sheet from Apply','ยื่นกู้ 2–3 ธนาคาร','เทียบข้อเสนอในแท็บดอกเบี้ยธนาคาร นำแผ่นข้อมูลจากแท็บยื่นกู้ไปด้วย'],
 apprais:['Bank appraisal','The bank values the property – this sets the maximum loan','ธนาคารประเมินราคา','ธนาคารประเมินมูลค่าทรัพย์ – กำหนดวงเงินกู้สูงสุด'],
 approve:['Loan approval letter','Compare rates, fees, insurance and the penalty for early repayment','ได้รับหนังสืออนุมัติ','เทียบดอกเบี้ย ค่าธรรมเนียม ประกัน และค่าปรับไถ่ถอนก่อนกำหนด'],
 inspect:['Final inspection','Check defects and ask the developer to fix them before transfer','ตรวจรับบ้าน','ตรวจข้อบกพร่อง ให้โครงการแก้ไขก่อนโอน'],
 contract:['Sign the loan contract','At the bank; confirm the rate schedule in writing','ทำสัญญากู้','ที่ธนาคาร ยืนยันอัตราดอกเบี้ยแต่ละปีเป็นลายลักษณ์อักษร'],
 transfer:['Transfer & mortgage registration','Land Office; register the mortgage the same day for the 0.01% fee','โอนกรรมสิทธิ์และจดจำนอง','ที่สำนักงานที่ดิน จดจำนองวันเดียวกันเพื่อได้ค่าธรรมเนียม 0.01%'],
 first:['First installment','Set up auto-debit; add your extra payment from the Plan tab','งวดแรก','ตั้งหักบัญชีอัตโนมัติ เพิ่มการโปะตามแท็บแผน'],
 tax:['Claim the interest deduction','Ask the bank for the interest certificate; file PND 90/91 by 31 Mar','ลดหย่อนดอกเบี้ยบ้าน','ขอหนังสือรับรองดอกเบี้ยจากธนาคาร ยื่น ภ.ง.ด.90/91 ภายใน 31 มี.ค.'],
 retain:['Ask for a retention rate','Three months before the promotion ends, ask your bank for a new rate','ขอลดดอกเบี้ย (Retention)','3 เดือนก่อนหมดโปร ขอธนาคารเดิมลดดอกเบี้ย'],
 refi:['Promotion ends – refinance or retain','Compare the retention offer with other banks (refinance after 3 years avoids the penalty in most contracts)','หมดโปร – รีไฟแนนซ์หรือรีเทนชัน','เทียบข้อเสนอธนาคารเดิมกับธนาคารอื่น (สัญญาส่วนใหญ่ไม่มีค่าปรับหลัง 3 ปี)']};
const APPLY_TH=BANKS.map(b=>({n:b.n,u:b.u,m:b.c})).concat([
 {n:'CIMB Thai',u:'https://www.cimbthai.com',m:'Home loans and refinance'},
 {n:'LH Bank',u:'https://www.lhbank.co.th',m:'Home loans; often partners with LH projects'},
 {n:'TISCO Bank',u:'https://www.tisco.co.th',m:'Home loans and refinance'},
 {n:'Islamic Bank of Thailand',u:'https://www.ibank.co.th',m:'Sharia-compliant home finance'}]);
const APPLY_MM=[
 {n:'KBZ Bank',u:'https://www.kbzbank.com',m:'Home and construction loans with long terms (up to about 25 years for construction)'},
 {n:'AYA Bank',u:'https://www.ayabank.com',m:'Home loan for buying or building'},
 {n:'Yoma Bank',u:'https://www.yomabank.com/en/personal/home-loan/',m:'Home loan; apply online or at a branch'},
 {n:'CB Bank',u:'https://www.cbbank.com.mm',m:'Ask at a branch about home loans'},
 {n:'UAB Bank',u:'https://www.uab.com.mm',m:'1–15 years; NRC, photo and household list; online or branch; about 4–6 weeks'},
 {n:'MAB Bank',u:'https://www.mabbank.com',m:'Home loan around 14% a year'},
 {n:'MCB Bank',u:'https://www.mcb.com.mm/personal/loans/home-loan/',m:'Home loan'},
 {n:'CHDB (Construction, Housing & Infrastructure Development Bank)',u:'',m:'State housing bank – apply at a branch'}];
const MM_NOTE_EN='Myanmar: loans are in kyat; the Central Bank of Myanmar sets a maximum lending rate – check each bank’s current rate. Usually needed: NRC card, household member list (Form 10), passport photos, income proof (salary letter or business licence and statements), ward/village administrator recommendation, and a guarantor (often spouse or parents). Foreigners cannot own land; condo units only within the foreign quota.';
const MM_NOTE_TH='เมียนมา: กู้เป็นเงินจ๊าด ธนาคารกลางเมียนมากำหนดเพดานดอกเบี้ยเงินกู้ – ตรวจสอบอัตราปัจจุบันของแต่ละธนาคาร เอกสารที่มักต้องใช้: บัตร NRC, ทะเบียนสมาชิกครัวเรือน (Form 10), รูปถ่าย, หลักฐานรายได้, หนังสือรับรองจากผู้ใหญ่บ้าน/แขวง และผู้ค้ำประกัน (มักเป็นคู่สมรสหรือพ่อแม่) ชาวต่างชาติซื้อที่ดินไม่ได้ ซื้อได้เฉพาะห้องชุดภายในโควตา';
const TH_NOTE_EN='Thailand: the bank’s own application form is filled in at the branch or online after you contact them – bring the information sheet below and the Documents checklist.';
const TH_NOTE_TH='ไทย: กรอกแบบฟอร์มของธนาคารที่สาขาหรือออนไลน์หลังติดต่อธนาคาร – นำแผ่นข้อมูลด้านล่างและรายการเอกสารไปด้วย';
Object.assign(TH,{t_whatif:'ลองปรับ',t_journey:'เส้นทางซื้อบ้าน',t_apply:'ยื่นกู้',t_advisor:'✦ ที่ปรึกษา',
 wi_h:'ถ้า…ล่ะ?',wi_s:'เลื่อนเพื่อดูผลทันที แผนของคุณไม่เปลี่ยนจนกว่าจะกดใช้',wi_price:'ราคาบ้าน',wi_down:'เงินดาวน์',wi_rate:'ดอกเบี้ยขึ้น / ลง',wi_years:'ระยะเวลา',wi_extra:'โปะเพิ่มทุกเดือน',wi_reset:'กลับไปแผนเดิม',wi_apply:'ใช้กับแผนของฉัน',
 sp_h:'บันทึกแผนนี้',sp_s:'เก็บหลายแบบแล้วเทียบกัน',sp_name:'ชื่อ',sp_save:'บันทึกเป็นแผน',wi_c:'ยอดหนี้: ลองปรับเทียบแผนเดิม',lg_wi:'ลองปรับ',lg_plan:'แผนของคุณ',sp_list:'แผนที่บันทึกไว้',sp_empty:'ยังไม่มีแผนที่บันทึก',
 jr_h:'เส้นทางซื้อบ้านของคุณ',jr_s:'วันที่นับย้อนจากวันโอน',jr_n:'ระยะเวลาโดยทั่วไปในไทย – โครงการและธนาคารเป็นผู้กำหนดจริง การอนุมัติมักใช้ 2–4 สัปดาห์หลังยื่นเอกสารครบ',
 ap_h:'ยื่นกู้กับธนาคาร',ap_s:'หน้าสินเชื่อบ้านทางการของธนาคารในไทยและเมียนมา แบบฟอร์มของแต่ละธนาคารอยู่บนเว็บไซต์หรือที่สาขา',cty_th:'ไทย',cty_mm:'เมียนมา',
 sh_h:'แผ่นข้อมูลพร้อมนำไปยื่น',sh_s:'ข้อมูลเงินกู้ของคุณจากเครื่องมือนี้ ไม่ใช่แบบฟอร์มธนาคาร – พิมพ์ เติมช่องว่าง และนำไปพร้อมเอกสาร',print:'พิมพ์ / บันทึกเป็น PDF',
 ai_h:'✦ ที่ปรึกษาสินเชื่อ AI',ai_s:'ถามอะไรก็ได้เกี่ยวกับแผนของคุณ Claude เห็นตัวเลขจากเครื่องมือนี้',ai_n:'คำแนะนำทั่วไป ไม่ใช่คำแนะนำทางการเงิน อัตราและกฎเปลี่ยนได้ – ยืนยันกับธนาคาร ตัวเลขจะถูกส่งให้ Claude เมื่อคุณถามเท่านั้น',ai_send:'ถาม'});
Object.assign(EN,{w_inst:'Installment',w_int:'Total interest',w_pay:'Paid off',w_loan:'Loan amount',w_vs:'vs your plan',
 sp_c:['Plan','Loan','First installment','Highest','Total interest','Paid off',''],sp_load:'Load',jr_done:'{a} of {b} steps done',jr_next:'Next: {t} – {d}',jr_all:'✓ All steps done – enjoy your home!',jr_days:'in {n} days',jr_ago:'{n} days ago',jr_today:'today',
 sh_title:'Home-loan application – information sheet',sh_by:'Prepared by the applicant on',sh_you:'Applicant',sh_loan:'Loan requested',
 sh_rows:['Full name','ID card / passport no.','Phone and e-mail','Employer / business','Position and years there','Monthly income','Co-borrower and income','Other monthly debts','Property price','Official appraised value','Down payment','Loan requested','Term','Preferred rate offer','Estimated first installment','Estimated debt-to-income','Planned transfer date','Documents ready'],
 ai_chips:['Is this loan affordable for me?','Which bank should I talk to first, and why?','Should I prepay or invest my extra money?','What happens if rates rise 2%?','When should I refinance or ask for retention?','What documents am I still missing?'],
 ai_think:'Thinking…',ai_off:'The AI advisor isn’t available in this view.',ai_busy:'Too many questions right now – try again in a minute.',ai_err:'Something went wrong – try again.',ai_ph:'Ask about your loan…',sp_ph:'e.g. Condo Onnut, KBank'});
Object.assign(TH,{w_inst:'ค่างวด',w_int:'ดอกเบี้ยรวม',w_pay:'ผ่อนหมดเมื่อ',w_loan:'ยอดกู้',w_vs:'เทียบแผนเดิม',
 sp_c:['แผน','ยอดกู้','ค่างวดแรก','สูงสุด','ดอกเบี้ยรวม','ผ่อนหมด',''],sp_load:'โหลด',jr_done:'ทำแล้ว {a} จาก {b} ขั้นตอน',jr_next:'ถัดไป: {t} – {d}',jr_all:'✓ ครบทุกขั้นตอน – ยินดีกับบ้านใหม่!',jr_days:'อีก {n} วัน',jr_ago:'{n} วันก่อน',jr_today:'วันนี้',
 sh_title:'แผ่นข้อมูลประกอบการขอสินเชื่อบ้าน',sh_by:'จัดทำโดยผู้กู้ วันที่',sh_you:'ผู้กู้',sh_loan:'วงเงินที่ขอ',
 sh_rows:['ชื่อ-นามสกุล','เลขบัตรประชาชน / หนังสือเดินทาง','โทรศัพท์และอีเมล','ที่ทำงาน / กิจการ','ตำแหน่งและอายุงาน','รายได้ต่อเดือน','ผู้กู้ร่วมและรายได้','หนี้อื่นต่อเดือน','ราคาบ้าน','ราคาประเมินทางราชการ','เงินดาวน์','วงเงินที่ขอ','ระยะเวลา','ข้อเสนอดอกเบี้ยที่สนใจ','ค่างวดแรกโดยประมาณ','ภาระหนี้ต่อรายได้โดยประมาณ','วันโอนที่วางแผน','เอกสารพร้อม'],
 ai_chips:['ฉันผ่อนไหวไหม?','ควรคุยกับธนาคารไหนก่อน เพราะอะไร?','ควรโปะหรือนำเงินไปลงทุน?','ถ้าดอกเบี้ยขึ้น 2% จะเป็นอย่างไร?','ควรรีไฟแนนซ์หรือขอลดดอกเบี้ยเมื่อไร?','ยังขาดเอกสารอะไรบ้าง?'],
 ai_think:'กำลังคิด…',ai_off:'ที่ปรึกษา AI ใช้ไม่ได้ในหน้านี้',ai_busy:'มีคำถามมากเกินไป – ลองใหม่ในอีกสักครู่',ai_err:'เกิดข้อผิดพลาด – ลองใหม่',ai_ph:'ถามเกี่ยวกับสินเชื่อของคุณ…',sp_ph:'เช่น คอนโดอ่อนนุช กสิกร'});
function docTxt(d,i){ if(LANG==='en') return d[1]; if(LANG==='th') return d[2]; const x=(LANGS[LANG]||{}).docs; return x&&x[i]?x[i]:d[1]; }
function jrTxt(k){ const tx=JR_TXT[k]; if(LANG==='en') return [tx[0],tx[1]]; if(LANG==='th') return [tx[2],tx[3]]; const x=(LANGS[LANG]||{}).jr; return x&&x[k]?x[k]:[tx[0],tx[1]]; }
Object.assign(EN,{th_note:TH_NOTE_EN,mm_note:MM_NOTE_EN,ap_site:'Official site',ap_branch:'Visit a branch',xv_amt:'Amount (THB)',xv_pct:'Percent (%)',someone:'Someone'});
Object.assign(TH,{th_note:TH_NOTE_TH,mm_note:MM_NOTE_TH,ap_site:'เว็บไซต์ทางการ',ap_branch:'ติดต่อที่สาขา',xv_amt:'จำนวน (บาท)',xv_pct:'เปอร์เซ็นต์ (%)',someone:'สมาชิก'});
Object.assign(LANGS,{th:TH},window.I18N||{});
/* ---------- new features: state ---------- */
let WI=null, SAVED=store.get('saved')||[], JDONE=store.get('jdone')||{}, CTY='th', CHAT=[], AIBUSY=false;
function wiFromPlan(){ const P=plan(); return {price:P.price,down:P.price?Math.round(P.down/P.price*100):0,rate:0,years:P.years,extra:P.xtype==='amount'&&P.xfreq==='every'?P.xval:0}; }
function wiPlan(){ return plan({price:WI.price,down:WI.price*WI.down/100,years:WI.years,shock:WI.rate/100,shockFrom:1,xtype:'amount',xfreq:'every',xval:WI.extra,lump:0}); }
function loadPlan(q){
  $('price').value=q.price; $('down').value=Math.round(q.down); $('years').value=q.years; $('rmode').value=q.rmode;
  if(q.rmode==='fixed') $('frate').value=+(q.frate*100).toFixed(3);
  else if(q.rmode==='steps') STEPS=q.steps.map(s=>({from:s.from,rate:+(s.rate*100).toFixed(3)}));
  else if(q.bank!=null){ BANK=q.bank; $('bank').value=BANK; }
  $('xtype').value=q.xtype; $('xfreq').value=q.xfreq; $('xval').value=q.xtype==='amount'?q.xval:+(q.xval*100).toFixed(3); $('lump').value=q.lump||0; $('lumpat').value=q.lumpAt||12;
  stepsUI(); WI=null; render();
}
function aiContext(){
  const R=window.__R; if(!R) return '';
  const top=[...R.BR].sort((a,b)=>a.tot-b.tot).slice(0,3).map(x=>`${x.bk.n}: first installment ${fm(x.first)} ${CURR}, total interest ${fm(x.tot)} ${CURR} (${pc(x.bk.y[0])}/${pc(x.bk.y[1])}/${pc(x.bk.y[2])} then ${pc(x.bk.mrr+x.bk.margin)})`).join('\n');
  const st=R.SR.map((r,i)=>`${R.heads[i]}: highest installment ${fm(r.hi)} ${CURR}, DSR ${R.inc?pc((r.hi+R.debts)/R.inc,1):'n/a'}`).join('\n');
  const jd=journeyDates($('tdate').value||'2026-12-15',$('start').value).map(j=>`${JR_TXT[j.key][0]} ${j.date}${JDONE[j.key]?' (done)':''}`).join('; ');
  return `TODAY: ${new Date().toISOString().slice(0,10)}\nCURRENCY: ${CURR}\nPLAN SUMMARY\n${window.__sum}\nMonthly income incl. co-borrower: ${fm(R.inc)} ${CURR}; other debts ${fm(R.debts)} ${CURR}; DSR limit ${pc(R.lim,0)}\nApplicant type: ${$('atype').selectedOptions[0].textContent}; Thai individual: ${$('thai').value}\nLOWEST-INTEREST BANK OFFERS (promotional rates published 3 Nov 2026)\n${top}\nSTRESS TEST (rates rise from year ${R.sf})\n${st}\nINVEST VS PREPAY: prepay ends with ${fm(R.iv.A)} THB invested, investing from day one ends with ${fm(R.iv.B)} THB\nJOURNEY: ${jd}`;
}
const AI_SYS=`You are a friendly, careful home-loan advisor inside the Home Loan Planner app (mainly Thai home loans; the user's currency is given in the data). The user's own numbers from the app are below. Answer the user's question using these numbers: be concrete (quote THB amounts and dates), short (under 200 words unless asked for more), and practical (end with one clear next step). Reply in the same language the user writes in (Thai, English, Burmese or any other). Explain Thai terms like MRR, DSR, retention and refinance simply. Never invent bank rates beyond those given; say rates must be confirmed with the bank. You are not a licensed financial advisor – say so briefly when recommending a financial decision. Plain text, no markdown tables.`;
async function ask(q){
  if(AIBUSY||!q.trim()) return; AIBUSY=true; $('ai-status').textContent='';
  CHAT.push({role:'user',content:q}); const bubble=drawChat(true);
  try{
    const sample=(window.claude&&window.claude.use)?await window.claude.use('sample'):null;
    if(!sample){ CHAT.pop(); drawChat(); $('ai-status').textContent=T('ai_off'); AIBUSY=false; return; }
    const msgs=CHAT.map((m,i)=>i===0?{role:'user',content:AI_SYS+'\n\n'+aiContext()+'\n\nQUESTION: '+m.content}:m);
    if(CHAT.length>1) msgs[msgs.length-1]={role:'user',content:'(Current app numbers)\n'+aiContext()+'\n\nQUESTION: '+q};
    const res=await sample(msgs,{cache:false,onText:({text})=>{bubble.textContent=text;}});
    CHAT.push({role:'assistant',content:res.text}); drawChat();
  }catch(e){
    CHAT.pop(); drawChat(); $('ai-status').textContent=e&&e.code==='not_granted'?T('ai_off'):e&&e.code==='rate_limited'?T('ai_busy'):T('ai_err');
  }
  AIBUSY=false;
}
function drawChat(pending){
  const c=$('chat'); c.innerHTML=CHAT.map(m=>`<div class="msg ${m.role==='user'?'u':'a'}">${esc(m.content)}</div>`).join('')+(pending?`<div class="msg a" id="pending">${esc(T('ai_think'))}</div>`:'');
  c.scrollTop=c.scrollHeight; return $('pending');
}
function dayDiff(iso){ const t=new Date(); const a=Date.UTC(t.getFullYear(),t.getMonth(),t.getDate()); const [y,m,d]=iso.split('-').map(Number); return Math.round((Date.UTC(y,m-1,d)-a)/864e5); }
function fdate(iso){ const [y,m,d]=iso.split('-').map(Number); return new Date(y,m-1,d).toLocaleDateString(LOC[LANG]||'en-GB',{day:'numeric',month:'short',year:'numeric'}); }
function renderExtras(){
  const R=window.__R;
  // what-if
  if(!WI) WI=wiFromPlan();
  $('w-price').value=WI.price; $('w-down').value=WI.down; $('w-rate').value=WI.rate; $('w-years').value=WI.years; $('w-extra').value=WI.extra;
  $('wv-price').textContent=fm(WI.price)+' '+CS(); $('wv-down').textContent=WI.down+'% · '+fm(WI.price*WI.down/100)+' '+CS(); $('wv-rate').textContent=(WI.rate>0?'+':'')+WI.rate.toFixed(2)+'%';
  $('wv-years').textContent=WI.years+' '+T('s_years'); $('wv-extra').textContent=fm(WI.extra)+' '+CS();
  const WP=wiPlan(), W=schedule(WP), base=R.S;
  const dl=(a,b,d,inv)=>{const x=a-b; if(Math.abs(x)<0.5) return ''; const up=inv?x<0:x>0; return `${x>0?'+':'−'}${fm(Math.abs(x),d)}`+(up?' ▲':' ▼');};
  const dlc=(a,b,inv)=>{const x=a-b; return Math.abs(x)<0.5?'':(inv?x<0:x>0)?'up':'down';};
  $('wi-tiles').innerHTML=[[T('w_inst'),fm(W.first,0),dl(W.first,base.first,0),dlc(W.first,base.first)],[T('w_int'),fm(W.tint),dl(W.tint,base.tint,0),dlc(W.tint,base.tint)],
    [T('w_pay'),dateOf(W.count),W.count!==base.count?`${W.count>base.count?'+':'−'}${Math.abs(W.count-base.count)} ${T('s_months')}`+(W.count>base.count?' ▲':' ▼'):'',W.count>base.count?'up':W.count<base.count?'down':''],
    [T('w_loan'),fm(W.L),dl(W.L,base.L,0),dlc(W.L,base.L)]].map(([k,v,d,c])=>`<div class="tile"><div class="k">${esc(k)}</div><div class="v num">${esc(v)}</div><div class="s"><span class="delta ${c}">${esc(d)}</span> ${d?esc(T('w_vs')):''}</div></div>`).join('');
  const yrsMax=Math.max(WP.years,R.P.years);
  const pts=r=>{const a=[[0,r.L]];for(let y=1;y<=yrsMax;y++){const k=y*12;a.push([y,k<=r.rows.length?Math.max(0,r.rows[k-1].beg-(r.rows[k-1].paid-r.rows[k-1].int)):0]);}return a;};
  lineChart('ch-whatif',[{pts:pts(base),color:'var(--chart-2)',dash:true,w:2},{pts:pts(W),color:'var(--accent)',fill:true}],{label:'What-if balance'});
  // saved plans
  const bestS=SAVED.length?Math.min(...SAVED.map(s=>s.r.tint)):0; const hd=T('sp_c');
  $('sptbl').innerHTML=SAVED.length?`<tr>${hd.map(h=>`<th>${esc(h)}</th>`).join('')}</tr>`+SAVED.map((s,i)=>`<tr class="${s.r.tint===bestS?'best':''}"><td>${esc(s.name)}</td><td>${fm(s.r.L)}</td><td>${fm(s.r.first)}</td><td>${fm(s.r.hi)}</td><td class="tot">${fm(s.r.tint)}</td><td>${esc(s.r.payoff)}</td><td style="white-space:nowrap"><button class="btn" data-load="${i}">${T('sp_load')}</button> <button class="x" data-sdel="${i}" aria-label="Delete">×</button></td></tr>`).join(''):'';
  $('sp-empty').style.display=SAVED.length?'none':'';
  $('sp-name').placeholder=T('sp_ph');
  // journey
  const tISO=$('tdate').value||'2026-12-15'; $('jdate').value=tISO;
  const J=journeyDates(tISO,$('start').value); let nd=0, next=null;
  $('tl').innerHTML=J.map(j=>{ const tx=jrTxt(j.key), dn=!!JDONE[j.key]; if(dn) nd++; const isNext=!dn&&!next; if(isNext) next={t:tx[0],date:j.date};
    const n=dayDiff(j.date), when=n===0?T('jr_today'):n>0?T('jr_days').replace('{n}',n):T('jr_ago').replace('{n}',-n);
    return `<li class="${dn?'done':''} ${isNext?'next':''}"><span class="dot"><input type="checkbox" data-jr="${j.key}" ${dn?'checked':''} aria-label="${esc(tx[0])}"></span><div><div class="ttl">${esc(tx[0])}</div><div class="d">${esc(tx[1])}</div></div><div style="text-align:right"><div class="when ${!dn&&n<0?'past':''} ${!dn&&n>=0&&n<=14?'soon':''}">${fdate(j.date)}</div><div class="d">${dn?'✓':when}</div></div></li>`; }).join('');
  $('jr-prog-t').textContent=T('jr_done').replace('{a}',nd).replace('{b}',J.length); $('jr-prog').style.width=(nd/J.length*100)+'%';
  $('jr-next').textContent=next?T('jr_next').replace('{t}',next.t).replace('{d}',fdate(next.date)):T('jr_all');
  // apply
  $('cty-th').setAttribute('aria-pressed',CTY==='th'); $('cty-mm').setAttribute('aria-pressed',CTY==='mm');
  const list=CTY==='th'?APPLY_TH:APPLY_MM;
  $('bankcards').innerHTML=list.map(b=>`<div class="bc"><h3>${esc(b.n)}</h3><div class="m">${esc(b.m)}</div><div class="links">${b.u?`<a href="${b.u}" target="_blank" rel="noopener">${esc(T('ap_site'))} ↗</a>`:`<span class="m">${esc(T('ap_branch'))}</span>`}</div></div>`).join('');
  $('ap-note').textContent=CTY==='th'?T('th_note'):T('mm_note');
  const P=R.P, rows=T('sh_rows'), bl='<span class="blank"></span>';
  const vals=[bl,bl,bl,bl,bl,fm(num('inc'))+' '+CURR,num('coinc')?fm(num('coinc'))+' '+CURR:bl,fm(num('debts'))+' '+CURR,fm(P.price)+' '+CURR,fm(num('apprais'))+' '+CURR,fm(P.down)+' '+CURR,fm(R.S.L)+' '+CURR,P.years+' '+T('s_years'),esc(R.rateTxt),fm(R.S.first)+' '+CURR,pc(R.dsrv,1),fdate(tISO),R.done+' / '+R.tot];
  $('sheet').innerHTML=`<h3>${esc(T('sh_title'))}</h3><p class="hint">${esc(T('sh_by'))} ${fdate(new Date().toISOString().slice(0,10))}</p><table>${rows.map((r,i)=>`<tr><td>${esc(r)}</td><td>${vals[i]}</td></tr>`).join('')}</table>`;
  // advisor
  $('ai-chips').innerHTML=T('ai_chips').map(c=>`<button class="chip" data-ask="${esc(c)}">${esc(c)}</button>`).join('');
  $('ai-q').placeholder=T('ai_ph');
  store.set('saved',SAVED); store.set('jdone',JDONE);
  renderMore();
}
/* ---------- tracker, refinance, rent vs buy, share & sync ---------- */
const APP_LINKS={pages:'https://robopoudel.github.io/thai-home-loan-planner/',releases:'https://github.com/RoboPoudel/thai-home-loan-planner/releases/latest',repo:'https://github.com/RoboPoudel/thai-home-loan-planner'};
let ACT=store.get('act')||{}, DB=null, ME=null, USER=null, SHARED=[], NOTES=[];
Object.assign(EN,{tr_paid:'Payments logged',tr_bal:'Real balance now',tr_vs:'vs plan',tr_ahead:'Ahead of plan by {x} THB',tr_behind:'Behind plan by {x} THB',tr_on:'On plan',tr_none:'Log your first payment to start tracking',tr_int:'Interest paid so far',tr_cols:['#','Date','Rate','Planned','Interest','Balance (plan)','Paid'],
 tr_sync_on:'Shared with your family – everyone sees the same log.',tr_sync_off:'Saved in this browser.',
 rf_cols:['Option','Installment','Remaining interest','Costs','Total cost','Saving vs staying','Break-even'],rf_stay:'Stay as you are',rf_retn:'Retention',rf_refn:'Refinance to {b}',rf_best:'{o} saves about {x} THB over the rest of the loan',rf_none:'Staying as you are is cheapest with these numbers',rf_balat:'Balance when you switch (after payment {k}): {b} THB · {n} payments left · penalty {p} THB',rf_mo:'{n} months',rf_never:'never',
 tu_inst:'Top-up installment',tu_int:'Top-up total interest',tu_both:'Both loans per month',tu_dsr:'Debt-to-income with top-up',
 rb_buyw:'Buying: wealth after {y} years',rb_rentw:'Renting: wealth after {y} years',rb_buy:'Buying comes out ahead by about {x} THB after {y} years',rb_rentwin:'Renting and investing comes out ahead by about {x} THB after {y} years',rb_be:'Buying wins from year',rb_nobe:'not within this period',rb_cost:'First-year cost: buy vs rent',
 ry_gross:'Gross rental yield',ry_net:'Net yield after costs',ry_cf:'Monthly cash flow after installment',ry_coc:'Cash-on-cash return',
 fm_by:'by',fm_cols:['Plan','Shared by','Loan','Installment','Total interest',''],fm_none:'No shared plans yet.',fm_saved:'Shared with your family.',fm_err:'Couldn’t save – you may only have view access.',fm_load:'Load',
 lk_ok:'Link copied – anyone who opens it sees your numbers (they are in the link).',lk_bad:"Couldn't copy – here is the link:",
 xl_imp:'Imported from {f}.',xl_exp:'Your updated planner is ready: {f}',xl_err:'Couldn’t read that file: {e}',xl_ppy:'Note: the Excel file uses {n} payments a year; the web app uses monthly payments.',xl_wait:'Working…',
 ins:[['Use in any browser','Open the planner on GitHub Pages – works on phone and computer.',APP_LINKS.pages,'Open website'],['Install on your phone','Open the website, then Share → Add to Home Screen (iPhone) or ⋮ → Install app (Android). Works offline.',APP_LINKS.pages,'Open website'],['Android app (.apk)','Download from the latest release and allow “install from this source”.',APP_LINKS.releases,'Latest release'],['Windows app (.exe)','Portable app – download and run, no install needed.',APP_LINKS.releases,'Latest release'],['Source code','Everything is on GitHub.',APP_LINKS.repo,'GitHub repo']]});
Object.assign(TH,{t_tracker:'ติดตามการผ่อน',t_refi:'รีไฟแนนซ์',t_rentbuy:'เช่าหรือซื้อ',t_share:'แชร์และซิงก์',
 tr_h:'ติดตามการผ่อน',tr_s:'บันทึกยอดที่จ่ายจริงแต่ละเดือน',tr_k:'งวดที่',tr_amt:'ยอดที่จ่าย (บาท)',tr_log:'บันทึกการจ่าย',tr_plan:'จ่ายตามแผน',tr_n:'เดือนที่ข้ามไปนับว่าจ่ายตามแผน แก้ไขในตารางได้ ลบช่องเพื่อยกเลิก',tr_tbl:'รายเดือน',
 tr_paid:'งวดที่บันทึกแล้ว',tr_bal:'ยอดหนี้จริงตอนนี้',tr_vs:'เทียบแผน',tr_ahead:'เร็วกว่าแผน {x} บาท',tr_behind:'ช้ากว่าแผน {x} บาท',tr_on:'ตรงตามแผน',tr_none:'บันทึกการจ่ายงวดแรกเพื่อเริ่มติดตาม',tr_int:'ดอกเบี้ยที่จ่ายแล้ว',tr_cols:['งวด','วันที่','ดอกเบี้ย','ตามแผน','ดอกเบี้ย','ยอดหนี้ (แผน)','จ่ายจริง'],
 tr_sync_on:'แชร์กับครอบครัว – ทุกคนเห็นบันทึกเดียวกัน',tr_sync_off:'บันทึกไว้ในเบราว์เซอร์นี้',
 rf_h:'รีไฟแนนซ์หรือรีเทนชัน?',rf_s:'จากแผนของคุณ ไม่รวมการโปะ',rf_at:'เปลี่ยนหลังจาก (ปี)',rf_ret:'รีเทนชัน – อยู่ธนาคารเดิม',rf_rr:'ดอกเบี้ยใหม่ที่ได้ (%)',rf_rf:'ค่าธรรมเนียมรีเทนชัน (บาท)',rf_ref:'รีไฟแนนซ์ – ย้ายธนาคาร',rf_pp:'ค่าปรับไถ่ถอนก่อนกำหนด (%)',rf_py:'ค่าปรับมีผลภายใน (ปี)',rf_reg:'ค่าจดจำนอง (%)',rf_oth:'ค่าประเมินและอื่น ๆ (บาท)',rf_n:'รีไฟแนนซ์มีอากรแสตมป์ 0.05% (สูงสุด 10,000) สัญญาส่วนใหญ่คิดค่าปรับเฉพาะ 3 ปีแรก – ตรวจสอบสัญญาของคุณ',rf_c:'ค่าใช้จ่ายที่เหลือแต่ละทางเลือก',
 tu_h:'สินเชื่อเพิ่มวงเงิน / จำนองที่สอง',tu_s:'กู้เพิ่มโดยใช้บ้านค้ำ',tu_amt:'วงเงินเพิ่ม (บาท)',tu_r:'ดอกเบี้ย (%)',tu_y:'จำนวนปี',
 rf_cols:['ทางเลือก','ค่างวด','ดอกเบี้ยที่เหลือ','ค่าใช้จ่าย','ต้นทุนรวม','ประหยัดเทียบอยู่ต่อ','คุ้มทุนใน'],rf_stay:'อยู่ต่อแบบเดิม',rf_retn:'รีเทนชัน',rf_refn:'รีไฟแนนซ์ไป {b}',rf_best:'{o} ประหยัดประมาณ {x} บาท ตลอดสัญญาที่เหลือ',rf_none:'อยู่ต่อแบบเดิมถูกที่สุดตามตัวเลขนี้',rf_balat:'ยอดหนี้ตอนเปลี่ยน (หลังงวดที่ {k}): {b} บาท · เหลือ {n} งวด · ค่าปรับ {p} บาท',rf_mo:'{n} เดือน',rf_never:'ไม่คุ้มทุน',
 tu_inst:'ค่างวดวงเงินเพิ่ม',tu_int:'ดอกเบี้ยรวมวงเงินเพิ่ม',tu_both:'ค่างวดรวมสองสัญญา',tu_dsr:'ภาระหนี้ต่อรายได้รวมวงเงินเพิ่ม',
 rb_h:'เช่าหรือซื้อ?',rb_s:'ใช้เงินเท่ากัน: คนเช่านำเงินดาวน์และส่วนต่างรายเดือนไปลงทุน',rb_rent:'ค่าเช่าบ้านใกล้เคียง (บาท/เดือน)',rb_up:'ค่าเช่าขึ้นต่อปี (%)',rb_y:'เทียบระยะ (ปี)',rb_g:'ราคาบ้านขึ้นต่อปี (%)',rb_r:'ผลตอบแทนลงทุนต่อปี (%)',rb_sell:'ค่าใช้จ่ายในการขาย (%)',rb_n:'ใช้เงินกู้ไม่รวมการโปะ บวกค่าใช้จ่ายรายปีและค่าธรรมเนียมวันโอนจากแท็บค่าใช้จ่าย',
 ry_h:'ปล่อยเช่าแทน?',ry_s:'ผลตอบแทนถ้าซื้อบ้านนี้เพื่อปล่อยเช่า',rb_vac:'ช่วงว่าง / ไม่มีผู้เช่า (%)',rb_c:'ความมั่งคั่งตามเวลา',lg_buy:'ซื้อ',lg_rent:'เช่าและลงทุน',
 rb_buyw:'ซื้อ: ความมั่งคั่งหลัง {y} ปี',rb_rentw:'เช่า: ความมั่งคั่งหลัง {y} ปี',rb_buy:'ซื้อดีกว่าประมาณ {x} บาท หลัง {y} ปี',rb_rentwin:'เช่าแล้วลงทุนดีกว่าประมาณ {x} บาท หลัง {y} ปี',rb_be:'ซื้อเริ่มคุ้มกว่าในปีที่',rb_nobe:'ไม่ถึงในช่วงนี้',rb_cost:'ค่าใช้จ่ายปีแรก ซื้อเทียบเช่า',
 ry_gross:'ผลตอบแทนค่าเช่าขั้นต้น',ry_net:'ผลตอบแทนสุทธิหลังค่าใช้จ่าย',ry_cf:'กระแสเงินสดต่อเดือนหลังผ่อน',ry_coc:'ผลตอบแทนต่อเงินสดที่ลง',
 fm_h:'แผนครอบครัว',fm_s:'แชร์แผนและบันทึกกับผู้กู้ร่วมและครอบครัว',fm_share:'แชร์แผนปัจจุบัน',fm_notes:'บันทึกครอบครัว',fm_post:'โพสต์',fm_off:'การแชร์ในครอบครัวใช้ได้เมื่อเปิดเครื่องมือนี้ใน Claude: แชร์ให้ครอบครัวจากปุ่ม Share แล้วทุกคนจะเห็นแผนและบันทึกเดียวกัน ที่อื่นให้ใช้ “คัดลอกลิงก์แผน” ด้านล่าง',fm_plans:'แผนที่แชร์',
 fm_by:'โดย',fm_cols:['แผน','แชร์โดย','ยอดกู้','ค่างวด','ดอกเบี้ยรวม',''],fm_none:'ยังไม่มีแผนที่แชร์',fm_saved:'แชร์กับครอบครัวแล้ว',fm_err:'บันทึกไม่ได้ – คุณอาจมีสิทธิ์ดูอย่างเดียว',fm_load:'โหลด',
 lk_h:'ลิงก์แผน',lk_s:'ลิงก์ที่เปิดเครื่องมือนี้พร้อมตัวเลขของคุณ – ส่งทาง LINE หรืออีเมล',lk_copy:'คัดลอกลิงก์แผน',lk_ok:'คัดลอกแล้ว – ใครเปิดลิงก์จะเห็นตัวเลขของคุณ (อยู่ในลิงก์)',lk_bad:'คัดลอกไม่ได้ – ลิงก์คือ:',
 xl_h:'ซิงก์กับไฟล์ Excel',xl_s:'ใช้กับไฟล์ Mortgage_Planner.xlsx จาก Claude',xl_in:'นำเข้า: โหลดตัวเลขจากไฟล์ Excel',xl_out:'ส่งออก: เขียนแผนนี้ลงไฟล์ Excel แล้วดาวน์โหลด',xl_n:'ซิงก์ราคา เงินดาวน์ ระยะเวลา งวดแรก ดอกเบี้ย (สูงสุด 20 ช่วง) การโปะ เงินก้อน ความสามารถผ่อน และค่าใช้จ่าย ไฟล์อยู่ในเครื่องของคุณ Excel จะคำนวณใหม่เมื่อเปิดไฟล์',
 xl_imp:'นำเข้าจาก {f} แล้ว',xl_exp:'ไฟล์ที่อัปเดตพร้อมแล้ว: {f}',xl_err:'อ่านไฟล์ไม่ได้: {e}',xl_ppy:'หมายเหตุ: ไฟล์ Excel ใช้ {n} งวดต่อปี เว็บใช้รายเดือน',xl_wait:'กำลังทำงาน…',
 ins_h:'ติดตั้งแอป',ins_s:'มือถือ Windows หรือเบราว์เซอร์ใดก็ได้',
 ins:[['ใช้ในเบราว์เซอร์','เปิดเว็บบน GitHub Pages – ใช้ได้ทั้งมือถือและคอมพิวเตอร์',APP_LINKS.pages,'เปิดเว็บไซต์'],['ติดตั้งบนมือถือ','เปิดเว็บไซต์ แล้วกด แชร์ → เพิ่มไปยังหน้าจอโฮม (iPhone) หรือ ⋮ → ติดตั้งแอป (Android) ใช้ได้แม้ออฟไลน์',APP_LINKS.pages,'เปิดเว็บไซต์'],['แอป Android (.apk)','ดาวน์โหลดจากรีลีสล่าสุด และอนุญาต “ติดตั้งจากแหล่งนี้”',APP_LINKS.releases,'รีลีสล่าสุด'],['แอป Windows (.exe)','แอปพกพา – ดาวน์โหลดแล้วเปิดได้เลย ไม่ต้องติดตั้ง',APP_LINKS.releases,'รีลีสล่าสุด'],['ซอร์สโค้ด','ทุกอย่างอยู่บน GitHub',APP_LINKS.repo,'GitHub repo']]});
function renderMore(){
  const R=window.__R, P=R.P, inc=R.inc;
  // tracker
  const tr=trackerReplay(P,ACT), plan=R.S;
  const tb=$('tr-banner'); tb.className='banner '+(!tr.logged?'warn':tr.ahead>=-0.5?'good':'bad');
  tb.textContent=!tr.logged?T('tr_none'):Math.abs(tr.ahead)<0.5?T('tr_on'):tr.ahead>0?T('tr_ahead').replace('{x}',fm(tr.ahead)):T('tr_behind').replace('{x}',fm(-tr.ahead));
  tiles('tr-tiles',[{k:T('tr_paid'),v:tr.logged+' / '+plan.count,s:pc(plan.count?tr.last/plan.count:0,0)},{k:T('tr_bal'),v:fm(tr.bal),s:T('tr_vs')+' '+fm(tr.planBal),good:tr.ahead>0},{k:T('tr_int'),v:fm(tr.intPaid)},{k:T('k_payoff'),v:dateOf(plan.count)}]);
  const nextK=Math.max(1,tr.last+1); if(document.activeElement!==$('tr-k')&&document.activeElement!==$('tr-amt')){ $('tr-k').value=nextK; $('tr-amt').value=plan.rows[nextK-1]?Math.round(plan.rows[nextK-1].paid):''; }
  if(!(document.activeElement&&document.activeElement.dataset&&document.activeElement.dataset.pay)){
    const c=T('tr_cols');
    $('trtbl').innerHTML=`<tr>${c.map(h=>`<th>${esc(h)}</th>`).join('')}</tr>`+plan.rows.map((r,i)=>{ const k=i+1, a=ACT[k];
      return `<tr${k===nextK?' class="pick"':''}><td>${k}</td><td>${dateOf(k)}</td><td>${pc(r.rate)}</td><td>${fm(r.paid)}</td><td>${fm(r.int)}</td><td>${fm(balAfter(plan,k))}</td><td><input data-pay="${k}" type="number" step="100" value="${a!=null?a:''}" aria-label="Paid ${k}" style="width:110px;font:inherit;text-align:right;color:var(--ink);background:${a!=null?'var(--good-soft)':'var(--accent-soft)'};border:0;border-radius:6px;padding:3px 6px"></td></tr>`; }).join('');
  }
  $('tr-sync').textContent=DB?T('tr_sync_on'):T('tr_sync_off');
  // refinance
  const bi=+$('rf-bank').value||0, o={at:Math.round(num('rf-at')*12),retRate:num('rf-rr')/100,retFee:num('rf-rf'),bank:BANKS[bi],penPct:num('rf-pp')/100,penYears:num('rf-py'),regPct:num('rf-reg')/100,other:num('rf-oth'),topAmt:num('tu-amt'),topRate:num('tu-r')/100,topYears:Math.max(1,num('tu-y'))};
  const rf=refiCompare(P,o), opts=[rf.stay,rf.ret,rf.refi], lbl=x=>x.lbl==='stay'?T('rf_stay'):x.lbl==='ret'?T('rf_retn'):T('rf_refn').replace('{b}',BANKS[bi].n);
  const best=[rf.ret,rf.refi].sort((a,b)=>b.save-a.save)[0]; const rb=$('rf-banner');
  rb.className='banner '+(best.save>0?'good':'warn'); rb.textContent=best.save>0?T('rf_best').replace('{o}',lbl(best)).replace('{x}',fm(best.save)):T('rf_none');
  const cc=T('rf_cols');
  $('rftbl').innerHTML=`<tr>${cc.map(h=>`<th>${esc(h)}</th>`).join('')}</tr>`+opts.map(x=>`<tr class="${x===best&&x.save>0?'best':''}"><td>${esc(lbl(x))}</td><td>${fm(x.inst)}</td><td>${fm(x.int)}</td><td>${fm(x.fees)}</td><td>${fm(x.total)}</td><td class="tot">${x.lbl==='stay'?'–':fm(x.save)}</td><td>${x.lbl==='stay'?'–':x.be==null?T('rf_never'):x.be===0?'–':T('rf_mo').replace('{n}',x.be)}</td></tr>`).join('');
  $('rf-bal').textContent=T('rf_balat').replace('{k}',rf.m).replace('{b}',fm(rf.B)).replace('{n}',rf.n).replace('{p}',fm(rf.penalty));
  barChart('ch-refi',opts.map(x=>({l:lbl(x).slice(0,28),v:x.total,c:x===best&&x.save>0?'var(--good)':x.lbl==='stay'?'var(--chart-2)':'var(--accent)'})),{horizontal:true,label:'Remaining cost'});
  const both=rf.stay.inst+rf.top.inst;
  tiles('tu-tiles',[{k:T('tu_inst'),v:fm(rf.top.inst)},{k:T('tu_int'),v:fm(rf.top.int)},{k:T('tu_both'),v:fm(both)},{k:T('tu_dsr'),v:inc?pc((both+R.debts)/inc,1):'–',s:'≤ '+pc(R.lim,0)}]);
  // rent vs buy
  const y=Math.max(1,Math.round(num('rb-y'))), rv=rentVsBuy(P,{rent:num('rb-rent'),rentUp:num('rb-up')/100,years:y,growth:num('rb-g')/100,ret:num('rb-r')/100,sell:num('rb-sell')/100,yearly:num('yearly'),upfront:R.fees,vac:num('rb-vac')/100});
  const bw=rv.buy>=rv.rent, bn=$('rb-banner'); bn.className='banner '+(bw?'good':'warn');
  bn.textContent=(bw?T('rb_buy'):T('rb_rentwin')).replace('{x}',fm(Math.abs(rv.buy-rv.rent))).replace('{y}',y);
  tiles('rb-tiles',[{k:T('rb_buyw').replace('{y}',y),v:fm(rv.buy),good:bw},{k:T('rb_rentw').replace('{y}',y),v:fm(rv.rent),good:!bw},{k:T('rb_be'),v:rv.be!=null?String(Math.ceil(rv.be)):T('rb_nobe')},{k:T('rb_cost'),v:fm(R.B0.first+num('yearly')/12),s:'vs '+fm(num('rb-rent'))}]);
  lineChart('ch-rb',[{pts:[[0,P.down+R.fees],...rv.path.map(p=>[p.y,p.rent])],color:'var(--chart-3)'},{pts:[[0,P.price*(1-num('rb-sell')/100)-R.S.L],...rv.path.map(p=>[p.y,p.buy])],color:'var(--accent)'}],{label:'Wealth over time'});
  tiles('ry-tiles',[{k:T('ry_gross'),v:pc(rv.gross,1)},{k:T('ry_net'),v:pc(rv.net,1)},{k:T('ry_cf'),v:fm(rv.cashflow),good:rv.cashflow>0},{k:T('ry_coc'),v:pc(rv.coc,1),good:rv.coc>0}]);
  // share & sync
  $('fm-on').hidden=!DB; $('fm-off').hidden=!!DB;
  const fc=T('fm_cols');
  $('fmtbl').innerHTML=SHARED.length?`<tr>${fc.map(h=>`<th>${esc(h)}</th>`).join('')}</tr>`+SHARED.map((s,i)=>`<tr><td>${esc(s.name||'')}</td><td data-uid="${esc(s.by||'')}">…</td><td>${fm(s.r&&s.r.L)}</td><td>${fm(s.r&&s.r.first)}</td><td>${fm(s.r&&s.r.tint)}</td><td style="white-space:nowrap"><button class="btn" data-fload="${i}">${T('fm_load')}</button>${USER&&(s.by===ME||USER.canEdit())?` <button class="x" data-fdel="${i}" aria-label="Delete">×</button>`:''}</td></tr>`).join(''):'';
  $('fm-empty').textContent=SHARED.length?'':T('fm_none');
  $('fm-notes').innerHTML=NOTES.map(n=>`<div class="doc" style="grid-template-columns:1fr"><div><span class="w" data-uid="${esc(n.by||'')}">…</span> <span class="w">· ${esc(new Date(n.at).toLocaleString(LOC[LANG]||'en-GB',{dateStyle:'medium',timeStyle:'short'}))}</span><div style="white-space:pre-wrap">${esc(n.text||'')}</div></div></div>`).join('');
  names();
  $('ins').innerHTML=T('ins').map((x,i)=>x.length===3?[x[0],x[1],EN.ins[i][2],x[2]]:x).map(([h,d,u,l])=>`<div class="bc"><h3>${esc(h)}</h3><div class="m">${esc(d)}</div><div class="links"><a href="${u}" target="_blank" rel="noopener">${esc(l)} ↗</a></div></div>`).join('');
  store.set('act',ACT);
}
async function names(){ if(!USER) return; const els=[...document.querySelectorAll('[data-uid]')]; const ids=[...new Set(els.map(e=>e.dataset.uid).filter(Boolean))]; if(!ids.length) return;
  const ps=await USER.profiles(ids); els.forEach(e=>{ const p=ps[e.dataset.uid]; e.textContent=(p&&p.name)||T('someone'); }); }
/* the plan as a plain object (also the Excel sync and plan-link format) */
function exportInputs(){ const o={}; ['price','down','years','start','frate','xtype','xfreq','xval','lump','lumpat','inc','coinc','debts','dsr','trate','living','apprais','tdate','thai','share','other1','yearly','taxinc','borrowers'].forEach(id=>{ const el=$(id); o[id]=el.type==='number'?num(id):el.value; });
  o.rmode=$('rmode').value; o.steps=STEPS.map(s=>({from:s.from,rate:s.rate})); o.bankName=BANKS[BANK].n; o.lang=LANG; return o; }
function importInputs(o){ for(const k in o){ const el=$(k); if(el&&o[k]!=null&&k!=='lang'&&k!=='rmode') el.value=o[k]; }
  if(o.rmode){ $('rmode').value=o.rmode; } if(Array.isArray(o.steps)&&o.steps.length) STEPS=o.steps.slice(0,20);
  if(o.bankName){ const i=BANKS.findIndex(b=>b.n===o.bankName); if(i>=0){ BANK=i; $('bank').value=i; } else if(o.rmode==='bank') $('rmode').value='steps'; }
  if(o.lang&&LANGS[o.lang]) LANG=o.lang; WI=null; stepsUI(); applyLang(); }
async function initShared(){
  if(!(window.claude&&window.claude.use)) return;
  const [db,user]=await Promise.all([window.claude.use('db'),window.claude.use('user')]);
  if(!db) return; DB=db; USER=user; try{ ME=user?await user.id():null; }catch(e){}
  const t=setTimeout(()=>{$('fm-status').textContent='';},10000);
  db.collection('plans').orderBy('at','desc').limit(30).onSnapshot(s=>{ clearTimeout(t); SHARED=s.docs.map(d=>Object.assign({id:d.id},d.data())); renderMore(); },e=>{ $('fm-status').textContent=T('fm_err'); });
  db.collection('notes').orderBy('at','desc').limit(30).onSnapshot(s=>{ NOTES=s.docs.map(d=>d.data()); renderMore(); },()=>{});
  subTracker();
  renderMore();
}
let actTimer=null;
function saveAct(){ store.set('act',ACT); if(!DB) return; clearTimeout(actTimer); actTimer=setTimeout(()=>{ DB.doc('tracker/main').set({act:ACT,at:Date.now(),by:ME}).catch(()=>{$('tr-sync').textContent=T('fm_err');}); },800); }
function b64e(s){ return btoa(unescape(encodeURIComponent(s))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''); }
function b64d(s){ s=s.replace(/-/g,'+').replace(/_/g,'/'); return decodeURIComponent(escape(atob(s))); }
/* Windows app: PDF preview window; Android app: system print screen; browsers: normal print */
function printPage(title){
  if(window.desktop&&window.desktop.printPreview){ window.desktop.printPreview('Home Loan Planner').catch(()=>window.print()); return; }
  if(window.AndroidBridge&&window.AndroidBridge.print){ window.AndroidBridge.print('Home Loan Planner'); return; }
  window.print();
}
function copyText(t){ if(navigator.clipboard&&navigator.clipboard.writeText) return navigator.clipboard.writeText(t);
  return new Promise((ok,no)=>{ const ta=document.createElement('textarea'); ta.value=t; ta.style.position='fixed'; ta.style.opacity='0'; document.body.appendChild(ta); ta.select(); const r=document.execCommand('copy'); ta.remove(); r?ok():no(); }); }
async function saveFile(blob,filename){
  if(window.AndroidBridge&&window.AndroidBridge.saveFile){ const b=new Uint8Array(await blob.arrayBuffer()); let s=''; for(let i=0;i<b.length;i+=32768) s+=String.fromCharCode.apply(null,b.subarray(i,i+32768)); window.AndroidBridge.saveFile(btoa(s),filename); return; }
  const dl=(window.claude&&window.claude.use)?await window.claude.use('downloads'):null;
  if(dl){ await dl.save({filename,data:blob}); return; }
  const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download=filename; document.body.appendChild(a); a.click(); setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},2000);
}
/* ---------- events ---------- */
function route(){ const h=(location.hash||'#home').slice(1); const v=document.getElementById('v-'+h)?h:'home';
  document.querySelectorAll('.view').forEach(s=>s.classList.toggle('on',s.id==='v-'+v));
  document.querySelectorAll('nav.tabs a').forEach(a=>a.setAttribute('aria-current',a.getAttribute('href')==='#'+v?'page':'false')); }
window.addEventListener('hashchange',route);
$('bank').innerHTML=BANKS.map((b,i)=>`<option value="${i}">${esc(b.n)}</option>`).join(''); $('rf-bank').innerHTML=$('bank').innerHTML; $('rf-bank').value=5;
IDS.push('rf-at','rf-rr','rf-rf','rf-bank','rf-pp','rf-py','rf-reg','rf-oth','tu-amt','tu-r','tu-y','rb-rent','rb-up','rb-y','rb-g','rb-r','rb-sell','rb-vac');
window.__firstRun=store.get('price')==null;
IDS.forEach(id=>{const v=store.get(id); if(v!=null&&$(id)) $(id).value=v;});
const sSt=store.get('steps'); if(Array.isArray(sSt)&&sSt.length) STEPS=sSt; const sB=store.get('bank'); if(sB!=null) BANK=sB; $('bank').value=BANK;
const sD=store.get('docs'); if(sD) DOCDONE=sD; const sL=store.get('lang'); if(sL) LANG=sL;
const WMAP={'w-price':'price','w-down':'down','w-rate':'rate','w-years':'years','w-extra':'extra'};
document.addEventListener('input',e=>{ const id=e.target.id;
  if(WMAP[id]){ WI[WMAP[id]]=parseFloat(e.target.value); renderExtras(); return; }
  if(id==='sp-name'||id==='ai-q'||id==='fm-name'||id==='fm-note'||id==='xl-in'||id==='xl-out'||e.target.dataset.pay) return;
  if(id==='tr-k'||id==='tr-amt') return;
  if(id==='jdate'){ if(e.target.value){ $('tdate').value=e.target.value; render(); } return; }
  if(e.target.dataset.jr){ JDONE[e.target.dataset.jr]=e.target.checked; renderExtras(); return; }
  WI=null;
  if(e.target.dataset.f){ const i=+e.target.dataset.i; STEPS[i][e.target.dataset.f]=parseFloat(e.target.value); render(); return; }
  if(e.target.id==='bank') BANK=+e.target.value; if(e.target.dataset.doc!=null) DOCDONE[e.target.dataset.doc]=e.target.checked; render(); });
document.addEventListener('change',async e=>{ const t=e.target;
  if(t.id==='bank'){BANK=+t.value;render();return;}
  if(t.id==='lang'){LANG=t.value;applyLang();return;}
  if(t.dataset.pay){ const k=+t.dataset.pay, v=parseFloat(t.value); if(t.value===''||!isFinite(v)) delete ACT[k]; else ACT[k]=v; saveAct(); t.blur(); renderMore(); return; }
  if((t.id==='xl-in'||t.id==='xl-out')&&t.files&&t.files[0]){ const f=t.files[0], msg=$('xl-msg'); msg.textContent=T('xl_wait');
    try{ const buf=await f.arrayBuffer();
      if(t.id==='xl-in'){ const o=await XL.importPlan(buf); const ppy=o.ppy; delete o.ppy; importInputs(o); msg.textContent=T('xl_imp').replace('{f}',f.name)+(ppy&&ppy!==12?' '+T('xl_ppy').replace('{n}',ppy):''); }
      else { const name=f.name.replace(/\.xlsx$/i,'')+'_updated.xlsx'; const blob=await XL.exportPlan(buf,exportInputs()); await saveFile(blob,name); msg.textContent=T('xl_exp').replace('{f}',name); }
    }catch(err){ msg.textContent=T('xl_err').replace('{e}',err&&err.message||err); }
    t.value=''; }
});
document.addEventListener('click',e=>{
  const u=e.target.closest('[data-use]'); if(u){ BANK=+u.dataset.use; $('bank').value=BANK; $('rmode').value='bank'; render(); return; }
  const d=e.target.closest('[data-del]'); if(d){ if(STEPS.length>1) STEPS.splice(+d.dataset.del,1); stepsUI(); render(); return; }
  if(e.target.id==='addstep' && STEPS.length<20){ const last=STEPS[STEPS.length-1]; STEPS.push({from:(last?last.from:0)+1,rate:last?last.rate:5}); stepsUI(); render(); }
  if(e.target.id==='tr-log'||e.target.id==='tr-plan'){ const k=Math.max(1,Math.round(num('tr-k'))), pl=window.__R.S.rows[k-1];
    ACT[k]=e.target.id==='tr-plan'?(pl?Math.round(pl.paid*100)/100:0):num('tr-amt'); saveAct(); renderMore(); return; }
  if(e.target.id==='fm-share'&&DB){ const q=normalizePlan(plan()), r=schedule(q); const nm=($('fm-name').value.trim()||'Plan').slice(0,40);
    DB.collection('plans').add({name:nm,by:ME,at:Date.now(),inputs:exportInputs(),r:{L:r.L,first:r.first,tint:r.tint}}).then(()=>{$('fm-status').textContent=T('fm_saved'); $('fm-name').value='';}).catch(()=>{$('fm-status').textContent=T('fm_err');}); return; }
  if(e.target.id==='fm-post'&&DB){ const tx=$('fm-note').value.trim().slice(0,500); if(!tx) return; DB.collection('notes').add({text:tx,by:ME,at:Date.now()}).then(()=>{$('fm-note').value='';}).catch(()=>{$('fm-status').textContent=T('fm_err');}); return; }
  const fl=e.target.closest('[data-fload]'); if(fl){ const s=SHARED[+fl.dataset.fload]; if(s&&s.inputs){ importInputs(s.inputs); location.hash='#plan'; } return; }
  const fd=e.target.closest('[data-fdel]'); if(fd&&DB){ const s=SHARED[+fd.dataset.fdel]; if(s) DB.collection('plans').doc(s.id).delete().catch(()=>{$('fm-status').textContent=T('fm_err');}); return; }
  if(e.target.id==='lk-copy'){ const url=APP_LINKS.pages+'#p='+b64e(JSON.stringify(exportInputs()));
    copyText(url).then(()=>{$('lk-msg').textContent=T('lk_ok');}).catch(()=>{$('lk-msg').textContent=T('lk_bad')+' '+url;}); return; }
  if(e.target.id==='w-reset'){ WI=null; renderExtras(); return; }
  if(e.target.id==='w-apply'){ loadPlan(normalizePlan(wiPlan())); location.hash='#plan'; return; }
  if(e.target.id==='sp-save'){ const q=normalizePlan(wiPlan()), r=schedule(q), r0=schedule(q,{noExtra:true});
    SAVED.push({name:($('sp-name').value.trim()||('Plan '+(SAVED.length+1))).slice(0,40),q,r:{L:r.L,first:r.first,hi:r0.hi,tint:r.tint,payoff:dateOf(r.count)}}); $('sp-name').value=''; renderExtras(); return; }
  const ld=e.target.closest('[data-load]'); if(ld){ loadPlan(SAVED[+ld.dataset.load].q); location.hash='#plan'; return; }
  const sd=e.target.closest('[data-sdel]'); if(sd){ SAVED.splice(+sd.dataset.sdel,1); renderExtras(); return; }
  if(e.target.id==='cty-th'||e.target.id==='cty-mm'){ CTY=e.target.id==='cty-th'?'th':'mm'; renderExtras(); return; }
  if(e.target.id==='print'){ printPage(T('sh_title')); return; }
  const ch=e.target.closest('[data-ask]'); if(ch){ ask(ch.dataset.ask); return; }
  if(e.target.id==='ai-send'){ const q=$('ai-q').value; $('ai-q').value=''; ask(q); return; }
  if(e.target.id==='copy'){ copyText(window.__sum).then(()=>$('copied').textContent=T('copied')).catch(()=>$('copied').textContent=T('copyfail')); }
});
document.addEventListener('keydown',e=>{ if(e.target.id==='ai-q'&&e.key==='Enter'&&!e.shiftKey){ e.preventDefault(); const q=e.target.value; e.target.value=''; ask(q); } });
if((location.hash||'').startsWith('#p=')){ try{ const o=JSON.parse(b64d(location.hash.slice(3))); history.replaceState(null,'',location.pathname+location.search+'#plan'); setTimeout(()=>importInputs(o),0); }catch(e){} }
stepsUI(); route(); applyLang(); initShared();
