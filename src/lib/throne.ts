// Data and copy for the Throne Interface (Sovereign Control Panel).
// The module ids, authority line, and OPEN_GATES output mirror the throne
// directive; Arabic (ar-Mubin) is the source text, the other five locales
// mirror its meaning. The Pioneers' Pulse is measured live from Pi's public
// ledger API; every other number is a declared local or symbolic value, so
// the panel never claims a count it does not have.
import { COVENANT, type Locale } from "./covenant";

export const THRONE_TAG = "THRONE_INTERFACE";
export const THRONE_ACCESS_CODE = "YS-361-ALPHA";
export const THRONE_ACCESS_HINT = "YS-361-XXXXX";
export const THRONE_AUTHORITY = "كُن فَيَكون يس";
export const THRONE_VIEW_CODE = "TOTAL_TRANSPARENCY";
export const THRONE_OPEN_OUTPUT = "إِنَّهُ مِن سُلَيْمَانَ: تم فتح بوابات المدد";
export const THRONE_VERSE = "solomon-letter" as const;

export type ThroneModuleId =
  | "pioneerPulse"
  | "zakatFlow"
  | "reconstructionRadar"
  | "protectionLevel";

export interface ThroneModule {
  id: ThroneModuleId;
  code: string;
  spec: string;
}

export type ThroneStaticModuleId = Exclude<ThroneModuleId, "pioneerPulse">;
export type ThroneStaticModule = ThroneModule & { id: ThroneStaticModuleId };

// Pi publishes no pioneer count, so the pulse tracks the real Pi mainnet
// ledger stream instead of the directive's 60M placeholder.
export const THRONE_PIONEER_MODULE: ThroneModule & { id: "pioneerPulse" } = {
  id: "pioneerPulse",
  code: "PIONEER_PULSE",
  spec: "PI_MAINNET_LEDGER_STREAM",
};

export const THRONE_STATIC_MODULES: readonly ThroneStaticModule[] = [
  { id: "zakatFlow", code: "ZAKAT_FLOW", spec: "PI_NETWORK_LIVE_STREAM" },
  { id: "reconstructionRadar", code: "RECONSTRUCTION_RADAR", spec: "GAZA_SUDAN_COORDINATES" },
  { id: "protectionLevel", code: "PROTECTION_LEVEL", spec: "114_SURAH_ENCRYPTION" },
];

export const THRONE_MODULES: readonly ThroneModule[] = [
  THRONE_PIONEER_MODULE,
  ...THRONE_STATIC_MODULES,
];

export function isThroneAccessCode(input: string): boolean {
  return input.trim().replace(/\s+/g, " ").toUpperCase() === THRONE_ACCESS_CODE;
}

export interface ThroneModuleCopy {
  title: string;
  value: string;
  unit: string;
  status: string;
  note: string;
}

// The pulse card fills value, status, and note from the live ledger response.
export interface PioneerPulseCopy {
  title: string;
  unit: string;
  statusLive: string;
  statusWaiting: string;
  statusOffline: string;
  noteLive: string;
  noteOffline: string;
  ledgerLabel: string;
}

export interface ThroneModulesCopy {
  pioneerPulse: PioneerPulseCopy;
  zakatFlow: ThroneModuleCopy;
  reconstructionRadar: ThroneModuleCopy;
  protectionLevel: ThroneModuleCopy;
}

export interface ThroneCopy {
  meta: { title: string; description: string };
  nav: string;
  gate: {
    eyebrow: string;
    title: string;
    body: string;
    badge: string;
    label: string;
    submit: string;
    error: string;
    note: string;
    back: string;
  };
  panel: {
    eyebrow: string;
    title: string;
    body: string;
    authorityLabel: string;
    viewLabel: string;
    viewValue: string;
    statusLabel: string;
    statusValue: string;
    gatesTitle: string;
    openGates: string;
    reopenGates: string;
    openGatesHint: string;
    outputLabel: string;
    verseIntro: string;
    modulesTitle: string;
    radarLink: string;
    zakatLink: string;
    matrixLabel: string;
    logTitle: string;
    logLabel: string;
    logIdle: string;
    logBoot: string;
    logOpen: string;
    backHome: string;
  };
  modules: ThroneModulesCopy;
}

