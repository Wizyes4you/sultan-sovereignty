// Copy for the sovereign modules: the crystalline palace (Maqam Sulayman),
// the Seven Senses Engine, the Reconstruction Radar hub, and the 19/114 numerals.
// Arabic (ar-Mubin) is the source text; the other five locales mirror its meaning.
import type { Locale } from "./covenant";
import type { QuranId } from "./quran";

// 19 scrolls × 6 modules = 114 modules (the surah count); the sovereign key
// YS-361 is the square of 19. Kept as data so UI and tests share one source.
export const NUMERALS = {
  scrolls: 19,
  modulesPerScroll: 6,
  modules: 114,
  key: "YS-361",
  keyBase: 19,
} as const;

export interface SovereignCopy {
  nav: { palace: string; senses: string; radar: string; alignment: string };
  palace: {
    eyebrow: string;
    coreLabel: string;
    sealCaption: string;
    sealHint: string;
    pulseUnit: string;
    verseKey: QuranId;
  };
  sensesEngine: {
    eyebrow: string;
    title: string;
    body: string;
    start: string;
    stop: string;
    running: string;
    idle: string;
    signalIncoming: string;
    lastSignal: string;
    gatesLabel: string;
    open: string;
    selectHint: string;
    streamNote: string;
    syncedWithRadar: string;
    radarProbe: string;
    gifts: string[];
  };
  radar: {
    eyebrow: string;
    title: string;
    body: string;
    scopeLabel: string;
    zones: { name: string; status: string; note: string }[];
    awaiting: string;
    lastSignalLabel: string;
    zoneIncoming: string;
    syncOn: string;
    syncOff: string;
    probeHint: string;
    feedTitle: string;
    feedLabel: string;
    feed: string[];
    pioneersTitle: string;
    stats: { value: string; label: string; note: string }[];
    placeholderNote: string;
    verifyNote: string;
  };
  alignment: {
    eyebrow: string;
    title: string;
    body: string;
    scrollsValue: string;
    scrollsLabel: string;
    modulesValue: string;
    modulesLabel: string;
    matrixTitle: string;
    matrixNote: string;
    matrixLabel: string;
    keyLabel: string;
    keyValue: string;
    keyNote: string;
    moduleNote: string;
  };
  footerVerse: { intro: string; verseKey: QuranId };
}

