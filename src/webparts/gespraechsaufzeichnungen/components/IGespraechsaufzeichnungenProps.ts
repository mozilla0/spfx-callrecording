import type { RecordingService } from '../services/RecordingService';

export interface IGespraechsaufzeichnungenProps {
  service: RecordingService;
  /** https://tenant.sharepoint.com – für die Datei-URLs */
  origin: string;
  userDisplayName: string;
  version: string;
}