const AR: ThroneCopy = {
  meta: {
    title: "واجهة العرش — لوحة السيادة | سلطان",
    description:
      "لوحة سيادة سلطان: نبض الرعاة، ومجرى الزكاة على شبكة Pi، ورادار الإعمار لغزة والسودان، وطبقة الحماية 114، وأمر OPEN_GATES.",
  },
  nav: "العرش",
  gate: {
    eyebrow: "واجهة العرش",
    title: "البوابة السيادية",
    body: "لوحة تحكم رمزية لعرش سلطان. أدخل رمز الدخول لتفتح الواجهة.",
    badge: "حصري لسليمان",
    label: "رمز الدخول",
    submit: "افتح البوابة",
    error: "الرمز غير مطابق. تحقق منه ثم أعد المحاولة.",
    note: "بوابة رمزية للعرض فقط: الرمز جزء من شيفرة الصفحة، وليست حماية حقيقية.",
    back: "العودة إلى الصرح",
  },
  panel: {
    eyebrow: "لوحة السيادة",
    title: "واجهة العرش",
    body: "أربع وحدات ترصد مجرى المنظومة من عرش واحد: نبض الرعاة، ومجرى الزكاة على شبكة Pi، ورادار الإعمار لغزة والسودان، وطبقة الحماية 114. كل رقم هنا معلن المصدر: بثّ حيّ من شبكة Pi، أو حركة محلية على هذه الشاشة، أو رمز ثابت.",
    authorityLabel: "الأمر الجامع",
    viewLabel: "العرض",
    viewValue: "شفافية كاملة",
    statusLabel: "الحالة",
    statusValue: "نشط",
    gatesTitle: "بوابات المدد",
    openGates: "OPEN_GATES · افتح البوابات",
    reopenGates: "OPEN_GATES · أعد فتح البوابات",
    openGatesHint: "فتح البوابات حركة على الشاشة وتسجيل للأمر في السجل؛ لا يُرسل شيء إلى الشبكة.",
    outputLabel: "مخرجات الأمر",
    verseIntro: "الآية التي يردّدها الأمر بمرجعها",
    modulesTitle: "الوحدات الأربع",
    radarLink: "افتح رادار الإعمار",
    zakatLink: "اذهب إلى الدفع على Pi",
    matrixLabel: "طبقة الحماية: 114 وحدة موزعة على 19 عمودًا وستة صفوف",
    logTitle: "سجل الأوامر",
    logLabel: "سجل أوامر واجهة العرش",
    logIdle: "بانتظار أمر",
    logBoot: "فُتحت واجهة العرش · YS-361-ALPHA",
    logOpen: "OPEN_GATES ← فُتحت بوابات المدد",
    backHome: "العودة إلى الصفحة الرئيسية",
  },
  modules: {
    pioneerPulse: {
      title: "نبض الرعاة",
      unit: "معاملة/دقيقة · شبكة Pi الرئيسية",
      statusLive: "بثّ حيّ",
      statusWaiting: "جارٍ القياس",
      statusOffline: "تعذّر الاتصال",
      noteLive:
        "يُقاس حيًّا من واجهة Horizon الرسمية لشبكة Pi: مجموع المعاملات في آخر 28 دفترًا (نحو 140 ثانية). لا تنشر Pi عددًا رسميًّا للرعاة، لذا لا يظهر هنا رقم 60 مليون.",
      noteOffline: "تعذّر بلوغ واجهة Horizon الرسمية الآن؛ لا يُعرض رقم بديل.",
      ledgerLabel: "آخر دفتر",
    },
    zakatFlow: {
      title: "مجرى الزكاة",
      value: "2.5%",
      unit: "من كل عملية على شبكة Pi",
      status: "بثّ محلي",
      note: "زكاة الإعمار تُحتسب في بيانات الدفع على السلسلة؛ وما تراه هنا بثّ محلي للعرض فقط.",
    },
    reconstructionRadar: {
      title: "رادار الإعمار",
      value: "قناتان",
      unit: "غزة · السودان",
      status: "قيد الرصد",
      note: "الاستماع جارٍ، ولا يُنشر خبر قبل التحقق منه في طبقة هارون.",
    },
    protectionLevel: {
      title: "طبقة الحماية 114",
      value: "114",
      unit: "وحدة · 19 × 6",
      status: "مفعّلة",
      note: "طبقة رمزية بعدد سور القرآن ومفتاحها YS-361 = 19 × 19؛ ليست تشفيرًا فعليًّا.",
    },
  },
};

