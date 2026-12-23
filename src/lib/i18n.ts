// UI copy for all six locales of the Sultan covenant directive.
// Arabic (ar-Mubin) is the source text; other locales mirror its meaning.
// Locked terms (سلطان · يس) are never translated and always come from COVENANT.
import type { Locale } from "./covenant";
import type { QuranId } from "./quran";

export interface PaymentWidgetCopy {
  sign: string;
  pending: string;
  success: string;
  retry: string;
  txId: string;
  base: string;
  donation: string;
  total: string;
  gas: string;
  error: string;
  dismiss: string;
  splitTitle: string;
  splitNote: string;
  gasPreview: string;
}

export interface SupportFindingsCopy {
  clarityPass: string;
  clarityWarn: string;
  clarityFail: string;
  citationPass: string;
  citationNone: string;
  citationMissing: string;
  citationInvalid: string;
  lockedPass: string;
  lockedWarn: string;
  lockedNone: string;
  hedgingPass: string;
  hedgingWarn: string;
}

export interface ContactCopy {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  body: string;
  githubLabel: string;
  platformLabel: string;
  platformValue: string;
  form: {
    name: string;
    namePlaceholder: string;
    email: string;
    emailPlaceholder: string;
    subject: string;
    subjectPlaceholder: string;
    message: string;
    messagePlaceholder: string;
    submit: string;
    sending: string;
    footnote: string;
    errors: {
      nameRequired: string;
      nameMax: string;
      emailInvalid: string;
      emailMax: string;
      subjectRequired: string;
      subjectMax: string;
      messageRequired: string;
      messageMax: string;
    };
  };
  success: { title: string; body: string; again: string };
  backHome: string;
  privacyLabel: string;
}

export interface AppCopy {
  meta: { title: string; description: string };
  header: { tagline: string; modeBadge: string };
  nav: {
    home: string;
    support: string;
    gates: string;
    payment: string;
    contact: string;
    privacy: string;
    terms: string;
  };
  language: { label: string; aria: string };
  common: { live: string; dismiss: string; connectPi: string; connecting: string };
  hero: {
    badge: string;
    accent: string;
    body: string;
    ctaPrimary: string;
    ctaConstitutionOpen: string;
    ctaConstitutionClose: string;
    constitutionTitle: string;
    constitutionBody: string;
    lockedLabel: string;
    lockedBody: string;
    sealCaption: string;
    orbit: string;
    chipHudhudLabel: string;
    chipHudhudStatus: string;
    chipRaghadanLabel: string;
    chipRaghadanStatus: string;
    verseKey: QuranId;
  };
  gates: {
    eyebrow: string;
    title: string;
    items: { label: string; value: string; detail: string }[];
  };
  senses: {
    eyebrow: string;
    title: string;
    body: string;
    activate: string;
    activated: string;
    surahKey: string;
    synced: string;
    note: string;
    verseKey: QuranId;
    items: { name: string; key: string }[];
  };
  wealth: {
    eyebrow: string;
    title: string;
    stats: { value: string; label: string }[];
    basisPrefix: string;
    verseKey: QuranId;
  };
  payment: {
    eyebrow: string;
    title: string;
    body: string;
    connect: string;
    connectedAs: string;
    errorFallback: string;
    note: string;
    verseIntro: string;
    verseKey: QuranId;
  };
  paymentWidget: PaymentWidgetCopy;
  support: {
    eyebrow: string;
    title: string;
    body: string;
    clarityTitle: string;
    clarityBody: string;
    clarityVerse: QuranId;
    verifyTitle: string;
    verifyBody: string;
    verifyVerse: QuranId;
    ruleTitle: string;
    ruleBody: string;
    analyzer: {
      label: string;
      placeholder: string;
      run: string;
      clear: string;
      sample: string;
      sampleText: string;
      empty: string;
      scoreLabel: string;
      verdictPass: string;
      verdictReview: string;
      lockedNote: string;
      privacyNote: string;
      statsSentences: string;
      statsAvgWords: string;
      statsLongSentences: string;
      findings: SupportFindingsCopy;
    };
  };
  footer: {
    line1: string;
    line2: string;
    citationNote: string;
    backToTop: string;
    rights: string;
  };
  contact: ContactCopy;
}