const AR: SovereignCopy = {
  nav: { palace: "الصرح", senses: "الحواس السبع", radar: "رادار الإعمار", alignment: "الرقيمات" },
  palace: {
    eyebrow: "مقام سليمان · الصرح الممرد",
    coreLabel: "النقش الجامع",
    sealCaption: "مفتاح الـ 114",
    sealHint: "المس الخاتم لينبض",
    pulseUnit: "نبضة",
    verseKey: "solomon-letter",
  },
  sensesEngine: {
    eyebrow: "محرك الحواس السبع",
    title: "سبع بوابات إدراك تنبض مع الإعمار",
    body: "البصر والسمع والشم والتذوق واللمس والبصيرة والإلهام: كل بوابة مفتوحة على قناة، تنبض حين تصلها إشارة من مجرى الإعمار. شغّل المحرك، ثم افتح أي بوابة لتقرأ مفتاحها.",
    start: "شغّل المحرك",
    stop: "أوقف البث",
    running: "البث جارٍ",
    idle: "المحرك في سكون",
    signalIncoming: "إشارة واردة",
    lastSignal: "آخر إشارة",
    gatesLabel: "بوابات الحواس السبع",
    open: "بوابة مفتوحة",
    selectHint: "اختر بوابة",
    streamNote: "الإشارات محلية وتُعرض على المشهد فقط؛ لا يُرسل شيء إلى أي خادم.",
    syncedWithRadar: "متزامن مع رادار الإعمار",
    radarProbe: "سبر من الرادار",
    gifts: [
      "يرى الأثر قبل الخبر.",
      "يسمع النبأ ثم يتبيّن.",
      "يميّز الطيّب من الخبيث.",
      "يعرف الرزق من أصله.",
      "يلمس الصدق في العمل.",
      "تنظر إلى ما وراء الظاهر.",
      "تهدي إلى الطريق قبل الدليل.",
    ],
  },
  radar: {
    eyebrow: "رادار الإعمار",
    title: "يستمع إلى غزة والسودان",
    body: "مجسّ واحد يدور على قناتين: غزة والسودان. لا يُعلن الرادار ما لم يره؛ كل إشارة تصل تبقى «قيد التحقق» حتى تمرّ على طبقة هارون، فتُبيَّن وتُوثَّق.",
    scopeLabel: "شاشة الرصد",
    zones: [
      { name: "غزة", status: "قيد الرصد", note: "قناة الاستماع مفتوحة" },
      { name: "السودان", status: "قيد الرصد", note: "قناة الاستماع مفتوحة" },
    ],
    awaiting: "بانتظار إشارة موثّقة",
    lastSignalLabel: "آخر إشارة",
    zoneIncoming: "إشارة واردة · قيد التحقق",
    syncOn: "متزامن مع الحواس السبع",
    syncOff: "الحواس السبع في سكون",
    probeHint: "المس قناةً على الشاشة لسبر الحواس السبع بإشارة",
    feedTitle: "بثّ الإعمار",
    feedLabel: "آخر تحديثات المنظومة",
    feed: [
      "114 وحدة برمجية · كل وحدة بسورة",
      "19 محورًا · 19 × 6 = 114",
      "مفتاح السيادة YS-361 · 361 = 19 × 19",
      "قناة غزة: الاستماع جارٍ والتحقق قبل النشر",
      "قناة السودان: الاستماع جارٍ والتحقق قبل النشر",
      "خزانة الإعمار: 2.5% من كل عملية",
      "نموذج الرعاة: 60 مليون رائد — قيد الإعداد",
    ],
    pioneersTitle: "الرعاة والخزانة",
    stats: [
      { value: "60 مليون", label: "رائد", note: "نموذج قيد الإعداد" },
      { value: "2.5%", label: "خزانة الإعمار · زكاة", note: "نموذج قيد الإعداد" },
    ],
    placeholderNote: "أرقام الرعاة والخزانة نماذج معلنة قيد الإعداد، وليست حصرًا نهائيًا.",
    verifyNote: "القاعدة: لا خبر عن غزة أو السودان يُنشر قبل التحقق منه.",
  },
  alignment: {
    eyebrow: "الرقيمات الـ 19",
    title: "بنية العدد: 19 محورًا و114 وحدة",
    body: "الرقيمات لغة المنظومة: 19 محورًا يحمل كل محور ست وحدات، فتتم 114 وحدة برمجية بعدد سور القرآن. ومفتاح السيادة YS-361 هو مربع الـ 19: 361 = 19 × 19.",
    scrollsValue: "19",
    scrollsLabel: "محورًا",
    modulesValue: "114",
    modulesLabel: "وحدة برمجية",
    matrixTitle: "مصفوفة الوحدات الـ 114",
    matrixNote: "19 صفًّا × 6 أعمدة",
    matrixLabel: "مصفوفة من 114 وحدة برمجية موزعة على 19 صفًّا وستة أعمدة",
    keyLabel: "مفتاح السيادة",
    keyValue: "YS-361",
    keyNote: "361 = 19 × 19",
    moduleNote: "تسمية الوحدات رمزية لعدد السور، وليست ادّعاءً بإعادة ترقيم المصحف.",
  },
  footerVerse: { intro: "خاتمة", verseKey: "kingdom-return" },
};

