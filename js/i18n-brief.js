/* Home-page brief strings */
(function(){
var EN = {
  'br.tag':'At a glance','br.h':'Everything we do, in brief.','br.lead':'A short summary of each topic. Tap "See more" for the full details, photos and references.','br.more':'See more',
  'br.ops.1':'Data centers end to end, in nine stages from design to operation','br.ops.2':'Fiber, FTTH and wireless networks built by our own crews','br.ops.3':'Low current systems and software licences from the same team',
  'br.pro.1':'FTTH for Orange Egypt at Owest, Domina Coral Bay and The Address West','br.pro.2':'Data centers for Orange Business Services and Travco','br.pro.3':'Hotels, banks, events and industrial sites',
  'br.jc.1':'11 buildings cabled with R&M for Orange Egypt','br.jc.2':'32 km of OM4 fiber backbone','br.jc.3':'Handover building by building, target March 2027',
  'br.trk.1':'Live progress dashboard for every project','br.trk.2':'Field app for site photos and updates','br.trk.3':'Test results and handover documents in one place',
  'br.inv.1':'Sole agent of Futureline, HFCL, Qubix-CCS and Nexconec','br.inv.2':'R&M Platinum partner and certified supplier','br.inv.3':'Search the catalogue and build a quote online',
  'br.lab.1':'Patch cords, pigtails and trunks made to exact length','br.lab.2':'Every cord tested, insertion loss ≤0.3 dB','br.lab.3':'Design a cord online and add it to your quote',
  'br.svc.1':'IT supply, power and solar','br.svc.2':'Security, ELV and smart buildings','br.svc.3':'Testing, maintenance, relocation and migration',
  'br.gal.1':'20 photos of data halls, fiber and sites','br.gal.2':'Filter by data centers, fiber, sites and team','br.gal.3':'Open any photo full screen',
  'br.cert.1':'ISO 9001, ISO 14001 and ISO 45001 certified','br.cert.2':'Brand authorisations and technology partners','br.cert.3':'Trusted by Orange, TMG, Coca-Cola Egypt and others',
  'br.tl.1':'Fiber link loss budget calculator','br.tl.2':'Copper cabling quantity estimator','br.tl.3':'Add any result straight to your quote',
  'br.news.1':'Our new headquarters in New Cairo','br.news.2':'Justice City progress and 3Track for clients','br.news.3':'Answers to the questions clients ask most',
  'br.con.1':'WhatsApp, email or phone','br.con.2':'Visit our office in New Cairo','br.con.3':'Send your whole quote basket in one message'
};
var AR = {
  'br.tag':'نظرة سريعة','br.h':'كل ما نقدمه، باختصار.','br.lead':'ملخص قصير لكل موضوع. اضغط "اعرف المزيد" للتفاصيل الكاملة والصور والمراجع.','br.more':'اعرف المزيد',
  'br.ops.1':'مراكز بيانات متكاملة، في تسع مراحل من التصميم إلى التشغيل','br.ops.2':'شبكات ألياف وFTTH ولاسلكية تنفذها فرقنا','br.ops.3':'أنظمة التيار الخفيف وتراخيص البرمجيات من الفريق نفسه',
  'br.pro.1':'FTTH لأورنج مصر في أويست ودومينا كورال باي وذا أدرس ويست','br.pro.2':'مراكز بيانات لأورنج بيزنس سيرفيسز وترافكو','br.pro.3':'فنادق وبنوك وفعاليات ومواقع صناعية',
  'br.jc.1':'11 مبنى بكابلات R&M لصالح أورنج مصر','br.jc.2':'32 كم من الألياف OM4 للشبكة الرئيسية','br.jc.3':'تسليم مبنى تلو الآخر، والموعد المستهدف مارس 2027',
  'br.trk.1':'لوحة متابعة مباشرة لكل مشروع','br.trk.2':'تطبيق ميداني لصور الموقع والتحديثات','br.trk.3':'نتائج الاختبارات ومستندات التسليم في مكان واحد',
  'br.inv.1':'الوكيل الحصري لـ Futureline وHFCL وQubix-CCS وNexconec','br.inv.2':'شريك بلاتيني ومورد معتمد لـ R&M','br.inv.3':'ابحث في الكتالوج وكوّن طلب السعر أونلاين',
  'br.lab.1':'باتش كورد وبيغتيل وترانك بالطول المطلوب تماماً','br.lab.2':'كل كورد مختبر، وفقد الإدخال ≤0.3 dB','br.lab.3':'صمّم الكورد أونلاين وأضفه إلى طلب السعر',
  'br.svc.1':'توريد تقنية المعلومات والطاقة والطاقة الشمسية','br.svc.2':'الأمن والتيار الخفيف والمباني الذكية','br.svc.3':'الاختبار والصيانة والنقل والترحيل',
  'br.gal.1':'20 صورة لقاعات البيانات والألياف والمواقع','br.gal.2':'تصفية حسب مراكز البيانات والألياف والمواقع والفريق','br.gal.3':'افتح أي صورة بملء الشاشة',
  'br.cert.1':'حاصلون على ISO 9001 وISO 14001 وISO 45001','br.cert.2':'تفويضات العلامات وشركاء التكنولوجيا','br.cert.3':'يثق بنا أورنج ومجموعة طلعت مصطفى وكوكاكولا مصر وغيرهم',
  'br.tl.1':'حاسبة ميزانية فقد وصلة الألياف','br.tl.2':'حاسبة كميات الكابلات النحاسية','br.tl.3':'أضف أي نتيجة مباشرة إلى طلب السعر',
  'br.news.1':'مقرنا الجديد في القاهرة الجديدة','br.news.2':'تقدم مدينة العدالة وإتاحة 3Track للعملاء','br.news.3':'إجابات أكثر الأسئلة شيوعاً',
  'br.con.1':'واتساب أو البريد الإلكتروني أو الهاتف','br.con.2':'زر مكتبنا في القاهرة الجديدة','br.con.3':'أرسل طلب السعر كاملاً في رسالة واحدة'
};
var I = window.I18N || (window.I18N = {en:{}, ar:{}});
for (var k in EN) I.en[k] = EN[k];
for (var k2 in AR) I.ar[k2] = AR[k2];
})();