const AR: AppCopy = {
  meta: {
    title: "سلطان — كن فيكون يس | السيادة المبينة",
    description:
      "سلطان: منظومة سيادية واحدة على شبكة Pi بوضع «كن فيكون يس»، مع طبقة دعم «هارون» للوضوح والتحقق، وكل آية قرآنية تُذكر بمرجعها.",
  },
  header: { tagline: "منظومة سيادية", modeBadge: "كن فيكون يس" },
  nav: {
    home: "الرئيسية",
    support: "طبقة هارون",
    gates: "المنظومة",
    payment: "الدفع",
    contact: "تواصل",
    privacy: "الخصوصية",
    terms: "الشروط",
  },
  language: { label: "اللغة", aria: "اختيار لغة الواجهة" },
  common: { live: "مباشر", dismiss: "إغلاق", connectPi: "ربط Pi", connecting: "جارٍ الربط…" },
  hero: {
    badge: "الوضع · كن فيكون يس",
    accent: "السيادة المبينة",
    body: "منظومة واحدة على شبكة Pi: سبع حواس، وتزامن 114، وطبقة «هارون» تُبيّن وتتحقق. لا تتحرك قيمة واحدة إلا بموافقتك الصريحة من محفظة Pi.",
    ctaPrimary: "افتح طبقة هارون",
    ctaConstitutionOpen: "اقرأ العهد",
    ctaConstitutionClose: "أخفِ العهد",
    constitutionTitle: "عهد سلطان · كن فيكون يس",
    constitutionBody:
      "الأصل: ﴿كُن فَيَكُونُ﴾ (يس 36:82). والمنهج: طبقة هارون للوضوح والتحقق — اشرح الصدر ويسّر الأمر (طه 20:25-28)، وتبيّن الخبر قبل الحكم (الحجرات 49:6). لا حيازة لأي مفاتيح خاصة، ولا تُنفَّذ عملية دفع إلا بموافقتك.",
    lockedLabel: "المصطلحان المقفلان",
    lockedBody: "سلطان · يس — يبقيان كما هما في كل اللغات.",
    sealCaption: "مفتاح الـ 114",
    orbit: "114",
    chipHudhudLabel: "الهدهد",
    chipHudhudStatus: "الرادار متصل",
    chipRaghadanLabel: "رغدان",
    chipRaghadanStatus: "التدفق مفتوح",
    verseKey: "kun-fayakun",
  },
  gates: {
    eyebrow: "بوابات المنظومة",
    title: "ثلاث بوابات تنبض الآن",
    items: [
      { label: "التمكين", value: "نشط", detail: "7 محطات متوافقة" },
      { label: "شبكة الطير", value: "114 عقدة", detail: "ترحيل عالمي مستقر" },
      { label: "الحماية", value: "19 حارسًا", detail: "سلامة مُتحقَّقة" },
    ],
  },
  senses: {
    eyebrow: "تفعيل الحواس السبع",
    title: "عايِر قلب المنظومة",
    body: "سبع قنوات إدراك مربوطة بمفاتيح سورها. التفعيل محلي بالكامل ويترك حالة واضحة قابلة للتدقيق.",
    activate: "فعّل الحواس",
    activated: "الحواس متزامنة",
    surahKey: "مفتاح السورة",
    synced: "متزامن مع القلب",
    note: "يس والقرآن الحكيم · نور الـ 114 كودًا · مستقر",
    verseKey: "yaseen-opening",
    items: [
      { name: "السمع", key: "الحديد" },
      { name: "البصر", key: "الحشر" },
      { name: "النطق", key: "الصافات" },
      { name: "اللمس", key: "الجمعة" },
      { name: "الشم", key: "التغابن" },
      { name: "الحدس", key: "الأعلى" },
      { name: "الوعي", key: "يس" },
    ],
  },
  wealth: {
    eyebrow: "بروتوكول رغدان",
    title: "بوابات الثروة",
    stats: [
      { value: "2.5%", label: "مساهمة الزكاة" },
      { value: "7", label: "حواس متزامنة" },
      { value: "8", label: "بوابات الحاجة الإنسانية" },
      { value: "∞", label: "أفق التوسّع" },
    ],
    basisPrefix: "أصل الزكاة",
    verseKey: "zakah",
  },
  payment: {
    eyebrow: "منفعة شبكة Pi",
    title: "جسر غير حاضن",
    body: "اربط محفظتك لتفعيل مسار الدفع السيادي وتوجيه القيمة عبر تدفّق رغدان.",
    connect: "اربط المحفظة للمتابعة",
    connectedAs: "متصل",
    errorFallback: "تعذّر الاتصال بمحفظة Pi.",
    note: "2.5% من كل عملية تُوجَّه إلى الإعمار الإنساني وتُسجَّل في بيانات الدفعة على الشبكة.",
    verseIntro: "قاعدة العمل",
    verseKey: "zakah",
  },
  paymentWidget: {
    sign: "وقّع وأرسل تدفّق الإعمار",
    pending: "بانتظار التحقق على الشبكة",
    success: "تمت العملية بنجاح",
    retry: "أعد المحاولة",
    txId: "معرّف العملية",
    base: "العملية الأساسية",
    donation: "مساهمة الإعمار (2.5%)",
    total: "إجمالي المساهمة",
    gas: "رسم الشبكة",
    error: "خطأ",
    dismiss: "إغلاق",
    splitTitle: "توزيع الإعمار",
    splitNote:
      "تُوجَّه نسبة 2.5% بشفافية إلى الإعمار الإنساني (غزة · السودان) وتُسجَّل في بيانات الدفعة على الشبكة ليشهدها كل رائد.",
    gasPreview: "رسم الشبكة الرئيسية: {fee} Pi · الإجمالي التقديري {gross} Pi",
  },
  support: {
    eyebrow: "طبقة الدعم · Haron-Clarity-Verify",
    title: "هارون: الوضوح والتحقق",
    body: "قبل أن تُعتمد أي دعوى أو أي رقم، يمرّ عبر خطوتين: يُبيَّن بلغة واضحة، ثم يُتحقَّق من مصدره. هذه الطبقة تحرس قاعدة سلطان: كل آية تُذكر بمرجعها.",
    clarityTitle: "الوضوح",
    clarityBody:
      "اشرح الصدر ويسّر الأمر: الفكرة تُقال بجملة واحدة مفهومة، بلا لبس ولا تهويل. الجملة القصيرة الواضحة أولى من الزخرفة.",
    clarityVerse: "clarity",
    verifyTitle: "التحقق",
    verifyBody:
      "تبيّنوا الخبر قبل الحكم: كل رقم وكل اقتباس يُطابَق مع مرجعه، وكل آية تُذكر بسورتها وآيتها.",
    verifyVerse: "tabayyanu",
    ruleTitle: "قاعدة الاستشهاد",
    ruleBody:
      "لا يُقتبس من القرآن الكريم في سلطان إلا بنصّه ومرجعه: اسم السورة ورقم الآية، مثل: يس 36:82.",
    analyzer: {
      label: "افحص نصًّا",
      placeholder: "الصق هنا نصًّا لفحص وضوحه واستيفاء الاستشهاد القرآني…",
      run: "افحص الآن",
      clear: "مسح",
      sample: "جرّب مثالًا",
      sampleText: "﴿كُن فَيَكُونُ﴾ — يس 36:82. سلطان منظومة سيادية واضحة على شبكة Pi، ومفتاحها يس.",
      empty: "أدخل نصًّا لبدء الفحص.",
      scoreLabel: "درجة الوضوح",
      verdictPass: "النص مستوفٍ: واضح وموثّق.",
      verdictReview: "النص يحتاج مراجعة قبل الاعتماد.",
      lockedNote: "المصطلحان المقفلان: سلطان · يس",
      privacyNote: "الفحص يجري في متصفحك فقط، ولا يُرسل النص إلى أي خادم.",
      statsSentences: "الجمل",
      statsAvgWords: "متوسط الكلمات للجملة",
      statsLongSentences: "جمل طويلة",
      findings: {
        clarityPass: "الجمل قصيرة وواضحة.",
        clarityWarn: "توجد جمل طويلة تحتاج تقسيمًا.",
        clarityFail: "النص طويل الجمل ويحتاج تبسيطًا.",
        citationPass: "الاستشهاد القرآني موثّق بمرجعه.",
        citationNone: "لا يوجد اقتباس قرآني في النص.",
        citationMissing: "اقتباس قرآني بلا مرجع: أضف السورة ورقم الآية (مثل: يس 36:82).",
        citationInvalid: "المرجع القرآني خارج النطاق الصحيح (السورة 1–114).",
        lockedPass: "المصطلحان المقفلان محفوظان: سلطان · يس.",
        lockedWarn: "استُبدل مصطلح مقفل بصيغة أخرى: اكتب «سلطان» و«يس» كما هما.",
        lockedNone: "لم يرد أي من المصطلحين المقفلين في النص.",
        hedgingPass: "لا ألفاظ ترجيح تُضعف الوضوح.",
        hedgingWarn: "ألفاظ ترجيح تُضعف الوضوح:",
      },
    },
  },
  footer: {
    line1: "سلطان · كن فيكون يس",
    line2: "السيادة: يس · مستقر",
    citationNote: "كل آية قرآنية في هذه الصفحة مذكورة بمرجعها (سورة:آية).",
    backToTop: "إلى الأعلى",
    rights: "منظومة سيادية على شبكة Pi",
  },
  contact: {
    metaTitle: "تواصل ودعم المجتمع — سلطان",
    metaDescription: "تواصل مع فريق سلطان للدعم أو الملاحظات أو التواصل المجتمعي.",
    eyebrow: "التواصل والدعم",
    title: "تواصل مع الديوان",
    body: "أبواب الديوان مفتوحة: للدعم أو الملاحظات أو التعاون المجتمعي.",
    githubLabel: "GitHub",
    platformLabel: "المنصة",
    platformValue: "شبكة Pi — الشبكة الرئيسية",
    form: {
      name: "الاسم",
      namePlaceholder: "اسمك",
      email: "البريد الإلكتروني",
      emailPlaceholder: "you@example.com",
      subject: "الموضوع",
      subjectPlaceholder: "كيف نساعدك؟",
      message: "الرسالة",
      messagePlaceholder: "اشرح استفسارك بالتفصيل…",
      submit: "أرسل الرسالة",
      sending: "جارٍ الإرسال…",
      footnote: "تُرسل هذه الرسالة إلى قناة دعم سلطان. قد يختلف وقت الرد حسب حجم الرسائل.",
      errors: {
        nameRequired: "الاسم مطلوب",
        nameMax: "الاسم يجب أن يكون أقل من 100 حرف",
        emailInvalid: "أدخل بريدًا إلكترونيًا صحيحًا",
        emailMax: "البريد يجب أن يكون أقل من 255 حرفًا",
        subjectRequired: "الموضوع مطلوب",
        subjectMax: "الموضوع يجب أن يكون أقل من 200 حرف",
        messageRequired: "الرسالة مطلوبة",
        messageMax: "الرسالة يجب أن تكون أقل من 2000 حرف",
      },
    },
    success: {
      title: "وصلت رسالتك",
      body: "شكرًا لتواصلك. سيراجع أمناء الديوان رسالتك ويردّون عبر القناة المناسبة.",
      again: "أرسل رسالة أخرى",
    },
    backHome: "العودة إلى سلطان",
    privacyLabel: "سياسة الخصوصية",
  },
};

