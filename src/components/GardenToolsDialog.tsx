import React, { useMemo, useState } from 'react';
import {
  Archive,
  Calendar,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Download,
  ExternalLink,
  FileSpreadsheet,
  Printer,
  RefreshCw,
  RotateCcw,
  Share2,
  ShoppingBag,
  SlidersHorizontal,
  Trash2,
  Upload,
} from 'lucide-react';
import { AppDialog } from './AppDialog';
import { GardenSettings, SeasonArchive, Tower } from '../types';
import { buildSeedShoppingList, getUpcomingHarvests } from '../utils/gardenHelpers';
import { buildGardenIcs } from '../utils/icsExport';
import { ShareScope, sharePlanLink } from '../utils/share';
import {
  DEFAULT_GOOGLE_CLIENT_ID,
  createGreenStalkSpreadsheet,
  pullTowersFromGoogleSheet,
  requestGoogleAccessToken,
  syncTowersToGoogleSheet,
} from '../utils/googleSheetsApi';
import {
  parseCsvToTowers,
  towersToCsv,
  towersToStyledHtml,
  towersToTsv,
} from '../utils/sheetsHelpers';
import { trackEvent } from '../utils/analytics';

interface GardenToolsDialogProps {
  open: boolean;
  towers: Tower[];
  activeTower: Tower;
  seasons: SeasonArchive[];
  seedChecks: Record<string, boolean>;
  settings: GardenSettings;
  onSaveSettings: (next: GardenSettings) => void;
  onClose: () => void;
  onToggleSeedCheck: (key: string) => void;
  onClearSeedChecks: () => void;
  onSaveSeason: (name: string) => void;
  onRestoreSeason: (season: SeasonArchive) => void;
  onDeleteSeason: (id: string) => void;
  onImportTowers: (towers: Tower[]) => void;
  onPrintMap: () => void;
  googleClientId: string;
  googleAccessToken: string | null;
  linkedSheet: { spreadsheetId: string; sheetId: number; spreadsheetUrl: string } | null;
  autoSyncSheet: boolean;
  sheetSyncError?: string | null;
  onSaveGoogleConfig: (cfg: {
    clientId?: string;
    accessToken?: string | null;
    linkedSheet?: { spreadsheetId: string; sheetId: number; spreadsheetUrl: string } | null;
    autoSync?: boolean;
  }) => void;
}

type ToolsTab = 'seeds' | 'harvests' | 'sheets' | 'seasons' | 'care' | 'backup';

