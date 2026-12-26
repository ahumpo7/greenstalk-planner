import React, { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  ClipboardList,
  Droplets,
  Moon,
  Plus,
  RotateCw,
  Settings,
  Share2,
  Sparkles,
  Sprout,
  Sun,
  Undo2,
} from 'lucide-react';
import { GardenSettings, PocketSlot, SeasonArchive, ThemePreference, Tower, TowerModel } from './types';
import { TOWER_COLORS, resolveTowerColor } from './data/towerColors';
import { getPlantById, getPocketDisplayName } from './data/plants';
import { TOWER_TEMPLATES, buildTiersFromTemplate } from './data/templates';
import {
  TOWER_MODELS,
  cloneTowersWithFreshIds,
  createEmptyTiers,
  createTower,
  decodePlanFromHashAsync,
  duplicateTower,
  loadGardenSettings,
  loadSeasons,
  loadSeedChecklist,
  loadThemePreference,
  loadTowers,
  saveGardenSettings,
  saveSeasons,
  saveSeedChecklist,
  saveThemePreference,
  saveTowers,
} from './utils/storage';
import { formatRelativeDay, isCareOverdue, isTodayIso } from './utils/gardenHelpers';
import { deletePhotoFromDb, loadAllPhotosFromDb, savePhotoToDb } from './utils/photoDb';
import { GoogleSheetsApiError, syncTowersToGoogleSheet } from './utils/googleSheetsApi';
import { trackEvent } from './utils/analytics';
import { sharePlanLink } from './utils/share';
import { AppDialog } from './components/AppDialog';
import { LevelCarousel } from './components/LevelCarousel';
import { PlantPickerDialog } from './components/PlantPickerDialog';
import { TowerModalDialog } from './components/TowerModalDialog';
import { GardenToolsDialog } from './components/GardenToolsDialog';
import { PrintPocketMap } from './components/PrintPocketMap';

const Tower3DView = lazy(() =>
  import('./components/Tower3DView').then((m) => ({ default: m.Tower3DView }))
);

const STORAGE_FULL_MSG =
  'Browser storage is full — latest changes could not be saved locally. Remove some pocket photos or export a JSON backup in Tools.';

type QuickPlantBrush = Omit<PocketSlot, 'pocketIndex' | 'photoDataUrl' | 'photoId'>;

