import { LanguageCode } from "./translations";

export interface HeroSlideItem {
  chip: string;
  tag: string;
  title: string;
  arabic: string | null;
  bullets: string[];
  slideNumber: number;
  totalSlides: number;
  diagramType: "leaf" | "star" | "pie" | "bars";
  diagramLabel: string;
}

export interface FAQItem {
  q: string;
  a: string;
}

export interface DetailedStepItem {
  step: string;
  title: string;
  desc: string;
  points: string[];
}

export interface PricingPackageItem {
  badge: string;
  title: string;
  price: string;
  desc: string;
  features: string[];
  cta: string;
  href: string;
  accent: "blue" | "purple" | "indigo";
  popular?: boolean;
}

export interface PricingFactorItem {
  title: string;
  desc: string;
}

export interface LanguageProfile {
  code: LanguageCode;
  dir: "ltr" | "rtl";
  fontHeading: string;
  fontBody: string;
}

export function getLanguageProfile(code: LanguageCode): LanguageProfile {
  switch (code) {
    case "bn":
      return {
        code: "bn",
        dir: "ltr",
        fontHeading: "Anek Bangla",
        fontBody: "Noto Sans Bengali",
      };
    case "ar":
      return {
        code: "ar",
        dir: "rtl",
        fontHeading: "Cairo",
        fontBody: "Cairo",
      };
    case "ru":
      return {
        code: "ru",
        dir: "ltr",
        fontHeading: "Manrope",
        fontBody: "Manrope",
      };
    case "ja":
      return {
        code: "ja",
        dir: "ltr",
        fontHeading: "Noto Sans JP",
        fontBody: "Noto Sans JP",
      };
    case "zh":
      return {
        code: "zh",
        dir: "ltr",
        fontHeading: "Noto Sans SC",
        fontBody: "Noto Sans SC",
      };
    case "en":
    default:
      return {
        code: "en",
        dir: "ltr",
        fontHeading: "Bricolage Grotesque",
        fontBody: "Manrope",
      };
  }
}

export function formatTemplate(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key) =>
    key in vars ? String(vars[key]) : `{${key}}`
  );
}

export const heroSlidesByLang: Record<LanguageCode, HeroSlideItem[]> = {
  bn: [
    {
      chip: "৮ম শ্রেণি বিজ্ঞান",
      tag: "৮ম শ্রেণি • বিজ্ঞান",
      title: "সালোকসংশ্লেষণ: পাতা যেভাবে খাদ্য তৈরি করে",
      arabic: null,
      bullets: [
        "ক্লোরোফিল সূর্যালোক শোষণ করে",
        "CO₂ + H₂O → গ্লুকোজ + O₂",
      ],
      slideNumber: 4,
      totalSlides: 15,
      diagramType: "leaf",
      diagramLabel: "গ্লুকোজ",
    },
    {
      chip: "দাখিল হাদিস",
      tag: "দাখিল • হাদিস শরিফ",
      title: "সমস্ত আমল নিয়তের ওপর নির্ভরশীল",
      arabic: "إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ",
      bullets: [
        "হযরত উমর ইবনুল খাত্তাব (রা.) বর্ণিত",
        "প্রত্যেক কাজের শুরুতে ইখলাস অপরিহার্য",
      ],
      slideNumber: 2,
      totalSlides: 15,
      diagramType: "star",
      diagramLabel: "ইসলামী নকশা",
    },
    {
      chip: "৫ম শ্রেণি গণিত",
      tag: "৫ম শ্রেণি • গণিত",
      title: "পাই চিত্রে ভগ্নাংশের ধারণা",
      arabic: null,
      bullets: [
        "মোট সমান অংশ: ৪টি",
        "রঙ করা ভগ্নাংশ: ৩/৪ অংশ",
      ],
      slideNumber: 7,
      totalSlides: 15,
      diagramType: "pie",
      diagramLabel: "৩/৪ অংশ",
    },
    {
      chip: "পিচ ডেক",
      tag: "বিজনেস • পিচ ডেক",
      title: "লক্ষ্য বাজারের প্রবৃদ্ধি বিশ্লেষণ",
      arabic: null,
      bullets: [
        "বর্তমান বাজার সম্ভাবনা ও চাহিদা",
        "আগামী ৪ বছরের সম্প্রসারণ লক্ষ্য",
      ],
      slideNumber: 5,
      totalSlides: 15,
      diagramType: "bars",
      diagramLabel: "প্রবৃদ্ধি",
    },
  ],
  en: [
    {
      chip: "Class 8 Science",
      tag: "Class 8 • Science",
      title: "Photosynthesis: How Leaves Make Food",
      arabic: null,
      bullets: [
        "Chlorophyll captures sunlight energy",
        "CO₂ + H₂O → Glucose + O₂",
      ],
      slideNumber: 4,
      totalSlides: 15,
      diagramType: "leaf",
      diagramLabel: "Glucose",
    },
    {
      chip: "Dakhil Hadith",
      tag: "Dakhil • Hadith",
      title: "Actions Are Judged by Intentions",
      arabic: "إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ",
      bullets: [
        "Narrated by Umar ibn al-Khattab (RA)",
        "Sincerity (Ikhlas) precedes every deed",
      ],
      slideNumber: 2,
      totalSlides: 15,
      diagramType: "star",
      diagramLabel: "Star motif",
    },
    {
      chip: "Class 5 Math",
      tag: "Class 5 • Math",
      title: "Understanding Fractions on a Pie",
      arabic: null,
      bullets: [
        "Total equal parts: 4",
        "Shaded fraction: 3/4",
      ],
      slideNumber: 7,
      totalSlides: 15,
      diagramType: "pie",
      diagramLabel: "3/4 shaded",
    },
    {
      chip: "Pitch Deck",
      tag: "Business • Pitch",
      title: "Target Market Growth Trajectory",
      arabic: null,
      bullets: [
        "Current addressable market demand",
        "Projected 4-year revenue expansion",
      ],
      slideNumber: 5,
      totalSlides: 15,
      diagramType: "bars",
      diagramLabel: "Growth",
    },
  ],
  ar: [
    {
      chip: "علوم الصف ٨",
      tag: "الصف الثامن • العلوم",
      title: "البناء الضوئي: كيف تصنع الأوراق الغذاء",
      arabic: null,
      bullets: [
        "يمتص الكلوروفيل طاقة ضوء الشمس",
        "CO₂ + H₂O ← جلوكوز + O₂",
      ],
      slideNumber: 4,
      totalSlides: 15,
      diagramType: "leaf",
      diagramLabel: "جلوكوز",
    },
    {
      chip: "حديث شريف",
      tag: "الداخل • الحديث النبوي",
      title: "قبول الأعمال مرتبط بصلاح النية",
      arabic: "إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ",
      bullets: [
        "رواه عمر بن الخطاب رضي الله عنه",
        "الإخلاص أساس كل عمل صالح",
      ],
      slideNumber: 2,
      totalSlides: 15,
      diagramType: "star",
      diagramLabel: "زخرفة إسلامية",
    },
    {
      chip: "رياضيات الصف ٥",
      tag: "الصف الخامس • الرياضيات",
      title: "تمثيل الكسور بالدائرة المقسّمة",
      arabic: null,
      bullets: [
        "إجمالي الأجزاء المتساوية: ٤",
        "الجزء المظلّل يمثل ٣/٤",
      ],
      slideNumber: 7,
      totalSlides: 15,
      diagramType: "pie",
      diagramLabel: "٣/٤ مظلّل",
    },
    {
      chip: "عرض استثماري",
      tag: "الأعمال • عرض للمستثمرين",
      title: "مسار نمو السوق المستهدف",
      arabic: null,
      bullets: [
        "حجم الطلب الحالي في السوق",
        "التوسع المتوقع خلال ٤ سنوات",
      ],
      slideNumber: 5,
      totalSlides: 15,
      diagramType: "bars",
      diagramLabel: "نمو",
    },
  ],
  ru: [
    {
      chip: "Биология 8 кл.",
      tag: "8 класс • Естествознание",
      title: "Фотосинтез: как листья создают питание",
      arabic: null,
      bullets: [
        "Хлорофилл поглощает солнечный свет",
        "CO₂ + H₂O → Глюкоза + O₂",
      ],
      slideNumber: 4,
      totalSlides: 15,
      diagramType: "leaf",
      diagramLabel: "Глюкоза",
    },
    {
      chip: "Хадисы",
      tag: "Медресе • Хадисы",
      title: "Деяния оцениваются по намерениям",
      arabic: "إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ",
      bullets: [
        "Передано от Умара ибн аль-Хаттаба (РА)",
        "Искренность (ихлас) — основа каждого дела",
      ],
      slideNumber: 2,
      totalSlides: 15,
      diagramType: "star",
      diagramLabel: "Орнамент",
    },
    {
      chip: "Математика 5 кл.",
      tag: "5 класс • Математика",
      title: "Дроби на круговой диаграмме",
      arabic: null,
      bullets: [
        "Всего равных долей: 4",
        "Закрашенная часть: 3/4",
      ],
      slideNumber: 7,
      totalSlides: 15,
      diagramType: "pie",
      diagramLabel: "3/4 части",
    },
    {
      chip: "Питч-дек",
      tag: "Бизнес • Питч",
      title: "Динамика роста целевого рынка",
      arabic: null,
      bullets: [
        "Текущий потенциал спроса на рынке",
        "Прогноз расширения на 4 года",
      ],
      slideNumber: 5,
      totalSlides: 15,
      diagramType: "bars",
      diagramLabel: "Рост",
    },
  ],
  ja: [
    {
      chip: "中学理科",
      tag: "中学2年 • 理科",
      title: "光合成：葉が栄養をつくる仕組み",
      arabic: null,
      bullets: [
        "葉緑体が太陽光のエネルギーを吸収",
        "CO₂ + H₂O → ブドウ糖 + O₂",
      ],
      slideNumber: 4,
      totalSlides: 15,
      diagramType: "leaf",
      diagramLabel: "ブドウ糖",
    },
    {
      chip: "ハディース",
      tag: "マドラサ • ハディース学",
      title: "行為はその意図によって決まる",
      arabic: "إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ",
      bullets: [
        "ウマル・イブン・ハッターブ伝承",
        "すべての行いの前提となる誠実さ",
      ],
      slideNumber: 2,
      totalSlides: 15,
      diagramType: "star",
      diagramLabel: "幾何学文様",
    },
    {
      chip: "小学5年 算数",
      tag: "小学5年 • 算数",
      title: "円グラフで理解する分数",
      arabic: null,
      bullets: [
        "等分された全体の数：4",
        "色がついた割合：3/4",
      ],
      slideNumber: 7,
      totalSlides: 15,
      diagramType: "pie",
      diagramLabel: "3/4 表示",
    },
    {
      chip: "ピッチデック",
      tag: "ビジネス • 投資家向け",
      title: "ターゲット市場の成長予測",
      arabic: null,
      bullets: [
        "現在の市場規模と潜在需要",
        "今後4年間の売上拡大ロードマップ",
      ],
      slideNumber: 5,
      totalSlides: 15,
      diagramType: "bars",
      diagramLabel: "成長推移",
    },
  ],
  zh: [
    {
      chip: "八年级科学",
      tag: "八年级 • 科学",
      title: "光合作用：叶片如何制造养分",
      arabic: null,
      bullets: [
        "叶绿素吸收太阳光能",
        "CO₂ + H₂O → 葡萄糖 + O₂",
      ],
      slideNumber: 4,
      totalSlides: 15,
      diagramType: "leaf",
      diagramLabel: "葡萄糖",
    },
    {
      chip: "圣训课程",
      tag: "经院 • 圣训学",
      title: "一切行为唯凭举意",
      arabic: "إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ",
      bullets: [
        "欧麦尔传述的经典圣训",
        "虔诚举意是一切善行的根本",
      ],
      slideNumber: 2,
      totalSlides: 15,
      diagramType: "star",
      diagramLabel: "几何纹饰",
    },
    {
      chip: "五年级数学",
      tag: "五年级 • 数学",
      title: "用圆形图示理解分数",
      arabic: null,
      bullets: [
        "平均分为 4 等份",
        "阴影部分占比：3/4",
      ],
      slideNumber: 7,
      totalSlides: 15,
      diagramType: "pie",
      diagramLabel: "阴影 3/4",
    },
    {
      chip: "融资路演",
      tag: "商业 • 投资路演",
      title: "目标市场增长趋势预测",
      arabic: null,
      bullets: [
        "当前核心市场需求规模",
        "未来 4 年业务扩张预期",
      ],
      slideNumber: 5,
      totalSlides: 15,
      diagramType: "bars",
      diagramLabel: "增长",
    },
  ],
};

