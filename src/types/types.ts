export type Locale = 'it' | 'en';

// Translation branches contain either text or nested groups of texts.
export interface TranslationCatalog {
  [key: string]: string | TranslationCatalog;
}

export type Theme = 'system' | 'light' | 'dark';

export type AlertTone = 'info' | 'success' | 'warning' | 'error';

export interface WizardNetwork {
  ssid: string;
  signal: number;
  security: string;
  known: boolean;
}

export interface WizardNetworks {
  connection: { kind: 'lan' | 'wifi'; connected: boolean; ssid: string | null };
  wifi: WizardNetwork[];
  canConnect: boolean;
  wifiNote: 'noDevice' | 'noNetworkManager' | 'unavailable' | null;
}

export type Phase = 'collecting' | 'installing' | 'ready' | 'done' | 'failed';

export type StepId =
  | 'download_gateway'
  | 'download_ui'
  | 'install_gateway'
  | 'install_ui'
  | 'configure'
  | 'disks'
  | 'account'
  | 'certificate'
  | 'complete'
  | 'handover';

export interface InstallStep {
  id: StepId;
  state: 'pending' | 'running' | 'done' | 'failed';
  detail: string;
}

export interface WizardState {
  phase: Phase;
  steps: InstallStep[];
  simulated: boolean;
  version: string;
}

export interface RepositoryAccess {
  repository: string;
  access: 'ok' | 'refused' | 'forbidden' | 'missing' | 'unreachable';
}

export interface Configuration {
  username: string;
  password: string;
  language: Locale;
  theme: Theme;
  nasName: string;
  token?: string;
  disks?: DiskChoice[];
}

export interface WizardDisk {
  device: string;
  size: number;
  model: string | null;
  identity: string;
  empty: boolean;
}

export interface WizardDisks {
  enabled: boolean;
  disks: WizardDisk[];
}

export type DiskPlan = 'keep' | 'plain';

export interface DiskChoice {
  device: string;
  identity: string;
}

export interface CertificateOffer {
  caPem: string | null;
}
