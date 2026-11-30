export type Locale = "en" | "ar";

export const UI_TEXT = {
  en: {
    dir: "ltr" as const,
    nav: {
      home: "Home",
      about: "About",
      capabilities: "Capabilities",
      products: "Products",
      projects: "Projects",
      contact: "Contact",
      cta: "Request a Quote",
      brandSubtitle: "Steel Structures & Fabrication",
    },
    hero: {
      badge: "AISC · ASTM · AWS D1.1 · API 650/620 · ECP Certified Standards",
      ctaPrimary: "Request a Quote",
      ctaSecondary: "Explore Projects",
    },
    about: {
      eyebrow: "About El Massry Steel",
      heading: "Precision Engineering & Structural Reliability",
      vision: "Vision",
      mission: "Mission",
      coreValues: "Core Values",
      workforceLabel: "Engineering & Workforce",
      standardsLabel: "Compliance & International Standards",
    },
    capabilities: {
      eyebrow: "Factory Infrastructure · Sadat City",
      heading: "Production Capabilities & Machinery",
      subtitle:
        "A fully integrated 24,000 m² steel fabrication plant designed for 1,000 MT/month output across PEB buildings, heavy hot-rolled structures, and architectural metal works.",
      stagesTitle: "Integrated 10-Stage Production Workflow",
      machinesEyebrow: "State-of-the-Art Workshop Equipment",
      machinesHeading: "CNC Fabrication, Automated Welding & Coating Systems",
      monthlyCapacity: "Monthly Capacity",
      monthlyValue: "1,000 MT / Month",
      suppliersTitle: "Approved Raw Material, Galvanizing & Coating Partners",
    },
    products: {
      eyebrow: "Line of Business",
      heading: "Products & Steel Solutions",
      all: "All",
      viewSpecs: "View Technical Specs",
      overview: "Overview",
      techSpecs: "Technical Specifications",
      types: "Types / Solutions",
      materials: "Materials & Finishes",
      applications: "Applications",
      features: "Key Features",
      modalFooterHint:
        "Need custom shop drawings, BOQ pricing, or technical submittals?",
      requestQuoteFor: "Request Quote for",
    },
    projects: {
      eyebrow: "Proven Execution Across Egypt",
      heading: "Featured Projects & Track Record",
      portfolioTab: "Photo Portfolio",
      trackRecordTab: "Full Track Record",
      all: "All",
      tableTitle: "Official Completed & Ongoing Projects List",
      tableShowing: (shown: number, total: number) =>
        `Showing ${shown} of ${total} major national, energy, transit & industrial projects`,
      searchPlaceholder: "Search project, client, consultant...",
      colProject: "Project",
      colScope: "Scope of Work",
      colClient: "Client",
      colConsultant: "Consultant",
      colContractor: "Main Contractor",
      noResults: "No matching projects found.",
      client: "Client",
      location: "Location",
      consultant: "Consultant",
      mainContractor: "Main Contractor",
      scope: "Scope:",
    },
    clients: {
      eyebrow: "Trusted Partners",
      heading: "Clients & Engineering Consultants",
      subtitle:
        "Approved vendor & fabrication partner for Egypt's top government authorities, tier-1 contractors, and international engineering consultants.",
      certsHeading: "Client Appreciation & Completion Certificates",
      verifiedBadge: "Verified Certificate",
    },
    contact: {
      eyebrow: "Get In Touch",
      heading: "Contact Us & Request a Quote",
      subtitle:
        "Send your BOQ, drawings, or project inquiry — our engineering sales team responds promptly with competitive fabrication & erection proposals.",
      factoryLabel: "Factory & Head Office",
      phoneLabel: "Phone / Sales",
      emailLabel: "Email",
      whatsappBtn: "Chat Directly on WhatsApp",
      whatsappPrefill:
        "Hello El Massry Steel, I would like to request a quote for a steel project.",
      formTitle: "RFQ / Project Inquiry",
      formSubtitle: "Submit project details to receive an engineering quotation",
      successTitle: "Inquiry Received Successfully",
      successBody:
        "Thank you for contacting El Massry Steel. Our technical sales engineers have received your RFQ and will respond shortly.",
      submitAnother: "Submit Another Inquiry",
      namePlaceholder: "Full Name *",
      emailPlaceholder: "Email Address *",
      phonePlaceholder: "Phone Number *",
      companyPlaceholder: "Company / Organization",
      messagePlaceholder:
        "Project Details, Estimated Tonnage / Area, Location & Timeline *",
      submitBtn: "Submit Inquiry",
      submittingBtn: "Submitting...",
      prefillProduct: (name: string) =>
        `Requesting technical specifications and quotation for: ${name}.`,
    },
    footer: {
      desc: "المصري ستيل للإنشاءات المعدنية — Integrated 24,000 m² steel structure and metal works manufacturing facility in Sadat City, Egypt.",
      navHeading: "Navigation",
      factoryHeading: "Factory & Sales",
      phone: "Phone:",
      email: "Email:",
      standards: "Standards:",
      rights: "All rights reserved.",
      adminLink: "Admin Dashboard",
    },
  },
  ar: {
    dir: "rtl" as const,
    nav: {
      home: "الرئيسية",
      about: "من نحن",
      capabilities: "المصنع والقدرات",
      products: "المنتجات",
      projects: "المشاريع",
      contact: "تواصل معنا",
      cta: "اطلب عرض سعر",
      brandSubtitle: "للإنشاءات المعدنية وتصنيع الهياكل",
    },
    hero: {
      badge: "مطابق للمعايير العالمية: AISC · ASTM · AWS D1.1 · API 650/620 · الكود المصري ECP",
      ctaPrimary: "اطلب عرض سعر",
      ctaSecondary: "استعرض مشاريعنا",
    },
    about: {
      eyebrow: "عن شركة المصري ستيل",
      heading: "هندسة دقيقة وموثوقية إنشائية تدوم",
      vision: "الرؤية",
      mission: "الرسالة",
      coreValues: "القيم الأساسية",
      workforceLabel: "الفريق الهندسي والفني",
      standardsLabel: "الاعتمادات والمواصفات القياسية العالمية",
    },
    capabilities: {
      eyebrow: "البنية التحتية للمصنع · مدينة السادات",
      heading: "القدرات الإنتاجية والماكينات",
      subtitle:
        "مصنع متكامل للإنشاءات المعدنية على مساحة 24,000 متر مربع بطاقة إنتاجية تصل إلى 1,000 طن شهرياً لمباني الـ PEB والهياكل المعدنية الثقيلة والأعمال المعدنية المعمارية.",
      stagesTitle: "خط الإنتاج المتكامل (10 مراحل تصنيع)",
      machinesEyebrow: "أحدث معدات وماكينات الورش",
      machinesHeading: "تقطيع CNC، لحام أوتوماتيكي، وأنظمة تجهيز وطلاء صناعي",
      monthlyCapacity: "الطاقة الإنتاجية الشهرية",
      monthlyValue: "1,000 طن / شهرياً",
      suppliersTitle: "شركاء الخامات والجلفنة والدهانات المعتمدون",
    },
    products: {
      eyebrow: "خطوط الإنتاج والنشاط",
      heading: "المنتجات والحلول المعدنية",
      all: "الكل",
      viewSpecs: "عرض المواصفات الفنية",
      overview: "نظرة عامة",
      techSpecs: "المواصفات الفنية",
      types: "الأنواع والحلول",
      materials: "الخامات والتشطيبات",
      applications: "مجالات الاستخدام",
      features: "أبرز المميزات",
      modalFooterHint:
        "هل تحتاج إلى رسومات تنفيذية (Shop Drawings) أو تسعير مقايسة (BOQ) أو اعتماد فني؟",
      requestQuoteFor: "اطلب عرض سعر لـ",
    },
    projects: {
      eyebrow: "سابقة أعمال موثقة في مختلف أنحاء مصر",
      heading: "أبرز المشاريع وسابقة الأعمال",
      portfolioTab: "معرض الصور",
      trackRecordTab: "سجل المشاريع الكامل",
      all: "الكل",
      tableTitle: "قائمة المشاريع القومية والصناعية المنفذة والجارية",
      tableShowing: (shown: number, total: number) =>
        `عرض ${shown} من أصل ${total} مشروعاً قوماً وصناعياً ومشاريع طاقة ونقل`,
      searchPlaceholder: "ابحث باسم المشروع، العميل، الاستشاري...",
      colProject: "المشروع",
      colScope: "نطاق الأعمال",
      colClient: "العميل / المالك",
      colConsultant: "الاستشاري",
      colContractor: "المقاول الرئيسي",
      noResults: "لا توجد مشاريع مطابقة للبحث.",
      client: "العميل",
      location: "الموقع",
      consultant: "الاستشاري",
      mainContractor: "المقاول الرئيسي",
      scope: "نطاق الأعمال:",
    },
    clients: {
      eyebrow: "شركاء النجاح",
      heading: "العملاء والمكاتب الاستشارية",
      subtitle:
        "مورد ومقاول تصنيع معتمد لدى كبرى الهيئات القومية، شركات المقاولات الفئة الأولى، والمكاتب الاستشارية الهندسية في مصر.",
      certsHeading: "شهادات التقدير وإتمام الأعمال",
      verifiedBadge: "شهادة معتمدة",
    },
    contact: {
      eyebrow: "تواصل معنا",
      heading: "اتصل بنا واطلب عرض سعر (RFQ)",
      subtitle:
        "أرسل المقايسة أو الرسومات الهندسية أو تفاصيل مشروعك — وسيتواصل معك فريق المبيعات الهندسية فوراً بعرض فني ومالي منافس.",
      factoryLabel: "المصنع والإدارة",
      phoneLabel: "الهاتف / المبيعات",
      emailLabel: "البريد الإلكتروني",
      whatsappBtn: "تواصل مباشرة عبر واتساب",
      whatsappPrefill:
        "مرحباً المصري ستيل، أرغب في طلب عرض سعر لمشروع إنشاءات معدنية.",
      formTitle: "طلب عرض سعر / استفسار مشروع",
      formSubtitle: "سجّل بيانات مشروعك للحصول على عرض فني ومالي دقيق",
      successTitle: "تم استلام طلبك بنجاح",
      successBody:
        "شكراً لتواصلك مع شركة المصري ستيل. تم تسجيل طلب التسعير لدى فريق المبيعات الهندسية وسنتواصل معك في أقرب وقت.",
      submitAnother: "إرسال طلب آخر",
      namePlaceholder: "الاسم بالكامل *",
      emailPlaceholder: "البريد الإلكتروني *",
      phonePlaceholder: "رقم الهاتف *",
      companyPlaceholder: "اسم الشركة / الجهة",
      messagePlaceholder:
        "تفاصيل المشروع، الوزن التقديري أو المساحة، الموقع والجدول الزمني *",
      submitBtn: "إرسال الطلب",
      submittingBtn: "جاري الإرسال...",
      prefillProduct: (name: string) =>
        `طلب مواصفات فنية وعرض سعر بخصوص: ${name}.`,
    },
    footer: {
      desc: "المصري ستيل للإنشاءات المعدنية — مصنع متكامل على مساحة 24,000 متر مربع بالمنطقة الصناعية الثامنة، مدينة السادات، مصر.",
      navHeading: "روابط سريعة",
      factoryHeading: "المصنع والمبيعات",
      phone: "الهاتف:",
      email: "البريد:",
      standards: "المعايير:",
      rights: "جميع الحقوق محفوظة.",
      adminLink: "لوحة التحكم",
    },
  },
};

