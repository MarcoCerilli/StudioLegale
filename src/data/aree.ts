export type AreaIconKey =
  | "infortunistica"
  | "civile"
  | "famiglia"
  | "penale"
  | "risarcimento"
  | "crediti"
  | "tributario"
  | "amministrativo"
  | "condominio"
  | "societario"
  | "immigrazione";

export interface AreaFaq {
  q: string;
  a: string;
}

export interface AreaApproccio {
  titolo: string;
  descrizione: string;
}

export interface AreaLegale {
  slug: string;
  customHref?: string;
  featured?: boolean;
  iconKey: AreaIconKey;
  title: string;
  heroImage?: string;
  tag?: string;
  secondary?: boolean;
  shortDesc: string;
  focus: string;
  punti: string[];
  seoTitle: string;
  seoDescription: string;
  keywords: string;
  h1: string;
  serviceType: string;
  intro: [string, string];
  approccio: AreaApproccio[];
  ufficiGiudiziari: string[];
  faqs: [AreaFaq, AreaFaq, AreaFaq];
  chatPrompt: string;
}

export const areeLegali: AreaLegale[] = [
  {
    slug: "infortunistica-stradale-terracina",
    customHref: "/infortunistica-stradale-terracina/",
    featured: true,
    iconKey: "infortunistica",
    title: "Infortunistica Stradale",
    tag: "Assistenza Gratuita",
    shortDesc:
      "Assistenza legale gratuita: nessun anticipo, pagamento in percentuale solo a risultato ottenuto, medico legale in sede, tutela civile e penale per sinistri stradali con solo danni a cose e/o lesioni lievi, gravi e mortali.",
    focus:
      "Assistenza legale gratuita a risultato, medico legale in sede e difesa civile e penale.",
    punti: [
      "Solo assistenza legale gratuita: pagamento in percentuale al risultato ottenuto",
      "Sinistri stradali lievi, gravi e mortali",
      "Medico legale in sede a Terracina (Via Palermo 16)",
      "Tutela civile (danni materiali e fisici) e penale (sequestro mezzo, lesioni, patente)",
    ],
    seoTitle:
      "Infortunistica Stradale Terracina | Assistenza Legale Gratuita",
    seoDescription:
      "Incidente stradale a Terracina, Sabaudia, San Felice Circeo, Pontinia o Fondi? Assistenza legale gratuita a risultato, medico legale in sede, civile e penale.",
    keywords:
      "infortunistica stradale terracina, assistenza legale gratuita incidente stradale terracina, avvocato incidenti stradali terracina, medico legale in sede terracina",
    h1: "Infortunistica Stradale a Terracina: Assistenza Legale Gratuita",
    serviceType:
      "Infortunistica Stradale, Risarcimento Danni Civile e Difesa Penale Stradale",
    intro: [
      "Assistenza legale gratuita per sinistri stradali a Terracina e zone limitrofe con pagamento in percentuale al risultato e medico legale in sede.",
      "Tutela completa sia in ambito civile (risarcimento danni materiali e fisici) sia in ambito penale (sequestro mezzo, lesioni, sospensione patente).",
    ],
    approccio: [
      {
        titolo: "Assistenza legale gratuita a risultato",
        descrizione:
          "Nessun anticipo spese: pagamento esclusivamente in percentuale al risarcimento ottenuto.",
      },
      {
        titolo: "Medico legale in sede",
        descrizione:
          "Valutazione medico-legale diretta presso lo Studio di Terracina in Via Palermo 16.",
      },
      {
        titolo: "Tutela civile e penale",
        descrizione:
          "Gestione integrata del risarcimento danni e dei profili penali come sequestro mezzo, lesioni e patente.",
      },
    ],
    ufficiGiudiziari: [
      "Giudice di Pace di Terracina",
      "Tribunale Ordinario di Latina",
      "Procura della Repubblica di Latina",
      "Corte d'Appello di Roma",
    ],
    faqs: [
      {
        q: "L'assistenza legale per un incidente stradale a Terracina è gratuita?",
        a: "Sì, senza anticipo spese e con pagamento in percentuale al risultato ottenuto.",
      },
      {
        q: "Avete un medico legale in sede?",
        a: "Sì, il medico legale riceve direttamente in sede a Terracina in Via Palermo 16.",
      },
      {
        q: "Seguite sia l'ambito civile che penale?",
        a: "Sì, sia il risarcimento danni materiali e fisici sia sequestro del mezzo, lesioni e sospensione patente.",
      },
    ],
    chatPrompt:
      "Salve Avvocato Fusco, vorrei richiedere assistenza legale gratuita per un incidente stradale a Terracina.",
  },
  {
    slug: "diritto-civile",
    iconKey: "civile",
    title: "Diritto Civile",
    heroImage: "/images/aree/area-diritto-civile.webp",
    shortDesc:
      "Consulenza e contenzioso civile: contratti, proprietà, diritti reali, locazioni, sfratti, successioni ed eredità.",
    focus: "Contrattualistica, proprietà, locazioni e successioni a Terracina.",
    punti: [
      "Redazione e revisione di contratti civili e preliminari",
      "Locazioni abitative e commerciali, sfratti per morosità o finita locazione",
      "Successioni, divisioni ereditarie, testamenti e donazioni",
      "Tutela della proprietà, usucapione, confini e diritti reali",
    ],
    seoTitle: "Avvocato Civilista Terracina | Diritto Civile — Avv. Anna Fusco",
    seoDescription:
      "Avvocato civilista a Terracina: contratti, proprietà, locazioni, sfratti e successioni. Studio Legale Avv. Anna Fusco (Via Palermo 16) nel Foro di Latina.",
    keywords:
      "avvocato civilista terracina, diritto civile terracina, successioni eredità terracina, sfratti locazioni terracina, contratti immobiliari terracina, studio legale anna fusco",
    h1: "Avvocato Civilista a Terracina",
    serviceType: "Diritto Civile, Contratti, Locazioni e Successioni",
    intro: [
      "Lo Studio Legale dell'Avv. Anna Fusco, con sede a Terracina in Via Palermo 16, offre assistenza giudiziale e stragiudiziale in diritto civile per privati, proprietari e professionisti di Terracina e dei comuni limitrofi (Sabaudia, San Felice Circeo, Pontinia, Fondi e Latina).",
      "Dalla tutela preventiva nella stesura dei contratti fino alla mediazione civile e al contenzioso davanti al Giudice di Pace di Terracina, al Tribunale di Latina e alla Corte d'Appello di Roma, garantiamo rigore tecnico e chiarezza sulle reali prospettive di successo.",
    ],
    approccio: [
      {
        titolo: "Prevenzione contrattuale e tutela immobiliare",
        descrizione:
          "Verifica accurata di preliminari di compravendita, contratti di locazione e accordi patrimoniali per prevenire contenziosi futuri.",
      },
      {
        titolo: "Mediazione e definizione stragiudiziale",
        descrizione:
          "Gestione mirata di diffide, mediazioni obbligatorie e transazioni per risolvere le controversie in tempi certi e con costi contenuti.",
      },
      {
        titolo: "Patrocinio civile in ogni grado",
        descrizione:
          "Difesa rigorosa in cause di successione, divisione ereditaria, sfratti, diritti reali e inadempimenti contrattuali presso i fori competenti.",
      },
    ],
    ufficiGiudiziari: [
      "Giudice di Pace di Terracina",
      "Tribunale Ordinario di Latina",
      "Organismi di Mediazione Civile",
      "Corte d'Appello di Roma",
    ],
    faqs: [
      {
        q: "Quando conviene rivolgersi a un avvocato civilista prima di firmare un contratto?",
        a: "Sempre, soprattutto per preliminari immobiliari, locazioni commerciali o accordi economici rilevanti: una verifica preventiva evita clausole squilibrate e lunghi contenziosi successivi.",
      },
      {
        q: "Lo Studio segue pratiche di sfratto e contenzioso sulle locazioni a Terracina?",
        a: "Sì. Gestiamo intimazioni di sfratto per morosità o finita locazione, recupero canoni non pagati e procedimenti di rilascio dell'immobile presso il Tribunale di Latina.",
      },
      {
        q: "Assistete anche nelle divisioni ereditarie e impugnazioni di testamenti?",
        a: "Sì. Offriamo assistenza completa in materia di successioni, accettazioni con beneficio d'inventario, lesioni di legittima e accordi di divisione tra coeredi.",
      },
    ],
    chatPrompt:
      "Salve Avvocato Fusco, vorrei richiedere una consulenza di Diritto Civile a Terracina.",
  },
  {
    slug: "diritto-di-famiglia",
    iconKey: "famiglia",
    title: "Diritto di Famiglia",
    heroImage: "/images/aree/area-diritto-di-famiglia.webp",
    shortDesc:
      "Assistenza sensibile e riservata per separazioni e divorzi consensuali o giudiziali, affidamento dei minori, assegno di mantenimento e amministrazione di sostegno.",
    focus: "Separazioni, divorzi e tutela dei minori nel Foro di Latina.",
    punti: [
      "Separazioni e divorzi consensuali tramite negoziazione assistita o ricorso congiunto",
      "Separazioni e divorzi giudiziali con tutela patrimoniale e personale",
      "Affidamento dei minori, collocamento e regolamentazione del mantenimento",
      "Modifica delle condizioni di separazione/divorzio e amministrazione di sostegno",
    ],
    seoTitle: "Avvocato Divorzista e Famiglia Terracina | Avv. Anna Fusco",
    seoDescription:
      "Avvocato divorzista e diritto di famiglia a Terracina: separazioni, divorzi, affidamento minori e mantenimento. Studio Legale Avv. Anna Fusco, Via Palermo 16.",
    keywords:
      "avvocato divorzista terracina, diritto di famiglia terracina, separazione consensuale terracina, divorzio terracina, affidamento minori latina, mantenimento figli terracina",
    h1: "Avvocato Divorzista e Diritto di Famiglia a Terracina",
    serviceType: "Diritto di Famiglia, Separazioni, Divorzi e Tutela Minori",
    intro: [
      "Le vicende familiari richiedono equilibrio, riservatezza e competenza giuridica aggiornata. Lo Studio Legale dell'Avv. Anna Fusco, con sede a Terracina in Via Palermo 16, accompagna coniugi, genitori e famiglie di Terracina, Sabaudia, San Felice Circeo, Pontinia e Fondi nella gestione di separazioni, divorzi e tutela dei figli.",
      "Privilegiamo percorsi consensuali rapidi tramite negoziazione assistita quando esiste spazio per un accordo equilibrato, e garantiamo una difesa determinata davanti al Tribunale di Latina e al Tribunale per i Minorenni di Roma nei procedimenti contenziosi.",
    ],
    approccio: [
      {
        titolo: "Accordi consensuali rapidi e sostenibili",
        descrizione:
          "Negoziazione assistita e ricorsi congiunti per definire separazioni e divorzi in tempi brevi, proteggendo i figli dal conflitto.",
      },
      {
        titolo: "Tutela dei minori e dell'equilibrio economico",
        descrizione:
          "Analisi rigorosa di tempi di permanenza, spese ordinarie e straordinarie, assegno di mantenimento e assegnazione della casa familiare.",
      },
      {
        titolo: "Revisione condizioni e tutele personali",
        descrizione:
          "Assistenza in caso di mutamento delle condizioni economiche, inadempimento degli obblighi familiari e istanze di amministrazione di sostegno.",
      },
    ],
    ufficiGiudiziari: [
      "Tribunale Ordinario di Latina (Sezione Famiglia)",
      "Tribunale per i Minorenni di Roma",
      "Corte d'Appello di Roma",
      "Negoziazione Assistita presso lo Studio di Terracina",
    ],
    faqs: [
      {
        q: "Quanto tempo richiede una separazione consensuale seguita a Terracina?",
        a: "Con l'accordo di entrambi i coniugi, la procedura tramite negoziazione assistita o ricorso congiunto presso il Tribunale di Latina consente generalmente di definire la separazione in poche settimane o pochi mesi.",
      },
      {
        q: "È possibile chiedere separazione e divorzio in un unico atto?",
        a: "Sì. Con la riforma Cartabia è possibile cumulare la domanda di separazione e quella di divorzio nello stesso procedimento giudiziale, riducendo tempi e passaggi processuali.",
      },
      {
        q: "Come viene determinato l'assegno di mantenimento per i figli?",
        a: "Si valutano le esigenze attuali del figlio, i tempi di permanenza presso ciascun genitore e le risorse economiche complessive di entrambi, sulla base della documentazione reddituale e patrimoniale.",
      },
    ],
    chatPrompt:
      "Salve Avvocato Fusco, vorrei una consulenza riservata di Diritto di Famiglia a Terracina.",
  },
  {
    slug: "diritto-penale",
    iconKey: "penale",
    title: "Diritto Penale",
    heroImage: "/images/aree/area-diritto-penale.webp",
    shortDesc:
      "Difesa tecnica rigorosa in ogni grado del giudizio dinanzi al Tribunale di Latina, alla Corte d'Appello di Roma e agli uffici giudiziari del Lazio, a tutela di indagati e persone offese.",
    focus: "Difesa processuale e indagini difensive dinanzi a Tribunale e Procura.",
    punti: [
      "Reati contro la persona, la famiglia e il patrimonio",
      "Assistenza fin dalla fase delle indagini preliminari",
      "Costituzione di parte civile per risarcimento",
      "Difesa nei procedimenti penali a Latina e Roma",
    ],
    seoTitle:
      "Avvocato Penalista Terracina | Difesa Penale — Avv. Anna Fusco",
    seoDescription:
      "Avvocato penalista a Terracina: assistenza dall'indagine al processo presso Tribunale di Latina e Roma. Studio Legale Avv. Anna Fusco, Via Palermo 16.",
    keywords:
      "avvocato penalista terracina, diritto penale terracina, difesa penale latina, avvocato penale terracina, costituzione parte civile terracina, studio legale fusco terracina",
    h1: "Avvocato Penalista a Terracina",
    serviceType: "Diritto Penale, Difesa Indagati e Parte Civile",
    intro: [
      "Affrontare un procedimento penale — sia in qualità di persona sottoposta alle indagini o imputato, sia come persona offesa dal reato — richiede tempestività tecnica e massima riservatezza. L'Avv. Anna Fusco, iscritta all'Ordine degli Avvocati di Roma con oltre 15 anni di esperienza forense e abilitazione anche alla difesa d'ufficio e al Tribunale per i Minorenni, assiste i propri clienti dallo studio di Terracina in Via Palermo 16.",
      "L'intervento difensivo copre ogni fase del procedimento, dall'elezione di domicilio e dall'accesso agli atti dopo un avviso di garanzia fino al dibattimento e ai gradi di impugnazione dinanzi al Tribunale di Latina, alla Procura della Repubblica e alla Corte d'Appello di Roma, assistendo cittadini di Terracina, Sabaudia, San Felice Circeo, Pontinia, Fondi e dell'intera provincia.",
    ],
    approccio: [
      {
        titolo: "Intervento immediato nelle indagini preliminari",
        descrizione:
          "Analisi tempestiva del fascicolo, svolgimento di indagini difensive, memorie al Pubblico Ministero e assistenza negli interrogatori o negli incidenti probatori.",
      },
      {
        titolo: "Scelta strategica dei riti alternativi",
        descrizione:
          "Valutazione oggettiva tra dibattimento ordinario, giudizio abbreviato, patteggiamento o messa alla prova, spiegando con chiarezza rischi e benefici processuali.",
      },
      {
        titolo: "Tutela della persona offesa e parte civile",
        descrizione:
          "Redazione di denunce-querele circostanziate, opposizioni a richieste di archiviazione e costituzione di parte civile per ottenere il risarcimento dei danni subiti.",
      },
    ],
    ufficiGiudiziari: [
      "Giudice di Pace Penale di Terracina e Latina",
      "Tribunale e Procura della Repubblica di Latina",
      "Tribunale per i Minorenni di Roma",
      "Corte d'Appello di Roma",
    ],
    faqs: [
      {
        q: "Cosa fare subito se si riceve un avviso di garanzia o un invito a nominare un difensore?",
        a: "È fondamentale contattare tempestivamente un avvocato penalista prima di rendere dichiarazioni spontanee. Lo Studio verifica la fase del procedimento presso la Procura competente, acquisisce gli atti disponibili dopo la conclusione delle indagini e definisce subito la linea difensiva.",
      },
      {
        q: "Lo Studio assiste anche chi ha subito un reato e vuole costituirsi parte civile?",
        a: "Sì. L'Avvocato assiste le persone offese fin dalla predisposizione della querela o denuncia, segue l'andamento delle indagini e cura la costituzione di parte civile nel processo penale per chiedere la condanna al risarcimento dei danni.",
      },
      {
        q: "In quali territori e tribunali opera la difesa penale dell'Avv. Anna Fusco?",
        a: "Ricevendo nella sede di Terracina, l'Avvocato esercita abitualmente dinanzi al Tribunale di Latina, al Giudice di Pace competente per il litorale pontino e presso i Tribunali e la Corte d'Appello di Roma.",
      },
    ],
    chatPrompt:
      "Salve Avvocato Fusco, ho bisogno di assistenza urgente in ambito di Diritto Penale a Terracina.",
  },
  {
    slug: "risarcimento-danni",
    iconKey: "risarcimento",
    title: "Risarcimento Danni",
    heroImage: "/images/aree/area-risarcimento-danni.webp",
    tag: "Valutazione Gratuita",
    shortDesc:
      "Tutela risarcitoria per responsabilità medica, errori sanitari e malasanità, con il supporto del medico legale in sede.",
    focus: "Responsabilità Medica e Malasanità a Terracina con medico legale in sede.",
    punti: [
      "Responsabilità Medica: valutazione preliminare per errori sanitari e malasanità",
      "Analisi cartelle cliniche e accertamento del nesso causale",
      "Procedimenti di mediazione obbligatoria e ATP (art. 696-bis c.p.c.)",
      "Medico legale in sede a Terracina per perizie medico-legali accurate",
    ],
    seoTitle:
      "Avvocato Malasanità e Risarcimento Danni Terracina | Avv. Anna Fusco",
    seoDescription:
      "Risarcimento danni da malasanità e responsabilità medica a Terracina, Sabaudia, Circeo, Pontinia e Fondi con medico legale in sede. Avv. Anna Fusco.",
    keywords:
      "risarcimento danni terracina, avvocato malasanità terracina, responsabilità medica latina terracina, errore medico terracina, risarcimento danno biologico terracina",
    h1: "Avvocato per Risarcimento Danni e Malasanità a Terracina",
    serviceType: "Risarcimento Danni e Responsabilità Medica (Malasanità)",
    intro: [
      "Ottenere un risarcimento equo in caso di malasanità o errore sanitario richiede una rigorosa ricostruzione del nesso causale e una quantificazione medico-legale precisa. Lo Studio Legale Avv. Anna Fusco assiste i pazienti danneggiati e i loro familiari dalla sede di Terracina in Via Palermo 16, coprendo anche Sabaudia, San Felice Circeo, Pontinia, Fondi e l'intera provincia di Latina.",
      "Grazie alla collaborazione diretta con il medico legale in sede e consulenti specialistici, accompagniamo il cliente dalla valutazione preliminare della cartella clinica fino alla mediazione obbligatoria, all'accertamento tecnico preventivo o al giudizio presso il Tribunale di Latina e di Roma. Per gli incidenti stradali è attiva la pagina dedicata all'Infortunistica Stradale con assistenza legale gratuita a risultato.",
    ],
    approccio: [
      {
        titolo: "Valutazione preliminare con medico legale in sede",
        descrizione:
          "Esame accurato delle cartelle cliniche e dei referti insieme al medico legale in sede per verificare la fondatezza della richiesta prima di avviare azioni costose.",
      },
      {
        titolo: "Quantificazione integrale del danno",
        descrizione:
          "Calcolo completo di danno biologico temporaneo e permanente, danno morale, esistenziale, spese mediche future e perdita parentale.",
      },
      {
        titolo: "Mediazione, ATP o giudizio",
        descrizione:
          "Gestione della trattativa con compagnie assicurative e strutture sanitarie, procedimenti di ATP ex art. 696-bis c.p.c. e patrocinio dinanzi al Tribunale di Latina e Roma.",
      },
    ],
    ufficiGiudiziari: [
      "Tribunale Ordinario di Latina",
      "Organismi di Mediazione per Responsabilità Medica",
      "Tribunale di Roma e Corte d'Appello di Roma",
      "Giudice di Pace di Terracina",
    ],
    faqs: [
      {
        q: "Come si valuta un sospetto caso di malasanità o errore medico a Terracina?",
        a: "Il primo passo è acquisire la cartella clinica completa e sottoporla a un esame congiunto tra l'Avvocato e il medico legale in sede per accertare l'eventuale errore sanitario e il nesso causale con il danno subito.",
      },
      {
        q: "È obbligatoria una procedura prima di andare in causa per responsabilità medica?",
        a: "Sì. La legge Gelli-Bianco prevede come condizione di procedibilità il tentativo obbligatorio di conciliazione tramite accertamento tecnico preventivo (art. 696-bis c.p.c.) o mediazione, che gestiamo integralmente con il supporto del medico legale.",
      },
      {
        q: "Come funziona invece per gli incidenti stradali a Terracina e dintorni?",
        a: "Per gli incidenti stradali (sinistri lievi, gravi e mortali) offriamo un servizio dedicato di infortunistica stradale con assistenza legale gratuita, pagamento in percentuale al risultato, medico legale in sede e difesa civile e penale.",
      },
    ],
    chatPrompt:
      "Salve Avvocato Fusco, vorrei una valutazione per un caso di risarcimento danni / responsabilità medica a Terracina.",
  },
  {
    slug: "recupero-crediti",
    iconKey: "crediti",
    title: "Recupero Crediti",
    heroImage: "/images/aree/area-recupero-crediti.webp",
    shortDesc:
      "Recupero crediti rapido per privati, professionisti, condomini e aziende: messe in mora, decreti ingiuntivi, precetti e pignoramenti.",
    focus: "Tutela concreta del credito: decreti ingiuntivi e procedure esecutive.",
    punti: [
      "Lettere di diffida, messa in mora e piani di rientro garantiti",
      "Ricorsi per decreto ingiuntivo (anche provvisoriamente esecutivo)",
      "Atti di precetto e pignoramenti mobiliari, immobiliari e presso terzi",
      "Indagini preliminari sulla solvibilità del debitore prima dell'azione",
    ],
    seoTitle:
      "Avvocato Recupero Crediti Terracina | Decreti e Pignoramenti — Avv. Fusco",
    seoDescription:
      "Avvocato per recupero crediti a Terracina e Latina: diffide, decreti ingiuntivi, precetti e pignoramenti per privati e aziende. Studio Legale Avv. Anna Fusco.",
    keywords:
      "recupero crediti terracina, avvocato recupero crediti terracina, decreto ingiuntivo terracina, pignoramento presso terzi latina, fatture insolute terracina",
    h1: "Avvocato per Recupero Crediti a Terracina",
    serviceType: "Recupero Crediti Stragiudiziale, Decreti Ingiuntivi ed Esecuzioni",
    intro: [
      "Fatture insolute, canoni di locazione non corrisposti, quote condominiali o prestiti non restituiti incidono direttamente sulla liquidità di aziende, professionisti e privati. Lo Studio Legale Avv. Anna Fusco assiste i creditori di Terracina, Sabaudia, San Felice Circeo, Pontinia, Fondi e Latina con procedure mirate ed efficaci.",
      "Prima di intraprendere azioni giudiziali valutiamo sempre la convenienza economica e la solvibilità del debitore, così da scegliere lo strumento più rapido tra recupero stragiudiziale, decreto ingiuntivo ed esecuzione forzata presso il Giudice di Pace di Terracina o il Tribunale di Latina.",
    ],
    approccio: [
      {
        titolo: "Verifica preventiva di solvibilità",
        descrizione:
          "Analisi preliminare della documentazione (fatture, contratti, riconoscimenti di debito) e della capienza patrimoniale del debitore per evitare costi inutili.",
      },
      {
        titolo: "Azione monitoria veloce",
        descrizione:
          "Deposito telematico di ricorsi per decreto ingiuntivo e richiesta di provvisoria esecutività ove prevista dalla legge.",
      },
      {
        titolo: "Esecuzioni mirate",
        descrizione:
          "Ricerca telematica dei beni ex art. 492-bis c.p.c., pignoramenti presso terzi (conti correnti, stipendi, crediti commerciali) ed esecuzioni mobiliari o immobiliari.",
      },
    ],
    ufficiGiudiziari: [
      "Giudice di Pace di Terracina",
      "Tribunale Ordinario di Latina (Sezione Esecuzioni)",
      "Ufficiali Giudiziari del Circondario di Latina",
      "Tribunale di Roma",
    ],
    faqs: [
      {
        q: "Quali documenti servono per avviare un recupero crediti con decreto ingiuntivo?",
        a: "Sono utili contratti, fatture elettroniche con estratto autentico delle scritture contabili, DDT firmati, assegni, cambiali o comunicazioni scritte da cui risulti certo, liquido ed esigibile il credito.",
      },
      {
        q: "Conviene agire subito in tribunale o tentare prima una diffida?",
        a: "Dipende dal caso: spesso una diffida formale ben redatta porta a un pagamento rapido o a un piano di rientro garantito; quando il debitore è già inadempiente da tempo si passa direttamente al decreto ingiuntivo.",
      },
      {
        q: "Come si individuano i beni del debitore da pignorare?",
        a: "Dopo la notifica del precetto è possibile attivare la ricerca telematica ex art. 492-bis c.p.c. per individuare conti bancari, rapporti di lavoro e crediti del debitore presso l'Anagrafe Tributaria.",
      },
    ],
    chatPrompt:
      "Salve Avvocato Fusco, vorrei richiedere assistenza per un recupero crediti a Terracina.",
  },
  {
    slug: "diritto-tributario",
    iconKey: "tributario",
    title: "Diritto Tributario",
    heroImage: "/images/aree/area-diritto-tributario.webp",
    shortDesc:
      "Difesa del contribuente e delle imprese contro cartelle esattoriali, avvisi di accertamento, fermi amministrativi, ipoteche e contenzioso tributario.",
    focus: "Tutela contro cartelle esattoriali, accertamenti e ricorsi tributari.",
    punti: [
      "Impugnazione cartelle di pagamento, intimazioni e avvisi di accertamento",
      "Difesa contro fermi amministrativi, ipoteche e pignoramenti esattoriali",
      "Verifica di prescrizione, decadenza e vizi di notifica degli atti",
      "Ricorsi davanti alla Corte di Giustizia Tributaria di Latina e Roma",
    ],
    seoTitle:
      "Avvocato Tributarista Terracina | Cartelle e Ricorsi — Avv. Anna Fusco",
    seoDescription:
      "Avvocato tributarista a Terracina e Latina: ricorsi contro cartelle esattoriali, avvisi di accertamento, fermi amministrativi e prescrizione. Avv. Anna Fusco.",
    keywords:
      "avvocato tributarista terracina, diritto tributario terracina, ricorso cartelle esattoriali latina, fermo amministrativo terracina, avviso di accertamento terracina",
    h1: "Avvocato Tributarista a Terracina",
    serviceType: "Diritto Tributario, Contenzioso Fiscale e Cartelle Esattoriali",
    intro: [
      "Ricevere un avviso di accertamento, una cartella esattoriale o un preavviso di fermo amministrativo richiede un controllo immediato dei termini (di norma 60 giorni per l'impugnazione) e della legittimità dell'atto. Lo Studio Legale Avv. Anna Fusco assiste privati, professionisti e imprese di Terracina, Sabaudia, San Felice Circeo, Pontinia e Fondi nel contenzioso fiscale.",
      "Esaminiamo vizi di notifica, decadenze, prescrizioni e profili di merito per attivare istanze di autotutela, accertamenti con adesione o ricorsi dinanzi alle Corti di Giustizia Tributaria di primo e secondo grado.",
    ],
    approccio: [
      {
        titolo: "Controllo tecnico di notifiche e prescrizione",
        descrizione:
          "Analisi puntuale dell'estratto di ruolo, delle relate di notifica e dei termini di decadenza per verificare l'annullabilità totale o parziale della pretesa.",
      },
      {
        titolo: "Sospensione urgente di fermi e pignoramenti",
        descrizione:
          "Istanze cautelari di sospensione dell'esecuzione quando l'atto rischia di bloccare veicoli aziendali, conti correnti o immobili.",
      },
      {
        titolo: "Difesa in Corte di Giustizia Tributaria",
        descrizione:
          "Patrocinio nei ricorsi contro Agenzia delle Entrate, Agenzia delle Entrate-Riscossione ed enti locali (IMU, TARI, tributi comunali).",
      },
    ],
    ufficiGiudiziari: [
      "Corte di Giustizia Tributaria di Primo Grado di Latina",
      "Corte di Giustizia Tributaria di Secondo Grado del Lazio (Roma)",
      "Agenzia delle Entrate e Agenzia delle Entrate-Riscossione (autotutela)",
      "Enti Locali della Provincia di Latina",
    ],
    faqs: [
      {
        q: "Quanto tempo c'è per fare ricorso contro una cartella esattoriale o un accertamento?",
        a: "Il termine ordinario è di 60 giorni dalla notifica dell'atto. È fondamentale consegnare subito la busta e l'atto allo Studio per verificare la data esatta di notifica e non decadere dalla tutela.",
      },
      {
        q: "È possibile contestare una cartella se il tributo è ormai prescritto?",
        a: "Sì. Se tra la notifica di un atto e quello successivo è decorso il termine di prescrizione previsto per quello specifico tributo senza validi atti interruttivi, è possibile chiederne l'annullamento.",
      },
      {
        q: "Seguite anche contenziosi su tributi locali come IMU e TARI a Terracina e dintorni?",
        a: "Sì. Assistiamo contribuenti e attività economiche anche nei ricorsi contro avvisi di accertamento e ingiunzioni emessi dai Comuni del territorio pontino.",
      },
    ],
    chatPrompt:
      "Salve Avvocato Fusco, vorrei far verificare una cartella o un avviso fiscale a Terracina.",
  },
  {
    slug: "diritto-amministrativo",
    iconKey: "amministrativo",
    title: "Diritto Amministrativo",
    heroImage: "/images/aree/area-diritto-amministrativo.webp",
    shortDesc:
      "Rapporti con la Pubblica Amministrazione e gestione dei ricorsi dinanzi al TAR del Lazio (Sezione Staccata di Latina e Roma) in materia edilizia, urbanistica, appalti e demanio.",
    focus: "Protezione del cittadino e dell'impresa nei ricorsi al TAR.",
    punti: [
      "Ricorsi al TAR Latina e TAR Roma",
      "Edilizia, urbanistica e titoli concessori",
      "Appalti pubblici e contenzioso amministrativo",
      "Demanio marittimo e controversie con enti locali",
    ],
    seoTitle:
      "Avvocato Diritto Amministrativo Terracina | Ricorsi TAR Latina e Roma",
    seoDescription:
      "Avvocato amministrativista a Terracina: ricorsi al TAR Latina e Roma, edilizia, urbanistica, demanio marittimo e appalti pubblici. Avv. Anna Fusco.",
    keywords:
      "avvocato amministrativista terracina, diritto amministrativo terracina, ricorso tar latina, edilizia urbanistica terracina, demanio marittimo terracina",
    h1: "Avvocato di Diritto Amministrativo a Terracina",
    serviceType: "Diritto Amministrativo, Edilizia, Urbanistica e Ricorsi al TAR",
    intro: [
      "I rapporti tra cittadini, imprese e Pubblica Amministrazione richiedono competenza specifica su termini perentori — in genere 60 giorni per il ricorso al TAR o 120 giorni per il ricorso straordinario — e conoscenza del processo amministrativo telematico (PAT). Lo Studio Legale Avv. Anna Fusco assiste privati, tecnici e aziende di Terracina, Sabaudia, San Felice Circeo, Pontinia e Fondi davanti agli enti locali e alla giustizia amministrativa.",
      "Forte di una formazione dedicata al Processo Amministrativo Telematico e alla gestione di procedimenti davanti al TAR del Lazio (Sezione Staccata di Latina e sede di Roma), lo Studio interviene sia in fase procedimentale — con accessi agli atti e memorie ex L. 241/1990 — sia nella tutela cautelare e di merito.",
    ],
    approccio: [
      {
        titolo: "Tutela procedimentale preventiva (L. 241/90)",
        descrizione:
          "Istanze di accesso agli atti, osservazioni a preavvisi di rigetto ex art. 10-bis e interlocuzione tecnica con Comuni, Regioni e altri enti pubblici prima dell'adozione dell'atto definitivo.",
      },
      {
        titolo: "Edilizia, urbanistica e demanio costiero",
        descrizione:
          "Assistenza su permessi di costruire, ordinanze di demolizione o sospensione, vincoli paesaggistici, sanatorie e concessioni sul territorio costiero di Terracina e del Circeo.",
      },
      {
        titolo: "Ricorsi al TAR con istanze cautelari",
        descrizione:
          "Impugnazione urgente di provvedimenti lesivi con richiesta di sospensiva cautelare presso il TAR Latina e il TAR Roma, oltre a contenzioso su gare e concorsi pubblici.",
      },
    ],
    ufficiGiudiziari: [
      "TAR Lazio – Sezione Staccata di Latina",
      "TAR Lazio – Sede di Roma",
      "Consiglio di Stato",
      "Enti Locali, Comuni e Amministrazioni della Provincia di Latina",
    ],
    faqs: [
      {
        q: "Quanto tempo si ha per impugnare un'ordinanza comunale o un diniego davanti al TAR?",
        a: "Il termine ordinario per proporre ricorso al Tribunale Amministrativo Regionale è di 60 giorni dalla notifica o piena conoscenza del provvedimento (30 giorni per specifiche materie come gli appalti). È quindi essenziale esaminare subito l'atto.",
      },
      {
        q: "È possibile intervenire prima che il Comune emetta un provvedimento negativo definitivo?",
        a: "Sì. Quando l'amministrazione invia un preavviso di rigetto o avvia un procedimento sanzionatorio, è possibile esercitare l'accesso agli atti e depositare memorie e documenti integrativi per tutelare la propria posizione prima del provvedimento finale.",
      },
      {
        q: "Lo Studio segue pratiche di edilizia e concessioni a Terracina e nei comuni costieri?",
        a: "Sì. Affianchiamo privati, operatori turistici e professionisti tecnici su titoli edilizi, vincoli territoriali, sanzioni amministrative e concessioni demaniali, dialogando anche con geometri, architetti e ingegneri di parte.",
      },
    ],
    chatPrompt:
      "Salve Avvocato Fusco, vorrei una consulenza di Diritto Amministrativo / ricorso al TAR a Terracina.",
  },
  {
    slug: "diritto-condominiale",
    iconKey: "condominio",
    title: "Diritto Condominiale",
    heroImage: "/images/aree/area-diritto-condominiale.webp",
    shortDesc:
      "Assistenza specialistica per condòmini e amministratori: impugnazione delibere assembleari, morosità condominiali, parti comuni, infiltrazioni e tabelle millesimali.",
    focus: "Impugnazione delibere, parti comuni e recupero quote condominiali.",
    punti: [
      "Impugnazione di delibere assembleari nulle o annullabili (termine 30 giorni)",
      "Recupero crediti condominiali e decreti ingiuntivi contro condòmini morosi",
      "Controversie su parti comuni, infiltrazioni, lavori straordinari e riparto spese",
      "Consulenza continuativa per amministratori di condominio e singoli proprietari",
    ],
    seoTitle:
      "Avvocato Diritto Condominiale Terracina | Delibere e Morosità — Avv. Fusco",
    seoDescription:
      "Avvocato per diritto condominiale a Terracina e Latina: impugnazione delibere, infiltrazioni, parti comuni e morosità. Studio Legale Avv. Anna Fusco.",
    keywords:
      "avvocato condominiale terracina, diritto condominiale terracina, impugnazione delibera condominiale terracina, infiltrazioni condominio latina, recupero quote condominiali terracina",
    h1: "Avvocato di Diritto Condominiale a Terracina",
    serviceType: "Diritto Condominiale, Delibere Assembleari e Parti Comuni",
    intro: [
      "Le liti condominiali — dall'impugnazione di una delibera assembleare ai danni da infiltrazioni, fino alla ripartizione di lavori straordinari o alla morosità delle quote — richiedono una conoscenza specialistica della riforma del condominio e della giurisprudenza aggiornata. L'Avv. Anna Fusco vanta formazione specifica e attestati dedicati al diritto condominiale.",
      "Dalla sede di Terracina in Via Palermo 16 assistiamo sia amministratori di condominio sia singoli proprietari di Terracina, Sabaudia, San Felice Circeo, Pontinia, Fondi e Latina in mediazione obbligatoria e davanti al Giudice di Pace e al Tribunale di Latina.",
    ],
    approccio: [
      {
        titolo: "Verifica immediata delle delibere (termine 30 giorni)",
        descrizione:
          "Esame tempestivo di convocazioni, maggioranze, verbali e criteri di riparto per impugnare delibere viziate entro il termine di decadenza.",
      },
      {
        titolo: "Mediazione condominiale mirata",
        descrizione:
          "Gestione concreta della mediazione obbligatoria per risolvere rapidamente contenziosi su infiltrazioni, rumori, uso delle parti comuni e lavori.",
      },
      {
        titolo: "Supporto ad amministratori su morosità e appalti",
        descrizione:
          "Decreti ingiuntivi provvisoriamente esecutivi ex art. 63 disp. att. c.c. per il recupero quote e verifica dei contratti di appalto per lavori condominiali.",
      },
    ],
    ufficiGiudiziari: [
      "Giudice di Pace di Terracina",
      "Tribunale Ordinario di Latina",
      "Organismi di Mediazione Civile e Condominiale",
      "Corte d'Appello di Roma",
    ],
    faqs: [
      {
        q: "Entro quanto tempo va impugnata una delibera condominiale?",
        a: "Per le delibere annullabili il termine è di 30 giorni dalla data dell'assemblea per i dissenzienti o astenuti, e di 30 giorni dalla comunicazione del verbale per gli assenti. La mediazione obbligatoria interrompe il termine se attivata tempestivamente.",
      },
      {
        q: "Come tutelarsi in caso di infiltrazioni dal lastrico solare o dalle tubazioni condominiali?",
        a: "È opportuno documentare i danni con foto e perizia tecnica, inviare diffida formale all'amministratore e, se necessario, avviare un accertamento tecnico preventivo o la mediazione per ottenere riparazione e risarcimento.",
      },
      {
        q: "Assistete anche amministratori di condominio per il recupero delle quote non pagate?",
        a: "Sì. Seguiamo l'intero iter dal sollecito al decreto ingiuntivo provvisoriamente esecutivo fino al recupero effettivo delle somme dovute al condominio.",
      },
    ],
    chatPrompt:
      "Salve Avvocato Fusco, vorrei una consulenza di Diritto Condominiale a Terracina.",
  },
  {
    slug: "diritto-societario",
    iconKey: "societario",
    title: "Diritto Societario",
    heroImage: "/images/aree/area-diritto-societario.webp",
    shortDesc:
      "Consulenza legale per imprese, soci e amministratori: contratti commerciali, governance societaria, patti parasociali e controversie tra soci.",
    focus: "Assistenza legale per imprese, soci, contratti e governance aziendale.",
    punti: [
      "Contrattualistica d'impresa, forniture, distribuzione e accordi commerciali",
      "Costituzione, modifiche statutarie, patti parasociali e cessioni di quote",
      "Contenzioso tra soci, recesso, esclusione e responsabilità degli amministratori",
      "Consulenza continuativa per PMI e imprese del territorio pontino",
    ],
    seoTitle:
      "Avvocato Diritto Societario Terracina | Imprese e Contratti — Avv. Fusco",
    seoDescription:
      "Avvocato diritto societario a Terracina e Latina: contratti commerciali, patti parasociali, liti tra soci e consulenza PMI. Master Giurista d'Impresa.",
    keywords:
      "avvocato diritto societario terracina, consulenza legale imprese terracina, contratti commerciali latina, contenzioso tra soci terracina, giurista d'impresa terracina",
    h1: "Avvocato di Diritto Societario a Terracina",
    serviceType: "Diritto Societario, Contrattualistica d'Impresa e Governance",
    intro: [
      "Le imprese e le società di Terracina e del territorio pontino necessitano di un supporto legale capace di prevenire i rischi operativi e tutelare gli equilibri tra soci. Forte di un Master di II livello in Giurista d'Impresa presso l'Università Roma Tre, l'Avv. Anna Fusco affianca imprenditori, amministratori e PMI dalla sede di Terracina in Via Palermo 16.",
      "Offriamo assistenza sia nella fase fisiologica della vita aziendale — redazione di contratti commerciali, patti parasociali e operazioni societarie — sia nel contenzioso societario dinanzi al Tribunale di Latina e alle Sezioni Specializzate in Materia di Impresa di Roma.",
    ],
    approccio: [
      {
        titolo: "Contratti commerciali su misura",
        descrizione:
          "Stesura e negoziazione di contratti di appalto, fornitura, agenzia, affitto d'azienda e accordi di riservatezza calibrati sulle reali esigenze dell'impresa.",
      },
      {
        titolo: "Tutela di soci e amministratori",
        descrizione:
          "Assistenza in assemblee societarie, impugnazione di delibere, recesso del socio, cessione di partecipazioni e profili di responsabilità gestoria.",
      },
      {
        titolo: "Consulenza continuativa e coordinamento tecnico",
        descrizione:
          "Affiancamento stabile alle aziende di Terracina, Sabaudia, San Felice Circeo, Pontinia e Fondi in sinergia con commercialisti e notai di fiducia.",
      },
    ],
    ufficiGiudiziari: [
      "Tribunale di Roma – Sezione Specializzata in Materia di Impresa",
      "Tribunale Ordinario di Latina",
      "Camere Arbitrali e Organismi di Mediazione",
      "Corte d'Appello di Roma",
    ],
    faqs: [
      {
        q: "Quando è utile stipulare un patto parasociale o rivedere lo statuto societario?",
        a: "Fin dalla costituzione della società o all'ingresso di nuovi soci: definire regole chiare su governance, voto, distribuzione degli utili e uscita di un socio previene blocchi decisionali e contenziosi costosi.",
      },
      {
        q: "Lo Studio assiste anche nelle liti tra soci o nella cessione di quote aziendali?",
        a: "Sì. Seguiamo sia la negoziazione di accordi di uscita e cessione partecipazioni sia le azioni giudiziarie presso la Sezione Imprese competente.",
      },
      {
        q: "Offrite consulenza legale continuativa per PMI e attività commerciali della zona?",
        a: "Sì. Affianchiamo imprese e attività del territorio di Terracina e della provincia di Latina nella revisione dei contratti, nella gestione dei rapporti commerciali e nella tutela dei crediti aziendali.",
      },
    ],
    chatPrompt:
      "Salve Avvocato Fusco, vorrei una consulenza di Diritto Societario / per la mia impresa a Terracina.",
  },
  {
    slug: "immigrazione",
    iconKey: "immigrazione",
    title: "Immigrazione",
    heroImage: "/images/aree/area-immigrazione.webp",
    tag: "Su Valutazione",
    secondary: true,
    shortDesc:
      "Valutazione preliminare su casi selezionati in materia di permessi di soggiorno, cittadinanza italiana e ricongiungimenti familiari.",
    focus: "Valutazione preliminare riservata su posizioni selezionate.",
    punti: [
      "Permesso di soggiorno e Rinnovi",
      "Ricongiungimento familiare",
      "Pratiche per Cittadinanza Italiana",
      "Ricorsi contro espulsioni e visti negati",
    ],
    seoTitle: "Immigrazione | Studio Legale Avv. Anna Fusco",
    seoDescription:
      "Valutazione preliminare su pratiche selezionate presso lo Studio Legale Avv. Anna Fusco a Terracina.",
    keywords: "studio legale anna fusco terracina",
    h1: "Immigrazione — Valutazione Preliminare",
    serviceType: "Consulenza Legale",
    intro: [
      "Lo Studio Legale Avv. Anna Fusco concentra attualmente la propria attività prioritaria in Infortunistica Stradale, Diritto Civile, Diritto di Famiglia, Diritto Penale, Risarcimento Danni, Recupero Crediti, Diritto Tributario, Diritto Amministrativo, Diritto Condominiale e Diritto Societario.",
      "Le richieste in ambito immigrazione vengono valutate esclusivamente previa verifica preliminare di fattibilità e disponibilità dello Studio.",
    ],
    approccio: [
      {
        titolo: "Verifica requisiti e controllo documentale",
        descrizione:
          "Esame preliminare della documentazione disponibile per valutare l'eventuale presa in carico del caso.",
      },
      {
        titolo: "Orientamento procedurale",
        descrizione:
          "Indicazioni chiare sulle scadenze e sui passaggi amministrativi o giurisdizionali applicabili.",
      },
      {
        titolo: "Trasparenza professionale",
        descrizione:
          "Comunicazione trasparente su tempi, procedibilità e modalità di assistenza prima di qualsiasi mandato.",
      },
    ],
    ufficiGiudiziari: [
      "Giudice di Pace competente",
      "Tribunale competente",
      "TAR Lazio",
    ],
    faqs: [
      {
        q: "Come posso verificare se lo Studio può seguire la mia pratica?",
        a: "È sufficiente contattare lo Studio per una breve verifica preliminare indicando la tipologia di pratica e le eventuali scadenze già notificate.",
      },
      {
        q: "Quali sono le materie principali seguite dallo Studio a Terracina?",
        a: "Lo Studio opera prioritariamente in Infortunistica Stradale, Diritto Civile, Diritto di Famiglia, Diritto Penale, Risarcimento Danni, Recupero Crediti, Diritto Tributario, Diritto Amministrativo, Diritto Condominiale e Diritto Societario.",
      },
      {
        q: "Dove riceve lo Studio Legale Avv. Anna Fusco?",
        a: "Lo Studio riceve su appuntamento a Terracina in Via Palermo 16 (LT).",
      },
    ],
    chatPrompt:
      "Salve Avvocato Fusco, vorrei verificare la disponibilità dello Studio per una pratica di Immigrazione.",
  },
];

export const areaInEvidenza: AreaLegale | undefined = areeLegali.find(
  (area) => area.featured,
);

export const areeGriglia: AreaLegale[] = areeLegali.filter(
  (area) => !area.secondary && !area.featured,
);

export const areePrioritarie: AreaLegale[] = areeLegali.filter(
  (area) => !area.secondary,
);

export function getAreaHref(area: AreaLegale): string {
  return area.customHref ?? `/aree-di-attivita/${area.slug}/`;
}

export function getAreaBySlug(slug: string): AreaLegale | undefined {
  return areeLegali.find((area) => area.slug === slug);
}
