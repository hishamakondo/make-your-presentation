export type LanguageCode = "bn" | "en" | "ar" | "ru" | "ja" | "zh";

export const LANGUAGE_CODES: readonly LanguageCode[] = ["bn", "en", "ar", "ru", "ja", "zh"] as const;

export interface Translations {
  siteName: string;
  tagline: string;
  secondaryTagline: string;
  heroDescription: string;
  heroBrandBadge: string;
  heroBadgeFormat: string;
  heroBadgeAccuracy: string;
  heroBadgeRevision: string;
  heroSlideOf: string;
  heroSampleOptionsAria: string;
  ctaCreate: string;
  ctaTellUs: string;
  ctaTalkToUs: string;
  ctaWhatsApp: string;
  searchPlaceholder: string;
  searchAria: string;
  searchSuggestions: string;
  searchResultsHeading: string;
  searchCreateBtn: string;
  searchTagScience: string;
  searchTagMath: string;
  searchTagHadith: string;
  searchTagPitchDeck: string;
  noResults: string;
  cantFind: string;
  cantFindDesc: string;
  requestCustom: string;

  // Navigation & Breadcrumbs
  breadcrumbHome: string;
  navEducation: string;
  navBusiness: string;
  navProfessional: string;
  navCustom: string;
  navHowItWorks: string;
  navPricing: string;
  navAbout: string;
  navContact: string;
  navDashboard: string;
  navAdmin: string;
  navLogin: string;
  navRegister: string;
  navLogout: string;
  languageLabel: string;

  // Categories
  catEducationTitle: string;
  catEducationDesc: string;
  catBusinessTitle: string;
  catBusinessDesc: string;
  catProfessionalTitle: string;
  catProfessionalDesc: string;
  catCustomTitle: string;
  catCustomDesc: string;
  viewAll: string;
  browseLabel: string;
  businessSubtitle: string;
  businessTag1: string;
  businessTag2: string;
  businessTag3: string;
  businessTag4: string;
  viewAllBusiness: string;
  professionalSubtitle: string;
  professionalTag1: string;
  professionalTag2: string;
  professionalTag3: string;
  professionalTag4: string;
  viewAllProfessional: string;

  // Education Levels
  levelPrePrimary: string;
  levelPrimary: string;
  levelSecondary: string;
  levelCollege: string;
  levelUniversity: string;
  levelTechnical: string;
  levelMadrasa: string;
  levelAlia: string;
  levelQawmi: string;

  // How It Works
  howItWorksBadge: string;
  howItWorksTitle: string;
  howItWorks4Title: string;
  howItWorksStep1: string;
  howItWorksStep1Desc: string;
  howItWorksStep2: string;
  howItWorksStep2Desc: string;
  howItWorksStep3: string;
  howItWorksStep3Desc: string;
  howItWorksStep4: string;
  howItWorksStep4Desc: string;
  howItWorksStep5: string;
  howItWorksStep5Desc: string;
  howStep1Short: string;
  howStep1ShortDesc: string;
  howStep2Short: string;
  howStep2ShortDesc: string;
  howStep3Short: string;
  howStep3ShortDesc: string;
  howStep4Short: string;
  howStep4ShortDesc: string;

  teachersTitle: string;
  teachersSubtitle: string;
  teachersCta: string;

  studentsTitle: string;
  studentsSubtitle: string;
  studentsCta: string;

  businessTitle: string;
  businessSubtitleBanner: string;
  businessCta: string;

  // Why Choose Us
  whyBadge: string;
  whyChooseUsTitle: string;
  whyCard1Title: string;
  whyCard1Desc: string;
  whyCard2Title: string;
  whyCard2Desc: string;
  whyCard3Title: string;
  whyCard3Desc: string;
  whyCard4Title: string;
  whyCard4Desc: string;

  // FAQ
  faqBadge: string;
  faqTitle: string;
  faqViewAll: string;

  // Final CTA
  finalCtaTitle: string;
  finalCtaDesc: string;

  // Footer
  footerTagline: string;
  footerDesc: string;
  footerPhoneLabel: string;
  footerEmailLabel: string;
  footerFacebookLabel: string;
  footerSupportTitle: string;
  footerEduPrimary: string;
  footerEduSecondary: string;
  footerEduCollege: string;
  footerEduUniversity: string;
  footerEduMadrasa: string;
  footerEduTechnical: string;
  footerBizPitch: string;
  footerBizPlan: string;
  footerBizMarketing: string;
  footerBizProfile: string;
  footerBizSales: string;
  footerBizFinancial: string;
  footerLinkFaq: string;
  footerLinkPrivacy: string;
  footerLinkTerms: string;
  footerLinkRefund: string;
  footerRights: string;
  footerMarketBd: string;
  footerWorldwide: string;
  footerAdminPortal: string;

  // Order Wizard & Order Pages
  orderPageBadge: string;
  orderTitle: string;
  orderPageDesc: string;
  customPageBadge: string;
  customPageTitle: string;
  customPageDesc: string;
  wizardPathA: string;
  wizardPathB: string;
  wizardStepCounter: string;
  wizardStep0Browse: string;
  wizardStep0Freeform: string;
  wizardStep1Title: string;
  wizardStep2Title: string;
  wizardStep3Title: string;
  wizardStep4Title: string;
  wizardStep5Title: string;
  wizardFreeformHeading: string;
  wizardFreeformHint: string;
  wizardTopicTitleLabel: string;
  wizardTopicTitlePlaceholder: string;
  wizardIncludeLabel: string;
  wizardIncludePlaceholder: string;
  wizardSelectCategoryLabel: string;
  wizardEducationLevelLabel: string;
  wizardClassGradeLabel: string;
  wizardClassGradePlaceholder: string;
  wizardSubjectLabel: string;
  wizardSubjectPlaceholder: string;
  wizardChapterTopicLabel: string;
  wizardChapterTopicPlaceholder: string;
  wizardRecommendedHeading: string;
  wizardPkgClassroom: string;
  wizardPkgClassroomDesc: string;
  wizardPkgAcademic: string;
  wizardPkgAcademicDesc: string;
  wizardPkgWorkshop: string;
  wizardPkgWorkshopDesc: string;
  wizardSlidesWord: string;
  wizardCustomLabel: string;
  wizardCustomSlidesPlaceholder: string;
  wizardPresentationLangLabel: string;
  wizardDesignStyleLabel: string;
  wizardPurposeLabel: string;
  wizardRequirementsHeading: string;
  wizardRequirementsHint: string;
  wizardRequirementsPlaceholder: string;
  wizardUploadHeading: string;
  wizardUploadHint: string;
  wizardUploadDropzone: string;
  wizardFeaturesHeading: string;
  wizardUrgencyHeading: string;
  wizardUrgencyStandard: string;
  wizardUrgencyStandardTime: string;
  wizardUrgencyStandardRate: string;
  wizardUrgencyUrgent: string;
  wizardUrgencyUrgentTime: string;
  wizardUrgencyUrgentRate: string;
  wizardUrgencyCustom: string;
  wizardUrgencyCustomTime: string;
  wizardUrgencyCustomRate: string;
  wizardContactHeading: string;
  wizardFullNameLabel: string;
  wizardFullNamePlaceholder: string;
  wizardPhoneLabel: string;
  wizardWhatsAppLabel: string;
  wizardEmailLabel: string;
  wizardReviewTopic: string;
  wizardReviewCategory: string;
  wizardReviewSlidesLang: string;
  wizardReviewStyle: string;
  wizardReviewUrgency: string;
  wizardReviewCustomer: string;
  wizardReviewFeatures: string;
  wizardEstimatedQuote: string;
  wizardQuoteBase: string;
  wizardQuoteAddons: string;
  wizardQuoteNote: string;
  wizardSubmitting: string;
  wizardErrFreeform: string;
  wizardErrTopic: string;
  wizardErrName: string;
  wizardErrPhone: string;
  wizardConfirmWhatsApp: string;
  wizardGoDashboard: string;
  wizardStatusReceived: string;

  stepCategory: string;
  stepContext: string;
  stepSubject: string;
  stepTopic: string;
  stepPurpose: string;
  stepSlides: string;
  stepLanguage: string;
  stepDesign: string;
  stepRequirements: string;
  stepReferences: string;
  stepFeatures: string;
  stepContact: string;
  stepReview: string;

  btnNext: string;
  btnBack: string;
  btnSubmitOrder: string;
  orderReceivedTitle: string;
  orderReceivedDesc: string;
  yourOrderId: string;
  viewOrder: string;
  orderSummary: string;

  // Pricing Page
  pricingBadge: string;
  pricingTitle: string;
  pricingSubtitle: string;
  pricingMostPopular: string;
  pricingStartingFrom: string;
  pricingPerSlide: string;
  pricingFactorsTitle: string;
  pricingFactorsSubtitle: string;
  pricingBulkText: string;
  pricingBulkCta: string;

  // How It Works Page
  hiwPageBadge: string;
  hiwPageTitle: string;
  hiwPageSubtitle: string;
  hiwPageCtaTitle: string;
  hiwPageCtaDesc: string;

  // Directory Pages (Education / Business / Professional)
  eduPageBadge: string;
  eduPageTitle: string;
  eduPageDesc: string;
  eduActiveSystems: string;
  eduBrowseSubjects: string;
  eduOrderDeck: string;
  eduStagesSuffix: string;
  eduMultipleDisciplines: string;
  eduMoreStages: string;
  eduCantFindHeading: string;
  eduCantFindSub: string;

  bizPageBadge: string;
  bizPageTitle: string;
  bizPageDesc: string;
  bizExecutiveTag: string;
  bizOrderPrefix: string;
  bizNdaBadge: string;
  bizNdaTitle: string;
  bizNdaDesc: string;
  bizNdaCta: string;

  proPageBadge: string;
  proPageTitle: string;
  proPageDesc: string;
  proOrderPrefix: string;
  proIntegrityBadge: string;
  proIntegrityTitle: string;
  proIntegrityDesc: string;

  // Contact & About Pages
  contactBadge: string;
  contactTitle: string;
  contactDesc: string;
  contactFastest: string;
  contactWhatsappTitle: string;
  contactWhatsappDesc: string;
  contactDirectCall: string;
  contactDirectCallDesc: string;
  contactOfficialEmail: string;
  contactOfficialEmailDesc: string;
  contactOfficialPage: string;
  contactFacebookDesc: string;
  contactFormTitle: string;
  contactFormSubtitle: string;
  contactSentTitle: string;
  contactSentDesc: string;
  contactSendAnother: string;
  contactSubjectLabel: string;
  contactMessageLabel: string;
  contactSendBtn: string;

  aboutBadge: string;
  aboutTitle: string;
  aboutHeading: string;
  aboutP1: string;
  aboutP2: string;
  aboutPillar1Title: string;
  aboutPillar1Desc: string;
  aboutPillar2Title: string;
  aboutPillar2Desc: string;
  aboutPillar3Title: string;
  aboutPillar3Desc: string;
  aboutWhoTitle: string;
  aboutWhoDesc: string;

  // Dashboard & Admin
  overview: string;
  activeOrders: string;
  completedOrders: string;
  pendingPayments: string;
  revisionRequests: string;
  status: string;
  deadline: string;
  price: string;
  actions: string;
}

