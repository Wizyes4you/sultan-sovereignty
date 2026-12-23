// Privacy Policy and Terms of Service in all six locales.
import type { Locale } from "./covenant";

export interface LegalSection {
  title: string;
  body: string;
}

export interface LegalDocument {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  intro: string;
  effectiveLabel: string;
  effectiveDate: string;
  note: string;
  sections: LegalSection[];
  otherLabel: string;
}

export interface LegalCopy {
  navAria: string;
  privacyLabel: string;
  termsLabel: string;
  backHome: string;
  verseNote: string;
  privacy: LegalDocument;
  terms: LegalDocument;
}

const AR: LegalCopy = {
  navAria: "التنقل القانوني",
  privacyLabel: "الخصوصية",
  termsLabel: "الشروط",
  backHome: "العودة إلى سلطان",
  verseNote: "تذكر سلطان الآيات القرآنية دائمًا بمرجعها (سورة:آية).",
  privacy: {
    metaTitle: "سياسة الخصوصية — سلطان",
    metaDescription:
      "سياسة خصوصية سلطان: المصادقة عبر شبكة Pi، والرعاية الأخلاقية للبيانات، وعدم تخزين المفاتيح الخاصة.",
    eyebrow: "الحماية والخصوصية",
    title: "سياسة الخصوصية",
    intro: "بيان واضح لكيفية حماية سلطان للثقة، وتحديد ما يُجمع، والتعامل مع معلومات حساب شبكة Pi.",
    effectiveLabel: "تاريخ السريان",
    effectiveDate: "24 سبتمبر 2026",
    note: "تلتزم سلطان بمبادئ الثقة والصدق والعدل والتقنية المسؤولة، وتنطبق هذه السياسة على تطبيق سلطان وتكامله مع متصفح Pi.",
    otherLabel: "اقرأ شروط الخدمة",
    sections: [
      {
        title: "1. الثقة والأمانة والرعاية",
        body: "تلتزم سلطان برعاية البيانات بشفافية وأمانة. لا نجمع إلا ما يلزم لتقديم التطبيق وحماية المنظومة وتشغيل الخدمة بمسؤولية.",
      },
      {
        title: "2. المصادقة عبر شبكة Pi",
        body: "عند الدخول عبر متصفح Pi وحزمة Pi SDK، قد تتلقى سلطان معرّف مستخدم Pi واسم المستخدم العائدين من منصة Pi. يُستخدمان لإنشاء جلسة التطبيق وربط النشاط بالحساب الموثَّق.",
      },
      {
        title: "3. لا بيانات حساسة ولا مفاتيح خاصة",
        body: "لا تجمع سلطان بيانات شخصية حساسة كالأرقام الحكومية أو البيانات الحيوية أو بيانات الحسابات المالية. ولا تطلب عبارة الاسترداد أو المفاتيح الخاصة لمحفظة Pi ولا تخزّنها ولا تتحكم بها. تبقى الموافقات داخل محفظة Pi ومنصة Pi.",
      },
      {
        title: "4. التخزين المحلي",
        body: "قد يستخدم التطبيق التخزين المحلي في المتصفح لتذكّر تفضيلات غير حساسة وحالة الواجهة. يمكنك مسحه من إعدادات المتصفح. لا يُستخدم التخزين المحلي لحفظ مفاتيح المحفظة.",
      },
      {
        title: "5. الأمن",
        body: "نطبّق معايير أمنية عالية تشمل تشفير HTTPS، وأقل صلاحية ممكنة، وإدارة آمنة للجلسات، ومراقبة إساءة الاستخدام. لا خدمة متصلة تضمن أمانًا مطلقًا، فاحمِ حساب Pi ولا تشارك أسرار المحفظة.",
      },
      {
        title: "6. المشاركة والاحتفاظ",
        body: "لا نبيع المعلومات الشخصية ولا نؤجّرها. قد تُشارك مع شبكة Pi بالقدر اللازم للمصادقة وتدفقات المنصة، أو حيث يوجب القانون. لا نحتفظ بالمعلومات إلا لمدة تخدم غرضًا تشغيليًا أو أمنيًا أو قانونيًا مشروعًا.",
      },
      {
        title: "7. اختياراتك والتحديثات",
        body: "يمكنك التوقف عن استخدام سلطان أو مسح بيانات المتصفح أو التواصل مع مالك المشروع بشأن الخصوصية. قد نحدّث هذه السياسة مع تطوّر التطبيق، ويحدد تاريخ السريان أدناه النسخة الحالية.",
      },
    ],
  },
  terms: {
    metaTitle: "شروط الخدمة — سلطان",
    metaDescription: "شروط خدمة سلطان: السلوك الأخلاقي، وتكامل متصفح Pi، والاستخدام العادل.",
    eyebrow: "العهد والاستخدام",
    title: "شروط الخدمة",
    intro: "مبادئ للسلوك الأخلاقي والاستخدام العادل والمشاركة المسؤولة في تطبيق سلطان على شبكة Pi.",
    effectiveLabel: "تاريخ السريان",
    effectiveDate: "24 سبتمبر 2026",
    note: "بُنيت سلطان على النزاهة والمساءلة والوصول العادل. يُرجى قراءة هذه الشروط قبل استخدام المصادقة عبر Pi أو أي تدفق خدمة مرتبط.",
    otherLabel: "اقرأ سياسة الخصوصية",
    sections: [
      {
        title: "1. السلوك الأخلاقي والقبول",
        body: "باستخدامك سلطان فإنك توافق على التصرف بشكل قانوني وأمين ومحترم تجاه المشاركين. يجب أن يدعم استخدام الخدمة النزاهة والإنصاف والسلامة والأغراض المشروعة لشبكة Pi.",
      },
      {
        title: "2. متصفح Pi ونظام API",
        body: "صُمم سلطان للعمل داخل متصفح Pi وتدفقات منصة Pi المعتمدة. توافق على اتباع سياسات شبكة Pi واستخدام حزمة Pi SDK ونقاط API الرسمية كما هي مقصودة، وتقديم معلومات دقيقة عند المصادقة أو الدفع.",
      },
      {
        title: "3. الاستخدام المحظور",
        body: "لا يجوز استغلال الثغرات أو الهندسة العكسية أو فك التجميع أو تجاوز المصادقة وضوابط الدفع أو انتحال شخصية غيرك أو إدخال شيفرات خبيثة أو كشط البيانات المحمية أو استخدام الروبوتات والبريد المزعج لتعطيل الخدمة.",
      },
      {
        title: "4. مسؤولية الحساب والمحفظة",
        body: "أنت مسؤول عن حساب Pi وأمن جهازك وكل إجراء توافق عليه من محفظة Pi. لا تطلب سلطان أبدًا المفاتيح الخاصة أو عبارة الاسترداد. راجع كل عملية في محفظة Pi قبل الموافقة.",
      },
      {
        title: "5. تحديثات الخدمة وتوفرها",
        body: "قد نحدّث الميزات أو نعلّقها أو نوقفها لتحسين الأمن أو الالتزام بمتطلبات المنصة. لا نضمن استمرار الخدمة بلا انقطاع ولا توافقها مع كل جهاز.",
      },
      {
        title: "6. إخلاء المسؤولية وحدودها",
        body: "تُقدَّم سلطان كما هي وحسب توفرها. إلى أقصى حد يسمح به القانون، لا يتحمل مالك المشروع الخسائر غير المباشرة أو انقطاع الشبكة أو تغييرات المنصات الخارجية أو الوصول غير المصرح الناتج عن إهمال المستخدم أو العمليات التي وافق عليها. لا شيء هنا يحدّ من حقوق لا يجوز الحد منها.",
      },
      {
        title: "7. الملكية الفكرية",
        body: "هوية سلطان وواجهته ومحتواه الأصلي ملك لمالك المشروع ما لم يُذكر خلاف ذلك. لا يجوز نسخ المواد المحمية أو إعادة نشرها أو بيعها أو اشتقاق أعمال منها دون إذن.",
      },
      {
        title: "8. التغييرات والتواصل",
        body: "قد تُراجع هذه الشروط مع تطوّر التطبيق. استمرار الاستخدام بعد التحديث يعني القبول بالشروط المعدّلة. تُوجَّه الأسئلة عبر قناة الدعم الرسمية.",
      },
    ],
  },
};