const EN: AppCopy = {
  meta: {
    title: "Sultan — Kun Fayakun Yas | Manifest Sovereignty",
    description:
      "Sultan: one sovereign system on Pi Network in Kun Fayakun Yas mode, with the Haron clarity-and-verify support layer, and every Qur’anic verse cited by reference.",
  },
  header: { tagline: "Sovereign system", modeBadge: "Kun Fayakun Yas" },
  nav: {
    home: "Home",
    support: "Haron layer",
    gates: "System",
    payment: "Payment",
    contact: "Contact",
    privacy: "Privacy",
    terms: "Terms",
  },
  language: { label: "Language", aria: "Choose interface language" },
  common: { live: "LIVE", dismiss: "Dismiss", connectPi: "Connect Pi", connecting: "Connecting…" },
  hero: {
    badge: "Mode · Kun Fayakun Yas",
    accent: "Manifest Sovereignty",
    body: "One system on Pi Network: seven senses, 114 synchrony, and the Haron layer that clarifies and verifies. No value moves without your explicit approval in the Pi Wallet.",
    ctaPrimary: "Open the Haron layer",
    ctaConstitutionOpen: "Read the covenant",
    ctaConstitutionClose: "Hide the covenant",
    constitutionTitle: "The Sultan Covenant · Kun Fayakun Yas",
    constitutionBody:
      "Root: “Be, and it is” (Ya-Sin 36:82). Method: the Haron clarity-and-verify layer — expand the chest and ease the task (Ta-Ha 20:25-28), and verify a report before judging (Al-Hujurat 49:6). No custody of private keys, and no payment executes without your approval.",
    lockedLabel: "Locked terms",
    lockedBody: "سلطان · يس — kept exactly as written in every language.",
    sealCaption: "Key of 114",
    orbit: "114",
    chipHudhudLabel: "HUDHUD",
    chipHudhudStatus: "Radar online",
    chipRaghadanLabel: "RAGHADAN",
    chipRaghadanStatus: "Flow open",
    verseKey: "kun-fayakun",
  },
  gates: {
    eyebrow: "System gates",
    title: "Three gates, live",
    items: [
      { label: "Enablement", value: "ACTIVE", detail: "7 stations aligned" },
      { label: "Bird Network", value: "114 NODES", detail: "Global relay stable" },
      { label: "Protection", value: "19 GUARDS", detail: "Integrity verified" },
    ],
  },
  senses: {
    eyebrow: "Seven senses activation",
    title: "Calibrate the heart core",
    body: "Seven perception channels mapped to their surah keys. Activation stays local and leaves a clear, auditable state.",
    activate: "Activate senses",
    activated: "Senses synced",
    surahKey: "Surah key",
    synced: "Synced to heart core",
    note: "يس والقرآن الحكيم · Light of the 114 codes · Stable",
    verseKey: "yaseen-opening",
    items: [
      { name: "Hearing", key: "Al-Hadid" },
      { name: "Sight", key: "Al-Hashr" },
      { name: "Speech", key: "As-Saffat" },
      { name: "Touch", key: "Al-Jumu’ah" },
      { name: "Smell", key: "At-Taghabun" },
      { name: "Intuition", key: "Al-A’la" },
      { name: "Awareness", key: "Ya-Sin" },
    ],
  },
  wealth: {
    eyebrow: "Raghadan protocol",
    title: "Wealth gates",
    stats: [
      { value: "2.5%", label: "Zakat allocation" },
      { value: "7", label: "Senses synced" },
      { value: "8", label: "Human need gates" },
      { value: "∞", label: "Expansion horizon" },
    ],
    basisPrefix: "Zakat root",
    verseKey: "zakah",
  },
  payment: {
    eyebrow: "Pi mainnet utility",
    title: "Non-custodial bridge",
    body: "Connect your wallet to unlock the sovereign payment rail and route value through the Raghadan flow.",
    connect: "Connect wallet to continue",
    connectedAs: "Connected",
    errorFallback: "Pi wallet connection unavailable.",
    note: "2.5% of every payment is routed to humanitarian reconstruction and recorded in the on-chain payment metadata.",
    verseIntro: "Operating rule",
    verseKey: "zakah",
  },
  paymentWidget: {
    sign: "Sign & stream the reconstruction flow",
    pending: "Awaiting network verification",
    success: "Transaction successful",
    retry: "Try again",
    txId: "Transaction ID",
    base: "Base transaction",
    donation: "Reconstruction contribution (2.5%)",
    total: "Total contributed",
    gas: "Network fee",
    error: "Error",
    dismiss: "Dismiss",
    splitTitle: "Reconstruction split",
    splitNote:
      "The 2.5% flows transparently to humanitarian reconstruction (Gaza · Sudan) and is recorded on-chain in the payment metadata for every pioneer to witness.",
    gasPreview: "Mainnet gas: {fee} Pi · estimated total {gross} Pi",
  },
  support: {
    eyebrow: "Support layer · Haron-Clarity-Verify",
    title: "Haron: clarity and verification",
    body: "Before any claim or figure is accepted, it passes two steps: it is stated in clear language, then checked against its source. This layer guards Sultan’s rule: every verse is named with its reference.",
    clarityTitle: "Clarity",
    clarityBody:
      "Expand the chest and ease the task: an idea is said in one understandable sentence, without ambiguity or exaggeration. A short clear sentence beats ornament.",
    clarityVerse: "clarity",
    verifyTitle: "Verification",
    verifyBody:
      "Verify a report before judging: every figure and quotation is matched to its source, and every verse is named with its surah and ayah.",
    verifyVerse: "tabayyanu",
    ruleTitle: "The citation rule",
    ruleBody:
      "No Qur’anic text is quoted in Sultan without its wording and reference: surah name and ayah number, e.g. Ya-Sin 36:82.",
    analyzer: {
      label: "Check a text",
      placeholder:
        "Paste a text to check its clarity and whether its Qur’anic citation is complete…",
      run: "Run check",
      clear: "Clear",
      sample: "Try an example",
      sampleText:
        "﴿كُن فَيَكُونُ﴾ — Ya-Sin 36:82. سلطان is a clear sovereign system on Pi Network, and its key is يس.",
      empty: "Enter a text to begin.",
      scoreLabel: "Clarity score",
      verdictPass: "Passed: clear and documented.",
      verdictReview: "Needs review before it is relied on.",
      lockedNote: "Locked terms: سلطان · يس",
      privacyNote: "The check runs in your browser only; the text is never sent to a server.",
      statsSentences: "Sentences",
      statsAvgWords: "Avg words / sentence",
      statsLongSentences: "Long sentences",
      findings: {
        clarityPass: "Sentences are short and clear.",
        clarityWarn: "Some sentences are long and need splitting.",
        clarityFail: "The text has very long sentences and needs simplification.",
        citationPass: "The Qur’anic quotation is documented with its reference.",
        citationNone: "No Qur’anic quotation in the text.",
        citationMissing:
          "Qur’anic quotation without a reference: add the surah and ayah (e.g. Ya-Sin 36:82).",
        citationInvalid: "The Qur’anic reference is out of range (surah 1–114).",
        lockedPass: "Locked terms preserved: سلطان · يس.",
        lockedWarn: "A locked term was replaced: write «سلطان» and «يس» exactly.",
        lockedNone: "Neither locked term appears in the text.",
        hedgingPass: "No hedging words weaken clarity.",
        hedgingWarn: "Hedging words weaken clarity:",
      },
    },
  },
  footer: {
    line1: "سلطان · Kun Fayakun Yas",
    line2: "Sovereign: يس · Stable",
    citationNote: "Every Qur’anic verse on this page is shown with its reference (surah:ayah).",
    backToTop: "Back to top",
    rights: "A sovereign system on Pi Network",
  },
  contact: {
    metaTitle: "Contact & Community Support — Sultan",
    metaDescription:
      "Contact the Sultan team for support, feedback, or community outreach. Direct channel for Pi Network app inquiries.",
    eyebrow: "Contact & support",
    title: "Contact the Palace",
    body: "The Palace doors are open. Reach out for support, feedback, or community collaboration.",
    githubLabel: "GitHub",
    platformLabel: "Platform",
    platformValue: "Pi Network — Mainnet",
    form: {
      name: "Name",
      namePlaceholder: "Your name",
      email: "Email",
      emailPlaceholder: "you@example.com",
      subject: "Subject",
      subjectPlaceholder: "How can we help?",
      message: "Message",
      messagePlaceholder: "Describe your inquiry in detail…",
      submit: "Send message",
      sending: "Sending…",
      footnote:
        "This form submits to the Sultan support queue. Response times may vary based on inquiry volume.",
      errors: {
        nameRequired: "Name is required",
        nameMax: "Name must be under 100 characters",
        emailInvalid: "Please enter a valid email",
        emailMax: "Email must be under 255 characters",
        subjectRequired: "Subject is required",
        subjectMax: "Subject must be under 200 characters",
        messageRequired: "Message is required",
        messageMax: "Message must be under 2000 characters",
      },
    },
    success: {
      title: "Message received",
      body: "Thank you for reaching out. The Palace stewards will review your message and respond through the appropriate channel.",
      again: "Send another message",
    },
    backHome: "Return to Sultan",
    privacyLabel: "Privacy Policy",
  },
};