export const AR_DEFAULTS = {
  heroTitle: "قوة هندسية.\nبُنيت لتدوم.",
  heroSubtitle:
    "شركة مصرية رائدة في تصنيع وتركيب الهياكل المعدنية والمباني سابقة التجهيز (PEB) والمنشآت الفولاذية والأعمال المعدنية المعمارية لكبرى المصانع والمشروعات القومية في مصر.",
  stat1Value: "24,000 م²",
  stat1Label: "مساحة المصنع المتكامل",
  stat2Value: "1,000 طن/شهر",
  stat2Label: "الطاقة الإنتاجية الشهرية",
  stat3Value: "مدينة السادات",
  stat3Label: "المنطقة الصناعية الثامنة",
  aboutIntro:
    "شركة المصري ستيل هي مصنع مصري متخصص في تصنيع وتوريد وتركيب الهياكل المعدنية والأعمال المعدنية للمشروعات الصناعية والتجارية والقومية. نلتزم بأعلى معايير الجودة والسلامة المهنية ودقة التنفيذ والالتزام الكامل بالجداول الزمنية.",
  vision:
    "أن نكون الشريك الموثوق والمفضل في صناعة الإنشاءات المعدنية من خلال تقديم حلول معدنية مبتكرة ومتينة وعالية الجودة تساهم في بناء بنية تحتية مستدامة.",
  mission:
    "تقديم خدمات موثوقة في تصنيع وتركيب المنشآت المعدنية وفق أعلى معايير الجودة والسلامة والكفاءة، مع الالتزام بالتطوير المستمر لفريق العمل واستخدام أحدث تقنيات التصنيع وبناء شراكات طويلة الأمد مع عملائنا.",
  workforceSummary: "15 مهندساً و 80 فنياً ولحاماً معتمداً",
  address: "المنطقة الصناعية الثامنة، مدينة السادات، محافظة المنوفية، مصر",
  coreValues: [
    "السلامة أولاً",
    "الالتزام بالجودة",
    "النزاهة والابتكار",
    "التركيز على العميل",
    "التميز الهندسي",
    "التحسين المستمر",
  ],
  whyChooseUs: [
    "مصنع متكامل ومتطور على مساحة 24,000 متر مربع",
    "فريق هندسي وفني ذو خبرة واسعة في المشروعات القومية",
    "رقابة جودة صارمة ولحامون معتمدون طبقاً لكود AWS D1.1",
    "الالتزام التام بمواعيد التسليم والتوريد",
    "حلول تصنيع هندسية مخصصة حسب متطلبات كل مشروع",
    "التزام كامل بمعايير السلامة والصحة المهنية (HSE)",
  ],
  approvedSuppliers: [
    "حديد عز (الصلب المسطح)",
    "توسيالي للحديد والصلب (Tosyali)",
    "السويدي ASF للجلفنة على الساخن",
    "دهانات جوتن الصناعية (Jotamastic 90 / Hardtop XP)",
    "الشركة الأوروبية لأنظمة البناء (EBS)",
  ],
};

