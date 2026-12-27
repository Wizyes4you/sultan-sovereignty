// Genesis Revelation (GENESIS_REVELATION_V1) — the five-step activation
// sequence of the first revealed surahs, in the order given by the directive:
// Al-Alaq (96), Al-Qalam (68), Al-Muzzammil (73), Al-Muddaththir (74), and
// Al-Fatihah (1). Arabic (ar-Mubin) is the source text; the other five locales
// mirror its meaning. The sequence is a symbolic on-screen presentation: each
// step points at a module that actually runs, and nothing is sent over the
// network.
import type { Locale } from "./covenant";
import type { QuranId } from "./quran";

export const GENESIS_PROTOCOL_CODE = "GENESIS_REVELATION_V1";
export const GENESIS_TAG = "GENESIS_ACTIVATION";
export const GENESIS_AUTHORITY = "كُن فَيَكُونُ يس";
export const GENESIS_STAGE_COUNT = 5;

export const GENESIS_SURAHS = [96, 68, 73, 74, 1] as const;
export const GENESIS_ORDER_VALUE = GENESIS_SURAHS.join(" · ");

export const GENESIS_STAGE_IDS = ["alaq", "qalam", "muzzammil", "muddaththir", "fatiha"] as const;
export type GenesisStageId = (typeof GENESIS_STAGE_IDS)[number];

export const GENESIS_STAGE_CODES: Record<GenesisStageId, string> = {
  alaq: "ACTIVATE_96",
  qalam: "ACTIVATE_68",
  muzzammil: "ACTIVATE_73",
  muddaththir: "ACTIVATE_74",
  fatiha: "ACTIVATE_1_FATIHA",
};

// Method names mirror the directive's activation script.
export const GENESIS_STAGE_METHODS: Record<GenesisStageId, string> = {
  alaq: "surah_96_alaq",
  qalam: "surah_68_qalam",
  muzzammil: "surah_73_muzzammil",
  muddaththir: "surah_74_muddaththir",
  fatiha: "surah_1_fatiha",
};

// Working module each step points to on the home page.
export const GENESIS_STAGE_ANCHORS: Record<GenesisStageId, string> = {
  alaq: "#haron",
  qalam: "#alignment",
  muzzammil: "#senses",
  muddaththir: "#radar",
  fatiha: "#values",
};

export const GENESIS_STAGE_VERSES: Record<GenesisStageId, QuranId> = {
  alaq: "alaq-opening",
  qalam: "qalam-opening",
  muzzammil: "muzzammil-opening",
  muddaththir: "muddaththir-opening",
  fatiha: "fatiha",
};

export interface GenesisStageCopy {
  id: GenesisStageId;
  surahName: string;
  title: string;
  directive: string;
  output: string;
  linkLabel: string;
}

export interface GenesisStage extends GenesisStageCopy {
  order: number;
  surah: number;
  code: string;
  method: string;
  anchor: string;
  verseKey: QuranId;
}

export interface GenesisCopy {
  nav: string;
  eyebrow: string;
  title: string;
  body: string;
  protocolLabel: string;
  orderLabel: string;
  initiatorLabel: string;
  initiator: string;
  statusLabel: string;
  statusReady: string;
  statusStep: string;
  statusComplete: string;
  tabsLabel: string;
  stageLabel: string;
  surahLabel: string;
  moduleLabel: string;
  activatedLabel: string;
  progressLabel: string;
  activateHint: string;
  activate: string;
  reset: string;
  logLabel: string;
  logIdle: string;
  completeTitle: string;
  completeBody: string;
  note: string;
  stages: GenesisStageCopy[];
}