const EN: LegalCopy = {
  navAria: "Legal navigation",
  privacyLabel: "Privacy",
  termsLabel: "Terms",
  backHome: "Return to Sultan",
  verseNote: "Sultan always cites Qur’anic verses with their reference (surah:ayah).",
  privacy: {
    metaTitle: "Privacy Policy — Sultan",
    metaDescription:
      "Sultan Privacy Policy: Pi Network authentication, ethical data stewardship, and no storage of private keys.",
    eyebrow: "Protection & privacy",
    title: "Privacy Policy",
    intro:
      "A clear statement of how Sultan protects trust, limits what is collected, and handles Pi Network account information.",
    effectiveLabel: "Effective date",
    effectiveDate: "September 24, 2026",
    note: "Sultan follows principles of trust, honesty, justice, and responsible technology. This policy applies to the Sultan application and its Pi Browser integration.",
    otherLabel: "Read the Terms of Service",
    sections: [
      {
        title: "1. Trust, honesty, and stewardship",
        body: "Sultan is committed to transparent, ethical data stewardship. We collect only what is needed to provide the application, protect the ecosystem, and support accountable service operations.",
      },
      {
        title: "2. Pi Network authentication",
        body: "When you sign in through the Pi Browser and Pi SDK, Sultan may receive the Pi Network User ID and Username returned by the Pi Platform. These identifiers establish your application session and associate activity with the authenticated Pi account.",
      },
      {
        title: "3. No sensitive data or private keys",
        body: "Sultan does not collect sensitive personal data such as government identifiers, biometric data, or financial account credentials. We never request, access, store, or control your Pi wallet private keys or recovery phrase; approvals remain with the Pi Wallet and Pi Platform.",
      },
      {
        title: "4. Local storage",
        body: "The application may use browser Local Storage to remember non-sensitive preferences and interface state. You can clear it through your browser settings. Local Storage is never used to store wallet keys.",
      },
      {
        title: "5. Security",
        body: "We apply high security standards, including HTTPS encryption in transit, least-privilege access, secure session handling, and monitoring for misuse. No online service can guarantee absolute security, so protect your Pi account and never share wallet secrets.",
      },
      {
        title: "6. Sharing and retention",
        body: "We do not sell or rent personal information. Data may be shared with Pi Network only as necessary for authentication and requested platform flows, or where required by law. We retain information only as long as it serves a legitimate operational, security, or legal purpose.",
      },
      {
        title: "7. Your choices and updates",
        body: "You may stop using Sultan, clear local browser data, or contact the project owner with privacy questions. We may update this policy as the application evolves; the effective date below identifies the current version.",
      },
    ],
  },
  terms: {
    metaTitle: "Terms of Service — Sultan",
    metaDescription:
      "Sultan Terms of Service for ethical conduct, Pi Browser integration, and fair use.",
    eyebrow: "Covenant & use",
    title: "Terms of Service",
    intro:
      "Guidelines for ethical conduct, fair use, and responsible participation in the Sultan Pi Network application.",
    effectiveLabel: "Effective date",
    effectiveDate: "September 24, 2026",
    note: "Sultan is built around integrity, accountability, and fair access. Please read these terms before using Pi authentication or any connected service flow.",
    otherLabel: "Read the Privacy Policy",
    sections: [
      {
        title: "1. Ethical conduct and acceptance",
        body: "By accessing Sultan, you agree to act lawfully, honestly, and with respect for other participants. Use of the service must support integrity, fairness, safety, and the legitimate purposes of the Pi Network ecosystem.",
      },
      {
        title: "2. Pi Browser and API ecosystem",
        body: "Sultan is designed for use with Pi Browser and approved Pi Network platform flows. You agree to follow Pi Network policies, use the official Pi SDK and API endpoints as intended, and provide accurate information during authentication or payment prompts.",
      },
      {
        title: "3. Prohibited use",
        body: "You may not exploit vulnerabilities, reverse engineer or decompile the application, bypass authentication or payment controls, impersonate another person, introduce malicious code, scrape protected data, or use bots and spam to disrupt the service or its community.",
      },
      {
        title: "4. Account and wallet responsibility",
        body: "You are responsible for your Pi account, device security, and every action approved through your Pi Wallet. Sultan never requests private wallet keys or recovery phrases. Review every transaction in the Pi Wallet before approving it.",
      },
      {
        title: "5. Service updates and availability",
        body: "We may update, suspend, or discontinue features to improve security, comply with platform requirements, or maintain the service. We do not promise uninterrupted availability or compatibility with every device.",
      },
      {
        title: "6. Disclaimer and limitation of liability",
        body: "Sultan is provided on an as-is and as-available basis. To the fullest extent permitted by law, the project owner is not responsible for indirect loss, network interruptions, third-party platform changes, unauthorized access caused by user negligence, or transactions approved by the user. Nothing here limits rights that cannot legally be limited.",
      },
      {
        title: "7. Intellectual property",
        body: "Sultan branding, interface, and original content belong to the project owner unless otherwise stated. You may not copy, republish, resell, or create derivative works from protected materials without permission.",
      },
      {
        title: "8. Changes and contact",
        body: "These terms may be revised as the application evolves. Continued use after an update means you accept the revised terms. Questions about these terms should be directed through the project’s official support channel.",
      },
    ],
  },
};