export const translations: Record<LanguageCode, Translations> = {
  bn: {
    siteName: "Make Your Presentation",
    tagline: "আপনার বিষয়। আমাদের প্রেজেন্টেশন।",
    secondaryTagline: "উন্নত প্রেজেন্টেশন তৈরি করুন। সহজে পড়ান। আত্মবিশ্বাসের সাথে উপস্থাপন করুন।",
    heroDescription: "স্কুল-কলেজের ক্লাস, বিশ্ববিদ্যালয়ের গবেষণা থেকে ব্যবসার পিচ ডেক — যেকোনো বিষয়ের আকর্ষণীয় ও মানসম্মত প্রেজেন্টেশন স্লাইড।",
    heroBrandBadge: "Make Your Presentation • MYP",
    heroBadgeFormat: "PPTX ও PDF ফরম্যাট",
    heroBadgeAccuracy: "সিলেবাস নির্ভুল",
    heroBadgeRevision: "ফ্রি রিভিশন সুবিধা",
    heroSlideOf: "স্লাইড {current} / {total}",
    heroSampleOptionsAria: "নমুনা স্লাইডের তালিকা",
    ctaCreate: "অর্ডার করুন",
    ctaTellUs: "কাস্টম রিকোয়েস্ট",
    ctaTalkToUs: "কথা বলুন",
    ctaWhatsApp: "হোয়াটসঅ্যাপ",
    searchPlaceholder: "কী বিষয়ের প্রেজেন্টেশন খুঁজছেন?",
    searchAria: "খুঁজুন",
    searchSuggestions: "জনপ্রিয় টপিক",
    searchResultsHeading: "সংশ্লিষ্ট প্রেজেন্টেশন টপিক ও কোর্স",
    searchCreateBtn: "তৈরি করুন",
    searchTagScience: "বিজ্ঞান",
    searchTagMath: "গণিত",
    searchTagHadith: "হাদিস",
    searchTagPitchDeck: "পিচ ডেক",
    noResults: "কোনো ফলাফল পাওয়া যায়নি",
    cantFind: "কাঙ্ক্ষিত বিষয়টি পাচ্ছেন না?",
    cantFindDesc: "আমাদের জানান, আমাদের টিম আপনার বিষয় অনুযায়ী স্লাইড তৈরি করবে।",
    requestCustom: "কাস্টম প্রেজেন্টেশন চান",

    breadcrumbHome: "হোম",
    navEducation: "শিক্ষা",
    navBusiness: "ব্যবসা",
    navProfessional: "প্রফেশনাল",
    navCustom: "কাস্টম",
    navHowItWorks: "পদ্ধতি",
    navPricing: "মূল্যতালিকা",
    navAbout: "আমাদের সম্পর্কে",
    navContact: "যোগাযোগ",
    navDashboard: "ড্যাশবোর্ড",
    navAdmin: "অ্যাডমিন",
    navLogin: "লগইন",
    navRegister: "রেজিস্টার",
    navLogout: "লগআউট",
    languageLabel: "ভাষা নির্বাচন করুন",

    catEducationTitle: "শিক্ষা ক্যাটাগরি",
    catEducationDesc: "স্কুল, কলেজ, বিশ্ববিদ্যালয় ও মাদ্রাসার পাঠ্যক্রম অনুযায়ী স্লাইড।",
    catBusinessTitle: "ব্যবসা ও স্টার্টআপ",
    catBusinessDesc: "পিচ ডেক, বিজনেস প্ল্যান ও মার্কেটিং প্রেজেন্টেশন।",
    catProfessionalTitle: "প্রফেশনাল ও গবেষক",
    catProfessionalDesc: "থিসিস ডিফেন্স, সেমিনার ও ট্রেনিং স্লাইড।",
    catCustomTitle: "কাস্টম রিকোয়েস্ট",
    catCustomDesc: "যেকোনো নির্দিষ্ট বিষয়ের বিশেষায়িত প্রেজেন্টেশন।",
    viewAll: "সবগুলো দেখুন",
    browseLabel: "ব্রাউজ করুন",
    businessSubtitle: "পিচ ডেক, বিজনেস প্ল্যান ও স্ট্র্যাটেজি",
    businessTag1: "পিচ ডেক",
    businessTag2: "বিজনেস প্ল্যান",
    businessTag3: "মার্কেটিং",
    businessTag4: "কোম্পানি প্রোফাইল",
    viewAllBusiness: "সব বিজনেস সার্ভিস দেখুন",
    professionalSubtitle: "থিসিস ডিফেন্স, সেমিনার ও ট্রেনিং",
    professionalTag1: "থিসিস ডিফেন্স",
    professionalTag2: "অ্যাকাডেমিক পেপার",
    professionalTag3: "ট্রেনিং ডেক",
    professionalTag4: "কনফারেন্স",
    viewAllProfessional: "সব প্রফেশনাল সার্ভিস দেখুন",

    levelPrePrimary: "প্রাক-প্রাথমিক / নার্সারি",
    levelPrimary: "প্রাথমিক (১ম - ৫ম শ্রেণি)",
    levelSecondary: "মাধ্যমিক (৬ষ্ঠ - ১০ম শ্রেণি)",
    levelCollege: "উচ্চ মাধ্যমিক / কলেজ (১১শ - ১২শ)",
    levelUniversity: "বিশ্ববিদ্যালয় ও উচ্চশিক্ষা",
    levelTechnical: "কারিগরি ও ভোকেশনাল",
    levelMadrasa: "মাদ্রাসা শিক্ষা",
    levelAlia: "আলিয়া মাদ্রাসা (ইবতেদায়ী - কামিল)",
    levelQawmi: "কওমি মাদ্রাসা (নূরানী - তাখাসসুস)",

    howItWorksBadge: "কাজের পদ্ধতি",
    howItWorksTitle: "সহজ ৫ ধাপে আপনার প্রেজেন্টেশন",
    howItWorks4Title: "সহজ ৪ ধাপে আপনার প্রেজেন্টেশন",
    howItWorksStep1: "০১. নির্বাচন",
    howItWorksStep1Desc: "লেভেল বা বিষয় বেছে নিন।",
    howItWorksStep2: "০২. বিবরণ",
    howItWorksStep2Desc: "স্লাইড সংখ্যা ও রেফারেন্স দিন।",
    howItWorksStep3: "০৩. ডিজাইন",
    howItWorksStep3Desc: "অভিজ্ঞ টিম স্লাইড তৈরি করবে।",
    howItWorksStep4: "০৪. রিভিউ",
    howItWorksStep4Desc: "প্রিভিউ দেখে সংশোধন জানান।",
    howItWorksStep5: "০৫. ডেলিভারি",
    howItWorksStep5Desc: "PPTX ও PDF ফাইল বুঝে নিন।",
    howStep1Short: "বিষয় নির্বাচন",
    howStep1ShortDesc: "টপিক, শ্রেণি বা অধ্যায় বেছে নিন",
    howStep2Short: "তথ্য প্রদান",
    howStep2ShortDesc: "স্লাইড সংখ্যা ও রেফারেন্স দিন",
    howStep3Short: "ডিজাইন ও প্রিভিউ",
    howStep3ShortDesc: "স্লাইড তৈরি ও ফ্রি রিভিশন",
    howStep4Short: "ফাইল গ্রহণ",
    howStep4ShortDesc: "এডিটেবল PPTX ও PDF বুঝে নিন",

    teachersTitle: "শিক্ষকদের পাঠদান হোক আরও প্রাণবন্ত",
    teachersSubtitle: "লেকচার স্লাইড, ডায়াগ্রাম ও কুইজ উপাদান।",
    teachersCta: "অর্ডার করুন",

    studentsTitle: "আত্মবিশ্বাসের সাথে প্রেজেন্ট করুন",
    studentsSubtitle: "অ্যাসাইনমেন্ট ও থিসিস ডিফেন্স স্লাইড।",
    studentsCta: "অর্ডার করুন",

    businessTitle: "ব্যবসাকে দিন শক্তিশালী রূপ",
    businessSubtitleBanner: "পিচ ডেক, বিজনেস প্ল্যান ও স্ট্র্যাটেজি।",
    businessCta: "অর্ডার করুন",

    whyBadge: "সুবিধাসমূহ",
    whyChooseUsTitle: "কেন MYP প্রেজেন্টেশন?",
    whyCard1Title: "নির্ভুল কন্টেন্ট",
    whyCard1Desc: "পাঠ্যক্রম ও তথ্যভিত্তিক মানসম্মত উপস্থাপনা।",
    whyCard2Title: "আধুনিক ডিজাইন",
    whyCard2Desc: "পরিচ্ছন্ন, আকর্ষণীয় ও আন্তর্জাতিক মানের স্লাইড।",
    whyCard3Title: "বহুভাষিক দক্ষতা",
    whyCard3Desc: "বাংলা, ইংরেজি ও নির্ভুল হরকতের আরবি সাপোর্ট।",
    whyCard4Title: "দ্রুত ডেলিভারি ও রিভিশন",
    whyCard4Desc: "সময়মতো ডেলিভারি ও প্রয়োজনমতো পরিবর্তন সুবিধা।",

    faqBadge: "জিজ্ঞাসা",
    faqTitle: "সচরাচর কিছু প্রশ্ন",
    faqViewAll: "সব সাধারণ প্রশ্ন দেখুন",

    finalCtaTitle: "আপনার বিষয় জানান, বাকি কাজ আমাদের।",
    finalCtaDesc: "আজই আপনার প্রেজেন্টেশন অর্ডার করুন অথবা সরাসরি হোয়াটসঅ্যাপে কথা বলুন।",

    footerTagline: "MYP • আপনার বিষয়। আমাদের প্রেজেন্টেশন।",
    footerDesc: "শ্রেণিকক্ষের পাঠদান থেকে বিশ্ববিদ্যালয়ের গবেষণা, ব্যবসার কৌশল থেকে প্রফেশনাল ট্রেনিং — আপনার ভাবনাকে আমরা রূপ দিই স্পষ্ট, আকর্ষণীয় ও মানসম্মত প্রেজেন্টেশনে।",
    footerPhoneLabel: "ফোন",
    footerEmailLabel: "ইমেইল",
    footerFacebookLabel: "ফেসবুক",
    footerSupportTitle: "সহায়তা ও তথ্য",
    footerEduPrimary: "প্রাথমিক বিদ্যালয় (১ম–৫ম শ্রেণি)",
    footerEduSecondary: "মাধ্যমিক / হাই স্কুল (৬ষ্ঠ–১০ম)",
    footerEduCollege: "উচ্চ মাধ্যমিক / কলেজ",
    footerEduUniversity: "বিশ্ববিদ্যালয় ও থিসিস",
    footerEduMadrasa: "আলিয়া ও কওমি মাদ্রাসা",
    footerEduTechnical: "কারিগরি ও ভোকেশনাল",
    footerBizPitch: "ইনভেস্টর পিচ ডেক",
    footerBizPlan: "বিজনেস প্ল্যান ও স্ট্র্যাটেজি",
    footerBizMarketing: "মার্কেটিং ও গ্রোথ ডেক",
    footerBizProfile: "কোম্পানি প্রোফাইল ও পোর্টফোলিও",
    footerBizSales: "সেলস পিচ ও ক্লায়েন্ট ডেক",
    footerBizFinancial: "ফাইন্যান্সিয়াল প্রজেকশন ও রিপোর্ট",
    footerLinkFaq: "সচরাচর জিজ্ঞাসা (FAQ)",
    footerLinkPrivacy: "প্রাইভেসি পলিসি",
    footerLinkTerms: "শর্তাবলি",
    footerLinkRefund: "রিফান্ড পলিসি",
    footerRights: "সর্বস্বত্ব সংরক্ষিত।",
    footerMarketBd: "প্রধান বাজার: বাংলাদেশ",
    footerWorldwide: "বিশ্বব্যাপী সেবা উপলব্ধ",
    footerAdminPortal: "অ্যাডমিন পোর্টাল",

    orderPageBadge: "সরাসরি অর্ডার সিস্টেম",
    orderTitle: "আপনার প্রেজেন্টেশন তৈরি করুন",
    orderPageDesc: "আপনার সিলেবাসের টপিক নির্বাচন করুন অথবা আপনার প্রয়োজনীয়তা বিস্তারিত লিখুন। আমাদের অভিজ্ঞ টিম গবেষণা, কাঠামো ও ডিজাইন সম্পন্ন করবে।",
    customPageBadge: "কাস্টম রিকোয়েস্ট",
    customPageTitle: "কাঙ্ক্ষিত বিষয়টি খুঁজে পাচ্ছেন না?",
    customPageDesc: "আপনার প্রয়োজন আমাদের জানান। আপনার নির্দিষ্ট টপিক, সিলেবাস বা নোট অনুযায়ী আমরা মানসম্মত প্রেজেন্টেশন তৈরি করে দেব।",
    wizardPathA: "ধাপ-ভিত্তিক — সিলেবাস ও সার্ভিস নির্বাচন",
    wizardPathB: "কাস্টম — আপনার প্রয়োজন নিজের ভাষায় লিখুন",
    wizardStepCounter: "ধাপ {current} / {total}",
    wizardStep0Browse: "সিলেবাস ও টপিক",
    wizardStep0Freeform: "বিষয় ও ধারণা",
    wizardStep1Title: "স্লাইড, ভাষা ও ডিজাইন স্টাইল",
    wizardStep2Title: "উদ্দেশ্য ও কন্টেন্ট নির্দেশনা",
    wizardStep3Title: "রেফারেন্স ফাইল ও বিশেষ ফিচার",
    wizardStep4Title: "যোগাযোগ ও ডেলিভারি সময়",
    wizardStep5Title: "পর্যালোচনা ও সাবমিট",
    wizardFreeformHeading: "নিজের ভাষায় আপনার প্রেজেন্টেশনের বিবরণ দিন",
    wizardFreeformHint: "জটিল ক্যাটাগরি খোঁজার দরকার নেই। সরাসরি লিখুন কী প্রয়োজন (যেমন: '৭ম শ্রেণির বিজ্ঞান জলবায়ু পরিবর্তন, বাংলায় ২০টি স্লাইড, চিত্রসহ')।",
    wizardTopicTitleLabel: "প্রেজেন্টেশনের শিরোনাম / মূল বিষয়",
    wizardTopicTitlePlaceholder: "যেমন: সালোকসংশ্লেষণ, মার্কেট স্ট্র্যাটেজি, থিসিস ডিফেন্স...",
    wizardIncludeLabel: "প্রেজেন্টেশনে কী কী অন্তর্ভুক্ত করতে চান?",
    wizardIncludePlaceholder: "দর্শক কারা, মূল পয়েন্ট, অধ্যায় বা প্রতিষ্ঠানের বিশেষ নির্দেশনা লিখুন...",
    wizardSelectCategoryLabel: "১. ক্যাটাগরি নির্বাচন করুন",
    wizardEducationLevelLabel: "শিক্ষার স্তর",
    wizardClassGradeLabel: "শ্রেণি / বর্ষ / জামাত",
    wizardClassGradePlaceholder: "যেমন: ৫ম শ্রেণি, ৮ম শ্রেণি, দাওরায়ে হাদিস, ৩য় বর্ষ...",
    wizardSubjectLabel: "বিষয় / কোর্স / সার্ভিসের নাম",
    wizardSubjectPlaceholder: "যেমন: বিজ্ঞান, পদার্থবিজ্ঞান, পিচ ডেক, হাদিস...",
    wizardChapterTopicLabel: "অধ্যায় / টপিক / প্রেজেন্টেশনের নাম",
    wizardChapterTopicPlaceholder: "যেমন: মানবদেহ, সালোকসংশ্লেষণ, ডেটাবেজ নরমালাইজেশন...",
    wizardRecommendedHeading: "এই টপিকের জন্য প্রস্তাবিত স্লাইড প্যাকেজ:",
    wizardPkgClassroom: "ক্লাসরুম ডেক",
    wizardPkgClassroomDesc: "১৫টি স্লাইড • আদর্শ লেকচার",
    wizardPkgAcademic: "বিস্তারিত অ্যাকাডেমিক",
    wizardPkgAcademicDesc: "২০টি স্লাইড • গভীর বিশ্লেষণ ও চার্ট",
    wizardPkgWorkshop: "মাস্টার ওয়ার্কশপ",
    wizardPkgWorkshopDesc: "২৫টি স্লাইড • কুইজ ও অ্যাক্টিভিটি",
    wizardSlidesWord: "টি স্লাইড",
    wizardCustomLabel: "কাস্টম",
    wizardCustomSlidesPlaceholder: "স্লাইড সংখ্যা লিখুন",
    wizardPresentationLangLabel: "প্রেজেন্টেশনের ভাষা",
    wizardDesignStyleLabel: "ডিজাইন ও ভিজ্যুয়াল স্টাইল",
    wizardPurposeLabel: "প্রেজেন্টেশনের উদ্দেশ্য",
    wizardRequirementsHeading: "প্রেজেন্টেশনে ঠিক কী চান তা বিস্তারিত লিখুন",
    wizardRequirementsHint: "পাঠ্যবইয়ের অধ্যায়, সূত্র, প্রয়োজনীয় ডায়াগ্রাম বা উপস্থাপনের সময়সীমা উল্লেখ করুন।",
    wizardRequirementsPlaceholder: "যেমন: পরিপাকতন্ত্রের চিহ্নিত চিত্র যুক্ত করুন এবং শেষে শিক্ষার্থীদের জন্য ৩টি প্রশ্ন রাখুন...",
    wizardUploadHeading: "রেফারেন্স ফাইল আপলোড করুন (PDF, DOCX, PPTX, ছবি)",
    wizardUploadHint: "সিলেবাস, বইয়ের ছবি, নোট বা নির্দেশিকা আপলোড করুন (প্রতি ফাইল সর্বোচ্চ ৫০MB)।",
    wizardUploadDropzone: "ফাইল নির্বাচন করতে ক্লিক করুন অথবা এখানে ড্র্যাগ করুন",
    wizardFeaturesHeading: "বিশেষ ফিচার ও উপাদানসমূহ",
    wizardUrgencyHeading: "ডেলিভারি সময় ও জরুরি অবস্থা",
    wizardUrgencyStandard: "স্ট্যান্ডার্ড ডেলিভারি",
    wizardUrgencyStandardTime: "৩–৪ কর্মদিবস",
    wizardUrgencyStandardRate: "স্বাভাবিক রেট",
    wizardUrgencyUrgent: "জরুরি ডেলিভারি",
    wizardUrgencyUrgentTime: "২৪–৪৮ ঘণ্টার মধ্যে অগ্রাধিকার",
    wizardUrgencyUrgentRate: "+৪০% জরুরি ফি",
    wizardUrgencyCustom: "কাস্টম সময়সূচি",
    wizardUrgencyCustomTime: "আপনার নির্ধারিত তারিখ অনুযায়ী",
    wizardUrgencyCustomRate: "আলোচনা সাপেক্ষে",
    wizardContactHeading: "গ্রাহকের যোগাযোগের তথ্য",
    wizardFullNameLabel: "আপনার পূর্ণ নাম *",
    wizardFullNamePlaceholder: "যেমন: মো. রফিকুল ইসলাম / সারা আহমেদ",
    wizardPhoneLabel: "ফোন নম্বর *",
    wizardWhatsAppLabel: "হোয়াটসঅ্যাপ নম্বর (দ্রুত আপডেটের জন্য)",
    wizardEmailLabel: "ইমেইল ঠিকানা (ঐচ্ছিক)",
    wizardReviewTopic: "প্রেজেন্টেশনের টপিক",
    wizardReviewCategory: "ক্যাটাগরি / স্তর",
    wizardReviewSlidesLang: "স্লাইড সংখ্যা ও ভাষা",
    wizardReviewStyle: "ডিজাইন স্টাইল",
    wizardReviewUrgency: "ডেলিভারি সময়",
    wizardReviewCustomer: "গ্রাহক",
    wizardReviewFeatures: "যুক্ত ফিচারসমূহ",
    wizardEstimatedQuote: "আনুমানিক স্বচ্ছ মূল্য",
    wizardQuoteBase: "মূল ফি",
    wizardQuoteAddons: "অতিরিক্ত ফি",
    wizardQuoteNote: "চূড়ান্ত পেমেন্টের আগে আমাদের টিম আপনার প্রয়োজন যাচাই করে সঠিক মূল্য নিশ্চিত করবে।",
    wizardSubmitting: "অনুরোধ পাঠানো হচ্ছে...",
    wizardErrFreeform: "অনুগ্রহ করে আপনার টপিক বা প্রেজেন্টেশনের বিবরণ লিখুন।",
    wizardErrTopic: "অনুগ্রহ করে একটি টপিক বা বিষয় নির্বাচন করুন।",
    wizardErrName: "অনুগ্রহ করে আপনার পূর্ণ নাম লিখুন।",
    wizardErrPhone: "অনুগ্রহ করে আপনার ফোন বা হোয়াটসঅ্যাপ নম্বর দিন।",
    wizardConfirmWhatsApp: "হোয়াটসঅ্যাপে অর্ডার নিশ্চিত করুন",
    wizardGoDashboard: "কাস্টমার ড্যাশবোর্ডে যান",
    wizardStatusReceived: "অনুরোধ গৃহীত (পর্যালোচনাধীন)",

    stepCategory: "ক্যাটাগরি",
    stepContext: "শিক্ষা স্তর / সেক্টর",
    stepSubject: "বিষয় / কোর্স",
    stepTopic: "অধ্যায় / টপিক",
    stepPurpose: "ব্যবহারের উদ্দেশ্য",
    stepSlides: "স্লাইড সংখ্যা",
    stepLanguage: "ভাষা",
    stepDesign: "ডিজাইন স্টাইল",
    stepRequirements: "বিস্তারিত নির্দেশনা",
    stepReferences: "রেফারেন্স ফাইল",
    stepFeatures: "বিশেষ ফিচারসমূহ",
    stepContact: "যোগাযোগের তথ্য",
    stepReview: "পর্যালোচনা ও সাবমিট",

    btnNext: "পরবর্তী ধাপ",
    btnBack: "পূর্ববর্তী",
    btnSubmitOrder: "প্রেজেন্টেশন রিকোয়েস্ট সাবমিট করুন",
    orderReceivedTitle: "আপনার প্রেজেন্টেশন অনুরোধ সফলভাবে গৃহীত হয়েছে!",
    orderReceivedDesc: "আমাদের টিম দ্রুত আপনার রিকোয়েস্ট পর্যালোচনা করে হোয়াটসঅ্যাপ অথবা ইমেইলে যোগাযোগ করবে।",
    yourOrderId: "অর্ডার আইডি",
    viewOrder: "অর্ডার বিস্তারিত দেখুন",
    orderSummary: "অর্ডার সারসংক্ষেপ",

    pricingBadge: "স্বচ্ছ ও ন্যায্য মূল্যতালিকা",
    pricingTitle: "সহজ ও মানভিত্তিক প্রেজেন্টেশন মূল্যতালিকা",
    pricingSubtitle: "কোনো মাসিক সাবস্ক্রিপশন বা লুকানো খরচ নেই। আপনি কেবল আপনার প্রয়োজনীয় স্লাইড ও গবেষণার জন্যই মূল্য পরিশোধ করবেন।",
    pricingMostPopular: "সবচেয়ে জনপ্রিয়",
    pricingStartingFrom: "শুরু",
    pricingPerSlide: "/ স্লাইড",
    pricingFactorsTitle: "সঠিক মূল্য কীভাবে নির্ধারিত হয়",
    pricingFactorsSubtitle: "কাজের পরিধি অনুযায়ী আমাদের মূল্য সম্পূর্ণ স্বচ্ছভাবে নির্ধারিত হয়:",
    pricingBulkText: "স্কুল, ডিপার্টমেন্ট বা কোম্পানির জন্য একসাথে একাধিক প্রেজেন্টেশন প্রয়োজন?",
    pricingBulkCta: "প্রাতিষ্ঠানিক বাল্ক কোটেশন চান",

    hiwPageBadge: "প্রোডাকশন প্রক্রিয়া",
    hiwPageTitle: "Make Your Presentation কীভাবে কাজ করে",
    hiwPageSubtitle: "আপনার মূল্যবান সময় বাঁচাতে আমরা প্রেজেন্টেশন তৈরির প্রক্রিয়াকে ৫টি সহজ ও স্বচ্ছ ধাপে সাজিয়েছি।",
    hiwPageCtaTitle: "সহজ ও পেশাদার প্রেজেন্টেশন তৈরির অভিজ্ঞতা নিতে প্রস্তুত?",
    hiwPageCtaDesc: "দুই মিনিটেরও কম সময়ে অর্ডার শুরু করুন। কোনো জটিল সফটওয়্যার বা সাবস্ক্রিপশন প্রয়োজন নেই।",

    eduPageBadge: "পাঠ্যক্রম ডিরেক্টরি",
    eduPageTitle: "স্তর ও সিলেবাস অনুযায়ী শিক্ষামূলক প্রেজেন্টেশন",
    eduPageDesc: "নিচ থেকে আপনার শিক্ষাস্তর নির্বাচন করে শ্রেণি, বিষয়, অধ্যায় ও টপিক ব্রাউজ করুন। প্রতিটি স্লাইড জাতীয় শিক্ষাক্রম ও পাঠ্যবই অনুযায়ী সাজানো।",
    eduActiveSystems: "সক্রিয় শিক্ষাব্যবস্থা:",
    eduBrowseSubjects: "বিষয়সমূহ দেখুন",
    eduOrderDeck: "অর্ডার করুন",
    eduStagesSuffix: "টি শ্রেণি / স্তর",
    eduMultipleDisciplines: "বিভিন্ন বিভাগ",
    eduMoreStages: "আরও স্তর রয়েছে...",
    eduCantFindHeading: "আপনার নির্দিষ্ট বোর্ড বা বিষয় খুঁজে পাচ্ছেন না?",
    eduCantFindSub: "যেকোনো সিলেবাস, পাঠ্যবই বা অ্যাকাডেমিক বিভাগের জন্য আমরা কাস্টম প্রেজেন্টেশন তৈরি করি।",

    bizPageBadge: "এন্টারপ্রাইজ ও স্টার্টআপ সার্ভিস",
    bizPageTitle: "বিজনেস প্রেজেন্টেশন ও ইনভেস্টর পিচ ডেক",
    bizPageDesc: "আপনার ব্যবসায়িক পরিকল্পনা, গ্রোথ ডেটা এবং ভিশনকে বিনিয়োগকারী, বোর্ড ও ক্লায়েন্টদের জন্য প্রভাবশালী প্রেজেন্টেশনে রূপান্তর করুন।",
    bizExecutiveTag: "এক্সিকিউটিভ ডেক",
    bizOrderPrefix: "অর্ডার করুন:",
    bizNdaBadge: "গোপনীয় ও NDA সুরক্ষিত",
    bizNdaTitle: "বিশেষ কর্পোরেট বা এন্টারপ্রাইজ প্রেজেন্টেশন প্রয়োজন?",
    bizNdaDesc: "কর্পোরেট নেতৃত্ব, ফাউন্ডার ও কনসালট্যান্টদের জন্য আমরা সম্পূর্ণ গোপনীয়তা (NDA) বজায় রেখে বোর্ড ও কৌশলগত ডেক তৈরি করি।",
    bizNdaCta: "এক্সিকিউটিভ ডেক অর্ডার করুন",

    proPageBadge: "অ্যাকাডেমিক ডিফেন্স ও কর্পোরেট ওয়ার্কশপ",
    proPageTitle: "প্রফেশনাল ও রিসার্চ প্রেজেন্টেশন",
    proPageDesc: "অ্যাকাডেমিক কনফারেন্স, থিসিস ডিফেন্স, প্রফেশনাল ট্রেনিং ও এনজিও প্রপোজালের জন্য নিখুঁত ও তথ্যসমৃদ্ধ প্রেজেন্টেশন।",
    proOrderPrefix: "অর্ডার করুন:",
    proIntegrityBadge: "অ্যাকাডেমিক সততা ও সাইটেশন নীতি",
    proIntegrityTitle: "নৈতিক গবেষণা প্রেজেন্টেশন মানদণ্ড",
    proIntegrityDesc: "আমাদের বিশেষজ্ঞরা আপনার নিজস্ব গবেষণা, নোট ও ফলাফলকে স্পষ্ট ভিজ্যুয়াল কাঠামোয় সাজিয়ে দেন। আমরা কোনো কপি বা নকল অ্যাকাডেমিক কাজ তৈরি করি না।",

    contactBadge: "সরাসরি সহায়তা ও জিজ্ঞাসা",
    contactTitle: "Make Your Presentation-এর সাথে যোগাযোগ করুন",
    contactDesc: "প্রেজেন্টেশন অর্ডার, প্রাতিষ্ঠানিক বাল্ক রেট বা সিলেবাস নিয়ে যেকোনো প্রশ্নে হোয়াটসঅ্যাপ, ফোন, ইমেইল অথবা ফর্মের মাধ্যমে যোগাযোগ করুন।",
    contactFastest: "সবচেয়ে দ্রুত যোগাযোগ",
    contactWhatsappTitle: "হোয়াটসঅ্যাপ সাপোর্ট",
    contactWhatsappDesc: "তাৎক্ষণিক উত্তরের জন্য আপনার টপিক, ভয়েস নোট বা বইয়ের ছবি পাঠান।",
    contactDirectCall: "সরাসরি কল",
    contactDirectCallDesc: "জরুরি জিজ্ঞাসা ও অর্ডার নিশ্চিতকরণের জন্য হেল্পলাইন।",
    contactOfficialEmail: "অফিশিয়াল ইমেইল",
    contactOfficialEmailDesc: "প্রাতিষ্ঠানিক ডকুমেন্ট, রিসার্চ পেপার ও প্রস্তাবনা পাঠান।",
    contactOfficialPage: "অফিশিয়াল পেজ",
    contactFacebookDesc: "প্রেজেন্টেশন টিপস ও প্ল্যাটফর্ম আপডেট পেতে অনুসরণ করুন।",
    contactFormTitle: "আমাদের বার্তা পাঠান",
    contactFormSubtitle: "নিচের তথ্যগুলো পূরণ করুন, আমাদের টিম দ্রুত আপনার সাথে যোগাযোগ করবে।",
    contactSentTitle: "আপনার বার্তা সফলভাবে পাঠানো হয়েছে",
    contactSentDesc: "ধন্যবাদ! আমাদের টিম আপনার বার্তা পেয়েছে এবং শীঘ্রই ফোন বা ইমেইলে উত্তর দেবে।",
    contactSendAnother: "আরেকটি বার্তা পাঠান",
    contactSubjectLabel: "বিষয় / টপিক",
    contactMessageLabel: "আপনার বার্তা বা প্রয়োজনীয়তা *",
    contactSendBtn: "বার্তা পাঠান",

    aboutBadge: "আমাদের লক্ষ্য ও মানদণ্ড",
    aboutTitle: "Make Your Presentation সম্পর্কে",
    aboutHeading: "পাঠ্যক্রমের গভীর বোঝাপড়া ও ভিজ্যুয়াল উপস্থাপনার সেতুবন্ধন",
    aboutP1: "শিক্ষকেরা প্রায়ই স্লাইড ফরম্যাটিংয়ের পেছনে অসংখ্য ঘণ্টা ব্যয় করেন। শিক্ষার্থীরা ভালো গবেষণা করেও অগোছালো স্লাইডের কারণে ডিফেন্সে নম্বর হারায়। আর উদ্যোক্তারা শক্তিশালী আইডিয়া নিয়েও স্পষ্ট স্টোরিটেলিংয়ের অভাবে বিনিয়োগকারীদের মনোযোগ হারায়।",
    aboutP2: "Make Your Presentation (MYP) এই সমস্যার সমাধানে কাজ করে। আমরা শুধু টেমপ্লেট সাজাই না — আমাদের বিষয়ভিত্তিক গবেষক ও ডিজাইনাররা একসাথে আপনার পাঠ্যবই, গবেষণা ও ব্যবসায়িক তথ্যকে প্রাণবন্ত স্লাইডে রূপান্তর করেন।",
    aboutPillar1Title: "শিক্ষাগত নির্ভুলতা",
    aboutPillar1Desc: "জাতীয় পাঠ্যবই, সিলেবাস ও নির্ভরযোগ্য সূত্রের সাথে শতভাগ সামঞ্জস্য।",
    aboutPillar2Title: "গ্রাহকের প্রতি সম্মান",
    aboutPillar2Desc: "স্বচ্ছ স্লাইডভিত্তিক মূল্য, সময়মতো ডেলিভারি এবং আন্তরিক রিভিশন সহায়তা।",
    aboutPillar3Title: "নৈতিক মানদণ্ড",
    aboutPillar3Desc: "আপনার আসল নোট ও উপাদান থেকে মৌলিক ও কাঠামোবদ্ধ প্রেজেন্টেশন তৈরি।",
    aboutWhoTitle: "আমরা কাদের সেবা দিই",
    aboutWhoDesc: "স্কুল শিক্ষক, ১ম শ্রেণি থেকে বিশ্ববিদ্যালয়ের স্নাতকোত্তর শিক্ষার্থী, মাদ্রাসা শিক্ষক, প্রভাষক, গবেষক, প্রশিক্ষক, স্টার্টআপ, কর্পোরেট লিডার এবং উন্নয়ন সংস্থা।",

    overview: "সংক্ষিপ্ত চিত্র",
    activeOrders: "চলমান অর্ডার",
    completedOrders: "সম্পূর্ণ অর্ডার",
    pendingPayments: "অপেক্ষমাণ পেমেন্ট",
    revisionRequests: "সংশোধন অনুরোধ",
    status: "অবস্থা",
    deadline: "ডেডলাইন",
    price: "মূল্য",
    actions: "পদক্ষেপ",
  },

  en: {
    siteName: "Make Your Presentation",
    tagline: "Your Topic. Our Presentation.",
    secondaryTagline: "Create Better Presentations. Teach Better. Present Better.",
    heroDescription: "From classroom lessons to university research and investor pitch decks — clear, engaging, professionally designed presentations for any topic.",
    heroBrandBadge: "Make Your Presentation • MYP",
    heroBadgeFormat: "Editable PPTX & PDF",
    heroBadgeAccuracy: "Syllabus Accurate",
    heroBadgeRevision: "Free Revisions",
    heroSlideOf: "Slide {current} of {total}",
    heroSampleOptionsAria: "Sample slide options",
    ctaCreate: "Create Presentation",
    ctaTellUs: "Custom Request",
    ctaTalkToUs: "Talk to Us",
    ctaWhatsApp: "WhatsApp",
    searchPlaceholder: "What presentation are you looking for?",
    searchAria: "Search",
    searchSuggestions: "Popular",
    searchResultsHeading: "Matching Presentation Topics & Courses",
    searchCreateBtn: "Create",
    searchTagScience: "Science",
    searchTagMath: "Math",
    searchTagHadith: "Hadith",
    searchTagPitchDeck: "Pitch Deck",
    noResults: "No presentations found",
    cantFind: "Can't find what you need?",
    cantFindDesc: "Tell us what you need and our team will craft it from scratch.",
    requestCustom: "Request Custom Presentation",

    breadcrumbHome: "Home",
    navEducation: "Education",
    navBusiness: "Business",
    navProfessional: "Professional",
    navCustom: "Custom",
    navHowItWorks: "How It Works",
    navPricing: "Pricing",
    navAbout: "About Us",
    navContact: "Contact",
    navDashboard: "Dashboard",
    navAdmin: "Admin",
    navLogin: "Login",
    navRegister: "Register",
    navLogout: "Logout",
    languageLabel: "Select language",

    catEducationTitle: "Education & Academics",
    catEducationDesc: "Structured slides for pre-primary, school, college, university, and madrasa curricula.",
    catBusinessTitle: "Business & Startups",
    catBusinessDesc: "Pitch decks, business plans, marketing proposals, and corporate quarterly reviews.",
    catProfessionalTitle: "Professional & Research",
    catProfessionalDesc: "Thesis defense, academic conferences, workshops, and corporate training slides.",
    catCustomTitle: "Custom Presentation",
    catCustomDesc: "Bespoke presentations crafted for any unique topic, format, and specification.",
    viewAll: "View All",
    browseLabel: "Browse",
    businessSubtitle: "Pitch decks, business plans & strategy",
    businessTag1: "Pitch Deck",
    businessTag2: "Business Plan",
    businessTag3: "Marketing",
    businessTag4: "Company Profile",
    viewAllBusiness: "View all business services",
    professionalSubtitle: "Thesis defense, seminars & training",
    professionalTag1: "Thesis Defense",
    professionalTag2: "Academic Paper",
    professionalTag3: "Training Deck",
    professionalTag4: "Conference",
    viewAllProfessional: "View all professional services",

    levelPrePrimary: "General / Pre-Primary",
    levelPrimary: "Primary School (Class 1–5)",
    levelSecondary: "Secondary / High School (Class 6–10)",
    levelCollege: "Higher Secondary / College (Class 11–12)",
    levelUniversity: "University & Research",
    levelTechnical: "Technical & Vocational",
    levelMadrasa: "Madrasa Education",
    levelAlia: "Alia Madrasa (Ibtedayi to Kamil)",
    levelQawmi: "Qawmi Madrasa (Noorani to Takhassus)",

    howItWorksBadge: "How It Works",
    howItWorksTitle: "How It Works in 5 Simple Steps",
    howItWorks4Title: "Your Presentation in 4 Simple Steps",
    howItWorksStep1: "01 — Choose",
    howItWorksStep1Desc: "Select your category, academic level, or business service.",
    howItWorksStep2: "02 — Tell Us",
    howItWorksStep2Desc: "Specify your topic, slide count, language, and guidelines.",
    howItWorksStep3: "03 — We Create",
    howItWorksStep3Desc: "Our expert team structures, researches, and crafts the design.",
    howItWorksStep4: "04 — Review",
    howItWorksStep4Desc: "Inspect the preview and easily request revisions if needed.",
    howItWorksStep5: "05 — Receive",
    howItWorksStep5Desc: "Download your final PPTX, PDF, and source presentation files.",
    howStep1Short: "Choose Topic",
    howStep1ShortDesc: "Pick your class, subject, or chapter",
    howStep2Short: "Share Details",
    howStep2ShortDesc: "Set slide count, language & references",
    howStep3Short: "Design & Review",
    howStep3ShortDesc: "Custom design with free revisions",
    howStep4Short: "Receive Files",
    howStep4ShortDesc: "Download editable PPTX & crisp PDF",

    teachersTitle: "Make Every Lesson More Engaging",
    teachersSubtitle: "Lecture slides, diagrams, visual breakdowns, quizzes, and lesson summaries for teachers.",
    teachersCta: "Create My Class Presentation",

    studentsTitle: "Present With Confidence",
    studentsSubtitle: "Assignments, thesis defense, seminars, projects, and viva presentation decks.",
    studentsCta: "Create My Presentation",

    businessTitle: "Turn Your Business Ideas Into Powerful Presentations",
    businessSubtitleBanner: "Pitch decks, business proposals, sales pitches, and strategic roadmaps.",
    businessCta: "Build My Business Presentation",

    whyBadge: "Advantages",
    whyChooseUsTitle: "Why Choose MYP Presentations?",
    whyCard1Title: "Subject-Specific Depth",
    whyCard1Desc: "Curriculum-accurate and research-backed, not generic templates.",
    whyCard2Title: "Modern Visual Design",
    whyCard2Desc: "Clean typography, custom diagrams, and crisp layouts.",
    whyCard3Title: "Multilingual Fluency",
    whyCard3Desc: "Native precision in Bangla, English, Arabic, and global languages.",
    whyCard4Title: "Fast Delivery & Revisions",
    whyCard4Desc: "On-time turnaround in 24–48 hours with revision support.",

    faqBadge: "FAQ",
    faqTitle: "Frequently Asked Questions",
    faqViewAll: "View all frequently asked questions",

    finalCtaTitle: "Share your topic, and leave the presentation to us.",
    finalCtaDesc: "Start your presentation order today or chat directly with our specialists on WhatsApp.",

    footerTagline: "MYP • Your Topic. Our Presentation.",
    footerDesc: "From classroom lessons to university research, business strategy to professional training — we turn your ideas into clear, engaging, and professionally designed presentations.",
    footerPhoneLabel: "Phone",
    footerEmailLabel: "Email",
    footerFacebookLabel: "Facebook",
    footerSupportTitle: "Support & Information",
    footerEduPrimary: "Primary School (Class 1–5)",
    footerEduSecondary: "Secondary / High School (6–10)",
    footerEduCollege: "Higher Secondary / College",
    footerEduUniversity: "University & Thesis",
    footerEduMadrasa: "Alia & Qawmi Madrasa",
    footerEduTechnical: "Technical & Vocational",
    footerBizPitch: "Investor Pitch Decks",
    footerBizPlan: "Business Plans & Strategy",
    footerBizMarketing: "Marketing & Growth Decks",
    footerBizProfile: "Company Profile & Portfolios",
    footerBizSales: "Sales Pitches & Client Decks",
    footerBizFinancial: "Financial Projections & Reports",
    footerLinkFaq: "Frequently Asked Questions",
    footerLinkPrivacy: "Privacy Policy",
    footerLinkTerms: "Terms & Conditions",
    footerLinkRefund: "Refund Policy",
    footerRights: "All rights reserved.",
    footerMarketBd: "Primary Market: Bangladesh",
    footerWorldwide: "Worldwide Service Ready",
    footerAdminPortal: "Admin Portal",

    orderPageBadge: "Direct Ordering Engine",
    orderTitle: "Create Your Presentation",
    orderPageDesc: "Select your syllabus topic or describe your exact requirements. Our expert design team handles research, structure, and visual storytelling.",
    customPageBadge: "Path B: Tell Us What You Need",
    customPageTitle: "Can't Find What You Need?",
    customPageDesc: "Tell us what you need. Our team will craft an exceptional presentation around your exact topic, syllabus, or raw notes.",
    wizardPathA: "PATH A — Browse Curriculum & Services",
    wizardPathB: "PATH B — Tell Us What You Need",
    wizardStepCounter: "Step {current} of {total}",
    wizardStep0Browse: "Curriculum & Topic",
    wizardStep0Freeform: "Topic & Idea",
    wizardStep1Title: "Slides, Language & Style",
    wizardStep2Title: "Purpose & Content Guidelines",
    wizardStep3Title: "Reference Files & Features",
    wizardStep4Title: "Contact Details & Urgency",
    wizardStep5Title: "Review & Submit",
    wizardFreeformHeading: "Describe your presentation in your own words",
    wizardFreeformHint: "No need to navigate deep categories. Just write what you need (e.g. 'Class 7 Science Climate Change, 20 slides in English with diagrams').",
    wizardTopicTitleLabel: "Presentation Title / Core Subject",
    wizardTopicTitlePlaceholder: "e.g. Photosynthesis, Market Entry Strategy, Thesis Defense...",
    wizardIncludeLabel: "What should be included in the presentation?",
    wizardIncludePlaceholder: "Describe target audience, key points, chapters to cover, or institutional guidelines...",
    wizardSelectCategoryLabel: "1. Select Category",
    wizardEducationLevelLabel: "Education Level",
    wizardClassGradeLabel: "Class / Grade / Jamaat",
    wizardClassGradePlaceholder: "e.g. Class 5, Class 8, Dawra-e-Hadith, Year 3...",
    wizardSubjectLabel: "Subject / Course / Service Name",
    wizardSubjectPlaceholder: "e.g. Science, Physics, Pitch Deck, Hadith...",
    wizardChapterTopicLabel: "Chapter / Topic / Deck Title",
    wizardChapterTopicPlaceholder: "e.g. Human Body, Photosynthesis, Normalization...",
    wizardRecommendedHeading: "Recommended Slide Packages for this Topic:",
    wizardPkgClassroom: "Classroom Deck",
    wizardPkgClassroomDesc: "15 slides • Standard lecture",
    wizardPkgAcademic: "Detailed Academic",
    wizardPkgAcademicDesc: "20 slides • In-depth charts",
    wizardPkgWorkshop: "Master Workshop",
    wizardPkgWorkshopDesc: "25 slides • Quiz & activities",
    wizardSlidesWord: "slides",
    wizardCustomLabel: "Custom",
    wizardCustomSlidesPlaceholder: "Enter slide count",
    wizardPresentationLangLabel: "Language of Presentation",
    wizardDesignStyleLabel: "Design & Visual Style",
    wizardPurposeLabel: "Presentation Purpose / Scenario",
    wizardRequirementsHeading: "Tell us exactly what you want in the presentation",
    wizardRequirementsHint: "Specify textbook chapters, key formulas, diagrams needed, or presentation time limits.",
    wizardRequirementsPlaceholder: "e.g. Please emphasize the digestive organs with labeled diagrams and include 3 student quiz questions...",
    wizardUploadHeading: "Upload Reference Materials (PDF, DOCX, PPTX, Images)",
    wizardUploadHint: "Upload your syllabus, textbook scans, draft notes, or guidelines (max 50MB per file).",
    wizardUploadDropzone: "Click to browse files or drag and drop here",
    wizardFeaturesHeading: "Special Features & Components to Include",
    wizardUrgencyHeading: "Delivery Urgency & Timeline",
    wizardUrgencyStandard: "Standard Delivery",
    wizardUrgencyStandardTime: "3–4 business days",
    wizardUrgencyStandardRate: "Standard Rates",
    wizardUrgencyUrgent: "Urgent Rush Delivery",
    wizardUrgencyUrgentTime: "24–48 hours priority",
    wizardUrgencyUrgentRate: "+40% Rush Fee",
    wizardUrgencyCustom: "Custom Schedule",
    wizardUrgencyCustomTime: "Select your target date",
    wizardUrgencyCustomRate: "As agreed",
    wizardContactHeading: "Customer & Notification Details",
    wizardFullNameLabel: "Your Full Name *",
    wizardFullNamePlaceholder: "e.g. Sarah Ahmed / Md. Rafiqul Islam",
    wizardPhoneLabel: "Phone Number *",
    wizardWhatsAppLabel: "WhatsApp Number (for instant updates)",
    wizardEmailLabel: "Email Address (Optional)",
    wizardReviewTopic: "Presentation Topic",
    wizardReviewCategory: "Category / Level",
    wizardReviewSlidesLang: "Slide Count & Language",
    wizardReviewStyle: "Design Style",
    wizardReviewUrgency: "Urgency & Timeline",
    wizardReviewCustomer: "Customer",
    wizardReviewFeatures: "Features Included",
    wizardEstimatedQuote: "Estimated Transparent Quotation",
    wizardQuoteBase: "Base",
    wizardQuoteAddons: "Add-ons",
    wizardQuoteNote: "Price is verified by our team during requirement review before any final payment.",
    wizardSubmitting: "Submitting Request...",
    wizardErrFreeform: "Please enter your topic or describe your presentation requirements.",
    wizardErrTopic: "Please select or specify a topic or subject.",
    wizardErrName: "Please provide your full name.",
    wizardErrPhone: "Please provide your phone or WhatsApp number.",
    wizardConfirmWhatsApp: "Confirm Order on WhatsApp",
    wizardGoDashboard: "Go to Customer Dashboard",
    wizardStatusReceived: "Request Received (In Review)",

    stepCategory: "Category",
    stepContext: "Education Level / Sector",
    stepSubject: "Subject / Course",
    stepTopic: "Chapter / Topic",
    stepPurpose: "Presentation Purpose",
    stepSlides: "Slide Count",
    stepLanguage: "Language",
    stepDesign: "Design Style",
    stepRequirements: "Content Requirements",
    stepReferences: "Reference Files",
    stepFeatures: "Additional Features",
    stepContact: "Customer Details",
    stepReview: "Review & Submit",

    btnNext: "Continue",
    btnBack: "Back",
    btnSubmitOrder: "Submit Presentation Request",
    orderReceivedTitle: "Your presentation request has been received!",
    orderReceivedDesc: "Our team is reviewing your requirements and will reach out promptly via WhatsApp or email.",
    yourOrderId: "Order ID",
    viewOrder: "View Order Details",
    orderSummary: "Order Summary",

    pricingBadge: "Fair & Transparent Pricing",
    pricingTitle: "Flexible, Value-Based Presentation Pricing",
    pricingSubtitle: "No steep enterprise retainers or rigid monthly subscriptions. Pay only for the exact slides and specialized research you need.",
    pricingMostPopular: "Most Popular",
    pricingStartingFrom: "Starting from",
    pricingPerSlide: "/ slide",
    pricingFactorsTitle: "How Exact Quotations Are Determined",
    pricingFactorsSubtitle: "Our pricing is calculated objectively based on clear workload factors:",
    pricingBulkText: "Need multiple presentations for an entire school, department, or company?",
    pricingBulkCta: "Request Institutional Bulk Quote",

    hiwPageBadge: "Production Workflow",
    hiwPageTitle: "How Make Your Presentation Works",
    hiwPageSubtitle: "We've streamlined presentation creation into a reliable, transparent 5-step workflow designed to save you hours of manual formatting.",
    hiwPageCtaTitle: "Ready to experience the simplest presentation workflow?",
    hiwPageCtaDesc: "Get started in less than two minutes. No complicated software or subscriptions required.",

    eduPageBadge: "Curriculum Directory",
    eduPageTitle: "Educational Presentations by Level & Syllabus",
    eduPageDesc: "Select your educational level below to browse classes, subjects, chapters, and topics. Every slide is aligned with national curriculum standards.",
    eduActiveSystems: "Active Systems:",
    eduBrowseSubjects: "Browse Subjects",
    eduOrderDeck: "Order Deck",
    eduStagesSuffix: "Classes / Stages",
    eduMultipleDisciplines: "Multiple Disciplines",
    eduMoreStages: "more stages...",
    eduCantFindHeading: "Can't find your specific educational board or subject?",
    eduCantFindSub: "We create custom presentations for any syllabus, textbook, or academic department.",

    bizPageBadge: "Enterprise & Startup Services",
    bizPageTitle: "Business Presentations & Investor Decks",
    bizPageDesc: "Turn your business strategy, traction metrics, and vision into compelling, high-converting presentations for investors, boards, and clients.",
    bizExecutiveTag: "Executive Deck",
    bizOrderPrefix: "Order",
    bizNdaBadge: "Confidential & NDA Protected",
    bizNdaTitle: "Need a Bespoke Corporate or Enterprise Presentation?",
    bizNdaDesc: "We work under strict non-disclosure agreements with corporate leaders, founders, and consultants on strategic bids and board decks.",
    bizNdaCta: "Request Executive Deck",

    proPageBadge: "Academic Defense & Corporate Workshops",
    proPageTitle: "Professional & Research Presentations",
    proPageDesc: "High-precision presentations for academic conferences, postgraduate thesis defenses, corporate training, and NGO grant proposals.",
    proOrderPrefix: "Order",
    proIntegrityBadge: "Academic Integrity & Citation Notice",
    proIntegrityTitle: "Ethical Research Presentation Standards",
    proIntegrityDesc: "Our specialists structure your original findings, notes, and research papers into clear, defensible visual narratives without plagiarism.",

    contactBadge: "Direct Support & Inquiries",
    contactTitle: "Contact Make Your Presentation",
    contactDesc: "Have questions about an upcoming presentation, bulk institutional pricing, or syllabus needs? Reach out via WhatsApp, phone, email, or our form.",
    contactFastest: "Fastest Communication",
    contactWhatsappTitle: "WhatsApp Support",
    contactWhatsappDesc: "Send your topic, voice note, or textbook photos for an instant response.",
    contactDirectCall: "Direct Call",
    contactDirectCallDesc: "Direct helpline for urgent inquiries and order confirmation.",
    contactOfficialEmail: "Official Email",
    contactOfficialEmailDesc: "Send institutional documents, research papers, and RFPs.",
    contactOfficialPage: "Official Page",
    contactFacebookDesc: "Follow us for presentation design tips and platform updates.",
    contactFormTitle: "Send Us a Message",
    contactFormSubtitle: "Fill out the details below and our team will get back to you promptly.",
    contactSentTitle: "Message Sent Successfully",
    contactSentDesc: "Thank you! Our team has received your message and will respond via phone or email shortly.",
    contactSendAnother: "Send Another Message",
    contactSubjectLabel: "Subject / Topic",
    contactMessageLabel: "Your Message or Requirements *",
    contactSendBtn: "Send Inquiry",

    aboutBadge: "Our Purpose & Standards",
    aboutTitle: "About Make Your Presentation",
    aboutHeading: "Bridging Curriculum Understanding and Visual Communication",
    aboutP1: "Educators spend countless hours formatting slides instead of engaging students. Students lose marks in defenses because their slides are cluttered, and founders struggle to win investors when their pitch lacks narrative clarity.",
    aboutP2: "Make Your Presentation (MYP) solves this. Rather than pasting text into generic templates, our subject researchers and designers collaborate to turn syllabus topics, papers, and business models into clear, compelling visual stories.",
    aboutPillar1Title: "Educational Rigor",
    aboutPillar1Desc: "Aligning slides accurately with national textbooks, academic syllabi, and verified sources.",
    aboutPillar2Title: "Client Respect",
    aboutPillar2Desc: "Transparent slide-based pricing, punctual deadlines, and dedicated revision support.",
    aboutPillar3Title: "Ethical Integrity",
    aboutPillar3Desc: "Structured presentations crafted from your authentic notes and materials without fabrication.",
    aboutWhoTitle: "Who We Serve",
    aboutWhoDesc: "School teachers, students from Class 1 to postgraduates, madrasa instructors, lecturers, researchers, trainers, startups, corporate leaders, and NGOs.",

    overview: "Overview",
    activeOrders: "Active Orders",
    completedOrders: "Completed Orders",
    pendingPayments: "Pending Payments",
    revisionRequests: "Revision Requests",
    status: "Status",
    deadline: "Deadline",
    price: "Price",
    actions: "Actions",
  },

  ar: {
    siteName: "Make Your Presentation",
    tagline: "موضوعك. عرضنا التقديمي.",
    secondaryTagline: "أنشئ عروضاً أفضل. علّم بفعالية. قدّم بثقة.",
    heroDescription: "من الدروس الصفية والأبحاث الجامعية إلى عروض المستثمرين — نصمم لك عروضاً تقديمية احترافية وواضحة لأي موضوع.",
    heroBrandBadge: "Make Your Presentation • MYP",
    heroBadgeFormat: "ملفات PPTX و PDF",
    heroBadgeAccuracy: "دقة منهجية عالية",
    heroBadgeRevision: "تعديلات مجانية",
    heroSlideOf: "شريحة {current} من {total}",
    heroSampleOptionsAria: "خيارات نماذج الشرائح",
    ctaCreate: "إنشاء العرض",
    ctaTellUs: "طلب مخصص",
    ctaTalkToUs: "تحدث معنا",
    ctaWhatsApp: "واتساب",
    searchPlaceholder: "عن أي عرض تقديمي تبحث؟",
    searchAria: "بحث",
    searchSuggestions: "شائع",
    searchResultsHeading: "الموضوعات والدورات المطابقة",
    searchCreateBtn: "إنشاء",
    searchTagScience: "العلوم",
    searchTagMath: "الرياضيات",
    searchTagHadith: "الحديث",
    searchTagPitchDeck: "عرض استثماري",
    noResults: "لم يتم العثور على نتائج",
    cantFind: "ألا تجد ما تبحث عنه؟",
    cantFindDesc: "أخبرنا بموضوعك وسيقوم فريقنا بإعداده بالكامل.",
    requestCustom: "طلب عرض مخصص",

    breadcrumbHome: "الرئيسية",
    navEducation: "التعليم",
    navBusiness: "الأعمال",
    navProfessional: "المهني",
    navCustom: "مخصص",
    navHowItWorks: "آلية العمل",
    navPricing: "الأسعار",
    navAbout: "عن المنصة",
    navContact: "اتصل بنا",
    navDashboard: "لوحة التحكم",
    navAdmin: "لوحة الإدارة",
    navLogin: "تسجيل الدخول",
    navRegister: "إنشاء حساب",
    navLogout: "تسجيل الخروج",
    languageLabel: "اختر اللغة",

    catEducationTitle: "التعليم والمناهج",
    catEducationDesc: "عروض مخصصة لجميع المراحل المدرسية والجامعية والمدارس الإسلامية.",
    catBusinessTitle: "الأعمال والشركات",
    catBusinessDesc: "عروض استثمارية، خطط تسويقية، وتقارير تنفيذية للشركات ورواد الأعمال.",
    catProfessionalTitle: "المهني والبحثي",
    catProfessionalDesc: "عروض لمناقشة الرسائل العلمية والمؤتمرات وورش العمل والتدريب.",
    catCustomTitle: "طلب مخصص",
    catCustomDesc: "عرض تقديمي مصمم خصيصاً لأي موضوع غير مدرج في القائمة.",
    viewAll: "عرض الكل",
    browseLabel: "تصفح",
    businessSubtitle: "عروض المستثمرين، خطط العمل والاستراتيجية",
    businessTag1: "عرض استثماري",
    businessTag2: "خطة عمل",
    businessTag3: "التسويق",
    businessTag4: "ملف الشركة",
    viewAllBusiness: "عرض جميع خدمات الأعمال",
    professionalSubtitle: "مناقشة الرسائل، الندوات والتدريب",
    professionalTag1: "مناقشة الرسائل",
    professionalTag2: "أوراق أكاديمية",
    professionalTag3: "حقائب تدريبية",
    professionalTag4: "المؤتمرات",
    viewAllProfessional: "عرض جميع الخدمات المهنية",

    levelPrePrimary: "التمهيدي ورياض الأطفال",
    levelPrimary: "المرحلة الابتدائية (١–٥)",
    levelSecondary: "المرحلة المتوسطة والثانوية (٦–١٠)",
    levelCollege: "المرحلة الثانوية العليا (١١–١٢)",
    levelUniversity: "التعليم الجامعي والدراسات العليا",
    levelTechnical: "التعليم الفني والمهني",
    levelMadrasa: "التعليم الإسلامي والمدارس الشرعية",
    levelAlia: "مدارس العالية (من الابتدائي إلى الكامل)",
    levelQawmi: "المدارس القومية (من النورانية إلى التخصص)",

    howItWorksBadge: "آلية العمل",
    howItWorksTitle: "كيف تعمل المنصة في ٥ خطوات بسيطة",
    howItWorks4Title: "عرضك التقديمي في ٤ خطوات بسيطة",
    howItWorksStep1: "٠١ — اختر",
    howItWorksStep1Desc: "حدد التصنيف، المستوى التعليمي، أو نوع الخدمة المطلوبة.",
    howItWorksStep2: "٠٢ — حدد المواصفات",
    howItWorksStep2Desc: "اذكر الموضوع وعدد الشرائح واللغة وأي شروط إضافية.",
    howItWorksStep3: "٠٣ — نقوم بالإنشاء",
    howItWorksStep3Desc: "يقوم فريقنا بالبحث وإعداد المحتوى والتصميم الاحترافي.",
    howItWorksStep4: "٠٤ — المراجعة",
    howItWorksStep4Desc: "شاهد المعاينة واطلب أي تعديل بسهولة عند الحاجة.",
    howItWorksStep5: "٠٥ — استلم العرض",
    howItWorksStep5Desc: "قم بتحميل العرض بصيغتي PPTX و PDF بكامل الجودة.",
    howStep1Short: "اختر الموضوع",
    howStep1ShortDesc: "حدد المرحلة أو المادة أو الفصل",
    howStep2Short: "أرسل التفاصيل",
    howStep2ShortDesc: "حدد عدد الشرائح واللغة والمراجع",
    howStep3Short: "التصميم والمراجعة",
    howStep3ShortDesc: "إعداد احترافي مع تعديلات مجانية",
    howStep4Short: "استلم الملفات",
    howStep4ShortDesc: "حمّل ملفات PPTX القابلة للتعديل وPDF",

    teachersTitle: "اجعل كل درس أكثر تفاعلاً وجاذبية",
    teachersSubtitle: "شرائح تدريسية ورسوم بيانية وأسئلة تفاعلية مصممة للمعلمين.",
    teachersCta: "إنشاء عرض دراسي",

    studentsTitle: "قدّم أبحاثك بكل ثقة",
    studentsSubtitle: "عروض للواجبات ومشاريع التخرج ورسائل الماجستير والدكتوراه.",
    studentsCta: "إنشاء عرضي الأكاديمي",

    businessTitle: "حوّل أفكارك التجارية إلى عروض مؤثرة",
    businessSubtitleBanner: "عروض جذب المستثمرين، خطط العمل واستراتيجيات التسويق.",
    businessCta: "إنشاء عرض الأعمال",

    whyBadge: "المميزات",
    whyChooseUsTitle: "لماذا تختار عروض MYP؟",
    whyCard1Title: "محتوى دقيق ومتخصص",
    whyCard1Desc: "مبني على مناهج ومراجع موثوقة لا مجرد قوالب جاهزة.",
    whyCard2Title: "تصميم عصري راقٍ",
    whyCard2Desc: "خطوط متناسقة ورسوم توضيحية واضحة ومرتبة.",
    whyCard3Title: "إتقان متعدد اللغات",
    whyCard3Desc: "دعم احترافي للعربية بالتشكيل والبنغالية والإنجليزية.",
    whyCard4Title: "تسليم سريع وتعديلات مرنة",
    whyCard4Desc: "تسليم خلال ٢٤–٤٨ ساعة مع دعم كامل للمراجعات.",

    faqBadge: "الأسئلة الشائعة",
    faqTitle: "أكثر الأسئلة تكراراً",
    faqViewAll: "عرض جميع الأسئلة الشائعة",

    finalCtaTitle: "أخبرنا بموضوعك، واترك تصميم العرض علينا.",
    finalCtaDesc: "ابدأ طلبك اليوم أو تواصل مباشرة مع فريقنا عبر واتساب.",

    footerTagline: "MYP • موضوعك. عرضنا التقديمي.",
    footerDesc: "من الدروس الصفية والأبحاث الجامعية إلى استراتيجيات الأعمال والتدريب المهني — نحول أفكارك إلى عروض تقديمية واضحة وجذابة.",
    footerPhoneLabel: "الهاتف",
    footerEmailLabel: "البريد الإلكتروني",
    footerFacebookLabel: "فيسبوك",
    footerSupportTitle: "الدعم والمعلومات",
    footerEduPrimary: "المرحلة الابتدائية (١–٥)",
    footerEduSecondary: "المرحلة الثانوية (٦–١٠)",
    footerEduCollege: "الثانوية العليا / الكلية",
    footerEduUniversity: "الجامعة والرسائل العلمية",
    footerEduMadrasa: "مدارس العالية والقومية",
    footerEduTechnical: "التعليم الفني والمهني",
    footerBizPitch: "عروض جذب المستثمرين",
    footerBizPlan: "خطط العمل والاستراتيجية",
    footerBizMarketing: "عروض التسويق والنمو",
    footerBizProfile: "الملف التعريفي للشركة",
    footerBizSales: "عروض المبيعات والعملاء",
    footerBizFinancial: "التوقعات والتقارير المالية",
    footerLinkFaq: "الأسئلة الشائعة",
    footerLinkPrivacy: "سياسة الخصوصية",
    footerLinkTerms: "الشروط والأحكام",
    footerLinkRefund: "سياسة الاسترداد",
    footerRights: "جميع الحقوق محفوظة.",
    footerMarketBd: "السوق الرئيسي: بنغلاديش",
    footerWorldwide: "خدمة متاحة عالمياً",
    footerAdminPortal: "بوابة الإدارة",

    orderPageBadge: "نظام الطلب المباشر",
    orderTitle: "أنشئ عرضك التقديمي",
    orderPageDesc: "اختر موضوعك الدراسي أو صف متطلباتك بدقة، وسيتولى فريقنا البحث والتنظيم والتصميم البصري.",
    customPageBadge: "المسار ب: أخبرنا بما تحتاج",
    customPageTitle: "لا تجد الموضوع الذي تبحث عنه؟",
    customPageDesc: "أخبرنا بمتطلباتك وسيقوم فريقنا بصياغة عرض تقديمي مميز يلائم موضوعك وملاحظاتك بدقة.",
    wizardPathA: "المسار أ — تصفح المناهج والخدمات",
    wizardPathB: "المسار ب — صف طلبك بحرية",
    wizardStepCounter: "الخطوة {current} من {total}",
    wizardStep0Browse: "المنهج والموضوع",
    wizardStep0Freeform: "الموضوع والفكرة",
    wizardStep1Title: "الشرائح واللغة ونمط التصميم",
    wizardStep2Title: "الهدف وإرشادات المحتوى",
    wizardStep3Title: "ملفات المراجع والميزات",
    wizardStep4Title: "بيانات التواصل والسرعة",
    wizardStep5Title: "المراجعة والإرسال",
    wizardFreeformHeading: "صف العرض التقديمي المطلوب بأسلوبك",
    wizardFreeformHint: "لا حاجة للتنقل بين القوائم؛ اكتب ببساطة ما تريد (مثلاً: درس علوم الصف السابع عن التغير المناخي في ٢٠ شريحة بالعربية مع رسوم توضيحية).",
    wizardTopicTitleLabel: "عنوان العرض / الموضوع الأساسي",
    wizardTopicTitlePlaceholder: "مثل: البناء الضوئي، استراتيجية دخول السوق، مناقشة رسالة...",
    wizardIncludeLabel: "ما الذي ينبغي تضمينه في العرض؟",
    wizardIncludePlaceholder: "اذكر الجمهور المستهدف، النقاط الأساسية، الفصول أو التعليمات الخاصة...",
    wizardSelectCategoryLabel: "١. اختر التصنيف",
    wizardEducationLevelLabel: "المرحلة التعليمية",
    wizardClassGradeLabel: "الصف / السنة / المرحلة",
    wizardClassGradePlaceholder: "مثل: الصف الخامس، الصف الثامن، دورة الحديث، السنة الثالثة...",
    wizardSubjectLabel: "المادة / الدورة / اسم الخدمة",
    wizardSubjectPlaceholder: "مثل: العلوم، الفيزياء، عرض استثماري، الحديث...",
    wizardChapterTopicLabel: "الفصل / الموضوع / عنوان العرض",
    wizardChapterTopicPlaceholder: "مثل: جسم الإنسان، البناء الضوئي، قواعد البيانات...",
    wizardRecommendedHeading: "باقات الشرائح الموصى بها لهذا الموضوع:",
    wizardPkgClassroom: "عرض صفي",
    wizardPkgClassroomDesc: "١٥ شريحة • محاضرة قياسية",
    wizardPkgAcademic: "أكاديمي مفصّل",
    wizardPkgAcademicDesc: "٢٠ شريحة • رسوم ومخططات معمّقة",
    wizardPkgWorkshop: "ورشة عمل شاملة",
    wizardPkgWorkshopDesc: "٢٥ شريحة • اختبارات وأنشطة",
    wizardSlidesWord: "شريحة",
    wizardCustomLabel: "مخصص",
    wizardCustomSlidesPlaceholder: "أدخل عدد الشرائح",
    wizardPresentationLangLabel: "لغة العرض التقديمي",
    wizardDesignStyleLabel: "نمط التصميم البصري",
    wizardPurposeLabel: "الغرض من العرض",
    wizardRequirementsHeading: "أخبرنا بدقة بما تريده داخل العرض",
    wizardRequirementsHint: "حدد الفصول الدراسية، القوانين الأساسية، الرسوم المطلوبة، أو مدة العرض.",
    wizardRequirementsPlaceholder: "مثال: يرجى توضيح أعضاء الجهاز الهضمي برسوم مسماة مع ٣ أسئلة للطلاب في النهاية...",
    wizardUploadHeading: "رفع الملفات المرجعية (PDF, DOCX, PPTX, صور)",
    wizardUploadHint: "ارفع المنهج أو صور الكتاب أو الملاحظات (الحد الأقصى 50MB لكل ملف).",
    wizardUploadDropzone: "انقر لاختيار الملفات أو اسحبها وأفلتها هنا",
    wizardFeaturesHeading: "الميزات والعناصر الإضافية المطلوبة",
    wizardUrgencyHeading: "سرعة التسليم والجدول الزمني",
    wizardUrgencyStandard: "تسليم قياسي",
    wizardUrgencyStandardTime: "٣–٤ أيام عمل",
    wizardUrgencyStandardRate: "السعر الاعتيادي",
    wizardUrgencyUrgent: "تسليم عاجل",
    wizardUrgencyUrgentTime: "أولوية خلال ٢٤–٤٨ ساعة",
    wizardUrgencyUrgentRate: "+٤٠٪ رسوم الاستعجال",
    wizardUrgencyCustom: "موعد مخصص",
    wizardUrgencyCustomTime: "حدد التاريخ المناسب لك",
    wizardUrgencyCustomRate: "حسب الاتفاق",
    wizardContactHeading: "بيانات العميل والإشعارات",
    wizardFullNameLabel: "الاسم الكامل *",
    wizardFullNamePlaceholder: "مثل: أحمد المنصور / سارة محمد",
    wizardPhoneLabel: "رقم الهاتف *",
    wizardWhatsAppLabel: "رقم الواتساب (للتحديثات الفورية)",
    wizardEmailLabel: "البريد الإلكتروني (اختياري)",
    wizardReviewTopic: "موضوع العرض",
    wizardReviewCategory: "التصنيف / المستوى",
    wizardReviewSlidesLang: "عدد الشرائح واللغة",
    wizardReviewStyle: "نمط التصميم",
    wizardReviewUrgency: "السرعة والموعد",
    wizardReviewCustomer: "العميل",
    wizardReviewFeatures: "الميزات المختارة",
    wizardEstimatedQuote: "التسعير التقديري الشفاف",
    wizardQuoteBase: "الأساسي",
    wizardQuoteAddons: "الإضافات",
    wizardQuoteNote: "يقوم فريقنا بمراجعة المتطلبات وتأكيد السعر النهائي قبل أي دفعة مالية.",
    wizardSubmitting: "جارٍ إرسال الطلب...",
    wizardErrFreeform: "يرجى إدخال الموضوع أو وصف متطلبات العرض التقديمي.",
    wizardErrTopic: "يرجى اختيار أو كتابة الموضوع أو المادة.",
    wizardErrName: "يرجى إدخال اسمك الكامل.",
    wizardErrPhone: "يرجى إدخال رقم الهاتف أو الواتساب.",
    wizardConfirmWhatsApp: "تأكيد الطلب عبر واتساب",
    wizardGoDashboard: "الانتقال إلى لوحة التحكم",
    wizardStatusReceived: "تم استلام الطلب (قيد المراجعة)",

    stepCategory: "التصنيف",
    stepContext: "المستوى / المجال",
    stepSubject: "المادة / الدورة",
    stepTopic: "الفصل / الموضوع",
    stepPurpose: "هدف العرض",
    stepSlides: "عدد الشرائح",
    stepLanguage: "اللغة",
    stepDesign: "نمط التصميم",
    stepRequirements: "شروط المحتوى",
    stepReferences: "الملفات والمراجع",
    stepFeatures: "ميزات إضافية",
    stepContact: "بيانات العميل",
    stepReview: "المراجعة والإرسال",

    btnNext: "التالي",
    btnBack: "السابق",
    btnSubmitOrder: "إرسال طلب العرض التقديمي",
    orderReceivedTitle: "تم استلام طلبك بنجاح!",
    orderReceivedDesc: "فريقنا يراجع متطلباتك وسنتواصل معك عبر واتساب أو البريد الإلكتروني قريباً.",
    yourOrderId: "رقم الطلب",
    viewOrder: "عرض تفاصيل الطلب",
    orderSummary: "ملخص الطلب",

    pricingBadge: "تسعير عادل وشفاف",
    pricingTitle: "أسعار مرنة وعادلة لكل عرض تقديمي",
    pricingSubtitle: "لا توجد اشتراكات شهرية ملزمة. تدفع فقط مقابل الشرائح والبحث المتخصص الذي تحتاجه فعلاً.",
    pricingMostPopular: "الأكثر طلباً",
    pricingStartingFrom: "يبدأ من",
    pricingPerSlide: "/ شريحة",
    pricingFactorsTitle: "كيف نحدد التسعير الدقيق",
    pricingFactorsSubtitle: "يُحتسب السعر بموضوعية بناءً على أربعة عوامل واضحة:",
    pricingBulkText: "هل تحتاج عدة عروض لمدرسة أو قسم جامعي أو شركة كاملة؟",
    pricingBulkCta: "اطلب تسعيراً مؤسسياً خاصاً",

    hiwPageBadge: "خطوات الإنتاج",
    hiwPageTitle: "كيف تعمل منصة Make Your Presentation",
    hiwPageSubtitle: "بسّطنا عملية تصميم العروض التقديمية في ٥ خطوات واضحة وموثوقة توفر لك ساعات من التنسيق اليدوي.",
    hiwPageCtaTitle: "هل أنت مستعد لتجربة أسهل طريقة لإنشاء عرضك؟",
    hiwPageCtaDesc: "ابدأ خلال أقل من دقيقتين دون الحاجة لبرامج معقدة أو اشتراكات.",

    eduPageBadge: "دليل المناهج",
    eduPageTitle: "العروض التعليمية حسب المرحلة والمنهج",
    eduPageDesc: "اختر مرحلتك التعليمية لتصفح الصفوف والمواد والفصول، حيث تُصمم كل شريحة وفق معايير الكتب المنهجية.",
    eduActiveSystems: "الأنظمة التعليمية المتاحة:",
    eduBrowseSubjects: "تصفح المواد",
    eduOrderDeck: "اطلب العرض",
    eduStagesSuffix: "مراحل / صفوف",
    eduMultipleDisciplines: "تخصصات متعددة",
    eduMoreStages: "مراحل أخرى...",
    eduCantFindHeading: "ألا تجد منهجك أو مادتك التعليمية؟",
    eduCantFindSub: "نصمم عروضاً مخصصة لأي منهج دراسي أو كتاب أو قسم أكاديمي.",

    bizPageBadge: "خدمات الشركات والريادة",
    bizPageTitle: "عروض الأعمال والمستثمرين",
    bizPageDesc: "حوّل استراتيجيتك وأرقام نموك ورؤيتك إلى عروض تقديمية مقنعة ومؤثرة أمام المستثمرين ومجالس الإدارة.",
    bizExecutiveTag: "عرض تنفيذي",
    bizOrderPrefix: "اطلب عرض",
    bizNdaBadge: "سرية تامة واتفاقية عدم إفصاح",
    bizNdaTitle: "هل تحتاج عرضاً مؤسسياً مخصصاً لشركتك؟",
    bizNdaDesc: "نعمل تحت اتفاقيات سرية صارمة مع القيادات التنفيذية والمؤسسين والمستشارين لإعداد عروض استراتيجية رفيعة المستوى.",
    bizNdaCta: "اطلب عرضاً تنفيذياً",

    proPageBadge: "المناقشات الأكاديمية وورش العمل",
    proPageTitle: "العروض المهنية والبحثية",
    proPageDesc: "عروض عالية الدقة للمؤتمرات العلمية، مناقشة رسائل الماجستير والدكتوراه، التدريب المهني ومقترحات المنظمات.",
    proOrderPrefix: "اطلب",
    proIntegrityBadge: "ميثاق الأمانة العلمية والتوثيق",
    proIntegrityTitle: "معايير أخلاقية رفيعة للعروض البحثية",
    proIntegrityDesc: "يقوم خبراؤنا بتنظيم نتائجك الأصلية وملاحظاتك البحثية في سرد بصري واضح ودقيق دون أي انتحال علمي.",

    contactBadge: "الدعم المباشر والاستفسارات",
    contactTitle: "تواصل مع Make Your Presentation",
    contactDesc: "هل لديك سؤال حول عرض قادم أو أسعار المؤسسات أو المناهج؟ تواصل معنا عبر واتساب أو الهاتف أو البريد الإلكتروني أو النموذج.",
    contactFastest: "أسرع وسيلة تواصل",
    contactWhatsappTitle: "دعم واتساب",
    contactWhatsappDesc: "أرسل موضوعك أو رسالة صوتية أو صور الكتاب لتحصل على رد فوري.",
    contactDirectCall: "اتصال مباشر",
    contactDirectCallDesc: "خط مباشر للاستفسارات العاجلة وتأكيد الطلبات.",
    contactOfficialEmail: "البريد الرسمي",
    contactOfficialEmailDesc: "لإرسال الوثائق المؤسسية والأبحاث وطلبات العروض.",
    contactOfficialPage: "الصفحة الرسمية",
    contactFacebookDesc: "تابعنا لنصائح تصميم العروض وتحديثات المنصة.",
    contactFormTitle: "أرسل لنا رسالة",
    contactFormSubtitle: "أكمل البيانات التالية وسيتواصل معك فريقنا في أقرب وقت.",
    contactSentTitle: "تم إرسال رسالتك بنجاح",
    contactSentDesc: "شكراً لتواصلك! استلم فريقنا رسالتك وسنرد عليك قريباً عبر الهاتف أو البريد.",
    contactSendAnother: "إرسال رسالة أخرى",
    contactSubjectLabel: "الموضوع / الاستفسار",
    contactMessageLabel: "رسالتك أو متطلباتك *",
    contactSendBtn: "إرسال الرسالة",

    aboutBadge: "رسالتنا ومعاييرنا",
    aboutTitle: "عن Make Your Presentation",
    aboutHeading: "جسر بين الفهم المنهجي العميق والتواصل البصري الاحترافي",
    aboutP1: "يقضي المعلمون ساعات طويلة في تنسيق الشرائح بدلاً من التفاعل مع طلابهم، ويفقد الطلاب درجات في المناقشات بسبب تزاحم الشرائح، بينما يخسر رواد الأعمال فرص التمويل حين تفتقر عروضهم لوضوح السرد.",
    aboutP2: "تأسست Make Your Presentation (MYP) لحل هذه المشكلة؛ حيث يتعاون باحثونا المختصون مع مصممي العروض لتحويل المناهج والأبحاث وخطط الأعمال إلى شرائح واضحة وجذابة.",
    aboutPillar1Title: "الدقة التعليمية",
    aboutPillar1Desc: "مطابقة دقيقة للكتب المنهجية والمصادر العلمية الموثوقة.",
    aboutPillar2Title: "احترام العميل",
    aboutPillar2Desc: "أسعار شفافة لكل شريحة، التزام صارم بالمواعيد، ودعم كامل للتعديلات.",
    aboutPillar3Title: "النزاهة والأصالة",
    aboutPillar3Desc: "تصميم عروض منظمة انطلاقاً من ملاحظاتك ومحتواك الأصيل.",
    aboutWhoTitle: "من نخدم",
    aboutWhoDesc: "المعلمون، الطلاب من الابتدائية حتى الدراسات العليا، أساتذة المدارس الشرعية، الباحثون، المدربون، الشركات الناشئة والمنظمات.",

    overview: "نظرة عامة",
    activeOrders: "الطلبات النشطة",
    completedOrders: "الطلبات المكتملة",
    pendingPayments: "دفعات معلقة",
    revisionRequests: "طلبات التعديل",
    status: "الحالة",
    deadline: "الموعد النهائي",
    price: "السعر",
    actions: "الإجراءات",
  },

  ru: {
    siteName: "Make Your Presentation",
    tagline: "Ваша тема. Наша презентация.",
    secondaryTagline: "Создавайте лучшие презентации. Преподавайте и выступайте уверенно.",
    heroDescription: "От школьных уроков и научных исследований до инвесторских питч-деков — убедительные и стильные презентации на любую тему.",
    heroBrandBadge: "Make Your Presentation • MYP",
    heroBadgeFormat: "Редактируемый PPTX и PDF",
    heroBadgeAccuracy: "Точность по программе",
    heroBadgeRevision: "Бесплатные правки",
    heroSlideOf: "Слайд {current} из {total}",
    heroSampleOptionsAria: "Примеры слайдов",
    ctaCreate: "Создать презентацию",
    ctaTellUs: "Индивидуальный заказ",
    ctaTalkToUs: "Связаться",
    ctaWhatsApp: "WhatsApp",
    searchPlaceholder: "Какую презентацию вы ищете?",
    searchAria: "Поиск",
    searchSuggestions: "Популярное",
    searchResultsHeading: "Подходящие темы и курсы",
    searchCreateBtn: "Создать",
    searchTagScience: "Наука",
    searchTagMath: "Математика",
    searchTagHadith: "Хадисы",
    searchTagPitchDeck: "Питч-дек",
    noResults: "Ничего не найдено",
    cantFind: "Не нашли нужную тему?",
    cantFindDesc: "Расскажите вашу задачу — наша команда создаст презентацию с нуля.",
    requestCustom: "Заказать индивидуальную",

    breadcrumbHome: "Главная",
    navEducation: "Образование",
    navBusiness: "Бизнес",
    navProfessional: "Профи",
    navCustom: "Спецзаказ",
    navHowItWorks: "Как это работает",
    navPricing: "Тарифы",
    navAbout: "О нас",
    navContact: "Контакты",
    navDashboard: "Личный кабинет",
    navAdmin: "Панель управления",
    navLogin: "Войти",
    navRegister: "Регистрация",
    navLogout: "Выйти",
    languageLabel: "Выбрать язык",

    catEducationTitle: "Образование и учеба",
    catEducationDesc: "Презентации для школ, колледжей, вузов и медресе по учебным программам.",
    catBusinessTitle: "Бизнес и стартапы",
    catBusinessDesc: "Питч-деки, бизнес-планы, маркетинговые стратегии и корпоративные отчеты.",
    catProfessionalTitle: "Профессиональные и научные",
    catProfessionalDesc: "Защита дипломов, научные конференции, семинары и корпоративные тренинги.",
    catCustomTitle: "Специальный заказ",
    catCustomDesc: "Презентации любой сложности по индивидуальному техническому заданию.",
    viewAll: "Смотреть все",
    browseLabel: "Открыть",
    businessSubtitle: "Питч-деки, бизнес-планы и стратегии",
    businessTag1: "Питч-дек",
    businessTag2: "Бизнес-план",
    businessTag3: "Маркетинг",
    businessTag4: "Профиль компании",
    viewAllBusiness: "Все бизнес-услуги",
    professionalSubtitle: "Защита диссертаций, семинары и тренинги",
    professionalTag1: "Защита диплома",
    professionalTag2: "Научная статья",
    professionalTag3: "Учебный курс",
    professionalTag4: "Конференция",
    viewAllProfessional: "Все профессиональные услуги",

    levelPrePrimary: "Дошкольное образование",
    levelPrimary: "Начальная школа (1–5 классы)",
    levelSecondary: "Средняя школа (6–10 классы)",
    levelCollege: "Старшая школа и колледж (11–12)",
    levelUniversity: "Высшее образование и наука",
    levelTechnical: "Техническое и профтехобразование",
    levelMadrasa: "Исламское образование (Медресе)",
    levelAlia: "Медресе Алия",
    levelQawmi: "Медресе Кауми",

    howItWorksBadge: "Процесс",
    howItWorksTitle: "Как мы работаем за 5 простых шагов",
    howItWorks4Title: "Ваша презентация за 4 простых шага",
    howItWorksStep1: "01 — Выберите",
    howItWorksStep1Desc: "Выберите категорию, уровень образования или направление услуги.",
    howItWorksStep2: "02 — Опишите",
    howItWorksStep2Desc: "Укажите тему, число слайдов, язык и необходимые акценты.",
    howItWorksStep3: "03 — Мы создаем",
    howItWorksStep3Desc: "Наша команда исследует материал и разрабатывает дизайн.",
    howItWorksStep4: "04 — Проверка",
    howItWorksStep4Desc: "Ознакомьтесь с превью и при необходимости запросите правки.",
    howItWorksStep5: "05 — Получите файлы",
    howItWorksStep5Desc: "Скачайте готовые файлы PPTX и PDF в высоком качестве.",
    howStep1Short: "Выбор темы",
    howStep1ShortDesc: "Выберите класс, предмет или главу",
    howStep2Short: "Детали заказа",
    howStep2ShortDesc: "Укажите число слайдов и материалы",
    howStep3Short: "Дизайн и превью",
    howStep3ShortDesc: "Профессиональная верстка и правки",
    howStep4Short: "Готовые файлы",
    howStep4ShortDesc: "Получите редактируемый PPTX и PDF",

    teachersTitle: "Сделайте каждый урок по-настоящему увлекательным",
    teachersSubtitle: "Лекционные слайды, схемы, инфографика и тесты для преподавателей.",
    teachersCta: "Заказать слайды для урока",

    studentsTitle: "Выступайте уверенно",
    studentsSubtitle: "Защита дипломов, курсовых, доклады на конференциях и семинарах.",
    studentsCta: "Заказать презентацию для учебы",

    businessTitle: "Воплощайте бизнес-идеи в убедительные слайды",
    businessSubtitleBanner: "Питч-деки для инвесторов, бизнес-планы и презентации для клиентов.",
    businessCta: "Создать бизнес-презентацию",

    whyBadge: "Преимущества",
    whyChooseUsTitle: "Почему выбирают презентации MYP?",
    whyCard1Title: "Глубокая проработка темы",
    whyCard1Desc: "Точное соответствие учебным планам и проверенным источникам.",
    whyCard2Title: "Современный дизайн",
    whyCard2Desc: "Чистая типографика, авторские схемы и наглядная визуализация.",
    whyCard3Title: "Мультиязычность",
    whyCard3Desc: "Безупречная верстка на бенгальском, английском, арабском и русском языках.",
    whyCard4Title: "Быстрые сроки и правки",
    whyCard4Desc: "Готовность за 24–48 часов с поддержкой бесплатных доработок.",

    faqBadge: "Вопросы и ответы",
    faqTitle: "Часто задаваемые вопросы",
    faqViewAll: "Посмотреть все вопросы и ответы",

    finalCtaTitle: "Назовите тему — остальное мы сделаем за вас.",
    finalCtaDesc: "Оформите заказ прямо сейчас или напишите нашим специалистам в WhatsApp.",

    footerTagline: "MYP • Ваша тема. Наша презентация.",
    footerDesc: "От школьных уроков до университетских исследований, от бизнес-стратегий до корпоративных тренингов — мы превращаем идеи в ясные и выразительные презентации.",
    footerPhoneLabel: "Телефон",
    footerEmailLabel: "Почта",
    footerFacebookLabel: "Facebook",
    footerSupportTitle: "Поддержка и информация",
    footerEduPrimary: "Начальная школа (1–5 классы)",
    footerEduSecondary: "Средняя школа (6–10 классы)",
    footerEduCollege: "Старшая школа и колледж",
    footerEduUniversity: "Вузы и защита дипломов",
    footerEduMadrasa: "Медресе Алия и Кауми",
    footerEduTechnical: "Техническое образование",
    footerBizPitch: "Питч-деки для инвесторов",
    footerBizPlan: "Бизнес-планы и стратегии",
    footerBizMarketing: "Маркетинговые презентации",
    footerBizProfile: "Профиль компании и портфолио",
    footerBizSales: "Коммерческие предложения",
    footerBizFinancial: "Финансовые прогнозы и отчеты",
    footerLinkFaq: "Частые вопросы (FAQ)",
    footerLinkPrivacy: "Политика конфиденциальности",
    footerLinkTerms: "Условия использования",
    footerLinkRefund: "Политика возврата",
    footerRights: "Все права защищены.",
    footerMarketBd: "Основной рынок: Бангладеш",
    footerWorldwide: "Доступно по всему миру",
    footerAdminPortal: "Панель администратора",

    orderPageBadge: "Конструктор заказа",
    orderTitle: "Создайте вашу презентацию",
    orderPageDesc: "Выберите тему из программы или опишите свои требования. Наша команда возьмет на себя исследование, структуру и дизайн.",
    customPageBadge: "Путь Б: Расскажите, что вам нужно",
    customPageTitle: "Не нашли нужную тему?",
    customPageDesc: "Опишите свою задачу — мы создадим презентацию точно по вашей теме, программе или конспектам.",
    wizardPathA: "ПУТЬ А — Выбор из каталога программ",
    wizardPathB: "ПУТЬ Б — Свободное описание задачи",
    wizardStepCounter: "Шаг {current} из {total}",
    wizardStep0Browse: "Программа и тема",
    wizardStep0Freeform: "Тема и идея",
    wizardStep1Title: "Слайды, язык и стиль",
    wizardStep2Title: "Цель и требования к контенту",
    wizardStep3Title: "Исходные файлы и опции",
    wizardStep4Title: "Контакты и сроки",
    wizardStep5Title: "Проверка и отправка",
    wizardFreeformHeading: "Опишите презентацию своими словами",
    wizardFreeformHint: "Не нужно искать по категориям — просто напишите задачу (например: «Урок биологии для 7 класса, 20 слайдов со схемами»).",
    wizardTopicTitleLabel: "Название презентации / Основная тема",
    wizardTopicTitlePlaceholder: "Например: Фотосинтез, Стратегия выхода на рынок, Защита диплома...",
    wizardIncludeLabel: "Что нужно включить в презентацию?",
    wizardIncludePlaceholder: "Укажите аудиторию, ключевые тезисы, главы или особые требования...",
    wizardSelectCategoryLabel: "1. Выберите категорию",
    wizardEducationLevelLabel: "Уровень образования",
    wizardClassGradeLabel: "Класс / Курс / Группа",
    wizardClassGradePlaceholder: "Например: 5 класс, 8 класс, 3 курс...",
    wizardSubjectLabel: "Предмет / Курс / Услуга",
    wizardSubjectPlaceholder: "Например: Физика, Наука, Питч-дек, Хадисы...",
    wizardChapterTopicLabel: "Глава / Тема / Заголовок",
    wizardChapterTopicPlaceholder: "Например: Строение человека, Фотосинтез, Нормализация БД...",
    wizardRecommendedHeading: "Рекомендуемые пакеты слайдов для этой темы:",
    wizardPkgClassroom: "Учебный пакет",
    wizardPkgClassroomDesc: "15 слайдов • Стандартный урок",
    wizardPkgAcademic: "Углубленный академический",
    wizardPkgAcademicDesc: "20 слайдов • Схемы и графики",
    wizardPkgWorkshop: "Мастер-воркшоп",
    wizardPkgWorkshopDesc: "25 слайдов • Квиз и задания",
    wizardSlidesWord: "слайдов",
    wizardCustomLabel: "Свое",
    wizardCustomSlidesPlaceholder: "Введите число слайдов",
    wizardPresentationLangLabel: "Язык презентации",
    wizardDesignStyleLabel: "Стиль оформления",
    wizardPurposeLabel: "Цель и формат выступления",
    wizardRequirementsHeading: "Уточните, что именно должно быть на слайдах",
    wizardRequirementsHint: "Укажите главы учебника, формулы, нужные схемы или регламент выступления.",
    wizardRequirementsPlaceholder: "Например: Сделайте акцент на схемах с подписями и добавьте 3 проверочных вопроса в конце...",
    wizardUploadHeading: "Загрузите исходные материалы (PDF, DOCX, PPTX, фото)",
    wizardUploadHint: "Прикрепите программу, фото страниц учебника или черновик (до 50 МБ на файл).",
    wizardUploadDropzone: "Нажмите для выбора файлов или перетащите их сюда",
    wizardFeaturesHeading: "Дополнительные элементы и функции",
    wizardUrgencyHeading: "Сроки выполнения и срочность",
    wizardUrgencyStandard: "Стандартный срок",
    wizardUrgencyStandardTime: "3–4 рабочих дня",
    wizardUrgencyStandardRate: "Базовый тариф",
    wizardUrgencyUrgent: "Срочный заказ",
    wizardUrgencyUrgentTime: "Приоритет за 24–48 часов",
    wizardUrgencyUrgentRate: "+40% за срочность",
    wizardUrgencyCustom: "Гибкий график",
    wizardUrgencyCustomTime: "К выбранной дате",
    wizardUrgencyCustomRate: "По согласованию",
    wizardContactHeading: "Контактные данные заказчика",
    wizardFullNameLabel: "Ваше полное имя *",
    wizardFullNamePlaceholder: "Например: Алексей Петров / Сара Ахмед",
    wizardPhoneLabel: "Номер телефона *",
    wizardWhatsAppLabel: "Номер WhatsApp (для быстрой связи)",
    wizardEmailLabel: "Электронная почта (необязательно)",
    wizardReviewTopic: "Тема презентации",
    wizardReviewCategory: "Категория / Уровень",
    wizardReviewSlidesLang: "Слайды и язык",
    wizardReviewStyle: "Стиль дизайна",
    wizardReviewUrgency: "Срочность и срок",
    wizardReviewCustomer: "Заказчик",
    wizardReviewFeatures: "Выбранные опции",
    wizardEstimatedQuote: "Предварительный расчет стоимости",
    wizardQuoteBase: "База",
    wizardQuoteAddons: "Дополнения",
    wizardQuoteNote: "Окончательная стоимость подтверждается менеджером после изучения задания до оплаты.",
    wizardSubmitting: "Отправка заявки...",
    wizardErrFreeform: "Пожалуйста, укажите тему или опишите требования к презентации.",
    wizardErrTopic: "Пожалуйста, укажите предмет или тему презентации.",
    wizardErrName: "Пожалуйста, введите ваше имя.",
    wizardErrPhone: "Пожалуйста, укажите номер телефона или WhatsApp.",
    wizardConfirmWhatsApp: "Подтвердить заказ в WhatsApp",
    wizardGoDashboard: "Перейти в личный кабинет",
    wizardStatusReceived: "Заявка принята (на проверке)",

    stepCategory: "Категория",
    stepContext: "Уровень / Сфера",
    stepSubject: "Предмет / Курс",
    stepTopic: "Глава / Тема",
    stepPurpose: "Цель выступления",
    stepSlides: "Количество слайдов",
    stepLanguage: "Язык",
    stepDesign: "Стиль оформления",
    stepRequirements: "Требования к содержанию",
    stepReferences: "Исходные файлы и материалы",
    stepFeatures: "Дополнительные опции",
    stepContact: "Контакты",
    stepReview: "Проверка и отправка",

    btnNext: "Далее",
    btnBack: "Назад",
    btnSubmitOrder: "Отправить заявку",
    orderReceivedTitle: "Ваш заказ успешно принят!",
    orderReceivedDesc: "Мы изучаем материалы и скоро свяжемся с вами в WhatsApp или по почте.",
    yourOrderId: "Номер заказа",
    viewOrder: "Посмотреть заказ",
    orderSummary: "Итог заказа",

    pricingBadge: "Честные и прозрачные тарифы",
    pricingTitle: "Гибкая стоимость под объем вашей задачи",
    pricingSubtitle: "Никаких скрытых платежей и подписок. Вы платите только за точное число слайдов и глубину проработки.",
    pricingMostPopular: "Популярный выбор",
    pricingStartingFrom: "От",
    pricingPerSlide: "/ слайд",
    pricingFactorsTitle: "Из чего складывается точная цена",
    pricingFactorsSubtitle: "Стоимость рассчитывается объективно по четырем понятным критериям:",
    pricingBulkText: "Нужна серия презентаций для школы, кафедры или компании?",
    pricingBulkCta: "Запросить корпоративный расчет",

    hiwPageBadge: "Этапы работы",
    hiwPageTitle: "Как работает Make Your Presentation",
    hiwPageSubtitle: "Мы выстроили понятный и прозрачный процесс из 5 шагов, который экономит вам часы ручной верстки.",
    hiwPageCtaTitle: "Готовы заказать презентацию без лишних хлопот?",
    hiwPageCtaDesc: "Оформление занимает меньше двух минут — без сложных программ и подписок.",

    eduPageBadge: "Каталог программ",
    eduPageTitle: "Учебные презентации по уровням и программам",
    eduPageDesc: "Выберите уровень образования, чтобы открыть классы, предметы и главы. Все слайды соответствуют учебным стандартам.",
    eduActiveSystems: "Активные системы:",
    eduBrowseSubjects: "Смотреть предметы",
    eduOrderDeck: "Заказать",
    eduStagesSuffix: "классов / этапов",
    eduMultipleDisciplines: "Разные дисциплины",
    eduMoreStages: "и другие этапы...",
    eduCantFindHeading: "Не нашли нужную программу или предмет?",
    eduCantFindSub: "Мы создаем индивидуальные презентации для любой учебной программы и кафедры.",

    bizPageBadge: "Решения для бизнеса и стартапов",
    bizPageTitle: "Бизнес-презентации и инвесторские питч-деки",
    bizPageDesc: "Превратите бизнес-модель, метрики и стратегию в убедительные презентации для инвесторов, советов директоров и клиентов.",
    bizExecutiveTag: "Бизнес-дек",
    bizOrderPrefix: "Заказать:",
    bizNdaBadge: "Конфиденциально и под NDA",
    bizNdaTitle: "Нужна эксклюзивная корпоративная презентация?",
    bizNdaDesc: "Мы работаем по соглашению о неразглашении (NDA) с руководителями, основателями и консультантами.",
    bizNdaCta: "Заказать корпоративный дек",

    proPageBadge: "Научные защиты и тренинги",
    proPageTitle: "Профессиональные и научные презентации",
    proPageDesc: "Точные и структурированные презентации для научных конференций, защиты диссертаций, корпоративного обучения и НКО.",
    proOrderPrefix: "Заказать:",
    proIntegrityBadge: "Академическая этика и цитирование",
    proIntegrityTitle: "Этические стандарты научных презентаций",
    proIntegrityDesc: "Наши специалисты структурируют ваши оригинальные исследования и заметки в убедительный визуальный доклад без плагиата.",

    contactBadge: "Прямая поддержка",
    contactTitle: "Связаться с Make Your Presentation",
    contactDesc: "Есть вопросы о заказе, групповых скидках или учебной программе? Напишите нам в WhatsApp, позвоните или заполните форму.",
    contactFastest: "Самый быстрый способ",
    contactWhatsappTitle: "Поддержка в WhatsApp",
    contactWhatsappDesc: "Отправьте тему, голосовое сообщение или фото учебника для быстрого ответа.",
    contactDirectCall: "Прямой звонок",
    contactDirectCallDesc: "Горячая линия для срочных вопросов и подтверждения заказов.",
    contactOfficialEmail: "Официальная почта",
    contactOfficialEmailDesc: "Для корпоративных документов, научных работ и запросов предложений.",
    contactOfficialPage: "Официальная страница",
    contactFacebookDesc: "Подписывайтесь на советы по дизайну презентаций и новости платформы.",
    contactFormTitle: "Напишите нам сообщение",
    contactFormSubtitle: "Заполните форму ниже, и наша команда оперативно свяжется с вами.",
    contactSentTitle: "Сообщение успешно отправлено",
    contactSentDesc: "Спасибо! Мы получили ваше обращение и скоро ответим по телефону или почте.",
    contactSendAnother: "Отправить еще сообщение",
    contactSubjectLabel: "Тема обращения",
    contactMessageLabel: "Ваше сообщение или требования *",
    contactSendBtn: "Отправить запрос",

    aboutBadge: "Наша миссия и стандарты",
    aboutTitle: "О Make Your Presentation",
    aboutHeading: "Соединяем глубокое знание предмета с визуальным мастерством",
    aboutP1: "Преподаватели тратят часы на оформление слайдов вместо работы с учениками, студенты теряют баллы из-за перегруженных презентаций, а стартапы упускают инвестиции из-за неясной подачи.",
    aboutP2: "Make Your Presentation (MYP) решает эту задачу: наши исследователи и дизайнеры вместе превращают учебные программы, научные труды и бизнес-модели в ясные и запоминающиеся слайды.",
    aboutPillar1Title: "Академическая точность",
    aboutPillar1Desc: "Точное соответствие учебникам, программам и проверенным источникам.",
    aboutPillar2Title: "Уважение к клиенту",
    aboutPillar2Desc: "Прозрачная цена за слайд, соблюдение сроков и внимательная поддержка правок.",
    aboutPillar3Title: "Этические принципы",
    aboutPillar3Desc: "Мы оформляем ваши подлинные заметки и материалы без вымышленных фактов.",
    aboutWhoTitle: "Кому мы помогаем",
    aboutWhoDesc: "Школьным учителям, ученикам и студентам, преподавателям медресе, исследователям, тренерам, стартапам, корпорациям и НКО.",

    overview: "Обзор",
    activeOrders: "Активные заказы",
    completedOrders: "Завершенные",
    pendingPayments: "Ожидающие оплаты",
    revisionRequests: "Запросы правок",
    status: "Статус",
    deadline: "Срок",
    price: "Стоимость",
    actions: "Действия",
  },

  ja: {
    siteName: "Make Your Presentation",
    tagline: "あなたのテーマを、最高のプレゼンに。",
    secondaryTagline: "より良いスライドを作成し、より効果的に教え、自信を持って発表する。",
    heroDescription: "学校の授業から大学研究、投資家向けピッチデックまで。あらゆるテーマを明快で洗練されたプレゼンテーションに仕上げます。",
    heroBrandBadge: "Make Your Presentation • MYP",
    heroBadgeFormat: "編集可能なPPTX・PDF",
    heroBadgeAccuracy: "カリキュラム準拠",
    heroBadgeRevision: "無料修正サポート",
    heroSlideOf: "スライド {current} / {total}",
    heroSampleOptionsAria: "サンプルスライドの選択",
    ctaCreate: "プレゼンを依頼",
    ctaTellUs: "カスタム依頼",
    ctaTalkToUs: "相談する",
    ctaWhatsApp: "WhatsApp",
    searchPlaceholder: "お探しのプレゼンテーマは何ですか？",
    searchAria: "検索",
    searchSuggestions: "人気",
    searchResultsHeading: "一致するプレゼンテーマ・コース",
    searchCreateBtn: "作成",
    searchTagScience: "理科",
    searchTagMath: "算数・数学",
    searchTagHadith: "ハディース",
    searchTagPitchDeck: "ピッチデック",
    noResults: "見つかりませんでした",
    cantFind: "お探しのテーマがありませんか？",
    cantFindDesc: "ご要望をお知らせいただければ、専門チームが一から制作します。",
    requestCustom: "カスタムプレゼン依頼",

    breadcrumbHome: "ホーム",
    navEducation: "教育",
    navBusiness: "ビジネス",
    navProfessional: "専門・研究",
    navCustom: "カスタム",
    navHowItWorks: "制作の流れ",
    navPricing: "料金",
    navAbout: "私たちについて",
    navContact: "お問い合わせ",
    navDashboard: "マイページ",
    navAdmin: "管理者画面",
    navLogin: "ログイン",
    navRegister: "新規登録",
    navLogout: "ログアウト",
    languageLabel: "言語を選択",

    catEducationTitle: "教育・学習カリキュラム",
    catEducationDesc: "初等・中等・高等教育、大学、マドラサのカリキュラムに準拠したスライド。",
    catBusinessTitle: "ビジネス・スタートアップ",
    catBusinessDesc: "投資家向けピッチデック、事業計画書、マーケティング戦略、営業資料。",
    catProfessionalTitle: "研究・学術・研修",
    catProfessionalDesc: "論文発表、学会プレゼン、セミナー、企業研修向けスライド。",
    catCustomTitle: "カスタム制作",
    catCustomDesc: "あらゆる分野の固有のニーズに合わせた特注プレゼンテーション。",
    viewAll: "すべて見る",
    browseLabel: "一覧を見る",
    businessSubtitle: "ピッチデック、事業計画、経営戦略",
    businessTag1: "ピッチデック",
    businessTag2: "事業計画書",
    businessTag3: "マーケティング",
    businessTag4: "会社案内",
    viewAllBusiness: "すべてのビジネス向けサービスを見る",
    professionalSubtitle: "論文発表、セミナー、企業研修",
    professionalTag1: "論文発表",
    professionalTag2: "学術論文",
    professionalTag3: "研修資料",
    professionalTag4: "学会発表",
    viewAllProfessional: "すべての専門・研究サービスを見る",

    levelPrePrimary: "就学前教育・幼児教育",
    levelPrimary: "小学校（1〜5年生）",
    levelSecondary: "中学校・高校（6〜10年生）",
    levelCollege: "高等部・カレッジ（11〜12年生）",
    levelUniversity: "大学・大学院・研究",
    levelTechnical: "専門学校・職業訓練",
    levelMadrasa: "マドラサ教育",
    levelAlia: "アリア・マドラサ",
    levelQawmi: "カウミ・マドラサ",

    howItWorksBadge: "制作の流れ",
    howItWorksTitle: "簡単5ステップで完成",
    howItWorks4Title: "簡単4ステップでプレゼン完成",
    howItWorksStep1: "01 — 選択",
    howItWorksStep1Desc: "分野、学年、またはサービス種別を選択します。",
    howItWorksStep2: "02 — 要望入力",
    howItWorksStep2Desc: "テーマ、スライド枚数、言語、重視するポイントを指定。",
    howItWorksStep3: "03 — 制作",
    howItWorksStep3Desc: "専門チームが調査・構成・デザインを丁寧に仕上げます。",
    howItWorksStep4: "04 — レビュー",
    howItWorksStep4Desc: "プレビューを確認し、必要に応じて修正を依頼。",
    howItWorksStep5: "05 — 納品",
    howItWorksStep5Desc: "完成したPPTXおよびPDFファイルをダウンロードします。",
    howStep1Short: "テーマ選択",
    howStep1ShortDesc: "学年・科目・単元を選びます",
    howStep2Short: "詳細を入力",
    howStep2ShortDesc: "枚数・言語・参考資料を共有",
    howStep3Short: "制作と確認",
    howStep3ShortDesc: "デザイン作成と無料修正対応",
    howStep4Short: "データ受取",
    howStep4ShortDesc: "編集可能なPPTXとPDFを納品",

    teachersTitle: "毎日の授業をより魅力的に",
    teachersSubtitle: "授業スライド、図解、解説チャート、クイズスライドを迅速に作成。",
    teachersCta: "授業スライドを依頼する",

    studentsTitle: "自信を持って発表に臨む",
    studentsSubtitle: "課題、卒業論文発表、ゼミ、プロジェクト発表用スライド。",
    studentsCta: "学生向けプレゼンを作成",

    businessTitle: "ビジネスアイデアを強力なプレゼンに昇華",
    businessSubtitleBanner: "ピッチデック、提案書、営業資料、事業ロードマップ。",
    businessCta: "ビジネス資料を依頼",

    whyBadge: "選ばれる理由",
    whyChooseUsTitle: "MYPプレゼンテーションの強み",
    whyCard1Title: "専門的な内容の正確さ",
    whyCard1Desc: "教科書や専門資料に基づいた確かな構成力。",
    whyCard2Title: "洗練されたモダンデザイン",
    whyCard2Desc: "視認性の高いレイアウトと分かりやすい図解。",
    whyCard3Title: "多言語対応力",
    whyCard3Desc: "ベンガル語・英語・アラビア語・日本語など高精度に対応。",
    whyCard4Title: "迅速納品と修正サポート",
    whyCard4Desc: "24〜48時間での納品と納得いくまでの修正対応。",

    faqBadge: "よくある質問",
    faqTitle: "よくあるご質問",
    faqViewAll: "すべてのよくある質問を見る",

    finalCtaTitle: "テーマをお伝えください。あとは専門チームにお任せ。",
    finalCtaDesc: "今すぐオーダーを開始するか、WhatsAppでお気軽にご相談ください。",

    footerTagline: "MYP • あなたのテーマを、最高のプレゼンに。",
    footerDesc: "学校の授業から大学の研究発表、ビジネス戦略や企業研修まで。あなたのアイデアを明快で魅力的なプレゼンテーションへと形にします。",
    footerPhoneLabel: "電話",
    footerEmailLabel: "メール",
    footerFacebookLabel: "Facebook",
    footerSupportTitle: "サポート・ご案内",
    footerEduPrimary: "小学校（1〜5年生）",
    footerEduSecondary: "中学校・高校（6〜10年生）",
    footerEduCollege: "高等部・カレッジ",
    footerEduUniversity: "大学・論文発表",
    footerEduMadrasa: "アリア＆カウミ・マドラサ",
    footerEduTechnical: "技術・職業教育",
    footerBizPitch: "投資家向けピッチデック",
    footerBizPlan: "事業計画・戦略資料",
    footerBizMarketing: "マーケティング戦略資料",
    footerBizProfile: "会社案内・ポートフォリオ",
    footerBizSales: "営業・提案スライド",
    footerBizFinancial: "財務予測・レポート",
    footerLinkFaq: "よくある質問（FAQ）",
    footerLinkPrivacy: "プライバシーポリシー",
    footerLinkTerms: "利用規約",
    footerLinkRefund: "返金ポリシー",
    footerRights: "All rights reserved.",
    footerMarketBd: "主要市場：バングラデシュ",
    footerWorldwide: "世界各国から依頼可能",
    footerAdminPortal: "管理ポータル",

    orderPageBadge: "ダイレクト注文システム",
    orderTitle: "プレゼンテーションを依頼する",
    orderPageDesc: "カリキュラムからトピックを選ぶか、ご要望をご入力ください。リサーチから構成・デザインまで専門チームが担当します。",
    customPageBadge: "パスB：自由記述で依頼",
    customPageTitle: "ご希望のテーマが見つかりませんか？",
    customPageDesc: "ご要望をそのままお知らせください。お持ちの資料やメモから最適なプレゼンテーションを制作します。",
    wizardPathA: "パスA — カリキュラム・サービスから選択",
    wizardPathB: "パスB — ご要望を自由に入力",
    wizardStepCounter: "ステップ {current} / {total}",
    wizardStep0Browse: "カリキュラムとテーマ",
    wizardStep0Freeform: "テーマとアイデア",
    wizardStep1Title: "枚数・言語・デザインスタイル",
    wizardStep2Title: "目的と内容のガイドライン",
    wizardStep3Title: "参考資料と追加オプション",
    wizardStep4Title: "ご連絡先と納期",
    wizardStep5Title: "内容確認と送信",
    wizardFreeformHeading: "ご希望のプレゼン内容を自由にご記入ください",
    wizardFreeformHint: "細かい分類を選ぶ必要はありません（例：「中学1年理科・気候変動、日本語で20枚、図解付き」）。",
    wizardTopicTitleLabel: "プレゼンタイトル / 主要テーマ",
    wizardTopicTitlePlaceholder: "例：光合成、市場参入戦略、卒業論文発表...",
    wizardIncludeLabel: "スライドに含めたい内容",
    wizardIncludePlaceholder: "対象聴衆、重要ポイント、扱う単元、学校や企業の指定要件など...",
    wizardSelectCategoryLabel: "1. カテゴリーを選択",
    wizardEducationLevelLabel: "教育段階",
    wizardClassGradeLabel: "学年 / クラス / 課程",
    wizardClassGradePlaceholder: "例：小学5年、中学2年、大学3年...",
    wizardSubjectLabel: "科目 / コース / サービス名",
    wizardSubjectPlaceholder: "例：理科、物理、ピッチデック、ハディース...",
    wizardChapterTopicLabel: "章 / トピック / 資料タイトル",
    wizardChapterTopicPlaceholder: "例：人体のしくみ、光合成、データベース正規化...",
    wizardRecommendedHeading: "このテーマにおすすめのスライド構成：",
    wizardPkgClassroom: "授業用デック",
    wizardPkgClassroomDesc: "15枚 • 標準的な授業向け",
    wizardPkgAcademic: "詳細アカデミック",
    wizardPkgAcademicDesc: "20枚 • 図表・分析付き",
    wizardPkgWorkshop: "マスターワークショップ",
    wizardPkgWorkshopDesc: "25枚 • クイズ・演習付き",
    wizardSlidesWord: "枚",
    wizardCustomLabel: "自由指定",
    wizardCustomSlidesPlaceholder: "枚数を入力",
    wizardPresentationLangLabel: "プレゼンの作成言語",
    wizardDesignStyleLabel: "デザイン・ビジュアルスタイル",
    wizardPurposeLabel: "利用目的・発表シーン",
    wizardRequirementsHeading: "スライドに盛り込みたい詳細をご記入ください",
    wizardRequirementsHint: "教科書の章、重要な公式、必要な図解、発表時間などをお知らせください。",
    wizardRequirementsPlaceholder: "例：消化器官のラベル付き図解を入れ、最後に生徒向けの3問クイズを追加してください...",
    wizardUploadHeading: "参考資料をアップロード（PDF, DOCX, PPTX, 画像）",
    wizardUploadHint: "シラバス、教科書の写真、メモ、ガイドラインなど（1ファイル最大50MB）。",
    wizardUploadDropzone: "クリックしてファイルを選択、またはドラッグ＆ドロップ",
    wizardFeaturesHeading: "追加したい機能・要素",
    wizardUrgencyHeading: "納期・スピード区分",
    wizardUrgencyStandard: "標準納期",
    wizardUrgencyStandardTime: "3〜4営業日",
    wizardUrgencyStandardRate: "通常料金",
    wizardUrgencyUrgent: "特急仕上げ",
    wizardUrgencyUrgentTime: "24〜48時間優先対応",
    wizardUrgencyUrgentRate: "+40% 特急料金",
    wizardUrgencyCustom: "希望日指定",
    wizardUrgencyCustomTime: "ご希望の日程に合わせて納品",
    wizardUrgencyCustomRate: "要相談",
    wizardContactHeading: "お客様連絡先",
    wizardFullNameLabel: "お名前 *",
    wizardFullNamePlaceholder: "例：山田 太郎 / Sarah Ahmed",
    wizardPhoneLabel: "電話番号 *",
    wizardWhatsAppLabel: "WhatsApp番号（迅速な進捗連絡用）",
    wizardEmailLabel: "メールアドレス（任意）",
    wizardReviewTopic: "プレゼンテーマ",
    wizardReviewCategory: "カテゴリー / レベル",
    wizardReviewSlidesLang: "枚数と言語",
    wizardReviewStyle: "デザインスタイル",
    wizardReviewUrgency: "納期プラン",
    wizardReviewCustomer: "ご依頼者",
    wizardReviewFeatures: "選択したオプション",
    wizardEstimatedQuote: "お見積り目安（透明料金）",
    wizardQuoteBase: "基本料金",
    wizardQuoteAddons: "追加オプション",
    wizardQuoteNote: "お支払い前に担当チームが要件を確認し、正式な金額をご案内いたします。",
    wizardSubmitting: "送信中...",
    wizardErrFreeform: "テーマまたはご要望の内容を入力してください。",
    wizardErrTopic: "トピックまたは科目を入力してください。",
    wizardErrName: "お名前を入力してください。",
    wizardErrPhone: "電話番号またはWhatsApp番号を入力してください。",
    wizardConfirmWhatsApp: "WhatsAppで注文を確定する",
    wizardGoDashboard: "マイページへ移動",
    wizardStatusReceived: "受付完了（確認中）",

    stepCategory: "カテゴリー",
    stepContext: "教育段階 / 業種",
    stepSubject: "科目 / コース",
    stepTopic: "章 / テーマ",
    stepPurpose: "利用目的",
    stepSlides: "スライド枚数",
    stepLanguage: "作成言語",
    stepDesign: "デザインスタイル",
    stepRequirements: "詳細なご要望",
    stepReferences: "参考資料ファイル",
    stepFeatures: "追加機能・構成要素",
    stepContact: "お客様情報",
    stepReview: "確認と送信",

    btnNext: "次へ進む",
    btnBack: "戻る",
    btnSubmitOrder: "依頼を送信する",
    orderReceivedTitle: "ご依頼を受け付けました！",
    orderReceivedDesc: "内容を確認の上、担当者よりWhatsAppまたはメールにてご連絡いたします。",
    yourOrderId: "注文番号",
    viewOrder: "注文詳細を見る",
    orderSummary: "ご注文内容",

    pricingBadge: "明瞭で公正な料金体系",
    pricingTitle: "目的に合わせた柔軟なプレゼン制作料金",
    pricingSubtitle: "高額な月額契約は不要です。必要なスライド枚数とリサーチ内容に応じた明瞭価格でお届けします。",
    pricingMostPopular: "一番人気",
    pricingStartingFrom: "最安",
    pricingPerSlide: "/ 枚",
    pricingFactorsTitle: "お見積りの算出基準",
    pricingFactorsSubtitle: "以下の4つの明確な基準に基づいて客観的に算出します：",
    pricingBulkText: "学校・学部・企業単位で複数本の制作をご希望ですか？",
    pricingBulkCta: "法人・教育機関向け一括見積りを依頼",

    hiwPageBadge: "制作ワークフロー",
    hiwPageTitle: "Make Your Presentationの制作フロー",
    hiwPageSubtitle: "資料作成の手間を大幅に削減する、安心で透明な5ステップの制作体制をご用意しています。",
    hiwPageCtaTitle: "最もシンプルなプレゼン制作を体験してみませんか？",
    hiwPageCtaDesc: "2分以内で依頼完了。専門ソフトや月額登録は一切不要です。",

    eduPageBadge: "カリキュラム一覧",
    eduPageTitle: "教育段階・シラバス別プレゼンテーション",
    eduPageDesc: "教育段階を選択して学年・科目・単元をご覧ください。すべてのスライドは教科書と学習指導要領に準拠しています。",
    eduActiveSystems: "対応教育制度：",
    eduBrowseSubjects: "科目を見る",
    eduOrderDeck: "依頼する",
    eduStagesSuffix: "学年・段階",
    eduMultipleDisciplines: "複数分野対応",
    eduMoreStages: "その他の段階...",
    eduCantFindHeading: "ご希望の教育課程や科目が見つかりませんか？",
    eduCantFindSub: "あらゆるシラバス・教科書・専攻分野に合わせたカスタム制作に対応しています。",

    bizPageBadge: "法人・スタートアップ向け",
    bizPageTitle: "ビジネスプレゼン・投資家ピッチデック",
    bizPageDesc: "事業戦略や成長指標を、投資家・経営陣・顧客の心を動かす説得力あるプレゼン資料へと昇華します。",
    bizExecutiveTag: "エグゼクティブ資料",
    bizOrderPrefix: "依頼する：",
    bizNdaBadge: "秘密保持・NDA対応",
    bizNdaTitle: "特注の企業・経営陣向け資料が必要ですか？",
    bizNdaDesc: "秘密保持契約（NDA）のもと、経営層や起業家・コンサルタントの重要な提案資料を安全に制作します。",
    bizNdaCta: "エグゼクティブ資料を依頼",

    proPageBadge: "学術発表・企業研修",
    proPageTitle: "専門・研究プレゼンテーション",
    proPageDesc: "学会発表、修士・博士論文審査、企業研修、NGO助成金申請に向けた高精度なプレゼンテーションを制作します。",
    proOrderPrefix: "依頼する：",
    proIntegrityBadge: "研究倫理と引用基準",
    proIntegrityTitle: "誠実な学術プレゼン制作ポリシー",
    proIntegrityDesc: "お客様ご自身の研究結果やメモをもとに、剽窃のない明快で説得力ある発表構成とビジュアルを制作します。",

    contactBadge: "直接サポート・お問い合わせ",
    contactTitle: "Make Your Presentationへのお問い合わせ",
    contactDesc: "制作のご相談、団体割引、シラバス対応など、WhatsApp・お電話・メール・フォームからお気軽にご連絡ください。",
    contactFastest: "最速でのご案内",
    contactWhatsappTitle: "WhatsAppサポート",
    contactWhatsappDesc: "テーマや音声メモ、教科書の写真を送るだけで迅速にご返信します。",
    contactDirectCall: "お電話でのご相談",
    contactDirectCallDesc: "お急ぎのご相談や注文確認のための専用ダイヤルです。",
    contactOfficialEmail: "公式メール",
    contactOfficialEmailDesc: "機関向け資料、論文データ、RFPの送付にご利用ください。",
    contactOfficialPage: "公式ページ",
    contactFacebookDesc: "スライドデザインのヒントや最新情報を発信しています。",
    contactFormTitle: "メッセージを送る",
    contactFormSubtitle: "下記フォームにご記入いただければ、担当者より速やかにご連絡いたします。",
    contactSentTitle: "メッセージを送信しました",
    contactSentDesc: "お問い合わせありがとうございます。確認の上、お電話またはメールにてご返信いたします。",
    contactSendAnother: "別のメッセージを送る",
    contactSubjectLabel: "件名 / テーマ",
    contactMessageLabel: "お問い合わせ内容・ご要望 *",
    contactSendBtn: "問い合わせを送信",

    aboutBadge: "私たちの使命と基準",
    aboutTitle: "Make Your Presentationについて",
    aboutHeading: "深いカリキュラム理解とビジュアル表現の架け橋",
    aboutP1: "教員はスライド整形に多くの時間を奪われ、学生は優れた研究も雑然とした資料で評価を落とし、起業家は物語性の不足から資金調達の機会を逃しています。",
    aboutP2: "Make Your Presentation（MYP）は、単なるテンプレート加工ではなく、専門リサーチャーとデザイナーが協働して教科書・論文・事業計画を明快で記憶に残るスライドへ変えます。",
    aboutPillar1Title: "教育的な正確さ",
    aboutPillar1Desc: "教科書や学術シラバス、信頼できる文献に忠実な構成。",
    aboutPillar2Title: "お客様への誠実さ",
    aboutPillar2Desc: "明確な枚数単価、納期厳守、丁寧な修正サポート。",
    aboutPillar3Title: "高い倫理基準",
    aboutPillar3Desc: "お客様の本来の資料と知見に基づき、誠実にプレゼンを構築します。",
    aboutWhoTitle: "主なご利用者様",
    aboutWhoDesc: "学校の先生、小学生から大学院生、マドラサ講師、研究者、研修講師、スタートアップ、企業リーダー、NPO/NGO。",

    overview: "概要",
    activeOrders: "進行中の注文",
    completedOrders: "完了した注文",
    pendingPayments: "お支払い待ち",
    revisionRequests: "修正依頼",
    status: "ステータス",
    deadline: "希望納期",
    price: "金額",
    actions: "操作",
  },

  zh: {
    siteName: "Make Your Presentation",
    tagline: "您的主题，我们的专业演示。",
    secondaryTagline: "打造更高品质的演示文稿，更好教学，自信展现。",
    heroDescription: "从课堂教学、高校科研到商业路演方案——为任何主题量身打造清晰生动、专业精美的演示文稿。",
    heroBrandBadge: "Make Your Presentation • MYP",
    heroBadgeFormat: "可编辑 PPTX 与 PDF",
    heroBadgeAccuracy: "紧扣教学大纲",
    heroBadgeRevision: "免费修改保障",
    heroSlideOf: "第 {current} / {total} 页",
    heroSampleOptionsAria: "示例幻灯片选项",
    ctaCreate: "制作演示",
    ctaTellUs: "定制需求",
    ctaTalkToUs: "与我们沟通",
    ctaWhatsApp: "WhatsApp",
    searchPlaceholder: "您在寻找什么科目的演示？",
    searchAria: "搜索",
    searchSuggestions: "热门",
    searchResultsHeading: "匹配的演示主题与课程",
    searchCreateBtn: "创建",
    searchTagScience: "科学",
    searchTagMath: "数学",
    searchTagHadith: "圣训",
    searchTagPitchDeck: "融资路演",
    noResults: "未找到相关内容",
    cantFind: "找不到需要的主题？",
    cantFindDesc: "告诉我们您的需求，专业团队为您量身定制。",
    requestCustom: "定制演示需求",

    breadcrumbHome: "首页",
    navEducation: "教育",
    navBusiness: "商业",
    navProfessional: "专业与科研",
    navCustom: "定制",
    navHowItWorks: "服务流程",
    navPricing: "价格",
    navAbout: "关于我们",
    navContact: "联系我们",
    navDashboard: "用户中心",
    navAdmin: "管理后台",
    navLogin: "登录",
    navRegister: "注册",
    navLogout: "退出",
    languageLabel: "选择语言",

    catEducationTitle: "教育与学术大纲",
    catEducationDesc: "覆盖学前、中小学、高中、大学及经学院的全学段标准化课件。",
    catBusinessTitle: "商业与创业方案",
    catBusinessDesc: "投资人路演商业计划书、市场开拓方案、公司简介及企业季度汇报。",
    catProfessionalTitle: "专业与科研汇报",
    catProfessionalDesc: "毕业论文答辩、国际学术会议、行业研讨会及企业内训课件。",
    catCustomTitle: "定制演示文稿",
    catCustomDesc: "根据任何特殊主题与个性化规范全案定制的高端演示文稿。",
    viewAll: "查看全部",
    browseLabel: "浏览",
    businessSubtitle: "融资路演、商业计划与企业战略",
    businessTag1: "融资路演",
    businessTag2: "商业计划书",
    businessTag3: "市场营销",
    businessTag4: "公司简介",
    viewAllBusiness: "查看全部商业服务",
    professionalSubtitle: "论文答辩、学术研讨与培训课件",
    professionalTag1: "论文答辩",
    professionalTag2: "学术论文",
    professionalTag3: "培训课件",
    professionalTag4: "学术会议",
    viewAllProfessional: "查看全部专业服务",

    levelPrePrimary: "学前与幼教阶段",
    levelPrimary: "小学教育（1-5年级）",
    levelSecondary: "中学教育（6-10年级）",
    levelCollege: "高中 / 预科（11-12年级）",
    levelUniversity: "高等学府与科研院校",
    levelTechnical: "职业与技术培训",
    levelMadrasa: "经院与伊斯兰教育",
    levelAlia: "阿莉亚经院系统",
    levelQawmi: "考米经院系统",

    howItWorksBadge: "服务流程",
    howItWorksTitle: "简单 5 步即可交付",
    howItWorks4Title: "轻松 4 步打造专业演示",
    howItWorksStep1: "01 — 选择类别",
    howItWorksStep1Desc: "选定您的教育阶段、学科专业或商业服务类别。",
    howItWorksStep2: "02 — 明确要求",
    howItWorksStep2Desc: "提供主题、幻灯片页数、语言偏好和设计风格。",
    howItWorksStep3: "03 — 专业制作",
    howItWorksStep3Desc: "我们的内容研究员与设计师精心打磨逻辑与视觉。",
    howItWorksStep4: "04 — 预览与修改",
    howItWorksStep4Desc: "在线审阅样稿，如需微调可随时发起修改请求。",
    howItWorksStep5: "05 — 交付与下载",
    howItWorksStep5Desc: "下载包含 PPTX 与 PDF 的高清成品文件。",
    howStep1Short: "选择主题",
    howStep1ShortDesc: "选定年级、学科或章节",
    howStep2Short: "提交要求",
    howStep2ShortDesc: "填写页数、语言与参考资料",
    howStep3Short: "设计与预览",
    howStep3ShortDesc: "专业视觉制作与免费修改",
    howStep4Short: "获取成品",
    howStep4ShortDesc: "下载可编辑 PPTX 与高清 PDF",

    teachersTitle: "让每一堂课都充满生机",
    teachersSubtitle: "为教师打造的互动课件、知识点拆解、信息图表与随堂测试。",
    teachersCta: "制作教师课堂课件",

    studentsTitle: "自信登台，赢得赞誉",
    studentsSubtitle: "课程作业、毕业论文开题与答辩、学术研讨会专属汇报 PPT。",
    studentsCta: "制作学生答辩演示",

    businessTitle: "将商业构想转变为打动人心的视觉说服力",
    businessSubtitleBanner: "融资商业计划书、品牌推广方案、销售提报与年度战略规划。",
    businessCta: "构建商业提案",

    whyBadge: "核心优势",
    whyChooseUsTitle: "为什么选择 MYP 演示文稿？",
    whyCard1Title: "扎实的学科深度",
    whyCard1Desc: "严格依照课程标准与权威资料深度编撰，绝非套用模板。",
    whyCard2Title: "现代精致设计",
    whyCard2Desc: "清晰排版、定制图解与流畅的视觉叙事。",
    whyCard3Title: "多语言母语水准",
    whyCard3Desc: "精通孟加拉语、英语、阿拉伯语、中文等多国语言排版。",
    whyCard4Title: "准时交付与修改保障",
    whyCard4Desc: "24–48 小时高效交付，提供贴心修改支持。",

    faqBadge: "常见问题",
    faqTitle: "常见问题解答",
    faqViewAll: "查看全部常见问题",

    finalCtaTitle: "告诉我们您的主题，其余交给我们。",
    finalCtaDesc: "立即在线提交需求，或通过 WhatsApp 直接与顾问沟通。",

    footerTagline: "MYP • 您的主题，我们的专业演示。",
    footerDesc: "从课堂教学、高校科研到商业战略与企业培训——我们将您的想法转化为清晰、生动且极具专业水准的演示文稿。",
    footerPhoneLabel: "电话",
    footerEmailLabel: "邮箱",
    footerFacebookLabel: "Facebook",
    footerSupportTitle: "支持与信息",
    footerEduPrimary: "小学教育（1-5年级）",
    footerEduSecondary: "中学教育（6-10年级）",
    footerEduCollege: "高中 / 预科教育",
    footerEduUniversity: "大学与论文答辩",
    footerEduMadrasa: "阿莉亚与考米经院",
    footerEduTechnical: "职业与技术教育",
    footerBizPitch: "投资人路演方案",
    footerBizPlan: "商业计划与战略",
    footerBizMarketing: "市场营销与增长",
    footerBizProfile: "公司简介与案例集",
    footerBizSales: "销售提报与客户提案",
    footerBizFinancial: "财务预测与分析报告",
    footerLinkFaq: "常见问题 (FAQ)",
    footerLinkPrivacy: "隐私政策",
    footerLinkTerms: "服务条款",
    footerLinkRefund: "退款政策",
    footerRights: "保留所有权利。",
    footerMarketBd: "核心市场：孟加拉国",
    footerWorldwide: "支持全球客户服务",
    footerAdminPortal: "管理后台入口",

    orderPageBadge: "在线定制引擎",
    orderTitle: "创建您的演示文稿",
    orderPageDesc: "选择课程主题或详细描述您的需求，我们的专业团队将为您完成调研、大纲构建与视觉设计。",
    customPageBadge: "路径 B：自由描述您的需求",
    customPageTitle: "没有找到您需要的主题？",
    customPageDesc: "直接告诉我们您的想法，我们的团队将根据您的指定主题、大纲或笔记量身定制演示文稿。",
    wizardPathA: "路径 A — 按课程与服务目录选择",
    wizardPathB: "路径 B — 自由描述您的需求",
    wizardStepCounter: "第 {current} 步，共 {total} 步",
    wizardStep0Browse: "课程与主题",
    wizardStep0Freeform: "主题与想法",
    wizardStep1Title: "页数、语言与设计风格",
    wizardStep2Title: "使用目的与内容要求",
    wizardStep3Title: "参考资料与附加功能",
    wizardStep4Title: "联系方式与交付时效",
    wizardStep5Title: "核对并提交",
    wizardFreeformHeading: "用您自己的话描述演示文稿需求",
    wizardFreeformHint: "无需逐层筛选目录，直接说明需求即可（例如：“七年级科学气候变化，20页中文演示，配示意图”）。",
    wizardTopicTitleLabel: "演示标题 / 核心主题",
    wizardTopicTitlePlaceholder: "例如：光合作用、市场进入策略、毕业论文答辩...",
    wizardIncludeLabel: "演示文稿需要包含哪些内容？",
    wizardIncludePlaceholder: "请说明目标受众、核心要点、涵盖章节或机构格式要求...",
    wizardSelectCategoryLabel: "1. 选择服务类别",
    wizardEducationLevelLabel: "教育阶段",
    wizardClassGradeLabel: "年级 / 班级 / 阶段",
    wizardClassGradePlaceholder: "例如：五年级、八年级、大三...",
    wizardSubjectLabel: "学科 / 课程 / 服务名称",
    wizardSubjectPlaceholder: "例如：科学、物理、融资路演、圣训...",
    wizardChapterTopicLabel: "章节 / 主题 / 文稿标题",
    wizardChapterTopicPlaceholder: "例如：人体构造、光合作用、数据库范式...",
    wizardRecommendedHeading: "该主题推荐页数方案：",
    wizardPkgClassroom: "课堂教学版",
    wizardPkgClassroomDesc: "15 页 • 标准授课节奏",
    wizardPkgAcademic: "深度学术版",
    wizardPkgAcademicDesc: "20 页 • 含专业图表分析",
    wizardPkgWorkshop: "全景工作坊版",
    wizardPkgWorkshopDesc: "25 页 • 含随堂测验与互动",
    wizardSlidesWord: "页",
    wizardCustomLabel: "自定义",
    wizardCustomSlidesPlaceholder: "请输入页数",
    wizardPresentationLangLabel: "演示文稿语言",
    wizardDesignStyleLabel: "视觉设计风格",
    wizardPurposeLabel: "使用场景与目的",
    wizardRequirementsHeading: "详细说明您对内容的具体要求",
    wizardRequirementsHint: "可注明教材章节、核心公式、所需图解或演讲时长限制。",
    wizardRequirementsPlaceholder: "例如：请重点呈现消化系统标注图，并在末尾添加 3 道课堂提问...",
    wizardUploadHeading: "上传参考资料（PDF、DOCX、PPTX、图片）",
    wizardUploadHint: "支持上传大纲、教材照片、草稿笔记或规范说明（单个文件最大 50MB）。",
    wizardUploadDropzone: "点击浏览文件，或将文件拖拽至此处",
    wizardFeaturesHeading: "选择需要加入的特色组件",
    wizardUrgencyHeading: "交付周期与加急选项",
    wizardUrgencyStandard: "标准交付",
    wizardUrgencyStandardTime: "3–4 个工作日",
    wizardUrgencyStandardRate: "标准费率",
    wizardUrgencyUrgent: "加急优先交付",
    wizardUrgencyUrgentTime: "24–48 小时优先完成",
    wizardUrgencyUrgentRate: "+40% 加急费",
    wizardUrgencyCustom: "定制排期",
    wizardUrgencyCustomTime: "按指定截止日期交付",
    wizardUrgencyCustomRate: "协商确定",
    wizardContactHeading: "客户联系与通知信息",
    wizardFullNameLabel: "您的姓名 *",
    wizardFullNamePlaceholder: "例如：张伟 / Sarah Ahmed",
    wizardPhoneLabel: "联系电话 *",
    wizardWhatsAppLabel: "WhatsApp 号码（用于实时进度通知）",
    wizardEmailLabel: "电子邮箱（选填）",
    wizardReviewTopic: "演示主题",
    wizardReviewCategory: "类别 / 层次",
    wizardReviewSlidesLang: "页数与语言",
    wizardReviewStyle: "设计风格",
    wizardReviewUrgency: "交付周期",
    wizardReviewCustomer: "客户信息",
    wizardReviewFeatures: "已选特色功能",
    wizardEstimatedQuote: "透明预估报价",
    wizardQuoteBase: "基础费用",
    wizardQuoteAddons: "增值费用",
    wizardQuoteNote: "最终付款前，我们的顾问团队会先复核您的需求并确认准确报价。",
    wizardSubmitting: "正在提交订单...",
    wizardErrFreeform: "请填写您的演示主题或具体需求说明。",
    wizardErrTopic: "请选择或填写演示主题与学科。",
    wizardErrName: "请输入您的完整姓名。",
    wizardErrPhone: "请输入您的联系电话或 WhatsApp 号码。",
    wizardConfirmWhatsApp: "通过 WhatsApp 确认订单",
    wizardGoDashboard: "前往用户中心",
    wizardStatusReceived: "已接收需求（审核中）",

    stepCategory: "服务类别",
    stepContext: "教育层次 / 行业领域",
    stepSubject: "学科 / 课程名称",
    stepTopic: "章节 / 汇报主题",
    stepPurpose: "使用场景",
    stepSlides: "幻灯片页数",
    stepLanguage: "制作语言",
    stepDesign: "设计风格",
    stepRequirements: "内容具体要求",
    stepReferences: "参考附件与教材",
    stepFeatures: "定制特色功能",
    stepContact: "客户联络信息",
    stepReview: "审核并提交",

    btnNext: "下一步",
    btnBack: "上一步",
    btnSubmitOrder: "确认并提交订单",
    orderReceivedTitle: "您的演示文稿请求已成功接收！",
    orderReceivedDesc: "我们的顾问正在仔细审阅您的材料，并将尽快通过 WhatsApp 或邮件与您联系。",
    yourOrderId: "订单编号",
    viewOrder: "查看订单详情",
    orderSummary: "需求明细",

    pricingBadge: "公平透明定价",
    pricingTitle: "按需付费的灵活演示文稿定价",
    pricingSubtitle: "无需高额月度订阅或捆绑费用，只需为实际所需页数与专业调研付费。",
    pricingMostPopular: "最受欢迎",
    pricingStartingFrom: "起价",
    pricingPerSlide: "/ 页",
    pricingFactorsTitle: "精确报价的评估依据",
    pricingFactorsSubtitle: "我们依据以下四项清晰的工作量维度客观核算报价：",
    pricingBulkText: "需要为整所学校、院系或企业批量制作多份演示文稿？",
    pricingBulkCta: "申请机构批量专属报价",

    hiwPageBadge: "制作流程",
    hiwPageTitle: "Make Your Presentation 工作流程",
    hiwPageSubtitle: "我们将演示文稿制作提炼为透明可靠的 5 个步骤，为您节省数小时繁琐排版时间。",
    hiwPageCtaTitle: "准备好体验省心高效的演示制作服务了吗？",
    hiwPageCtaDesc: "不到两分钟即可发起订单，无需复杂软件或会员订阅。",

    eduPageBadge: "课程目录",
    eduPageTitle: "按学段与大纲浏览教育演示文稿",
    eduPageDesc: "选择对应教育阶段即可浏览年级、学科与章节。每页幻灯片均严格对照教材与教学标准设计。",
    eduActiveSystems: "支持教育体系：",
    eduBrowseSubjects: "浏览学科",
    eduOrderDeck: "立即下单",
    eduStagesSuffix: "个年级 / 阶段",
    eduMultipleDisciplines: "多学科覆盖",
    eduMoreStages: "更多阶段...",
    eduCantFindHeading: "没有找到对应的教材版本或学科？",
    eduCantFindSub: "我们可针对任意教学大纲、教材或高校院系定制专属演示文稿。",

    bizPageBadge: "企业与创业服务",
    bizPageTitle: "商业演示与投资人路演方案",
    bizPageDesc: "将商业战略、核心数据与增长愿景转化为打动投资人、董事会与重要客户的高转化演示文稿。",
    bizExecutiveTag: "高管定制版",
    bizOrderPrefix: "定制",
    bizNdaBadge: "严格保密与 NDA 协议",
    bizNdaTitle: "需要企业级专属定制演示文稿？",
    bizNdaDesc: "我们可签署保密协议（NDA），为企业高管、创始人及咨询顾问打造战略汇报与招投标方案。",
    bizNdaCta: "预约高管定制方案",

    proPageBadge: "学术答辩与企业培训",
    proPageTitle: "专业与科研演示文稿",
    proPageDesc: "面向学术会议、硕博论文答辩、企业员工内训与公益项目申请的高精度演示文稿。",
    proOrderPrefix: "定制",
    proIntegrityBadge: "学术诚信与规范引用声明",
    proIntegrityTitle: "严谨合乎规范的科研演示标准",
    proIntegrityDesc: "我们的专家团队基于您的原创研究成果与笔记梳理清晰逻辑与视觉呈现，严格杜绝抄袭。",

    contactBadge: "专属支持与咨询",
    contactTitle: "联系 Make Your Presentation",
    contactDesc: "无论您想咨询定制方案、机构批量报价还是课程大纲需求，都可以通过 WhatsApp、电话、邮件或表单联系我们。",
    contactFastest: "最快响应渠道",
    contactWhatsappTitle: "WhatsApp 客服",
    contactWhatsappDesc: "发送您的主题、语音留言或教材照片即可获得即时回复。",
    contactDirectCall: "电话直连",
    contactDirectCallDesc: "紧急咨询与订单确认专属服务热线。",
    contactOfficialEmail: "官方邮箱",
    contactOfficialEmailDesc: "欢迎发送机构文件、科研论文及合作需求。",
    contactOfficialPage: "官方主页",
    contactFacebookDesc: "关注我们获取演示设计技巧与平台最新动态。",
    contactFormTitle: "给我们留言",
    contactFormSubtitle: "填写以下信息，我们的团队将尽快与您取得联系。",
    contactSentTitle: "消息已成功发送",
    contactSentDesc: "感谢您的留言！我们已收到您的咨询，将尽快通过电话或邮件回复您。",
    contactSendAnother: "发送新消息",
    contactSubjectLabel: "咨询主题",
    contactMessageLabel: "您的留言或具体需求 *",
    contactSendBtn: "发送咨询",

    aboutBadge: "我们的理念与标准",
    aboutTitle: "关于 Make Your Presentation",
    aboutHeading: "连接深度课程理解与专业视觉传达",
    aboutP1: "教师常耗费大量精力调整排版而非专注于课堂互动；学生虽研究扎实却因幻灯片杂乱在答辩中失分；创业者拥有优质商业模式却因叙事不够清晰错失融资。",
    aboutP2: "Make Your Presentation (MYP) 正是为此而生。我们并非简单套用模板，而是由学科研究员与演示设计师协作，将大纲、论文与商业构想化为清晰动人的视觉作品。",
    aboutPillar1Title: "严谨教学标准",
    aboutPillar1Desc: "精准契合教材内容、学术大纲与权威参考来源。",
    aboutPillar2Title: "尊重每位客户",
    aboutPillar2Desc: "按页透明计价、准时交付，并提供周到修改支持。",
    aboutPillar3Title: "恪守专业诚信",
    aboutPillar3Desc: "立足您真实的笔记与资料构建清晰演示，绝不虚构内容。",
    aboutWhoTitle: "我们的服务对象",
    aboutWhoDesc: "中小学教师、小学至研究生阶段学生、经院讲师、高校学者、培训师、初创企业、公司管理者及公益组织。",

    overview: "全局概览",
    activeOrders: "进行中订单",
    completedOrders: "已交付订单",
    pendingPayments: "待付款项",
    revisionRequests: "修改审阅中",
    status: "状态",
    deadline: "期望交付日期",
    price: "报价金额",
    actions: "操作",
  },
};