export const GardenToolsDialog: React.FC<GardenToolsDialogProps> = ({
  open,
  towers,
  activeTower,
  seasons,
  seedChecks,
  settings,
  onSaveSettings,
  onClose,
  onToggleSeedCheck,
  onClearSeedChecks,
  onSaveSeason,
  onRestoreSeason,
  onDeleteSeason,
  onImportTowers,
  onPrintMap,
  googleClientId,
  googleAccessToken,
  linkedSheet,
  autoSyncSheet,
  sheetSyncError,
  onSaveGoogleConfig,
}) => {
  const [tab, setTab] = useState<ToolsTab>('seeds');
  const [seasonName, setSeasonName] = useState('');
  const [shareFeedback, setShareFeedback] = useState<{ scope: ShareScope; text: string } | null>(null);
  const [copiedTsv, setCopiedTsv] = useState(false);
  const [showOAuthSetup, setShowOAuthSetup] = useState(false);
  const [syncingNow, setSyncingNow] = useState(false);
  const [sheetUrl, setSheetUrl] = useState('');
  const [sheetStatus, setSheetStatus] = useState<{ text: string; tone: 'ok' | 'error' } | null>(null);
  const [importError, setImportError] = useState<string | null>(null);

  const effectiveClientId = DEFAULT_GOOGLE_CLIENT_ID || googleClientId.trim();

  const seedList = useMemo(() => buildSeedShoppingList(towers), [towers]);
  const upcomingHarvests = useMemo(() => getUpcomingHarvests(towers), [towers]);

  function handleDownloadIcs() {
    trackEvent('ics_export');
    const ics = buildGardenIcs(towers, settings);
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `tiergrow-calendar-${new Date().toISOString().slice(0, 10)}.ics`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function handleExportJson() {
    trackEvent('json_export');
    const payload = {
      version: 1,
      exportedAt: new Date().toISOString(),
      towers,
      seasons,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `tiergrow-plan-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  async function handleShare(scope: ShareScope) {
    const target = scope === 'tower' ? [activeTower] : towers;
    const { result, url } = await sharePlanLink(target, scope);
    if (result === 'cancelled') return;
    if (result === 'shared') {
      setShareFeedback({ scope, text: 'Link Shared!' });
    } else if (result === 'copied') {
      setShareFeedback({ scope, text: 'Link Copied!' });
    } else {
      window.location.hash = new URL(url).hash;
      setShareFeedback({ scope, text: 'Link in Address Bar' });
    }
    setTimeout(() => setShareFeedback(null), 2500);
  }

  async function handleImportFile(e: React.ChangeEvent<HTMLInputElement>) {
    setImportError(null);
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const importedTowers = Array.isArray(parsed) ? parsed : parsed?.towers;
      if (!Array.isArray(importedTowers) || importedTowers.length === 0) {
        setImportError('Invalid backup file: no towers found.');
        return;
      }
      trackEvent('json_import');
      onImportTowers(importedTowers);
      onClose();
    } catch {
      setImportError('Could not parse JSON backup file.');
    }
  }

  return (
    <AppDialog
      open={open}
      titleId="garden-tools-title"
      title="Garden Hub & Tools"
      onClose={onClose}
      footer={
        <button type="button" className="btn primary" onClick={onClose}>
          Done
        </button>
      }
    >
      <div className="category-pills" role="tablist" aria-label="Garden tools">
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'seeds'}
          className="cat-pill"
          aria-pressed={tab === 'seeds'}
          onClick={() => setTab('seeds')}
        >
          <ShoppingBag size={13} style={{ marginRight: 4, verticalAlign: '-2px' }} />
          Seed List ({seedList.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'harvests'}
          className="cat-pill"
          aria-pressed={tab === 'harvests'}
          onClick={() => setTab('harvests')}
        >
          <Calendar size={13} style={{ marginRight: 4, verticalAlign: '-2px' }} />
          Harvests ({upcomingHarvests.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'sheets'}
          className="cat-pill"
          aria-pressed={tab === 'sheets'}
          onClick={() => setTab('sheets')}
        >
          <FileSpreadsheet size={13} style={{ marginRight: 4, verticalAlign: '-2px' }} />
          Google Sheets
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'seasons'}
          className="cat-pill"
          aria-pressed={tab === 'seasons'}
          onClick={() => setTab('seasons')}
        >
          <Archive size={13} style={{ marginRight: 4, verticalAlign: '-2px' }} />
          Seasons ({seasons.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'care'}
          className="cat-pill"
          aria-pressed={tab === 'care'}
          onClick={() => setTab('care')}
        >
          <SlidersHorizontal size={13} style={{ marginRight: 4, verticalAlign: '-2px' }} />
          Care & Zone
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'backup'}
          className="cat-pill"
          aria-pressed={tab === 'backup'}
          onClick={() => setTab('backup')}
        >
          <Download size={13} style={{ marginRight: 4, verticalAlign: '-2px' }} />
          Backup & Print
        </button>
      </div>

      {tab === 'harvests' && (
        <div className="field-group" style={{ gap: '0.7rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
            <span className="field-label">
              Upcoming harvests across {towers.length} {towers.length === 1 ? 'tower' : 'towers'}
            </span>
            <button
              type="button"
              className="btn primary"
              style={{ minHeight: 32, padding: '0.2rem 0.65rem', fontSize: '0.78rem', display: 'inline-flex', alignItems: 'center', gap: 5 }}
              onClick={handleDownloadIcs}
            >
              <Calendar size={14} />
              <span>Export .ics Calendar</span>
            </button>
          </div>

          {upcomingHarvests.length === 0 ? (
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: 0 }}>
              Add a <strong>Planted Date</strong> to any pocket to track harvest countdowns here and export calendar reminders.
            </p>
          ) : (
            <div className="variety-list">
              {upcomingHarvests.map((item) => (
                <div
                  key={`${item.towerId}-${item.tierNumber}-${item.pocketNumber}`}
                  className="variety-row-btn"
                  style={{ cursor: 'default' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                    <span style={{ fontSize: '1.15rem' }}>{item.emoji}</span>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>{item.plantName}</div>
                      <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                        {item.towerName} · T{item.tierNumber} P#{item.pocketNumber} ·{' '}
                        {item.expectedDate.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                      </div>
                    </div>
                  </div>
                  <span
                    className={`pocket-harvest-pill ${item.status.isReady ? 'ready' : ''}`}
                    style={{ position: 'static' }}
                  >
                    {item.status.label}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {tab === 'seeds' && (
        <div className="field-group" style={{ gap: '0.6rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="field-label">
              Needed across {towers.length} {towers.length === 1 ? 'tower' : 'towers'}
            </span>
            {Object.values(seedChecks).some(Boolean) && (
              <button
                type="button"
                className="btn"
                style={{ minHeight: 30, padding: '0.2rem 0.6rem', fontSize: '0.78rem' }}
                onClick={onClearSeedChecks}
              >
                Uncheck All
              </button>
            )}
          </div>

          {seedList.length === 0 ? (
            <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', margin: 0 }}>
              No plants added yet. Tap pockets on your tower to build your seed list!
            </p>
          ) : (
            <div className="variety-list">
              {seedList.map((item) => {
                const checked = Boolean(seedChecks[item.key]);
                return (
                  <button
                    key={item.key}
                    type="button"
                    className="variety-row-btn"
                    aria-pressed={checked}
                    onClick={() => onToggleSeedCheck(item.key)}
                    style={{ opacity: checked ? 0.6 : 1 }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                      <span
                        style={{
                          width: 22,
                          height: 22,
                          borderRadius: 6,
                          border: '1.5px solid var(--accent)',
                          background: checked ? 'var(--accent)' : 'var(--surface)',
                          color: '#fff',
                          display: 'grid',
                          placeItems: 'center',
                          flexShrink: 0,
                        }}
                      >
                        {checked && <Check size={14} />}
                      </span>
                      <span style={{ fontSize: '1.2rem' }}>{item.emoji}</span>
                      <div>
                        <div
                          style={{
                            fontWeight: 700,
                            fontSize: '0.88rem',
                            textDecoration: checked ? 'line-through' : 'none',
                          }}
                        >
                          {item.name}
                        </div>
                        <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                          {item.plantType}
                        </div>
                      </div>
                    </div>
                    <span className="tier-tag">{item.count}× pockets</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {tab === 'sheets' && (
        <div className="field-group" style={{ gap: '0.75rem' }}>
          {/* Google OAuth + Sheets API Sync */}
          <div className="sheets-sync-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
              <span className="field-label">Direct Google Sheets Sync</span>
              {!DEFAULT_GOOGLE_CLIENT_ID && (
                <button
                  type="button"
                  className="btn"
                  style={{ minHeight: 30, padding: '0.15rem 0.55rem', fontSize: '0.74rem', display: 'inline-flex', alignItems: 'center', gap: 4 }}
                  onClick={() => setShowOAuthSetup((s) => !s)}
                >
                  <span>OAuth Setup</span>
                  {showOAuthSetup ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
                </button>
              )}
            </div>

            {!DEFAULT_GOOGLE_CLIENT_ID && (showOAuthSetup || !effectiveClientId) && (
              <div style={{ fontSize: '0.77rem', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                <div>
                  To enable 1-click <strong>Connect Google Account</strong> for everyone:
                  <br />
                  1. In Google Cloud Console, enable <strong>Google Sheets API</strong>.<br />
                  2. Create an <strong>OAuth Client ID (Web application)</strong> with authorized JS origin{' '}
                  <code>{window.location.origin}</code>.<br />
                  3. Paste the Client ID below (or set <code>VITE_GOOGLE_CLIENT_ID</code> in the build).
                </div>
                <input
                  type="text"
                  className="text-input"
                  aria-label="Google OAuth Client ID"
                  placeholder="1234567890-abc...apps.googleusercontent.com"
                  value={googleClientId}
                  onChange={(e) => onSaveGoogleConfig({ clientId: e.target.value })}
                />
              </div>
            )}

            {!linkedSheet ? (
              <button
                type="button"
                className="btn primary"
                disabled={!effectiveClientId || syncingNow}
                style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '0.45rem' }}
                onClick={async () => {
                  if (!effectiveClientId) return;
                  trackEvent('sheets_connect');
                  setSyncingNow(true);
                  setSheetStatus(null);
                  try {
                    const token = await requestGoogleAccessToken(effectiveClientId);
                    const sheet = await createGreenStalkSpreadsheet(token);
                    await syncTowersToGoogleSheet(token, sheet.spreadsheetId, sheet.sheetId, towers);
                    onSaveGoogleConfig({ accessToken: token, linkedSheet: sheet });
                    trackEvent('sheets_connect_success');
                    setSheetStatus({ text: 'Connected & synced to your Google Sheet!', tone: 'ok' });
                  } catch (err) {
                    setSheetStatus({
                      text: err instanceof Error ? err.message : 'Google sign-in failed.',
                      tone: 'error',
                    });
                  } finally {
                    setSyncingNow(false);
                  }
                }}
              >
                <FileSpreadsheet size={16} />
                <span>{syncingNow ? 'Connecting...' : 'Connect Google Account & Create Sheet'}</span>
              </button>
            ) : !googleAccessToken ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className="btn primary"
                    disabled={!effectiveClientId || syncingNow}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}
                    onClick={async () => {
                      if (!effectiveClientId) return;
                      trackEvent('sheets_reconnect');
                      setSyncingNow(true);
                      setSheetStatus(null);
                      try {
                        const token = await requestGoogleAccessToken(effectiveClientId);
                        await syncTowersToGoogleSheet(token, linkedSheet.spreadsheetId, linkedSheet.sheetId, towers);
                        onSaveGoogleConfig({ accessToken: token });
                        setSheetStatus({ text: 'Reconnected & synced your Google Sheet!', tone: 'ok' });
                      } catch (err) {
                        setSheetStatus({
                          text: err instanceof Error ? err.message : 'Google sign-in failed.',
                          tone: 'error',
                        });
                      } finally {
                        setSyncingNow(false);
                      }
                    }}
                  >
                    <RefreshCw size={14} />
                    <span>{syncingNow ? 'Reconnecting...' : 'Reconnect & Sync'}</span>
                  </button>

                  <a
                    href={linkedSheet.spreadsheetUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: 5, textDecoration: 'none' }}
                  >
                    <ExternalLink size={14} />
                    <span>Open My Sheet</span>
                  </a>

                  <button
                    type="button"
                    className="btn"
                    onClick={() => {
                      trackEvent('sheets_disconnect');
                      onSaveGoogleConfig({ accessToken: null, linkedSheet: null, autoSync: false });
                      setSheetStatus(null);
                    }}
                  >
                    Disconnect
                  </button>
                </div>
                <span className="sheets-sync-note">
                  Your sheet is still linked. Reconnect with Google to push new updates.
                </span>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className="btn primary"
                    disabled={syncingNow}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}
                    onClick={async () => {
                      trackEvent('sheets_sync');
                      setSyncingNow(true);
                      setSheetStatus(null);
                      try {
                        let token = googleAccessToken;
                        try {
                          await syncTowersToGoogleSheet(token, linkedSheet.spreadsheetId, linkedSheet.sheetId, towers);
                        } catch {
                          token = await requestGoogleAccessToken(effectiveClientId);
                          await syncTowersToGoogleSheet(token, linkedSheet.spreadsheetId, linkedSheet.sheetId, towers);
                          onSaveGoogleConfig({ accessToken: token });
                        }
                        setSheetStatus({ text: 'Google Sheet updated!', tone: 'ok' });
                      } catch (err) {
                        setSheetStatus({
                          text: err instanceof Error ? err.message : 'Sync failed.',
                          tone: 'error',
                        });
                      } finally {
                        setSyncingNow(false);
                      }
                    }}
                  >
                    <RefreshCw size={14} />
                    <span>{syncingNow ? 'Syncing...' : 'Sync Now'}</span>
                  </button>

                  <button
                    type="button"
                    className="btn"
                    disabled={syncingNow}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}
                    onClick={async () => {
                      trackEvent('sheets_pull');
                      setSyncingNow(true);
                      setSheetStatus(null);
                      try {
                        let token = googleAccessToken;
                        let pulled: Tower[];
                        try {
                          pulled = await pullTowersFromGoogleSheet(token, linkedSheet.spreadsheetId);
                        } catch {
                          token = await requestGoogleAccessToken(effectiveClientId);
                          pulled = await pullTowersFromGoogleSheet(token, linkedSheet.spreadsheetId);
                          onSaveGoogleConfig({ accessToken: token });
                        }
                        if (pulled.length === 0) {
                          setSheetStatus({ text: 'No tower rows found in your Google Sheet.', tone: 'error' });
                          return;
                        }
                        if (
                          !window.confirm(
                            `Replace your current plan with ${pulled.length} ${pulled.length === 1 ? 'tower' : 'towers'} from Google Sheets?`
                          )
                        ) {
                          return;
                        }
                        onImportTowers(pulled);
                        setSheetStatus({ text: 'Pulled latest plan from Google Sheet!', tone: 'ok' });
                      } catch (err) {
                        setSheetStatus({
                          text: err instanceof Error ? err.message : 'Failed to pull from Sheet.',
                          tone: 'error',
                        });
                      } finally {
                        setSyncingNow(false);
                      }
                    }}
                  >
                    <Download size={14} />
                    <span>Pull from Sheet</span>
                  </button>

                  <a
                    href={linkedSheet.spreadsheetUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: 5, textDecoration: 'none' }}
                  >
                    <ExternalLink size={14} />
                    <span>Open My Sheet</span>
                  </a>

                  <button
                    type="button"
                    className="btn"
                    onClick={() => {
                      trackEvent('sheets_disconnect');
                      onSaveGoogleConfig({ accessToken: null, linkedSheet: null, autoSync: false });
                      setSheetStatus(null);
                    }}
                  >
                    Disconnect
                  </button>
                </div>

                <label style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.8rem', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={autoSyncSheet}
                    onChange={(e) => onSaveGoogleConfig({ autoSync: e.target.checked })}
                  />
                  <span>Automatically update Google Sheet when I make changes</span>
                </label>
              </div>
            )}
          </div>

          {/* Formatted Copy & Paste */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
            <button
              type="button"
              className="btn primary"
              style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem' }}
              onClick={async () => {
                try {
                  const html = towersToStyledHtml(towers);
                  const tsv = towersToTsv(towers);
                  if (typeof ClipboardItem !== 'undefined' && navigator.clipboard?.write) {
                    await navigator.clipboard.write([
                      new ClipboardItem({
                        'text/html': new Blob([html], { type: 'text/html' }),
                        'text/plain': new Blob([tsv], { type: 'text/plain' }),
                      }),
                    ]);
                  } else {
                    await navigator.clipboard.writeText(tsv);
                  }
                  trackEvent('sheets_copy_styled');
                  setCopiedTsv(true);
                  setTimeout(() => setCopiedTsv(false), 2500);
                } catch {
                  setSheetStatus({ text: 'Clipboard blocked — use Download CSV instead.', tone: 'error' });
                }
              }}
            >
              {copiedTsv ? <Check size={16} /> : <Copy size={16} />}
              <span>{copiedTsv ? 'Copied Styled Table!' : 'Copy Styled for Sheets'}</span>
            </button>

            <a
              href="https://sheets.new"
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
              onClick={() => trackEvent('sheets_new_tab')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.4rem',
                textDecoration: 'none',
              }}
            >
              <ExternalLink size={15} />
              <span>New Google Sheet</span>
            </a>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
            <button
              type="button"
              className="btn"
              style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem' }}
              onClick={() => {
                trackEvent('csv_export');
                const csv = towersToCsv(towers);
                const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `tiergrow-sheets-${new Date().toISOString().slice(0, 10)}.csv`;
                a.click();
                URL.revokeObjectURL(url);
              }}
            >
              <Download size={15} />
              <span>Download CSV</span>
            </button>

            <label
              className="btn"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.4rem',
                cursor: 'pointer',
              }}
            >
              <Upload size={15} />
              <span>Import CSV</span>
              <input
                type="file"
                accept=".csv,text/csv"
                style={{ display: 'none' }}
                onChange={async (e) => {
                  setSheetStatus(null);
                  const file = e.target.files?.[0];
                  e.target.value = '';
                  if (!file) return;
                  try {
                    const text = await file.text();
                    const imported = parseCsvToTowers(text);
                    if (imported.length === 0) {
                      setSheetStatus({ text: 'No tower rows found in CSV.', tone: 'error' });
                      return;
                    }
                    trackEvent('csv_import');
                    onImportTowers(imported);
                    onClose();
                  } catch (err) {
                    setSheetStatus({
                      text: err instanceof Error ? err.message : 'Failed to parse CSV.',
                      tone: 'error',
                    });
                  }
                }}
              />
            </label>
          </div>

          <div className="field-group" style={{ marginTop: '0.25rem' }}>
            <label htmlFor="gsheet-csv-url" className="field-label">
              Sync from a Published Google Sheet CSV URL
            </label>
            <div style={{ display: 'flex', gap: '0.4rem' }}>
              <input
                id="gsheet-csv-url"
                type="url"
                className="text-input"
                placeholder="https://docs.google.com/spreadsheets/d/.../pub?output=csv"
                value={sheetUrl}
                onChange={(e) => setSheetUrl(e.target.value)}
              />
              <button
                type="button"
                className="btn"
                onClick={async () => {
                  setSheetStatus(null);
                  if (!sheetUrl.trim()) return;
                  try {
                    const res = await fetch(sheetUrl.trim());
                    if (!res.ok) throw new Error(`HTTP ${res.status}`);
                    const text = await res.text();
                    const imported = parseCsvToTowers(text);
                    if (imported.length === 0) throw new Error('No tower rows found.');
                    trackEvent('csv_url_import');
                    onImportTowers(imported);
                    onClose();
                  } catch {
                    setSheetStatus({
                      text: 'Could not load that URL. Make sure the sheet is published as CSV.',
                      tone: 'error',
                    });
                  }
                }}
              >
                Import
              </button>
            </div>
            <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
              In Google Sheets: File → Share → Publish to web → Comma-separated values (.csv)
            </span>
          </div>

          {(sheetStatus || sheetSyncError) && (
            <p
              className={sheetStatus?.tone === 'ok' ? 'sheet-status-ok' : undefined}
              style={{
                color: sheetStatus?.tone === 'ok' ? undefined : 'var(--danger)',
                fontSize: '0.82rem',
                margin: 0,
              }}
            >
              {sheetStatus?.text ?? sheetSyncError}
            </p>
          )}
        </div>
      )}

      {tab === 'seasons' && (
        <div className="field-group" style={{ gap: '0.75rem' }}>
          <div style={{ display: 'flex', gap: '0.45rem' }}>
            <input
              type="text"
              className="text-input"
              placeholder="e.g. Spring 2026"
              value={seasonName}
              onChange={(e) => setSeasonName(e.target.value)}
            />
            <button
              type="button"
              className="btn primary"
              onClick={() => {
                onSaveSeason(seasonName.trim() || `Season ${seasons.length + 1}`);
                setSeasonName('');
              }}
            >
              Save Snapshot
            </button>
          </div>

          {seasons.length === 0 ? (
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: 0 }}>
              Save a snapshot of your current towers before replanting for a new season so you can rotate crops easily.
            </p>
          ) : (
            <div className="variety-list">
              {seasons.map((s) => (
                <div key={s.id} className="variety-row-btn" style={{ cursor: 'default' }}>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>{s.name}</div>
                    <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                      {s.towers.length} {s.towers.length === 1 ? 'tower' : 'towers'} ·{' '}
                      {new Date(s.savedAt).toLocaleDateString()}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '0.35rem' }}>
                    <button
                      type="button"
                      className="btn"
                      style={{ minHeight: 34, padding: '0.2rem 0.6rem', fontSize: '0.78rem' }}
                      onClick={() => onRestoreSeason(s)}
                      title="Restore this season layout"
                    >
                      <RotateCcw size={13} style={{ marginRight: 4, verticalAlign: '-2px' }} />
                      Load
                    </button>
                    <button
                      type="button"
                      className="btn danger"
                      style={{ minHeight: 34, padding: '0.2rem 0.55rem' }}
                      onClick={() => onDeleteSeason(s.id)}
                      aria-label={`Delete ${s.name}`}
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {tab === 'care' && (
        <div className="field-group" style={{ gap: '0.85rem' }}>
          <div className="field-group">
            <span className="field-label">Care Reminder Intervals (days)</span>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', margin: 0 }}>
              Highlight Watered, Fed, and Rotate buttons when it's time to check your tower.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem' }}>
              <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: '0.78rem' }}>
                <span>Water every</span>
                <input
                  type="number"
                  min={1}
                  max={30}
                  className="text-input"
                  value={settings.careIntervals.waterDays}
                  onChange={(e) =>
                    onSaveSettings({
                      ...settings,
                      careIntervals: {
                        ...settings.careIntervals,
                        waterDays: Math.max(1, Number(e.target.value) || 1),
                      },
                    })
                  }
                />
              </label>
              <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: '0.78rem' }}>
                <span>Fertilize every</span>
                <input
                  type="number"
                  min={1}
                  max={60}
                  className="text-input"
                  value={settings.careIntervals.fertilizeDays}
                  onChange={(e) =>
                    onSaveSettings({
                      ...settings,
                      careIntervals: {
                        ...settings.careIntervals,
                        fertilizeDays: Math.max(1, Number(e.target.value) || 1),
                      },
                    })
                  }
                />
              </label>
              <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: '0.78rem' }}>
                <span>Rotate every</span>
                <input
                  type="number"
                  min={1}
                  max={30}
                  className="text-input"
                  value={settings.careIntervals.rotateDays}
                  onChange={(e) =>
                    onSaveSettings({
                      ...settings,
                      careIntervals: {
                        ...settings.careIntervals,
                        rotateDays: Math.max(1, Number(e.target.value) || 1),
                      },
                    })
                  }
                />
              </label>
            </div>
          </div>

          <div className="field-group">
            <span className="field-label">USDA Zone & Frost Dates (optional)</span>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', margin: 0 }}>
              Unlocks warm- vs. cool-season planting tips on each tier and inside the plant picker.
            </p>
            <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: '0.78rem' }}>
              <span>USDA Hardiness Zone</span>
              <input
                type="text"
                className="text-input"
                placeholder="e.g. 6b, 8a"
                value={settings.zone ?? ''}
                onChange={(e) => onSaveSettings({ ...settings, zone: e.target.value.trim() || undefined })}
              />
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
              <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: '0.78rem' }}>
                <span>Last Spring Frost</span>
                <input
                  type="date"
                  className="text-input"
                  value={settings.lastSpringFrost ?? ''}
                  onChange={(e) =>
                    onSaveSettings({ ...settings, lastSpringFrost: e.target.value || undefined })
                  }
                />
              </label>
              <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: '0.78rem' }}>
                <span>First Fall Frost</span>
                <input
                  type="date"
                  className="text-input"
                  value={settings.firstFallFrost ?? ''}
                  onChange={(e) =>
                    onSaveSettings({ ...settings, firstFallFrost: e.target.value || undefined })
                  }
                />
              </label>
            </div>
          </div>
        </div>
      )}

      {tab === 'backup' && (
        <div className="field-group" style={{ gap: '0.75rem' }}>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: 0 }}>
            Your plan is saved automatically on this device. Use these tools to print, share, or back up your towers.
          </p>

          <button
            type="button"
            className="btn primary"
            style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '0.45rem' }}
            onClick={() => {
              trackEvent('print_map');
              onClose();
              onPrintMap();
            }}
          >
            <Printer size={16} />
            <span>Print Pocket Map</span>
          </button>

          <div style={{ display: 'grid', gridTemplateColumns: towers.length > 1 ? '1fr 1fr' : '1fr', gap: '0.5rem' }}>
            <button
              type="button"
              className="btn"
              style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem' }}
              onClick={() => handleShare('tower')}
            >
              {shareFeedback?.scope === 'tower' ? <Check size={16} /> : <Share2 size={16} />}
              <span>
                {shareFeedback?.scope === 'tower'
                  ? shareFeedback.text
                  : towers.length > 1
                  ? 'Share This Tower'
                  : 'Share Setup Link'}
              </span>
            </button>

            {towers.length > 1 && (
              <button
                type="button"
                className="btn"
                style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem' }}
                onClick={() => handleShare('all')}
              >
                {shareFeedback?.scope === 'all' ? <Check size={16} /> : <Copy size={16} />}
                <span>
                  {shareFeedback?.scope === 'all'
                    ? shareFeedback.text
                    : `Share All (${towers.length})`}
                </span>
              </button>
            )}
          </div>
          <p style={{ fontSize: '0.74rem', color: 'var(--text-muted)', margin: '-0.35rem 0 0' }}>
            Share links are compressed and open with an Add / Replace prompt so viewers never lose their existing plan. Growth photos stay on your device.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
            <button
              type="button"
              className="btn"
              style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem' }}
              onClick={handleExportJson}
            >
              <Download size={16} />
              <span>Export JSON</span>
            </button>

            <label
              className="btn"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.4rem',
                cursor: 'pointer',
              }}
            >
              <Upload size={16} />
              <span>Import JSON</span>
              <input
                type="file"
                accept="application/json,.json"
                style={{ display: 'none' }}
                onChange={handleImportFile}
              />
            </label>
          </div>

          {importError && (
            <p style={{ color: 'var(--danger)', fontSize: '0.82rem', margin: 0 }}>{importError}</p>
          )}
        </div>
      )}
    </AppDialog>
  );
};