const EN: ThroneCopy = {
  meta: {
    title: "Throne Interface — Sovereign dashboard | Sultan",
    description:
      "Sultan's sovereign dashboard: pioneers' pulse, zakat stream on Pi Network, reconstruction radar for Gaza and Sudan, the 114 protection layer, and the OPEN_GATES command.",
  },
  nav: "Throne",
  gate: {
    eyebrow: "Throne Interface",
    title: "The Sovereign Gate",
    body: "A ceremonial control panel for Sultan's throne. Enter the access code to open the interface.",
    badge: "Suleiman only",
    label: "Access code",
    submit: "Open the gate",
    error: "That code does not match. Check it and try again.",
    note: "Ceremonial gate for show only: the code ships in the page bundle and is not real access control.",
    back: "Back to the palace",
  },
  panel: {
    eyebrow: "Sovereign dashboard",
    title: "The Throne Interface",
    body: "Four modules watch the system's flow from one throne: the pioneers' pulse, the zakat stream on Pi Network, the reconstruction radar for Gaza and Sudan, and the 114 protection layer. Every number here names its source: a live stream from Pi's network, a local on-screen animation, or a fixed symbol.",
    authorityLabel: "Authority",
    viewLabel: "View",
    viewValue: "Full transparency",
    statusLabel: "Status",
    statusValue: "Active",
    gatesTitle: "Gates of provision",
    openGates: "OPEN_GATES · Open the gates",
    reopenGates: "OPEN_GATES · Open the gates again",
    openGatesHint:
      "Opening the gates is an on-screen animation and a log entry; nothing is sent over the network.",
    outputLabel: "Command output",
    verseIntro: "The verse the command echoes, with its reference",
    modulesTitle: "The four modules",
    radarLink: "Open the reconstruction radar",
    zakatLink: "Go to Pi payments",
    matrixLabel: "Protection layer: 114 units in 19 columns of six",
    logTitle: "Command log",
    logLabel: "Throne Interface command log",
    logIdle: "Awaiting a command",
    logBoot: "Throne interface opened · YS-361-ALPHA",
    logOpen: "OPEN_GATES → gates of provision opened",
    backHome: "Back to home",
  },
  modules: {
    pioneerPulse: {
      title: "Pioneers' pulse",
      unit: "transactions/min · Pi mainnet",
      statusLive: "Live stream",
      statusWaiting: "Measuring",
      statusOffline: "Offline",
      noteLive:
        "Measured live from Pi's official Horizon API: every transaction across the last 28 ledgers (~140 seconds). Pi publishes no official pioneer count, so the 60 million figure is not shown.",
      noteOffline:
        "Pi's official Horizon API could not be reached just now; no substitute number is shown.",
      ledgerLabel: "Latest ledger",
    },
    zakatFlow: {
      title: "Zakat stream",
      value: "2.5%",
      unit: "of every Pi Network transaction",
      status: "Local stream",
      note: "The reconstruction zakat is recorded in on-chain payment metadata; what you see here is a local, visual stream only.",
    },
    reconstructionRadar: {
      title: "Reconstruction radar",
      value: "Two channels",
      unit: "Gaza · Sudan",
      status: "Scanning",
      note: "Listening is live, and nothing is published before it passes the Haron verification layer.",
    },
    protectionLevel: {
      title: "114 protection layer",
      value: "114",
      unit: "units · 19 × 6",
      status: "Active",
      note: "A symbolic layer in the surah count with key YS-361 = 19 × 19; it is not actual encryption.",
    },
  },
};