const EN: SovereignCopy = {
  nav: { palace: "Palace", senses: "Seven senses", radar: "Rebuild radar", alignment: "Numerals" },
  palace: {
    eyebrow: "Maqam Sulayman · The crystalline palace",
    coreLabel: "The all-embracing inscription",
    sealCaption: "Key of 114",
    sealHint: "Touch the seal to make it pulse",
    pulseUnit: "pulses",
    verseKey: "solomon-letter",
  },
  sensesEngine: {
    eyebrow: "Seven Senses Engine",
    title: "Seven perception gates that pulse with reconstruction",
    body: "Sight, hearing, smell, taste, touch, insight, and inspiration: each gate opens onto a channel and pulses when a signal reaches it from the reconstruction stream. Start the engine, then open any gate to read its key.",
    start: "Start the engine",
    stop: "Stop the stream",
    running: "Stream running",
    idle: "Engine at rest",
    signalIncoming: "Incoming signal",
    lastSignal: "Last signal",
    gatesLabel: "Seven senses gates",
    open: "Gate open",
    selectHint: "Choose a gate",
    streamNote: "Signals are local and visual only; nothing is sent to any server.",
    syncedWithRadar: "Synced with the reconstruction radar",
    radarProbe: "Radar probe",
    gifts: [
      "Sees the trace before the news.",
      "Hears the report, then verifies it.",
      "Tells the pure from the turbid.",
      "Knows provision by its source.",
      "Feels the truth in the deed.",
      "Looks beyond the apparent.",
      "Shows the path before the proof.",
    ],
  },
  radar: {
    eyebrow: "Reconstruction radar",
    title: "Listening to Gaza and Sudan",
    body: "One scanner circling two channels: Gaza and Sudan. The radar announces nothing it has not seen; every signal stays “under verification” until it passes the Haron layer, where it is made clear and documented.",
    scopeLabel: "Scanner scope",
    zones: [
      { name: "Gaza", status: "Scanning", note: "Listening channel open" },
      { name: "Sudan", status: "Scanning", note: "Listening channel open" },
    ],
    awaiting: "Awaiting a verified signal",
    lastSignalLabel: "Last signal",
    zoneIncoming: "Signal incoming · under verification",
    syncOn: "Synced with the Seven Senses",
    syncOff: "Seven Senses at rest",
    probeHint: "Tap a channel on the scope to probe the Seven Senses",
    feedTitle: "Reconstruction feed",
    feedLabel: "Latest system updates",
    feed: [
      "114 programming modules · one module per surah",
      "19 axes · 19 × 6 = 114",
      "Sovereign key YS-361 · 361 = 19 × 19",
      "Gaza channel: listening, verification before publishing",
      "Sudan channel: listening, verification before publishing",
      "Reconstruction treasury: 2.5% of every transaction",
      "Pioneer model: 60 million — in preparation",
    ],
    pioneersTitle: "Pioneers and treasury",
    stats: [
      { value: "60 million", label: "pioneers", note: "Placeholder in preparation" },
      {
        value: "2.5%",
        label: "Reconstruction treasury · zakat",
        note: "Placeholder in preparation",
      },
    ],
    placeholderNote:
      "Pioneer and treasury figures are declared placeholders in preparation, not final counts.",
    verifyNote: "Rule: no report from Gaza or Sudan is published before verification.",
  },
  alignment: {
    eyebrow: "The 19 numerals",
    title: "The structure of number: 19 axes, 114 modules",
    body: "Numerals are the system’s language: 19 axes, each carrying six modules, complete 114 programming modules — the surah count of the Qur’an. The sovereign key YS-361 is the square of 19: 361 = 19 × 19.",
    scrollsValue: "19",
    scrollsLabel: "axes",
    modulesValue: "114",
    modulesLabel: "programming modules",
    matrixTitle: "The 114-module matrix",
    matrixNote: "19 rows × 6 columns",
    matrixLabel: "Matrix of 114 programming modules arranged in 19 rows and six columns",
    keyLabel: "Sovereign key",
    keyValue: "YS-361",
    keyNote: "361 = 19 × 19",
    moduleNote: "Module naming is symbolic of the surah count, not a claim to renumber the mushaf.",
  },
  footerVerse: { intro: "Closing", verseKey: "kingdom-return" },
};