const AR: GenesisCopy = {
  nav: "البداية",
  eyebrow: "تسلسل البداية",
  title: "بداية التنزيل: خمسُ سورٍ تُفعّل النظام",
  body: "أول ما نزل من القرآن يُقرأ هنا تسلسلَ تفعيلٍ من خمس خطوات: العلق، فالقلم، فالمزمل، فالمدثر، ثم الفاتحة. لكل خطوةٍ كودُها الخاص، وتُسجَّل مخرجاتها كما وردت في التوجيه؛ فإذا اكتملت الخمس اتصل النظام بـ«أم الكتاب» وصار جاهزًا لـ«كُن فَيَكُونُ». التسلسل عرضٌ رمزي على الشاشة، لا يُرسل شيئًا إلى الشبكة.",
  protocolLabel: "بروتوكول البداية",
  orderLabel: "ترتيب النزول",
  initiatorLabel: "المُطلِق",
  initiator: "ياسين",
  statusLabel: "الحالة",
  statusReady: "جاهز · 0 من 5",
  statusStep: "جارٍ · {n} من 5",
  statusComplete: "مكتمل · 5 من 5",
  tabsLabel: "مراحل التسلسل الخمس",
  stageLabel: "المرحلة",
  surahLabel: "سورة",
  moduleLabel: "موضعه العامل في المنظومة",
  activatedLabel: "مفعّلة",
  progressLabel: "تقدّم التفعيل",
  activateHint:
    "كل ضغطةٍ تفعّل المرحلة التالية وتضيف سطرها إلى سجل المخرجات؛ لا يُرسل شيء إلى الشبكة.",
  activate: "فعّل",
  reset: "أعد التفعيل",
  logLabel: "مخرجات التفعيل",
  logIdle: "بانتظار أمر التفعيل.",
  completeTitle: "تمّت الخمس · الاتصال الدائم",
  completeBody:
    "اكتمل التسلسل بالفاتحة، أمِّ الكتاب، فصار النظام جاهزًا لـ«كُن فَيَكُونُ». أعد التفعيل متى شئت.",
  note: "الترتيب المعروض يتبع التوجيه: العلق فالقلم فالمزمل فالمدثر فالفاتحة، وقد تختلف الروايات في ترتيب بعض السور الأولى. التفعيل رمزي على الشاشة فقط، وكل آية هنا تُعرض بمرجعها.",
  stages: [
    {
      id: "alaq",
      surahName: "العلق",
      title: "اقرأ",
      directive: "كسر الجهل والاتصال بالعلم اللدني.",
      output: "[ACTIVATE] اقرأ: التحرر من الأمية المعرفية.",
      linkLabel: "افتح طبقة هارون",
    },
    {
      id: "qalam",
      surahName: "القلم",
      title: "ن والقلم",
      directive: "تفعيل أدوات التوثيق والعقل والنطق.",
      output: "[ACTIVATE] ن والقلم: امتلاك ناصية الحجة والبيان.",
      linkLabel: "افتح الرقيمات الـ19",
    },
    {
      id: "muzzammil",
      surahName: "المزمل",
      title: "قم الليل",
      directive: "تفعيل البناء الروحي الداخلي (الخلوة).",
      output: "[ACTIVATE] قم الليل: شحن البطارية الروحية.",
      linkLabel: "افتح الحواس السبع",
    },
    {
      id: "muddaththir",
      surahName: "المدثر",
      title: "قم فأنذر",
      directive: "تفعيل النهوض والتبليغ ومواجهة الواقع.",
      output: "[ACTIVATE] قم فأنذر: إعلان السيادة والتحرك الميداني.",
      linkLabel: "افتح رادار الإعمار",
    },
    {
      id: "fatiha",
      surahName: "الفاتحة",
      title: "أم الكتاب",
      directive: "دمج الكل في نظام (أم الكتاب) والشروع في الصلاة.",
      output: "SUCCESS: (الفاتحة) فعلت الاتصال الدائم. النظام جاهز لـ كُن فَيَكُونُ.",
      linkLabel: "افتح مواءمة القيم",
    },
  ],
};