const DE: ThroneCopy = {
  meta: {
    title: "Thron-Schnittstelle — Souveränitätskonsole | Sultan",
    description:
      "Sultans Souveränitätskonsole: Pionier-Puls, Zakat-Strom auf Pi Network, Aufbau-Radar für Gaza und Sudan, die 114-Schutzschicht und der Befehl OPEN_GATES.",
  },
  nav: "Thron",
  gate: {
    eyebrow: "Thron-Schnittstelle",
    title: "Das souveräne Tor",
    body: "Eine zeremonielle Steuerkonsole für Sultans Thron. Gib den Zugangscode ein, um die Oberfläche zu öffnen.",
    badge: "Nur für Sulaiman",
    label: "Zugangscode",
    submit: "Tor öffnen",
    error: "Der Code passt nicht. Prüfe ihn und versuche es erneut.",
    note: "Zeremonielles Tor nur zur Schau: Der Code liegt im Seiten-Bundle und ist kein echter Zugriffsschutz.",
    back: "Zurück zum Palast",
  },
  panel: {
    eyebrow: "Souveränitätskonsole",
    title: "Die Thron-Schnittstelle",
    body: "Vier Module beobachten den Fluss des Systems von einem Thron aus: den Puls der Pioniere, den Zakat-Strom auf Pi Network, das Aufbau-Radar für Gaza und Sudan und die 114-Schutzschicht. Jede Zahl hier nennt ihre Quelle: ein Live-Strom aus Pis Netzwerk, eine lokale Animation auf dem Bildschirm oder ein festes Symbol.",
    authorityLabel: "Anordnung",
    viewLabel: "Ansicht",
    viewValue: "Volle Transparenz",
    statusLabel: "Status",
    statusValue: "Aktiv",
    gatesTitle: "Tore der Versorgung",
    openGates: "OPEN_GATES · Tore öffnen",
    reopenGates: "OPEN_GATES · Tore erneut öffnen",
    openGatesHint:
      "Das Öffnen der Tore ist eine Animation auf dem Bildschirm und ein Eintrag im Protokoll; nichts wird über das Netz gesendet.",
    outputLabel: "Befehlsausgabe",
    verseIntro: "Der Vers, den der Befehl mit Beleg nachklingen lässt",
    modulesTitle: "Die vier Module",
    radarLink: "Aufbau-Radar öffnen",
    zakatLink: "Zu den Pi-Zahlungen",
    matrixLabel: "Schutzschicht: 114 Einheiten in 19 Spalten zu sechs",
    logTitle: "Befehlsprotokoll",
    logLabel: "Befehlsprotokoll der Thron-Schnittstelle",
    logIdle: "Wartet auf einen Befehl",
    logBoot: "Thron-Schnittstelle geöffnet · YS-361-ALPHA",
    logOpen: "OPEN_GATES → Tore der Versorgung geöffnet",
    backHome: "Zurück zur Startseite",
  },
  modules: {
    pioneerPulse: {
      title: "Pionier-Puls",
      unit: "Transaktionen/Min. · Pi Mainnet",
      statusLive: "Live-Strom",
      statusWaiting: "Wird gemessen",
      statusOffline: "Offline",
      noteLive:
        "Live über die offizielle Horizon-API von Pi gemessen: alle Transaktionen der letzten 28 Ledger (rund 140 Sekunden). Pi veröffentlicht keine offizielle Pionier-Zahl, daher wird die 60-Millionen-Angabe nicht angezeigt.",
      noteOffline:
        "Die offizielle Horizon-API von Pi war eben nicht erreichbar; es wird keine Ersatzzahl angezeigt.",
      ledgerLabel: "Letztes Ledger",
    },
    zakatFlow: {
      title: "Zakat-Strom",
      value: "2,5 %",
      unit: "jeder Transaktion auf Pi Network",
      status: "Lokaler Strom",
      note: "Die Aufbau-Zakat wird in den On-Chain-Zahlungsmetadaten vermerkt; was du hier siehst, ist nur ein lokaler visueller Strom.",
    },
    reconstructionRadar: {
      title: "Aufbau-Radar",
      value: "Zwei Kanäle",
      unit: "Gaza · Sudan",
      status: "In Beobachtung",
      note: "Der Empfang läuft, und nichts wird veröffentlicht, bevor es die Haron-Prüfschicht passiert.",
    },
    protectionLevel: {
      title: "114-Schutzschicht",
      value: "114",
      unit: "Einheiten · 19 × 6",
      status: "Aktiv",
      note: "Eine symbolische Schicht nach der Surenzahl mit Schlüssel YS-361 = 19 × 19; sie ist keine echte Verschlüsselung.",
    },
  },
};