const DE: AppCopy = {
  meta: {
    title: "Sultan — Kun Fayakun Yas | Offenkundige Souveränität",
    description:
      "Sultan: ein souveränes System im Pi Network im Modus Kun Fayakun Yas, mit der Haron-Schicht für Klarheit und Verifikation; jeder Koranvers wird mit seiner Fundstelle genannt.",
  },
  header: { tagline: "Souveränes System", modeBadge: "Kun Fayakun Yas" },
  nav: {
    home: "Start",
    support: "Haron-Schicht",
    gates: "System",
    payment: "Zahlung",
    contact: "Kontakt",
    privacy: "Datenschutz",
    terms: "Bedingungen",
  },
  language: { label: "Sprache", aria: "Sprache der Oberfläche wählen" },
  common: {
    live: "LIVE",
    dismiss: "Schließen",
    connectPi: "Pi verbinden",
    connecting: "Verbinde…",
  },
  hero: {
    badge: "Modus · Kun Fayakun Yas",
    accent: "Offenkundige Souveränität",
    body: "Ein System im Pi Network: sieben Sinne, 114-Synchronie und die Haron-Schicht, die klärt und prüft. Kein Wert bewegt sich ohne deine ausdrückliche Freigabe in der Pi Wallet.",
    ctaPrimary: "Haron-Schicht öffnen",
    ctaConstitutionOpen: "Bund lesen",
    ctaConstitutionClose: "Bund ausblenden",
    constitutionTitle: "Der Sultan-Bund · Kun Fayakun Yas",
    constitutionBody:
      "Ursprung: „Sei, und es ist“ (Ya-Sin 36:82). Methode: die Haron-Schicht für Klarheit und Verifikation — weite die Brust und erleichtere die Aufgabe (Ta-Ha 20:25-28) und prüfe eine Nachricht, bevor du urteilst (Al-Hudschurat 49:6). Keine Verwahrung privater Schlüssel, und keine Zahlung erfolgt ohne deine Freigabe.",
    lockedLabel: "Gesperrte Begriffe",
    lockedBody: "سلطان · يس — bleiben in jeder Sprache unverändert.",
    sealCaption: "Schlüssel der 114",
    orbit: "114",
    chipHudhudLabel: "HUDHUD",
    chipHudhudStatus: "Radar online",
    chipRaghadanLabel: "RAGHADAN",
    chipRaghadanStatus: "Fluss offen",
    verseKey: "kun-fayakun",
  },
  gates: {
    eyebrow: "Systemtore",
    title: "Drei Tore, live",
    items: [
      { label: "Befähigung", value: "AKTIV", detail: "7 Stationen ausgerichtet" },
      { label: "Vogelnetzwerk", value: "114 KNOTEN", detail: "Globales Relais stabil" },
      { label: "Schutz", value: "19 WÄCHTER", detail: "Integrität geprüft" },
    ],
  },
  senses: {
    eyebrow: "Aktivierung der sieben Sinne",
    title: "Kalibriere den Herzkern",
    body: "Sieben Wahrnehmungskanäle, ihren Surenschlüsseln zugeordnet. Die Aktivierung bleibt lokal und hinterlässt einen klaren, prüfbaren Zustand.",
    activate: "Sinne aktivieren",
    activated: "Sinne synchronisiert",
    surahKey: "Surenschlüssel",
    synced: "Mit dem Herzkern synchron",
    note: "يس والقرآن الحكيم · Licht der 114 Codes · Stabil",
    verseKey: "yaseen-opening",
    items: [
      { name: "Hören", key: "Al-Hadid" },
      { name: "Sehen", key: "Al-Haschr" },
      { name: "Sprache", key: "As-Saffat" },
      { name: "Tastsinn", key: "Al-Dschumu’a" },
      { name: "Geruch", key: "At-Taghabun" },
      { name: "Intuition", key: "Al-A’la" },
      { name: "Bewusstsein", key: "Ya-Sin" },
    ],
  },
  wealth: {
    eyebrow: "Raghadan-Protokoll",
    title: "Tore des Reichtums",
    stats: [
      { value: "2.5%", label: "Zakat-Anteil" },
      { value: "7", label: "Sinne synchron" },
      { value: "8", label: "Tore menschlicher Not" },
      { value: "∞", label: "Horizont der Ausdehnung" },
    ],
    basisPrefix: "Ursprung der Zakat",
    verseKey: "zakah",
  },
  payment: {
    eyebrow: "Pi-Mainnet-Nutzen",
    title: "Nicht-verwahrende Brücke",
    body: "Verbinde deine Wallet, um die souveräne Zahlungsschiene freizuschalten und Werte durch den Raghadan-Fluss zu leiten.",
    connect: "Wallet verbinden",
    connectedAs: "Verbunden",
    errorFallback: "Pi-Wallet-Verbindung nicht verfügbar.",
    note: "2,5 % jeder Zahlung fließen in den humanitären Wiederaufbau und werden in den On-Chain-Zahlungsmetadaten festgehalten.",
    verseIntro: "Betriebsregel",
    verseKey: "zakah",
  },
  paymentWidget: {
    sign: "Unterzeichnen und Wiederaufbau-Fluss starten",
    pending: "Warte auf Netzwerkprüfung",
    success: "Transaktion erfolgreich",
    retry: "Erneut versuchen",
    txId: "Transaktions-ID",
    base: "Basis-Transaktion",
    donation: "Wiederaufbau-Beitrag (2,5 %)",
    total: "Gesamtbeitrag",
    gas: "Netzwerkgebühr",
    error: "Fehler",
    dismiss: "Schließen",
    splitTitle: "Wiederaufbau-Aufteilung",
    splitNote:
      "Die 2,5 % fließen transparent in den humanitären Wiederaufbau (Gaza · Sudan) und werden für jeden Pionier nachvollziehbar in den Zahlungsmetadaten der Blockchain festgehalten.",
    gasPreview: "Mainnet-Gebühr: {fee} Pi · geschätzte Summe {gross} Pi",
  },
  support: {
    eyebrow: "Unterstützungsschicht · Haron-Clarity-Verify",
    title: "Haron: Klarheit und Verifikation",
    body: "Bevor eine Aussage oder Zahl anerkannt wird, durchläuft sie zwei Schritte: Sie wird in klarer Sprache dargelegt und dann an ihrer Quelle geprüft. Diese Schicht hütet Sultans Regel: Jeder Vers wird mit seiner Fundstelle genannt.",
    clarityTitle: "Klarheit",
    clarityBody:
      "Weite die Brust und erleichtere die Aufgabe: Ein Gedanke wird in einem verständlichen Satz gesagt, ohne Mehrdeutigkeit und ohne Übertreibung. Ein kurzer klarer Satz ist besser als Zierrat.",
    clarityVerse: "clarity",
    verifyTitle: "Verifikation",
    verifyBody:
      "Prüfe eine Nachricht, bevor du urteilst: Jede Zahl und jedes Zitat wird mit seiner Quelle abgeglichen, und jeder Vers wird mit Sure und Aya genannt.",
    verifyVerse: "tabayyanu",
    ruleTitle: "Die Zitierregel",
    ruleBody:
      "Kein Korantext wird in Sultan ohne Wortlaut und Fundstelle zitiert: Surenname und Aya-Nummer, z. B. Ya-Sin 36:82.",
    analyzer: {
      label: "Text prüfen",
      placeholder:
        "Füge einen Text ein, um Klarheit und Vollständigkeit der Koran-Fundstelle zu prüfen…",
      run: "Prüfen",
      clear: "Leeren",
      sample: "Beispiel versuchen",
      sampleText:
        "﴿كُن فَيَكُونُ﴾ — Ya-Sin 36:82. سلطان ist ein klares souveränes System im Pi Network, und sein Schlüssel ist يس.",
      empty: "Gib einen Text ein, um zu beginnen.",
      scoreLabel: "Klarheitswert",
      verdictPass: "Bestanden: klar und belegt.",
      verdictReview: "Prüfung nötig, bevor es verlässlich ist.",
      lockedNote: "Gesperrte Begriffe: سلطان · يس",
      privacyNote:
        "Die Prüfung läuft nur in deinem Browser; der Text wird an keinen Server gesendet.",
      statsSentences: "Sätze",
      statsAvgWords: "Ø Wörter / Satz",
      statsLongSentences: "Lange Sätze",
      findings: {
        clarityPass: "Die Sätze sind kurz und klar.",
        clarityWarn: "Einige Sätze sind lang und müssen geteilt werden.",
        clarityFail: "Der Text hat sehr lange Sätze und muss vereinfacht werden.",
        citationPass: "Das Koranzitat ist mit seiner Fundstelle belegt.",
        citationNone: "Kein Koranzitat im Text.",
        citationMissing: "Koranzitat ohne Fundstelle: Ergänze Sure und Aya (z. B. Ya-Sin 36:82).",
        citationInvalid: "Die Koran-Fundstelle liegt außerhalb des gültigen Bereichs (Sure 1–114).",
        lockedPass: "Gesperrte Begriffe erhalten: سلطان · يس.",
        lockedWarn: "Ein gesperrter Begriff wurde ersetzt: Schreibe «سلطان» und «يس» genau so.",
        lockedNone: "Keiner der gesperrten Begriffe kommt im Text vor.",
        hedgingPass: "Keine Weichmacher schwächen die Klarheit.",
        hedgingWarn: "Weichmacher schwächen die Klarheit:",
      },
    },
  },
  footer: {
    line1: "سلطان · Kun Fayakun Yas",
    line2: "Souverän: يس · Stabil",
    citationNote: "Jeder Koranvers auf dieser Seite wird mit seiner Fundstelle genannt (Sure:Aya).",
    backToTop: "Nach oben",
    rights: "Ein souveränes System im Pi Network",
  },
  contact: {
    metaTitle: "Kontakt & Gemeinschaft — Sultan",
    metaDescription:
      "Kontaktiere das Sultan-Team für Unterstützung, Feedback oder gemeinschaftliche Zusammenarbeit.",
    eyebrow: "Kontakt & Unterstützung",
    title: "Kontakt zum Palast",
    body: "Die Tore des Palastes stehen offen. Melde dich für Unterstützung, Feedback oder Zusammenarbeit.",
    githubLabel: "GitHub",
    platformLabel: "Plattform",
    platformValue: "Pi Network — Mainnet",
    form: {
      name: "Name",
      namePlaceholder: "Dein Name",
      email: "E-Mail",
      emailPlaceholder: "you@example.com",
      subject: "Betreff",
      subjectPlaceholder: "Wie können wir helfen?",
      message: "Nachricht",
      messagePlaceholder: "Beschreibe dein Anliegen ausführlich…",
      submit: "Nachricht senden",
      sending: "Sende…",
      footnote:
        "Dieses Formular sendet an die Sultan-Support-Warteschlange. Die Antwortzeit kann je nach Anfragevolumen variieren.",
      errors: {
        nameRequired: "Name ist erforderlich",
        nameMax: "Der Name muss unter 100 Zeichen lang sein",
        emailInvalid: "Bitte gib eine gültige E-Mail-Adresse ein",
        emailMax: "Die E-Mail muss unter 255 Zeichen lang sein",
        subjectRequired: "Betreff ist erforderlich",
        subjectMax: "Der Betreff muss unter 200 Zeichen lang sein",
        messageRequired: "Nachricht ist erforderlich",
        messageMax: "Die Nachricht muss unter 2000 Zeichen lang sein",
      },
    },
    success: {
      title: "Nachricht erhalten",
      body: "Danke für deine Nachricht. Die Hüter des Palastes prüfen sie und antworten über den passenden Kanal.",
      again: "Weitere Nachricht senden",
    },
    backHome: "Zurück zu Sultan",
    privacyLabel: "Datenschutzerklärung",
  },
};

