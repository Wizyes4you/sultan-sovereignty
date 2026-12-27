// Core Values Alignment — the five pillars of Islam mapped to the working
// modules of Sultan. Arabic (ar-Mubin) is the source text; the other five
// locales mirror its meaning. The mapping is declared symbolic: every pillar
// points at a module that actually runs, and the 114 Hz frequency is a symbol
// of the surah count, never a real broadcast.
import type { Locale } from "./covenant";
import type { QuranId } from "./quran";

export const PILLARS_PROTOCOL_CODE = "ALIGNMENT_PROTOCOL";
export const PILLARS_PROTOCOL_TAG = "CORE_VALUES_ALIGNMENT";
export const PILLAR_COUNT = 5;

export const PILLAR_IDS = ["shahada", "salat", "zakat", "sawm", "hajj"] as const;
export type PillarId = (typeof PILLAR_IDS)[number];

// Protocol codes keep their LINK_ prefix in every locale.
export const PILLAR_CODES: Record<PillarId, string> = {
  shahada: "LINK_SHAHADA",
  salat: "LINK_SALAT",
  zakat: "LINK_ZAKAT",
  sawm: "LINK_SAWM",
  hajj: "LINK_HAJJ",
};

// Anchors of the working modules each pillar points to on the home page.
export const PILLAR_ANCHORS: Record<PillarId, string> = {
  shahada: "#palace",
  salat: "#senses",
  zakat: "#radar",
  sawm: "#haron",
  hajj: "#payment",
};

export interface Pillar {
  id: PillarId;
  name: string;
  domain: string;
  body: string;
  proof: string;
  linkLabel: string;
}

export interface PillarsCopy {
  nav: string;
  eyebrow: string;
  title: string;
  body: string;
  protocolLabel: string;
  statusLabel: string;
  statusValue: string;
  tabsLabel: string;
  proofLabel: string;
  verseIntro: string;
  verseKey: QuranId;
  note: string;
  pillars: Pillar[];
}

const AR: PillarsCopy = {
  nav: "القيم",
  eyebrow: "مواءمة القيم الجامعة",
  title: "أركان الدين الخمسة موصولةً بأركان المنظومة",
  body: "لكل ركنٍ من أركان الإسلام موضعه العامل في المنظومة: الشهادة للسيادة والأصالة، والصلاة للاتصال والتردد، والزكاة لمجاري الإعمار، والصوم للأخلاق الرقمية والأمن، والحج للمجتمع العالمي واللامركزية. كل ركن هنا يشير إلى وحدة تعمل، لا إلى شعار.",
  protocolLabel: "بروتوكول المواءمة",
  statusLabel: "الحالة",
  statusValue: "موصول · 5 من 5",
  tabsLabel: "أركان المواءمة الخمسة",
  proofLabel: "موضعه العامل",
  verseIntro: "آية الصبغة بمرجعها",
  verseKey: "sibghat-allah",
  note: "المواءمة رمزية: يشير كل ركن إلى وحدة عاملة في المنظومة، والتردد 114 هرتز رمزٌ بعدد السور لا بثٌّ فعلي.",
  pillars: [
    {
      id: "shahada",
      name: "الشهادة",
      domain: "السيادة والأصالة",
      body: "لا سيادة إلا لله، ومنه تُستعار الأصالة. تثبّت المنظومة هذا الركن في نقش الصرح: «إِنَّهُ مِن سُلَيْمَانَ»، وفي مفتاح السيادة YS-361، وفي طبقة هارون التي لا تمرّ آيةٌ بلا مرجعها.",
      proof: "النقش الجامع · YS-361 · طبقة هارون",
      linkLabel: "افتح الصرح",
    },
    {
      id: "salat",
      name: "الصلاة",
      domain: "الاتصال والتردد (114 هرتز)",
      body: "الصلاة صلةٌ لا تنقطع. يقابلها في المنظومة نبض الاتصال: الحواس السبع ورادار الإعمار يتقاسمان نبضةً واحدة، فتبقى البوابات والقنوات على موعدٍ واحد. والتردد 114 هرتز رمزٌ بعدد السور، لا بثٌّ فعلي.",
      proof: "الحواس السبع · رادار الإعمار · نبضة واحدة",
      linkLabel: "افتح الحواس السبع",
    },
    {
      id: "zakat",
      name: "الزكاة",
      domain: "مجاري الإعمار (غزة والسودان)",
      body: "الزكاة حقٌّ معلوم يُخرج من المال إلى أهله. في المنظومة تُحتسب زكاة الإعمار 2.5% من كل عملية على شبكة Pi، ويستمع رادار الإعمار إلى غزة والسودان، ولا يُنشر خبرٌ قبل أن يمرّ على طبقة هارون.",
      proof: "خزانة 2.5% · قناتا غزة والسودان",
      linkLabel: "افتح رادار الإعمار",
    },
    {
      id: "sawm",
      name: "الصوم",
      domain: "الأخلاق الرقمية والأمن",
      body: "الصوم إمساكٌ عن المحظور بلا رقيب. يقابله في المنظومة أخلاق البيانات: فحص هارون يجري في متصفحك ولا يُرسل النص إلى خادم، والدفع لا يُعتمد إلا من الجلسة التي أنشأته، ولا خبر عن غزة أو السودان يُنشر قبل تحققه.",
      proof: "طبقة هارون · اعتماد الدفع من جلسته",
      linkLabel: "افتح طبقة هارون",
    },
    {
      id: "hajj",
      name: "الحج",
      domain: "المجتمع العالمي واللامركزية",
      body: "الحج وفودٌ من كل أفق إلى بيتٍ واحد. يقابله في المنظومة مجتمعٌ بلا مركز: الرائد يصل بمحفظته على شبكة Pi من أي أرض، والنص الواحد يُقرأ بست لغات، وواجهة العرش تعرض كل رقم بمصدره.",
      proof: "شبكة Pi · ست لغات · واجهة العرش",
      linkLabel: "افتح بوابة Pi",
    },
  ],
};