const DE: SovereignCopy = {
  nav: { palace: "Palast", senses: "Sieben Sinne", radar: "Aufbau-Radar", alignment: "Zahlenwerk" },
  palace: {
    eyebrow: "Maqam Sulaiman · Der kristallene Palast",
    coreLabel: "Die umfassende Inschrift",
    sealCaption: "Schlüssel der 114",
    sealHint: "Berühre das Siegel, damit es pulsiert",
    pulseUnit: "Pulse",
    verseKey: "solomon-letter",
  },
  sensesEngine: {
    eyebrow: "Die sieben Sinne",
    title: "Sieben Tore der Wahrnehmung, die mit dem Aufbau pulsieren",
    body: "Sehen, Hören, Riechen, Schmecken, Tasten, Einsicht und Eingebung: Jedes Tor öffnet einen Kanal und pulsiert, wenn es ein Signal aus dem Aufbau-Strom erreicht. Starte die Maschine und öffne ein Tor, um seinen Schlüssel zu lesen.",
    start: "Maschine starten",
    stop: "Strom anhalten",
    running: "Strom läuft",
    idle: "Maschine ruht",
    signalIncoming: "Einkommendes Signal",
    lastSignal: "Letztes Signal",
    gatesLabel: "Tore der sieben Sinne",
    open: "Tor offen",
    selectHint: "Wähle ein Tor",
    streamNote: "Signale sind lokal und nur sichtbar; nichts wird an einen Server gesendet.",
    syncedWithRadar: "Mit dem Aufbau-Radar synchron",
    radarProbe: "Radar-Sonde",
    gifts: [
      "Sieht die Spur vor der Nachricht.",
      "Hört die Kunde und prüft sie dann.",
      "Unterscheidet das Reine vom Trüben.",
      "Erkennt die Gabe an ihrem Ursprung.",
      "Fühlt die Wahrheit in der Tat.",
      "Blickt hinter das Sichtbare.",
      "Weist den Weg vor jedem Beweis.",
    ],
  },
  radar: {
    eyebrow: "Aufbau-Radar",
    title: "Hört auf Gaza und Sudan",
    body: "Ein Scanner kreist über zwei Kanälen: Gaza und Sudan. Das Radar meldet nichts, was es nicht gesehen hat; jedes Signal bleibt „in Prüfung“, bis es die Haron-Schicht durchläuft und klar belegt ist.",
    scopeLabel: "Radarschirm",
    zones: [
      { name: "Gaza", status: "In Beobachtung", note: "Empfangskanal offen" },
      { name: "Sudan", status: "In Beobachtung", note: "Empfangskanal offen" },
    ],
    awaiting: "Warten auf ein belegtes Signal",
    lastSignalLabel: "Letztes Signal",
    zoneIncoming: "Signal eingehend · in Prüfung",
    syncOn: "Mit den sieben Sinnen synchron",
    syncOff: "Sieben Sinne ruhen",
    probeHint: "Tippe einen Kanal auf dem Schirm an, um die sieben Sinne zu sondieren",
    feedTitle: "Aufbau-Ticker",
    feedLabel: "Neueste System-Updates",
    feed: [
      "114 Programmodule · jedes Modul eine Sure",
      "19 Achsen · 19 × 6 = 114",
      "Herrschaftsschlüssel YS-361 · 361 = 19 × 19",
      "Kanal Gaza: Empfang läuft, Prüfung vor Veröffentlichung",
      "Kanal Sudan: Empfang läuft, Prüfung vor Veröffentlichung",
      "Aufbauschatz: 2,5 % jeder Transaktion",
      "Pioniermodell: 60 Millionen — in Vorbereitung",
    ],
    pioneersTitle: "Pioniere und Schatz",
    stats: [
      { value: "60 Millionen", label: "Pioniere", note: "Platzhalter in Vorbereitung" },
      { value: "2,5 %", label: "Aufbauschatz · Zakat", note: "Platzhalter in Vorbereitung" },
    ],
    placeholderNote:
      "Pionier- und Schatzahlen sind erklärte Platzhalter in Vorbereitung, keine endgültigen Zahlen.",
    verifyNote: "Regel: Keine Meldung aus Gaza oder Sudan wird vor der Prüfung veröffentlicht.",
  },
  alignment: {
    eyebrow: "Die 19 Zahlen",
    title: "Die Struktur der Zahl: 19 Achsen, 114 Module",
    body: "Zahlen sind die Sprache des Systems: 19 Achsen mit je sechs Modulen ergeben 114 Programmodule — so viele wie die Suren des Qur’an. Der Herrschaftsschlüssel YS-361 ist das Quadrat der 19: 361 = 19 × 19.",
    scrollsValue: "19",
    scrollsLabel: "Achsen",
    modulesValue: "114",
    modulesLabel: "Programmodule",
    matrixTitle: "Matrix der 114 Module",
    matrixNote: "19 Zeilen × 6 Spalten",
    matrixLabel: "Matrix von 114 Programmodulen in 19 Zeilen und sechs Spalten",
    keyLabel: "Herrschaftsschlüssel",
    keyValue: "YS-361",
    keyNote: "361 = 19 × 19",
    moduleNote:
      "Die Benennung der Module ist symbolisch für die Surenzahl und keine Neunummerierung des Mushaf.",
  },
  footerVerse: { intro: "Schluss", verseKey: "kingdom-return" },
};