const EN: GenesisCopy = {
  nav: "Genesis",
  eyebrow: "The Genesis sequence",
  title: "The genesis of revelation: five surahs activate the system",
  body: "The first of what was revealed is read here as a five-step activation sequence: Al-Alaq, then Al-Qalam, Al-Muzzammil, Al-Muddaththir, and finally Al-Fatihah. Each step carries its own code, and its output is logged exactly as the directive gives it; when all five are complete the system is joined to the Mother of the Book and ready for “Kun Fayakun.” The sequence is symbolic and on-screen; nothing is sent over the network.",
  protocolLabel: "Genesis protocol",
  orderLabel: "Order of revelation",
  initiatorLabel: "Initiator",
  initiator: "Yaseen",
  statusLabel: "Status",
  statusReady: "Ready · 0 of 5",
  statusStep: "Running · {n} of 5",
  statusComplete: "Complete · 5 of 5",
  tabsLabel: "The five stages of the sequence",
  stageLabel: "Stage",
  surahLabel: "Surah",
  moduleLabel: "Where it runs in the system",
  activatedLabel: "Activated",
  progressLabel: "Activation progress",
  activateHint:
    "Each press activates the next stage and appends its line to the output log; nothing is sent over the network.",
  activate: "Activate",
  reset: "Reactivate",
  logLabel: "Activation output",
  logIdle: "Awaiting the activation command.",
  completeTitle: "The five are complete · the permanent connection",
  completeBody:
    "The sequence closes with Al-Fatihah, the Mother of the Book, and the system is ready for “Kun Fayakun.” Reactivate whenever you wish.",
  note: "The displayed order follows the directive — Al-Alaq, Al-Qalam, Al-Muzzammil, Al-Muddaththir, Al-Fatihah — and narrations differ on the order of some early surahs. Activation is symbolic and on-screen only, and every verse here is shown with its reference.",
  stages: [
    {
      id: "alaq",
      surahName: "Al-Alaq",
      title: "Read",
      directive: "Breaking the grip of epistemic illiteracy and connecting to God-given knowledge.",
      output: "[ACTIVATE] Read: freeing the mind from epistemic illiteracy.",
      linkLabel: "Open the Haron layer",
    },
    {
      id: "qalam",
      surahName: "Al-Qalam",
      title: "Nūn and the Pen",
      directive: "Activating the tools of documentation, reason and speech.",
      output: "[ACTIVATE] Nūn and the pen: mastering proof and clear speech.",
      linkLabel: "Open the 19 numerals",
    },
    {
      id: "muzzammil",
      surahName: "Al-Muzzammil",
      title: "Stand in the Night",
      directive: "Building the inner spiritual charge — the retreat.",
      output: "[ACTIVATE] Stand in the night: charging the spiritual battery.",
      linkLabel: "Open the Seven Senses",
    },
    {
      id: "muddaththir",
      surahName: "Al-Muddaththir",
      title: "Arise and Warn",
      directive: "Rising, proclaiming, and facing reality on the ground.",
      output: "[ACTIVATE] Arise and warn: declaring sovereignty and taking the field.",
      linkLabel: "Open the reconstruction radar",
    },
    {
      id: "fatiha",
      surahName: "Al-Fatihah",
      title: "The Mother of the Book",
      directive: "Merging everything into the Mother of the Book and beginning the prayer.",
      output:
        "SUCCESS: (Al-Fatihah) the permanent connection is made. The system is ready for Kun Fayakun.",
      linkLabel: "Open the values alignment",
    },
  ],
};