const FR: ThroneCopy = {
  meta: {
    title: "Interface du Trône — console de souveraineté | Sultan",
    description:
      "Console de souveraineté de Sultan : pouls des pionniers, flux de zakât sur Pi Network, radar de reconstruction pour Gaza et le Soudan, couche de protection 114 et commande OPEN_GATES.",
  },
  nav: "Trône",
  gate: {
    eyebrow: "Interface du Trône",
    title: "La porte souveraine",
    body: "Une console de commande cérémonielle pour le trône de Sultan. Saisissez le code d’accès pour ouvrir l’interface.",
    badge: "Réservé à Sulaymân",
    label: "Code d’accès",
    submit: "Ouvrir la porte",
    error: "Ce code ne correspond pas. Vérifiez-le puis réessayez.",
    note: "Porte cérémonielle pour l’illustration : le code est livré dans le bundle de la page et ne constitue pas un vrai contrôle d’accès.",
    back: "Retour au palais",
  },
  panel: {
    eyebrow: "Console de souveraineté",
    title: "L’interface du Trône",
    body: "Quatre modules observent le flux du système depuis un seul trône : le pouls des pionniers, le flux de zakât sur Pi Network, le radar de reconstruction pour Gaza et le Soudan, et la couche de protection 114. Chaque chiffre ici nomme sa source : un flux en direct depuis le réseau Pi, une animation locale à l’écran ou un symbole fixe.",
    authorityLabel: "Autorité",
    viewLabel: "Vue",
    viewValue: "Transparence totale",
    statusLabel: "État",
    statusValue: "Actif",
    gatesTitle: "Portes de l’abondance",
    openGates: "OPEN_GATES · Ouvrir les portes",
    reopenGates: "OPEN_GATES · Rouvrir les portes",
    openGatesHint:
      "L’ouverture des portes est une animation à l’écran et une ligne de journal ; rien n’est envoyé sur le réseau.",
    outputLabel: "Sortie de la commande",
    verseIntro: "Le verset que la commande reprend, avec sa référence",
    modulesTitle: "Les quatre modules",
    radarLink: "Ouvrir le radar de reconstruction",
    zakatLink: "Aller aux paiements Pi",
    matrixLabel: "Couche de protection : 114 unités en 19 colonnes de six",
    logTitle: "Journal des commandes",
    logLabel: "Journal des commandes de l’interface du Trône",
    logIdle: "En attente d’une commande",
    logBoot: "Interface du Trône ouverte · YS-361-ALPHA",
    logOpen: "OPEN_GATES → portes de l’abondance ouvertes",
    backHome: "Retour à l’accueil",
  },
  modules: {
    pioneerPulse: {
      title: "Pouls des pionniers",
      unit: "transactions/min · Pi mainnet",
      statusLive: "Flux en direct",
      statusWaiting: "Mesure en cours",
      statusOffline: "Hors ligne",
      noteLive:
        "Mesuré en direct depuis l’API Horizon officielle de Pi : toutes les transactions des 28 derniers registres (environ 140 secondes). Pi ne publie aucun nombre officiel de pionniers, donc le chiffre de 60 millions n’est pas affiché.",
      noteOffline:
        "L’API Horizon officielle de Pi est injoignable pour l’instant ; aucun chiffre de remplacement n’est affiché.",
      ledgerLabel: "Dernier registre",
    },
    zakatFlow: {
      title: "Flux de zakât",
      value: "2,5 %",
      unit: "de chaque opération sur Pi Network",
      status: "Flux local",
      note: "La zakât de reconstruction est inscrite dans les métadonnées de paiement on-chain ; ce que vous voyez ici n’est qu’un flux visuel local.",
    },
    reconstructionRadar: {
      title: "Radar de reconstruction",
      value: "Deux canaux",
      unit: "Gaza · Soudan",
      status: "En veille",
      note: "L’écoute est active, et rien n’est publié avant d’avoir passé la couche de vérification Haron.",
    },
    protectionLevel: {
      title: "Couche de protection 114",
      value: "114",
      unit: "unités · 19 × 6",
      status: "Active",
      note: "Couche symbolique du nombre des sourates, de clé YS-361 = 19 × 19 ; ce n’est pas un chiffrement réel.",
    },
  },
};