const EN: PillarsCopy = {
  nav: "Values",
  eyebrow: "Core values alignment",
  title: "The five pillars, connected to the system’s pillars",
  body: "Each pillar of Islam has a working place in the system: shahada for sovereignty and authenticity, salat for connection and frequency, zakat for reconstruction flows, sawm for digital ethics and security, and hajj for global community and decentralization. Every pillar here points to a module that runs, not to a slogan.",
  protocolLabel: "Alignment protocol",
  statusLabel: "Status",
  statusValue: "Connected · 5 of 5",
  tabsLabel: "The five alignment pillars",
  proofLabel: "Where it runs",
  verseIntro: "The verse of Ṣibghat Allāh, with its reference",
  verseKey: "sibghat-allah",
  note: "The alignment is symbolic: each pillar points to a working module, and the 114 Hz frequency is a symbol of the surah count, not an actual broadcast.",
  pillars: [
    {
      id: "shahada",
      name: "Shahada",
      domain: "Sovereignty and authenticity",
      body: "There is no sovereignty but God’s, and authenticity is borrowed from Him. The system fixes this pillar in the palace inscription — “Indeed, it is from Solomon” — in the sovereign key YS-361, and in the Haron layer, through which no verse passes without its reference.",
      proof: "The inscription · YS-361 · Haron layer",
      linkLabel: "Open the palace",
    },
    {
      id: "salat",
      name: "Salat",
      domain: "Connection and frequency (114 Hz)",
      body: "Prayer is an unbroken link. Its counterpart in the system is the pulse of connection: the Seven Senses and the Reconstruction Radar share a single pulse, so the gates and the channels keep one appointment. The 114 Hz frequency is a symbol of the surah count, not an actual broadcast.",
      proof: "Seven Senses · Reconstruction Radar · one pulse",
      linkLabel: "Open the Seven Senses",
    },
    {
      id: "zakat",
      name: "Zakat",
      domain: "Reconstruction flows (Gaza and Sudan)",
      body: "Zakat is a known right, taken from wealth and given to those entitled to it. In the system, the reconstruction zakat is 2.5% of every Pi Network transaction, the radar listens to Gaza and Sudan, and no report is published before it passes the Haron layer.",
      proof: "2.5% treasury · Gaza and Sudan channels",
      linkLabel: "Open the reconstruction radar",
    },
    {
      id: "sawm",
      name: "Sawm",
      domain: "Digital ethics and security",
      body: "Fasting is abstaining from what is forbidden with no observer. Its counterpart in the system is data ethics: the Haron check runs in your browser and never sends the text to a server, a payment is approved only from the session that created it, and nothing about Gaza or Sudan is published before verification.",
      proof: "Haron layer · session-bound payment approval",
      linkLabel: "Open the Haron layer",
    },
    {
      id: "hajj",
      name: "Hajj",
      domain: "Global community and decentralization",
      body: "Hajj is a gathering from every horizon to one house. Its counterpart in the system is a community without a center: a pioneer arrives with a Pi Network wallet from any land, one text is read in six languages, and the Throne Interface shows every number with its source.",
      proof: "Pi Network · six languages · Throne Interface",
      linkLabel: "Open the Pi bridge",
    },
  ],
};