export const faqsByLang: Record<LanguageCode, FAQItem[]> = {
  bn: [
    {
      q: "যেকোনো বিষয়ের প্রেজেন্টেশন কি অর্ডার করা যায়?",
      a: "হ্যাঁ, স্কুল, কলেজ, বিশ্ববিদ্যালয়, আলিয়া ও কওমি মাদ্রাসা এবং ব্যবসার যেকোনো বিষয়ের প্রেজেন্টেশন অর্ডার করতে পারবেন।",
    },
    {
      q: "বইয়ের ছবি বা হাতের লেখা নোট দেওয়া যাবে?",
      a: "হ্যাঁ, অর্ডার ফর্মে অথবা হোয়াটসঅ্যাপে পাঠ্যবইয়ের ছবি, PDF বা নোট সরাসরি পাঠাতে পারবেন।",
    },
    {
      q: "কোন ফরম্যাটে চূড়ান্ত ফাইল পাব?",
      a: "আপনি সম্পূর্ণ এডিটেবল Microsoft PowerPoint (.pptx) এবং প্রজেকশন-রেডি উচ্চমানের PDF ফাইল পাবেন।",
    },
    {
      q: "পরিবর্তন বা রিভিশন করা যাবে?",
      a: "হ্যাঁ, প্রিভিউ দেখে আপনার পছন্দ ও নির্দেশনা অনুযায়ী ফ্রি রিভিশন সুবিধা পাবেন।",
    },
  ],
  en: [
    {
      q: "Can I order a presentation on any subject or topic?",
      a: "Yes. We design custom presentations for school, college, university, Alia & Qawmi madrasa, research, and business topics.",
    },
    {
      q: "Can I share textbook photos or handwritten notes?",
      a: "Absolutely. You can upload PDFs, DOCX files, or textbook photos in the order wizard or send them directly on WhatsApp.",
    },
    {
      q: "Which file formats will I receive?",
      a: "You receive fully editable Microsoft PowerPoint (.pptx) files along with crisp, high-resolution PDF handouts.",
    },
    {
      q: "Are revisions included if I want changes?",
      a: "Yes. You can inspect the preview and request adjustments to wording, layout, or diagrams with free revision support.",
    },
  ],
  ar: [
    {
      q: "هل يمكنني طلب عرض تقديمي في أي موضوع أو مادة؟",
      a: "نعم، نصمم عروضاً مخصصة للمدارس والجامعات والمدارس الشرعية (العالية والقومية) والأبحاث وقطاع الأعمال.",
    },
    {
      q: "هل يمكن إرسال صور الكتاب المدرسي أو الملاحظات اليدوية؟",
      a: "بالتأكيد، يمكنك رفع ملفات PDF أو صور الصفحات عبر نموذج الطلب أو إرسالها مباشرة على واتساب.",
    },
    {
      q: "بأي صيغة سأستلم الملفات النهائية؟",
      a: "ستستلم ملف باوربوينت قابل للتعديل بالكامل (.pptx) بالإضافة إلى نسخة PDF عالية الدقة وجاهزة للعرض.",
    },
    {
      q: "هل يمكن طلب تعديلات بعد استلام المعاينة؟",
      a: "نعم، يمكنك مراجعة النسخة الأولية وطلب أي تعديلات على النصوص أو الرسوم بدعم مجاني للمراجعة.",
    },
  ],
  ru: [
    {
      q: "Можно ли заказать презентацию на любую тему?",
      a: "Да, мы создаем презентации для школ, колледжей, вузов, медресе, научных конференций и бизнес-проектов.",
    },
    {
      q: "Можно ли прислать фото учебника или рукописные заметки?",
      a: "Конечно. Загрузите PDF, DOCX или фото страниц прямо в форме заказа либо отправьте их нам в WhatsApp.",
    },
    {
      q: "В каких форматах передаются готовые файлы?",
      a: "Вы получаете полностью редактируемый файл PowerPoint (.pptx) и PDF высокого разрешения для показа и печати.",
    },
    {
      q: "Входят ли правки после просмотра превью?",
      a: "Да, вы проверяете предварительный вариант и можете бесплатно запросить корректировки текста, схем или верстки.",
    },
  ],
  ja: [
    {
      q: "どのようなテーマや科目でも依頼できますか？",
      a: "はい。小中高校・大学・マドラサの授業や研究発表から、ビジネス向けピッチデックまで幅広く対応しています。",
    },
    {
      q: "教科書の写真や手書きメモからでも作れますか？",
      a: "もちろんです。注文フォームまたはWhatsAppからPDF・Word・教科書の写真をそのままお送りいただけます。",
    },
    {
      q: "納品ファイルの形式は何ですか？",
      a: "自由に編集できるPowerPoint（.pptx）ファイルと、高解像度のPDFファイルをセットでお届けします。",
    },
    {
      q: "プレビュー確認後の修正は可能ですか？",
      a: "はい。完成プレビューをご確認いただいた上で、文言や図解の修正を無料で承っております。",
    },
  ],
  zh: [
    {
      q: "可以定制任意学科或主题的演示文稿吗？",
      a: "可以。我们全面覆盖中小学、大学、经院课程、科研答辩以及商业路演等各类主题。",
    },
    {
      q: "可以上传教材照片或手写笔记吗？",
      a: "完全可以。您可以在下单表单中上传 PDF、Word 或教材照片，也可以直接通过 WhatsApp 发送给我们。",
    },
    {
      q: "最终交付包含哪些文件格式？",
      a: "您将获得 100% 可自由编辑的 PowerPoint (.pptx) 源文件以及高清 PDF 演示与讲义版本。",
    },
    {
      q: "预览后不满意可以修改吗？",
      a: "可以。审阅样稿后，您可随时针对文字、排版或图解提出调整意见，我们提供免费修改支持。",
    },
  ],
};