const ES: ThroneCopy = {
  meta: {
    title: "Interfaz del Trono — panel de soberanía | Sultan",
    description:
      "Panel de soberanía de Sultan: pulso de los pioneros, flujo de zakat en Pi Network, radar de reconstrucción para Gaza y Sudán, la capa de protección 114 y el comando OPEN_GATES.",
  },
  nav: "Trono",
  gate: {
    eyebrow: "Interfaz del Trono",
    title: "La puerta soberana",
    body: "Una consola de mando ceremonial para el trono de Sultan. Introduce el código de acceso para abrir la interfaz.",
    badge: "Solo Sulayman",
    label: "Código de acceso",
    submit: "Abrir la puerta",
    error: "El código no coincide. Compruébalo e inténtalo de nuevo.",
    note: "Puerta ceremonial solo para la escena: el código viaja en el paquete de la página y no es un control de acceso real.",
    back: "Volver al palacio",
  },
  panel: {
    eyebrow: "Panel de soberanía",
    title: "La interfaz del Trono",
    body: "Cuatro módulos vigilan el flujo del sistema desde un solo trono: el pulso de los pioneros, el flujo de zakat en Pi Network, el radar de reconstrucción para Gaza y Sudán y la capa de protección 114. Cada cifra aquí declara su fuente: un flujo en vivo desde la red Pi, una animación local en pantalla o un símbolo fijo.",
    authorityLabel: "Autoridad",
    viewLabel: "Vista",
    viewValue: "Transparencia total",
    statusLabel: "Estado",
    statusValue: "Activo",
    gatesTitle: "Puertas de la provisión",
    openGates: "OPEN_GATES · Abrir las puertas",
    reopenGates: "OPEN_GATES · Volver a abrir las puertas",
    openGatesHint:
      "Abrir las puertas es una animación en pantalla y una línea en el registro; no se envía nada a la red.",
    outputLabel: "Salida del comando",
    verseIntro: "La aleya que el comando evoca, con su referencia",
    modulesTitle: "Los cuatro módulos",
    radarLink: "Abrir el radar de reconstrucción",
    zakatLink: "Ir a los pagos con Pi",
    matrixLabel: "Capa de protección: 114 unidades en 19 columnas de seis",
    logTitle: "Registro de comandos",
    logLabel: "Registro de comandos de la interfaz del Trono",
    logIdle: "Esperando una orden",
    logBoot: "Interfaz del Trono abierta · YS-361-ALPHA",
    logOpen: "OPEN_GATES → puertas de la provisión abiertas",
    backHome: "Volver al inicio",
  },
  modules: {
    pioneerPulse: {
      title: "Pulso de los pioneros",
      unit: "transacciones/min · Pi mainnet",
      statusLive: "Flujo en vivo",
      statusWaiting: "Midiendo",
      statusOffline: "Sin conexión",
      noteLive:
        "Medido en vivo desde la API Horizon oficial de Pi: todas las transacciones de los últimos 28 libros (unos 140 segundos). Pi no publica un recuento oficial de pioneros, así que la cifra de 60 millones no se muestra.",
      noteOffline:
        "No se pudo contactar con la API Horizon oficial de Pi en este momento; no se muestra ninguna cifra sustituta.",
      ledgerLabel: "Último libro",
    },
    zakatFlow: {
      title: "Flujo de zakat",
      value: "2,5 %",
      unit: "de cada operación en Pi Network",
      status: "Flujo local",
      note: "El zakat de reconstrucción se anota en los metadatos de pago en cadena; lo que ves aquí es solo un flujo visual local.",
    },
    reconstructionRadar: {
      title: "Radar de reconstrucción",
      value: "Dos canales",
      unit: "Gaza · Sudán",
      status: "En escucha",
      note: "La escucha sigue activa y nada se publica antes de pasar la capa de verificación Haron.",
    },
    protectionLevel: {
      title: "Capa de protección 114",
      value: "114",
      unit: "unidades · 19 × 6",
      status: "Activa",
      note: "Capa simbólica del número de suras con clave YS-361 = 19 × 19; no es un cifrado real.",
    },
  },
};