const DE: LegalCopy = {
  navAria: "Rechtliche Navigation",
  privacyLabel: "Datenschutz",
  termsLabel: "Bedingungen",
  backHome: "Zurück zu Sultan",
  verseNote: "Sultan nennt Koranverse stets mit ihrer Fundstelle (Sure:Aya).",
  privacy: {
    metaTitle: "Datenschutzerklärung — Sultan",
    metaDescription:
      "Datenschutzerklärung von Sultan: Authentifizierung über das Pi Network, ethischer Umgang mit Daten und keine Speicherung privater Schlüssel.",
    eyebrow: "Schutz & Datenschutz",
    title: "Datenschutzerklärung",
    intro:
      "Eine klare Aussage darüber, wie Sultan Vertrauen schützt, die Erhebung begrenzt und mit Kontoinformationen des Pi Network umgeht.",
    effectiveLabel: "Gültig ab",
    effectiveDate: "24. September 2026",
    note: "Sultan folgt den Grundsätzen von Vertrauen, Ehrlichkeit, Gerechtigkeit und verantwortungsvoller Technik. Diese Erklärung gilt für die Sultan-Anwendung und ihre Pi-Browser-Integration.",
    otherLabel: "Nutzungsbedingungen lesen",
    sections: [
      {
        title: "1. Vertrauen, Ehrlichkeit und Fürsorge",
        body: "Sultan verpflichtet sich zu transparentem, ethischem Umgang mit Daten. Wir erheben nur, was für den Betrieb der Anwendung, den Schutz des Ökosystems und eine verantwortliche Dienstleistung nötig ist.",
      },
      {
        title: "2. Authentifizierung über das Pi Network",
        body: "Wenn du dich über den Pi Browser und das Pi SDK anmeldest, kann Sultan die von der Pi Plattform gelieferte Pi User ID und den Username erhalten. Diese Kennungen richten deine Anwendungssitzung ein und verknüpfen Aktivitäten mit dem authentifizierten Pi Konto.",
      },
      {
        title: "3. Keine sensiblen Daten oder privaten Schlüssel",
        body: "Sultan erhebt keine sensiblen personenbezogenen Daten wie Ausweisdaten, biometrische Daten oder Finanzkontodaten. Wir fordern, speichern und kontrollieren niemals die privaten Schlüssel oder die Wiederherstellungsphrase deiner Pi Wallet; Freigaben bleiben bei der Pi Wallet und der Pi Plattform.",
      },
      {
        title: "4. Lokaler Speicher",
        body: "Die Anwendung kann den lokalen Speicher des Browsers nutzen, um unkritische Einstellungen und Oberflächenzustände zu merken. Du kannst ihn über die Browsereinstellungen löschen. Für Wallet-Schlüssel wird er nie verwendet.",
      },
      {
        title: "5. Sicherheit",
        body: "Wir setzen hohe Sicherheitsstandards um: HTTPS-Verschlüsselung bei der Übertragung, minimale Rechte, sichere Sitzungsverwaltung und Überwachung von Missbrauch. Kein Onlinedienst kann absolute Sicherheit garantieren; schütze dein Pi Konto und teile niemals Wallet-Geheimnisse.",
      },
      {
        title: "6. Weitergabe und Aufbewahrung",
        body: "Wir verkaufen oder vermieten keine personenbezogenen Daten. Daten werden nur an das Pi Network weitergegeben, soweit es für Authentifizierung und angeforderte Plattformabläufe nötig ist oder das Gesetz es verlangt. Wir bewahren Informationen nur so lange auf, wie ein legitimer operativer, sicherheitsbezogener oder rechtlicher Zweck besteht.",
      },
      {
        title: "7. Deine Wahlmöglichkeiten und Aktualisierungen",
        body: "Du kannst Sultan nicht mehr nutzen, lokale Browserdaten löschen oder den Projektinhaber bei Datenschutzfragen kontaktieren. Wir können diese Erklärung mit der Weiterentwicklung der Anwendung aktualisieren; das unten genannte Datum bezeichnet die aktuelle Fassung.",
      },
    ],
  },
  terms: {
    metaTitle: "Nutzungsbedingungen — Sultan",
    metaDescription:
      "Nutzungsbedingungen von Sultan für ethisches Verhalten, Pi-Browser-Integration und faire Nutzung.",
    eyebrow: "Bund & Nutzung",
    title: "Nutzungsbedingungen",
    intro:
      "Leitlinien für ethisches Verhalten, faire Nutzung und verantwortliche Teilnahme an der Sultan-Anwendung im Pi Network.",
    effectiveLabel: "Gültig ab",
    effectiveDate: "24. September 2026",
    note: "Sultan baut auf Integrität, Verantwortlichkeit und fairem Zugang. Bitte lies diese Bedingungen, bevor du die Pi-Authentifizierung oder verbundene Dienstabläufe nutzt.",
    otherLabel: "Datenschutzerklärung lesen",
    sections: [
      {
        title: "1. Ethisches Verhalten und Annahme",
        body: "Mit dem Zugriff auf Sultan erklärst du dich bereit, rechtmäßig, ehrlich und respektvoll gegenüber anderen Teilnehmern zu handeln. Die Nutzung muss Integrität, Fairness, Sicherheit und die legitimen Zwecke des Pi Network Ökosystems unterstützen.",
      },
      {
        title: "2. Pi Browser und API-Ökosystem",
        body: "Sultan ist für die Nutzung mit dem Pi Browser und genehmigten Abläufen der Pi Network Plattform bestimmt. Du verpflichtest dich, die Regeln des Pi Network zu befolgen, das offizielle Pi SDK und die API-Endpunkte bestimmungsgemäß zu nutzen und bei Authentifizierung oder Zahlung korrekte Angaben zu machen.",
      },
      {
        title: "3. Verbotene Nutzung",
        body: "Du darfst keine Schwachstellen ausnutzen, die Anwendung zurückentwickeln oder dekompilieren, Authentifizierung oder Zahlungskontrollen umgehen, dich als andere Person ausgeben, Schadcode einbringen, geschützte Daten auslesen oder Bots und Spam einsetzen, um den Dienst oder seine Gemeinschaft zu stören.",
      },
      {
        title: "4. Verantwortung für Konto und Wallet",
        body: "Du bist verantwortlich für dein Pi Konto, die Sicherheit deines Geräts und jede über deine Pi Wallet freigegebene Aktion. Sultan verlangt niemals private Wallet-Schlüssel oder Wiederherstellungsphrasen. Prüfe jede Transaktion in der Pi Wallet, bevor du sie freigibst.",
      },
      {
        title: "5. Aktualisierungen und Verfügbarkeit",
        body: "Wir können Funktionen aktualisieren, aussetzen oder einstellen, um die Sicherheit zu verbessern, Plattformanforderungen zu erfüllen oder den Dienst zu erhalten. Wir versprechen keine unterbrechungsfreie Verfügbarkeit und keine Kompatibilität mit jedem Gerät.",
      },
      {
        title: "6. Haftungsausschluss und Haftungsbeschränkung",
        body: "Sultan wird „wie besehen“ und „wie verfügbar“ bereitgestellt. Soweit gesetzlich zulässig, haftet der Projektinhaber nicht für mittelbare Verluste, Netzunterbrechungen, Änderungen Dritter, unberechtigten Zugriff durch Fahrlässigkeit des Nutzers oder vom Nutzer freigegebene Transaktionen. Rechte, die nicht beschränkt werden dürfen, bleiben unberührt.",
      },
      {
        title: "7. Geistiges Eigentum",
        body: "Marke, Oberfläche und ursprüngliche Inhalte von Sultan gehören dem Projektinhaber, sofern nicht anders angegeben. Geschützte Materialien dürfen ohne Erlaubnis nicht kopiert, veröffentlicht, weiterverkauft oder abgewandelt werden.",
      },
      {
        title: "8. Änderungen und Kontakt",
        body: "Diese Bedingungen können mit der Weiterentwicklung der Anwendung überarbeitet werden. Die weitere Nutzung nach einer Aktualisierung gilt als Zustimmung. Fragen richte bitte über den offiziellen Supportkanal des Projekts.",
      },
    ],
  },
};