export const CATEGORY_AR: Record<string, string> = {
  "Structural Steel": "الهياكل المعدنية",
  "Fencing Systems": "أنظمة الأسوار المعدنية",
  "Access & Building Components": "مكونات المباني والوصول",
  "Steel Products": "منتجات الصلب والتشكيل",
  "Steel Structures": "الهياكل المعدنية",
  "Infrastructure & Stations": "البنية التحتية والمحطات",
  "Industrial & Cold Storage": "المصانع وثلاجات التبريد",
  "Steel Structure": "هياكل معدنية",
};

export const PRODUCT_AR_MAP: Record<
  string,
  {
    name: string;
    shortDescription: string;
    fullDescription: string;
    types: string[];
    materials: string[];
    applications: string[];
    features: string[];
    specifications: string[];
  }
> = {
  "steel-structures": {
    name: "الهياكل المعدنية (Steel Structures)",
    shortDescription:
      "هياكل معدنية ثقيلة (Hot Rolled & Built-Up) للمصانع والمخازن والمشروعات القومية الكبرى.",
    fullDescription:
      "تقوم المصري ستيل بتصنيع وتوريد وتركيب الهياكل المعدنية المتكاملة وفق المعايير العالمية (AISC, ASTM, AWS D1.1, BS, ECP). يوفر مصنعنا بمدينة السادات تقطيع البلازما CNC واللحام الأوتوماتيكي والترميل والدهان الصناعي بطاقة تصل إلى 1,000 طن شهرياً.",
    types: [
      "الهياكل المعدنية المدرفلة على الساخن (HRSS)",
      "القطاعات المجمعة والكمرات الثقيلة (Built-Up Sections)",
      "مظلات الشاحنات والسيارات المعدنية",
      "الهناجر الصناعية والمخازن اللوجستية",
      "المباني التجارية ومتعددة الطوابق",
    ],
    materials: [
      "صلب إنشائي معتمد ASTM A36 / A572 Gr.50",
      "ألواح وقطاعات EN S275JR / S355JR",
      "خامات معتمدة بشهادات من حديد عز وتوسيالي",
      "أنظمة طلاء إيبوكسي وبولي يوريثان من جوتن",
    ],
    applications: [
      "المصانع والمنشآت الإنتاجية",
      "مخازن التبريد والخدمات اللوجستية",
      "محطات محولات الكهرباء (GIS) والمرافق",
      "مزارع الإنتاج الحيواني والزراعي",
      "المنشآت التجارية والعسكرية",
    ],
    features: [
      "طاقة تصنيع متكاملة 1,000 طن شهرياً",
      "لحامون معتمدون طبقاً لـ AWS D1.1 وفحص جودة دقيق",
      "رسومات تنفيذية، تصنيع، ترميل، دهان، وتركيب شامل",
      "تصميم اقتصادي للبحور الواسعة بدون أعمدة داخلية",
    ],
    specifications: [
      "المعايير: AISC, ASTM, AWS D1.1, BS, API 650/620, ECP",
      "تجهيز السطح: ترميل صناعي SA 2.5",
      "الحماية: جلفنة على الساخن أو دهانات جوتن إيبوكسي وبولي يوريثان",
    ],
  },
  "peb-buildings": {
    name: "المباني سابقة التجهيز (PEB Buildings)",
    shortDescription:
      "مبانٍ معدنية سابقة التصميم الهندسي توفر سرعة تركيب فائقة وبحوراً واسعة وتكلفة اقتصادية.",
    fullDescription:
      "تجمع مباني الـ PEB بين الإطارات المعدنية المتغيرة المقطع، ومدادات Z و C المجلفنة المشكلة على البارد، وتكسيات الساندوتش بانل أو الصاج المعرج، لتقليل مدة التنفيذ بنسبة تصل إلى 40% مع أقصى استغلال للمساحة الداخلية.",
    types: [
      "مخازن وهناجر ذات بحر حر (Clear Span PEB)",
      "مصانع متعددة الباكيات (Multi-Span)",
      "مباني ثلاجات التبريد وتداول الأغذية",
      "توسعات جانبية وأدوار ميزانين معدنية",
    ],
    materials: [
      "أعمدة وكمرات Built-Up عالية الإجهاد",
      "مدادات مجلفنة مشكلة على البارد (Z, C, Omega)",
      "صاج معرج وساندوتش بانل عازل للحرارة",
    ],
    applications: [
      "المصانع وصالات الإنتاج",
      "محطات الفرز وثلاجات التبريد",
      "مراكز التوزيع واللوجستيات",
      "المعارض والمنشآت التجارية",
    ],
    features: [
      "أسرع بنسبة تصل إلى 40% مقارنة بالإنشاءات الخرسانية",
      "تصميم هندسي موفر في أوزان الحديد",
      "سهولة التوسع المستقبلي بإضافة باكيات جديدة",
      "توريد متكامل بالتكسيات والفلاشينج وصرف الأمطار",
    ],
    specifications: [
      "البحور الحرة: تصميم مخصص من 12 متراً وحتى 60+ متراً",
      "الأعضاء الثانوية: قطاعات Z & C مجلفنة مشكلة على البارد",
      "تسليم مفتاح: الهيكل الرئيسي، المدادات، التكسيات، والتركيب",
    ],
  },
  "wire-mesh-fence": {
    name: "أسوار الشبك السلكي (Wire Mesh Fence)",
    shortDescription:
      "أنظمة أسوار شبك ملحوم عالية الأمان ومقاومة للصدأ للمنتجعات والمصانع ومحطات الكهرباء.",
    fullDescription:
      "نصمم ونصنع ونركب أنظمة أسوار الشبك السلكي عالية الجودة لتوفير الحماية والمتانة طويلة الأمد للمشروعات السكنية والساحلية والمصانع ومحطات المحولات والبنية التحتية.",
    types: [
      "ألواح شبك ملحوم ثلاثي الأبعاد (3D V-Bend)",
      "شبك أمني عالي الكثافة مانع للتسلق (358)",
      "بوابات شبك معدنية مفصلية ومنزلقة",
      "أسوار حماية لمحطات المحولات الكهربائية",
    ],
    materials: [
      "صلب مجلفن على الساخن",
      "ستانلس ستيل 316 و 304",
      "صلب طري (Mild Steel)",
      "طلاء PVC أو دهان إلكتروستاتيك (Powder Coated)",
    ],
    applications: [
      "المنشآت الصناعية والتجارية",
      "المصانع والمخازن",
      "المنتجعات السكنية ومشروعات الساحل الشمالي",
      "البنية التحتية والمرافق العامة",
      "المناطق عالية التأمين",
    ],
    features: [
      "قوة تحمل عالية ومقاومة ممتازة للتآكل والصدأ",
      "مقاسات وألوان مخصصة حسب أكواد RAL",
      "سهولة وسرعة التركيب وتكلفة صيانة منخفضة",
      "تصنيع مطابق لمواصفات المكاتب الاستشارية",
    ],
    specifications: [
      "التشطيبات: جلفنة ساخنة، تغليف PVC، دهان بودر إلكتروستاتيك",
      "الأعمدة: قطاعات مربعة أو دائرية مع مثبتات مقاومة للعبث",
    ],
  },
  "chain-link-fence": {
    name: "أسوار السلك الشائك / البقلاوة (Chain Link)",
    shortDescription:
      "أسوار شبك بقلاوة مجلفنة ومغلفة بالـ PVC اقتصادية ومتينة لتأمين المساحات والمحيطات الواسعة.",
    fullDescription:
      "تتميز أسوار الـ Chain Link من المصري ستيل بالمتانة والعمر الطويل والتكلفة الاقتصادية لتأمين الأراضي الصناعية ومحطات المحولات والمزارع والمشروعات الساحلية، وتتوفر بمقاسات فتحات وأقطار سلك متعددة مع أسلاك شائكة أو كونسرتينا.",
    types: [
      "شبك بقلاوة مجلفن على الساخن",
      "شبك مغلف بوليمر / PVC (أخضر، أسود، بني)",
      "تسليح علوي بسلك شائك أو كونسرتينا أمنية",
      "بوابات محيطية ثقيلة للأفراد والمركبات",
    ],
    materials: [
      "أسلاك صلب مجلفنة بطبقة زنك ثقيلة",
      "أسلاك مغلفة PVC مقاومة للأشعة فوق البنفسجية",
      "أعمدة ومواسير مجلفنة ودعامات شد",
    ],
    applications: [
      "محطات محولات الكهرباء (GIS) ومحطات الطاقة",
      "حدود القرى السياحية والمشروعات العقارية",
      "المصانع والمزارع والساحات اللوجستية",
      "مواقع الإنشاءات والطرق السريعة",
    ],
    features: [
      "أفضل تكلفة اقتصادية لتأمين المسافات الطويلة",
      "مرونة عالية في التركيب على الأراضي الصحراوية والساحلية",
      "مقاومة عالية للعوامل الجوية القاسية بدون صيانة",
      "توريد النظام كاملاً بأسلاك الشد والبوابات",
    ],
    specifications: [
      "مقاسات الفتحات: 30×30مم، 50×50مم، 60×60مم ومقاسات خاصة",
      "الحماية: جلفنة على الساخن (ASTM A123) أو تغليف PVC",
    ],
  },
  "steel-fences": {
    name: "الأسوار الحديدية والأمنية (Steel Fences)",
    shortDescription:
      "أسوار حديدية ثقيلة وأسوار صاج معرج (Sheet Metal) وحواجز أمنية للمصانع والجهات الحكومية.",
    fullDescription:
      "تجمع أنظمة الأسوار الحديدية لدينا بين أقصى درجات التأمين والمظهر المعماري المنظم، ويتم تصنيعها وفق رسومات الاستشاري وتشطيبها بالجلفنة الساخنة أو الدهان الإلكتروستاتيك.",
    types: [
      "أسوار حديدية بقطاعات أنبوبية ومسننة",
      "أسوار صاج معرج (Sheet Metal Fences)",
      "أسوار باليساد أمنية شديدة التحمل",
      "حواجز وأسوار معمارية وزخرفية",
    ],
    materials: [
      "صلب إنشائي مجلفن على الساخن",
      "حديد مدهون إلكتروستاتيك (Powder Coated)",
      "صلب مدهون إيبوكسي صناعي",
    ],
    applications: [
      "المصانع ومصانع الأسمنت",
      "المباني الحكومية والعسكرية",
      "المخازن والمناطق اللوجستية",
      "المجمعات والمناطق عالية التأمين",
    ],
    features: [
      "حماية مادية قصوى ضد الاختراق والصدمات",
      "جلفنة على الساخن في مصنع السويدي ASF",
      "إمكانية دمج البوابات الأوتوماتيكية وأنظمة التأمين",
    ],
    specifications: [
      "التشطيبات: جلفنة ساخنة، دهان إلكتروستاتيك، دهان إيبوكسي",
      "تصنيع مخصص طبقاً للرسومات المعمارية والأمنية",
    ],
  },
  "steel-grating": {
    name: "المشايات المعدنية / الجريتينج (Steel Grating)",
    shortDescription:
      "مشايات معدنية وأغطية مجاري صرف ودرجات سلالم صناعية عالية التحمل ومقاومة للانزلاق.",
    fullDescription:
      "نوفر حلول الجريتينج والمشايات المعدنية عالية الجودة التي تجمع بين قدرة التحمل الإنشائي الفائقة والأمان ضد الانزلاق للمنصات الصناعية ومحطات الكهرباء والمياه ومحطات النقل.",
    types: [
      "جريتينج ملحوم (Welded Grating)",
      "جريتينج مسنن مقاوم للانزلاق (Serrated)",
      "جريتينج أملس (Plain Grating)",
      "جريتينج كبس (Press-Locked)",
      "أغطية مجاري كابلات وصرف ثقيلة مجلفنة",
    ],
    materials: [
      "صلب كربوني مجلفن على الساخن",
      "ستانلس ستيل 304 / 316",
      "صلب طري أسود أو مدهون",
    ],
    applications: [
      "المنصات الصناعية وأدوار الميزانين",
      "ممرات الصيانة والمشايات العلوية",
      "درجات السلالم الصناعية",
      "قنوات الصرف ومجاري الكابلات",
    ],
    features: [
      "قدرة تحميل عالية مقارنة بالوزن",
      "أسطح مسننة مانعة للانزلاق لأقصى أمان",
      "متوفر بكامل الإكسسوارات (كليبس، كلامبات، زوايا تثبيت، مسامير)",
      "تقطيع وتفصيل مخصص حسب الرسومات التنفيذية",
    ],
    specifications: [
      "الإكسسوارات: Grating Clips, Hold-Down Clamps, Brackets, Anchor Bolts",
      "الجلفنة: جلفنة ساخنة مطابقة لـ ASTM A123",
    ],
  },
  "chequer-plate": {
    name: "ألواح الصاج البقلاوة (Chequer Plate)",
    shortDescription:
      "ألواح صاج بقلاوة مجلفنة وكربونية مانعة للانزلاق للأرضيات الصناعية والرامبات وأغطية الكابلات.",
    fullDescription:
      "ألواح منخفضة الكربون مطلية بالزنك ذات نقشة بارزة مانعة للانزلاق ومقاومة للصدأ والتآكل، مثالية للأرضيات الصناعية وأغطية ترنشات الكابلات بغرف الكهرباء والرامبات والمصاعد.",
    types: [
      "نقشة الماس / البقلاوة (Diamond Pattern)",
      "نقشة ورقة الصفصاف / الدمعات (Teardrop)",
      "نقشة الخمس شرط (Five-Bar)",
      "أغطية ترنشات كابلات مفصلة بمقابض رفع",
    ],
    materials: [
      "صلب إنشائي منخفض الكربون",
      "صاج مجلفن كهربائياً",
      "صاج مجلفن على الساخن",
    ],
    applications: [
      "الأرضيات والمنصات الصناعية",
      "منحدرات التحميل والممرات",
      "أغطية ترنشات الكابلات في غرف الكهرباء والمحطات",
      "أرضيات المصاعد والمركبات الثقيلة",
    ],
    features: [
      "سطح بارز مضاد للانزلاق لرفع معدلات الأمان",
      "طبقة زنك ثقيلة مقاومة للصدأ والتآكل",
      "تقطيع وثني CNC وتصنيع أغطية بمقابض ومفصلات",
    ],
    specifications: [
      "السماكات: من 2.5 مم إلى 8.0 مم",
      "العرض: 100 – 2000 مم | الطول: 500 – 12000 مم",
      "النقشات: Diamond, Willow Leaf, Lentils, T-Pattern",
      "السطح: مجلفن كهربائياً أو على الساخن",
    ],
  },
  "metal-flashing": {
    name: "الفلاشينج والقطاعات المشكلة على البارد (Metal Flashing)",
    shortDescription:
      "تشكيل وثني CNC دقيق للفلاشينج المجلفن ومدادات Z و C و Omega وحليات الأسقف العازلة للأمطار.",
    fullDescription:
      "تصنع المصري ستيل كافة قطاعات الفلاشينج المعدني والقطاعات المشكلة على البارد (Z, C, Omega) لإحكام عزل نهايات الأسقف والمزاريب وحواف الواجهات ضد الأمطار والأتربة بمظهر معماري دقيق.",
    types: [
      "فلاشينج حواف الأسقف والدراوي (Parapet Flashing)",
      "طرابيش الأسقف (Ridge Caps) والمزاريب ومواسير الصرف",
      "حليات الأركان وحلوق الأبواب والشبابيك",
      "قطاعات صلب مشكلة على البارد Z و C و Omega",
    ],
    materials: [
      "صاج مجلفن (بحد أدنى موصى به 0.5 مم طبقاً لكود IBC)",
      "صاج ملون مسبق الدهان (PPGI)",
      "ألواح ألمنيوم وستانلس ستيل",
    ],
    applications: [
      "أسقف الهناجر ومباني الـ PEB",
      "تقفيل وتجميع ألواح الساندوتش بانل",
      "عزل الواجهات التجارية والصناعية ضد الأمطار",
      "المدادات والهياكل الثانوية (Purlins & Girts)",
    ],
    features: [
      "دقة ثني فائقة بمكبس هيدروليكي حتى طول 3 متر",
      "إحكام كامل ضد تسرب المياه عند تقاطعات السقف والحوائط",
      "تشكيل أي قطاع مخصص وفق جداول الكميات والرسومات",
    ],
    specifications: [
      "الحد الأدنى الموصى به: صاج مجلفن 0.5 مم طبقاً لـ IBC",
      "سماكات متاحة من 0.5 مم حتى 3.0 مم بألوان RAL",
    ],
  },
  "handrails-architectural-metalworks": {
    name: "الهاندريل والسلالم والأعمال المعدنية المعمارية",
    shortDescription:
      "هاندريل ستانلس ستيل 316/304، سلالم بحرية بقفص حماية، مسارات مكفوفين، أبواب معدنية، ولوحات محطات.",
    fullDescription:
      "خبرة موثقة في محطات المونوريل (4 و 9) ومحطات الأتوبيس الترددي (BRT) والفنادق؛ حيث نصنع الهاندريل الستانلس ستيل، والسلالم الرأسية بقفص الحماية، ومسارات المكفوفين (Tactile)، والأبواب الفنية الثقيلة، واللوحات الإرشادية المحفورة بالليزر.",
    types: [
      "هاندريل ودرابزين ستانلس ستيل 304 / 316",
      "سلالم رأسية بحرية بقفص أمان (Caged Ladders)",
      "مؤشرات ومسارات المكفوفين ستانلس ستيل (Tactile)",
      "أبواب فنية معدنية ثقيلة ولوحات إرشادية محفورة",
    ],
    materials: [
      "ستانلس ستيل 316L و 304 (مطفي Hairline / لامع)",
      "صلب كربوني مجلفن على الساخن",
      "حديد معماري مدهون إلكتروستاتيك",
    ],
    applications: [
      "محطات المونوريل والقطار الكهربائي والأتوبيس الترددي",
      "الفنادق والمولات والمباني التجارية",
      "أسطح المصانع والخزانات وأبراج المياه",
      "الغرف الفنية والمنشآت العامة",
    ],
    features: [
      "لحام TIG دقيق وتلميع معماري بدون آثار لحام",
      "معتمد من HILL International والمقاولون العرب وباور بيلدر",
      "مطابق لاشتراطات الإتاحة والأمان في محطات النقل العام",
    ],
    specifications: [
      "اللحام: لحام TIG أرجون وتشطيب ستانلس ساتان",
      "التثبيت: مسامير وأناكر ستانلس A4 / FM-753 مقاومة للزلازل",
    ],
  },
};