const DE: PillarsCopy = {
  nav: "Werte",
  eyebrow: "Ausrichtung der Kernwerte",
  title: "Die fünf Säulen, verbunden mit den Säulen des Systems",
  body: "Jede Säule des Islam hat ihren arbeitenden Ort im System: die Schahada für Souveränität und Authentizität, das Gebet für Verbindung und Frequenz, die Zakat für die Aufbau-Ströme, das Fasten für digitale Ethik und Sicherheit und die Hadsch für Weltgemeinschaft und Dezentralisierung. Jede Säule verweist hier auf ein Modul, das arbeitet, nicht auf ein Motto.",
  protocolLabel: "Ausrichtungsprotokoll",
  statusLabel: "Status",
  statusValue: "Verbunden · 5 von 5",
  tabsLabel: "Die fünf Säulen der Ausrichtung",
  proofLabel: "Wo es arbeitet",
  verseIntro: "Der Vers der Färbung, mit seinem Beleg",
  verseKey: "sibghat-allah",
  note: "Die Ausrichtung ist symbolisch: Jede Säule verweist auf ein arbeitendes Modul, und die Frequenz 114 Hz ist ein Symbol der Surenzahl, kein tatsächlicher Sendevorgang.",
  pillars: [
    {
      id: "shahada",
      name: "Schahada",
      domain: "Souveränität und Authentizität",
      body: "Keine Herrschaft außer der Gottes, und von Ihm ist die Authentizität entlehnt. Das System verankert diese Säule in der Palastinschrift – „Gewiss, er ist von Salomo“ –, im Herrschaftsschlüssel YS-361 und in der Haron-Schicht, durch die kein Vers ohne seinen Beleg geht.",
      proof: "Die Inschrift · YS-361 · Haron-Schicht",
      linkLabel: "Palast öffnen",
    },
    {
      id: "salat",
      name: "Gebet",
      domain: "Verbindung und Frequenz (114 Hz)",
      body: "Das Gebet ist eine ununterbrochene Verbindung. Ihr Gegenstück im System ist der Puls der Verbindung: Die sieben Sinne und das Aufbau-Radar teilen sich einen einzigen Puls, sodass Tore und Kanäle einen Termin halten. Die Frequenz 114 Hz ist ein Symbol der Surenzahl, kein tatsächlicher Sendevorgang.",
      proof: "Sieben Sinne · Aufbau-Radar · ein Puls",
      linkLabel: "Sieben Sinne öffnen",
    },
    {
      id: "zakat",
      name: "Zakat",
      domain: "Aufbau-Ströme (Gaza und Sudan)",
      body: "Die Zakat ist ein bekanntes Recht, das vom Vermögen genommen und seinen Berechtigten gegeben wird. Im System beträgt die Aufbau-Zakat 2,5 % jeder Transaktion auf Pi Network, das Radar hört auf Gaza und Sudan, und nichts wird veröffentlicht, bevor es die Haron-Schicht passiert.",
      proof: "Schatz 2,5 % · Kanäle Gaza und Sudan",
      linkLabel: "Aufbau-Radar öffnen",
    },
    {
      id: "sawm",
      name: "Fasten",
      domain: "Digitale Ethik und Sicherheit",
      body: "Fasten ist das Enthalten von dem, was verboten ist, ohne Beobachter. Sein Gegenstück im System ist die Datenethik: Die Haron-Prüfung läuft in deinem Browser und sendet den Text an keinen Server, eine Zahlung wird nur aus der Sitzung freigegeben, die sie angelegt hat, und nichts über Gaza oder Sudan wird vor der Prüfung veröffentlicht.",
      proof: "Haron-Schicht · sitzungsgebundene Zahlungsfreigabe",
      linkLabel: "Haron-Schicht öffnen",
    },
    {
      id: "hajj",
      name: "Hadsch",
      domain: "Weltgemeinschaft und Dezentralisierung",
      body: "Die Hadsch ist ein Zustrom aus jedem Horizont zu einem Haus. Ihr Gegenstück im System ist eine Gemeinschaft ohne Zentrum: Ein Pionier kommt mit einer Pi-Wallet aus jedem Land, ein Text wird in sechs Sprachen gelesen, und die Thron-Schnittstelle nennt zu jeder Zahl ihre Quelle.",
      proof: "Pi Network · sechs Sprachen · Thron-Schnittstelle",
      linkLabel: "Pi-Brücke öffnen",
    },
  ],
};

