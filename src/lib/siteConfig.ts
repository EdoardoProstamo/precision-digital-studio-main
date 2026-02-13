export const SITE_CONFIG = {
  name: "Studio M.T. Mingardi Claudia Srl",
  shortName: "Studio M.T.",
  category: "Studio Commercialisti",
  address: "Via Padova, 1 – CAP DA INSERIRE Brescia (BS), Italia",
  phone: "+39 030 354 3852",
  phoneDisplay: "030 354 3852",
  email: "sonia@studiomt.it",
  piva: "DA INSERIRE",
  orari: "DA INSERIRE",
  googleReviewsUrl: "https://www.google.com/search?sca_esv=109ab09de071e349&sxsrf=ANbL-n5DVAiDC8BuwsdfgrOCX7j3cVWEqg:1770993077019&q=studio+m+t+mingardi+claudia+brescia+recensioni&si=AL3DRZHrmvnFAVQPOO2Bzhf8AX9KZZ6raUI_dT7DG_z0kV2_x3FITpBDPs2uIcxye6TPuV2BLo_ctyCHIKPFT_spFQmpAJ_yP8HNvb6pES84-0UTC3wcKqA%3D&uds=ALYpb_m8skaTDrlEvFWy0Ttg_60FugnxYRPdJcpHqhzdyPPIqy-jBQgSnSwaTyw8K7UkNWV3scv538Ht6ien_jk4dohc68bBZ5TSNfBDbiHbssInnvcIzSQBGLEEOaaC1HdehF6njaJ2M2uhDIPUNn1EK9sRieTHvA&sa=X&ved=2ahUKEwj6n4Wq19aSAxUynf0HHaSrJoEQ3PALegQILxAF&biw=1528&bih=732&dpr=1.25",
  googleMapsUrl: "https://www.google.com/maps/place/Studio+M.T.+Mingardi+Claudia+Srl/@45.52713,10.1902135,17z/data=!3m1!4b1!4m6!3m5!1s0x4781767e3022aaa9:0x8736a51a2bc38219!8m2!3d45.5271301!4d10.1950844!16s%2Fg%2F1v1tlyr7?entry=ttu&g_ep=EgoyMDI2MDIxMC4wIKXMDSoASAFQAw%3D%3D",
};

export const SITE_THEME = {
  palette: "Premium Teal Vibrant",
  heroStyle: "Hero con card sovrapposta",
  servicesPresentation: "Layout a sezioni alternate",
  graphicElements: "Pattern geometrici leggeri",
  gradients: "Solo su CTA",
  homepageOrder: "Hero → Servizi → Punti di forza → Recensioni → FAQ → Contatti",
  motionStyle: "React micro-interactions premium",
};

export const SERVICES = [
  {
    id: "consulenza-fiscale",
    title: "Consulenza Fiscale",
    description: "Assistenza personalizzata per la pianificazione fiscale, ottimizzazione del carico tributario e gestione degli adempimenti fiscali con competenza e precisione.",
    imageKey: "fiscal" as const,
  },
  {
    id: "contabilita",
    title: "Contabilità",
    description: "Gestione contabile completa per imprese e professionisti: dalla contabilità ordinaria alla semplificata, con reportistica puntuale e aggiornata.",
    imageKey: "contabilita" as const,
  },
  {
    id: "bilanci",
    title: "Bilanci",
    description: "Redazione di bilanci d'esercizio, bilanci consolidati e analisi di bilancio per fornire una visione chiara e trasparente della situazione patrimoniale.",
    imageKey: "bilanci" as const,
  },
  {
    id: "dichiarazioni-fiscali",
    title: "Dichiarazioni Fiscali",
    description: "Compilazione e presentazione di tutte le dichiarazioni fiscali: modello Redditi, IVA, 770, IRAP e dichiarazioni dei sostituti d'imposta.",
    imageKey: "dichiarazioni" as const,
  },
  {
    id: "consulenza-aziendale",
    title: "Consulenza Aziendale",
    description: "Supporto strategico per le decisioni aziendali: business plan, operazioni straordinarie, ristrutturazioni e assistenza nelle fasi di crescita dell'impresa.",
    imageKey: "consulenza" as const,
  },
];

export const FAQ_ITEMS = [
  {
    question: "Quali servizi offre lo Studio M.T. Mingardi Claudia?",
    answer: "Il nostro studio offre consulenza fiscale, contabilità, redazione bilanci, dichiarazioni fiscali e consulenza aziendale. Ogni servizio è personalizzato sulle esigenze specifiche del cliente.",
  },
  {
    question: "Come posso fissare un appuntamento?",
    answer: "Può contattarci telefonicamente al numero 030 354 3852 o inviare un'email a sonia@studiomt.it. Saremo lieti di fissare un incontro presso il nostro studio a Brescia.",
  },
  {
    question: "Lo studio assiste sia privati che aziende?",
    answer: "Sì, offriamo assistenza completa sia a privati, professionisti e liberi professionisti, sia a società di ogni dimensione, dalle start-up alle imprese strutturate.",
  },
  {
    question: "Quali sono i vantaggi di affidarsi a uno studio professionale?",
    answer: "Uno studio professionale garantisce competenza specialistica, aggiornamento costante sulle normative, rispetto delle scadenze e una visione strategica per la crescita della vostra attività.",
  },
];