export const PROJECT_AR_MAP: Record<
  string,
  { title: string; location: string; scope: string; projectType: string; description: string }
> = {
  "mostakbal-misr-gates": {
    title: "بوابات مستقبل مصر (18 بوابة رئيسية)",
    location: "طريق الضبعة، مصر",
    scope: "تصميم وتصنيع وتركيب الهياكل المعدنية للبوابات",
    projectType: "مشروعات قومية وبنية تحتية",
    description:
      "تصنيع وتوريد وتركيب 18 بوابة رئيسية عملاقة بالمشروع القومي مستقبل مصر للتنمية المستدامة على طريق الضبعة.",
  },
  "mohamed-naguib-military-warehouses": {
    title: "مخازن قاعدة محمد نجيب العسكرية",
    location: "الحمام، مطروح، مصر",
    scope: "هياكل معدنية وأعمال معدنية متكاملة",
    projectType: "منشآت صناعية وعسكرية",
    description:
      "مخازن وهناجر معدنية واسعة البحر بأعمدة ثقيلة وجمالونات وتكسيات صاج كاملة وأبواب معدنية.",
  },
  "monorail-stations-4-and-9": {
    title: "محطات المونوريل (محطة رقم 4 ومحطة رقم 9)",
    location: "القاهرة / العاصمة الإدارية الجديدة، مصر",
    scope: "هاندريل ستانلس، مشايات معدنية، مسارات مكفوفين، وأعمال معدنية للمحطات",
    projectType: "بنية تحتية ومشروعات نقل قومي",
    description:
      "تصنيع وتركيب هاندريل الستانلس ستيل، والمشايات المعدنية، وأغطية ترنشات الكابلات، ومسارات المكفوفين، والأبواب الفنية واللوحات الإرشادية — حائز على شهادتي تقدير رسميتين.",
  },
  "mostakbal-misr-livestock-farm": {
    title: "مزرعة الإنتاج الحيواني — مستقبل مصر",
    location: "طريق الضبعة، مصر",
    scope: "مظلات معدنية، عنابر ومظلات شاحنات وسيارات",
    projectType: "منشآت زراعية وصناعية",
    description:
      "عنابر ومظلات معدنية واسعة بتهوية مزدوجة وحظائر معدنية مصممة لتحمل الظروف الصحراوية القاسية.",
  },
  "el-wadi-cold-storage": {
    title: "ثلاجة تبريد وحفظ الخضروات والفاكهة",
    location: "مصر",
    scope: "هياكل معدنية وأعمال معدنية",
    projectType: "ثلاجات تبريد ولوجستيات غذائية",
    description:
      "هيكل معدني سابق التجهيز ببحر واسع مصمم لحمل ألواح العزل الحراري ومعدات التبريد لمجموعة الوادي للاستيراد والتصدير.",
  },
  "sadat-city-chemical-factory": {
    title: "مصنع كيماويات — مدينة السادات",
    location: "مدينة السادات، مصر",
    scope: "هيكل معدني وتكسيات وأعمال معدنية",
    projectType: "منشأة صناعية",
    description:
      "هنجر صناعي ثقيل محمي ضد التآكل الكيميائي بإطارات متغيرة المقطع وتكسيات صاج كاملة للأسقف والحوائط.",
  },
  "gis-substations-fencing-sheds": {
    title: "محطات محولات الدلتا الجديدة 220/66 ك.ف (ND2, ND8, ND9, NDHPS7)",
    location: "الدلتا الجديدة، مصر",
    scope: "أسوار شبك بقلاوة مجلفنة ومظلات شاحنات وسيارات",
    projectType: "طاقة وكهرباء وبنية تحتية",
    description:
      "توريد وتركيب أسوار تأمين مجلفنة على الساخن لمحطات المحولات وحماية المحولات ومظلات السيارات والشاحنات.",
  },
  "mostakbal-misr-water-treatment": {
    title: "محطة معالجة المياه — مستقبل مصر",
    location: "طريق الضبعة، مصر",
    scope: "هيكل معدني PEB وتكسيات أسقف",
    projectType: "معالجة مياه وبنية تحتية",
    description:
      "هيكل معدني مقاوم للرطوبة وتكسيات معزولة مخصصة للعمل المستمر بمحطات معالجة وضخ المياه.",
  },
  "kemet-pvc-pipes-factory": {
    title: "مصنع كيميت لمواسير الـ PVC",
    location: "مصر",
    scope: "هيكل معدني متكامل وتكسيات صناعية",
    projectType: "منشأة صناعية",
    description:
      "مجمع صالات إنتاج صناعي بهياكل معدنية مجهزة للأوناش العلوية وتكسيات خارجية مزدوجة الألوان.",
  },
  "mostakbal-feed-storage-warehouse": {
    title: "مخزن الأعلاف — مزرعة الإنتاج الحيواني",
    location: "طريق الضبعة، مصر",
    scope: "هيكل معدني وتغطيات أسقف",
    projectType: "منشأة صناعية وزراعية",
    description:
      "هنجر تخزين أعلاف بسعة كبيرة يجمع بين الإطارات المعدنية الثقيلة وتغطيات الصاج المعرج المحكمة ضد العوامل الجوية.",
  },
  "cleopatra-village-restaurant": {
    title: "مطعم قرية كليوباترا الساحل الشمالي",
    location: "سيدي حنيش، الساحل الشمالي، مصر",
    scope: "هيكل معدني معماري مقاوم للرطوبة الساحلية",
    projectType: "ضيافة وسياحة وتجاري",
    description:
      "هيكل معدني بحري مقاوم للصدأ يحمل برجولا خشبية موجية فاخرة مطلة مباشرة على شاطئ سيدي حنيش.",
  },
};

