import React, { useMemo, useState } from 'react';
import { Archive, Check, ChevronDown, ChevronUp, Copy, Download, ExternalLink, FileSpreadsheet, RefreshCw, RotateCcw, ShoppingBag, Trash2, Upload } from 'lucide-react';
import { AppDialog } from './AppDialog';
import { SeasonArchive, Tower } from '../types';
import { buildSeedShoppingList } from '../utils/gardenHelpers';
import { encodePlanToHash } from '../utils/storage';
import {
  GOOGLE_APPS_SCRIPT_TEMPLATE,
  parseCsvToTowers,
  pushTowersToAppsScript,
  towersToCsv,
  towersToStyledHtml,
  towersToTsv,
} from '../utils/sheetsHelpers';

interface GardenToolsDialogProps {
  open: boolean;
  towers: Tower[];
  seasons: SeasonArchive[];
  seedChecks: Record<string, boolean>;
  onClose: () => void;
  onToggleSeedCheck: (key: string) => void;
  onClearSeedChecks: () => void;
  onSaveSeason: (name: string) => void;
  onRestoreSeason: (season: SeasonArchive) => void;
  onDeleteSeason: (id: string) => void;
  onImportTowers: (towers: Tower[]) => void;
  sheetWebhookUrl: string;
  autoSyncSheet: boolean;
  onSaveSheetConfig: (url: string, autoSync: boolean) => void;
}

type ToolsTab = 'seeds' | 'sheets' | 'seasons' | 'backup';