const FR: LegalCopy = {
  navAria: "Navigation juridique",
  privacyLabel: "Confidentialité",
  termsLabel: "Conditions",
  backHome: "Retour à Sultan",
  verseNote: "Sultan cite toujours les versets du Coran avec leur référence (sourate:verset).",
  privacy: {
    metaTitle: "Politique de confidentialité — Sultan",
    metaDescription:
      "Politique de confidentialité de Sultan : authentification Pi Network, gestion éthique des données et aucune conservation de clés privées.",
    eyebrow: "Protection & confidentialité",
    title: "Politique de confidentialité",
    intro:
      "Une déclaration claire de la façon dont Sultan protège la confiance, limite la collecte et traite les informations du compte Pi Network.",
    effectiveLabel: "Date d’effet",
    effectiveDate: "24 septembre 2026",
    note: "Sultan suit les principes de confiance, d’honnêteté, de justice et de technologie responsable. Cette politique s’applique à l’application Sultan et à son intégration dans le Pi Browser.",
    otherLabel: "Lire les conditions d’utilisation",
    sections: [
      {
        title: "1. Confiance, honnêteté et intendance",
        body: "Sultan s’engage à gérer les données de manière transparente et éthique. Nous ne collectons que ce qui est nécessaire pour fournir l’application, protéger l’écosystème et assurer un service responsable.",
      },
      {
        title: "2. Authentification Pi Network",
        body: "Lorsque tu te connectes via le Pi Browser et le Pi SDK, Sultan peut recevoir l’identifiant utilisateur Pi et le nom d’utilisateur renvoyés par la plateforme Pi. Ces identifiants établissent ta session et associent l’activité au compte Pi authentifié.",
      },
      {
        title: "3. Aucune donnée sensible ni clé privée",
        body: "Sultan ne collecte pas de données personnelles sensibles comme des pièces d’identité, des données biométriques ou des identifiants bancaires. Nous ne demandons, ne stockons et ne contrôlons jamais les clés privées ou la phrase de récupération de ton Pi Wallet ; les approbations restent dans le Pi Wallet et la plateforme Pi.",
      },
      {
        title: "4. Stockage local",
        body: "L’application peut utiliser le stockage local du navigateur pour mémoriser des préférences non sensibles et l’état de l’interface. Tu peux le vider dans les réglages du navigateur. Il n’est jamais utilisé pour les clés du portefeuille.",
      },
      {
        title: "5. Sécurité",
        body: "Nous appliquons des normes de sécurité élevées : chiffrement HTTPS en transit, principe du moindre privilège, gestion sûre des sessions et surveillance des abus. Aucun service en ligne ne garantit une sécurité absolue ; protège ton compte Pi et ne partage jamais les secrets du portefeuille.",
      },
      {
        title: "6. Partage et conservation",
        body: "Nous ne vendons ni ne louons les informations personnelles. Les données ne sont partagées avec Pi Network que dans la mesure nécessaire à l’authentification et aux flux demandés, ou si la loi l’exige. Nous ne conservons les informations que le temps d’un intérêt opérationnel, de sécurité ou juridique légitime.",
      },
      {
        title: "7. Tes choix et mises à jour",
        body: "Tu peux cesser d’utiliser Sultan, effacer les données locales du navigateur ou contacter le propriétaire du projet pour toute question de confidentialité. Nous pouvons mettre à jour cette politique avec l’évolution de l’application ; la date ci-dessous identifie la version en vigueur.",
      },
    ],
  },
  terms: {
    metaTitle: "Conditions d’utilisation — Sultan",
    metaDescription:
      "Conditions d’utilisation de Sultan : conduite éthique, intégration du Pi Browser et usage équitable.",
    eyebrow: "Pacte & usage",
    title: "Conditions d’utilisation",
    intro:
      "Principes de conduite éthique, d’usage équitable et de participation responsable à l’application Sultan sur Pi Network.",
    effectiveLabel: "Date d’effet",
    effectiveDate: "24 septembre 2026",
    note: "Sultan repose sur l’intégrité, la responsabilité et un accès équitable. Merci de lire ces conditions avant d’utiliser l’authentification Pi ou tout flux de service associé.",
    otherLabel: "Lire la politique de confidentialité",
    sections: [
      {
        title: "1. Conduite éthique et acceptation",
        body: "En accédant à Sultan, tu t’engages à agir de manière légale, honnête et respectueuse envers les autres participants. L’usage du service doit soutenir l’intégrité, l’équité, la sécurité et les finalités légitimes de l’écosystème Pi Network.",
      },
      {
        title: "2. Pi Browser et écosystème API",
        body: "Sultan est conçu pour être utilisé avec le Pi Browser et les flux approuvés de la plateforme Pi Network. Tu acceptes de suivre les règles de Pi Network, d’utiliser le Pi SDK et les points d’API officiels comme prévu, et de fournir des informations exactes lors de l’authentification ou du paiement.",
      },
      {
        title: "3. Usage interdit",
        body: "Tu ne dois pas exploiter des failles, faire de l’ingénierie inverse ou décompiler l’application, contourner l’authentification ou les contrôles de paiement, usurper l’identité d’autrui, introduire du code malveillant, extraire des données protégées, ni utiliser des bots ou du spam pour perturber le service ou sa communauté.",
      },
      {
        title: "4. Responsabilité du compte et du portefeuille",
        body: "Tu es responsable de ton compte Pi, de la sécurité de ton appareil et de chaque action approuvée via ton Pi Wallet. Sultan ne demande jamais de clés privées ni de phrase de récupération. Vérifie chaque transaction dans le Pi Wallet avant de l’approuver.",
      },
      {
        title: "5. Mises à jour et disponibilité",
        body: "Nous pouvons mettre à jour, suspendre ou arrêter des fonctionnalités pour améliorer la sécurité, respecter les exigences de la plateforme ou maintenir le service. Nous ne garantissons ni une disponibilité ininterrompue ni la compatibilité avec chaque appareil.",
      },
      {
        title: "6. Exclusion et limitation de responsabilité",
        body: "Sultan est fourni « en l’état » et « selon disponibilité ». Dans la mesure permise par la loi, le propriétaire du projet n’est pas responsable des pertes indirectes, des interruptions réseau, des changements de plateformes tierces, des accès non autorisés dus à la négligence de l’utilisateur ou des transactions approuvées par lui. Rien ici ne limite les droits qui ne peuvent l’être.",
      },
      {
        title: "7. Propriété intellectuelle",
        body: "La marque, l’interface et les contenus originaux de Sultan appartiennent au propriétaire du projet sauf mention contraire. Tu ne peux pas copier, republier, revendre ni créer d’œuvres dérivées des éléments protégés sans autorisation.",
      },
      {
        title: "8. Modifications et contact",
        body: "Ces conditions peuvent être révisées à mesure que l’application évolue. Continuer à utiliser le service après une mise à jour vaut acceptation. Les questions doivent être adressées via le canal de support officiel du projet.",
      },
    ],
  },
};