const FR: SovereignCopy = {
  nav: {
    palace: "Palais",
    senses: "Sept sens",
    radar: "Radar de reconstruction",
    alignment: "Numéraux",
  },
  palace: {
    eyebrow: "Maqâm Sulaymân · Le palais de cristal",
    coreLabel: "L’inscription universelle",
    sealCaption: "Clé des 114",
    sealHint: "Touchez le sceau pour le faire vibrer",
    pulseUnit: "pulsations",
    verseKey: "solomon-letter",
  },
  sensesEngine: {
    eyebrow: "Le moteur des sept sens",
    title: "Sept portes de perception qui vibrent avec la reconstruction",
    body: "La vue, l’ouïe, l’odorat, le goût, le toucher, la clairvoyance et l’inspiration : chaque porte ouvre un canal et vibre quand un signal lui parvient du flux de reconstruction. Lancez le moteur, puis ouvrez une porte pour lire sa clé.",
    start: "Lancer le moteur",
    stop: "Arrêter le flux",
    running: "Flux en cours",
    idle: "Moteur au repos",
    signalIncoming: "Signal entrant",
    lastSignal: "Dernier signal",
    gatesLabel: "Portes des sept sens",
    open: "Porte ouverte",
    selectHint: "Choisissez une porte",
    streamNote: "Les signaux sont locaux et visuels uniquement ; rien n’est envoyé à un serveur.",
    syncedWithRadar: "Synchronisé avec le radar de reconstruction",
    radarProbe: "Sonde du radar",
    gifts: [
      "Voit la trace avant la nouvelle.",
      "Entend la nouvelle puis la vérifie.",
      "Distingue le pur du trouble.",
      "Reconnaît le don à sa source.",
      "Touche la vérité dans l’acte.",
      "Regarde au-delà de l’apparent.",
      "Montre la voie avant la preuve.",
    ],
  },
  radar: {
    eyebrow: "Radar de reconstruction",
    title: "À l’écoute de Gaza et du Soudan",
    body: "Un seul scanner tourne sur deux canaux : Gaza et Soudan. Le radar n’annonce rien qu’il n’a vu ; chaque signal reste « en vérification » jusqu’à son passage par la couche Haron, où il est clarifié et documenté.",
    scopeLabel: "Écran de veille",
    zones: [
      { name: "Gaza", status: "En veille", note: "Canal d’écoute ouvert" },
      { name: "Soudan", status: "En veille", note: "Canal d’écoute ouvert" },
    ],
    awaiting: "En attente d’un signal vérifié",
    lastSignalLabel: "Dernier signal",
    zoneIncoming: "Signal entrant · en vérification",
    syncOn: "Synchronisé avec les sept sens",
    syncOff: "Les sept sens au repos",
    probeHint: "Touchez un canal sur l’écran pour sonder les sept sens",
    feedTitle: "Fil de la reconstruction",
    feedLabel: "Dernières mises à jour du système",
    feed: [
      "114 modules de programmation · un module par sourate",
      "19 axes · 19 × 6 = 114",
      "Clé de souveraineté YS-361 · 361 = 19 × 19",
      "Canal Gaza : écoute en cours, vérification avant publication",
      "Canal Soudan : écoute en cours, vérification avant publication",
      "Trésor de reconstruction : 2,5 % de chaque opération",
      "Modèle des pionniers : 60 millions — en préparation",
    ],
    pioneersTitle: "Pionniers et trésor",
    stats: [
      { value: "60 millions", label: "pionniers", note: "Valeur indicative en préparation" },
      {
        value: "2,5 %",
        label: "Trésor de reconstruction · zakât",
        note: "Valeur indicative en préparation",
      },
    ],
    placeholderNote:
      "Les chiffres des pionniers et du trésor sont des valeurs indicatives déclarées en préparation, pas un recensement final.",
    verifyNote:
      "Règle : aucune information sur Gaza ou le Soudan n’est publiée avant vérification.",
  },
  alignment: {
    eyebrow: "Les numéraux 19",
    title: "La structure du nombre : 19 axes, 114 modules",
    body: "Les nombres sont la langue du système : 19 axes portant chacun six modules complètent 114 modules de programmation — le nombre des sourates du Coran. La clé de souveraineté YS-361 est le carré de 19 : 361 = 19 × 19.",
    scrollsValue: "19",
    scrollsLabel: "axes",
    modulesValue: "114",
    modulesLabel: "modules de programmation",
    matrixTitle: "Matrice des 114 modules",
    matrixNote: "19 lignes × 6 colonnes",
    matrixLabel: "Matrice de 114 modules de programmation répartis en 19 lignes et six colonnes",
    keyLabel: "Clé de souveraineté",
    keyValue: "YS-361",
    keyNote: "361 = 19 × 19",
    moduleNote:
      "La nomination des modules est symbolique du nombre des sourates et ne renumérote pas le mushaf.",
  },
  footerVerse: { intro: "Clôture", verseKey: "kingdom-return" },
};