const FR: AppCopy = {
  meta: {
    title: "Sultan — Kun Fayakun Yas | Souveraineté manifeste",
    description:
      "Sultan : un système souverain sur Pi Network en mode Kun Fayakun Yas, avec la couche Haron de clarté et de vérification ; chaque verset du Coran est cité avec sa référence.",
  },
  header: { tagline: "Système souverain", modeBadge: "Kun Fayakun Yas" },
  nav: {
    home: "Accueil",
    support: "Couche Haron",
    gates: "Système",
    payment: "Paiement",
    contact: "Contact",
    privacy: "Confidentialité",
    terms: "Conditions",
  },
  language: { label: "Langue", aria: "Choisir la langue de l’interface" },
  common: {
    live: "DIRECT",
    dismiss: "Fermer",
    connectPi: "Connecter Pi",
    connecting: "Connexion…",
  },
  hero: {
    badge: "Mode · Kun Fayakun Yas",
    accent: "Souveraineté manifeste",
    body: "Un seul système sur Pi Network : sept sens, une synchronie 114, et la couche Haron qui clarifie et vérifie. Aucune valeur ne bouge sans ton approbation explicite dans le Pi Wallet.",
    ctaPrimary: "Ouvrir la couche Haron",
    ctaConstitutionOpen: "Lire le pacte",
    ctaConstitutionClose: "Masquer le pacte",
    constitutionTitle: "Le pacte Sultan · Kun Fayakun Yas",
    constitutionBody:
      "Fondement : « Sois, et il est » (Yâ-Sîn 36:82). Méthode : la couche Haron de clarté et de vérification — ouvre ma poitrine et facilite ma tâche (Tâ-Hâ 20:25-28), vérifie une nouvelle avant de juger (Al-Hujurât 49:6). Aucune garde de clés privées, et aucun paiement sans ton approbation.",
    lockedLabel: "Termes verrouillés",
    lockedBody: "سلطان · يس — conservés tels quels dans toutes les langues.",
    sealCaption: "Clé des 114",
    orbit: "114",
    chipHudhudLabel: "HUDHUD",
    chipHudhudStatus: "Radar en ligne",
    chipRaghadanLabel: "RAGHADAN",
    chipRaghadanStatus: "Flux ouvert",
    verseKey: "kun-fayakun",
  },
  gates: {
    eyebrow: "Portes du système",
    title: "Trois portes, en direct",
    items: [
      { label: "Activation", value: "ACTIF", detail: "7 stations alignées" },
      { label: "Réseau des oiseaux", value: "114 NŒUDS", detail: "Relais mondial stable" },
      { label: "Protection", value: "19 GARDES", detail: "Intégrité vérifiée" },
    ],
  },
  senses: {
    eyebrow: "Activation des sept sens",
    title: "Calibre le cœur du système",
    body: "Sept canaux de perception associés aux clés de leurs sourates. L’activation reste locale et laisse un état clair et vérifiable.",
    activate: "Activer les sens",
    activated: "Sens synchronisés",
    surahKey: "Clé de sourate",
    synced: "Synchronisé au cœur",
    note: "يس والقرآن الحكيم · Lumière des 114 codes · Stable",
    verseKey: "yaseen-opening",
    items: [
      { name: "Ouïe", key: "Al-Hadid" },
      { name: "Vue", key: "Al-Hashr" },
      { name: "Parole", key: "As-Saffat" },
      { name: "Toucher", key: "Al-Jumu’a" },
      { name: "Odorat", key: "At-Taghabun" },
      { name: "Intuition", key: "Al-A’la" },
      { name: "Conscience", key: "Yâ-Sîn" },
    ],
  },
  wealth: {
    eyebrow: "Protocole Raghadan",
    title: "Portes de la richesse",
    stats: [
      { value: "2,5 %", label: "Part de zakat" },
      { value: "7", label: "Sens synchronisés" },
      { value: "8", label: "Portes du besoin humain" },
      { value: "∞", label: "Horizon d’expansion" },
    ],
    basisPrefix: "Fondement de la zakat",
    verseKey: "zakah",
  },
  payment: {
    eyebrow: "Utilité du Pi mainnet",
    title: "Pont non dépositaire",
    body: "Connecte ton portefeuille pour ouvrir le rail de paiement souverain et faire passer la valeur par le flux Raghadan.",
    connect: "Connecter le portefeuille",
    connectedAs: "Connecté",
    errorFallback: "Connexion au portefeuille Pi indisponible.",
    note: "2,5 % de chaque paiement est dirigé vers la reconstruction humanitaire et inscrit dans les métadonnées on-chain du paiement.",
    verseIntro: "Règle de fonctionnement",
    verseKey: "zakah",
  },
  paymentWidget: {
    sign: "Signer et lancer le flux de reconstruction",
    pending: "En attente de vérification réseau",
    success: "Transaction réussie",
    retry: "Réessayer",
    txId: "ID de transaction",
    base: "Transaction de base",
    donation: "Contribution reconstruction (2,5 %)",
    total: "Total contribué",
    gas: "Frais de réseau",
    error: "Erreur",
    dismiss: "Fermer",
    splitTitle: "Répartition de la reconstruction",
    splitNote:
      "Les 2,5 % vont de façon transparente à la reconstruction humanitaire (Gaza · Soudan) et sont inscrits dans les métadonnées du paiement sur la chaîne, pour chaque pionnier.",
    gasPreview: "Gaz mainnet : {fee} Pi · total estimé {gross} Pi",
  },
  support: {
    eyebrow: "Couche d’appui · Haron-Clarity-Verify",
    title: "Haron : clarté et vérification",
    body: "Avant qu’une affirmation ou un chiffre soit accepté, il passe par deux étapes : il est énoncé clairement, puis vérifié à sa source. Cette couche garde la règle de Sultan : chaque verset est nommé avec sa référence.",
    clarityTitle: "Clarté",
    clarityBody:
      "Ouvre ma poitrine et facilite ma tâche : une idée se dit en une phrase compréhensible, sans ambiguïté ni emphase. Une phrase courte et claire vaut mieux qu’un ornement.",
    clarityVerse: "clarity",
    verifyTitle: "Vérification",
    verifyBody:
      "Vérifie une nouvelle avant de juger : chaque chiffre et chaque citation est rapproché de sa source, et chaque verset est nommé avec sa sourate et son verset.",
    verifyVerse: "tabayyanu",
    ruleTitle: "La règle de citation",
    ruleBody:
      "Aucun texte coranique n’est cité dans Sultan sans ses mots et sa référence : nom de la sourate et numéro de verset, par exemple Yâ-Sîn 36:82.",
    analyzer: {
      label: "Vérifier un texte",
      placeholder:
        "Colle ici un texte pour vérifier sa clarté et la complétude de sa citation coranique…",
      run: "Vérifier",
      clear: "Effacer",
      sample: "Essayer un exemple",
      sampleText:
        "﴿كُن فَيَكُونُ﴾ — Yâ-Sîn 36:82. سلطان est un système souverain clair sur Pi Network, et sa clé est يس.",
      empty: "Saisis un texte pour commencer.",
      scoreLabel: "Score de clarté",
      verdictPass: "Validé : clair et documenté.",
      verdictReview: "À revoir avant de s’y fier.",
      lockedNote: "Termes verrouillés : سلطان · يس",
      privacyNote:
        "La vérification s’exécute uniquement dans ton navigateur ; le texte n’est envoyé à aucun serveur.",
      statsSentences: "Phrases",
      statsAvgWords: "Mots / phrase (moy.)",
      statsLongSentences: "Phrases longues",
      findings: {
        clarityPass: "Les phrases sont courtes et claires.",
        clarityWarn: "Certaines phrases sont longues et à couper.",
        clarityFail: "Le texte a des phrases très longues et doit être simplifié.",
        citationPass: "La citation coranique est documentée avec sa référence.",
        citationNone: "Aucune citation coranique dans le texte.",
        citationMissing:
          "Citation coranique sans référence : ajoute la sourate et le verset (ex. Yâ-Sîn 36:82).",
        citationInvalid: "La référence coranique est hors plage (sourate 1–114).",
        lockedPass: "Termes verrouillés conservés : سلطان · يس.",
        lockedWarn: "Un terme verrouillé a été remplacé : écris « سلطان » et « يس » exactement.",
        lockedNone: "Aucun des termes verrouillés n’apparaît dans le texte.",
        hedgingPass: "Aucun terme d’hésitation n’affaiblit la clarté.",
        hedgingWarn: "Des termes d’hésitation affaiblissent la clarté :",
      },
    },
  },
  footer: {
    line1: "سلطان · Kun Fayakun Yas",
    line2: "Souverain : يس · Stable",
    citationNote:
      "Chaque verset du Coran sur cette page est affiché avec sa référence (sourate:verset).",
    backToTop: "Haut de page",
    rights: "Un système souverain sur Pi Network",
  },
  contact: {
    metaTitle: "Contact & soutien communautaire — Sultan",
    metaDescription:
      "Contacte l’équipe Sultan pour du soutien, des retours ou une collaboration communautaire.",
    eyebrow: "Contact & soutien",
    title: "Contacter le Palais",
    body: "Les portes du Palais sont ouvertes. Écris-nous pour du soutien, des retours ou une collaboration.",
    githubLabel: "GitHub",
    platformLabel: "Plateforme",
    platformValue: "Pi Network — Mainnet",
    form: {
      name: "Nom",
      namePlaceholder: "Ton nom",
      email: "E-mail",
      emailPlaceholder: "you@example.com",
      subject: "Objet",
      subjectPlaceholder: "Comment pouvons-nous aider ?",
      message: "Message",
      messagePlaceholder: "Décris ta demande en détail…",
      submit: "Envoyer le message",
      sending: "Envoi…",
      footnote:
        "Ce formulaire envoie vers la file de soutien Sultan. Le délai de réponse peut varier selon le volume des demandes.",
      errors: {
        nameRequired: "Le nom est requis",
        nameMax: "Le nom doit faire moins de 100 caractères",
        emailInvalid: "Saisis une adresse e-mail valide",
        emailMax: "L’e-mail doit faire moins de 255 caractères",
        subjectRequired: "L’objet est requis",
        subjectMax: "L’objet doit faire moins de 200 caractères",
        messageRequired: "Le message est requis",
        messageMax: "Le message doit faire moins de 2000 caractères",
      },
    },
    success: {
      title: "Message reçu",
      body: "Merci de nous avoir écrit. Les gardiens du Palais examineront ton message et répondront par le canal approprié.",
      again: "Envoyer un autre message",
    },
    backHome: "Retour à Sultan",
    privacyLabel: "Politique de confidentialité",
  },
};