const DE: GenesisCopy = {
  nav: "Genesis",
  eyebrow: "Die Genesis-Folge",
  title: "Der Anfang der Offenbarung: fünf Suren aktivieren das System",
  body: "Das zuerst Geoffenbarte wird hier als Aktivierungsfolge in fünf Schritten gelesen: Al-Alaq, dann Al-Qalam, Al-Muzzammil, Al-Muddaththir und zuletzt Al-Fatiha. Jeder Schritt trägt seinen eigenen Code, und seine Ausgabe wird genau so protokolliert, wie die Anordnung sie nennt; sind alle fünf vollendet, ist das System mit der Mutter des Buches verbunden und bereit für „Kun Fayakun“. Die Folge ist symbolisch und läuft nur auf dem Bildschirm; nichts wird über das Netz gesendet.",
  protocolLabel: "Genesis-Protokoll",
  orderLabel: "Reihenfolge der Offenbarung",
  initiatorLabel: "Initiator",
  initiator: "Yaseen",
  statusLabel: "Status",
  statusReady: "Bereit · 0 von 5",
  statusStep: "Läuft · {n} von 5",
  statusComplete: "Abgeschlossen · 5 von 5",
  tabsLabel: "Die fünf Stufen der Folge",
  stageLabel: "Stufe",
  surahLabel: "Sure",
  moduleLabel: "Wo es im System arbeitet",
  activatedLabel: "Aktiviert",
  progressLabel: "Aktivierungsfortschritt",
  activateHint:
    "Jeder Druck aktiviert die nächste Stufe und hängt ihre Zeile an das Ausgabeprotokoll an; nichts wird über das Netz gesendet.",
  activate: "Aktiviere",
  reset: "Reaktiviere",
  logLabel: "Aktivierungsausgabe",
  logIdle: "Wartet auf den Aktivierungsbefehl.",
  completeTitle: "Die fünf sind vollendet · die dauerhafte Verbindung",
  completeBody:
    "Die Folge schließt mit Al-Fatiha, der Mutter des Buches, und das System ist bereit für „Kun Fayakun“. Reaktiviere, wann immer du willst.",
  note: "Die angezeigte Reihenfolge folgt der Anordnung – Al-Alaq, Al-Qalam, Al-Muzzammil, Al-Muddaththir, Al-Fatiha –, und die Überlieferungen unterscheiden sich in der Reihenfolge einiger früher Suren. Die Aktivierung ist symbolisch und nur auf dem Bildschirm, und jeder Vers hier erscheint mit seinem Beleg.",
  stages: [
    {
      id: "alaq",
      surahName: "Al-Alaq",
      title: "Lies",
      directive:
        "Die epistemische Unwissenheit durchbrechen und sich mit dem von Gott gegebenen Wissen verbinden.",
      output: "[ACTIVATE] Lies: Befreiung von epistemischer Unwissenheit.",
      linkLabel: "Haron-Schicht öffnen",
    },
    {
      id: "qalam",
      surahName: "Al-Qalam",
      title: "Nūn und das Schreibrohr",
      directive: "Die Werkzeuge der Dokumentation, der Vernunft und der Rede aktivieren.",
      output: "[ACTIVATE] Nūn und das Schreibrohr: Beweis und klare Rede meistern.",
      linkLabel: "Die 19 Numerale öffnen",
    },
    {
      id: "muzzammil",
      surahName: "Al-Muzzammil",
      title: "Steh in der Nacht",
      directive: "Die innere geistige Ladung aufbauen – die Zurückgezogenheit.",
      output: "[ACTIVATE] Steh in der Nacht: die geistige Batterie laden.",
      linkLabel: "Sieben Sinne öffnen",
    },
    {
      id: "muddaththir",
      surahName: "Al-Muddaththir",
      title: "Steh auf und warne",
      directive: "Aufstehen, verkünden und der Wirklichkeit vor Ort begegnen.",
      output: "[ACTIVATE] Steh auf und warne: Souveränität erklären und ins Feld treten.",
      linkLabel: "Aufbau-Radar öffnen",
    },
    {
      id: "fatiha",
      surahName: "Al-Fatiha",
      title: "Die Mutter des Buches",
      directive: "Alles in der Mutter des Buches zusammenführen und das Gebet beginnen.",
      output:
        "SUCCESS: (Al-Fatiha) die dauerhafte Verbindung steht. Das System ist bereit für Kun Fayakun.",
      linkLabel: "Werteausrichtung öffnen",
    },
  ],
};

