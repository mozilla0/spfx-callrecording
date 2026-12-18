import * as React from 'react';
import styles from './Gespraechsaufzeichnungen.module.scss';
import type { IGespraechsaufzeichnungenProps } from './IGespraechsaufzeichnungenProps';
import type { IRecording } from '../services/RecordingService';
import { locale, t } from '../i18n';

type Period = '7' | '30' | '90' | 'all';
type Direction = '' | 'in' | 'out';

const pad = (n: number): string => (n < 10 ? '0' : '') + String(n);
const dateCH = (d: Date): string => `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()}`;
const timeCH = (d: Date): string => `${pad(d.getHours())}:${pad(d.getMinutes())}`;
const duration = (s: number): string =>
  s >= 3600 ? `${Math.floor(s / 3600)}:${pad(Math.floor((s % 3600) / 60))}:${pad(s % 60)}` : `${Math.floor(s / 60)}:${pad(s % 60)}`;

/** Externe Nummer und Richtung aus Sicht des Teams-Benutzers */
function counterpart(r: IRecording): { number: string; incoming: boolean } {
  const incoming = r.direction.startsWith('Provider');
  return { number: incoming ? r.from : r.to, incoming };
}

function isForeign(number: string): boolean {
  const n = number.replace(/\s/g, '');
  if (n.startsWith('+')) return !n.startsWith('+41');
  if (n.startsWith('00')) return !n.startsWith('0041');
  return false;
}

const RegionIcon: React.FC<{ number: string }> = ({ number }) => {
  if (!/\d/.test(number)) return null;
  return isForeign(number) ? (
    <svg className={styles.globe} viewBox="0 0 16 16" width="15" height="15" aria-label={t('abroad')} role="img">
      <circle cx="8" cy="8" r="6.5" />
      <ellipse cx="8" cy="8" rx="2.8" ry="6.5" />
      <path d="M1.5 8h13M2.6 4.6h10.8M2.6 11.4h10.8" />
    </svg>
  ) : (
    <svg className={styles.swiss} viewBox="0 0 16 16" width="15" height="15" aria-label={t('domestic')} role="img">
      <rect width="16" height="16" rx="3" />
      <path d="M6.5 3h3v3.5H13v3H9.5V13h-3V9.5H3v-3h3.5z" />
    </svg>
  );
};

const Gespraechsaufzeichnungen: React.FC<IGespraechsaufzeichnungenProps> = (props) => {
  const { service, origin, version } = props;
  const [period, setPeriod] = React.useState<Period>('30');
  const [direction, setDirection] = React.useState<Direction>('');
  const [query, setQuery] = React.useState<string>('');
  const [items, setItems] = React.useState<IRecording[]>([]);
  const [loading, setLoading] = React.useState<boolean>(true);
  const [error, setError] = React.useState<string>('');
  const [playing, setPlaying] = React.useState<number | undefined>(undefined);
  const [manager, setManager] = React.useState<boolean>(false);

  const load = React.useCallback(async (): Promise<void> => {
    setLoading(true);
    setError('');
    try {
      const since = period === 'all' ? undefined : new Date(Date.now() - Number(period) * 86400000);
      setItems(await service.list(since));
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
      setItems([]);
    } finally {
      setLoading(false);
    }
  }, [service, period]);

  React.useEffect(() => {
    load().catch(() => undefined);
  }, [load]);

  React.useEffect(() => {
    service.canManage().then(setManager).catch(() => setManager(false));
  }, [service]);

  const q = query.replace(/\s/g, '').toLowerCase();
  const shown = items.filter((r) => {
    const c = counterpart(r);
    if (direction === 'in' && !c.incoming) return false;
    if (direction === 'out' && c.incoming) return false;
    if (!q) return true;
    return [r.from, r.to, r.teamsName, r.teamsUser].some((v) => v.replace(/\s/g, '').toLowerCase().includes(q));
  });

  const fileUrl = (r: IRecording): string => origin + r.fileRef.split('/').map(encodeURIComponent).join('/');

  return (
    <section className={styles.app}>
      <header className={styles.head}>
        <div>
          <div className={styles.eyebrow}>{manager ? t('all') : t('mine')}</div>
          <h2 className={styles.title}>{t('title')}</h2>
        </div>
        <button type="button" className={styles.secondary} onClick={() => { load().catch(() => undefined); }} disabled={loading}>
          {t('refresh')}
        </button>
      </header>

      <div className={styles.toolbar}>
        <label>
          {t('period')}
          <select value={period} onChange={(e) => setPeriod(e.target.value as Period)}>
            <option value="7">{t('last7')}</option>
            <option value="30">{t('last30')}</option>
            <option value="90">{t('last90')}</option>
            <option value="all">{t('allTime')}</option>
          </select>
        </label>
        <label>
          {t('direction')}
          <select value={direction} onChange={(e) => setDirection(e.target.value as Direction)}>
            <option value="">{t('allDirections')}</option>
            <option value="in">{t('incoming')}</option>
            <option value="out">{t('outgoing')}</option>
          </select>
        </label>
        <label className={styles.grow}>
          {t('search')}
          <input type="search" value={query} placeholder={t('searchPlaceholder')} onChange={(e) => setQuery(e.target.value)} />
        </label>
        <span className={styles.count}>{loading ? t('loading') : t('count', shown.length.toLocaleString(locale()))}</span>
      </div>

      {error && <div className={styles.error} role="alert">{error}</div>}

      {!loading && !error && shown.length === 0 && (
        <p className={styles.empty}>{t('empty')}</p>
      )}

      {shown.length > 0 && (
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>{t('date')}</th>
                <th>{t('direction')}</th>
                <th>{t('counterpart')}</th>
                {manager && <th>{t('teamsUser')}</th>}
                <th>{t('duration')}</th>
                <th aria-label={t('actions')} />
              </tr>
            </thead>
            <tbody>
              {shown.map((r) => {
                const c = counterpart(r);
                const open = playing === r.id;
                return (
                  <React.Fragment key={r.id}>
                    <tr className={open ? styles.open : undefined}>
                      <td>{r.start ? `${dateCH(r.start)} ${timeCH(r.start)}` : '–'}</td>
                      <td>
                        <span className={c.incoming ? styles.pillIn : styles.pillOut}>{c.incoming ? t('incoming') : t('outgoing')}</span>
                      </td>
                      <td className={styles.num}>
                        <RegionIcon number={c.number} />
                        {c.number || t('hidden')}
                      </td>
                      {manager && <td>{r.teamsName || r.teamsUser || r.teamsNumber || '–'}</td>}
                      <td>{r.seconds ? duration(r.seconds) : '–'}</td>
                      <td className={styles.actions}>
                        <button type="button" className={styles.primary} onClick={() => setPlaying(open ? undefined : r.id)} aria-expanded={open}>
                          {open ? t('close') : t('listen')}
                        </button>
                        <a className={styles.secondary} href={`${fileUrl(r)}?download=1`} download={r.fileName}>
                          {t('download')}
                        </a>
                      </td>
                    </tr>
                    {open && (
                      <tr className={styles.playerRow}>
                        <td colSpan={manager ? 6 : 5}>
                          <audio controls autoPlay src={fileUrl(r)} className={styles.audio} />
                          <span className={styles.hint}>{t('stereo')}</span>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <footer className={styles.foot}>{t('version', version)}</footer>
    </section>
  );
};

export default Gespraechsaufzeichnungen;