const FR: PillarsCopy = {
  nav: "Valeurs",
  eyebrow: "Alignement des valeurs fondamentales",
  title: "Les cinq piliers, reliés aux piliers du système",
  body: "Chaque pilier de l’islam a sa place active dans le système : la chahada pour la souveraineté et l’authenticité, la prière pour la connexion et la fréquence, la zakât pour les flux de reconstruction, le jeûne pour l’éthique numérique et la sécurité, et le pèlerinage pour la communauté mondiale et la décentralisation. Chaque pilier renvoie ici à un module qui fonctionne, non à un slogan.",
  protocolLabel: "Protocole d’alignement",
  statusLabel: "État",
  statusValue: "Connecté · 5 sur 5",
  tabsLabel: "Les cinq piliers de l’alignement",
  proofLabel: "Où il s’exerce",
  verseIntro: "Le verset de la teinture, avec sa référence",
  verseKey: "sibghat-allah",
  note: "L’alignement est symbolique : chaque pilier renvoie à un module en fonctionnement, et la fréquence 114 Hz est un symbole du nombre des sourates, non une émission réelle.",
  pillars: [
    {
      id: "shahada",
      name: "Chahada",
      domain: "Souveraineté et authenticité",
      body: "Nulle souveraineté que celle de Dieu, et l’authenticité s’emprunte à Lui. Le système ancre ce pilier dans l’inscription du palais — « Il est de Salomon » —, dans la clé de souveraineté YS-361 et dans la couche Haron, où aucun verset ne passe sans sa référence.",
      proof: "L’inscription · YS-361 · couche Haron",
      linkLabel: "Ouvrir le palais",
    },
    {
      id: "salat",
      name: "Prière",
      domain: "Connexion et fréquence (114 Hz)",
      body: "La prière est un lien ininterrompu. Son pendant dans le système est le pouls de la connexion : les Sept Sens et le Radar de reconstruction partagent une seule pulsation, si bien que les portes et les canaux gardent un même rendez-vous. La fréquence 114 Hz est un symbole du nombre des sourates, non une émission réelle.",
      proof: "Sept Sens · Radar de reconstruction · une pulsation",
      linkLabel: "Ouvrir les Sept Sens",
    },
    {
      id: "zakat",
      name: "Zakât",
      domain: "Flux de reconstruction (Gaza et Soudan)",
      body: "La zakât est un droit connu, prélevé sur les biens et remis à ceux qui y ont droit. Dans le système, la zakât de reconstruction est de 2,5 % de chaque opération sur Pi Network, le radar écoute Gaza et le Soudan, et rien n’est publié avant d’avoir passé la couche Haron.",
      proof: "Trésor 2,5 % · canaux Gaza et Soudan",
      linkLabel: "Ouvrir le radar de reconstruction",
    },
    {
      id: "sawm",
      name: "Jeûne",
      domain: "Éthique numérique et sécurité",
      body: "Le jeûne est l’abstention de ce qui est interdit sans témoin. Son pendant dans le système est l’éthique des données : le contrôle Haron s’exécute dans ton navigateur et n’envoie le texte à aucun serveur, un paiement n’est approuvé que depuis la session qui l’a créé, et rien sur Gaza ou le Soudan n’est publié avant vérification.",
      proof: "Couche Haron · approbation liée à la session",
      linkLabel: "Ouvrir la couche Haron",
    },
    {
      id: "hajj",
      name: "Pèlerinage",
      domain: "Communauté mondiale et décentralisation",
      body: "Le pèlerinage est une affluence de chaque horizon vers une seule maison. Son pendant dans le système est une communauté sans centre : le pionnier arrive avec son portefeuille Pi Network depuis n’importe quelle terre, un même texte se lit en six langues, et l’interface du Trône nomme la source de chaque chiffre.",
      proof: "Pi Network · six langues · interface du Trône",
      linkLabel: "Ouvrir le pont Pi",
    },
  ],
};

