export type AreaIconKey =
  | "civile"
  | "penale"
  | "risarcimento"
  | "lavoro"
  | "immigrazione"
  | "amministrativo";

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
  iconKey: AreaIconKey;
  title: string;
  heroImage: string;
  tag?: string;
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
    slug: "diritto-civile-e-famiglia",
    iconKey: "civile",
    title: "Diritto Civile e Famiglia",
    heroImage: "/images/aree/area-diritto-civile.webp",
    shortDesc:
      "Assistenza giudiziale e stragiudiziale a Terracina e presso il Tribunale di Latina: gestione sensibile di separazioni, divorzi, affidamento dei minori, successioni e contratti.",
    focus: "Tutela della persona, separazioni e accordi familiari nel Foro di Latina.",
    punti: [
      "Separazioni e divorzi consensuali e giudiziali",
      "Affidamento minori e regolamentazione mantenimento",
      "Successioni, eredità e donazioni",
      "Contrattualistica civile e contenzioso immobiliare",
    ],
    seoTitle:
      "Avvocato Civilista e Divorzista Terracina | Diritto Civile e Famiglia",
    seoDescription:
      "Avvocato civilista e divorzista a Terracina: Studio Legale Avv. Anna Fusco (Via Palermo 16). Separazioni, divorzi, minori, successioni e contratti a Latina.",
    keywords:
      "avvocato civilista terracina, avvocato divorzista terracina, diritto di famiglia terracina, separazione e divorzio terracina, successioni terracina, recupero crediti terracina, studio legale anna fusco",
    h1: "Avvocato Civilista e Divorzista a Terracina",
    serviceType: "Diritto Civile, Diritto di Famiglia, Separazioni e Successioni",
    intro: [
      "Lo Studio Legale dell'Avv. Anna Fusco, con sede a Terracina in Via Palermo 16, offre consulenza e patrocinio in ambito civilistico e familiare per privati e famiglie di Terracina, San Felice Circeo, Sabaudia, Fondi e Pontinia. Le controversie che toccano gli affetti, il patrimonio e gli accordi contrattuali richiedono riservatezza, ascolto attento e una strategia giuridica chiara fin dal primo incontro.",
      "L'assistenza comprende sia la fase stragiudiziale — attraverso mediazione, negoziazione assistita e redazione di accordi equilibrati — sia la difesa in giudizio dinanzi al Giudice di Pace di Terracina, al Tribunale di Latina e agli uffici giudiziari di Roma, garantendo trasparenza sui costi e aggiornamento costante in ogni stato del procedimento.",
    ],
    approccio: [
      {
        titolo: "Soluzioni consensuali e tutela dei minori",
        descrizione:
          "Privilegiamo, ove possibile, accordi di separazione e divorzio sostenibili tramite negoziazione assistita per ridurre tempi, costi ed esposizione conflittuale dei figli.",
      },
      {
        titolo: "Difesa determinata nel contenzioso",
        descrizione:
          "Quando non sussistono margini di intesa, lo Studio struttura un'azione giudiziale rigorosa su assegni di mantenimento, affidamento, divisioni ereditarie e diritti reali.",
      },
      {
        titolo: "Contratti, locazioni e recupero crediti",
        descrizione:
          "Verifica preventiva di contratti civili e immobiliari, assistenza in ambito condominiale, procedure monitorie ed esecuzioni per la tutela effettiva del credito.",
      },
    ],
    ufficiGiudiziari: [
      "Giudice di Pace di Terracina",
      "Tribunale Ordinario di Latina (Sezione Famiglia e Civile)",
      "Tribunale per i Minorenni di Roma",
      "Corte d'Appello di Roma",
    ],
    faqs: [
      {
        q: "Quanto tempo richiede una separazione consensuale seguita da uno studio a Terracina?",
        a: "Quando i coniugi raggiungono un accordo sulle condizioni personali ed economiche, la procedura tramite negoziazione assistita o ricorso congiunto presso il Tribunale di Latina consente generalmente di definire la separazione in poche settimane o pochi mesi, senza lunghe istruttorie.",
      },
      {
        q: "Come viene regolato l'affidamento dei figli e il mantenimento?",
        a: "La regola generale è l'affidamento condiviso nell'interesse preminente del minore, con definizione dei tempi di permanenza e di un contributo economico proporzionato ai redditi dei genitori e alle esigenze dei figli. Lo Studio valuta documentazione reddituale e situazione familiare prima di depositare ogni richiesta.",
      },
      {
        q: "Posso rivolgermi allo Studio anche per eredità, condominio o recupero crediti?",
        a: "Sì. L'attività civilistica copre successioni, impugnazione o divisione di eredità, contenzioso condominiale e immobiliare, locazioni, sfratti e recupero crediti per privati e professionisti del territorio pontino.",
      },
    ],
    chatPrompt:
      "Salve Avvocato Fusco, vorrei richiedere una consulenza di Diritto Civile e Famiglia a Terracina.",
  },
  {
    slug: "diritto-penale",
    iconKey: "penale",
    title: "Diritto Penale",
    heroImage: "/images/aree/area-diritto-penale.webp",
    shortDesc:
      "Difesa tecnica rigorosa in ogni grado del giudizio dinanzi al Tribunale di Latina, alla Corte d'Appello di Roma e agli uffici giudiziari del Lazio, a tutela dei diritti dell'indagato e della persona offesa.",
    focus: "Difesa processuale e indagini difensive dinanzi a Tribunale e Procura.",
    punti: [
      "Reati contro la persona e il patrimonio",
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
      "L'intervento difensivo copre ogni fase del procedimento, dall'elezione di domicilio e dall'accesso agli atti dopo un avviso di garanzia fino al dibattimento e ai gradi di impugnazione dinanzi al Tribunale di Latina, alla Procura della Repubblica e alla Corte d'Appello di Roma, estendendo la tutela ai cittadini di Terracina, San Felice Circeo, Sabaudia, Fondi e dell'intera provincia.",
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
    title: "Risarcimento e Infortunistica",
    heroImage: "/images/aree/area-risarcimento-danni.webp",
    tag: "A Risultato",
    shortDesc:
      "Gestione completa dei risarcimenti per incidenti stradali (con attenzione alla viabilità locale e all'asse SS 148 Pontina), infortuni sul lavoro e casi di malasanità a Terracina e provincia.",
    focus: "Infortunistica Stradale a Terracina e Malasanità: zero anticipi spese.",
    punti: [
      "Infortunistica Stradale: gestione sinistri (senza spese per l'assistito)",
      "Responsabilità Medica: valutazione preliminare per errori sanitari",
      "Infortuni sul Lavoro: tutela del danno biologico e patrimoniale",
      "Supporto di medici legali convenzionati per perizie accurate",
    ],
    seoTitle:
      "Infortunistica Stradale e Risarcimento Danni Terracina | Avv. Fusco",
    seoDescription:
      "Risarcimento danni e infortunistica stradale a Terracina senza anticipo spese. Incidenti stradali, SS 148 Pontina, malasanità e infortuni. Avv. Anna Fusco.",
    keywords:
      "risarcimento danni terracina, infortunistica stradale terracina, avvocato incidenti stradali terracina, malasanità latina terracina, infortuni sul lavoro terracina",
    h1: "Risarcimento Danni e Infortunistica Stradale a Terracina",
    serviceType: "Risarcimento Danni, Infortunistica Stradale e Responsabilità Medica",
    intro: [
      "Dopo un incidente stradale lungo la viabilità cittadina di Terracina, sulla SS 148 Pontina o sull'Appia, oppure in seguito a un infortunio sul lavoro o a un sospetto caso di errore sanitario, le compagnie assicurative tendono spesso a formulare offerte rapide ma inferiori al reale danno subito. Lo Studio Legale Avv. Anna Fusco gestisce l'intera procedura risarcitoria per tutelare integralmente l'infortunato e i familiari.",
      "Operiamo con valutazione preliminare trasparente e formula a risultato sul risarcimento sinistri, senza anticipo di spese legali per l'assistito e avvalendoci di medici legali e periti cinematici di fiducia per quantificare correttamente danno biologico, morale, patrimoniale e spese di cura.",
    ],
    approccio: [
      {
        titolo: "Zero anticipo spese e compenso a risultato",
        descrizione:
          "Nei sinistri stradali il cliente non anticipa onorari legali: la gestione della pratica e la trattativa con l'assicurazione sono orientate al pieno ristoro del danno.",
      },
      {
        titolo: "Perizie medico-legali e ricostruzione tecnica",
        descrizione:
          "Collaboriamo con medici legali convenzionati per documentare lesioni micro e macropermanenti, inabilità temporanea, postumi permanenti e danno da perdita parentale.",
      },
      {
        titolo: "Trattativa stragiudiziale o giudizio rapido",
        descrizione:
          "Gestiamo messa in mora, negoziazione assistita obbligatoria e, quando l'offerta assicurativa non è congrua, l'azione giudiziale presso il Giudice di Pace di Terracina o il Tribunale di Latina.",
      },
    ],
    ufficiGiudiziari: [
      "Giudice di Pace di Terracina",
      "Tribunale Ordinario di Latina",
      "Organismi di Mediazione per Responsabilità Medica",
      "Tribunale di Roma e Corte d'Appello di Roma",
    ],
    faqs: [
      {
        q: "Devo anticipare spese legali per seguire un incidente stradale a Terracina?",
        a: "No. Per la gestione dei sinistri stradali lo Studio opera con valutazione preliminare gratuita e formula a risultato, senza richiedere anticipi di spese legali all'assistito durante la trattativa con la compagnia assicurativa.",
      },
      {
        q: "Cosa conviene fare subito dopo un sinistro stradale con lesioni?",
        a: "È importante conservare il verbale delle forze dell'ordine o il CAI firmato, recarsi al pronto soccorso per certificare ogni trauma e non firmare quietanze liberatorie proposte dall'assicurazione prima di una verifica medico-legale e legale.",
      },
      {
        q: "Seguite anche casi di malasanità e infortuni sul lavoro nel territorio pontino?",
        a: "Sì. Valutiamo la documentazione clinica insieme a specialisti medico-legali nei casi di responsabilità sanitaria e assistiamo i lavoratori nel riconoscimento del danno differenziale e previdenziale conseguente a infortuni lavorativi.",
      },
    ],
    chatPrompt:
      "Salve Avvocato Fusco, vorrei una valutazione per un risarcimento danni / incidente stradale a Terracina.",
  },
  {
    slug: "diritto-del-lavoro",
    iconKey: "lavoro",
    title: "Diritto del Lavoro",
    heroImage: "/images/aree/area-diritto-del-lavoro.webp",
    shortDesc:
      "Tutela dei lavoratori, professionisti e imprese del territorio di Terracina e Latina in materia di licenziamenti, differenze retributive, recupero crediti e vertenze contrattuali.",
    focus: "Vertenze lavorative e accordi conciliativi nel territorio pontino.",
    punti: [
      "Impugnazione licenziamenti e tutele reintegratorie",
      "Recupero crediti e differenze retributive da lavoro",
      "Mobbing, demansionamento e stress lavoro-correlato",
      "Consulenza contrattuale e accordi aziendali",
    ],
    seoTitle:
      "Avvocato del Lavoro Terracina | Licenziamenti e Vertenze — Avv. Fusco",
    seoDescription:
      "Avvocato del lavoro a Terracina: impugnazione licenziamenti, stipendi non pagati, TFR, vertenze e conciliazioni presso Tribunale di Latina. Avv. Anna Fusco.",
    keywords:
      "avvocato del lavoro terracina, diritto del lavoro terracina, impugnazione licenziamento terracina, recupero tfr e stipendi latina, vertenze lavoro terracina",
    h1: "Avvocato del Lavoro a Terracina",
    serviceType: "Diritto del Lavoro, Licenziamenti e Vertenze Sindacali",
    intro: [
      "Le controversie lavorative hanno scadenze molto strette, come i 60 giorni previsti dalla legge per impugnare un licenziamento scritto. Lo Studio Legale dell'Avv. Anna Fusco assiste dipendenti, collaboratori, professionisti e imprese di Terracina, Fondi, Sabaudia, San Felice Circeo e Pontinia nella tutela dei rapporti di lavoro subordinato e autonomo.",
      "Dalla verifica delle buste paga al calcolo delle differenze retributive, dal recupero del TFR fino alle procedure di conciliazione in sede protetta o al ricorso dinanzi al Giudice del Lavoro del Tribunale di Latina, lo Studio interviene con analisi documentale rigorosa e concretezza negoziale.",
    ],
    approccio: [
      {
        titolo: "Controllo buste paga, inquadramento e TFR",
        descrizione:
          "Esame dettagliato di contratti, CCNL applicato, straordinari, ferie non godute e lavoro irregolare per quantificare con precisione le somme spettanti.",
      },
      {
        titolo: "Impugnazioni tempestive e conciliazioni",
        descrizione:
          "Invio immediato dell'impugnazione stragiudiziale nei termini di decadenza, assistenza davanti all'Ispettorato Territoriale del Lavoro e stesura di verbali di conciliazione.",
      },
      {
        titolo: "Tutela in giudizio e prevenzione per imprese",
        descrizione:
          "Patrocinio nei ricorsi ex art. 414 c.p.c. presso la Sezione Lavoro del Tribunale di Latina e consulenza preventiva per la corretta gestione contrattuale aziendale.",
      },
    ],
    ufficiGiudiziari: [
      "Tribunale di Latina – Sezione Lavoro e Previdenza",
      "Ispettorato Territoriale del Lavoro di Latina",
      "Tribunale di Roma – Sezione Lavoro",
      "Corte d'Appello di Roma – Sezione Lavoro",
    ],
    faqs: [
      {
        q: "Entro quanto tempo va impugnato un licenziamento?",
        a: "Il licenziamento deve essere impugnato per iscritto entro 60 giorni dalla ricezione della comunicazione, a pena di decadenza; successivamente decorre il termine di 180 giorni per depositare il ricorso al Tribunale del Lavoro o comunicare la richiesta di conciliazione.",
      },
      {
        q: "È possibile recuperare stipendi arretrati e TFR se il datore di lavoro non paga?",
        a: "Sì. È possibile agire tramite diffida, ricorso per decreto ingiuntivo sul credito risultante da buste paga o CU, oppure con vertenza ordinaria davanti al Tribunale di Latina, accedendo in caso di insolvenza aziendale anche al Fondo di Garanzia INPS.",
      },
      {
        q: "Lo Studio assiste anche nei casi di demansionamento o lavoro sommerso?",
        a: "Sì. Valutiamo le prove documentali e testimoniali disponibili per chiedere il riconoscimento del corretto inquadramento contrattuale, delle differenze retributive e dell'eventuale risarcimento del danno professionale.",
      },
    ],
    chatPrompt:
      "Salve Avvocato Fusco, desidero una consulenza in materia di Diritto del Lavoro a Terracina.",
  },
  {
    slug: "immigrazione",
    iconKey: "immigrazione",
    title: "Immigrazione",
    heroImage: "/images/aree/area-immigrazione.webp",
    tag: "Verifica Requisiti",
    shortDesc:
      "Assistenza legale per l'ottenimento e il rinnovo di permessi di soggiorno, cittadinanza italiana e ricongiungimenti familiari per la comunità di Terracina e dell'agro pontino.",
    focus: "Tutela dei diritti dei cittadini stranieri e gestione pratica dei visti.",
    punti: [
      "Permesso di soggiorno e Rinnovi",
      "Ricongiungimento familiare",
      "Pratiche per Cittadinanza Italiana",
      "Ricorsi contro espulsioni e visti negati",
    ],
    seoTitle:
      "Avvocato Immigrazione Terracina | Permessi e Cittadinanza — Avv. Fusco",
    seoDescription:
      "Avvocato per immigrazione a Terracina e Latina: permessi di soggiorno, cittadinanza italiana, ricongiungimenti familiari e ricorsi. Avv. Anna Fusco.",
    keywords:
      "avvocato immigrazione terracina, permesso di soggiorno terracina, cittadinanza italiana latina, ricongiungimento familiare terracina, ricorso questura latina",
    h1: "Avvocato per Immigrazione e Cittadinanza a Terracina",
    serviceType: "Diritto dell'Immigrazione, Permessi di Soggiorno e Cittadinanza",
    intro: [
      "L'area di Terracina e dell'agro pontino ospita una comunità internazionale numerosa che necessita di supporto legale affidabile nei rapporti con Questura, Prefettura e Sportello Unico per l'Immigrazione. Lo Studio Legale Avv. Anna Fusco offre verifica dei requisiti e assistenza completa per titoli di soggiorno, ricongiungimenti e cittadinanza.",
      "Seguiamo ogni pratica con controllo preventivo dei documenti per evitare rigetti o ritardi amministrativi e interveniamo con ricorsi mirati dinanzi al Giudice di Pace, al Tribunale Ordinario o al TAR in caso di dinieghi, revoche, silenzi della Pubblica Amministrazione o provvedimenti di espulsione.",
    ],
    approccio: [
      {
        titolo: "Verifica requisiti e controllo documentale",
        descrizione:
          "Esame preliminare di residenza, reddito, idoneità alloggiativa e certificazioni estere prima dell'invio delle istanze telematiche di permesso o cittadinanza.",
      },
      {
        titolo: "Solleciti e tutela contro i ritardi",
        descrizione:
          "Redazione di diffide formali e azioni contro il silenzio inadempimento quando i tempi di definizione delle pratiche presso Questura o Ministero superano i limiti di legge.",
      },
      {
        titolo: "Ricorsi giurisdizionali",
        descrizione:
          "Impugnazione di dinieghi di visto, rifiuti o revoche del permesso di soggiorno e decreti di espulsione davanti alle autorità competenti di Terracina, Latina e Roma.",
      },
    ],
    ufficiGiudiziari: [
      "Giudice di Pace di Terracina e Latina",
      "Tribunale di Roma – Sezione Specializzata Immigrazione",
      "TAR Lazio (Roma e Latina)",
      "Questura e Prefettura di Latina (assistenza amministrativa)",
    ],
    faqs: [
      {
        q: "Cosa fare se la pratica di cittadinanza italiana o di rinnovo del permesso è ferma da molti mesi?",
        a: "Superati i termini previsti dalla legge è possibile presentare un atto di diffida formale e, se l'inerzia prosegue, promuovere un ricorso al TAR per ottenere una decisione dell'amministrazione in tempi certi.",
      },
      {
        q: "Si può fare ricorso contro il rigetto di un permesso di soggiorno o di un visto?",
        a: "Sì, ma i termini di impugnazione sono brevi e variano in base al tipo di provvedimento. È necessario rivolgersi subito allo Studio portando la copia notificata del decreto di rigetto.",
      },
      {
        q: "Lo Studio segue anche i ricongiungimenti familiari per residenti a Terracina e dintorni?",
        a: "Sì, verifichiamo i requisiti reddituali e alloggiativi richiesti dalla Prefettura di Latina e accompagniamo il richiedente fino al rilascio del nulla osta e del successivo permesso per motivi familiari.",
      },
    ],
    chatPrompt:
      "Salve Avvocato Fusco, vorrei verificare i requisiti per una pratica di Immigrazione o Cittadinanza a Terracina.",
  },
  {
    slug: "diritto-amministrativo",
    iconKey: "amministrativo",
    title: "Diritto Amministrativo",
    heroImage: "/images/aree/area-diritto-amministrativo.webp",
    shortDesc:
      "Rapporti con la Pubblica Amministrazione e gestione dei ricorsi dinanzi al TAR del Lazio (Sezione Distaccata di Latina e Roma) in materia edilizia, urbanistica, appalti e demanio.",
    focus: "Protezione del cittadino e dell'impresa nei ricorsi al TAR.",
    punti: [
      "Ricorsi al TAR Latina e TAR Roma",
      "Edilizia, urbanistica e titoli concessori",
      "Appalti pubblici e contenzioso amministrativo",
      "Pubblico impiego e controversie con enti locali",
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
      "I rapporti tra cittadini, imprese e Pubblica Amministrazione richiedono competenza specifica su termini perentori — in genere 60 giorni per il ricorso al TAR o 120 giorni per il ricorso straordinario — e conoscenza del processo amministrativo telematico (PAT). Lo Studio Legale Avv. Anna Fusco assiste privati, tecnici e aziende di Terracina e del litorale pontino davanti agli enti locali e alla giustizia amministrativa.",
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
];

export function getAreaBySlug(slug: string): AreaLegale | undefined {
  return areeLegali.find((area) => area.slug === slug);
}