export const howItWorksDetailedByLang: Record<LanguageCode, DetailedStepItem[]> = {
  bn: [
    {
      step: "০১",
      title: "আপনার সিলেবাস বা সার্ভিস নির্বাচন করুন",
      desc: "শিক্ষা স্তর (স্কুল, কলেজ, বিশ্ববিদ্যালয় বা মাদ্রাসা) অথবা বিজনেস ক্যাটাগরি বেছে নিন। আপনার বিষয়টি আলাদা হলে 'কাস্টম রিকোয়েস্ট' নির্বাচন করুন।",
      points: [
        "পাঠ্যক্রম অনুযায়ী সাজানো শত শত অধ্যায় ও টপিক",
        "টপিক অনুযায়ী উপযুক্ত স্লাইড সংখ্যার স্মার্ট পরামর্শ",
        "বাংলা, ইংরেজি, আরবি এবং দ্বিভাষিক স্লাইডের পূর্ণ সমর্থন",
      ],
    },
    {
      step: "০২",
      title: "প্রয়োজনীয়তা জানান ও রেফারেন্স আপলোড করুন",
      desc: "দর্শক কারা, উদ্দেশ্য কী এবং কোন পয়েন্টগুলো গুরুত্বপূর্ণ তা লিখুন। পাঠ্যবইয়ের ছবি, PDF লেকচার নোট বা Word ফাইল যুক্ত করতে পারবেন।",
      points: [
        "PDF, DOCX, PPTX এবং স্পষ্ট ছবির নিরাপদ আপলোড",
        "ডায়াগ্রাম, কুইজ, টিচার নোটস ও ইনফোগ্রাফিক বেছে নেওয়ার সুযোগ",
        "স্ট্যান্ডার্ড অথবা জরুরি ২৪–৪৮ ঘণ্টা ডেলিভারি সুবিধা",
      ],
    },
    {
      step: "০৩",
      title: "বিশেষজ্ঞ টিম গবেষণা ও ডিজাইন সম্পন্ন করে",
      desc: "আমাদের বিষয়ভিত্তিক গবেষকরা মূল তথ্যগুলো গুছিয়ে আউটলাইন তৈরি করেন, আর ডিজাইনাররা নান্দনিক টাইপোগ্রাফি ও ভিজ্যুয়ালে স্লাইড সাজান।",
      points: [
        "অ্যাকাডেমিক ও তথ্যগত নির্ভুলতা যাচাই",
        "অগোছালো লেখা ছাড়া পরিচ্ছন্ন ও আকর্ষণীয় ভিজ্যুয়াল বিন্যাস",
        "আপনার প্রতিষ্ঠান বা ব্র্যান্ডের সাথে মানানসই রঙ ও থিম",
      ],
    },
    {
      step: "০৪",
      title: "প্রিভিউ দেখুন ও প্রয়োজনমতো রিভিশন দিন",
      desc: "চূড়ান্ত ডেলিভারির আগে আপনি প্রিভিউ দেখতে পারবেন। লেখা, ডায়াগ্রাম বা স্লাইডের ক্রমে কোনো পরিবর্তন লাগলে সহজেই রিভিশন জানাতে পারবেন।",
      points: [
        "ড্যাশবোর্ডে সরাসরি রিভিশন ট্র্যাকিং সুবিধা",
        "ড্যাশবোর্ড মেসেজ বা হোয়াটসঅ্যাপে ডিজাইনারের সাথে সরাসরি যোগাযোগ",
        "দ্রুততম সময়ে সব সংশোধনী বাস্তবায়ন",
      ],
    },
    {
      step: "০৫",
      title: "চূড়ান্ত উচ্চমানের ফাইল ডাউনলোড করুন",
      desc: "সম্পূর্ণ এডিটেবল PowerPoint (.pptx), Google Slides উপযোগী ফাইল এবং প্রজেকশন বা প্রিন্টের জন্য উচ্চমানের PDF ডাউনলোড করুন।",
      points: [
        "১০০% এডিটেবল স্লাইড, পরে নিজেই যেকোনো পরিবর্তন করতে পারবেন",
        "ড্যাশবোর্ডে নিরাপদ ফাইল ব্যাকআপ",
        "সরাসরি ক্লাস বা মিটিংয়ে আত্মবিশ্বাসের সাথে উপস্থাপনের উপযোগী",
      ],
    },
  ],
  en: [
    {
      step: "01",
      title: "Choose Your Syllabus or Service",
      desc: "Select your educational level (School, College, University, or Madrasa) or business category. For unique topics, use our freeform Custom Request.",
      points: [
        "Browse pre-mapped curriculum chapters and topics",
        "Smart slide-count recommendations for every deck type",
        "Supports Bangla, English, Arabic, and multilingual decks",
      ],
    },
    {
      step: "02",
      title: "Specify Requirements & Upload References",
      desc: "Tell us your audience, purpose, and focal points. Upload textbook scans, PDF lecture notes, Word documents, or whiteboard photos.",
      points: [
        "Secure uploads for PDF, DOCX, PPTX, and high-res images",
        "Select diagrams, quizzes, speaker notes, or infographics",
        "Choose Standard 3–4 day delivery or Urgent 24–48 hour rush",
      ],
    },
    {
      step: "03",
      title: "Specialists Structure & Design Your Deck",
      desc: "Subject researchers synthesize your materials into a clear narrative, while designers craft bespoke typography, diagrams, and clean layouts.",
      points: [
        "Subject-matter validation for academic and factual accuracy",
        "Scannable visual hierarchy with zero walls of text",
        "Tailored color palettes matching your school or corporate brand",
      ],
    },
    {
      step: "04",
      title: "Inspect Preview & Request Revisions",
      desc: "Review a preview before final handoff. If you want changes to wording, diagram labels, or flow, submit a revision in seconds.",
      points: [
        "Dedicated revision tracking inside your customer dashboard",
        "Direct team messaging via dashboard or WhatsApp",
        "Fast turnaround on all requested refinements",
      ],
    },
    {
      step: "05",
      title: "Download Final High-Resolution Files",
      desc: "Download fully editable Microsoft PowerPoint (.pptx), Google Slides compatible decks, and print-ready PDF handouts.",
      points: [
        "100% editable slides so you can update them anytime",
        "Permanent backup stored safely in your dashboard",
        "Ready to present immediately with total confidence",
      ],
    },
  ],
  ar: [
    {
      step: "٠١",
      title: "اختر المنهج أو نوع الخدمة",
      desc: "حدد المرحلة التعليمية (مدرسة، كلية، جامعة، أو مدرسة شرعية) أو فئة الأعمال، أو استخدم الطلب المخصص لأي موضوع فريد.",
      points: [
        "تصفح فصولاً وموضوعات منهجية جاهزة ومنظمة",
        "توصيات ذكية لعدد الشرائح الأنسب لموضوعك",
        "دعم متكامل للعربية والبنغالية والإنجليزية والعروض ثنائية اللغة",
      ],
    },
    {
      step: "٠٢",
      title: "حدد المتطلبات وارفع المراجع",
      desc: "أخبرنا عن الجمهور المستهدف والنقاط الأساسية، وارفع صور الكتاب أو ملفات PDF أو ملاحظاتك بسهولة.",
      points: [
        "رفع آمن لملفات PDF وDOCX وPPTX والصور عالية الدقة",
        "إمكانية إضافة رسوم توضيحية واختبارات وملاحظات للمتحدث",
        "اختيار التسليم القياسي أو التسليم العاجل خلال ٢٤–٤٨ ساعة",
      ],
    },
    {
      step: "٠٣",
      title: "إعداد المحتوى والتصميم الاحترافي",
      desc: "يقوم الباحثون المختصون بصياغة الهيكل العلمي، ثم يبدع المصممون شرائح متناسقة بخطوط واضحة ومخططات بصرية.",
      points: [
        "مراجعة علمية ومنهجية دقيقة للمعلومات والمراجع",
        "تسلسل بصري مريح بعيداً عن تكديس النصوص",
        "ألوان وهوية بصرية ملائمة لمؤسستك أو علامتك التجارية",
      ],
    },
    {
      step: "٠٤",
      title: "راجع المعاينة واطلب التعديلات",
      desc: "اطّلع على المعاينة قبل التسليم النهائي، واطلب أي تعديل على الصياغة أو الرسوم أو الترتيب بكل سهولة.",
      points: [
        "متابعة منظمة لطلبات التعديل من لوحة التحكم",
        "تواصل مباشر مع الفريق عبر المنصة أو واتساب",
        "تنفيذ سريع لجميع الملاحظات حتى رضاك التام",
      ],
    },
    {
      step: "٠٥",
      title: "استلم الملفات النهائية عالية الجودة",
      desc: "حمّل عرضك بصيغة باوربوينت قابلة للتعديل (.pptx) ومتوافقة مع Google Slides، مع نسخة PDF عالية الدقة.",
      points: [
        "شرائح قابلة للتعديل بنسبة ١٠٠٪ في أي وقت",
        "حفظ دائم لملفاتك داخل لوحة العميل",
        "جاهز للعرض الفوري أمام طلابك أو جمهورك بثقة",
      ],
    },
  ],
  ru: [
    {
      step: "01",
      title: "Выберите программу или услугу",
      desc: "Укажите уровень образования (школа, колледж, вуз, медресе) или бизнес-направление, либо оформите свободный спецзаказ.",
      points: [
        "Готовый каталог учебных предметов, глав и тем",
        "Умные рекомендации оптимального числа слайдов",
        "Поддержка русского, английского, бенгальского и арабского языков",
      ],
    },
    {
      step: "02",
      title: "Опишите требования и загрузите материалы",
      desc: "Укажите аудиторию, цель и ключевые тезисы. Прикрепите сканы учебника, PDF-конспекты, Word или фото заметок.",
      points: [
        "Безопасная загрузка PDF, DOCX, PPTX и изображений",
        "Дополнительные опции: схемы, квизы, заметки спикера, инфографика",
        "Стандартный срок 3–4 дня или срочное выполнение за 24–48 часов",
      ],
    },
    {
      step: "03",
      title: "Исследование и профессиональный дизайн",
      desc: "Предметные аналитики выстраивают логику доклада, а дизайнеры оформляют чистую типографику, схемы и графики.",
      points: [
        "Проверка фактической и академической точности",
        "Чистая визуальная иерархия без перегруженных текстов",
        "Индивидуальная палитра под ваш вуз или корпоративный стиль",
      ],
    },
    {
      step: "04",
      title: "Просмотр превью и внесение правок",
      desc: "Изучите готовое превью до финальной передачи и при необходимости легко отправьте комментарии на доработку.",
      points: [
        "Удобный трекинг правок в личном кабинете",
        "Прямая связь со специалистом в чате или WhatsApp",
        "Оперативное внесение всех согласованных корректировок",
      ],
    },
    {
      step: "05",
      title: "Скачайте готовые файлы высокого качества",
      desc: "Получите полностью редактируемый PowerPoint (.pptx), совместимый с Google Slides, и PDF для показа и печати.",
      points: [
        "100% редактируемые слайды для любых будущих изменений",
        "Постоянное хранение копий в личном кабинете",
        "Готово к немедленному выступлению с полной уверенностью",
      ],
    },
  ],
  ja: [
    {
      step: "01",
      title: "カリキュラムまたはサービスを選択",
      desc: "学校・大学・マドラサなどの教育区分やビジネス種別を選びます。独自のテーマはカスタム依頼から自由に指定できます。",
      points: [
        "体系化された科目・章・トピックから素早く選択",
        "テーマに応じた最適なスライド枚数を自動で提案",
        "日本語・英語・ベンガル語・アラビア語など多言語に対応",
      ],
    },
    {
      step: "02",
      title: "要件の入力と参考資料のアップロード",
      desc: "対象者や目的、重視したいポイントを記入し、教科書の写真やPDF資料・Wordメモを添付します。",
      points: [
        "PDF・DOCX・PPTX・高解像度画像の安全なアップロード",
        "図解・クイズ・発表者ノート・インフォグラフィックの追加選択",
        "通常納期（3〜4営業日）と特急納期（24〜48時間）に対応",
      ],
    },
    {
      step: "03",
      title: "専門チームによる構成・デザイン制作",
      desc: "分野担当のリサーチャーが内容を整理し、デザイナーが読みやすい文字組とオリジナル図解で仕上げます。",
      points: [
        "教科書・学術基準に沿った内容の正確さチェック",
        "文字詰め込みを避けた分かりやすいビジュアル階層",
        "学校や企業ブランドに合わせた配色設計",
      ],
    },
    {
      step: "04",
      title: "プレビュー確認と無料修正",
      desc: "最終納品前にプレビューをご確認いただけます。表現や図解ラベル、順番の調整も簡単にご依頼可能です。",
      points: [
        "マイページ上で修正依頼の進捗を一覧管理",
        "ダッシュボードやWhatsAppで担当チームと直接やり取り",
        "ご要望の修正をスピーディーに反映",
      ],
    },
    {
      step: "05",
      title: "高解像度の完成データをダウンロード",
      desc: "編集可能なPowerPoint（.pptx）、Googleスライド互換データ、投影・配布用の高解像度PDFをお届けします。",
      points: [
        "後から自由に編集できる100%編集可能スライド",
        "マイページ内に安全なファイルバックアップを保存",
        "そのまま授業・会議・発表ですぐに使用可能",
      ],
    },
  ],
  zh: [
    {
      step: "01",
      title: "选择课程大纲或服务类别",
      desc: "选择您的教育阶段（中小学、高中、大学或经院）或商业类别；若是特色主题，可直接进入自定义需求通道。",
      points: [
        "内置数百个标准化课程章节与演示主题",
        "智能推荐最契合内容体量的幻灯片页数",
        "全面支持中文、英文、孟加拉语、阿拉伯语及双语排版",
      ],
    },
    {
      step: "02",
      title: "填写要求并上传参考资料",
      desc: "告知受众、演讲目的与核心重点，并上传教材扫描件、PDF 讲义、Word 文档或手写笔记照片。",
      points: [
        "安全上传 PDF、DOCX、PPTX 及高清图片",
        "按需勾选示意图、随堂测验、演讲者备注与信息图表",
        "支持标准 3–4 天交付或 24–48 小时加急优先通道",
      ],
    },
    {
      step: "03",
      title: "专家团队梳理结构并精雕视觉",
      desc: "学科研究员提炼逻辑大纲，专业设计师打造现代排版、定制矢量图解与清晰视觉层次。",
      points: [
        "严格核验学科知识与数据准确性",
        "告别文字堆砌，确保每页重点一目了然",
        "量身定制契合院校或企业品牌的专属配色",
      ],
    },
    {
      step: "04",
      title: "审阅样稿并按需提出修改",
      desc: "最终交付前先审阅预览版，如需微调文案、图注或页面顺序，随时提交修改意见。",
      points: [
        "在用户中心透明追踪每一轮修改进度",
        "通过站内消息或 WhatsApp 与团队高效沟通",
        "快速响应并落实每一处细节优化",
      ],
    },
    {
      step: "05",
      title: "下载高清成品演示文件",
      desc: "获取 100% 可编辑的 PowerPoint (.pptx)、兼容 Google Slides 的文稿以及适合投影与打印的高清 PDF。",
      points: [
        "完全可编辑源文件，方便您日后随时更新",
        "用户中心永久留存文件备份",
        "开箱即用，助您自信登台呈现精彩演讲",
      ],
    },
  ],
};