const ES: AppCopy = {
  meta: {
    title: "Sultan — Kun Fayakun Yas | Soberanía manifiesta",
    description:
      "Sultan: un sistema soberano en Pi Network en modo Kun Fayakun Yas, con la capa Haron de claridad y verificación; cada versículo del Corán se cita con su referencia.",
  },
  header: { tagline: "Sistema soberano", modeBadge: "Kun Fayakun Yas" },
  nav: {
    home: "Inicio",
    support: "Capa Haron",
    gates: "Sistema",
    payment: "Pago",
    contact: "Contacto",
    privacy: "Privacidad",
    terms: "Términos",
  },
  language: { label: "Idioma", aria: "Elegir el idioma de la interfaz" },
  common: {
    live: "EN VIVO",
    dismiss: "Cerrar",
    connectPi: "Conectar Pi",
    connecting: "Conectando…",
  },
  hero: {
    badge: "Modo · Kun Fayakun Yas",
    accent: "Soberanía manifiesta",
    body: "Un solo sistema en Pi Network: siete sentidos, sincronía 114 y la capa Haron que aclara y verifica. Ningún valor se mueve sin tu aprobación explícita en la Pi Wallet.",
    ctaPrimary: "Abrir la capa Haron",
    ctaConstitutionOpen: "Leer el pacto",
    ctaConstitutionClose: "Ocultar el pacto",
    constitutionTitle: "El pacto Sultan · Kun Fayakun Yas",
    constitutionBody:
      "Raíz: «Sé, y es» (Ya-Sin 36:82). Método: la capa Haron de claridad y verificación — expande mi pecho y facilita mi tarea (Ta-Ha 20:25-28), y verifica una noticia antes de juzgar (Al-Huyurat 49:6). Sin custodia de claves privadas y ningún pago se ejecuta sin tu aprobación.",
    lockedLabel: "Términos bloqueados",
    lockedBody: "سلطان · يس — se conservan tal cual en todos los idiomas.",
    sealCaption: "Llave de los 114",
    orbit: "114",
    chipHudhudLabel: "HUDHUD",
    chipHudhudStatus: "Radar en línea",
    chipRaghadanLabel: "RAGHADAN",
    chipRaghadanStatus: "Flujo abierto",
    verseKey: "kun-fayakun",
  },
  gates: {
    eyebrow: "Puertas del sistema",
    title: "Tres puertas, en vivo",
    items: [
      { label: "Habilitación", value: "ACTIVO", detail: "7 estaciones alineadas" },
      { label: "Red de aves", value: "114 NODOS", detail: "Retransmisión global estable" },
      { label: "Protección", value: "19 GUARDIANES", detail: "Integridad verificada" },
    ],
  },
  senses: {
    eyebrow: "Activación de los siete sentidos",
    title: "Calibra el corazón del sistema",
    body: "Siete canales de percepción asociados a las claves de sus suras. La activación es local y deja un estado claro y auditable.",
    activate: "Activar sentidos",
    activated: "Sentidos sincronizados",
    surahKey: "Clave de sura",
    synced: "Sincronizado al corazón",
    note: "يس والقرآن الحكيم · Luz de los 114 códigos · Estable",
    verseKey: "yaseen-opening",
    items: [
      { name: "Oído", key: "Al-Hadid" },
      { name: "Vista", key: "Al-Hashr" },
      { name: "Habla", key: "As-Saffat" },
      { name: "Tacto", key: "Al-Yumu’a" },
      { name: "Olfato", key: "At-Taghabun" },
      { name: "Intuición", key: "Al-A’la" },
      { name: "Conciencia", key: "Ya-Sin" },
    ],
  },
  wealth: {
    eyebrow: "Protocolo Raghadan",
    title: "Puertas de la riqueza",
    stats: [
      { value: "2,5 %", label: "Asignación de zakat" },
      { value: "7", label: "Sentidos sincronizados" },
      { value: "8", label: "Puertas de la necesidad humana" },
      { value: "∞", label: "Horizonte de expansión" },
    ],
    basisPrefix: "Raíz del zakat",
    verseKey: "zakah",
  },
  payment: {
    eyebrow: "Utilidad del Pi mainnet",
    title: "Puente no custodial",
    body: "Conecta tu billetera para abrir el riel de pago soberano y dirigir el valor por el flujo Raghadan.",
    connect: "Conectar billetera",
    connectedAs: "Conectado",
    errorFallback: "Conexión con la billetera Pi no disponible.",
    note: "El 2,5 % de cada pago se dirige a la reconstrucción humanitaria y se registra en los metadatos on-chain del pago.",
    verseIntro: "Regla de operación",
    verseKey: "zakah",
  },
  paymentWidget: {
    sign: "Firmar e iniciar el flujo de reconstrucción",
    pending: "Esperando verificación en la red",
    success: "Transacción exitosa",
    retry: "Reintentar",
    txId: "ID de transacción",
    base: "Transacción base",
    donation: "Contribución a la reconstrucción (2,5 %)",
    total: "Total aportado",
    gas: "Tarifa de red",
    error: "Error",
    dismiss: "Cerrar",
    splitTitle: "Reparto de reconstrucción",
    splitNote:
      "El 2,5 % va de forma transparente a la reconstrucción humanitaria (Gaza · Sudán) y se registra en los metadatos del pago en la cadena para cada pionero.",
    gasPreview: "Gas de mainnet: {fee} Pi · total estimado {gross} Pi",
  },
  support: {
    eyebrow: "Capa de apoyo · Haron-Clarity-Verify",
    title: "Haron: claridad y verificación",
    body: "Antes de aceptar una afirmación o una cifra, pasa por dos pasos: se expone con lenguaje claro y luego se comprueba en su fuente. Esta capa custodia la regla de Sultan: cada versículo se nombra con su referencia.",
    clarityTitle: "Claridad",
    clarityBody:
      "Expande mi pecho y facilita mi tarea: una idea se dice en una frase comprensible, sin ambigüedad ni exageración. Una frase corta y clara vale más que un adorno.",
    clarityVerse: "clarity",
    verifyTitle: "Verificación",
    verifyBody:
      "Verifica una noticia antes de juzgar: cada cifra y cada cita se contrasta con su fuente, y cada versículo se nombra con su sura y aleya.",
    verifyVerse: "tabayyanu",
    ruleTitle: "La regla de cita",
    ruleBody:
      "Ningún texto coránico se cita en Sultan sin sus palabras y su referencia: nombre de la sura y número de aleya, por ejemplo Ya-Sin 36:82.",
    analyzer: {
      label: "Revisar un texto",
      placeholder:
        "Pega aquí un texto para revisar su claridad y si la cita coránica está completa…",
      run: "Revisar",
      clear: "Limpiar",
      sample: "Probar un ejemplo",
      sampleText:
        "﴿كُن فَيَكُونُ﴾ — Ya-Sin 36:82. سلطان es un sistema soberano claro en Pi Network, y su llave es يس.",
      empty: "Introduce un texto para empezar.",
      scoreLabel: "Puntuación de claridad",
      verdictPass: "Aprobado: claro y documentado.",
      verdictReview: "Necesita revisión antes de confiar en él.",
      lockedNote: "Términos bloqueados: سلطان · يس",
      privacyNote:
        "La revisión se ejecuta solo en tu navegador; el texto no se envía a ningún servidor.",
      statsSentences: "Frases",
      statsAvgWords: "Palabras / frase (med.)",
      statsLongSentences: "Frases largas",
      findings: {
        clarityPass: "Las frases son cortas y claras.",
        clarityWarn: "Hay frases largas que conviene dividir.",
        clarityFail: "El texto tiene frases muy largas y necesita simplificarse.",
        citationPass: "La cita coránica está documentada con su referencia.",
        citationNone: "No hay ninguna cita coránica en el texto.",
        citationMissing:
          "Cita coránica sin referencia: añade la sura y la aleya (p. ej. Ya-Sin 36:82).",
        citationInvalid: "La referencia coránica está fuera de rango (sura 1–114).",
        lockedPass: "Términos bloqueados conservados: سلطان · يس.",
        lockedWarn: "Se sustituyó un término bloqueado: escribe «سلطان» e «يس» tal cual.",
        lockedNone: "Ninguno de los términos bloqueados aparece en el texto.",
        hedgingPass: "Ninguna palabra dubitativa debilita la claridad.",
        hedgingWarn: "Palabras dubitativas debilitan la claridad:",
      },
    },
  },
  footer: {
    line1: "سلطان · Kun Fayakun Yas",
    line2: "Soberano: يس · Estable",
    citationNote:
      "Cada versículo del Corán en esta página se muestra con su referencia (sura:aleya).",
    backToTop: "Volver arriba",
    rights: "Un sistema soberano en Pi Network",
  },
  contact: {
    metaTitle: "Contacto y apoyo comunitario — Sultan",
    metaDescription:
      "Contacta con el equipo de Sultan para soporte, comentarios o colaboración comunitaria.",
    eyebrow: "Contacto y soporte",
    title: "Contacta con el Palacio",
    body: "Las puertas del Palacio están abiertas. Escríbenos para soporte, comentarios o colaboración comunitaria.",
    githubLabel: "GitHub",
    platformLabel: "Plataforma",
    platformValue: "Pi Network — Mainnet",
    form: {
      name: "Nombre",
      namePlaceholder: "Tu nombre",
      email: "Correo electrónico",
      emailPlaceholder: "you@example.com",
      subject: "Asunto",
      subjectPlaceholder: "¿Cómo podemos ayudar?",
      message: "Mensaje",
      messagePlaceholder: "Describe tu consulta en detalle…",
      submit: "Enviar mensaje",
      sending: "Enviando…",
      footnote:
        "Este formulario envía a la cola de soporte de Sultan. El tiempo de respuesta puede variar según el volumen de consultas.",
      errors: {
        nameRequired: "El nombre es obligatorio",
        nameMax: "El nombre debe tener menos de 100 caracteres",
        emailInvalid: "Introduce un correo electrónico válido",
        emailMax: "El correo debe tener menos de 255 caracteres",
        subjectRequired: "El asunto es obligatorio",
        subjectMax: "El asunto debe tener menos de 200 caracteres",
        messageRequired: "El mensaje es obligatorio",
        messageMax: "El mensaje debe tener menos de 2000 caracteres",
      },
    },
    success: {
      title: "Mensaje recibido",
      body: "Gracias por escribirnos. Los custodios del Palacio revisarán tu mensaje y responderán por el canal adecuado.",
      again: "Enviar otro mensaje",
    },
    backHome: "Volver a Sultan",
    privacyLabel: "Política de privacidad",
  },
};