const ES: SovereignCopy = {
  nav: {
    palace: "Palacio",
    senses: "Siete sentidos",
    radar: "Radar de reconstrucción",
    alignment: "Numerales",
  },
  palace: {
    eyebrow: "Maqam Sulayman · El palacio de cristal",
    coreLabel: "La inscripción universal",
    sealCaption: "Llave de los 114",
    sealHint: "Toca el sello para que pulse",
    pulseUnit: "pulsos",
    verseKey: "solomon-letter",
  },
  sensesEngine: {
    eyebrow: "El motor de los siete sentidos",
    title: "Siete puertas de percepción que laten con la reconstrucción",
    body: "La vista, el oído, el olfato, el gusto, el tacto, la perspicacia y la inspiración: cada puerta abre un canal y late cuando le llega una señal del flujo de reconstrucción. Enciende el motor y abre una puerta para leer su llave.",
    start: "Encender el motor",
    stop: "Detener el flujo",
    running: "Flujo activo",
    idle: "Motor en reposo",
    signalIncoming: "Señal entrante",
    lastSignal: "Última señal",
    gatesLabel: "Puertas de los siete sentidos",
    open: "Puerta abierta",
    selectHint: "Elige una puerta",
    streamNote: "Las señales son locales y solo visuales; nada se envía a ningún servidor.",
    syncedWithRadar: "Sincronizado con el radar de reconstrucción",
    radarProbe: "Sonda del radar",
    gifts: [
      "Ve la huella antes que la noticia.",
      "Oye la noticia y luego la verifica.",
      "Distingue lo limpio de lo turbio.",
      "Reconoce el sustento por su origen.",
      "Toca la verdad en la obra.",
      "Mira más allá de lo aparente.",
      "Guía el camino antes de la prueba.",
    ],
  },
  radar: {
    eyebrow: "Radar de reconstrucción",
    title: "Escucha a Gaza y Sudán",
    body: "Un solo escáner gira sobre dos canales: Gaza y Sudán. El radar no anuncia nada que no haya visto; cada señal permanece «en verificación» hasta pasar por la capa Haron, donde se aclara y se documenta.",
    scopeLabel: "Pantalla de escucha",
    zones: [
      { name: "Gaza", status: "En escucha", note: "Canal de escucha abierto" },
      { name: "Sudán", status: "En escucha", note: "Canal de escucha abierto" },
    ],
    awaiting: "A la espera de una señal verificada",
    lastSignalLabel: "Última señal",
    zoneIncoming: "Señal entrante · en verificación",
    syncOn: "Sincronizado con los siete sentidos",
    syncOff: "Los siete sentidos en reposo",
    probeHint: "Toca un canal en la pantalla para sondear los siete sentidos",
    feedTitle: "Hilo de la reconstrucción",
    feedLabel: "Últimas actualizaciones del sistema",
    feed: [
      "114 módulos de programación · un módulo por sura",
      "19 ejes · 19 × 6 = 114",
      "Llave de soberanía YS-361 · 361 = 19 × 19",
      "Canal Gaza: escucha activa, verificación antes de publicar",
      "Canal Sudán: escucha activa, verificación antes de publicar",
      "Tesoro de reconstrucción: 2,5 % de cada operación",
      "Modelo de pioneros: 60 millones — en preparación",
    ],
    pioneersTitle: "Pioneros y tesoro",
    stats: [
      { value: "60 millones", label: "pioneros", note: "Cifra provisional en preparación" },
      {
        value: "2,5 %",
        label: "Tesoro de reconstrucción · zakat",
        note: "Cifra provisional en preparación",
      },
    ],
    placeholderNote:
      "Las cifras de pioneros y tesoro son valores provisionales declarados en preparación, no un recuento final.",
    verifyNote: "Regla: ninguna noticia de Gaza o Sudán se publica antes de verificarla.",
  },
  alignment: {
    eyebrow: "Los numerales 19",
    title: "La estructura del número: 19 ejes, 114 módulos",
    body: "Los números son el idioma del sistema: 19 ejes con seis módulos cada uno completan 114 módulos de programación, el número de suras del Corán. La llave de soberanía YS-361 es el cuadrado de 19: 361 = 19 × 19.",
    scrollsValue: "19",
    scrollsLabel: "ejes",
    modulesValue: "114",
    modulesLabel: "módulos de programación",
    matrixTitle: "Matriz de los 114 módulos",
    matrixNote: "19 filas × 6 columnas",
    matrixLabel: "Matriz de 114 módulos de programación en 19 filas y seis columnas",
    keyLabel: "Llave de soberanía",
    keyValue: "YS-361",
    keyNote: "361 = 19 × 19",
    moduleNote:
      "El nombre de los módulos es simbólico del número de suras y no renumera el mushaf.",
  },
  footerVerse: { intro: "Cierre", verseKey: "kingdom-return" },
};