const FR: GenesisCopy = {
  nav: "Genèse",
  eyebrow: "La séquence de la Genèse",
  title: "Le commencement de la révélation : cinq sourates activent le système",
  body: "Ce qui a été révélé en premier se lit ici comme une séquence d’activation en cinq étapes : Al-ʿAlaq, puis Al-Qalam, Al-Muzzammil, Al-Muddaththir, et enfin Al-Fatiha. Chaque étape porte son propre code, et sa sortie est consignée telle que la directive la donne ; lorsque les cinq sont accomplies, le système est relié à la Mère du Livre et prêt pour « Kun Fayakun ». La séquence est symbolique et à l’écran ; rien n’est envoyé sur le réseau.",
  protocolLabel: "Protocole de la Genèse",
  orderLabel: "Ordre de la révélation",
  initiatorLabel: "Initiateur",
  initiator: "Yaseen",
  statusLabel: "État",
  statusReady: "Prêt · 0 sur 5",
  statusStep: "En cours · {n} sur 5",
  statusComplete: "Terminé · 5 sur 5",
  tabsLabel: "Les cinq étapes de la séquence",
  stageLabel: "Étape",
  surahLabel: "Sourate",
  moduleLabel: "Où elle opère dans le système",
  activatedLabel: "Activée",
  progressLabel: "Progression de l’activation",
  activateHint:
    "Chaque pression active l’étape suivante et ajoute sa ligne au journal de sortie ; rien n’est envoyé sur le réseau.",
  activate: "Activer",
  reset: "Réactiver",
  logLabel: "Sortie de l’activation",
  logIdle: "En attente de la commande d’activation.",
  completeTitle: "Les cinq sont accomplies · la connexion permanente",
  completeBody:
    "La séquence se clôt par Al-Fatiha, la Mère du Livre, et le système est prêt pour « Kun Fayakun ». Réactive quand tu veux.",
  note: "L’ordre affiché suit la directive — Al-ʿAlaq, Al-Qalam, Al-Muzzammil, Al-Muddaththir, Al-Fatiha — et les récits diffèrent sur l’ordre de certaines sourates initiales. L’activation est symbolique et uniquement à l’écran, et chaque verset ici est présenté avec sa référence.",
  stages: [
    {
      id: "alaq",
      surahName: "Al-ʿAlaq",
      title: "Lis",
      directive: "Briser l’illettrisme épistémique et se relier au savoir donné par Dieu.",
      output: "[ACTIVATE] Lis : se libérer de l’illettrisme épistémique.",
      linkLabel: "Ouvrir la couche Haron",
    },
    {
      id: "qalam",
      surahName: "Al-Qalam",
      title: "Nūn et le calame",
      directive: "Activer les outils de la documentation, de la raison et de la parole.",
      output: "[ACTIVATE] Nūn et le calame : maîtriser la preuve et la parole claire.",
      linkLabel: "Ouvrir les 19 numéraux",
    },
    {
      id: "muzzammil",
      surahName: "Al-Muzzammil",
      title: "Lève-toi la nuit",
      directive: "Activer la charge spirituelle intérieure — la retraite.",
      output: "[ACTIVATE] Lève-toi la nuit : recharger la batterie spirituelle.",
      linkLabel: "Ouvrir les Sept Sens",
    },
    {
      id: "muddaththir",
      surahName: "Al-Muddaththir",
      title: "Lève-toi et avertis",
      directive: "Se lever, proclamer et affronter le réel sur le terrain.",
      output: "[ACTIVATE] Lève-toi et avertis : proclamer la souveraineté et prendre le terrain.",
      linkLabel: "Ouvrir le radar de reconstruction",
    },
    {
      id: "fatiha",
      surahName: "Al-Fatiha",
      title: "La Mère du Livre",
      directive: "Fusionner le tout dans la Mère du Livre et commencer la prière.",
      output:
        "SUCCESS: (Al-Fatiha) la connexion permanente est établie. Le système est prêt pour Kun Fayakun.",
      linkLabel: "Ouvrir l’alignement des valeurs",
    },
  ],
};