const IT: AppCopy = {
  meta: {
    title: "Sultan — Kun Fayakun Yas | Sovranità manifesta",
    description:
      "Sultan: un sistema sovrano su Pi Network in modalità Kun Fayakun Yas, con il livello Haron di chiarezza e verifica; ogni versetto del Corano è citato con il suo riferimento.",
  },
  header: { tagline: "Sistema sovrano", modeBadge: "Kun Fayakun Yas" },
  nav: {
    home: "Home",
    support: "Livello Haron",
    gates: "Sistema",
    payment: "Pagamento",
    contact: "Contatti",
    privacy: "Privacy",
    terms: "Termini",
  },
  language: { label: "Lingua", aria: "Scegli la lingua dell’interfaccia" },
  common: { live: "LIVE", dismiss: "Chiudi", connectPi: "Collega Pi", connecting: "Connessione…" },
  hero: {
    badge: "Modalità · Kun Fayakun Yas",
    accent: "Sovranità manifesta",
    body: "Un solo sistema su Pi Network: sette sensi, sincronia 114 e il livello Haron che chiarisce e verifica. Nessun valore si muove senza la tua approvazione esplicita nel Pi Wallet.",
    ctaPrimary: "Apri il livello Haron",
    ctaConstitutionOpen: "Leggi il patto",
    ctaConstitutionClose: "Nascondi il patto",
    constitutionTitle: "Il patto Sultan · Kun Fayakun Yas",
    constitutionBody:
      "Radice: «Sii, ed è» (Yā-Sīn 36:82). Metodo: il livello Haron di chiarezza e verifica — apri il mio petto e rendimi facile il compito (Ta-Ha 20:25-28), e verifica una notizia prima di giudicare (Al-Hujurat 49:6). Nessuna custodia di chiavi private e nessun pagamento senza la tua approvazione.",
    lockedLabel: "Termini bloccati",
    lockedBody: "سلطان · يس — restano tali e quali in ogni lingua.",
    sealCaption: "Chiave dei 114",
    orbit: "114",
    chipHudhudLabel: "HUDHUD",
    chipHudhudStatus: "Radar online",
    chipRaghadanLabel: "RAGHADAN",
    chipRaghadanStatus: "Flusso aperto",
    verseKey: "kun-fayakun",
  },
  gates: {
    eyebrow: "Porte del sistema",
    title: "Tre porte, in diretta",
    items: [
      { label: "Abilitazione", value: "ATTIVO", detail: "7 stazioni allineate" },
      { label: "Rete degli uccelli", value: "114 NODI", detail: "Relay globale stabile" },
      { label: "Protezione", value: "19 GUARDIANI", detail: "Integrità verificata" },
    ],
  },
  senses: {
    eyebrow: "Attivazione dei sette sensi",
    title: "Calibra il cuore del sistema",
    body: "Sette canali di percezione associati alle chiavi delle loro sure. L’attivazione resta locale e lascia uno stato chiaro e verificabile.",
    activate: "Attiva i sensi",
    activated: "Sensi sincronizzati",
    surahKey: "Chiave della sura",
    synced: "Sincronizzato al cuore",
    note: "يس والقرآن الحكيم · Luce dei 114 codici · Stabile",
    verseKey: "yaseen-opening",
    items: [
      { name: "Udito", key: "Al-Hadid" },
      { name: "Vista", key: "Al-Hashr" },
      { name: "Parola", key: "As-Saffat" },
      { name: "Tatto", key: "Al-Jumu’a" },
      { name: "Olfatto", key: "At-Taghabun" },
      { name: "Intuizione", key: "Al-A’la" },
      { name: "Coscienza", key: "Yā-Sīn" },
    ],
  },
  wealth: {
    eyebrow: "Protocollo Raghadan",
    title: "Porte della ricchezza",
    stats: [
      { value: "2,5 %", label: "Quota zakat" },
      { value: "7", label: "Sensi sincronizzati" },
      { value: "8", label: "Porte del bisogno umano" },
      { value: "∞", label: "Orizzonte di espansione" },
    ],
    basisPrefix: "Radice della zakat",
    verseKey: "zakah",
  },
  payment: {
    eyebrow: "Utilità del Pi mainnet",
    title: "Ponte non custodiale",
    body: "Collega il tuo wallet per sbloccare la rotaia di pagamento sovrana e far passare il valore nel flusso Raghadan.",
    connect: "Collega il wallet",
    connectedAs: "Collegato",
    errorFallback: "Connessione al wallet Pi non disponibile.",
    note: "Il 2,5 % di ogni pagamento va alla ricostruzione umanitaria ed è registrato nei metadati on-chain del pagamento.",
    verseIntro: "Regola operativa",
    verseKey: "zakah",
  },
  paymentWidget: {
    sign: "Firma e avvia il flusso di ricostruzione",
    pending: "In attesa di verifica sulla rete",
    success: "Transazione riuscita",
    retry: "Riprova",
    txId: "ID transazione",
    base: "Transazione base",
    donation: "Contributo ricostruzione (2,5 %)",
    total: "Totale contribuito",
    gas: "Commissione di rete",
    error: "Errore",
    dismiss: "Chiudi",
    splitTitle: "Ripartizione ricostruzione",
    splitNote:
      "Il 2,5 % va in modo trasparente alla ricostruzione umanitaria (Gaza · Sudan) ed è registrato nei metadati del pagamento sulla catena, per ogni pioniere.",
    gasPreview: "Gas mainnet: {fee} Pi · totale stimato {gross} Pi",
  },
  support: {
    eyebrow: "Livello di supporto · Haron-Clarity-Verify",
    title: "Haron: chiarezza e verifica",
    body: "Prima che un’affermazione o un numero venga accettato, passa attraverso due passi: viene esposto con linguaggio chiaro e poi controllato alla fonte. Questo livello custodisce la regola di Sultan: ogni versetto è nominato con il suo riferimento.",
    clarityTitle: "Chiarezza",
    clarityBody:
      "Apri il mio petto e rendimi facile il compito: un’idea si dice in una frase comprensibile, senza ambiguità né enfasi. Una frase breve e chiara vale più di un ornamento.",
    clarityVerse: "clarity",
    verifyTitle: "Verifica",
    verifyBody:
      "Verifica una notizia prima di giudicare: ogni numero e ogni citazione è confrontato con la fonte, e ogni versetto è nominato con la sura e il versetto.",
    verifyVerse: "tabayyanu",
    ruleTitle: "La regola della citazione",
    ruleBody:
      "Nessun testo coranico è citato in Sultan senza parole e riferimento: nome della sura e numero del versetto, ad esempio Yā-Sīn 36:82.",
    analyzer: {
      label: "Controlla un testo",
      placeholder:
        "Incolla qui un testo per controllarne la chiarezza e la completezza della citazione coranica…",
      run: "Controlla",
      clear: "Cancella",
      sample: "Prova un esempio",
      sampleText:
        "﴿كُن فَيَكُونُ﴾ — Yā-Sīn 36:82. سلطان è un sistema sovrano chiaro su Pi Network, e la sua chiave è يس.",
      empty: "Inserisci un testo per iniziare.",
      scoreLabel: "Punteggio di chiarezza",
      verdictPass: "Superato: chiaro e documentato.",
      verdictReview: "Da rivedere prima di farvi affidamento.",
      lockedNote: "Termini bloccati: سلطان · يس",
      privacyNote:
        "Il controllo avviene solo nel tuo browser; il testo non viene inviato a nessun server.",
      statsSentences: "Frasi",
      statsAvgWords: "Parole / frase (media)",
      statsLongSentences: "Frasi lunghe",
      findings: {
        clarityPass: "Le frasi sono brevi e chiare.",
        clarityWarn: "Alcune frasi sono lunghe e vanno divise.",
        clarityFail: "Il testo ha frasi molto lunghe e va semplificato.",
        citationPass: "La citazione coranica è documentata con il riferimento.",
        citationNone: "Nessuna citazione coranica nel testo.",
        citationMissing:
          "Citazione coranica senza riferimento: aggiungi sura e versetto (es. Yā-Sīn 36:82).",
        citationInvalid: "Il riferimento coranico è fuori intervallo (sura 1–114).",
        lockedPass: "Termini bloccati conservati: سلطان · يس.",
        lockedWarn: "Un termine bloccato è stato sostituito: scrivi «سلطان» e «يس» esattamente.",
        lockedNone: "Nessuno dei termini bloccati compare nel testo.",
        hedgingPass: "Nessuna parola dubitativa indebolisce la chiarezza.",
        hedgingWarn: "Parole dubitative indeboliscono la chiarezza:",
      },
    },
  },
  footer: {
    line1: "سلطان · Kun Fayakun Yas",
    line2: "Sovrano: يس · Stabile",
    citationNote:
      "Ogni versetto del Corano in questa pagina è mostrato con il suo riferimento (sura:versetto).",
    backToTop: "Torna su",
    rights: "Un sistema sovrano su Pi Network",
  },
  contact: {
    metaTitle: "Contatti e supporto della comunità — Sultan",
    metaDescription:
      "Contatta il team Sultan per supporto, feedback o collaborazione con la comunità.",
    eyebrow: "Contatti e supporto",
    title: "Contatta il Palazzo",
    body: "Le porte del Palazzo sono aperte. Scrivici per supporto, feedback o collaborazione con la comunità.",
    githubLabel: "GitHub",
    platformLabel: "Piattaforma",
    platformValue: "Pi Network — Mainnet",
    form: {
      name: "Nome",
      namePlaceholder: "Il tuo nome",
      email: "E-mail",
      emailPlaceholder: "you@example.com",
      subject: "Oggetto",
      subjectPlaceholder: "Come possiamo aiutare?",
      message: "Messaggio",
      messagePlaceholder: "Descrivi la tua richiesta in dettaglio…",
      submit: "Invia messaggio",
      sending: "Invio…",
      footnote:
        "Questo modulo invia alla coda di supporto Sultan. I tempi di risposta possono variare in base al volume delle richieste.",
      errors: {
        nameRequired: "Il nome è obbligatorio",
        nameMax: "Il nome deve essere inferiore a 100 caratteri",
        emailInvalid: "Inserisci un indirizzo e-mail valido",
        emailMax: "L’e-mail deve essere inferiore a 255 caratteri",
        subjectRequired: "L’oggetto è obbligatorio",
        subjectMax: "L’oggetto deve essere inferiore a 200 caratteri",
        messageRequired: "Il messaggio è obbligatorio",
        messageMax: "Il messaggio deve essere inferiore a 2000 caratteri",
      },
    },
    success: {
      title: "Messaggio ricevuto",
      body: "Grazie per averci scritto. I custodi del Palazzo esamineranno il messaggio e risponderanno tramite il canale adatto.",
      again: "Invia un altro messaggio",
    },
    backHome: "Torna a Sultan",
    privacyLabel: "Informativa sulla privacy",
  },
};

export const COPY: Record<Locale, AppCopy> = {
  ar: AR,
  en: EN,
  de: DE,
  fr: FR,
  es: ES,
  it: IT,
};

export function copyFor(locale: Locale): AppCopy {
  return COPY[locale] ?? AR;
}