const ES: LegalCopy = {
  navAria: "Navegación legal",
  privacyLabel: "Privacidad",
  termsLabel: "Términos",
  backHome: "Volver a Sultan",
  verseNote: "Sultan cita siempre los versículos del Corán con su referencia (sura:aleya).",
  privacy: {
    metaTitle: "Política de privacidad — Sultan",
    metaDescription:
      "Política de privacidad de Sultan: autenticación con Pi Network, custodia ética de los datos y sin almacenamiento de claves privadas.",
    eyebrow: "Protección y privacidad",
    title: "Política de privacidad",
    intro:
      "Una declaración clara de cómo Sultan protege la confianza, limita la recogida de datos y gestiona la información de la cuenta de Pi Network.",
    effectiveLabel: "Fecha de vigencia",
    effectiveDate: "24 de septiembre de 2026",
    note: "Sultan sigue los principios de confianza, honestidad, justicia y tecnología responsable. Esta política se aplica a la aplicación Sultan y a su integración con Pi Browser.",
    otherLabel: "Leer los términos del servicio",
    sections: [
      {
        title: "1. Confianza, honestidad y custodia",
        body: "Sultan se compromete a gestionar los datos con transparencia y ética. Solo recogemos lo necesario para prestar la aplicación, proteger el ecosistema y mantener un servicio responsable.",
      },
      {
        title: "2. Autenticación con Pi Network",
        body: "Cuando inicias sesión mediante Pi Browser y el Pi SDK, Sultan puede recibir el ID de usuario de Pi y el nombre de usuario que devuelve la plataforma Pi. Estos identificadores crean tu sesión y asocian la actividad con la cuenta Pi autenticada.",
      },
      {
        title: "3. Sin datos sensibles ni claves privadas",
        body: "Sultan no recoge datos personales sensibles como identificadores gubernamentales, datos biométricos o credenciales financieras. Nunca solicitamos, almacenamos ni controlamos las claves privadas ni la frase de recuperación de tu Pi Wallet; las aprobaciones permanecen en Pi Wallet y la plataforma Pi.",
      },
      {
        title: "4. Almacenamiento local",
        body: "La aplicación puede usar el almacenamiento local del navegador para recordar preferencias no sensibles y el estado de la interfaz. Puedes borrarlo desde los ajustes del navegador. Nunca se usa para guardar claves de la billetera.",
      },
      {
        title: "5. Seguridad",
        body: "Aplicamos estándares altos de seguridad: cifrado HTTPS en tránsito, mínimo privilegio, gestión segura de sesiones y vigilancia del uso indebido. Ningún servicio en línea garantiza seguridad absoluta; protege tu cuenta Pi y no compartas secretos de la billetera.",
      },
      {
        title: "6. Compartición y conservación",
        body: "No vendemos ni alquilamos información personal. Los datos solo se comparten con Pi Network en la medida necesaria para la autenticación y los flujos solicitados, o cuando lo exige la ley. Conservamos la información solo mientras sirva a un fin operativo, de seguridad o legal legítimo.",
      },
      {
        title: "7. Tus opciones y actualizaciones",
        body: "Puedes dejar de usar Sultan, borrar los datos locales del navegador o contactar con el propietario del proyecto por cuestiones de privacidad. Podemos actualizar esta política a medida que evoluciona la aplicación; la fecha indicada abajo identifica la versión vigente.",
      },
    ],
  },
  terms: {
    metaTitle: "Términos del servicio — Sultan",
    metaDescription:
      "Términos del servicio de Sultan: conducta ética, integración con Pi Browser y uso justo.",
    eyebrow: "Pacto y uso",
    title: "Términos del servicio",
    intro:
      "Pautas de conducta ética, uso justo y participación responsable en la aplicación Sultan para Pi Network.",
    effectiveLabel: "Fecha de vigencia",
    effectiveDate: "24 de septiembre de 2026",
    note: "Sultan se basa en la integridad, la responsabilidad y el acceso justo. Lee estos términos antes de usar la autenticación Pi o cualquier flujo de servicio asociado.",
    otherLabel: "Leer la política de privacidad",
    sections: [
      {
        title: "1. Conducta ética y aceptación",
        body: "Al acceder a Sultan, aceptas actuar de forma legal, honesta y respetuosa con los demás participantes. El uso del servicio debe apoyar la integridad, la equidad, la seguridad y los fines legítimos del ecosistema Pi Network.",
      },
      {
        title: "2. Pi Browser y ecosistema de API",
        body: "Sultan está diseñado para usarse con Pi Browser y los flujos aprobados de la plataforma Pi Network. Aceptas seguir las políticas de Pi Network, usar el SDK oficial de Pi y los endpoints de API según lo previsto y dar información veraz en la autenticación o el pago.",
      },
      {
        title: "3. Uso prohibido",
        body: "No puedes explotar vulnerabilidades, aplicar ingeniería inversa ni descompilar la aplicación, eludir la autenticación o los controles de pago, suplantar a otra persona, introducir código malicioso, extraer datos protegidos ni usar bots y spam para interrumpir el servicio o su comunidad.",
      },
      {
        title: "4. Responsabilidad de la cuenta y la billetera",
        body: "Eres responsable de tu cuenta Pi, de la seguridad de tu dispositivo y de cada acción aprobada mediante tu Pi Wallet. Sultan nunca solicita claves privadas ni frases de recuperación. Revisa cada transacción en Pi Wallet antes de aprobarla.",
      },
      {
        title: "5. Actualizaciones y disponibilidad",
        body: "Podemos actualizar, suspender o retirar funciones para mejorar la seguridad, cumplir requisitos de la plataforma o mantener el servicio. No prometemos disponibilidad ininterrumpida ni compatibilidad con todos los dispositivos.",
      },
      {
        title: "6. Exención y limitación de responsabilidad",
        body: "Sultan se ofrece «tal cual» y «según disponibilidad». Hasta donde la ley lo permita, el propietario del proyecto no responde por pérdidas indirectas, interrupciones de red, cambios de plataformas de terceros, accesos no autorizados por negligencia del usuario ni transacciones aprobadas por el usuario. Nada aquí limita derechos que no puedan limitarse.",
      },
      {
        title: "7. Propiedad intelectual",
        body: "La marca, la interfaz y el contenido original de Sultan pertenecen al propietario del proyecto salvo indicación contraria. No puedes copiar, republicar, revender ni crear obras derivadas de materiales protegidos sin permiso.",
      },
      {
        title: "8. Cambios y contacto",
        body: "Estos términos pueden revisarse a medida que evoluciona la aplicación. Seguir usando el servicio tras una actualización implica aceptarlos. Las preguntas deben dirigirse al canal de soporte oficial del proyecto.",
      },
    ],
  },
};