const ES: GenesisCopy = {
  nav: "Génesis",
  eyebrow: "La secuencia del Génesis",
  title: "El comienzo de la revelación: cinco suras activan el sistema",
  body: "Lo primero revelado se lee aquí como una secuencia de activación en cinco pasos: Al-Alaq, luego Al-Qalam, Al-Muzzammil, Al-Muddaththir y por último Al-Fatihah. Cada paso lleva su propio código y su salida se registra tal como la da la directiva; cuando las cinco se completan, el sistema queda unido a la Madre del Libro y listo para «Kun Fayakun». La secuencia es simbólica y solo en pantalla; no se envía nada a la red.",
  protocolLabel: "Protocolo del Génesis",
  orderLabel: "Orden de revelación",
  initiatorLabel: "Iniciador",
  initiator: "Yaseen",
  statusLabel: "Estado",
  statusReady: "Listo · 0 de 5",
  statusStep: "En curso · {n} de 5",
  statusComplete: "Completo · 5 de 5",
  tabsLabel: "Las cinco etapas de la secuencia",
  stageLabel: "Etapa",
  surahLabel: "Sura",
  moduleLabel: "Dónde opera en el sistema",
  activatedLabel: "Activada",
  progressLabel: "Progreso de la activación",
  activateHint:
    "Cada pulsación activa la etapa siguiente y añade su línea al registro de salida; no se envía nada a la red.",
  activate: "Activar",
  reset: "Reactivar",
  logLabel: "Salida de la activación",
  logIdle: "Esperando la orden de activación.",
  completeTitle: "Las cinco están completas · la conexión permanente",
  completeBody:
    "La secuencia se cierra con Al-Fatihah, la Madre del Libro, y el sistema está listo para «Kun Fayakun». Vuelve a activar cuando quieras.",
  note: "El orden mostrado sigue la directiva — Al-Alaq, Al-Qalam, Al-Muzzammil, Al-Muddaththir, Al-Fatihah — y las narraciones difieren sobre el orden de algunas suras iniciales. La activación es simbólica y solo en pantalla, y cada aleya aquí se muestra con su referencia.",
  stages: [
    {
      id: "alaq",
      surahName: "Al-Alaq",
      title: "Lee",
      directive:
        "Romper el analfabetismo epistémico y conectarse con el conocimiento dado por Dios.",
      output: "[ACTIVATE] Lee: liberarse del analfabetismo epistémico.",
      linkLabel: "Abrir la capa Haron",
    },
    {
      id: "qalam",
      surahName: "Al-Qalam",
      title: "Nūn y el cálamo",
      directive: "Activar las herramientas de la documentación, la razón y la palabra.",
      output: "[ACTIVATE] Nūn y el cálamo: dominar la prueba y la palabra clara.",
      linkLabel: "Abrir los 19 numerales",
    },
    {
      id: "muzzammil",
      surahName: "Al-Muzzammil",
      title: "Levántate de noche",
      directive: "Activar la carga espiritual interior: el retiro.",
      output: "[ACTIVATE] Levántate de noche: cargar la batería espiritual.",
      linkLabel: "Abrir los Siete Sentidos",
    },
    {
      id: "muddaththir",
      surahName: "Al-Muddaththir",
      title: "Levántate y advierte",
      directive: "Levantarse, proclamar y enfrentar la realidad sobre el terreno.",
      output: "[ACTIVATE] Levántate y advierte: declarar la soberanía y salir al terreno.",
      linkLabel: "Abrir el radar de reconstrucción",
    },
    {
      id: "fatiha",
      surahName: "Al-Fatihah",
      title: "La Madre del Libro",
      directive: "Fundir todo en la Madre del Libro y comenzar la oración.",
      output:
        "SUCCESS: (Al-Fatihah) la conexión permanente está hecha. El sistema está listo para Kun Fayakun.",
      linkLabel: "Abrir la alineación de valores",
    },
  ],
};