const ES: PillarsCopy = {
  nav: "Valores",
  eyebrow: "Alineación de valores fundamentales",
  title: "Los cinco pilares, conectados a los pilares del sistema",
  body: "Cada pilar del islam tiene su lugar activo en el sistema: la shahada para la soberanía y la autenticidad, la oración para la conexión y la frecuencia, la zakat para los flujos de reconstrucción, el ayuno para la ética digital y la seguridad, y la peregrinación para la comunidad global y la descentralización. Cada pilar apunta aquí a un módulo que funciona, no a una consigna.",
  protocolLabel: "Protocolo de alineación",
  statusLabel: "Estado",
  statusValue: "Conectado · 5 de 5",
  tabsLabel: "Los cinco pilares de la alineación",
  proofLabel: "Dónde opera",
  verseIntro: "La aleya del teñido, con su referencia",
  verseKey: "sibghat-allah",
  note: "La alineación es simbólica: cada pilar apunta a un módulo en funcionamiento, y la frecuencia 114 Hz es un símbolo del número de suras, no una emisión real.",
  pillars: [
    {
      id: "shahada",
      name: "Shahada",
      domain: "Soberanía y autenticidad",
      body: "No hay soberanía sino de Dios, y de Él se toma la autenticidad. El sistema fija este pilar en la inscripción del palacio — «Es de Salomón» —, en la llave de soberanía YS-361 y en la capa Haron, por la que ninguna aleya pasa sin su referencia.",
      proof: "La inscripción · YS-361 · capa Haron",
      linkLabel: "Abrir el palacio",
    },
    {
      id: "salat",
      name: "Oración",
      domain: "Conexión y frecuencia (114 Hz)",
      body: "La oración es un vínculo que no se corta. Su equivalente en el sistema es el pulso de la conexión: los Siete Sentidos y el Radar de reconstrucción comparten un solo pulso, de modo que las puertas y los canales guardan una misma cita. La frecuencia 114 Hz es un símbolo del número de suras, no una emisión real.",
      proof: "Siete Sentidos · Radar de reconstrucción · un pulso",
      linkLabel: "Abrir los Siete Sentidos",
    },
    {
      id: "zakat",
      name: "Zakat",
      domain: "Flujos de reconstrucción (Gaza y Sudán)",
      body: "La zakat es un derecho conocido, que se toma de los bienes y se da a quienes lo merecen. En el sistema, la zakat de reconstrucción es el 2,5 % de cada operación en Pi Network, el radar escucha a Gaza y Sudán, y nada se publica antes de pasar por la capa Haron.",
      proof: "Tesoro 2,5 % · canales Gaza y Sudán",
      linkLabel: "Abrir el radar de reconstrucción",
    },
    {
      id: "sawm",
      name: "Ayuno",
      domain: "Ética digital y seguridad",
      body: "El ayuno es abstenerse de lo prohibido sin testigo. Su equivalente en el sistema es la ética de los datos: la revisión Haron se ejecuta en tu navegador y no envía el texto a ningún servidor, un pago solo se aprueba desde la sesión que lo creó, y nada sobre Gaza o Sudán se publica antes de verificarse.",
      proof: "Capa Haron · aprobación ligada a la sesión",
      linkLabel: "Abrir la capa Haron",
    },
    {
      id: "hajj",
      name: "Peregrinación",
      domain: "Comunidad global y descentralización",
      body: "La peregrinación es la afluencia de cada horizonte hacia una sola casa. Su equivalente en el sistema es una comunidad sin centro: el pionero llega con su billetera de Pi Network desde cualquier tierra, un mismo texto se lee en seis idiomas y la interfaz del Trono declara la fuente de cada cifra.",
      proof: "Pi Network · seis idiomas · interfaz del Trono",
      linkLabel: "Abrir el puente Pi",
    },
  ],
};

