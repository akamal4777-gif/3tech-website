/* Strings for product-themed widgets */
(function(){
var EN = {
  'bs.tag':'Brands we represent','bs.h':'Engineered worldwide. Stocked in Cairo.','bs.lead':'We are the sole agent in Egypt for four international brands and an R&M Platinum partner. Each brand below, with where it comes from and what we supply.',
  'bs.sole':'Sole agent in Egypt','bs.plat':'Platinum partner','bs.from':'Origin','bs.what':'We supply',
  'bs.fl':'Fiber optic cable, FTTH and passive network products','bs.hf':'Optical fiber cables for backbone, access and FTTH','bs.qb':'Network cabinets, racks and accessories','bs.nx':'Optics, transceivers and active accessories','bs.rm':'Copper and fiber structured cabling systems',
  'bs.in':'New Delhi, India','bs.it':'Padova, Italy','bs.hk':'Hong Kong','bs.ch':'Wetzikon, Switzerland','bs.route':'Shipped to our New Cairo warehouse',
  'svp.tag':'Service portfolio','svp.more':'See all services',
  'sr.tag':'Product line','sr.h':'Patch cords, modules and panels, in stock.','sr.lead':'The parts that make every link: fiber and copper patch cords, Cat6 and Cat6A modules, patch panels, ODFs and splitters.','sr.add':'Add to quote','sr.inv':'See in inventory','sr.lab':'Build in the lab',
  'sr.1.t':'Fiber patch cords','sr.1.d':'LC, SC, FC and ST, single mode OS2 and multimode OM3, OM4 and OM5, simplex or duplex, made to length in our lab.','sr.1.a':'LC · SC · FC · ST','sr.1.b':'OS2 · OM3 · OM4 · OM5','sr.1.c':'Any length',
  'sr.2.t':'MPO trunk cables','sr.2.d':'Pre-terminated 12 and 24 fiber trunks for high-density data center links.','sr.2.a':'12F · 24F','sr.2.b':'OM4 · OS2','sr.2.c':'Pre-tested',
  'sr.3.t':'Copper patch cords','sr.3.d':'Cat6 and Cat6A cords in UTP and shielded versions, colour-coded for tidy racks.','sr.3.a':'Cat6 · Cat6A','sr.3.b':'U/UTP · S/FTP','sr.3.c':'LSZH jackets',
  'sr.4.t':'Cat6 & Cat6A keystone modules','sr.4.d':'Keystone jacks for faceplates and patch panels, unshielded and shielded.','sr.4.a':'Cat6 · Cat6A','sr.4.b':'UTP · STP','sr.4.c':'Keystone format',
  'sr.5.t':'Copper patch panels','sr.5.d':'24 and 48 port panels, flat or angled, loaded or modular.','sr.5.a':'24 · 48 ports','sr.5.b':'1U · 2U','sr.5.c':'Flat · angled',
  'sr.6.t':'ODF & fiber cassettes','sr.6.d':'Rack-mount ODFs with LC and SC adapters, splice trays and cassettes.','sr.6.a':'12 to 144 F','sr.6.b':'LC · SC','sr.6.c':'Splice trays',
  'sr.7.t':'PLC splitters','sr.7.d':'Splitters for FTTH networks, from 1:4 to 1:64.','sr.7.a':'1:4 to 1:64','sr.7.b':'SC/APC','sr.7.c':'FTTH ready',
  'sr.8.t':'Racks & cabinets','sr.8.d':'19-inch floor and wall cabinets with cable management.','sr.8.a':'Floor · wall','sr.8.b':'19 inch','sr.8.c':'Cable managers',
  'pp.tag':'Plug in','pp.h':'Patch a link yourself.','pp.lead':'Tap a port to plug in a cord, tap again to unplug it. The panel reports each link the way a switch would.',
  'pp.cu':'24-port Cat6A patch panel','pp.fo':'12-port LC duplex fiber panel','pp.auto':'Patch all','pp.clear':'Clear','pp.up':'links up','pp.idle':'Tap a port to start.','pp.port':'Port','pp.link':'link up','pp.down':'unplugged',
  'gd.cu':'Cat6A copper','gd.fo':'OM4 fiber','gd.os':'OS2 fiber'
};
var AR = {
  'bs.tag':'العلامات التي نمثلها','bs.h':'صناعة عالمية، ومخزون في القاهرة.','bs.lead':'نحن الوكيل الحصري في مصر لأربع علامات عالمية، وشريك بلاتيني لـ R&M. إليك كل علامة، ومن أين تأتي، وما نورده منها.',
  'bs.sole':'الوكيل الحصري في مصر','bs.plat':'شريك بلاتيني','bs.from':'المنشأ','bs.what':'نورد',
  'bs.fl':'كابلات ألياف ضوئية ومنتجات FTTH والشبكات السلبية','bs.hf':'كابلات ألياف ضوئية للشبكات الرئيسية والنفاذ وFTTH','bs.qb':'كبائن الشبكات والراكات وملحقاتها','bs.nx':'وحدات بصرية وترانسيفر وملحقات الشبكات النشطة','bs.rm':'أنظمة كابلات منظمة نحاسية وألياف',
  'bs.in':'نيودلهي، الهند','bs.it':'بادوفا، إيطاليا','bs.hk':'هونج كونج','bs.ch':'فيتزيكون، سويسرا','bs.route':'تُشحن إلى مخزننا في القاهرة الجديدة',
  'svp.tag':'محفظة الخدمات','svp.more':'كل الخدمات',
  'sr.tag':'خط المنتجات','sr.h':'باتش كورد وموديولات ولوحات، متوفرة في المخزون.','sr.lead':'المكونات التي تصنع كل وصلة: باتش كورد فايبر ونحاس، وموديولات Cat6 وCat6A، ولوحات توصيل، وODF، ومقسمات.','sr.add':'أضف إلى طلب السعر','sr.inv':'اعرضه في المخزون','sr.lab':'صمّمه في المعمل',
  'sr.1.t':'باتش كورد فايبر','sr.1.d':'LC وSC وFC وST، أحادي النمط OS2 ومتعدد الأنماط OM3 وOM4 وOM5، مفرد أو مزدوج، وبالطول المطلوب من معملنا.','sr.1.a':'LC · SC · FC · ST','sr.1.b':'OS2 · OM3 · OM4 · OM5','sr.1.c':'أي طول',
  'sr.2.t':'كابلات MPO ترانك','sr.2.d':'ترانك جاهز التركيب بسعة 12 و24 شعيرة لوصلات مراكز البيانات عالية الكثافة.','sr.2.a':'12F · 24F','sr.2.b':'OM4 · OS2','sr.2.c':'مختبرة مسبقاً',
  'sr.3.t':'باتش كورد نحاس','sr.3.d':'كوردات Cat6 وCat6A بنسخ غير محمية ومحمية، بألوان مميزة لكبائن منظمة.','sr.3.a':'Cat6 · Cat6A','sr.3.b':'U/UTP · S/FTP','sr.3.c':'غلاف LSZH',
  'sr.4.t':'موديولات Keystone Cat6 وCat6A','sr.4.d':'جاكات Keystone للوجهات ولوحات التوصيل، محمية وغير محمية.','sr.4.a':'Cat6 · Cat6A','sr.4.b':'UTP · STP','sr.4.c':'مقاس Keystone',
  'sr.5.t':'لوحات توصيل نحاسية','sr.5.d':'لوحات 24 و48 منفذاً، مستوية أو مائلة، محمّلة أو معيارية.','sr.5.a':'24 · 48 منفذ','sr.5.b':'1U · 2U','sr.5.c':'مستوية · مائلة',
  'sr.6.t':'ODF وكاسيتات ألياف','sr.6.d':'ODF للتركيب في الراك مع محولات LC وSC وصواني لحام وكاسيتات.','sr.6.a':'من 12 إلى 144 شعيرة','sr.6.b':'LC · SC','sr.6.c':'صواني لحام',
  'sr.7.t':'مقسمات PLC','sr.7.d':'مقسمات لشبكات FTTH من 1:4 إلى 1:64.','sr.7.a':'من 1:4 إلى 1:64','sr.7.b':'SC/APC','sr.7.c':'جاهزة لـ FTTH',
  'sr.8.t':'كبائن وراكات','sr.8.d':'كبائن 19 بوصة أرضية وحائطية مع منظمات الكابلات.','sr.8.a':'أرضية · حائطية','sr.8.b':'19 بوصة','sr.8.c':'منظمات كابلات',
  'pp.tag':'وصّل بنفسك','pp.h':'جرّب توصيل وصلة.','pp.lead':'اضغط على أي منفذ لتوصيل كورد، واضغط مرة أخرى لفصله. تعرض اللوحة حالة كل وصلة كما يفعل السويتش.',
  'pp.cu':'لوحة توصيل Cat6A بـ 24 منفذاً','pp.fo':'لوحة ألياف LC مزدوجة بـ 12 منفذاً','pp.auto':'وصّل الكل','pp.clear':'افصل الكل','pp.up':'وصلات تعمل','pp.idle':'اضغط على منفذ للبدء.','pp.port':'منفذ','pp.link':'الوصلة تعمل','pp.down':'غير موصول',
  'gd.cu':'نحاس Cat6A','gd.fo':'ألياف OM4','gd.os':'ألياف OS2'
};
var I = window.I18N || (window.I18N = {en:{}, ar:{}});
for (var k in EN) I.en[k] = EN[k];
for (var k2 in AR) I.ar[k2] = AR[k2];
})();
(function(){var I=window.I18N;
var EN={'sx.btn':'Search','sx.ph':'Search pages, projects, products and services','sx.none':'No results. Try another word, or ask us on WhatsApp.','sx.pg':'Page','sx.pr':'Project','sx.it':'Product','sx.sv':'Service','sx.hint':'Enter to open · Esc to close'};
var AR={'sx.btn':'بحث','sx.ph':'ابحث في الصفحات والمشروعات والمنتجات والخدمات','sx.none':'لا توجد نتائج. جرّب كلمة أخرى أو اسألنا على واتساب.','sx.pg':'صفحة','sx.pr':'مشروع','sx.it':'منتج','sx.sv':'خدمة','sx.hint':'Enter للفتح · Esc للإغلاق'};
for(var k in EN)I.en[k]=EN[k];for(var k2 in AR)I.ar[k2]=AR[k2];})();
(function(){var I=window.I18N;
var EN={'nav.brands':'Brands','vn.qubix':'QUBIX · Italy','vn.nexconec':'NEXCONEC · Hong Kong','vn.hfcl':'HFCL · India','vn.rm':'R&M · Switzerland','sx.vd':'Brand'};
var AR={'nav.brands':'العلامات','vn.qubix':'QUBIX · إيطاليا','vn.nexconec':'NEXCONEC · هونج كونج','vn.hfcl':'HFCL · الهند','vn.rm':'R&M · سويسرا','sx.vd':'علامة'};
for(var k in EN)I.en[k]=EN[k];for(var k2 in AR)I.ar[k2]=AR[k2];})();