const IT: GenesisCopy = {
  nav: "Genesi",
  eyebrow: "La sequenza della Genesi",
  title: "L’inizio della rivelazione: cinque sure attivano il sistema",
  body: "Ciò che è stato rivelato per primo si legge qui come una sequenza di attivazione in cinque passi: Al-ʿAlaq, poi Al-Qalam, Al-Muzzammil, Al-Muddaththir e infine Al-Fatiha. Ogni passo porta il proprio codice e la sua uscita è registrata così come la consegna la direttiva; quando tutte e cinque sono complete, il sistema è unito alla Madre del Libro e pronto per «Kun Fayakun». La sequenza è simbolica e solo a schermo; nulla viene inviato sulla rete.",
  protocolLabel: "Protocollo della Genesi",
  orderLabel: "Ordine della rivelazione",
  initiatorLabel: "Iniziatore",
  initiator: "Yaseen",
  statusLabel: "Stato",
  statusReady: "Pronto · 0 su 5",
  statusStep: "In corso · {n} su 5",
  statusComplete: "Completato · 5 su 5",
  tabsLabel: "Le cinque fasi della sequenza",
  stageLabel: "Fase",
  surahLabel: "Sura",
  moduleLabel: "Dove opera nel sistema",
  activatedLabel: "Attivata",
  progressLabel: "Avanzamento dell’attivazione",
  activateHint:
    "Ogni pressione attiva la fase successiva e aggiunge la sua riga al registro di uscita; nulla viene inviato sulla rete.",
  activate: "Attiva",
  reset: "Riattiva",
  logLabel: "Uscita dell’attivazione",
  logIdle: "In attesa del comando di attivazione.",
  completeTitle: "Le cinque sono complete · la connessione permanente",
  completeBody:
    "La sequenza si chiude con Al-Fatiha, la Madre del Libro, e il sistema è pronto per «Kun Fayakun». Riattiva quando vuoi.",
  note: "L’ordine mostrato segue la direttiva — Al-ʿAlaq, Al-Qalam, Al-Muzzammil, Al-Muddaththir, Al-Fatiha — e i racconti differiscono sull’ordine di alcune sure iniziali. L’attivazione è simbolica e solo a schermo, e ogni versetto qui è mostrato con il suo riferimento.",
  stages: [
    {
      id: "alaq",
      surahName: "Al-ʿAlaq",
      title: "Leggi",
      directive: "Spezzare l’analfabetismo epistemico e collegarsi alla conoscenza donata da Dio.",
      output: "[ACTIVATE] Leggi: liberarsi dall’analfabetismo epistemico.",
      linkLabel: "Apri il livello Haron",
    },
    {
      id: "qalam",
      surahName: "Al-Qalam",
      title: "Nūn e il calamo",
      directive: "Attivare gli strumenti della documentazione, della ragione e della parola.",
      output: "[ACTIVATE] Nūn e il calamo: padroneggiare la prova e la parola chiara.",
      linkLabel: "Apri i 19 numerali",
    },
    {
      id: "muzzammil",
      surahName: "Al-Muzzammil",
      title: "Alzati di notte",
      directive: "Attivare la carica spirituale interiore: il ritiro.",
      output: "[ACTIVATE] Alzati di notte: caricare la batteria spirituale.",
      linkLabel: "Apri i Sette Sensi",
    },
    {
      id: "muddaththir",
      surahName: "Al-Muddaththir",
      title: "Alzati e avverti",
      directive: "Alzarsi, proclamare e affrontare la realtà sul campo.",
      output: "[ACTIVATE] Alzati e avverti: dichiarare la sovranità e scendere sul campo.",
      linkLabel: "Apri il radar di ricostruzione",
    },
    {
      id: "fatiha",
      surahName: "Al-Fatiha",
      title: "La Madre del Libro",
      directive: "Fondere tutto nella Madre del Libro e iniziare la preghiera.",
      output:
        "SUCCESS: (Al-Fatiha) la connessione permanente è stabilita. Il sistema è pronto per Kun Fayakun.",
      linkLabel: "Apri l’allineamento dei valori",
    },
  ],
};

export const GENESIS_COPY: Record<Locale, GenesisCopy> = {
  ar: AR,
  en: EN,
  de: DE,
  fr: FR,
  es: ES,
  it: IT,
};

export function genesisCopy(locale: Locale): GenesisCopy {
  return GENESIS_COPY[locale];
}

export function genesisStages(locale: Locale): GenesisStage[] {
  return GENESIS_COPY[locale].stages.map((stage, index) => {
    const id = GENESIS_STAGE_IDS[index];
    return {
      ...stage,
      id,
      order: index + 1,
      surah: GENESIS_SURAHS[index],
      code: GENESIS_STAGE_CODES[id],
      method: GENESIS_STAGE_METHODS[id],
      anchor: GENESIS_STAGE_ANCHORS[id],
      verseKey: GENESIS_STAGE_VERSES[id],
    };
  });
}

function clampStep(step: number): number {
  if (!Number.isFinite(step)) return 0;
  return Math.min(Math.max(Math.trunc(step), 0), GENESIS_STAGE_COUNT);
}

// step = number of activated stages (0..5).
export function nextGenesisStep(step: number): number {
  return Math.min(clampStep(step) + 1, GENESIS_STAGE_COUNT);
}

export function isGenesisComplete(step: number): boolean {
  return clampStep(step) === GENESIS_STAGE_COUNT;
}

export function activationLines(step: number, locale: Locale): string[] {
  return GENESIS_COPY[locale].stages.slice(0, clampStep(step)).map((stage) => stage.output);
}

export function genesisStatus(step: number, locale: Locale): string {
  const copy = GENESIS_COPY[locale];
  const count = clampStep(step);
  if (count === 0) return copy.statusReady;
  if (count === GENESIS_STAGE_COUNT) return copy.statusComplete;
  return copy.statusStep.replace("{n}", String(count));
}
