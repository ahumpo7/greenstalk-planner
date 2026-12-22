import React, { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import { Check, ClipboardList, Droplets, Plus, RotateCw, Settings, Sparkles, Sprout } from 'lucide-react';
import { PocketSlot, SeasonArchive, Tower, TowerModel } from './types';
import { TOWER_COLORS, resolveTowerColor } from './data/towerColors';
import {
  TOWER_MODELS,
  createEmptyTiers,
  createTower,
  decodePlanFromHash,
  loadSeasons,
  loadSeedChecklist,
  loadTowers,
  saveSeasons,
  saveSeedChecklist,
  saveTowers,
} from './utils/storage';
import { formatRelativeDay, isTodayIso } from './utils/gardenHelpers';
import { GoogleSheetsApiError, syncTowersToGoogleSheet } from './utils/googleSheetsApi';
import { LevelCarousel } from './components/LevelCarousel';
import { PlantPickerDialog } from './components/PlantPickerDialog';
import { TowerModalDialog } from './components/TowerModalDialog';
import { GardenToolsDialog } from './components/GardenToolsDialog';

const Tower3DView = lazy(() =>
  import('./components/Tower3DView').then((m) => ({ default: m.Tower3DView }))
);

const STORAGE_FULL_MSG =
  'Browser storage is full — latest changes could not be saved locally. Remove some pocket photos or export a JSON backup in Tools.';

export const App: React.FC = () => {
  const [towers, setTowers] = useState<Tower[]>(() => {
    const shared = decodePlanFromHash(window.location.hash);
    if (shared) {
      window.history.replaceState(null, '', window.location.pathname);
      return shared;
    }
    return loadTowers();
  });
  const [activeTowerId, setActiveTowerId] = useState<string>(() => towers[0]?.id ?? '');
  const [activeTierIndex, setActiveTierIndex] = useState(0);
  const [seasons, setSeasons] = useState<SeasonArchive[]>(() => loadSeasons());
  const [seedChecks, setSeedChecks] = useState<Record<string, boolean>>(() => loadSeedChecklist());
  const [storageWarning, setStorageWarning] = useState<string | null>(null);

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

  const activeTower = useMemo(
    () => towers.find((t) => t.id === activeTowerId) ?? towers[0],
    [towers, activeTowerId]
  );

  // Keep activeTierIndex within bounds when switching towers or resizing tiers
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

  function updateActiveTower(updater: (t: Tower) => Tower) {
    setTowers((prev) => prev.map((t) => (t.id === activeTower.id ? updater(t) : t)));
  }

  function handleSavePocket(updated: PocketSlot, applyToWholeTier = false) {
    if (!editingPocket) return;
    const { tierIndex, pocketIndex } = editingPocket;

    updateActiveTower((tower) => ({
      ...tower,
      tiers: tower.tiers.map((tier, idx) => {
        if (idx !== tierIndex) return tier;
        return {
          ...tier,
          pockets: tier.pockets.map((p) => {
            if (applyToWholeTier || p.pocketIndex === pocketIndex) {
              return { ...updated, pocketIndex: p.pocketIndex };
            }
            return p;
          }),
        };
      }),
    }));
    setEditingPocket(null);
  }

  function handleCreateOrEditTower(data: {
    name: string;
    model: TowerModel;
    colorId: string;
    customColor?: string;
    tierCount: number;
  }) {
    if (towerModalMode === 'create') {
      const created = createTower(data);
      setTowers((prev) => [...prev, created]);
      setActiveTowerId(created.id);
      setActiveTierIndex(0);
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

  function handleDeleteActiveTower() {
    if (towers.length <= 1) return;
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

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="header-inner">
          <div className="brand-row">
            <h1 className="brand-title">
              <span className="brand-badge" style={{ background: activeColor.hex }} aria-hidden="true">
                <Sprout size={18} />
              </span>
              GreenStalk Planner
            </h1>

            <div className="header-actions">
              <button
                type="button"
                className="icon-btn"
                onClick={() => setToolsOpen(true)}
                aria-label="Garden tools, seed list, and backup"
              >
                <ClipboardList size={17} />
                <span>Tools</span>
              </button>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setTowerModalMode('edit')}
                aria-label="Tower settings"
              >
                <Settings size={17} />
                <span>Settings</span>
              </button>
              <button
                type="button"
                className="icon-btn primary"
                onClick={() => setTowerModalMode('create')}
              >
                <Plus size={17} />
                <span>Add Tower</span>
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
        <div
          role="alert"
          style={{
            margin: '0.75rem auto 0',
            width: 'min(100% - 1.5rem, 1120px)',
            padding: '0.65rem 0.9rem',
            borderRadius: 'var(--radius-sm)',
            background: '#fdf2ee',
            border: '1px solid #e7bfb1',
            color: '#7f2f19',
            fontSize: '0.84rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.75rem',
          }}
        >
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

      <main className="app-main">
        <aside className="card tower-overview-card" aria-label="Tower overview and color">
          <div className="tower-meta-header">
            <div>
              <h2 className="tower-name">{activeTower.name}</h2>
              <p className="tower-subtitle">
                {TOWER_MODELS[activeTower.model]?.label ?? 'Custom'} · {plantedTotal}/{totalPockets} planted
              </p>
            </div>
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
              onSelectPocket={(tierIdx, pocketIdx) =>
                setEditingPocket({ tierIndex: tierIdx, pocketIndex: pocketIdx })
              }
            />
          </Suspense>

          <div className="care-bar" role="group" aria-label="Tower care log">
            {(() => {
              const wateredToday = isTodayIso(activeTower.lastWatered);
              const fedToday = isTodayIso(activeTower.lastFertilized);
              const rotatedToday = isTodayIso(activeTower.lastRotated);
              return (
                <>
                  <button
                    type="button"
                    className={`care-btn ${wateredToday ? 'done-today' : ''}`}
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
                    <span className="care-label">{wateredToday ? 'Watered ✓' : 'Watered'}</span>
                    <span className="care-sub">{formatRelativeDay(activeTower.lastWatered)}</span>
                  </button>
                  <button
                    type="button"
                    className={`care-btn ${fedToday ? 'done-today' : ''}`}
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
                    <span className="care-label">{fedToday ? 'Fed ✓' : 'Fed'}</span>
                    <span className="care-sub">{formatRelativeDay(activeTower.lastFertilized)}</span>
                  </button>
                  <button
                    type="button"
                    className={`care-btn ${rotatedToday ? 'done-today' : ''}`}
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
                    <span className="care-label">{rotatedToday ? 'Rotated ✓' : 'Rotate 90°'}</span>
                    <span className="care-sub">{formatRelativeDay(activeTower.lastRotated)}</span>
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
                  onClick={() =>
                    updateActiveTower((t) => ({
                      ...t,
                      tiers: t.tiers.map(({ colorId: _c, customColor: _cc, ...rest }) => rest),
                    }))
                  }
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
          onTierChange={setActiveTierIndex}
          onSelectPocket={(tierIdx, pocketIdx) => setEditingPocket({ tierIndex: tierIdx, pocketIndex: pocketIdx })}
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
        />
      </main>

      <PlantPickerDialog
        open={editingPocket !== null}
        tierNumber={editingPocket !== null ? editingPocket.tierIndex + 1 : 1}
        totalTiers={activeTower.tiers.length}
        pocket={currentEditingPocketObj}
        onClose={() => setEditingPocket(null)}
        onSavePocket={handleSavePocket}
      />

      <TowerModalDialog
        open={towerModalMode !== null}
        mode={towerModalMode ?? 'create'}
        initialTower={activeTower}
        canDelete={towers.length > 1}
        onClose={() => setTowerModalMode(null)}
        onSubmit={handleCreateOrEditTower}
        onDelete={handleDeleteActiveTower}
      />

      <GardenToolsDialog
        open={toolsOpen}
        towers={towers}
        seasons={seasons}
        seedChecks={seedChecks}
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
          setTowers(JSON.parse(JSON.stringify(season.towers)));
          setActiveTowerId(season.towers[0]?.id ?? '');
          setActiveTierIndex(0);
          setToolsOpen(false);
        }}
        onDeleteSeason={(id) =>
          setSeasons((prev) => prev.filter((s) => s.id !== id))
        }
        onImportTowers={(imported) => {
          setTowers(imported);
          setActiveTowerId(imported[0]?.id ?? '');
          setActiveTierIndex(0);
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
    </div>
  );
};
