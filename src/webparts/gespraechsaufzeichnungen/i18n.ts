/**
 * Texte der App in Deutsch, Englisch, Französisch und Italienisch.
 * Die Sprache kommt aus Teams bzw. SharePoint. Alle Sprachen brauchen dieselben
 * Schlüssel wie Deutsch, sonst bricht der Build ab.
 */

export type Language = 'de' | 'en' | 'fr' | 'it';

const de = {
  title: 'Gesprächsaufzeichnungen',
  mine: 'Meine Aufzeichnungen',
  all: 'Alle Aufzeichnungen',
  refresh: 'Aktualisieren',
  period: 'Zeitraum',
  last7: 'Letzte 7 Tage',
  last30: 'Letzte 30 Tage',
  last90: 'Letzte 90 Tage',
  allTime: 'Alle',
  direction: 'Richtung',
  allDirections: 'Alle',
  incoming: 'Eingehend',
  outgoing: 'Ausgehend',
  search: 'Suche',
  searchPlaceholder: 'Nummer oder Name',
  loading: 'Lädt …',
  count: '{0} Aufzeichnungen',
  empty: 'Keine Aufzeichnungen im gewählten Zeitraum.',
  date: 'Datum',
  counterpart: 'Gegenseite',
  teamsUser: 'Teams-Benutzer',
  duration: 'Dauer',
  actions: 'Aktionen',
  hidden: 'unterdrückt',
  close: 'Schliessen',
  listen: 'Anhören',
  download: 'Herunterladen',
  stereo: 'Stereo: links Anrufer, rechts Angerufener',
  abroad: 'Ausland',
  domestic: 'Inland',
  version: 'Version {0}',
  libraryMissing: 'Bibliothek «{0}» auf {1} nicht gefunden oder kein Zugriff.',
  sharepointError: 'SharePoint antwortet mit {0} {1}'
};

export type Key = keyof typeof de;
type Strings = Record<Key, string>;

const en: Strings = {
  title: 'Call recordings',
  mine: 'My recordings',
  all: 'All recordings',
  refresh: 'Refresh',
  period: 'Period',
  last7: 'Last 7 days',
  last30: 'Last 30 days',
  last90: 'Last 90 days',
  allTime: 'All',
  direction: 'Direction',
  allDirections: 'All',
  incoming: 'Incoming',
  outgoing: 'Outgoing',
  search: 'Search',
  searchPlaceholder: 'Number or name',
  loading: 'Loading …',
  count: '{0} recordings',
  empty: 'No recordings in the selected period.',
  date: 'Date',
  counterpart: 'Other party',
  teamsUser: 'Teams user',
  duration: 'Duration',
  actions: 'Actions',
  hidden: 'withheld',
  close: 'Close',
  listen: 'Listen',
  download: 'Download',
  stereo: 'Stereo: caller on the left, called party on the right',
  abroad: 'International',
  domestic: 'Domestic',
  version: 'Version {0}',
  libraryMissing: 'Library "{0}" on {1} not found or no access.',
  sharepointError: 'SharePoint answers with {0} {1}'
};

const fr: Strings = {
  title: 'Enregistrements d’appels',
  mine: 'Mes enregistrements',
  all: 'Tous les enregistrements',
  refresh: 'Actualiser',
  period: 'Période',
  last7: '7 derniers jours',
  last30: '30 derniers jours',
  last90: '90 derniers jours',
  allTime: 'Tout',
  direction: 'Direction',
  allDirections: 'Toutes',
  incoming: 'Entrant',
  outgoing: 'Sortant',
  search: 'Recherche',
  searchPlaceholder: 'Numéro ou nom',
  loading: 'Chargement …',
  count: '{0} enregistrements',
  empty: 'Aucun enregistrement dans la période choisie.',
  date: 'Date',
  counterpart: 'Correspondant',
  teamsUser: 'Utilisateur Teams',
  duration: 'Durée',
  actions: 'Actions',
  hidden: 'masqué',
  close: 'Fermer',
  listen: 'Écouter',
  download: 'Télécharger',
  stereo: 'Stéréo : appelant à gauche, appelé à droite',
  abroad: 'Étranger',
  domestic: 'Suisse',
  version: 'Version {0}',
  libraryMissing: 'Bibliothèque « {0} » introuvable sur {1} ou accès refusé.',
  sharepointError: 'SharePoint répond avec {0} {1}'
};

const it: Strings = {
  title: 'Registrazioni delle chiamate',
  mine: 'Le mie registrazioni',
  all: 'Tutte le registrazioni',
  refresh: 'Aggiorna',
  period: 'Periodo',
  last7: 'Ultimi 7 giorni',
  last30: 'Ultimi 30 giorni',
  last90: 'Ultimi 90 giorni',
  allTime: 'Tutto',
  direction: 'Direzione',
  allDirections: 'Tutte',
  incoming: 'In entrata',
  outgoing: 'In uscita',
  search: 'Cerca',
  searchPlaceholder: 'Numero o nome',
  loading: 'Caricamento …',
  count: '{0} registrazioni',
  empty: 'Nessuna registrazione nel periodo scelto.',
  date: 'Data',
  counterpart: 'Interlocutore',
  teamsUser: 'Utente Teams',
  duration: 'Durata',
  actions: 'Azioni',
  hidden: 'nascosto',
  close: 'Chiudi',
  listen: 'Ascolta',
  download: 'Scarica',
  stereo: 'Stereo: chiamante a sinistra, chiamato a destra',
  abroad: 'Estero',
  domestic: 'Svizzera',
  version: 'Versione {0}',
  libraryMissing: 'Raccolta «{0}» su {1} non trovata o accesso negato.',
  sharepointError: 'SharePoint risponde con {0} {1}'
};

const TEXTS: Record<Language, Strings> = { de, en, fr, it };
let current: Language = 'de';

export function languageOf(tag?: string): Language {
  const l = (tag || '').toLowerCase().split(/[-_]/)[0];
  return l === 'en' || l === 'fr' || l === 'it' ? l : 'de';
}

export function setLanguage(tag?: string): void {
  current = languageOf(tag);
}

/** Locale für Zahlen (Schweizer Format) */
export function locale(): string {
  return current === 'en' ? 'en-GB' : `${current}-CH`;
}

/** Text in der aktuellen Sprache, Platzhalter {0}, {1} … */
export function t(key: Key, ...args: Array<string | number>): string {
  return (TEXTS[current][key] || de[key]).replace(/\{(\d+)\}/g, (_, i: string) => String(args[Number(i)] ?? ''));
}