export const CAPABILITY_AR_MAP: Record<
  string,
  { title: string; subtitle: string; description: string; meta: string }
> = {
  "Raw Material Storage": { title: "تخزين الخامات", subtitle: "المرحلة 01", description: "ساحات منظمة لتخزين الألواح والقطاعات واللفائف المعتمدة مع تتبع شهادات الاختبار.", meta: "خامات معتمدة" },
  "Material Processing": { title: "تجهيز وتقطيع الخامات", subtitle: "المرحلة 02", description: "تقطيع بلازما CNC وقص وتخريم دقيق للألواح والقطاعات طبقاً للرسومات التنفيذية.", meta: "دقة CNC" },
  "Fabrication & Assembly": { title: "التصنيع والتجميع", subtitle: "المرحلة 03", description: "خطوط تجميع القطاعات المجمعة (Built-Up) والتثبيت الهندسي بأدق التفاوتات.", meta: "PEB & HRSS" },
  "Welding Operations": { title: "عمليات اللحام", subtitle: "المرحلة 04", description: "أنظمة لحام أوتوماتيكية ولحامو MIG/TIG/ARC معتمدون طبقاً لكود AWS D1.1.", meta: "AWS D1.1" },
  "Surface Preparation": { title: "تجهيز الأسطح", subtitle: "المرحلة 05", description: "غرف ترميل وتنظيف ميكانيكي للأسطح بدرجة نقاء SA 2.5 قبل الدهان.", meta: "معيار SA 2.5" },
  "Sand Blasting & Painting": { title: "الترميل والدهان الصناعي", subtitle: "المرحلة 06", description: "كبائن رش دهان مجهزة لتطبيق دهانات جوتن إيبوكسي وبولي يوريثان طبقاً لـ ISO.", meta: "دهان ISO" },
  "Z & C Profile Manufacturing": { title: "تصنيع قطاعات Z و C", subtitle: "المرحلة 07", description: "خطوط درفلة على البارد لإنتاج المدادات والقطاعات الثانوية المجلفنة Z و C و Omega.", meta: "تشكيل على البارد" },
  "Corrugated Sheets & Flashing": { title: "الصاج المعرج والفلاشينج", subtitle: "المرحلة 08", description: "ثني وتشكيل ألواح التغطية والفلاشينج لعزل الأسقف والواجهات ضد الأمطار.", meta: "مطابق لـ IBC" },
  "Storage Tanks & Piping Fabrication": { title: "خزانات التخزين وحوامل المواسير", subtitle: "المرحلة 09", description: "تصنيع الخزانات المعدنية وحوامل خطوط المواسير طبقاً لمعايير API 650 و API 620.", meta: "API 650/620" },
  "Packing & Dispatch": { title: "التغليف والشحن للمواقع", subtitle: "المرحلة 10", description: "تحزيم وترقيم احترافي وأسطول نقل لضمان وصول الهياكل للمواقع بأمان وفي الموعد.", meta: "شحن لجميع المحافظات" },

  "CNC Plasma Cutting Machines": { title: "ماكينات تقطيع البلازما CNC", subtitle: "تقطيع ألواح عالي الدقة", description: "تقطيع حراري بالكمبيوتر للألواح والقواعد ووصلات الهياكل المعدنية بدقة مليمترية.", meta: "تشغيل CNC" },
  "CNC & Magnetic Drilling Machines": { title: "ماكينات التخريم CNC والمغناطيسية", subtitle: "دقة ثقوب التجميع", description: "مثاقب CNC ومغناطيسية وثابتة لضمان مطابقة مسامير التجميع الإنشائية.", meta: "3+ وحدات · ممتازة" },
  "Built-Up Section Assembly Lines": { title: "خطوط تجميع القطاعات المجمعة", subtitle: "خطوط الـ PEB والكمرات الثقيلة", description: "خطوط مخصصة لتجميع كمرات الـ H-Beam والإطارات المتغيرة بطاقة 1,000 طن/شهر.", meta: "خط 1,000 طن/شهر" },
  "Automatic & MIG/TIG/ARC Welding": { title: "اللحام الأوتوماتيكي و MIG/TIG/ARC", subtitle: "10+ ماكينات لحام صناعية", description: "أنظمة لحام أوتوماتيكية مع 10 ماكينات لحام صناعية يشغلها لحامون معتمدون AWS D1.1.", meta: "10 وحدات · AWS D1.1" },
  "Hydraulic Press Brake (3m)": { title: "مكبس ثني هيدروليكي (3 متر)", subtitle: "ثني وتشكيل دقيق للصاج", description: "ثني الفلاشينج وأغطية الكابلات والقطاعات المخصصة حتى طول 3 متر.", meta: "حتى طول 3 متر" },
  "Band Saw, Punching & Shearing": { title: "مناشير الشريط والمقصات والتخريم", subtitle: "تجهيز القطاعات والزوايا", description: "مناشير تقطيع صناعية ومكابس تخريم وقص هيدروليكية لتجهيز القطاعات بسرعة.", meta: "إنتاجية عالية" },
  "Plate Processing Equipment": { title: "معدات تجهيز وشطف الألواح", subtitle: "تصنيع الألواح الثقيلة", description: "معدات درفلة وشطف وتجهيز حواف اللحام مع 15 صاروخ جلي وضواغط هواء صناعية.", meta: "ورشة متكاملة" },
  "Sand Blasting & Coating Booth": { title: "وحدة الترميل وكابينة الدهان", subtitle: "تجهيز السطح ودهان ISO", description: "وحدة ترميل داخلية وكابينة رش مخصصة لدهانات جوتن الإيبوكسي والبولي يوريثان.", meta: "تشطيب ISO" },

  "Misr Italia Properties": { title: "شركة مصر إيطاليا العقارية", subtitle: "مشروع سولاري رأس الحكمة — أسوار شبك سلكي", description: "خطاب شكر وتقدير رسمي يثمن التزام ومهنية وكفاءة المصري ستيل في توريد وتنفيذ أعمال السور السلكي بمشروع سولاري رأس الحكمة طبقاً للمواصفات الفنية.", meta: "مايو 2026" },
  "Power Builders for Construction": { title: "باور بيلدر للإنشاءات", subtitle: "محطة مونوريل رقم 9 — توريد وتركيب الهاندريل", description: "شهادة تقدير معتمدة من الرئيس التنفيذي للشركة تشيد بجودة وسلامة وسرعة تنفيذ أعمال الهاندريل في محطة المونوريل رقم 9.", meta: "ديسمبر 2025" },
  "Power Builders Specialized Engineering": { title: "باور بيلدر للأعمال المتخصصة", subtitle: "محطة مونوريل رقم 4 — المشايات المعدنية", description: "شهادة تقدير رسمية تشهد بإتمام توريد وتركيب المشايات المعدنية طبقاً للمواصفات الفنية المعتمدة ومعايير الجودة والسلامة والجدول الزمني.", meta: "مونوريل محطة 4" },
  "Kattameya Mall & ND7 220/66 KV Substation": { title: "قطامية مول ومحطة محولات ND7 جهد 220/66 ك.ف", subtitle: "شهادات إتمام أعمال وتقدير", description: "شهادة إتمام الأعمال المعدنية لمشروع قطامية مول وخطاب شكر عن الأداء المتميز في العقد رقم 115NK بمحطة محولات ND7.", meta: "2021 – 2023" },
};

