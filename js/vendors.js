/* Vendor pages: content (EN/AR) summarised from each vendor's official website, Dec 2026, plus renderer */
(() => {
'use strict';
const T = window.T3; if (!T) return;
const {esc, onLang} = T;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const L = (en, ar) => ({en, ar});

const V = {
/* =============================== QUBIX =============================== */
qubix: {
  name:'QUBIX', logo:'img/logos/ccs-logo.png', flag:'it', site:'https://www.qubix.it/', cat:'qubix', img:'rack-red', img2:'dc-corridor',
  role:L('Sole agent in Egypt','الوكيل الحصري في مصر'),
  origin:L('Padova, Italy','بادوفا، إيطاليا'),
  tag:L('Italian structured cabling, racks and networking since 2001.','كابلات منظمة وكبائن وشبكات إيطالية منذ 2001.'),
  lead:L('Qubix S.p.A. of Padova designs and supplies copper and fiber cabling systems, 19-inch racks, test instruments and network switches for offices, data centers and industry.',
         'تصمم شركة Qubix S.p.A. في بادوفا وتورد أنظمة الكابلات النحاسية والألياف، وكبائن 19 بوصة، وأجهزة القياس، وسويتشات الشبكات للمكاتب ومراكز البيانات والمصانع.'),
  facts:[['2001',L('founded in Padova','سنة التأسيس في بادوفا')],['30 yrs',L('cabling system warranty','ضمان نظام الكابلات')],['24/48 h',L('shipping from stock','الشحن من المخزون')],['140',L('items certified by independent labs','منتجاً معتمداً من معامل مستقلة')]],
  profile:[
    L('Qubix was founded in 2001 as a spin-off of the data transmission division of a cable manufacturer. Within a few years it became one of Italy\'s largest suppliers of structured cabling, networking and video surveillance solutions.',
      'تأسست Qubix عام 2001 كشركة منبثقة من قسم نقل البيانات لدى إحدى شركات تصنيع الكابلات، وأصبحت خلال سنوات قليلة من أكبر موردي حلول الكابلات المنظمة والشبكات والمراقبة بالفيديو في إيطاليا.'),
    L('Qubix is part of the Hexatronic Group (Sweden). It runs a 3,000 m² central warehouse with about 80% of its range in stock, and every stocked coded cable carries CPR certification.',
      'تنتمي Qubix إلى مجموعة Hexatronic السويدية، وتدير مخزناً مركزياً مساحته 3,000 م² يضم نحو 80% من منتجاتها، وجميع الكابلات المخزنة حاصلة على شهادة CPR.')],
  kv:[[L('Headquarters','المقر'),L('Via Canada 22/A, Padova, Italy','فيا كندا 22/A، بادوفا، إيطاليا')],[L('Group','المجموعة'),L('Hexatronic Group, Sweden','مجموعة Hexatronic، السويد')],[L('Own lines','العلامات الخاصة'),L('Cabling System, Easy Crimp, TECH, PRO, IP racks, Qubix switches','Cabling System وEasy Crimp وكبائن TECH وPRO وIP وسويتشات Qubix')],[L('Training','التدريب'),L('Qubix Academy: 450 hours a year','أكاديمية Qubix: 450 ساعة سنوياً')]],
  products:[
    {art:'rack', t:L('Data center','مراكز البيانات'), d:L('TECH Datacenter cabinets from 27 to 42U with 1,000–1,200 mm depth, plus the cabling that goes inside them.','كبائن TECH لمراكز البيانات من 27 إلى 42U بعمق 1,000–1,200 مم، مع الكابلات التي تُركب بداخلها.'),
     i:['TECH Datacenter cabinets','MPO/MTP pre-terminated trunks','MPO/MTP–LC/SC fan-outs','96-fiber compact optical drawers','OM3 / OM4 / OS2 duplex patch cords','LC uniboot pull-tab cords','Cat. 8.1 cable and RJ45 channel'], q:'datacenter'},
    {art:'copper', t:L('Copper cabling','الكابلات النحاسية'), d:L('The Qubix Cabling System: cables, RJ45 jacks and plugs, patch cords, panels and field-termination tools.','نظام Qubix للكابلات: كابلات وجاكات وفيش RJ45 وباتش كورد ولوحات وأدوات تركيب في الموقع.'),
     i:['Cat. 6 / Cat. 6A cables','RJ45 keystone jacks','Patch cords and couplers','Copper patch panels','Easy Crimp & Easy Crimp Compact plugs','System 110','Industrial cabling system'], q:'Cat'},
    {art:'fiber', t:L('Fiber optic cabling','كابلات الألياف الضوئية'), d:L('Indoor, outdoor and armoured fiber cables, pre-assembled links, 19-inch drawers and connectors.','كابلات ألياف داخلية وخارجية ومدرعة، ووصلات مجمعة مسبقاً، وأدراج 19 بوصة، وموصلات.'),
     i:['Indoor / outdoor cables','Dielectric and metal armour','Pre-assembled cables','19" modular optical drawers','Pre-polished and glue connectors','Pigtails and duplex patch cords','OS2, OM1–OM4'], q:'fiber'},
    {art:'splitter', t:L('FTTx','FTTx'), d:L('Products for fiber to the home, the building and the office, including GPON and multi-service infrastructure.','منتجات الألياف حتى المنزل والمبنى والمكتب، ومنها GPON والبنية متعددة الخدمات.'),
     i:['GPON products','Multi-service boxes','Multi-service building infrastructure','Fiber to the office','Fiber keystone adapters'], q:'FTTx'},
    {art:'rack', t:L('Racks and cabinets','الكبائن والراكات'), d:L('Four cabinet lines delivered assembled and ready to install, with a full range of 19-inch accessories.','أربعة خطوط كبائن تُسلَّم مجمعة وجاهزة للتركيب، مع مجموعة كاملة من ملحقات 19 بوصة.'),
     i:['TECH & PRO lines','Wall 6–22U, floor 20–47U','IP55 / IP65 cabinets','Small Office 10" cabinets','Shelves, fans and PDUs','KVM consoles','Cable managers, plinths and wheels'], q:'cabinet'},
    {art:'keystone', t:L('Test instruments','أجهزة القياس'), d:L('Certifiers, qualifiers and verifiers for copper and fiber networks.','أجهزة اعتماد وتأهيل وتحقق لشبكات النحاس والألياف.'),
     i:['Copper certifiers','Fiber certifiers','Qualifiers','Verifiers','Instrument accessories'], q:'test'},
    {art:'panel', t:L('Networking','الشبكات النشطة'), d:L('Qubix and Planet switches, industrial switches, media converters and wireless.','سويتشات Qubix وPlanet، وسويتشات صناعية، ومحولات وسائط، وشبكات لاسلكية.'),
     i:['Unmanaged, L2 and L3 switches','PoE switches and injectors','Industrial switches','SFP / SFP+ modules','Fiber & GPON media converters','Indoor / outdoor wireless'], q:'switch'}],
  solutions:[[L('Data center containment','احتواء مراكز البيانات'),L('Deep server cabinets, airflow and cable management for critical rooms.','كبائن خوادم عميقة وإدارة للتهوية والكابلات للغرف الحرجة.')],
    [L('Office and LAN cabling','كابلات المكاتب والشبكات المحلية'),L('Copper and fiber structured cabling for offices and campuses.','كابلات منظمة نحاسية وألياف للمكاتب والمجمعات.')],
    [L('FTTx and multi-service buildings','FTTx والمباني متعددة الخدمات'),L('GPON and multi-service infrastructure for residential and commercial buildings.','GPON وبنية متعددة الخدمات للمباني السكنية والتجارية.')],
    [L('Industrial networks','الشبكات الصناعية'),L('Hardened switches, converters and cabling for plants and utilities.','سويتشات ومحولات وكابلات مقاومة للمصانع والمرافق.')],
    [L('IP video surveillance','المراقبة بالفيديو عبر IP'),L('PoE switching and cabling for camera networks.','سويتشات PoE وكابلات لشبكات الكاميرات.')]],
  services:[[L('30-year system warranty','ضمان النظام 30 عاماً'),L('On certified Qubix cabling systems.','على أنظمة كابلات Qubix المعتمدة.')],
    [L('Independent certification','اعتماد مستقل'),L('140 items certified by independent labs; CPR-certified cables.','140 منتجاً معتمداً من معامل مستقلة، وكابلات حاصلة على CPR.')],
    [L('Qubix Academy','أكاديمية Qubix'),L('Training courses and webinars for installers and designers.','دورات تدريبية وندوات إلكترونية للمركبين والمصممين.')],
    [L('Technical documentation','الوثائق الفنية'),L('Download center, catalogues and declarations of performance.','مركز تنزيل وكتالوجات وإقرارات الأداء.')]]
},
/* =============================== NEXCONEC =============================== */
nexconec: {
  name:'NEXCONEC', logo:'img/logos/nexconec-dark.png', flag:'hk', site:'https://www.nexconec.com/', cat:'nexconec', img:'pc-hd-panel', img2:'pc-om4-rows',
  role:L('Sole agent in Egypt','الوكيل الحصري في مصر'),
  origin:L('Hong Kong','هونج كونج'),
  tag:L('High-density fiber connectivity, built to measure.','اتصال ألياف عالي الكثافة، مصنوع حسب المقاس.'),
  lead:L('Nexconec designs and manufactures MTP/MPO assemblies, high-density patch panels and pre-terminated cabling for data centers, telecom and enterprise networks.',
         'تصمم Nexconec وتصنع تجميعات MTP/MPO ولوحات توصيل عالية الكثافة وكابلات جاهزة التركيب لمراكز البيانات وشبكات الاتصالات والمؤسسات.'),
  facts:[['40+',L('countries supplied','دولة يتم التوريد إليها')],['2 million',L('MTP/MPO connectors terminated in 2025','موصل MTP/MPO تم تركيبه في 2025')],['7 days',L('average lead time, made-to-order assemblies','متوسط مدة التصنيع للتجميعات حسب الطلب')],['25 yrs',L('product and system warranty','ضمان المنتج والنظام')]],
  profile:[
    L('Nexconec builds its products "to measure" and tailors them to each project. More than half of its business is in AI and hyperscale data centers, and it has three R&D engineering sites in North America, Europe and Asia.',
      'تصنع Nexconec منتجاتها حسب المقاس وتكيفها مع كل مشروع. يأتي أكثر من نصف أعمالها من مراكز بيانات الذكاء الاصطناعي والمراكز فائقة السعة، ولديها ثلاثة مواقع للبحث والتطوير في أمريكا الشمالية وأوروبا وآسيا.'),
    L('Manufacturing for OEM and ODM partners runs in ISO 9001 certified facilities. Every MTP/MPO trunk is machine polished, factory tested and shipped with a test certificate.',
      'يتم التصنيع لشركاء OEM وODM في منشآت حاصلة على ISO 9001، وكل ترانك MTP/MPO يُصقل آلياً ويُختبر في المصنع ويُشحن مع شهادة اختبار.')],
  kv:[[L('Offices','المكاتب'),L('Hong Kong, Shenzhen, Chasse-sur-Rhône (France), Buenos Aires','هونج كونج وشنتشن وشاس سور رون (فرنسا) وبوينس آيرس')],[L('R&D','البحث والتطوير'),L('3 engineering sites: North America, Europe, Asia','3 مواقع هندسية: أمريكا الشمالية وأوروبا وآسيا')],[L('Focus','التركيز'),L('AI and hyperscale data centers, telco, enterprise','مراكز الذكاء الاصطناعي والمراكز فائقة السعة والاتصالات والمؤسسات')],[L('Quality','الجودة'),L('ISO 9001 manufacturing; tested assemblies','تصنيع ISO 9001 وتجميعات مختبرة')]],
  products:[
    {art:'mpo', t:L('MTP®/MPO assemblies','تجميعات MTP®/MPO'), d:L('Trunks, fan-outs and conversion harnesses for 40G to 400G links, from 12 to 144 fibers.','ترانك وفان آوت وكابلات تحويل لوصلات من 40G إلى 400G، من 12 إلى 144 شعيرة.'),
     i:['Trunks Base-8, Base-12, Base-24','Standard and Elite connectors','Slim trunks','QSFP 40G trunks and fan-outs','MPO–LC/SC fan-outs Base-12 to 24','APC OM4 trunks'], q:'MPO'},
    {art:'odf', t:L('NGX ultra-high-density system','نظام NGX فائق الكثافة'), d:L('Modular panels with up to 144 LC fibers in 1U, 288 in 2U and 576 in 4U.','لوحات معيارية تصل إلى 144 شعيرة LC في 1U و288 في 2U و576 في 4U.'),
     i:['1U, 2U, 4U and angled panels','MPO Base-12 cassettes','MPO–LC transition cassettes','Splice and patching cassettes','Hybrid fiber + copper panels','Zero-RU bracket','Shuttered LC adapters'], q:'NGX'},
    {art:'odf', t:L('Rack-mount housings','لوحات التركيب في الراك'), d:L('High-density breakout, sliding and pivot patch panels with adapter plates.','لوحات توصيل عالية الكثافة بأنواع breakout والمنزلقة والمحورية مع ألواح المحولات.'),
     i:['1U MPO–LC breakout panels 72/96/144F','Sliding patch panels 12–48 ports','Pivot patch panels','HD MPO adapter plates','LGX and HD ranges'], q:'panel'},
    {art:'fiber', t:L('Patch cords and pigtails','باتش كورد وبيغتيل'), d:L('Single-fiber and multi-fiber assemblies in every common connector and fiber grade.','تجميعات أحادية ومتعددة الشعيرات بجميع الموصلات وأنواع الألياف الشائعة.'),
     i:['LC, SC, FC, ST','OS2, OM3, OM4, OM5','HD quick-release patch cords','Uniboot cords','Multi-fiber assemblies'], q:'patch cord'},
    {art:'splitter', t:L('FTTH and outdoor','FTTH والتركيبات الخارجية'), d:L('Boxes, enclosures, splitters and drop cables for access networks.','صناديق وحاويات ومقسمات وكابلات drop لشبكات النفاذ.'),
     i:['FTTH boxes','Wall-mount housings','Outdoor enclosures','Outdoor ODVA products','Splitters and WDM','Drop cables and patch cords'], q:'FTTH'},
    {art:'copper', t:L('Copper systems','الأنظمة النحاسية'), d:L('Cat. 5e to Cat. 6A copper, unshielded and shielded.','نحاس من Cat. 5e إلى Cat. 6A، غير محمي ومحمي.'),
     i:['Copper cables','Pre-terminated copper','Patch cords','Patch panels','Keystone jacks','Faceplates and accessories'], q:'Cat'},
    {art:'rack', t:L('Racks, management and tools','الراكات والإدارة والأدوات'), d:L('Everything around the panel: racks, managers, accessories and test and cleaning kits.','كل ما حول اللوحة: راكات ومنظمات وملحقات وأدوات اختبار وتنظيف.'),
     i:['Racks and cabinets','Horizontal cable managers','Fiber management accessories','Fiber testing and cleaning','Active components'], q:'rack'}],
  solutions:[[L('AI and machine learning','الذكاء الاصطناعي وتعلم الآلة'),L('High fiber counts and low-loss MPO links for GPU clusters.','أعداد كبيرة من الشعيرات ووصلات MPO منخفضة الفقد لمجموعات GPU.')],
    [L('Data center','مراكز البيانات'),L('Pre-terminated, modular cabling that installs fast and scales.','كابلات معيارية جاهزة التركيب تُركب بسرعة وتتوسع بسهولة.')],
    [L('Telco and FTTH','الاتصالات وFTTH'),L('Access-network boxes, splitters and outdoor enclosures.','صناديق ومقسمات وحاويات خارجية لشبكات النفاذ.')],
    [L('Enterprise network','شبكات المؤسسات'),L('Copper and fiber structured cabling for buildings and campuses.','كابلات منظمة نحاسية وألياف للمباني والمجمعات.')],
    [L('NGX ultra-high density','NGX فائق الكثافة'),L('Up to 144 fibers per rack unit with front and rear access.','حتى 144 شعيرة لكل وحدة راك مع وصول أمامي وخلفي.')]],
  services:[[L('Engineered cabling','كابلات مصممة هندسياً'),L('Custom assemblies and fiber management, tested and ready to install.','تجميعات وإدارة ألياف حسب الطلب، مختبرة وجاهزة للتركيب.')],
    [L('Quick-turnaround manufacturing','تصنيع سريع'),L('Made-to-order assemblies in 7 days on average, with low minimum orders.','تجميعات حسب الطلب خلال 7 أيام في المتوسط، مع حد أدنى منخفض للطلب.')],
    [L('Technical services','خدمات فنية'),L('Design, development, production and shipping, side by side with your team.','التصميم والتطوير والإنتاج والشحن بالتعاون مع فريقك.')],
    [L('OEM / ODM','OEM / ODM'),L('Private label and rebranding from ISO 9001 facilities.','علامة خاصة وإعادة تسمية من منشآت ISO 9001.')]]
},
/* =============================== HFCL =============================== */
hfcl: {
  name:'HFCL', logo:'img/logos/hfcl-group.svg', flag:'in', site:'https://www.hfcl.com/', cat:'hfcl', img:'fiber-cords', img2:'hdd',
  role:L('Sole agent in Egypt','الوكيل الحصري في مصر'),
  origin:L('Gurugram, India','جوروجرام، الهند'),
  tag:L('Optical fiber, cables and network products at global scale.','ألياف ضوئية وكابلات ومنتجات شبكات على نطاق عالمي.'),
  lead:L('HFCL designs and manufactures optical fiber, optical fiber cables, connectivity hardware, Wi-Fi, switching, routing and 5G products, and integrates complete networks.',
         'تصمم HFCL وتصنع الألياف الضوئية وكابلاتها ومكونات الاتصال وأجهزة Wi-Fi والسويتشات والراوترات ومنتجات 5G، وتنفذ شبكات متكاملة.'),
  facts:[['1987',L('founded','سنة التأسيس')],['42 million',L('fiber km a year capacity','كم ألياف طاقة سنوية')],['60+',L('countries served','دولة يتم خدمتها')],['37+',L('patent filings in cable design','طلب براءة اختراع في تصميم الكابلات')]],
  profile:[
    L('Founded in 1987, HFCL grew from a telecom equipment maker into a global technology company. It entered optical fiber manufacturing in 2000 and expanded into Europe, the Middle East and the USA from 2016.',
      'تأسست HFCL عام 1987 وتحولت من مصنع لمعدات الاتصالات إلى شركة تكنولوجيا عالمية، ودخلت تصنيع الألياف الضوئية عام 2000، وتوسعت في أوروبا والشرق الأوسط والولايات المتحدة منذ 2016.'),
    L('Its cables are made in India at plants in Hyderabad, Hosur, Goa and Chennai, and meet Telcordia GR-20-CORE and EU standards. HFCL also builds defence electronics and large telecom networks.',
      'تُصنع كابلاتها في الهند بمصانع حيدر أباد وهوسور وجوا وتشيناي، وتطابق معايير Telcordia GR-20-CORE والمعايير الأوروبية. كما تصنع HFCL إلكترونيات دفاعية وتنفذ شبكات اتصالات كبرى.')],
  kv:[[L('Headquarters','المقر'),L('Gurugram, India','جوروجرام، الهند')],[L('Manufacturing','التصنيع'),L('Hyderabad, Hosur, Goa, Chennai','حيدر أباد وهوسور وجوا وتشيناي')],[L('R&D','البحث والتطوير'),L('3 R&D centres in India','3 مراكز بحث وتطوير في الهند')],[L('Standards','المعايير'),L('ITU-T fibers; Telcordia GR-20-CORE cables','ألياف ITU-T وكابلات Telcordia GR-20-CORE')]],
  products:[
    {art:'fiber', t:L('Optical fiber','الألياف الضوئية'), d:L('Single-mode fiber families designed for low loss and low macro-bend loss.','عائلات ألياف أحادية النمط مصممة لفقد منخفض وفقد انحناء منخفض.'),
     i:['A1 and A2 fiber families','Bend-insensitive grades','2D optical fiber','EKA optical fiber','ITU-T compliant'], q:'fiber'},
    {art:'mpo', t:L('Optical fiber cables','كابلات الألياف الضوئية'), d:L('Cables for every route: duct, direct burial, overhead, microduct and indoor.','كابلات لكل مسار: مواسير ودفن مباشر وهوائي وميكرودكت وداخلي.'),
     i:['Underground unitube / multitube','Aerial Fig-8, 2–432F','ADSS up to 432F','Flat aerial drop','FTTH and drop cables','Nano Thin microcables, 864F at 10.6 mm','Micromodule cables','IBR ribbon cables, 144–1728F'], q:'cable'},
    {art:'odf', t:L('Interconnect solutions','حلول التوصيل'), d:L('Fiber and copper assemblies, cabinets, closures and data center connectivity.','تجميعات ألياف ونحاس وكبائن وحاويات لحام وحلول توصيل لمراكز البيانات.'),
     i:['CPRI, MPO, patch cords, pigtails, fan-outs','RF jumpers and power cable assemblies','FDP, FAT box, ODF, MPO modules','IP68 splice closures: dome, heat-shrink, mechanical','Ethernet cabling','Transceivers, AOC and DAC'], q:'ODF'},
    {art:'panel', t:L('Data center (OptiQ AI)','مراكز البيانات (OptiQ AI)'), d:L('High-density fiber for AI data centers, from inter-rack cabling to DCI trunks.','ألياف عالية الكثافة لمراكز بيانات الذكاء الاصطناعي، من الكابلات بين الراكات إلى ترانك الربط بين المراكز.'),
     i:['Up to 144 fibers per 1U','MPO cassettes and adapter modules','288F inter-rack cabling','Up to 6,912F DCI trunks','Polarity and bend-radius management'], q:'MPO'},
    {art:'keystone', t:L('Access solutions (IO by HFCL)','حلول النفاذ (IO by HFCL)'), d:L('Wi-Fi, switching and radios managed from one AI-driven platform.','Wi-Fi وسويتشات وراديو تُدار من منصة واحدة تعمل بالذكاء الاصطناعي.'),
     i:['Wi-Fi 6 / Wi-Fi 7 access points','ion4x IP67 outdoor AP','Managed switches, 8–48 ports','Unlicensed-band backhaul radios','io Canvas network management'], q:'Wi-Fi'},
    {art:'copper', t:L('IP/MPLS routers and 5G','راوترات IP/MPLS و5G'), d:L('Carrier routing, 5G customer equipment and integration services.','راوترات للمشغلين ومعدات 5G للعملاء وخدمات التكامل.'),
     i:['DCR-1100 IP/MPLS routers','Element management system','5G FWA CPE','5G integration','5G lab as a service'], q:'router'}],
  solutions:[[L('Telecom providers','مشغلو الاتصالات'),L('Backhaul and FTTx networks that roll out fast and scale.','شبكات backhaul وFTTx تُنفذ بسرعة وتتوسع بسهولة.')],
    [L('Enterprises and data centers','المؤسسات ومراكز البيانات'),L('Data center interconnect, campus Wi-Fi and switching.','الربط بين مراكز البيانات وشبكات Wi-Fi والسويتشات للمجمعات.')],
    [L('Public sector','القطاع العام'),L('Citizen networks, smart infrastructure and broadband programmes.','شبكات المواطنين والبنية الذكية وبرامج النطاق العريض.')],
    [L('System integration','تكامل الأنظمة'),L('End-to-end design, build and integration for telecom, railways and 5G.','تصميم وتنفيذ وتكامل شامل للاتصالات والسكك الحديدية و5G.')]],
  services:[[L('Custom cables, short turnaround','كابلات حسب الطلب بسرعة'),L('Tailored optical fiber cable designs for each route.','تصميمات كابلات ألياف مخصصة لكل مسار.')],
    [L('Cable advisor','مستشار الكابلات'),L('Online tool to pick the right cable for an application.','أداة إلكترونية لاختيار الكابل المناسب لكل تطبيق.')],
    [L('Network integration','تكامل الشبكات'),L('Planning, installation, integration and support across the network life cycle.','التخطيط والتركيب والتكامل والدعم طوال دورة حياة الشبكة.')],
    [L('Global standards','معايير عالمية'),L('Cables meet Telcordia GR-20-CORE and EU requirements.','الكابلات مطابقة لمعايير Telcordia GR-20-CORE والمتطلبات الأوروبية.')]]
},
/* =============================== R&M =============================== */
rm: {
  name:'R&M', logo:null, flag:'ch', site:'https://www.rdm.com/', cat:'rm', img:'patch-panel', img2:'hero-dc',
  role:L('Platinum partner','شريك بلاتيني'),
  origin:L('Wetzikon, Switzerland','فيتزيكون، سويسرا'),
  tag:L('Swiss connectivity for LAN, data centers and public networks since 1964.','حلول اتصال سويسرية للشبكات المحلية ومراكز البيانات والشبكات العامة منذ 1964.'),
  lead:L('Reichle & De-Massari is an independent, family-owned Swiss company that develops, produces and sells copper and fiber infrastructure for high-end communication networks.',
         'شركة Reichle & De-Massari سويسرية مستقلة مملوكة لعائلة، تطور وتصنع وتبيع بنية النحاس والألياف لشبكات الاتصالات عالية المستوى.'),
  facts:[['1964',L('founded in Wetzikon','سنة التأسيس في فيتزيكون')],['40+',L('countries with own market organisations','دولة بها مكاتب R&M')],['~1,700',L('employees in the R&M group','موظف في مجموعة R&M')],['Gold',L('EcoVadis sustainability rating','تصنيف EcoVadis للاستدامة')]],
  profile:[
    L('R&M was founded in 1964 by Hans Reichle and Renato De-Massari and is owned by the Reichle family. It works in three business areas: local area networks, data centers and public networks, and runs its own production plants worldwide.',
      'أسس هانز رايشله ورينيتو دي ماساري شركة R&M عام 1964، وهي مملوكة لعائلة رايشله، وتعمل في ثلاثة مجالات: الشبكات المحلية ومراكز البيانات والشبكات العامة، ولديها مصانع خاصة حول العالم.'),
    L('Its modules carry 3P, UL and GHMT certifications and support PoE up to 4PPoE. The Middle East, Africa and Türkiye are served from R&M\'s regional office in Dubai.',
      'تحمل موديولاتها شهادات 3P وUL وGHMT وتدعم PoE حتى 4PPoE، وتُخدم منطقة الشرق الأوسط وأفريقيا وتركيا من مكتب R&M الإقليمي في دبي.')],
  kv:[[L('Headquarters','المقر'),L('Binzstrasse 32, Wetzikon, Switzerland','بينزشتراسه 32، فيتزيكون، سويسرا')],[L('Ownership','الملكية'),L('Reichle family, Reichle Holding AG','عائلة رايشله، Reichle Holding AG')],[L('Business areas','مجالات العمل'),L('LAN, data center, public networks','الشبكات المحلية ومراكز البيانات والشبكات العامة')],[L('Regional office','المكتب الإقليمي'),L('Dubai, for Middle East, Africa and Türkiye','دبي، للشرق الأوسط وأفريقيا وتركيا')]],
  products:[
    {art:'odf', t:L('Data center','مراكز البيانات'), d:L('High-density fiber and copper distribution for fast networks and AI clusters.','توزيع ألياف ونحاس عالي الكثافة للشبكات السريعة ومجموعات الذكاء الاصطناعي.'),
     i:['Netscale 48, 72 and 120 panels','Netscale Blade Cabling Manager','HD and HD ELISO panels','Trunks and harnesses','BladeShelter climate enclosures'], q:'Netscale'},
    {art:'panel', t:L('inteliPhy software and monitoring','برنامج inteliPhy والمراقبة'), d:L('DCIM and automated infrastructure management that shows every connection in real time.','إدارة مراكز البيانات وإدارة البنية التلقائية التي تعرض كل توصيلة لحظياً.'),
     i:['inteliPhy net DCIM (release 6.0)','Asset, capacity and change management','inteliPhy Monitor sensor bars','Monitoring Analyzer, up to 42 sensor bars per rack','Port monitoring cords'], q:'inteliPhy'},
    {art:'keystone', t:L('LAN copper (R&Mfreenet)','نحاس الشبكات المحلية (R&Mfreenet)'), d:L('RJ45 connection modules, panels and outlets for offices and smart buildings.','موديولات RJ45 ولوحات ومخارج للمكاتب والمباني الذكية.'),
     i:['Cat. 6A / 6 / 5e EL4.0 modules','Cat. 8.1 module','Shielded and unshielded','PoE up to 4PPoE','24-port and 48-port HD ELISO panels','FM45 outlets, raceway, POLAN floor box','R&MhealthLine and Digital Ceiling'], q:'Cat. 6A'},
    {art:'fiber', t:L('LAN fiber','ألياف الشبكات المحلية'), d:L('Fiber connectors, cords and patch boxes for building backbones.','موصلات وكوردات وصناديق توصيل ألياف للشبكات الرئيسية في المباني.'),
     i:['LC-QR connectors and patch cords','FO Field connectors','Mini-breakout cables','Fiber optic cables','Unirack 2 and Fiber Easy 2'], q:'LC'},
    {art:'splitter', t:L('Public networks and FTTx','الشبكات العامة وFTTx'), d:L('Connection boxes, closures, frames and cables for FTTH roll-outs.','صناديق توصيل وحاويات لحام وإطارات وكابلات لمشروعات FTTH.'),
     i:['Polaris-box and Venus boxes','SYNO and ZOONA closures','PRIME ODF and SCM ODF','FibereasyRack 2','ADSS and drop cables','FiTH cable'], q:'ODF'},
    {art:'mpo', t:L('Mobile networks (CONEXIO)','شبكات المحمول (CONEXIO)'), d:L('Antenna cabling for fiber, power and hybrid to the antenna.','كابلات الهوائيات للألياف والطاقة والكابلات الهجينة حتى الهوائي.'),
     i:['FTTA, PTTA and HTTA','CONEXIO flexx, lite, easy','CONEXIO discrete and jump','Cable Head Terminal'], q:'CONEXIO'},
    {art:'copper', t:L('Industrial','الصناعة'), d:L('Cabling for harsh environments, from the factory floor to the data center.','كابلات للبيئات القاسية من أرض المصنع حتى مركز البيانات.'),
     i:['R&M Industry patch cords','High-temperature, chemical-resistant cable','Outdoor-rated connectivity'], q:'industr'}],
  solutions:[[L('Data centers and AI','مراكز البيانات والذكاء الاصطناعي'),L('Ultra-high-density cabling with real-time monitoring.','كابلات فائقة الكثافة مع مراقبة لحظية.')],
    [L('Offices and smart buildings','المكاتب والمباني الذكية'),L('Structured cabling for PoE devices, Wi-Fi and building automation.','كابلات منظمة لأجهزة PoE وWi-Fi وأتمتة المباني.')],
    [L('Healthcare','الرعاية الصحية'),L('Networks that keep medical, admin and public traffic apart.','شبكات تفصل بين البيانات الطبية والإدارية والعامة.')],
    [L('Public networks and FTTH','الشبكات العامة وFTTH'),L('Fiber for cities, homes, mobile and utility networks.','ألياف للمدن والمنازل وشبكات المحمول والمرافق.')],
    [L('Industry','الصناعة'),L('From outdoor connector and Wi-Fi to the data center.','من الموصل الخارجي وWi-Fi حتى مركز البيانات.')]],
  services:[[L('R&M warranty programme','برنامج ضمان R&M'),L('System warranty on certified R&M installations.','ضمان النظام على تركيبات R&M المعتمدة.')],
    [L('Certified components','مكونات معتمدة'),L('3P, UL and GHMT certified modules; halogen-free materials.','موديولات معتمدة من 3P وUL وGHMT، ومواد خالية من الهالوجين.')],
    [L('inteliPhy software','برنامج inteliPhy'),L('Documentation, planning and monitoring of the physical layer.','توثيق وتخطيط ومراقبة الطبقة الفيزيائية.')],
    [L('Regional support','دعم إقليمي'),L('R&M MEA & Türkiye team in Dubai.','فريق R&M للشرق الأوسط وأفريقيا وتركيا في دبي.')]]
}};
window.VENDORS = V;

const FLAG = {
  in:'<svg viewBox="0 0 30 20"><rect width="30" height="20" fill="#fff"/><rect width="30" height="6.67" fill="#FF9933"/><rect y="13.33" width="30" height="6.67" fill="#138808"/><circle cx="15" cy="10" r="2.6" fill="none" stroke="#000080" stroke-width=".9"/></svg>',
  it:'<svg viewBox="0 0 30 20"><rect width="10" height="20" fill="#009246"/><rect x="10" width="10" height="20" fill="#fff"/><rect x="20" width="10" height="20" fill="#CE2B37"/></svg>',
  hk:'<svg viewBox="0 0 30 20"><rect width="30" height="20" fill="#DE2910"/><g fill="#fff" transform="translate(15 10)">' + [0,72,144,216,288].map(a => `<ellipse rx="1.6" ry="3.2" transform="rotate(${a}) translate(0 -3.4)"/>`).join('') + '</g></svg>',
  ch:'<svg viewBox="0 0 20 20"><rect width="20" height="20" fill="#D52B1E"/><rect x="8" y="4" width="4" height="12" fill="#fff"/><rect x="4" y="8" width="12" height="4" fill="#fff"/></svg>'};
const UI = {
  prof:L('Company profile','نبذة عن الشركة'), prod:L('Product portfolio','محفظة المنتجات'), prodh:L('What we supply from {n}','ما نورده من {n}'),
  sol:L('Solutions','الحلول'), solh:L('Where {n} fits','أين تُستخدم منتجات {n}'), svc:L('Vendor services','خدمات المورد'), svch:L('Backed by {n}','بدعم من {n}'),
  add3:L('What 3TECH adds','ما تضيفه 3TECH'), add:L('Add to quote','أضف إلى طلب السعر'), inv:L('Find in inventory','ابحث في المخزون'),
  site:L('Official website','الموقع الرسمي'), src:L('Summarised from the official {n} website (December 2026). Product names are trademarks of their owners. Ask us to confirm availability and specifications.','ملخص من الموقع الرسمي لـ {n} (ديسمبر 2026). أسماء المنتجات علامات تجارية لأصحابها. تواصل معنا لتأكيد التوفر والمواصفات.'),
  quote:L('Request a {n} quote','اطلب عرض سعر {n}'), wa:L('Ask on WhatsApp','اسأل على واتساب'), other:L('Other brands we represent','علامات أخرى نمثلها'),
  t1:L('Stock in Cairo','مخزون في القاهرة'), d1:L('Core lines held in our New Cairo warehouse for fast delivery.','الخطوط الأساسية متوفرة في مخزننا بالقاهرة الجديدة للتسليم السريع.'),
  t2:L('Design and survey','التصميم والمعاينة'), d2:L('Our engineers size the system and the bill of materials for your site.','يحدد مهندسونا النظام وجدول الكميات المناسب لموقعك.'),
  t3:L('Installation and testing','التركيب والاختبار'), d3:L('Our own crews install, test and certify, with a full handover file.','تقوم فرقنا بالتركيب والاختبار والاعتماد مع ملف تسليم كامل.'),
  t4:L('Local support','دعم محلي'), d4:L('Arabic and English support, warranty registration and after-sales from Cairo.','دعم بالعربية والإنجليزية وتسجيل الضمان وخدمة ما بعد البيع من القاهرة.')};
const tx = (o, n) => (o[T.lang()] || o.en).replace(/\{n\}/g, n);

const main = $('main[data-vendor]'); if (!main) return;
const k = main.dataset.vendor, v = V[k]; if (!v) return;

function render(){
  const n = v.name;
  // banner
  $('#vdLogo').innerHTML = v.logo ? `<img src="${v.logo}" alt="${esc(n)}">` : `<b>${esc(n)}</b>`;
  $('#vdFlag').innerHTML = FLAG[v.flag];
  $('#vdOrigin').textContent = tx(v.origin);
  $('#vdRole').textContent = tx(v.role);
  $('#vdTag').textContent = tx(v.tag);
  $('#vdLead').textContent = tx(v.lead);
  $('#vdFacts').innerHTML = v.facts.map(([a, b]) => `<div><b class="ltr">${esc(a)}</b><span>${esc(tx(b))}</span></div>`).join('');
  $('#vdCrumb').textContent = n;
  $('#vdQuote').textContent = tx(UI.quote, n);
  $('#vdQuote').dataset.add = n + ' — quote request';
  // profile
  $('#vdProfT').textContent = tx(UI.prof);
  $('#vdProf').innerHTML = v.profile.map(p => `<p>${esc(tx(p))}</p>`).join('');
  $('#vdKv').innerHTML = v.kv.map(([a, b]) => `<div><dt>${esc(tx(a))}</dt><dd>${esc(tx(b))}</dd></div>`).join('') + `<div><dt>${esc(tx(UI.site))}</dt><dd><a class="ltr" href="${v.site}" target="_blank" rel="noopener">${esc(v.site.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''))}</a></dd></div>`;
  // products
  $('#vdProdTag').textContent = tx(UI.prod); $('#vdProdH').textContent = tx(UI.prodh, n);
  const art = window.PRODART || {};
  $('#vdProd').innerHTML = v.products.map((p, i) => `<article class="vp">
    <div class="vp-ill">${art[p.art] ? `<svg viewBox="0 0 300 160" xmlns="http://www.w3.org/2000/svg">${art[p.art]()}</svg>` : ''}</div>
    <div class="vp-b"><span class="vp-n ltr">${String(i + 1).padStart(2, '0')}</span><h3>${esc(tx(p.t))}</h3><p>${esc(tx(p.d))}</p>
      <ul>${p.i.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
      <div class="vp-a"><button type="button" class="btn btn-p btn-sm" data-add="${esc(n + ' · ' + p.t.en)}">${esc(tx(UI.add))}</button>
      <a class="vp-l" href="inventory.html?b=${v.cat}&q=${encodeURIComponent(p.q)}">${esc(tx(UI.inv))}</a></div></div></article>`).join('');
  $$('#vdProd [data-add]').forEach(b => b.addEventListener('click', () => T.addB(b.dataset.add)));
  // solutions
  $('#vdSolTag').textContent = tx(UI.sol); $('#vdSolH').textContent = tx(UI.solh, n);
  $('#vdSol').innerHTML = v.solutions.map(([a, b], i) => `<div class="vs"><i class="ltr">${String(i + 1).padStart(2, '0')}</i><h3>${esc(tx(a))}</h3><p>${esc(tx(b))}</p></div>`).join('');
  // services
  $('#vdSvcTag').textContent = tx(UI.svc); $('#vdSvcH').textContent = tx(UI.svch, n);
  $('#vdSvc').innerHTML = v.services.map(([a, b]) => `<div class="vv"><h3>${esc(tx(a))}</h3><p>${esc(tx(b))}</p></div>`).join('');
  $('#vdAddH').textContent = tx(UI.add3);
  $('#vdAdd').innerHTML = [1,2,3,4].map(i => `<div class="vv me"><h3>${esc(tx(UI['t' + i]))}</h3><p>${esc(tx(UI['d' + i]))}</p></div>`).join('');
  $('#vdSrc').textContent = tx(UI.src, n);
  $('#vdWa').textContent = tx(UI.wa);
  $('#vdWa').href = 'https://wa.me/201229738212?text=' + encodeURIComponent(`Hello 3TECH, I need a quote for ${n} products.`);
  // other brands
  $('#vdOtherH').textContent = tx(UI.other);
  $('#vdOther').innerHTML = Object.entries(V).filter(([kk]) => kk !== k).map(([kk, o]) => `<a class="vo" href="vendor-${kk}.html"><span class="vo-lg">${o.logo ? `<img src="${o.logo}" alt="${esc(o.name)}">` : `<b>${esc(o.name)}</b>`}</span><span class="vo-o"><span class="bs-fl">${FLAG[o.flag]}</span>${esc(tx(o.origin))}</span><em>${esc(tx(o.role))}</em></a>`).join('');
  document.title = `${n} · 3TECHNOLOGY`;
}
onLang(render);
$('#vdQuote').addEventListener('click', e => T.addB(e.currentTarget.dataset.add));
if (window.VanillaTilt && matchMedia('(hover:hover) and (pointer:fine)').matches && !T.RM) setTimeout(() => VanillaTilt.init($$('.vp, .vs'), {max:4, speed:600, glare:true, 'max-glare':.1}), 100);
})();