export const GardenToolsDialog: React.FC<GardenToolsDialogProps> = ({
  open,
  towers,
  seasons,
  seedChecks,
  onClose,
  onToggleSeedCheck,
  onClearSeedChecks,
  onSaveSeason,
  onRestoreSeason,
  onDeleteSeason,
  onImportTowers,
  sheetWebhookUrl,
  autoSyncSheet,
  onSaveSheetConfig,
}) => {
  const [tab, setTab] = useState<ToolsTab>('seeds');
  const [seasonName, setSeasonName] = useState('');
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedTsv, setCopiedTsv] = useState(false);
  const [copiedScript, setCopiedScript] = useState(false);
  const [showScriptHelp, setShowScriptHelp] = useState(false);
  const [syncingNow, setSyncingNow] = useState(false);
  const [sheetUrl, setSheetUrl] = useState('');
  const [sheetStatus, setSheetStatus] = useState<string | null>(null);
  const [importError, setImportError] = useState<string | null>(null);

  const seedList = useMemo(() => buildSeedShoppingList(towers), [towers]);

  function handleExportJson() {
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
    a.download = `greenstalk-plan-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  async function handleCopyShareLink() {
    const hash = encodePlanToHash(towers);
    const url = `${window.location.origin}${window.location.pathname}${hash}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      window.location.hash = hash;
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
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
          aria-selected={tab === 'backup'}
          className="cat-pill"
          aria-pressed={tab === 'backup'}
          onClick={() => setTab('backup')}
        >
          <Download size={13} style={{ marginRight: 4, verticalAlign: '-2px' }} />
          Backup & Share
        </button>
      </div>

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
                          background: checked ? 'var(--accent)' : '#fff',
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
          {/* Auto-Sync to Google Sheet */}
          <div
            style={{
              padding: '0.75rem',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid #c3dec9',
              background: '#edf5ef',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.55rem',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
              <span className="field-label" style={{ color: '#1f402a' }}>
                Automatic Google Sheet Sync
              </span>
              <button
                type="button"
                className="btn"
                style={{ minHeight: 30, padding: '0.15rem 0.55rem', fontSize: '0.75rem', display: 'inline-flex', alignItems: 'center', gap: 4 }}
                onClick={() => setShowScriptHelp((s) => !s)}
              >
                <span>Setup Guide</span>
                {showScriptHelp ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
              </button>
            </div>

            {showScriptHelp && (
              <div style={{ fontSize: '0.78rem', color: '#1f402a', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <div>
                  1. Open your Google Sheet → <strong>Extensions → Apps Script</strong>.<br />
                  2. Paste the script below and click <strong>Save</strong> (do <em>not</em> click Run on <code>doPost</code>).<br />
                  3. Click <strong>Deploy → New deployment → Web app</strong> (Who has access: <strong>Anyone</strong>) and paste the Web App URL below.
                </div>
                <button
                  type="button"
                  className="btn"
                  style={{ alignSelf: 'flex-start', minHeight: 32, padding: '0.2rem 0.65rem', fontSize: '0.76rem' }}
                  onClick={async () => {
                    await navigator.clipboard.writeText(GOOGLE_APPS_SCRIPT_TEMPLATE);
                    setCopiedScript(true);
                    setTimeout(() => setCopiedScript(false), 2500);
                  }}
                >
                  {copiedScript ? 'Copied Apps Script ✓' : 'Copy Apps Script Code'}
                </button>
              </div>
            )}

            <div style={{ display: 'flex', gap: '0.4rem' }}>
              <input
                type="url"
                className="text-input"
                aria-label="Google Apps Script Web App URL"
                placeholder="https://script.google.com/macros/s/.../exec"
                value={sheetWebhookUrl}
                onChange={(e) => onSaveSheetConfig(e.target.value, autoSyncSheet)}
              />
              <button
                type="button"
                className="btn primary"
                disabled={!sheetWebhookUrl.trim() || syncingNow}
                style={{ display: 'inline-flex', alignItems: 'center', gap: 4, flexShrink: 0 }}
                onClick={async () => {
                  if (!sheetWebhookUrl.trim()) return;
                  setSyncingNow(true);
                  setSheetStatus(null);
                  try {
                    await pushTowersToAppsScript(sheetWebhookUrl.trim(), towers);
                    setSheetStatus('Synced & formatted in your Google Sheet!');
                  } catch {
                    setSheetStatus('Failed to reach Apps Script URL.');
                  } finally {
                    setSyncingNow(false);
                  }
                }}
              >
                <RefreshCw size={14} />
                <span>{syncingNow ? 'Syncing...' : 'Sync Now'}</span>
              </button>
            </div>

            <label style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.8rem', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={autoSyncSheet}
                onChange={(e) => onSaveSheetConfig(sheetWebhookUrl, e.target.checked)}
              />
              <span>Automatically update Google Sheet whenever I make changes</span>
            </label>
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
                  setCopiedTsv(true);
                  setTimeout(() => setCopiedTsv(false), 2500);
                } catch {
                  setSheetStatus('Clipboard blocked — use Download CSV instead.');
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
                const csv = towersToCsv(towers);
                const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `greenstalk-sheets-${new Date().toISOString().slice(0, 10)}.csv`;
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
                  if (!file) return;
                  try {
                    const text = await file.text();
                    const imported = parseCsvToTowers(text);
                    if (imported.length === 0) {
                      setSheetStatus('No tower rows found in CSV.');
                      return;
                    }
                    onImportTowers(imported);
                    onClose();
                  } catch (err) {
                    setSheetStatus(err instanceof Error ? err.message : 'Failed to parse CSV.');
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
                    onImportTowers(imported);
                    onClose();
                  } catch {
                    setSheetStatus('Could not load that URL. Make sure the sheet is published as CSV.');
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

          {sheetStatus && (
            <p style={{ color: 'var(--danger)', fontSize: '0.82rem', margin: 0 }}>{sheetStatus}</p>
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

      {tab === 'backup' && (
        <div className="field-group" style={{ gap: '0.75rem' }}>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: 0 }}>
            Your plan is saved automatically on this device. Use these tools to move or back up your towers across devices.
          </p>

          <button
            type="button"
            className="btn primary"
            style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '0.45rem' }}
            onClick={handleCopyShareLink}
          >
            {copiedLink ? <Check size={16} /> : <Copy size={16} />}
            <span>{copiedLink ? 'Shareable Link Copied!' : 'Copy Shareable Plan Link'}</span>
          </button>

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