const IT: SovereignCopy = {
  nav: {
    palace: "Palazzo",
    senses: "Sette sensi",
    radar: "Radar di ricostruzione",
    alignment: "Numerali",
  },
  palace: {
    eyebrow: "Maqam Sulayman · Il palazzo di cristallo",
    coreLabel: "L’iscrizione universale",
    sealCaption: "Chiave dei 114",
    sealHint: "Tocca il sigillo per farlo pulsare",
    pulseUnit: "pulsazioni",
    verseKey: "solomon-letter",
  },
  sensesEngine: {
    eyebrow: "Il motore dei sette sensi",
    title: "Sette porte di percezione che pulsano con la ricostruzione",
    body: "La vista, l’udito, l’olfatto, il gusto, il tatto, l’intuizione e l’ispirazione: ogni porta apre un canale e pulsa quando le arriva un segnale dal flusso di ricostruzione. Avvia il motore, poi apri una porta per leggere la sua chiave.",
    start: "Avvia il motore",
    stop: "Ferma il flusso",
    running: "Flusso attivo",
    idle: "Motore a riposo",
    signalIncoming: "Segnale in arrivo",
    lastSignal: "Ultimo segnale",
    gatesLabel: "Porte dei sette sensi",
    open: "Porta aperta",
    selectHint: "Scegli una porta",
    streamNote: "I segnali sono locali e solo visivi; nulla viene inviato a un server.",
    syncedWithRadar: "Sincronizzato con il radar di ricostruzione",
    radarProbe: "Sonda del radar",
    gifts: [
      "Vede la traccia prima della notizia.",
      "Ascolta la notizia e poi la verifica.",
      "Distingue il puro dal torbido.",
      "Riconosce il sostentamento dalla sua origine.",
      "Tocca la verità nell’opera.",
      "Guarda oltre l’apparente.",
      "Indica la via prima della prova.",
    ],
  },
  radar: {
    eyebrow: "Radar di ricostruzione",
    title: "In ascolto di Gaza e Sudan",
    body: "Un solo scanner gira su due canali: Gaza e Sudan. Il radar non annuncia nulla che non abbia visto; ogni segnale resta «in verifica» finché non passa dal livello Haron, dove viene chiarito e documentato.",
    scopeLabel: "Schermo di ascolto",
    zones: [
      { name: "Gaza", status: "In ascolto", note: "Canale di ascolto aperto" },
      { name: "Sudan", status: "In ascolto", note: "Canale di ascolto aperto" },
    ],
    awaiting: "In attesa di un segnale verificato",
    lastSignalLabel: "Ultimo segnale",
    zoneIncoming: "Segnale in arrivo · in verifica",
    syncOn: "Sincronizzato con i sette sensi",
    syncOff: "I sette sensi a riposo",
    probeHint: "Tocca un canale sullo schermo per sondare i sette sensi",
    feedTitle: "Flusso della ricostruzione",
    feedLabel: "Ultimi aggiornamenti del sistema",
    feed: [
      "114 moduli di programmazione · un modulo per sura",
      "19 assi · 19 × 6 = 114",
      "Chiave di sovranità YS-361 · 361 = 19 × 19",
      "Canale Gaza: ascolto attivo, verifica prima della pubblicazione",
      "Canale Sudan: ascolto attivo, verifica prima della pubblicazione",
      "Tesoro di ricostruzione: 2,5 % di ogni operazione",
      "Modello dei pionieri: 60 milioni — in preparazione",
    ],
    pioneersTitle: "Pionieri e tesoro",
    stats: [
      { value: "60 milioni", label: "pionieri", note: "Stima provvisoria in preparazione" },
      {
        value: "2,5 %",
        label: "Tesoro di ricostruzione · zakāh",
        note: "Stima provvisoria in preparazione",
      },
    ],
    placeholderNote:
      "Le cifre di pionieri e tesoro sono stime provvisorie dichiarate in preparazione, non un conteggio finale.",
    verifyNote: "Regola: nessuna notizia da Gaza o Sudan viene pubblicata prima della verifica.",
  },
  alignment: {
    eyebrow: "I numerali 19",
    title: "La struttura del numero: 19 assi, 114 moduli",
    body: "I numeri sono la lingua del sistema: 19 assi con sei moduli ciascuno completano 114 moduli di programmazione, il numero delle sure del Corano. La chiave di sovranità YS-361 è il quadrato di 19: 361 = 19 × 19.",
    scrollsValue: "19",
    scrollsLabel: "assi",
    modulesValue: "114",
    modulesLabel: "moduli di programmazione",
    matrixTitle: "Matrice dei 114 moduli",
    matrixNote: "19 righe × 6 colonne",
    matrixLabel: "Matrice di 114 moduli di programmazione in 19 righe e sei colonne",
    keyLabel: "Chiave di sovranità",
    keyValue: "YS-361",
    keyNote: "361 = 19 × 19",
    moduleNote:
      "La denominazione dei moduli è simbolica del numero delle sure e non rinumerà il mushaf.",
  },
  footerVerse: { intro: "Chiusura", verseKey: "kingdom-return" },
};

export const SOVEREIGN_COPY: Record<Locale, SovereignCopy> = {
  ar: AR,
  en: EN,
  de: DE,
  fr: FR,
  es: ES,
  it: IT,
};

export function sovereignCopy(locale: Locale): SovereignCopy {
  return SOVEREIGN_COPY[locale];
}
