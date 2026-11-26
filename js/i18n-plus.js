/* Extra strings for the animated / plugin layer. Merged into window.I18N. */
(function(){
var EN = {
  'gl.ph':'Supply routes · live','gl.s1':'source countries','gl.s2':'items in local stock','gl.s3':'sole-agency brands',
  'mp.1':'Fiber patch cords','mp.2':'Fiber optic cable','mp.3':'ODF & cassettes','mp.4':'PLC splitters','mp.5':'Cat6A cabling','mp.6':'Racks & cabinets','mp.7':'MPO trunks','mp.8':'Fusion splicing',
  'ga.tag':'From the field','ga.h':'Data halls, fiber, patching and the crews behind them.','ga.lead':'Swipe or drag through the gallery. Tap any photo to open it full screen.',
  'ga.all':'All','ga.dc':'Data centers','ga.fib':'Fiber & patching','ga.site':'Sites & buildings','ga.team':'Team & stock',
  'ga.open':'Open photo','ga.close':'Close','ga.prev':'Previous photo','ga.next':'Next photo',
  'ga.c1':'Data hall, structured cabling','ga.c2':'Cold aisle corridor','ga.c3':'Server room lighting and racks','ga.c4':'Cabinets and patching',
  'ga.c5':'Fiber distribution rack','ga.c6':'Patch panel termination','ga.c7':'LC duplex patch cords','ga.c8':'High-density fiber panel',
  'ga.c9':'OM4 patch cords, ready to ship','ga.c10':'Fiber patch cord bundles','ga.c11':'New Administrative Capital','ga.c12':'Hospitality and resorts',
  'ga.c13':'Hotel networks','ga.c14':'Corporate towers','ga.c15':'Residential FTTH','ga.c16':'Site crew on the job',
  'ga.c17':'Testing and certification','ga.c18':'Local stock warehouse','ga.c19':'Exhibitions and events','ga.c20':'Cable assembly bench',
  'tl.tag':"Engineer's toolkit",'tl.h':'Quick calculators for planning your next link.','tl.lead':'Rough planning figures in seconds. Add the result to your quote and our engineers will confirm it.',
  'lbg.t':'Fiber link loss budget','lbg.len':'Link length (km)','lbg.wl':'Wavelength','lbg.con':'Connector pairs','lbg.spl':'Fusion splices','lbg.sp':'Splitter','lbg.none':'None',
  'lbg.bud':'Power budget (dB)','lbg.res':'Estimated link loss','lbg.mar':'Margin','lbg.pass':'Within budget','lbg.fail':'Over budget',
  'lbg.b1':'Fiber','lbg.b2':'Connectors','lbg.b3':'Splices','lbg.b4':'Splitter',
  'lbg.note':'Typical values: 3.0 dB/km at 850 nm, 0.35 at 1310 nm, 0.25 at 1550 nm; 0.3 dB per connector pair; 0.1 dB per splice.',
  'cq.t':'Copper cabling estimator','cq.pts':'Data points','cq.avg':'Average run (m)','cq.slk':'Slack and waste (%)','cq.cat':'Category',
  'cq.res':'Cable needed','cq.box':'boxes of 305 m','cq.pp':'24-port patch panels','cq.pc':'patch cords (2 per point)',
  'cq.warn':'Runs over 90 m exceed the permanent link limit. Consider a closer telecom room or fiber.','cq.note':'Panels are rounded up per 24 ports. Patch cords: one at the desk, one in the rack.',
  'tl.add':'Add to quote','tl.added':'Added to your quote',
  'wa.t':'Chat with 3TECH','wa.s':'Sales team on WhatsApp','wa.hi':'Hello! What can we help you with? Pick a topic and we will continue on WhatsApp.',
  'wa.q1':'Price quote for products','wa.q2':'Site survey for a project','wa.q3':'Patch cord assembly order','wa.q4':'Talk to an engineer','wa.open':'Chat on WhatsApp','wa.x':'Close chat',
  'tt.up':'Back to top','hero.scroll':'Scroll'
};
var AR = {
  'gl.ph':'مسارات التوريد · مباشر','gl.s1':'دول المنشأ','gl.s2':'منتج في المخزون المحلي','gl.s3':'علامات بوكالة حصرية',
  'mp.1':'باتش كورد فايبر','mp.2':'كابلات الألياف الضوئية','mp.3':'ODF وكاسيتات','mp.4':'مقسمات PLC','mp.5':'كابلات Cat6A','mp.6':'كبائن وراكات','mp.7':'كابلات MPO','mp.8':'لحام الألياف',
  'ga.tag':'من مواقع العمل','ga.h':'قاعات بيانات وألياف وتوصيلات، والفرق التي تنفذها.','ga.lead':'اسحب لتصفح المعرض، واضغط على أي صورة لفتحها بملء الشاشة.',
  'ga.all':'الكل','ga.dc':'مراكز البيانات','ga.fib':'الألياف والتوصيلات','ga.site':'المواقع والمباني','ga.team':'الفريق والمخزون',
  'ga.open':'فتح الصورة','ga.close':'إغلاق','ga.prev':'الصورة السابقة','ga.next':'الصورة التالية',
  'ga.c1':'قاعة بيانات، كابلات منظمة','ga.c2':'ممر التبريد البارد','ga.c3':'غرفة خوادم وكبائن','ga.c4':'كبائن وتوصيلات',
  'ga.c5':'راك توزيع ألياف','ga.c6':'تركيب لوحة توصيل','ga.c7':'باتش كورد LC مزدوج','ga.c8':'لوحة ألياف عالية الكثافة',
  'ga.c9':'باتش كورد OM4 جاهزة للشحن','ga.c10':'حزم باتش كورد فايبر','ga.c11':'العاصمة الإدارية الجديدة','ga.c12':'الفنادق والمنتجعات',
  'ga.c13':'شبكات الفنادق','ga.c14':'الأبراج الإدارية','ga.c15':'FTTH للمشروعات السكنية','ga.c16':'فريق الموقع أثناء العمل',
  'ga.c17':'الاختبار والاعتماد','ga.c18':'مخزن المخزون المحلي','ga.c19':'المعارض والفعاليات','ga.c20':'منضدة تجميع الكابلات',
  'tl.tag':'أدوات المهندس','tl.h':'حاسبات سريعة لتخطيط وصلتك القادمة.','tl.lead':'أرقام تخطيط تقريبية في ثوانٍ. أضف النتيجة إلى طلب السعر وسيؤكدها مهندسونا.',
  'lbg.t':'ميزانية فقد وصلة الألياف','lbg.len':'طول الوصلة (كم)','lbg.wl':'الطول الموجي','lbg.con':'أزواج الموصلات','lbg.spl':'نقاط اللحام','lbg.sp':'المقسم','lbg.none':'بدون',
  'lbg.bud':'ميزانية القدرة (dB)','lbg.res':'الفقد المتوقع للوصلة','lbg.mar':'الهامش','lbg.pass':'ضمن الميزانية','lbg.fail':'تتجاوز الميزانية',
  'lbg.b1':'الألياف','lbg.b2':'الموصلات','lbg.b3':'اللحامات','lbg.b4':'المقسم',
  'lbg.note':'قيم نموذجية: 3.0 dB/كم عند 850 nm، و0.35 عند 1310 nm، و0.25 عند 1550 nm؛ 0.3 dB لكل زوج موصلات؛ 0.1 dB لكل لحام.',
  'cq.t':'حاسبة الكابلات النحاسية','cq.pts':'عدد نقاط البيانات','cq.avg':'متوسط طول المسار (م)','cq.slk':'الاحتياطي والهالك (%)','cq.cat':'الفئة',
  'cq.res':'الكابل المطلوب','cq.box':'علبة 305 م','cq.pp':'لوحة توصيل 24 منفذ','cq.pc':'باتش كورد (2 لكل نقطة)',
  'cq.warn':'المسارات الأطول من 90 م تتجاوز حد الوصلة الدائمة. فكّر في غرفة اتصالات أقرب أو في الألياف.','cq.note':'تُقرّب اللوحات لأعلى لكل 24 منفذ. الباتش كورد: واحد عند المكتب وواحد في الراك.',
  'tl.add':'أضف إلى طلب السعر','tl.added':'تمت الإضافة إلى طلب السعر',
  'wa.t':'تواصل مع 3TECH','wa.s':'فريق المبيعات على واتساب','wa.hi':'أهلاً! كيف يمكننا مساعدتك؟ اختر موضوعاً وسنكمل المحادثة على واتساب.',
  'wa.q1':'عرض سعر لمنتجات','wa.q2':'معاينة موقع لمشروع','wa.q3':'طلب تجميع باتش كورد','wa.q4':'التحدث مع مهندس','wa.open':'تواصل عبر واتساب','wa.x':'إغلاق المحادثة',
  'tt.up':'العودة للأعلى','hero.scroll':'مرّر'
};
var I = window.I18N || (window.I18N = {en:{}, ar:{}});
for (var k in EN) I.en[k] = EN[k];
for (var k2 in AR) I.ar[k2] = AR[k2];
})();