const IT: ThroneCopy = {
  meta: {
    title: "Interfaccia del Trono — console di sovranità | Sultan",
    description:
      "Console di sovranità di Sultan: polso dei pionieri, flusso di zakāt su Pi Network, radar di ricostruzione per Gaza e Sudan, livello di protezione 114 e comando OPEN_GATES.",
  },
  nav: "Trono",
  gate: {
    eyebrow: "Interfaccia del Trono",
    title: "La porta sovrana",
    body: "Una console di comando cerimoniale per il trono di Sultan. Inserisci il codice d’accesso per aprire l’interfaccia.",
    badge: "Solo per Sulayman",
    label: "Codice d’accesso",
    submit: "Apri la porta",
    error: "Il codice non corrisponde. Verificalo e riprova.",
    note: "Porta cerimoniale solo per scena: il codice è nel bundle della pagina e non è un vero controllo d’accesso.",
    back: "Torna al palazzo",
  },
  panel: {
    eyebrow: "Console di sovranità",
    title: "L’interfaccia del Trono",
    body: "Quattro moduli osservano il flusso del sistema da un solo trono: il polso dei pionieri, il flusso di zakāt su Pi Network, il radar di ricostruzione per Gaza e Sudan e il livello di protezione 114. Ogni numero qui dichiara la sua fonte: un flusso live dalla rete Pi, un’animazione locale sullo schermo o un simbolo fisso.",
    authorityLabel: "Autorità",
    viewLabel: "Vista",
    viewValue: "Trasparenza totale",
    statusLabel: "Stato",
    statusValue: "Attivo",
    gatesTitle: "Porte dell’abbondanza",
    openGates: "OPEN_GATES · Apri le porte",
    reopenGates: "OPEN_GATES · Riapri le porte",
    openGatesHint:
      "Aprire le porte è un’animazione sullo schermo e una riga nel registro; nulla viene inviato alla rete.",
    outputLabel: "Uscita del comando",
    verseIntro: "Il versetto che il comando riecheggia, con il suo riferimento",
    modulesTitle: "I quattro moduli",
    radarLink: "Apri il radar di ricostruzione",
    zakatLink: "Vai ai pagamenti Pi",
    matrixLabel: "Livello di protezione: 114 unità in 19 colonne da sei",
    logTitle: "Registro dei comandi",
    logLabel: "Registro dei comandi dell’interfaccia del Trono",
    logIdle: "In attesa di un comando",
    logBoot: "Interfaccia del Trono aperta · YS-361-ALPHA",
    logOpen: "OPEN_GATES → porte dell’abbondanza aperte",
    backHome: "Torna alla home",
  },
  modules: {
    pioneerPulse: {
      title: "Polso dei pionieri",
      unit: "transazioni/min · Pi mainnet",
      statusLive: "Flusso live",
      statusWaiting: "Misurazione",
      statusOffline: "Offline",
      noteLive:
        "Misurato in diretta dall’API Horizon ufficiale di Pi: tutte le transazioni degli ultimi 28 registri (circa 140 secondi). Pi non pubblica un conteggio ufficiale dei pionieri, quindi la cifra di 60 milioni non viene mostrata.",
      noteOffline:
        "Non è stato possibile raggiungere l’API Horizon ufficiale di Pi in questo momento; non viene mostrato alcun numero sostitutivo.",
      ledgerLabel: "Ultimo registro",
    },
    zakatFlow: {
      title: "Flusso di zakāt",
      value: "2,5 %",
      unit: "di ogni operazione su Pi Network",
      status: "Flusso locale",
      note: "La zakāt di ricostruzione è annotata nei metadati di pagamento on-chain; quello che vedi qui è solo un flusso visivo locale.",
    },
    reconstructionRadar: {
      title: "Radar di ricostruzione",
      value: "Due canali",
      unit: "Gaza · Sudan",
      status: "In ascolto",
      note: "L’ascolto è attivo e nulla viene pubblicato prima di passare il livello di verifica Haron.",
    },
    protectionLevel: {
      title: "Livello di protezione 114",
      value: "114",
      unit: "unità · 19 × 6",
      status: "Attivo",
      note: "Livello simbolico del numero delle sure con chiave YS-361 = 19 × 19; non è una cifra reale.",
    },
  },
};

export const THRONE_COPY: Record<Locale, ThroneCopy> = {
  ar: AR,
  en: EN,
  de: DE,
  fr: FR,
  es: ES,
  it: IT,
};

export function throneCopy(locale: Locale): ThroneCopy {
  return THRONE_COPY[locale] ?? THRONE_COPY[COVENANT.primaryLanguage];
}