export const PROJECT_TYPES_BI = [
  { value: "Steel Structures", en: "Steel Structures", ar: "الهياكل المعدنية (Steel Structures)" },
  { value: "PEB Buildings", en: "PEB Buildings", ar: "المباني سابقة التجهيز (PEB)" },
  { value: "Wire Mesh Fence", en: "Wire Mesh Fence", ar: "أسوار الشبك السلكي (Wire Mesh)" },
  { value: "Chain Link Fence", en: "Chain Link Fence", ar: "أسوار السلك البقلاوة (Chain Link)" },
  { value: "Steel Fences", en: "Steel Fences", ar: "الأسوار الحديدية والأمنية" },
  { value: "Steel Grating", en: "Steel Grating", ar: "المشايات المعدنية (Steel Grating)" },
  { value: "Chequer Plate", en: "Chequer Plate", ar: "ألواح الصاج البقلاوة (Chequer Plate)" },
  { value: "Metal Flashing & Profiles", en: "Metal Flashing & Profiles", ar: "الفلاشينج وقطاعات Z و C" },
  { value: "Handrails & Architectural Metal Works", en: "Handrails & Architectural Metal Works", ar: "الهاندريل والأعمال المعدنية المعمارية" },
  { value: "Custom Fabrication / Other", en: "Custom Fabrication / Other", ar: "تصنيع خاص / أخرى" },
];