export const pricingPackagesByLang: Record<
  LanguageCode,
  { packages: PricingPackageItem[]; factors: PricingFactorItem[] }
> = {
  bn: {
    packages: [
      {
        badge: "স্কুল ও কলেজ",
        title: "ক্লাসরুম টিচিং ডেক",
        price: "৳৬০",
        desc: "প্রাথমিক, মাধ্যমিক ও কলেজ শিক্ষকদের শ্রেণিকক্ষের পাঠদানের জন্য আদর্শ।",
        features: [
          "জাতীয় পাঠ্যবই ও অধ্যায় অনুযায়ী নির্ভুল কন্টেন্ট",
          "বিজ্ঞান ও গণিতের চিহ্নিত চিত্র ও ডায়াগ্রাম",
          "শিক্ষার্থীদের জন্য ইন্টারেক্টিভ কুইজ ও প্রশ্নোত্তর",
          "স্পষ্ট বাংলা বা ইংরেজি টাইপোগ্রাফি",
          "এডিটেবল PPTX এবং প্রিন্ট-রেডি PDF",
        ],
        cta: "ক্লাসরুম ডেক অর্ডার করুন",
        href: "/order?category=education&purpose=Classroom+teaching",
        accent: "blue",
      },
      {
        badge: "বিশ্ববিদ্যালয় ও গবেষণা",
        title: "থিসিস ও অ্যাকাডেমিক ডিফেন্স",
        price: "৳১০০",
        desc: "থিসিস ডিফেন্স, কনফারেন্স পেপার এবং প্রজেক্ট উপস্থাপনার জন্য তৈরি।",
        features: [
          "লিটারেচার রিভিউ ও মেথডোলজি ফ্লোচার্ট",
          "পরিসংখ্যানগত চার্ট, গ্রাফ ও ডেটা টেবিল",
          "IEEE, APA ও Harvard রেফারেন্স ফরম্যাটিং",
          "ডিফেন্সের জন্য স্পিকার নোটস ও মূল পয়েন্ট",
          "লক্ষ্যভিত্তিক রিভিশন সাপোর্ট অন্তর্ভুক্ত",
        ],
        cta: "থিসিস ডেক অর্ডার করুন",
        href: "/order?category=professional&purpose=Thesis+defense",
        accent: "purple",
        popular: true,
      },
      {
        badge: "ব্যবসা ও কর্পোরেট",
        title: "ইনভেস্টর পিচ ও স্ট্র্যাটেজি",
        price: "৳১২০",
        desc: "স্টার্টআপ ফাউন্ডার, কর্পোরেট সেলস এবং বোর্ড মিটিংয়ের জন্য বিশেষায়িত।",
        features: [
          "বিনিয়োগকারীদের উপযোগী পিচ স্টোরিটেলিং কাঠামো",
          "ফাইন্যান্সিয়াল মডেল ও TAM/SAM/SOM গ্রাফ",
          "আধুনিক মিনিমাল কর্পোরেট ভিজ্যুয়াল ডিজাইন",
          "গোপনীয়তা ও NDA সুরক্ষার নিশ্চয়তা",
          "ভেক্টর আইকন ও এডিটেবল ডেটা চার্ট",
        ],
        cta: "পিচ ডেক অর্ডার করুন",
        href: "/order?category=business&purpose=Investor+pitch",
        accent: "indigo",
      },
    ],
    factors: [
      {
        title: "১. স্লাইড সংখ্যা",
        desc: "মোট স্লাইডের ওপর ভিত্তি করে রেট নির্ধারিত হয়। ৩০টির বেশি স্লাইডে বিশেষ ছাড় রয়েছে।",
      },
      {
        title: "২. গবেষণার গভীরতা",
        desc: "আপনার তৈরি নোট থেকে সাজানো নাকি নতুন করে অধ্যায় গবেষণা করতে হবে তার ওপর নির্ভরশীল।",
      },
      {
        title: "৩. কাস্টম গ্রাফিক্স",
        desc: "বিশেষায়িত বৈজ্ঞানিক ডায়াগ্রাম, ফাইন্যান্সিয়াল চার্ট বা ভেক্টর ইলাস্ট্রেশন।",
      },
      {
        title: "৪. ডেলিভারি সময়",
        desc: "স্বাভাবিক ৩–৪ কর্মদিবস বনাম জরুরি ২৪–৪৮ ঘণ্টা অগ্রাধিকার ডেলিভারি।",
      },
    ],
  },
  en: {
    packages: [
      {
        badge: "School & College",
        title: "Classroom Teaching Deck",
        price: "৳60",
        desc: "Ideal for primary and secondary school teachers and college lecturers.",
        features: [
          "NCTB textbook and chapter aligned",
          "Labeled biological and physics diagrams",
          "Interactive 3-question student quiz",
          "Clean Bangla or English typography",
          "Editable PPTX & ready-to-share PDF",
        ],
        cta: "Order Classroom Deck",
        href: "/order?category=education&purpose=Classroom+teaching",
        accent: "blue",
      },
      {
        badge: "University & Research",
        title: "Thesis & Academic Defense",
        price: "৳100",
        desc: "Engineered for thesis defenses, conference papers, and project vivas.",
        features: [
          "Literature review & methodology flowcharts",
          "Statistical data graphs & clean tables",
          "IEEE, APA, and Harvard citation formatting",
          "Speaker defense notes & key talking points",
          "Targeted revision support included",
        ],
        cta: "Order Thesis Deck",
        href: "/order?category=professional&purpose=Thesis+defense",
        accent: "purple",
        popular: true,
      },
      {
        badge: "Business & Corporate",
        title: "Investor Pitch & Strategy",
        price: "৳120",
        desc: "Crafted for founders raising capital, enterprise sales, and executive boards.",
        features: [
          "Investor pitch narrative from Problem to Ask",
          "Financial models & TAM/SAM/SOM market charts",
          "Modern minimal corporate aesthetic",
          "Confidential NDA assurance",
          "High-res vector icons and editable charts",
        ],
        cta: "Order Pitch Deck",
        href: "/order?category=business&purpose=Investor+pitch",
        accent: "indigo",
      },
    ],
    factors: [
      {
        title: "1. Slide Count",
        desc: "Base slide rate scales with total length. Volume discounts apply on decks over 30 slides.",
      },
      {
        title: "2. Research Depth",
        desc: "Whether we work from your prepared notes or synthesize full textbook chapters from scratch.",
      },
      {
        title: "3. Custom Graphics",
        desc: "Custom scientific diagrams, financial projection charts, or tailored vector illustrations.",
      },
      {
        title: "4. Delivery Urgency",
        desc: "Standard 3–4 business days turnaround vs expedited 24–48 hour priority rush.",
      },
    ],
  },
  ar: {
    packages: [
      {
        badge: "المدارس والكليات",
        title: "عرض تدريسي للصف",
        price: "৳60",
        desc: "مثالي لمعلمي المرحلتين الابتدائية والثانوية ومحاضري الكليات.",
        features: [
          "متوافق بدقة مع المنهج والفصول الدراسية",
          "رسوم توضيحية مسمّاة للعلوم والرياضيات",
          "اختبار تفاعلي قصير للطلاب في نهاية الدرس",
          "خطوط عربية وإنجليزية وبنغالية واضحة",
          "ملفات PPTX قابلة للتعديل وPDF جاهز للعرض",
        ],
        cta: "اطلب العرض الصفي",
        href: "/order?category=education&purpose=Classroom+teaching",
        accent: "blue",
      },
      {
        badge: "الجامعة والأبحاث",
        title: "مناقشة الرسائل والأبحاث",
        price: "৳100",
        desc: "مصمم لمناقشات الماجستير والدكتوراه والمؤتمرات ومشاريع التخرج.",
        features: [
          "مخططات مراجعة الأدبيات ومنهجية البحث",
          "رسوم بيانية إحصائية وجداول منظمة",
          "تنسيق التوثيق بنظام APA أو IEEE أو Harvard",
          "ملاحظات المتحدث ونقاط الدفاع الرئيسية",
          "دعم مخصص للتعديلات والمراجعة",
        ],
        cta: "اطلب عرض المناقشة",
        href: "/order?category=professional&purpose=Thesis+defense",
        accent: "purple",
        popular: true,
      },
      {
        badge: "الأعمال والشركات",
        title: "عرض المستثمرين والاستراتيجية",
        price: "৳120",
        desc: "موجّه لمؤسسي الشركات الناشئة وفرق المبيعات ومجالس الإدارة.",
        features: [
          "بناء سرد استثماري مقنع من المشكلة حتى التمويل",
          "نماذج مالية ومخططات حجم السوق TAM/SAM/SOM",
          "هوية بصرية مؤسسية عصرية وأنيقة",
          "ضمان السرية التامة واتفاقية عدم الإفصاح NDA",
          "أيقونات متجهة ومخططات قابلة للتعديل",
        ],
        cta: "اطلب عرض الأعمال",
        href: "/order?category=business&purpose=Investor+pitch",
        accent: "indigo",
      },
    ],
    factors: [
      {
        title: "١. عدد الشرائح",
        desc: "يُحتسب السعر وفق إجمالي عدد الشرائح مع خصومات للكميات التي تتجاوز ٣٠ شريحة.",
      },
      {
        title: "٢. عمق البحث",
        desc: "سواء كنا نعمل على ملاحظاتك الجاهزة أو نلخص فصولاً كاملة من المراجع.",
      },
      {
        title: "٣. الرسوم المخصصة",
        desc: "الرسوم العلمية المتخصصة أو المخططات المالية أو الرسوم المتجهة المبتكرة.",
      },
      {
        title: "٤. سرعة التسليم",
        desc: "التسليم القياسي خلال ٣–٤ أيام عمل مقابل التسليم العاجل خلال ٢٤–٤٨ ساعة.",
      },
    ],
  },
  ru: {
    packages: [
      {
        badge: "Школа и колледж",
        title: "Учебная презентация",
        price: "৳60",
        desc: "Оптимальный формат для школьных учителей и преподавателей колледжей.",
        features: [
          "Точное соответствие учебникам и главам",
          "Подписанные схемы по естественным наукам",
          "Интерактивный мини-квиз для класса",
          "Четкая типографика на выбранном языке",
          "Редактируемый PPTX и готовый PDF",
        ],
        cta: "Заказать учебный дек",
        href: "/order?category=education&purpose=Classroom+teaching",
        accent: "blue",
      },
      {
        badge: "Вуз и наука",
        title: "Защита диплома и диссертации",
        price: "৳100",
        desc: "Создано для дипломных защит, конференций и научных докладов.",
        features: [
          "Блок-схемы методологии и обзора литературы",
          "Статистические графики и сводные таблицы",
          "Оформление ссылок по IEEE, APA, Harvard",
          "Тезисы докладчика к каждому слайду",
          "Поддержка правок до финальной защиты",
        ],
        cta: "Заказать научный дек",
        href: "/order?category=professional&purpose=Thesis+defense",
        accent: "purple",
        popular: true,
      },
      {
        badge: "Бизнес и корпорации",
        title: "Питч-дек и стратегия",
        price: "৳120",
        desc: "Для стартапов на раунде инвестиций, корпоративных продаж и советов директоров.",
        features: [
          "Инвесторская структура от проблемы до запроса",
          "Финансовые модели и графики TAM/SAM/SOM",
          "Современный минималистичный бизнес-стиль",
          "Строгая конфиденциальность и NDA",
          "Векторная графика и редактируемые диаграммы",
        ],
        cta: "Заказать питч-дек",
        href: "/order?category=business&purpose=Investor+pitch",
        accent: "indigo",
      },
    ],
    factors: [
      {
        title: "1. Число слайдов",
        desc: "Базовая ставка зависит от объема. При заказе свыше 30 слайдов действуют скидки.",
      },
      {
        title: "2. Глубина проработки",
        desc: "Работа по вашим готовым заметкам или полное исследование глав с нуля.",
      },
      {
        title: "3. Сложная графика",
        desc: "Авторские научные схемы, финансовые графики и векторные иллюстрации.",
      },
      {
        title: "4. Срочность",
        desc: "Стандартный срок 3–4 рабочих дня или ускоренная подготовка за 24–48 часов.",
      },
    ],
  },
  ja: {
    packages: [
      {
        badge: "学校・高校",
        title: "授業用ティーチングデック",
        price: "৳60",
        desc: "小・中・高校の先生や予備校・カレッジ講師の授業に最適。",
        features: [
          "教科書・単元に完全準拠した構成",
          "理科・数学の分かりやすいラベル付き図解",
          "授業末の3問インタラクティブクイズ付き",
          "見やすい日本語・英語・ベンガル語組版",
          "編集可能なPPTXとすぐ使えるPDF納品",
        ],
        cta: "授業用デックを依頼",
        href: "/order?category=education&purpose=Classroom+teaching",
        accent: "blue",
      },
      {
        badge: "大学・研究",
        title: "論文審査・学会発表デック",
        price: "৳100",
        desc: "卒業論文・修士論文審査、国際学会、ゼミ発表向けに設計。",
        features: [
          "先行研究整理と研究手法フローチャート",
          "統計グラフ・分析チャート・比較表",
          "IEEE / APA / Harvard 形式の引用整形",
          "発表用スピーカーノートと要点メモ",
          "細かな修正サポート込み",
        ],
        cta: "論文発表デックを依頼",
        href: "/order?category=professional&purpose=Thesis+defense",
        accent: "purple",
        popular: true,
      },
      {
        badge: "ビジネス・法人",
        title: "投資家ピッチ＆事業戦略",
        price: "৳120",
        desc: "資金調達を目指す起業家、法人営業、経営会議向け。",
        features: [
          "課題提起から調達額まで一貫したピッチ構成",
          "財務モデルとTAM/SAM/SOM市場グラフ",
          "洗練されたミニマル・コーポレートデザイン",
          "秘密保持契約（NDA）対応で安心",
          "高解像度ベクターアイコンと編集可能グラフ",
        ],
        cta: "ピッチデックを依頼",
        href: "/order?category=business&purpose=Investor+pitch",
        accent: "indigo",
      },
    ],
    factors: [
      {
        title: "1. スライド枚数",
        desc: "基本単価×枚数で算出。30枚以上の大型案件にはボリューム割引を適用します。",
      },
      {
        title: "2. リサーチの深さ",
        desc: "完成メモからのデザイン制作か、教科書・文献調査からの構成作成かで変動します。",
      },
      {
        title: "3. カスタム図解",
        desc: "専門的な科学図解、財務モデルグラフ、オリジナルベクターイラストの有無。",
      },
      {
        title: "4. 希望納期",
        desc: "標準3〜4営業日と、24〜48時間の特急優先仕上げから選択できます。",
      },
    ],
  },
  zh: {
    packages: [
      {
        badge: "中小学与高中",
        title: "课堂教学演示包",
        price: "৳60",
        desc: "专为中小学教师及高中讲师日常授课与公开课打造。",
        features: [
          "严格对照教材章节与教学目标",
          "配备清晰标注的科学原理示意图",
          "附带 3 道随堂互动巩固测验题",
          "清晰舒适的多语言排版体验",
          "交付可编辑 PPTX 与高清 PDF",
        ],
        cta: "定制课堂课件",
        href: "/order?category=education&purpose=Classroom+teaching",
        accent: "blue",
      },
      {
        badge: "高校与科研",
        title: "论文答辩与学术汇报",
        price: "৳100",
        desc: "面向毕业论文答辩、国际学术会议及科研课题结题汇报。",
        features: [
          "文献综述结构与研究方法流程图",
          "统计数据分析图表与规范三线表",
          "支持 IEEE、APA、Harvard 规范引文",
          "附带答辩演讲备注与核心要点提示",
          "包含针对性修改完善支持",
        ],
        cta: "定制答辩演示",
        href: "/order?category=professional&purpose=Thesis+defense",
        accent: "purple",
        popular: true,
      },
      {
        badge: "商业与企业",
        title: "投资人路演与商业战略",
        price: "৳120",
        desc: "助力创业者融资路演、企业大客户提案及董事会汇报。",
        features: [
          "从痛点到融资诉求的完整路演叙事",
          "财务预测模型与 TAM/SAM/SOM 市场图表",
          "现代极简高端商务视觉美学",
          "签署保密协议（NDA）严保商业机密",
          "高清矢量图标与可编辑数据图表",
        ],
        cta: "定制商业路演",
        href: "/order?category=business&purpose=Investor+pitch",
        accent: "indigo",
      },
    ],
    factors: [
      {
        title: "1. 幻灯片页数",
        desc: "按总页数线性计费，超过 30 页的完整文稿享受批量阶梯折扣。",
      },
      {
        title: "2. 调研深度",
        desc: "取决于基于您现有的完整笔记排版，还是从零梳理整章教材与文献。",
      },
      {
        title: "3. 定制图表",
        desc: "是否需要定制生物/物理专业图解、财务模型图表或原创矢量插画。",
      },
      {
        title: "4. 交付时效",
        desc: "标准 3–4 个工作日交付，亦可选 24–48 小时加急优先通道。",
      },
    ],
  },
};