const IT: LegalCopy = {
  navAria: "Navigazione legale",
  privacyLabel: "Privacy",
  termsLabel: "Termini",
  backHome: "Torna a Sultan",
  verseNote: "Sultan cita sempre i versetti del Corano con il loro riferimento (sura:versetto).",
  privacy: {
    metaTitle: "Informativa sulla privacy — Sultan",
    metaDescription:
      "Informativa sulla privacy di Sultan: autenticazione con Pi Network, gestione etica dei dati e nessuna conservazione di chiavi private.",
    eyebrow: "Protezione e privacy",
    title: "Informativa sulla privacy",
    intro:
      "Una dichiarazione chiara di come Sultan protegge la fiducia, limita la raccolta e gestisce le informazioni dell’account Pi Network.",
    effectiveLabel: "Data di validità",
    effectiveDate: "24 settembre 2026",
    note: "Sultan segue i principi di fiducia, onestà, giustizia e tecnologia responsabile. Questa informativa si applica all’applicazione Sultan e alla sua integrazione con Pi Browser.",
    otherLabel: "Leggi i termini di servizio",
    sections: [
      {
        title: "1. Fiducia, onestà e custodia",
        body: "Sultan si impegna a gestire i dati con trasparenza ed etica. Raccogliamo solo ciò che serve per fornire l’applicazione, proteggere l’ecosistema e garantire un servizio responsabile.",
      },
      {
        title: "2. Autenticazione con Pi Network",
        body: "Quando accedi tramite Pi Browser e Pi SDK, Sultan può ricevere l’ID utente Pi e lo username restituiti dalla piattaforma Pi. Questi identificatori creano la sessione dell’applicazione e associano l’attività all’account Pi autenticato.",
      },
      {
        title: "3. Nessun dato sensibile né chiavi private",
        body: "Sultan non raccoglie dati personali sensibili come documenti d’identità, dati biometrici o credenziali finanziarie. Non chiediamo, memorizziamo né controlliamo mai le chiavi private o la frase di recupero del tuo Pi Wallet; le approvazioni restano nel Pi Wallet e nella piattaforma Pi.",
      },
      {
        title: "4. Archiviazione locale",
        body: "L’applicazione può usare l’archiviazione locale del browser per ricordare preferenze non sensibili e lo stato dell’interfaccia. Puoi cancellarla dalle impostazioni del browser. Non viene mai usata per le chiavi del wallet.",
      },
      {
        title: "5. Sicurezza",
        body: "Applichiamo standard elevati: cifratura HTTPS in transito, minimo privilegio, gestione sicura delle sessioni e monitoraggio degli abusi. Nessun servizio online garantisce sicurezza assoluta; proteggi il tuo account Pi e non condividere mai i segreti del wallet.",
      },
      {
        title: "6. Condivisione e conservazione",
        body: "Non vendiamo né affittiamo informazioni personali. I dati sono condivisi con Pi Network solo quanto necessario per l’autenticazione e i flussi richiesti, o se richiesto dalla legge. Conserviamo le informazioni solo per il tempo di un interesse operativo, di sicurezza o legale legittimo.",
      },
      {
        title: "7. Le tue scelte e aggiornamenti",
        body: "Puoi smettere di usare Sultan, cancellare i dati locali del browser o contattare il proprietario del progetto per domande sulla privacy. Possiamo aggiornare questa informativa con l’evoluzione dell’applicazione; la data sotto indica la versione in vigore.",
      },
    ],
  },
  terms: {
    metaTitle: "Termini di servizio — Sultan",
    metaDescription:
      "Termini di servizio di Sultan: condotta etica, integrazione con Pi Browser e uso corretto.",
    eyebrow: "Patto e utilizzo",
    title: "Termini di servizio",
    intro:
      "Linee guida per una condotta etica, un uso corretto e una partecipazione responsabile all’applicazione Sultan su Pi Network.",
    effectiveLabel: "Data di validità",
    effectiveDate: "24 settembre 2026",
    note: "Sultan si fonda su integrità, responsabilità e accesso equo. Leggi questi termini prima di usare l’autenticazione Pi o qualsiasi flusso di servizio collegato.",
    otherLabel: "Leggi l’informativa sulla privacy",
    sections: [
      {
        title: "1. Condotta etica e accettazione",
        body: "Accedendo a Sultan accetti di agire in modo legale, onesto e rispettoso verso gli altri partecipanti. L’uso del servizio deve sostenere integrità, equità, sicurezza e le finalità legittime dell’ecosistema Pi Network.",
      },
      {
        title: "2. Pi Browser ed ecosistema API",
        body: "Sultan è progettato per l’uso con Pi Browser e i flussi approvati della piattaforma Pi Network. Accetti di seguire le politiche di Pi Network, usare l’SDK ufficiale Pi e gli endpoint API come previsto e fornire informazioni accurate durante autenticazione o pagamento.",
      },
      {
        title: "3. Uso vietato",
        body: "Non puoi sfruttare vulnerabilità, fare reverse engineering o decompilare l’applicazione, aggirare autenticazione o controlli di pagamento, impersonare altri, introdurre codice malevolo, estrarre dati protetti o usare bot e spam per disturbare il servizio o la comunità.",
      },
      {
        title: "4. Responsabilità di account e wallet",
        body: "Sei responsabile del tuo account Pi, della sicurezza del dispositivo e di ogni azione approvata tramite il Pi Wallet. Sultan non chiede mai chiavi private né frasi di recupero. Verifica ogni transazione nel Pi Wallet prima di approvarla.",
      },
      {
        title: "5. Aggiornamenti e disponibilità",
        body: "Possiamo aggiornare, sospendere o dismettere funzioni per migliorare la sicurezza, rispettare i requisiti della piattaforma o mantenere il servizio. Non garantiamo disponibilità ininterrotta né compatibilità con ogni dispositivo.",
      },
      {
        title: "6. Esclusione e limitazione di responsabilità",
        body: "Sultan è fornito «così com’è» e «come disponibile». Nei limiti consentiti dalla legge, il proprietario del progetto non risponde di perdite indirette, interruzioni di rete, modifiche di piattaforme terze, accessi non autorizzati dovuti a negligenza dell’utente o transazioni approvate dall’utente. Nulla qui limita diritti che non possono essere limitati.",
      },
      {
        title: "7. Proprietà intellettuale",
        body: "Marchio, interfaccia e contenuti originali di Sultan appartengono al proprietario del progetto salvo diversa indicazione. Non puoi copiare, ripubblicare, rivendere o creare opere derivate da materiali protetti senza permesso.",
      },
      {
        title: "8. Modifiche e contatti",
        body: "Questi termini possono essere rivisti con l’evoluzione dell’applicazione. Continuare a usare il servizio dopo un aggiornamento equivale ad accettarli. Le domande vanno indirizzate al canale di supporto ufficiale del progetto.",
      },
    ],
  },
};

export const LEGAL_COPY: Record<Locale, LegalCopy> = {
  ar: AR,
  en: EN,
  de: DE,
  fr: FR,
  es: ES,
  it: IT,
};

export function legalFor(locale: Locale): LegalCopy {
  return LEGAL_COPY[locale] ?? AR;
}