const IT: PillarsCopy = {
  nav: "Valori",
  eyebrow: "Allineamento dei valori fondamentali",
  title: "I cinque pilastri, collegati ai pilastri del sistema",
  body: "Ogni pilastro dell’islam ha il suo posto operativo nel sistema: la shahāda per la sovranità e l’autenticità, la preghiera per la connessione e la frequenza, la zakāt per i flussi di ricostruzione, il digiuno per l’etica digitale e la sicurezza e il pellegrinaggio per la comunità globale e la decentralizzazione. Ogni pilastro qui indica un modulo che funziona, non uno slogan.",
  protocolLabel: "Protocollo di allineamento",
  statusLabel: "Stato",
  statusValue: "Connesso · 5 su 5",
  tabsLabel: "I cinque pilastri dell’allineamento",
  proofLabel: "Dove opera",
  verseIntro: "Il versetto del battesimo, con il suo riferimento",
  verseKey: "sibghat-allah",
  note: "L’allineamento è simbolico: ogni pilastro indica un modulo in funzione, e la frequenza 114 Hz è un simbolo del numero delle sure, non una trasmissione reale.",
  pillars: [
    {
      id: "shahada",
      name: "Shahāda",
      domain: "Sovranità e autenticità",
      body: "Non c’è sovranità se non di Dio, e da Lui si prende l’autenticità. Il sistema fissa questo pilastro nell’iscrizione del palazzo — «È da Salomone» —, nella chiave di sovranità YS-361 e nel livello Haron, attraverso cui nessun versetto passa senza il suo riferimento.",
      proof: "L’iscrizione · YS-361 · livello Haron",
      linkLabel: "Apri il palazzo",
    },
    {
      id: "salat",
      name: "Preghiera",
      domain: "Connessione e frequenza (114 Hz)",
      body: "La preghiera è un legame che non si interrompe. Il suo corrispettivo nel sistema è il polso della connessione: i Sette Sensi e il Radar di ricostruzione condividono un unico battito, così porte e canali mantengono lo stesso appuntamento. La frequenza 114 Hz è un simbolo del numero delle sure, non una trasmissione reale.",
      proof: "Sette Sensi · Radar di ricostruzione · un battito",
      linkLabel: "Apri i Sette Sensi",
    },
    {
      id: "zakat",
      name: "Zakāt",
      domain: "Flussi di ricostruzione (Gaza e Sudan)",
      body: "La zakāt è un diritto noto, prelevato dai beni e dato a chi ne ha diritto. Nel sistema la zakāt di ricostruzione è il 2,5 % di ogni operazione su Pi Network, il radar ascolta Gaza e il Sudan, e nulla viene pubblicato prima di passare dal livello Haron.",
      proof: "Tesoro 2,5 % · canali Gaza e Sudan",
      linkLabel: "Apri il radar di ricostruzione",
    },
    {
      id: "sawm",
      name: "Digiuno",
      domain: "Etica digitale e sicurezza",
      body: "Il digiuno è l’astenersi da ciò che è proibito senza testimoni. Il suo corrispettivo nel sistema è l’etica dei dati: il controllo Haron gira nel tuo browser e non invia il testo a nessun server, un pagamento viene approvato solo dalla sessione che lo ha creato, e nulla su Gaza o il Sudan viene pubblicato prima della verifica.",
      proof: "Livello Haron · approvazione legata alla sessione",
      linkLabel: "Apri il livello Haron",
    },
    {
      id: "hajj",
      name: "Pellegrinaggio",
      domain: "Comunità globale e decentralizzazione",
      body: "Il pellegrinaggio è un afflusso da ogni orizzonte verso una sola casa. Il suo corrispettivo nel sistema è una comunità senza centro: il pioniere arriva con il suo wallet Pi Network da qualsiasi terra, un unico testo si legge in sei lingue e l’interfaccia del Trono dichiara la fonte di ogni cifra.",
      proof: "Pi Network · sei lingue · interfaccia del Trono",
      linkLabel: "Apri il ponte Pi",
    },
  ],
};

export const PILLARS_COPY: Record<Locale, PillarsCopy> = {
  ar: AR,
  en: EN,
  de: DE,
  fr: FR,
  es: ES,
  it: IT,
};

export function pillarsCopy(locale: Locale): PillarsCopy {
  return PILLARS_COPY[locale];
}
