import { SPHttpClient, type SPHttpClientResponse } from '@microsoft/sp-http';

/** Eine Aufnahme aus der Bibliothek (Spalten setzt der SBC beim Hochladen) */
export interface IRecording {
  id: number;
  fileName: string;
  fileRef: string;
  start?: Date;
  direction: string;
  from: string;
  to: string;
  seconds: number;
  teamsNumber: string;
  teamsUser: string;
  teamsName: string;
  node: string;
  callId: string;
}

interface IListItem {
  Id: number;
  FileLeafRef: string;
  FileRef: string;
  Beginn?: string;
  Richtung?: string;
  Von?: string;
  Nach?: string;
  Dauer?: number;
  TeamsNummer?: string;
  TeamsBenutzer?: string;
  TeamsName?: string;
  Knoten?: string;
  GespraechsId?: string;
  Created?: string;
}

const FIELDS: string[] = [
  'Id', 'FileLeafRef', 'FileRef', 'Beginn', 'Richtung', 'Von', 'Nach', 'Dauer',
  'TeamsNummer', 'TeamsBenutzer', 'TeamsName', 'Knoten', 'GespraechsId', 'Created'
];

/** Liest die Aufnahmen; SharePoint liefert nur, was der angemeldete Benutzer sehen darf. */
export class RecordingService {
  public constructor(
    private readonly http: SPHttpClient,
    public readonly siteUrl: string,
    private readonly library: string
  ) {}

  private listUrl(): string {
    const title = this.library.replace(/'/g, "''");
    return `${this.siteUrl}/_api/web/lists/getbytitle('${encodeURIComponent(title)}')`;
  }

  /** Aufnahmen seit `since` (neueste zuerst), höchstens 2000 */
  public async list(since?: Date): Promise<IRecording[]> {
    const filter = since
      ? `&$filter=FSObjType eq 0 and Created ge datetime'${since.toISOString()}'`
      : '&$filter=FSObjType eq 0';
    let url: string | undefined =
      `${this.listUrl()}/items?$select=${FIELDS.join(',')}${filter}&$orderby=Created desc&$top=500`;
    const out: IRecording[] = [];
    while (url && out.length < 2000) {
      const res: SPHttpClientResponse = await this.http.get(url, SPHttpClient.configurations.v1, {
        headers: { Accept: 'application/json;odata=nometadata' }
      });
      if (res.status === 404) {
        throw new Error(`Bibliothek «${this.library}» auf ${this.siteUrl} nicht gefunden oder kein Zugriff.`);
      }
      if (!res.ok) {
        throw new Error(`SharePoint antwortet mit ${res.status} ${res.statusText}`);
      }
      const data: { value: IListItem[]; 'odata.nextLink'?: string } = await res.json();
      out.push(...data.value.map(toRecording));
      url = data['odata.nextLink'];
    }
    return out;
  }

  /** Darf der Benutzer alle Aufnahmen sehen (Besitzer der Site)? */
  public async canManage(): Promise<boolean> {
    try {
      const res = await this.http.get(
        `${this.listUrl()}/EffectiveBasePermissions`,
        SPHttpClient.configurations.v1,
        { headers: { Accept: 'application/json;odata=nometadata' } }
      );
      if (!res.ok) return false;
      const p: { High: string; Low: string } = await res.json();
      // ManageLists = Bit 11 (0x800) im unteren Teil
      return (Number(p.Low) & 0x800) !== 0;
    } catch {
      return false;
    }
  }
}

function toRecording(i: IListItem): IRecording {
  const start = i.Beginn || i.Created;
  return {
    id: i.Id,
    fileName: i.FileLeafRef,
    fileRef: i.FileRef,
    start: start ? new Date(start) : undefined,
    direction: i.Richtung || '',
    from: i.Von || '',
    to: i.Nach || '',
    seconds: i.Dauer || 0,
    teamsNumber: i.TeamsNummer || '',
    teamsUser: i.TeamsBenutzer || '',
    teamsName: i.TeamsName || '',
    node: i.Knoten || '',
    callId: i.GespraechsId || ''
  };
}