export const wizardOptionsByLang: Record<
  LanguageCode,
  {
    designStyles: Record<string, string>;
    purposes: Record<string, string>;
    features: Record<string, string>;
    orderLanguages: Record<string, string>;
  }
> = {
  bn: {
    designStyles: {
      "Modern Educational": "আধুনিক শিক্ষামূলক",
      "Academic & Research": "অ্যাকাডেমিক ও গবেষণা",
      "Minimal Corporate": "মিনিমাল কর্পোরেট",
      "Islamic Academic": "ইসলামিক অ্যাকাডেমিক",
      "Technology & Engineering": "প্রযুক্তি ও প্রকৌশল",
      "Infographic Storytelling": "ইনফোগ্রাফিক স্টোরিটেলিং",
      "Children & Pre-Primary": "শিশু ও প্রাক-প্রাথমিক",
      "Medical & Health": "মেডিকেল ও স্বাস্থ্য",
      "Custom Style": "কাস্টম স্টাইল",
    },
    purposes: {
      "Classroom teaching": "শ্রেণিকক্ষে পাঠদান",
      "Student assignment": "শিক্ষার্থীর অ্যাসাইনমেন্ট",
      "Seminar / Workshop": "সেমিনার / ওয়ার্কশপ",
      "Thesis defense": "থিসিস ডিফেন্স",
      "Project defense": "প্রজেক্ট ডিফেন্স",
      "Investor pitch": "ইনভেস্টর পিচ",
      "Business proposal": "বিজনেস প্রপোজাল",
      "Corporate meeting": "কর্পোরেট মিটিং",
      "Conference paper": "কনফারেন্স পেপার",
      "Training deck": "ট্রেনিং ডেক",
      "Public event": "পাবলিক ইভেন্ট",
      Other: "অন্যান্য",
    },
    features: {
      Diagrams: "ডায়াগ্রাম ও চিত্র",
      Charts: "চার্ট ও গ্রাফ",
      Tables: "তথ্য সারণি (টেবিল)",
      Infographics: "ইনফোগ্রাফিক",
      References: "রেফারেন্স তালিকা",
      Citations: "সাইটেশন",
      "Speaker notes": "স্পিকার নোটস",
      "Teacher notes": "শিক্ষক নির্দেশিকা",
      Animations: "স্মার্ট অ্যানিমেশন",
      Quiz: "কুইজ স্লাইড",
      "Interactive Questions": "প্রশ্নোত্তর পর্ব",
      Summary: "সারসংক্ষেপ স্লাইড",
    },
    orderLanguages: {
      Bangla: "বাংলা",
      English: "ইংরেজি",
      Arabic: "আরবি (العربية)",
      "Bangla & English": "বাংলা ও ইংরেজি",
      Russian: "রুশ (Русский)",
      Japanese: "জাপানি (日本語)",
      Chinese: "চীনা (中文)",
      Urdu: "উর্দু (اردو)",
    },
  },
  en: {
    designStyles: {
      "Modern Educational": "Modern Educational",
      "Academic & Research": "Academic & Research",
      "Minimal Corporate": "Minimal Corporate",
      "Islamic Academic": "Islamic Academic",
      "Technology & Engineering": "Technology & Engineering",
      "Infographic Storytelling": "Infographic Storytelling",
      "Children & Pre-Primary": "Children & Pre-Primary",
      "Medical & Health": "Medical & Health",
      "Custom Style": "Custom Style",
    },
    purposes: {
      "Classroom teaching": "Classroom teaching",
      "Student assignment": "Student assignment",
      "Seminar / Workshop": "Seminar / Workshop",
      "Thesis defense": "Thesis defense",
      "Project defense": "Project defense",
      "Investor pitch": "Investor pitch",
      "Business proposal": "Business proposal",
      "Corporate meeting": "Corporate meeting",
      "Conference paper": "Conference paper",
      "Training deck": "Training deck",
      "Public event": "Public event",
      Other: "Other",
    },
    features: {
      Diagrams: "Diagrams",
      Charts: "Charts",
      Tables: "Tables",
      Infographics: "Infographics",
      References: "References",
      Citations: "Citations",
      "Speaker notes": "Speaker notes",
      "Teacher notes": "Teacher notes",
      Animations: "Animations",
      Quiz: "Quiz",
      "Interactive Questions": "Interactive Questions",
      Summary: "Summary",
    },
    orderLanguages: {
      Bangla: "Bangla (বাংলা)",
      English: "English",
      Arabic: "Arabic (العربية)",
      "Bangla & English": "Bangla & English",
      Russian: "Russian (Русский)",
      Japanese: "Japanese (日本語)",
      Chinese: "Chinese (中文)",
      Urdu: "Urdu (اردو)",
    },
  },
  ar: {
    designStyles: {
      "Modern Educational": "تعليمي عصري",
      "Academic & Research": "أكاديمي وبحثي",
      "Minimal Corporate": "مؤسسي أنيق",
      "Islamic Academic": "إسلامي أكاديمي",
      "Technology & Engineering": "تقني وهندسي",
      "Infographic Storytelling": "إنفوجرافيك قصصي",
      "Children & Pre-Primary": "أطفال وتمهيدي",
      "Medical & Health": "طبي وصحي",
      "Custom Style": "نمط مخصص",
    },
    purposes: {
      "Classroom teaching": "تدريس صفي",
      "Student assignment": "واجب طلابي",
      "Seminar / Workshop": "ندوة / ورشة عمل",
      "Thesis defense": "مناقشة رسالة علمية",
      "Project defense": "مناقشة مشروع تخرج",
      "Investor pitch": "عرض للمستثمرين",
      "Business proposal": "عرض تجاري",
      "Corporate meeting": "اجتماع شركات",
      "Conference paper": "ورقة مؤتمر",
      "Training deck": "حقيبة تدريبية",
      "Public event": "فعالية عامة",
      Other: "أخرى",
    },
    features: {
      Diagrams: "رسوم توضيحية",
      Charts: "مخططات بيانية",
      Tables: "جداول منظمة",
      Infographics: "إنفوجرافيك",
      References: "قائمة المراجع",
      Citations: "التوثيق العلمي",
      "Speaker notes": "ملاحظات المتحدث",
      "Teacher notes": "ملاحظات المعلم",
      Animations: "حركات سلسة",
      Quiz: "اختبار قصير",
      "Interactive Questions": "أسئلة تفاعلية",
      Summary: "ملخص ختامي",
    },
    orderLanguages: {
      Bangla: "البنغالية (বাংলা)",
      English: "الإنجليزية",
      Arabic: "العربية",
      "Bangla & English": "بنغالي وإنجليزي",
      Russian: "الروسية",
      Japanese: "اليابانية",
      Chinese: "الصينية",
      Urdu: "الأردية",
    },
  },
  ru: {
    designStyles: {
      "Modern Educational": "Современный учебный",
      "Academic & Research": "Академический и научный",
      "Minimal Corporate": "Минимализм для бизнеса",
      "Islamic Academic": "Исламский академический",
      "Technology & Engineering": "Технологии и инженерия",
      "Infographic Storytelling": "Инфографика и сторителлинг",
      "Children & Pre-Primary": "Детский и дошкольный",
      "Medical & Health": "Медицина и здоровье",
      "Custom Style": "Индивидуальный стиль",
    },
    purposes: {
      "Classroom teaching": "Школьный урок",
      "Student assignment": "Учебное задание",
      "Seminar / Workshop": "Семинар / Воркшоп",
      "Thesis defense": "Защита диссертации",
      "Project defense": "Защита проекта",
      "Investor pitch": "Питч для инвесторов",
      "Business proposal": "Коммерческое предложение",
      "Corporate meeting": "Деловая встреча",
      "Conference paper": "Доклад на конференции",
      "Training deck": "Обучающий курс",
      "Public event": "Публичное выступление",
      Other: "Другое",
    },
    features: {
      Diagrams: "Схемы и диаграммы",
      Charts: "Графики",
      Tables: "Таблицы",
      Infographics: "Инфографика",
      References: "Список литературы",
      Citations: "Цитирование",
      "Speaker notes": "Заметки спикера",
      "Teacher notes": "Заметки учителя",
      Animations: "Анимации",
      Quiz: "Квиз",
      "Interactive Questions": "Вопросы аудитории",
      Summary: "Итоговое резюме",
    },
    orderLanguages: {
      Bangla: "Бенгальский (বাংলা)",
      English: "Английский",
      Arabic: "Арабский (العربية)",
      "Bangla & English": "Бенгальский и английский",
      Russian: "Русский",
      Japanese: "Японский (日本語)",
      Chinese: "Китайский (中文)",
      Urdu: "Урду (اردو)",
    },
  },
  ja: {
    designStyles: {
      "Modern Educational": "モダン教育スタイル",
      "Academic & Research": "学術・研究スタイル",
      "Minimal Corporate": "ミニマル企業スタイル",
      "Islamic Academic": "イスラム学術スタイル",
      "Technology & Engineering": "テクノロジー・工学",
      "Infographic Storytelling": "インフォグラフィック",
      "Children & Pre-Primary": "キッズ・幼児向け",
      "Medical & Health": "医療・ヘルスケア",
      "Custom Style": "カスタムスタイル",
    },
    purposes: {
      "Classroom teaching": "学校授業",
      "Student assignment": "課題・レポート",
      "Seminar / Workshop": "セミナー・ワークショップ",
      "Thesis defense": "論文審査",
      "Project defense": "プロジェクト発表",
      "Investor pitch": "投資家ピッチ",
      "Business proposal": "ビジネス提案書",
      "Corporate meeting": "社内会議",
      "Conference paper": "学会発表",
      "Training deck": "研修資料",
      "Public event": "公開イベント",
      Other: "その他",
    },
    features: {
      Diagrams: "図解・ダイアグラム",
      Charts: "グラフ・チャート",
      Tables: "比較表・テーブル",
      Infographics: "インフォグラフィック",
      References: "参考文献一覧",
      Citations: "引用表記",
      "Speaker notes": "発表者ノート",
      "Teacher notes": "指導案メモ",
      Animations: "アニメーション",
      Quiz: "確認クイズ",
      "Interactive Questions": "ディスカッション質問",
      Summary: "まとめスライド",
    },
    orderLanguages: {
      Bangla: "ベンガル語 (বাংলা)",
      English: "英語",
      Arabic: "アラビア語 (العربية)",
      "Bangla & English": "ベンガル語＆英語",
      Russian: "ロシア語",
      Japanese: "日本語",
      Chinese: "中国語 (中文)",
      Urdu: "ウルドゥー語",
    },
  },
  zh: {
    designStyles: {
      "Modern Educational": "现代教学风格",
      "Academic & Research": "严谨学术科研",
      "Minimal Corporate": "极简高端商务",
      "Islamic Academic": "伊斯兰学术风格",
      "Technology & Engineering": "科技与工程",
      "Infographic Storytelling": "信息图表叙事",
      "Children & Pre-Primary": "少儿与启蒙",
      "Medical & Health": "医学与健康",
      "Custom Style": "自定义风格",
    },
    purposes: {
      "Classroom teaching": "课堂授课",
      "Student assignment": "课程作业",
      "Seminar / Workshop": "研讨会 / 工作坊",
      "Thesis defense": "论文答辩",
      "Project defense": "项目评审",
      "Investor pitch": "融资路演",
      "Business proposal": "商业提案",
      "Corporate meeting": "企业会议",
      "Conference paper": "学术会议",
      "Training deck": "培训课件",
      "Public event": "公开演讲",
      Other: "其他",
    },
    features: {
      Diagrams: "结构图解",
      Charts: "数据图表",
      Tables: "对比表格",
      Infographics: "信息图表",
      References: "参考文献",
      Citations: "规范引文",
      "Speaker notes": "演讲者备注",
      "Teacher notes": "教师教案备注",
      Animations: "流畅动画",
      Quiz: "随堂测验",
      "Interactive Questions": "互动提问",
      Summary: "总结回顾",
    },
    orderLanguages: {
      Bangla: "孟加拉语 (বাংলা)",
      English: "英语",
      Arabic: "阿拉伯语 (العربية)",
      "Bangla & English": "孟加拉语与英语双语",
      Russian: "俄语 (Русский)",
      Japanese: "日语 (日本語)",
      Chinese: "中文",
      Urdu: "乌尔都语 (اردو)",
    },
  },
};
