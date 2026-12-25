// Wizard texts grouped by step, with shared controls in common.
export default {
  common: {
    back: 'Back',
    close: 'Close',
    next: 'Next',
    retry: 'Retry',
    loading: 'Loading',
    configurationLoading: 'Reading the state of the configuration',
    requestFailed: 'Operation failed. The NAS did not answer.',
    stepOf: 'Step {step} of {total}',
    password: {
      hide: 'Hide password',
      show: 'Show password',
    },
    alerts: {
      info: 'Information',
      success: 'Successful operation',
      warning: 'Warning',
      error: 'Error',
    },
  },
  welcome: {
    title: 'Initial setup',
    intro:
      'Guided setup of administrator account, network and disks, followed by the installation of the services.',
    configure: 'Configure',
  },
  account: {
    title: 'Administrator account',
    intro: 'Credentials to sign in to the NAS and manage its settings.',
    fields: {
      username: 'Username',
      password: 'Password',
      confirmPassword: 'Password confirmation',
    },
    validation: {
      required: 'Entering {field} is required.',
      length: 'Between {min} and {max} characters are required.',
      username: 'the username',
      password: 'the password',
      usernameCharacters:
        'The name starts with a letter or an underscore and contains letters, numbers, dots, hyphens or underscores.',
      usernameUnavailable: 'Name reserved by the operating system.',
      passwordMismatch: 'The two passwords do not match.',
    },
  },
  appearance: {
    title: 'Name, language and theme',
    intro:
      'Network name of the NAS, language and theme of the interface. They can be changed later in the settings.',
    name: {
      label: 'Name of the NAS',
      invalid:
        'Up to 63 characters among letters, numbers and hyphens, without a leading or trailing hyphen.',
      address: 'On the local network the NAS will also be reachable at {host}.',
    },
    language: {
      label: 'Language',
      options: {
        it: 'Italiano',
        en: 'English',
      },
    },
    theme: {
      label: 'Theme',
      options: {
        system: 'System',
        light: 'Light',
        dark: 'Dark',
      },
    },
  },
  network: {
    title: 'Network connection',
    intro:
      'Connection of the NAS to the local network, wired or Wi-Fi. With the cable plugged in, Wi-Fi is optional.',
    connectedTo: 'Connected to {name}',
    wiredConnection: 'wired network',
    password: 'Network password',
    noNetworks: 'No Wi-Fi network found',
    scan: 'Scan networks',
    scanning: 'Looking for networks',
    security: 'Security',
    fixed:
      'Network management not available in this installation, the current connection stays active.',
    connect: 'Connect',
    connecting: 'Connecting',
    wifiNote: {
      noDevice: 'No Wi-Fi network adapter found',
      noNetworkManager: 'Wi-Fi management unavailable on the NAS',
      unavailable: 'Wi-Fi network list unavailable',
    },
  },
  disks: {
    title: 'Data disks',
    intro:
      'Empty disks to initialize for data. Disks that already hold data stay unchanged and are available in the Files app. This step is optional.',
    none: 'No empty data disk is connected.',
    state: {
      inUse: 'In use',
      empty: 'Empty',
      erasing: 'To initialize',
    },
    inUseHint: 'The disk holds data and is left untouched.',
    options: {
      keep: 'Leave as it is',
      plain: 'Initialize',
    },
    warning: 'Initialization erases all the content of the disk.',
    encryptionNote:
      'The disks are initialized without encryption. Encryption is turned on after the sign-in, from the Disks app, and erases the content of the disk, so it has to be done before copying data onto it.',
  },
  token: {
    title: 'Release token',
    intro:
      'GitHub token to download gateway, launcher and applications from private repositories. Once saved it cannot be displayed.',
    field: 'Token',
    invalid: 'The token cannot contain spaces.',
    check: 'Check',
    emptyNote: 'Without a token only public releases can be downloaded.',
    set: 'Set',
    notSet: 'None',
    access: {
      ok: 'Readable',
      refused: 'Token refused',
      forbidden: 'Missing permissions',
      missing: 'No release, or repository not accessible',
      unreachable: 'Unreachable',
    },
  },
  summary: {
    title: 'Summary',
    intro: 'Summary of the choices to confirm.',
    connection: 'Connection',
    noConnection: 'Not connected',
    passwordSet: 'Set',
    complete: 'Complete',
    installNote: 'Once confirmed, the components of the NAS are installed.',
    failed: 'Configuration not started ({reason}).',
    disks: {
      label: 'Disks to initialize',
      none: 'None',
    },
  },
  install: {
    title: 'Installing the NAS',
    intro:
      'Installation of the NAS components in progress. It can take a few minutes, then the sign-in page opens.',
    failed: 'Step failed. Retry resumes the installation from this point.',
    reason: 'Technical cause',
    simulated: 'Simulated configuration, nothing installed.',
    handover: 'Opening the interface of the NAS',
    steps: {
      downloadGateway: 'Downloading the gateway',
      downloadUi: 'Downloading the launcher',
      installGateway: 'Installing the gateway',
      installUi: 'Installing the launcher',
      configure: 'Token, user of the terminal and data disks',
      disks: 'Initialization of the data disks',
      account: 'Account of the NAS',
      certificate: 'HTTPS authority of the NAS',
      complete: 'Name, language and theme of the NAS',
      handover: 'Starting the gateway',
    },
    details: {
      version: 'version {version}',
      none: 'none',
      simulated: 'simulated',
      alreadyThere: 'already there',
      alreadyConfigured: 'already configured',
      ready: '{device} ready',
    },
    states: {
      pending: 'Waiting',
      done: 'Done',
      failed: 'Failed',
    },
  },
  certificate: {
    title: 'HTTPS certificate of the NAS',
    loading: 'Reading the certificate',
    simulated: 'Simulated configuration, no certificate available.',
    authority: {
      title: 'Authority of the NAS',
      note: 'Authority that signs the HTTPS certificate of the NAS. Once installed as trusted in the system or in the browser, it avoids the insecure connection warning.',
      download: 'Download the certificate of the authority',
    },
    ssh: {
      title: 'SSH access',
      note: 'SSH access is off at the end of the configuration. It can be turned on in Security Center, SSH access section.',
    },
    goToLogin: 'Go to sign-in',
  },
} as const;