export const App: React.FC = () => {
  const [towers, setTowers] = useState<Tower[]>(() => loadTowers());
  const [activeTowerId, setActiveTowerId] = useState<string>(() => towers[0]?.id ?? '');
  const [activeTierIndex, setActiveTierIndex] = useState(0);
  const [seasons, setSeasons] = useState<SeasonArchive[]>(() => loadSeasons());
  const [seedChecks, setSeedChecks] = useState<Record<string, boolean>>(() => loadSeedChecklist());
  const [settings, setSettings] = useState<GardenSettings>(() => loadGardenSettings());
  const [theme, setTheme] = useState<ThemePreference>(() => loadThemePreference());
  const [storageWarning, setStorageWarning] = useState<string | null>(null);
  const [pendingSharedTowers, setPendingSharedTowers] = useState<Tower[] | null>(null);
  const [shareNotice, setShareNotice] = useState<{ text: string; tone: 'ok' | 'error' } | null>(null);
  const [photoCache, setPhotoCache] = useState<Record<string, string>>({});

  const [undoState, setUndoState] = useState<{ label: string; towers: Tower[] } | null>(null);
  const undoTimerRef = useRef<number | null>(null);

  const [swapMode, setSwapMode] = useState(false);
  const [swapSource, setSwapSource] = useState<{ tierIndex: number; pocketIndex: number } | null>(null);
  const [quickPlantBrush, setQuickPlantBrush] = useState<QuickPlantBrush | null>(null);

  const [editingPocket, setEditingPocket] = useState<{
    tierIndex: number;
    pocketIndex: number;
  } | null>(null);

  const [towerModalMode, setTowerModalMode] = useState<'create' | 'edit' | null>(null);
  const [toolsOpen, setToolsOpen] = useState(false);

  const [googleClientId, setGoogleClientId] = useState<string>(
    () => localStorage.getItem('greenstalk-google-client-id') || ''
  );
  const [googleAccessToken, setGoogleAccessToken] = useState<string | null>(null);
  const [sheetSyncError, setSheetSyncError] = useState<string | null>(null);
  const [linkedSheet, setLinkedSheet] = useState<{
    spreadsheetId: string;
    sheetId: number;
    spreadsheetUrl: string;
  } | null>(() => {
    try {
      const raw = localStorage.getItem('greenstalk-linked-sheet');
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });
  const [autoSyncSheet, setAutoSyncSheet] = useState<boolean>(
    () => localStorage.getItem('greenstalk-sheet-autosync') === 'true'
  );

  // Sync theme attribute to <html>
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    saveThemePreference(theme);
  }, [theme]);

  // Detect shared plan links (#plan= or #planz=) and prompt before modifying local towers
  useEffect(() => {
    const hash = window.location.hash;
    if (!hash.startsWith('#plan=') && !hash.startsWith('#planz=')) return;
    let cancelled = false;
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
    (async () => {
      const shared = await decodePlanFromHashAsync(hash);
      if (cancelled) return;
      if (shared) {
        setPendingSharedTowers(shared);
      } else {
        setShareNotice({ text: 'That shared link appears invalid or incomplete.', tone: 'error' });
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  // Load IndexedDB photos and migrate any legacy inline photoDataUrls out of localStorage
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const existing = await loadAllPhotosFromDb();
      if (cancelled) return;
      const merged: Record<string, string> = { ...existing };

      let migratedAny = false;
      const nextTowers: Tower[] = await Promise.all(
        towers.map(async (tower) => ({
          ...tower,
          tiers: await Promise.all(
            tower.tiers.map(async (tier) => ({
              ...tier,
              pockets: await Promise.all(
                tier.pockets.map(async (pocket) => {
                  if (pocket.photoDataUrl) {
                    const pid = pocket.photoId ?? `photo-${tower.id}-${tier.tierNumber}-${pocket.pocketIndex}`;
                    const stored = await savePhotoToDb(pid, pocket.photoDataUrl);
                    if (stored) {
                      merged[pid] = pocket.photoDataUrl;
                      migratedAny = true;
                      const { photoDataUrl: _omit, ...rest } = pocket;
                      return { ...rest, photoId: pid };
                    }
                  }
                  return pocket;
                })
              ),
            }))
          ),
        }))
      );

      if (cancelled) return;
      setPhotoCache(merged);
      if (migratedAny) {
        setTowers(nextTowers);
      }
    })();
    return () => {
      cancelled = true;
    };
    // Only run once on mount to load existing IndexedDB photos and migrate legacy inline photos
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!saveTowers(towers)) {
      setStorageWarning(STORAGE_FULL_MSG);
    } else {
      setStorageWarning(null);
    }
    if (autoSyncSheet && googleAccessToken && linkedSheet) {
      const timer = globalThis.setTimeout(() => {
        syncTowersToGoogleSheet(
          googleAccessToken,
          linkedSheet.spreadsheetId,
          linkedSheet.sheetId,
          towers
        )
          .then(() => setSheetSyncError(null))
          .catch((err) => {
            if (err instanceof GoogleSheetsApiError && err.status === 401) {
              setGoogleAccessToken(null);
              setSheetSyncError('Google session expired — reconnect to resume auto-sync.');
            } else {
              setSheetSyncError(err instanceof Error ? err.message : 'Auto-sync failed.');
            }
          });
      }, 1200);
      return () => globalThis.clearTimeout(timer);
    }
  }, [towers, autoSyncSheet, googleAccessToken, linkedSheet]);

  useEffect(() => {
    if (!saveSeasons(seasons)) {
      setStorageWarning(STORAGE_FULL_MSG);
    }
  }, [seasons]);

  useEffect(() => {
    if (!saveSeedChecklist(seedChecks)) {
      setStorageWarning(STORAGE_FULL_MSG);
    }
  }, [seedChecks]);

  useEffect(() => {
    if (!saveGardenSettings(settings)) {
      setStorageWarning(STORAGE_FULL_MSG);
    }
  }, [settings]);

  const activeTower = useMemo(
    () => towers.find((t) => t.id === activeTowerId) ?? towers[0],
    [towers, activeTowerId]
  );

  useEffect(() => {
    if (!activeTower) return;
    if (activeTierIndex >= activeTower.tiers.length) {
      setActiveTierIndex(Math.max(0, activeTower.tiers.length - 1));
    }
  }, [activeTower, activeTierIndex]);

  if (!activeTower) return null;

  const activeColor = resolveTowerColor(activeTower.colorId, activeTower.customColor);
  const totalPockets = activeTower.tiers.length * 6;
  const plantedTotal = activeTower.tiers.reduce(
    (sum, tier) => sum + tier.pockets.filter((p) => p.plantId !== null || p.customName).length,
    0
  );

  function pushUndo(label: string, snapshot: Tower[]) {
    if (undoTimerRef.current !== null) {
      globalThis.clearTimeout(undoTimerRef.current);
    }
    setUndoState({ label, towers: JSON.parse(JSON.stringify(snapshot)) });
    undoTimerRef.current = globalThis.setTimeout(() => {
      setUndoState(null);
      undoTimerRef.current = null;
    }, 6500);
  }

  function handleUndo() {
    if (!undoState) return;
    setTowers(undoState.towers);
    if (!undoState.towers.some((t) => t.id === activeTowerId)) {
      setActiveTowerId(undoState.towers[0]?.id ?? '');
    }
    setUndoState(null);
    if (undoTimerRef.current !== null) {
      globalThis.clearTimeout(undoTimerRef.current);
      undoTimerRef.current = null;
    }
  }

  function updateActiveTower(updater: (t: Tower) => Tower) {
    setTowers((prev) => prev.map((t) => (t.id === activeTower.id ? updater(t) : t)));
  }

  async function persistPocketPhoto(updated: PocketSlot): Promise<PocketSlot> {
    if (updated.photoDataUrl) {
      const pid = updated.photoId ?? `photo-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      const saved = await savePhotoToDb(pid, updated.photoDataUrl);
      if (saved) {
        const url = updated.photoDataUrl;
        setPhotoCache((prev) => ({ ...prev, [pid]: url }));
        const { photoDataUrl: _omit, ...rest } = updated;
        return { ...rest, photoId: pid };
      }
      return updated;
    }
    return updated;
  }

  function handlePocketTap(tierIndex: number, pocketIndex: number) {
    if (swapMode) {
      if (!swapSource) {
        setSwapSource({ tierIndex, pocketIndex });
        return;
      }
      if (swapSource.tierIndex === tierIndex && swapSource.pocketIndex === pocketIndex) {
        setSwapSource(null);
        return;
      }
      pushUndo('Swapped pockets', towers);
      updateActiveTower((tower) => {
        const tiers = tower.tiers.map((t) => ({ ...t, pockets: t.pockets.map((p) => ({ ...p })) }));
        const a = tiers[swapSource.tierIndex]?.pockets[swapSource.pocketIndex];
        const b = tiers[tierIndex]?.pockets[pocketIndex];
        if (a && b) {
          tiers[swapSource.tierIndex].pockets[swapSource.pocketIndex] = { ...b, pocketIndex: swapSource.pocketIndex };
          tiers[tierIndex].pockets[pocketIndex] = { ...a, pocketIndex };
        }
        return { ...tower, tiers };
      });
      setSwapSource(null);
      setSwapMode(false);
      return;
    }

    if (quickPlantBrush) {
      pushUndo('Quick-planted pocket', towers);
      updateActiveTower((tower) => ({
        ...tower,
        tiers: tower.tiers.map((tier, idx) => {
          if (idx !== tierIndex) return tier;
          return {
            ...tier,
            pockets: tier.pockets.map((p) =>
              p.pocketIndex === pocketIndex ? { ...quickPlantBrush, pocketIndex } : p
            ),
          };
        }),
      }));
      return;
    }

    setEditingPocket({ tierIndex, pocketIndex });
  }

  async function handleSavePocket(updated: PocketSlot, applyToWholeTier = false) {
    if (!editingPocket) return;
    const { tierIndex, pocketIndex } = editingPocket;
    const prevPocket = activeTower.tiers[tierIndex]?.pockets[pocketIndex];

    // Clean up deleted photo from IndexedDB
    if (prevPocket?.photoId && prevPocket.photoId !== updated.photoId) {
      deletePhotoFromDb(prevPocket.photoId).catch(() => {});
      setPhotoCache((prev) => {
        const next = { ...prev };
        delete next[prevPocket.photoId!];
        return next;
      });
    }

    const storedPocket = await persistPocketPhoto(updated);
    const isClear = !storedPocket.plantId && !storedPocket.customName;
    pushUndo(isClear ? 'Cleared pocket' : applyToWholeTier ? 'Filled tier' : 'Updated pocket', towers);

    updateActiveTower((tower) => ({
      ...tower,
      tiers: tower.tiers.map((tier, idx) => {
        if (idx !== tierIndex) return tier;
        return {
          ...tier,
          pockets: tier.pockets.map((p) => {
            if (applyToWholeTier || p.pocketIndex === pocketIndex) {
              return { ...storedPocket, pocketIndex: p.pocketIndex };
            }
            return p;
          }),
        };
      }),
    }));
    setEditingPocket(null);
  }

  function handleMoveTier(tierIndex: number, direction: -1 | 1) {
    const targetIdx = tierIndex + direction;
    if (targetIdx < 0 || targetIdx >= activeTower.tiers.length) return;
    pushUndo('Reordered tiers', towers);
    updateActiveTower((tower) => {
      const next = [...tower.tiers];
      const [moved] = next.splice(tierIndex, 1);
      next.splice(targetIdx, 0, moved);
      return {
        ...tower,
        tiers: next.map((t, i) => ({ ...t, tierNumber: i + 1 })),
      };
    });
    setActiveTierIndex(targetIdx);
  }

  function handleCreateOrEditTower(data: {
    name: string;
    model: TowerModel;
    colorId: string;
    customColor?: string;
    tierCount: number;
    templateId?: string;
  }) {
    if (towerModalMode === 'create') {
      const created = createTower(data);
      const tpl = TOWER_TEMPLATES.find((t) => t.id === data.templateId);
      if (tpl && tpl.id !== 'blank') {
        created.tiers = buildTiersFromTemplate(tpl, data.tierCount);
      }
      setTowers((prev) => [...prev, created]);
      setActiveTowerId(created.id);
      setActiveTierIndex(0);
      trackEvent('tower_create', {
        template: tpl && tpl.id !== 'blank' ? tpl.id : 'blank',
        tiers: data.tierCount,
      });
    } else if (towerModalMode === 'edit') {
      updateActiveTower((tower) => {
        let nextTiers = tower.tiers;
        if (data.tierCount > tower.tiers.length) {
          const extra = createEmptyTiers(data.tierCount - tower.tiers.length).map((t, i) => ({
            ...t,
            tierNumber: tower.tiers.length + i + 1,
          }));
          nextTiers = [...tower.tiers, ...extra];
        } else if (data.tierCount < tower.tiers.length) {
          nextTiers = tower.tiers.slice(0, data.tierCount);
        }
        return {
          ...tower,
          name: data.name,
          model: data.model,
          colorId: data.colorId,
          customColor: data.customColor,
          tiers: nextTiers,
        };
      });
    }
    setTowerModalMode(null);
  }

  function handleDuplicateActiveTower() {
    const copy = duplicateTower(activeTower);
    setTowers((prev) => [...prev, copy]);
    setActiveTowerId(copy.id);
    setActiveTierIndex(0);
    setTowerModalMode(null);
    trackEvent('tower_duplicate');
  }

  async function handleShareActiveTower() {
    const { result, url } = await sharePlanLink([activeTower], 'tower');
    if (result === 'cancelled') return;
    if (result === 'shared') {
      setShareNotice({ text: `Shared link for "${activeTower.name}".`, tone: 'ok' });
    } else if (result === 'copied') {
      setShareNotice({ text: `Share link copied for "${activeTower.name}"!`, tone: 'ok' });
    } else {
      window.location.hash = new URL(url).hash;
      setShareNotice({ text: 'Share link placed in your address bar.', tone: 'ok' });
    }
    setTowerModalMode(null);
    globalThis.setTimeout(() => setShareNotice(null), 3500);
  }

  function handleDeleteActiveTower() {
    if (towers.length <= 1) return;
    pushUndo(`Deleted ${activeTower.name}`, towers);
    const remaining = towers.filter((t) => t.id !== activeTower.id);
    setTowers(remaining);
    setActiveTowerId(remaining[0].id);
    setActiveTierIndex(0);
    setTowerModalMode(null);
  }

  const currentEditingPocketObj =
    editingPocket !== null
      ? activeTower.tiers[editingPocket.tierIndex]?.pockets[editingPocket.pocketIndex] ?? null
      : null;

  const brushLabel = quickPlantBrush
    ? `${quickPlantBrush.customEmoji || getPlantById(quickPlantBrush.plantId)?.emoji || '🌱'} ${
        getPocketDisplayName(quickPlantBrush) || 'Plant'
      }`
    : '';

  return (
    <>
      <div className="app-shell">
        <header className="app-header">
          <div className="header-inner">
            <div className="brand-row">
              <h1 className="brand-title">
                <span className="brand-badge" style={{ background: activeColor.hex }} aria-hidden="true">
                  <Sprout size={18} />
                </span>
                TierGrow
              </h1>

              <div className="header-actions">
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
                  aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                  title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
                >
                  {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
                </button>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => setToolsOpen(true)}
                  aria-label="Garden tools, harvests, seed list, care settings, and backup"
                  title="Tools"
                >
                  <ClipboardList size={17} />
                  <span className="header-btn-label">Tools</span>
                </button>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => setTowerModalMode('edit')}
                  aria-label="Tower settings"
                  title="Settings"
                >
                  <Settings size={17} />
                  <span className="header-btn-label">Settings</span>
                </button>
                <button
                  type="button"
                  className="icon-btn primary"
                  onClick={() => setTowerModalMode('create')}
                  aria-label="Add tower"
                  title="Add Tower"
                >
                  <Plus size={17} />
                  <span>
                    Add<span className="header-btn-label-sm"> Tower</span>
                  </span>
                </button>
              </div>
            </div>

            <div className="tower-tabs" role="group" aria-label="Your towers">
              {towers.map((tower) => {
                const tColor = resolveTowerColor(tower.colorId, tower.customColor);
                const isSelected = tower.id === activeTower.id;
                return (
                  <button
                    key={tower.id}
                    type="button"
                    className="tower-tab"
                    aria-pressed={isSelected}
                    onClick={() => {
                      setActiveTowerId(tower.id);
                      setActiveTierIndex(0);
                      setSwapSource(null);
                    }}
                  >
                    <span className="tower-dot" style={{ background: tColor.hex }} aria-hidden="true" />
                    <span>{tower.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </header>

        {storageWarning && (
          <div role="alert" className="storage-alert">
            <span>{storageWarning}</span>
            <button
              type="button"
              className="btn"
              style={{ minHeight: 30, padding: '0.15rem 0.55rem', fontSize: '0.76rem' }}
              onClick={() => setStorageWarning(null)}
            >
              Dismiss
            </button>
          </div>
        )}

        {shareNotice && (
          <div
            role={shareNotice.tone === 'error' ? 'alert' : 'status'}
            className={shareNotice.tone === 'error' ? 'storage-alert' : 'tier-tip-banner is-success'}
            style={
              shareNotice.tone === 'ok'
                ? { maxWidth: 1120, width: 'calc(100% - 2rem)', margin: '0.65rem auto 0', justifyContent: 'space-between' }
                : undefined
            }
          >
            <span>{shareNotice.text}</span>
            <button
              type="button"
              className="btn"
              style={{ minHeight: 28, padding: '0.1rem 0.55rem', fontSize: '0.76rem' }}
              onClick={() => setShareNotice(null)}
            >
              Dismiss
            </button>
          </div>
        )}

        <main className="app-main">
          <aside className="card tower-overview-card" aria-label="Tower overview and color">
            <div className="tower-meta-header">
              <div style={{ minWidth: 0 }}>
                <h2 className="tower-name">{activeTower.name}</h2>
                <p className="tower-subtitle">
                  {TOWER_MODELS[activeTower.model]?.label ?? 'Custom'} · {plantedTotal}/{totalPockets} planted
                </p>
              </div>
              <button
                type="button"
                className="tower-share-btn"
                onClick={handleShareActiveTower}
                aria-label={`Share ${activeTower.name}`}
                title="Share this tower link"
              >
                <Share2 size={14} />
                <span>Share</span>
              </button>
            </div>

            <Suspense
              fallback={
                <div className="tower-3d-wrap">
                  <div
                    className="tower-3d-canvas"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--text-muted)',
                      fontSize: '0.85rem',
                    }}
                  >
                    Loading 3D tower…
                  </div>
                </div>
              }
            >
              <Tower3DView
                tower={activeTower}
                color={activeColor}
                activeTierIndex={activeTierIndex}
                onSelectTier={setActiveTierIndex}
                onSelectPocket={handlePocketTap}
              />
            </Suspense>

            <div className="care-bar" role="group" aria-label="Tower care log">
              {(() => {
                const wateredToday = isTodayIso(activeTower.lastWatered);
                const fedToday = isTodayIso(activeTower.lastFertilized);
                const rotatedToday = isTodayIso(activeTower.lastRotated);
                const waterOverdue = !wateredToday && isCareOverdue(activeTower.lastWatered, settings.careIntervals.waterDays);
                const feedOverdue = !fedToday && isCareOverdue(activeTower.lastFertilized, settings.careIntervals.fertilizeDays);
                const rotateOverdue = !rotatedToday && isCareOverdue(activeTower.lastRotated, settings.careIntervals.rotateDays);
                const angle = activeTower.rotationDeg ?? 0;
                return (
                  <>
                    <button
                      type="button"
                      className={`care-btn ${wateredToday ? 'done-today' : waterOverdue ? 'overdue' : ''}`}
                      aria-pressed={wateredToday}
                      onClick={() =>
                        updateActiveTower((t) => ({
                          ...t,
                          lastWatered: wateredToday ? undefined : new Date().toISOString(),
                        }))
                      }
                      title={wateredToday ? 'Tap to clear today’s watering log' : 'Log watered today'}
                    >
                      {wateredToday ? (
                        <Check size={15} style={{ color: '#2D5A3C' }} />
                      ) : (
                        <Droplets size={15} style={{ color: '#2F7A78' }} />
                      )}
                      <span className="care-label">
                        {wateredToday ? 'Watered ✓' : 'Watered'}
                        {waterOverdue && <span className="care-overdue-dot" aria-label="due" />}
                      </span>
                      <span className="care-sub">
                        {waterOverdue ? `Due · ${formatRelativeDay(activeTower.lastWatered)}` : formatRelativeDay(activeTower.lastWatered)}
                      </span>
                    </button>
                    <button
                      type="button"
                      className={`care-btn ${fedToday ? 'done-today' : feedOverdue ? 'overdue' : ''}`}
                      aria-pressed={fedToday}
                      onClick={() =>
                        updateActiveTower((t) => ({
                          ...t,
                          lastFertilized: fedToday ? undefined : new Date().toISOString(),
                        }))
                      }
                      title={fedToday ? 'Tap to clear today’s feeding log' : 'Log fertilized today'}
                    >
                      {fedToday ? (
                        <Check size={15} style={{ color: '#2D5A3C' }} />
                      ) : (
                        <Sparkles size={15} style={{ color: '#6B7B47' }} />
                      )}
                      <span className="care-label">
                        {fedToday ? 'Fed ✓' : 'Fed'}
                        {feedOverdue && <span className="care-overdue-dot" aria-label="due" />}
                      </span>
                      <span className="care-sub">
                        {feedOverdue ? `Due · ${formatRelativeDay(activeTower.lastFertilized)}` : formatRelativeDay(activeTower.lastFertilized)}
                      </span>
                    </button>
                    <button
                      type="button"
                      className={`care-btn ${rotatedToday ? 'done-today' : rotateOverdue ? 'overdue' : ''}`}
                      aria-pressed={rotatedToday}
                      onClick={() =>
                        updateActiveTower((t) => ({
                          ...t,
                          lastRotated: rotatedToday ? undefined : new Date().toISOString(),
                          rotationDeg: ((t.rotationDeg ?? 0) + 90) % 360,
                        }))
                      }
                      title="Log 90° tower rotation"
                    >
                      {rotatedToday ? (
                        <Check size={15} style={{ color: '#2D5A3C' }} />
                      ) : (
                        <RotateCw size={15} style={{ color: '#C25E3E' }} />
                      )}
                      <span className="care-label">
                        {rotatedToday ? 'Rotated ✓' : 'Rotate 90°'}
                        {rotateOverdue && <span className="care-overdue-dot" aria-label="due" />}
                      </span>
                      <span className="care-sub">
                        {angle > 0 ? `${angle}° · ` : ''}
                        {rotateOverdue ? `Due · ${formatRelativeDay(activeTower.lastRotated)}` : formatRelativeDay(activeTower.lastRotated)}
                      </span>
                    </button>
                  </>
                );
              })()}
            </div>

            <div className="field-group">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
                <span className="field-label">Tower Color ({activeColor.name})</span>
                {activeTower.tiers.some((t) => t.colorId !== undefined) && (
                  <button
                    type="button"
                    className="btn"
                    style={{ minHeight: 26, padding: '0.1rem 0.5rem', fontSize: '0.72rem' }}
                    onClick={() => {
                      pushUndo('Reset tier colors', towers);
                      updateActiveTower((t) => ({
                        ...t,
                        tiers: t.tiers.map(({ colorId: _c, customColor: _cc, ...rest }) => rest),
                      }));
                    }}
                  >
                    Apply to all tiers
                  </button>
                )}
              </div>
              <div className="color-strip" role="group" aria-label="Quick change tower color">
                {TOWER_COLORS.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    className="color-swatch"
                    style={{ backgroundColor: c.hex }}
                    aria-label={`Set tower color to ${c.name}`}
                    aria-pressed={activeTower.colorId === c.id}
                    onClick={() =>
                      updateActiveTower((t) => ({ ...t, colorId: c.id, customColor: undefined }))
                    }
                    title={c.name}
                  />
                ))}
                <label className="custom-color-wrap" title="Pick custom tower color">
                  +
                  <input
                    type="color"
                    className="custom-color-input"
                    aria-label="Pick custom tower color"
                    value={activeColor.hex}
                    onChange={(e) =>
                      updateActiveTower((t) => ({
                        ...t,
                        colorId: 'custom',
                        customColor: e.target.value,
                      }))
                    }
                  />
                </label>
              </div>
            </div>
          </aside>

          <LevelCarousel
            tower={activeTower}
            color={activeColor}
            activeTierIndex={activeTierIndex}
            seasons={seasons}
            settings={settings}
            swapMode={swapMode}
            swapSource={swapSource}
            quickPlantActive={Boolean(quickPlantBrush)}
            onTierChange={setActiveTierIndex}
            onSelectPocket={handlePocketTap}
            onTierColorChange={(tierIdx, colorId, customColor) =>
              updateActiveTower((t) => ({
                ...t,
                tiers: t.tiers.map((tier, idx) => {
                  if (idx !== tierIdx) return tier;
                  if (!colorId) {
                    const { colorId: _c, customColor: _cc, ...rest } = tier;
                    return rest;
                  }
                  return {
                    ...tier,
                    colorId,
                    customColor: colorId === 'custom' ? customColor : undefined,
                  };
                }),
              }))
            }
            onTierLabelChange={(tierIdx, label) =>
              updateActiveTower((t) => ({
                ...t,
                tiers: t.tiers.map((tier, idx) =>
                  idx === tierIdx ? { ...tier, label: label || undefined } : tier
                ),
              }))
            }
            onMoveTier={handleMoveTier}
            onToggleSwapMode={() => {
              setQuickPlantBrush(null);
              setSwapSource(null);
              setSwapMode((s) => !s);
            }}
          />
        </main>

        {(quickPlantBrush || swapMode) && (
          <div className="brush-bar" role="status">
            <span>
              {quickPlantBrush
                ? `Quick-planting ${brushLabel} — tap pockets to fill`
                : swapSource
                ? `Selected T${swapSource.tierIndex + 1} P#${swapSource.pocketIndex + 1} — tap another pocket to swap`
                : 'Swap mode — tap the first pocket to move'}
            </span>
            <button
              type="button"
              className="btn"
              style={{ minHeight: 30, padding: '0.15rem 0.7rem', fontSize: '0.78rem', color: '#1e2920', background: '#fff' }}
              onClick={() => {
                setQuickPlantBrush(null);
                setSwapMode(false);
                setSwapSource(null);
              }}
            >
              Done
            </button>
          </div>
        )}

        <footer className="app-footer">
          <span>
            Unofficial planner compatible with GreenStalk® vertical planters. Not affiliated with or endorsed by GardenWell Inc.
          </span>
          <span className="app-footer-links">
            <a href="./privacy.html">Privacy</a>
            <a
              href="https://github.com/ahumpo7/tiergrow/issues"
              target="_blank"
              rel="noopener noreferrer"
            >
              Send Feedback
            </a>
            {import.meta.env.VITE_SUPPORT_URL && (
              <a
                href={import.meta.env.VITE_SUPPORT_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('support_link_click')}
              >
                Support This Project
              </a>
            )}
          </span>
        </footer>

        <PlantPickerDialog
          open={editingPocket !== null}
          tierNumber={editingPocket !== null ? editingPocket.tierIndex + 1 : 1}
          totalTiers={activeTower.tiers.length}
          pocket={currentEditingPocketObj}
          settings={settings}
          photoCache={photoCache}
          onClose={() => setEditingPocket(null)}
          onSavePocket={handleSavePocket}
          onStartQuickPlant={(brush) => {
            setSwapMode(false);
            setSwapSource(null);
            setQuickPlantBrush(brush);
          }}
        />

        <TowerModalDialog
          open={towerModalMode !== null}
          mode={towerModalMode ?? 'create'}
          initialTower={activeTower}
          canDelete={towers.length > 1}
          onClose={() => setTowerModalMode(null)}
          onSubmit={handleCreateOrEditTower}
          onShare={handleShareActiveTower}
          onDuplicate={handleDuplicateActiveTower}
          onDelete={handleDeleteActiveTower}
        />

        <GardenToolsDialog
          open={toolsOpen}
          towers={towers}
          activeTower={activeTower}
          seasons={seasons}
          seedChecks={seedChecks}
          settings={settings}
          onSaveSettings={setSettings}
          onClose={() => setToolsOpen(false)}
          onToggleSeedCheck={(key) =>
            setSeedChecks((prev) => ({ ...prev, [key]: !prev[key] }))
          }
          onClearSeedChecks={() => setSeedChecks({})}
          onSaveSeason={(name) =>
            setSeasons((prev) => [
              {
                id: `season-${Date.now()}`,
                name,
                savedAt: new Date().toISOString(),
                towers: JSON.parse(JSON.stringify(towers)),
              },
              ...prev,
            ])
          }
          onRestoreSeason={(season) => {
            pushUndo(`Restored "${season.name}"`, towers);
            setTowers(JSON.parse(JSON.stringify(season.towers)));
            setActiveTowerId(season.towers[0]?.id ?? '');
            setActiveTierIndex(0);
            setToolsOpen(false);
          }}
          onDeleteSeason={(id) =>
            setSeasons((prev) => prev.filter((s) => s.id !== id))
          }
          onImportTowers={(imported) => {
            pushUndo('Imported plan', towers);
            setTowers(imported);
            setActiveTowerId(imported[0]?.id ?? '');
            setActiveTierIndex(0);
          }}
          onPrintMap={() => {
            globalThis.setTimeout(() => window.print(), 120);
          }}
          googleClientId={googleClientId}
          googleAccessToken={googleAccessToken}
          linkedSheet={linkedSheet}
          autoSyncSheet={autoSyncSheet}
          sheetSyncError={sheetSyncError}
          onSaveGoogleConfig={(cfg) => {
            if (cfg.clientId !== undefined) {
              setGoogleClientId(cfg.clientId);
              localStorage.setItem('greenstalk-google-client-id', cfg.clientId);
            }
            if (cfg.accessToken !== undefined) {
              setGoogleAccessToken(cfg.accessToken);
              if (cfg.accessToken) setSheetSyncError(null);
            }
            if (cfg.linkedSheet !== undefined) {
              setLinkedSheet(cfg.linkedSheet);
              if (cfg.linkedSheet) {
                localStorage.setItem('greenstalk-linked-sheet', JSON.stringify(cfg.linkedSheet));
              } else {
                localStorage.removeItem('greenstalk-linked-sheet');
                setSheetSyncError(null);
              }
            }
            if (cfg.autoSync !== undefined) {
              setAutoSyncSheet(cfg.autoSync);
              localStorage.setItem('greenstalk-sheet-autosync', String(cfg.autoSync));
            }
          }}
        />

        <AppDialog
          open={pendingSharedTowers !== null}
          titleId="shared-plan-dialog-title"
          title="Import Shared Garden Plan"
          onClose={() => setPendingSharedTowers(null)}
          footer={
            <>
              <button type="button" className="btn" onClick={() => setPendingSharedTowers(null)}>
                Cancel
              </button>
              <button
                type="button"
                className="btn danger"
                onClick={() => {
                  if (!pendingSharedTowers) return;
                  const fresh = cloneTowersWithFreshIds(pendingSharedTowers);
                  pushUndo('Replaced plan with shared link', towers);
                  setTowers(fresh);
                  setActiveTowerId(fresh[0]?.id ?? '');
                  setActiveTierIndex(0);
                  setPendingSharedTowers(null);
                  trackEvent('share_link_import', { mode: 'replace', count: fresh.length });
                }}
              >
                Replace My Plan
              </button>
              <button
                type="button"
                className="btn primary"
                onClick={() => {
                  if (!pendingSharedTowers) return;
                  const fresh = cloneTowersWithFreshIds(pendingSharedTowers);
                  pushUndo(`Added ${fresh.length} shared ${fresh.length === 1 ? 'tower' : 'towers'}`, towers);
                  setTowers((prev) => [...prev, ...fresh]);
                  setActiveTowerId(fresh[0]?.id ?? '');
                  setActiveTierIndex(0);
                  setPendingSharedTowers(null);
                  trackEvent('share_link_import', { mode: 'append', count: fresh.length });
                }}
              >
                Add to My Towers
              </button>
            </>
          }
        >
          {pendingSharedTowers && (() => {
            const totalTiers = pendingSharedTowers.reduce((sum, t) => sum + t.tiers.length, 0);
            const totalPlanted = pendingSharedTowers.reduce(
              (sum, t) =>
                sum +
                t.tiers.reduce(
                  (ts, tier) => ts + tier.pockets.filter((p) => p.plantId !== null || p.customName).length,
                  0
                ),
              0
            );
            return (
              <div className="field-group" style={{ gap: '0.7rem' }}>
                <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                  Someone shared{' '}
                  <strong>
                    {pendingSharedTowers.length}{' '}
                    {pendingSharedTowers.length === 1 ? 'tower' : 'towers'}
                  </strong>{' '}
                  ({totalTiers} tiers · {totalPlanted} planted pockets). Choose how to open it:
                </p>
                <div className="variety-list">
                  {pendingSharedTowers.map((t, i) => {
                    const c = resolveTowerColor(t.colorId, t.customColor);
                    const planted = t.tiers.reduce(
                      (ts, tier) => ts + tier.pockets.filter((p) => p.plantId !== null || p.customName).length,
                      0
                    );
                    return (
                      <div key={`${t.id}-${i}`} className="variety-row-btn" style={{ cursor: 'default' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                          <span className="tower-dot" style={{ background: c.hex }} aria-hidden="true" />
                          <div>
                            <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{t.name}</div>
                            <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                              {t.tiers.length} tiers · {planted}/{t.tiers.length * 6} planted
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  Your existing towers stay safe if you choose <strong>Add to My Towers</strong>.
                </p>
              </div>
            );
          })()}
        </AppDialog>
      </div>

      {undoState && (
        <div className="undo-toast" role="status" aria-live="polite">
          <span>{undoState.label}</span>
          <button
            type="button"
            className="btn"
            style={{
              minHeight: 28,
              padding: '0.1rem 0.55rem',
              fontSize: '0.78rem',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 4,
              color: '#1e2920',
              background: '#fff',
            }}
            onClick={handleUndo}
          >
            <Undo2 size={13} />
            <span>Undo</span>
          </button>
        </div>
      )}

      <PrintPocketMap towers={towers} />
    </>
  );
};
