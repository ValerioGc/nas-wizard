// Wizard texts grouped by step, with shared controls in common.
export default {
  common: {
    back: 'Indietro',
    close: 'Chiudi',
    next: 'Avanti',
    retry: 'Riprova',
    loading: 'Caricamento in corso',
    configurationLoading: 'Lettura dello stato della configurazione',
    requestFailed: 'Operazione non riuscita. Il NAS non ha risposto.',
    stepOf: 'Passo {step} di {total}',
    password: {
      hide: 'Nascondi password',
      show: 'Mostra password',
    },
    alerts: {
      info: 'Informazione',
      success: 'Operazione riuscita',
      warning: 'Avviso',
      error: 'Errore',
    },
  },
  welcome: {
    title: 'Configurazione iniziale',
    intro:
      'Configurazione guidata di account amministratore, rete e dischi, seguita dall’installazione dei servizi.',
    configure: 'Configura',
  },
  account: {
    title: 'Account amministratore',
    intro: 'Credenziali per l’accesso al NAS e la gestione delle impostazioni.',
    fields: {
      username: 'Nome utente',
      password: 'Password',
      confirmPassword: 'Conferma della password',
    },
    validation: {
      required: 'È necessario inserire {field}.',
      length: 'Sono richiesti da {min} a {max} caratteri.',
      username: 'il nome utente',
      password: 'la password',
      usernameCharacters:
        'Il nome inizia con una lettera o un trattino basso e contiene lettere, numeri, punti, trattini o trattini bassi.',
      usernameUnavailable: 'Nome riservato dal sistema operativo.',
      passwordMismatch: 'Le due password non coincidono.',
    },
  },
  appearance: {
    title: 'Nome, lingua e tema',
    intro:
      'Nome del NAS in rete, lingua e tema dell’interfaccia, modificabili in seguito dalle impostazioni.',
    name: {
      label: 'Nome del NAS',
      invalid:
        'Fino a 63 caratteri tra lettere, numeri e trattini, senza trattino iniziale o finale.',
      address: 'Nella rete locale il NAS sarà raggiungibile anche da {host}.',
    },
    language: {
      label: 'Lingua',
      options: {
        it: 'Italiano',
        en: 'English',
      },
    },
    theme: {
      label: 'Tema',
      options: {
        system: 'Sistema',
        light: 'Chiaro',
        dark: 'Scuro',
      },
    },
  },
  network: {
    title: 'Connessione di rete',
    intro:
      'Connessione del NAS alla rete locale, via cavo o Wi-Fi. Con il cavo collegato il Wi-Fi è facoltativo.',
    connectedTo: 'Collegato a {name}',
    wiredConnection: 'rete via cavo',
    password: 'Password di rete',
    noNetworks: 'Nessuna rete Wi-Fi trovata',
    scan: 'Cerca reti',
    scanning: 'Ricerca delle reti in corso',
    security: 'Sicurezza',
    fixed:
      'Gestione della rete non disponibile in questa installazione, resta attiva la connessione attuale.',
    connect: 'Collega',
    connecting: 'Collegamento in corso',
    wifiNote: {
      noDevice: 'Nessuna scheda di rete Wi-Fi rilevata',
      noNetworkManager: 'Gestione delle reti Wi-Fi non disponibile sul NAS',
      unavailable: 'Elenco delle reti Wi-Fi non disponibile',
    },
  },
  disks: {
    title: 'Dischi dati',
    intro:
      'Dischi vuoti da inizializzare per i dati. I dischi che contengono già dati restano invariati e sono disponibili nell’app File. Il passaggio è facoltativo.',
    none: 'Nessun disco dati vuoto collegato.',
    state: {
      inUse: 'In uso',
      empty: 'Vuoto',
      erasing: 'Da inizializzare',
    },
    inUseHint: 'Il disco contiene dati e non viene modificato.',
    options: {
      keep: 'Lascia così',
      plain: 'Inizializza',
    },
    warning: 'L’inizializzazione cancella tutto il contenuto del disco.',
    encryptionNote:
      'I dischi vengono inizializzati senza cifratura. La cifratura si attiva dopo l’accesso, dall’app Dischi, e cancella il contenuto del disco, quindi va eseguita prima di copiarvi i dati.',
  },
  token: {
    title: 'Token delle release',
    intro:
      'Token GitHub per il download di gateway, launcher e applicazioni da repository privati. Dopo il salvataggio non è più visualizzabile.',
    field: 'Token',
    invalid: 'Il token non può contenere spazi.',
    check: 'Verifica',
    emptyNote: 'Senza token è possibile scaricare solo release pubbliche.',
    set: 'Impostato',
    notSet: 'Nessuno',
    access: {
      ok: 'Accessibile',
      refused: 'Token rifiutato',
      forbidden: 'Permessi mancanti',
      missing: 'Release assente o repository non accessibile',
      unreachable: 'Non raggiungibile',
    },
  },
  summary: {
    title: 'Riepilogo',
    intro: 'Riepilogo delle scelte da confermare.',
    connection: 'Connessione',
    noConnection: 'Non connessa',
    passwordSet: 'Impostata',
    complete: 'Completa',
    installNote: 'Dopo la conferma vengono installati i componenti del NAS.',
    failed: 'Configurazione non avviata ({reason}).',
    disks: {
      label: 'Dischi da inizializzare',
      none: 'Nessuno',
    },
  },
  install: {
    title: 'Installazione del NAS',
    intro:
      'Installazione dei componenti del NAS in corso. L’operazione può richiedere alcuni minuti e al termine si apre la pagina di accesso.',
    failed: 'Passaggio non riuscito. Il pulsante Riprova riprende l’installazione da questo punto.',
    reason: 'Causa tecnica',
    simulated: 'Configurazione simulata, nessuna installazione eseguita.',
    handover: 'Apertura dell’interfaccia del NAS in corso',
    steps: {
      downloadGateway: 'Download del gateway',
      downloadUi: 'Download del launcher',
      installGateway: 'Installazione del gateway',
      installUi: 'Installazione del launcher',
      configure: 'Token, utente del terminale e dischi dati',
      disks: 'Inizializzazione dei dischi dati',
      account: 'Account del NAS',
      certificate: 'Autorità HTTPS del NAS',
      complete: 'Nome, lingua e tema del NAS',
      handover: 'Avvio del gateway',
    },
    details: {
      version: 'versione {version}',
      none: 'nessuno',
      simulated: 'simulato',
      alreadyThere: 'già presente',
      alreadyConfigured: 'già configurato',
      ready: '{device} pronto',
    },
    states: {
      pending: 'In attesa',
      done: 'Completato',
      failed: 'Non riuscito',
    },
  },
  certificate: {
    title: 'Certificato HTTPS del NAS',
    loading: 'Lettura del certificato in corso',
    simulated: 'Configurazione simulata, nessun certificato disponibile.',
    authority: {
      title: 'Autorità del NAS',
      note: 'Autorità che firma il certificato HTTPS del NAS. Installata come attendibile nel sistema o nel browser, evita l’avviso di connessione non sicura.',
      download: 'Scarica il certificato dell’autorità',
    },
    ssh: {
      title: 'Accesso SSH',
      note: 'Al termine della configurazione l’accesso SSH è disattivato. Si attiva nel Centro sicurezza, sezione Accesso SSH.',
    },
    goToLogin: 'Vai all’accesso',
  },
} as const;