export const TRACK_TERM_AR: Record<string, string> = {
  // Project names
  "Solare – Ras El Hekma Residential": "مشروع سولاري السكني – رأس الحكمة",
  "Arabian Cement Factory": "مصنع العربية للأسمنت",
  "ND9 66/22 KV GIS Substation": "محطة محولات ND9 جهد 66/22 ك.ف",
  "New Delta – ND2 220 KV & ND8 KV GIS Substation": "محطات محولات الدلتا الجديدة ND2 (220 ك.ف) و ND8",
  "NDHPS7 220/66/11 KV GIS Substation": "محطة محولات NDHPS7 جهد 220/66/11 ك.ف",
  "Lift Stations – Mostakbal Misr": "محطات الرفع – مشروع مستقبل مصر",
  "Kemet for Plastic Industries – Factory": "مصنع كيميت للصناعات البلاستيكية",
  "Al Takamol Food Industries – Factory": "مصنع التكامل للصناعات الغذائية",
  "Al Khaleel Factory": "مصنع الخليل",
  "Al Nokhba NUVAC Factory": "مصنع النخبة NUVAC",
  "Mostakbal Misr (18 Gates)": "بوابات مستقبل مصر (18 بوابة)",
  "The ARK Development Stores": "مخازن مشروع The ARK Development",
  // Scopes
  "Sheet Metal Fence": "أسوار صاج معرج (Sheet Metal Fence)",
  "Chain Link Fence": "أسوار سلك بقلاوة (Chain Link Fence)",
  "Steel Truck Shed & Car Shed": "مظلات شاحنات ومظلات سيارات معدنية",
  "Steel Truck Shed, Car Shed & Winches": "مظلات شاحنات وسيارات وأوناش معدنية",
  "Steel Structure": "هياكل معدنية (Steel Structure)",
  "Handrails & Metal Works": "هاندريل وأعمال معدنية معمارية",
  // Entities
  "MISR ITALIA": "مصر إيطاليا العقارية",
  "ECB": "المكتب الاستشاري الهندسي ECB",
  "El Massry Steel": "المصري ستيل",
  "Arabian Cement Co.": "شركة العربية للأسمنت",
  "XD EGEMAC": "إكس دي إيجيماك (XD EGEMAC)",
  "MOHARRAM BAKHOUM": "محرم باخوم (ACE)",
  "ARCON GROUP CO.": "مجموعة أركون (ARCON Group)",
  "MADKOUR for Projects": "مدكور للمشروعات",
  "EETC": "الشركة المصرية لنقل الكهرباء (EETC)",
  "EL Sewedy T&D": "السويدي لنقل وتوزيع الطاقة",
  "EPS": "المكتب الاستشاري EPS",
  "SIAC CO.": "سياك للإنشاءات (SIAC)",
  "As Built": "آز بيلت للاستشارات الهندسية",
  "ZAIN for Contracting Co.": "زين للمقاولات",
  "Al Arabia Contracting Co.": "العربية للمقاولات",
  "Kemet for Plastic Industries": "كيميت للصناعات البلاستيكية",
  "MAP": "ماب للاستشارات (MAP)",
  "Al Takamol Food Industries": "التكامل للصناعات الغذائية",
  "Zedac Co.": "شركة زيداك (Zedac)",
  "HILL International": "هيل إنترناشونال (HILL)",
  "MEET Consulting": "ميت للاستشارات الهندسية",
  "The ARK Development": "ذا آرك للتطوير العقاري",
};

export function translateTrackTerm(text: string, locale: Locale): string {
  if (locale !== "ar" || !text) return text;
  return TRACK_TERM_AR[text.trim()] || text;
}

