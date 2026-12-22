import React, { useEffect, useMemo, useState } from 'react';
import { AlertTriangle, ArrowLeft, Camera, ChevronRight, Clock, Paintbrush, Snowflake, Trash2 } from 'lucide-react';
import { AppDialog } from './AppDialog';
import { CATEGORY_LABELS, PLANTS, getPlantById } from '../data/plants';
import { GardenSettings, PlantCategory, PlantDefinition, PlantVariety, PocketSlot } from '../types';
import {
  compressImageFile,
  getFrostAdvice,
  getHarvestStatus,
  getPlacementWarning,
} from '../utils/gardenHelpers';

interface PlantPickerDialogProps {
  open: boolean;
  tierNumber: number;
  totalTiers: number;
  pocket: PocketSlot | null;
  settings: GardenSettings;
  photoCache: Record<string, string>;
  onClose: () => void;
  onSavePocket: (updated: PocketSlot, applyToWholeTier?: boolean) => void;
  onStartQuickPlant: (brush: Omit<PocketSlot, 'pocketIndex' | 'photoDataUrl' | 'photoId'>) => void;
}

const CUSTOM_EMOJIS = ['🌱', '🌿', '🍓', '🍅', '🥬', '🌶️', '🫑', '🥕', '🌸', '🌼', '🫛', '🧅'];

export const PlantPickerDialog: React.FC<PlantPickerDialogProps> = ({
  open,
  tierNumber,
  totalTiers,
  pocket,
  settings,
  photoCache,
  onClose,
  onSavePocket,
  onStartQuickPlant,
}) => {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<PlantCategory | 'all'>('all');
  const [drilledPlantId, setDrilledPlantId] = useState<string | null>(null);

  const [selectedPlantId, setSelectedPlantId] = useState<string | null>(null);
  const [selectedVarietyId, setSelectedVarietyId] = useState<string | undefined>(undefined);
  const [selectedVarietyName, setSelectedVarietyName] = useState<string | undefined>(undefined);
  const [customVarietyInput, setCustomVarietyInput] = useState('');
  const [customDaysInput, setCustomDaysInput] = useState('');

  const [customName, setCustomName] = useState('');
  const [customEmoji, setCustomEmoji] = useState('🌱');
  const [notes, setNotes] = useState('');
  const [plantedDate, setPlantedDate] = useState('');
  const [photoDataUrl, setPhotoDataUrl] = useState<string | undefined>(undefined);
  const [photoId, setPhotoId] = useState<string | undefined>(undefined);

  useEffect(() => {
    if (open && pocket) {
      setSearch('');
      setCategory(pocket.customName ? 'custom' : 'all');
      setDrilledPlantId(pocket.plantId ?? null);
      setSelectedPlantId(pocket.plantId);
      setSelectedVarietyId(pocket.varietyId);
      setSelectedVarietyName(pocket.varietyName);
      setCustomVarietyInput(
        pocket.plantId && !pocket.varietyId && pocket.varietyName ? pocket.varietyName : ''
      );
      setCustomDaysInput(pocket.customDays || '');
      setCustomName(pocket.customName || '');
      setCustomEmoji(pocket.customEmoji || '🌱');
      setNotes(pocket.notes || '');
      setPlantedDate(pocket.plantedDate || '');
      setPhotoId(pocket.photoId);
      setPhotoDataUrl(pocket.photoDataUrl ?? (pocket.photoId ? photoCache[pocket.photoId] : undefined));
    }
  }, [open, pocket, photoCache]);

  const drilledPlant = useMemo(() => getPlantById(drilledPlantId), [drilledPlantId]);

  const searchResults = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return { plants: [] as PlantDefinition[], varieties: [] as { plant: PlantDefinition; variety: PlantVariety }[] };

    const matchingPlants: PlantDefinition[] = [];
    const matchingVarieties: { plant: PlantDefinition; variety: PlantVariety }[] = [];

    for (const plant of PLANTS) {
      if (category !== 'all' && category !== 'custom' && plant.category !== category) continue;
      if (plant.name.toLowerCase().includes(q)) {
        matchingPlants.push(plant);
      }
      for (const v of plant.varieties) {
        if (
          v.name.toLowerCase().includes(q) ||
          (v.notes && v.notes.toLowerCase().includes(q))
        ) {
          matchingVarieties.push({ plant, variety: v });
        }
      }
    }
    return { plants: matchingPlants, varieties: matchingVarieties };
  }, [search, category]);

  const browsedPlants = useMemo(() => {
    return PLANTS.filter((p) => {
      if (category !== 'all' && category !== 'custom' && p.category !== category) return false;
      return true;
    });
  }, [category]);

  if (!pocket) return null;

  const isCustomMode = category === 'custom';
  const isSearching = search.trim().length > 0;

  function buildCurrentPocketPayload(targetPocketIndex: number): PocketSlot {
    if (isCustomMode) {
      const trimmed = customName.trim();
      return {
        pocketIndex: targetPocketIndex,
        plantId: null,
        varietyId: undefined,
        varietyName: undefined,
        customDays: customDaysInput.trim() || undefined,
        customName: trimmed || undefined,
        customEmoji: trimmed ? customEmoji : undefined,
        notes: notes.trim() || undefined,
        plantedDate: plantedDate || undefined,
        photoDataUrl,
        photoId,
      };
    }

    const customVarTrimmed = customVarietyInput.trim();
    return {
      pocketIndex: targetPocketIndex,
      plantId: selectedPlantId,
      varietyId: customVarTrimmed ? undefined : selectedVarietyId,
      varietyName: customVarTrimmed || selectedVarietyName,
      customDays: customVarTrimmed ? customDaysInput.trim() || undefined : undefined,
      customName: undefined,
      customEmoji: undefined,
      notes: notes.trim() || undefined,
      plantedDate: plantedDate || undefined,
      photoDataUrl,
      photoId,
    };
  }

  function handleSave(applyToWholeTier = false) {
    if (!pocket) return;
    onSavePocket(buildCurrentPocketPayload(pocket.pocketIndex), applyToWholeTier);
  }

  function handleStartBrush() {
    if (!pocket) return;
    const payload = buildCurrentPocketPayload(pocket.pocketIndex);
    onSavePocket(payload, false);
    const { pocketIndex: _idx, photoDataUrl: _url, photoId: _pid, ...brush } = payload;
    onStartQuickPlant(brush);
  }

  function handleClear() {
    if (!pocket) return;
    onSavePocket({
      pocketIndex: pocket.pocketIndex,
      plantId: null,
    });
  }

  function selectVariety(plant: PlantDefinition, variety?: PlantVariety) {
    setSelectedPlantId(plant.id);
    setSelectedVarietyId(variety?.id);
    setSelectedVarietyName(variety?.name);
    setCustomVarietyInput('');
  }

  return (
    <AppDialog
      open={open}
      titleId="plant-picker-title"
      title={`Tier ${tierNumber} · Pocket #${pocket.pocketIndex + 1}`}
      onClose={onClose}
      footer={
        <>
          {(pocket.plantId || pocket.customName) && (
            <button type="button" className="btn danger" onClick={handleClear}>
              Clear Spot
            </button>
          )}
          <button
            type="button"
            className="btn"
            onClick={handleStartBrush}
            title="Save here and keep this plant loaded to tap more pockets rapidly"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}
          >
            <Paintbrush size={14} />
            <span>Quick-Plant</span>
          </button>
          <button
            type="button"
            className="btn"
            onClick={() => handleSave(true)}
            title="Fill all 6 pockets in this tier with this plant"
          >
            Fill Whole Tier
          </button>
          <button type="button" className="btn primary" onClick={() => handleSave(false)}>
            Save Spot
          </button>
        </>
      }
    >
      <div className="field-group">
        <label htmlFor="plant-search" className="visually-hidden">
          Search plants or seed varieties
        </label>
        <input
          id="plant-search"
          type="search"
          className="text-input"
          placeholder="Search any plant or variety (e.g. Rutgers, Albion, Genovese)..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            if (category === 'custom') setCategory('all');
          }}
          autoFocus
        />
      </div>

      <div className="category-pills" role="group" aria-label="Plant categories">
        <button
          type="button"
          className="cat-pill"
          aria-pressed={category === 'all'}
          onClick={() => {
            setCategory('all');
            setDrilledPlantId(null);
          }}
        >
          All
        </button>
        {(Object.keys(CATEGORY_LABELS) as PlantCategory[]).map((cat) => (
          <button
            key={cat}
            type="button"
            className="cat-pill"
            aria-pressed={category === cat}
            onClick={() => {
              setCategory(cat);
              setDrilledPlantId(null);
            }}
          >
            {CATEGORY_LABELS[cat]}
          </button>
        ))}
      </div>

      {isCustomMode ? (
        <div className="field-group">
          <label htmlFor="custom-plant-name" className="field-label">
            Custom Plant or Seed Variety
          </label>
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '0.5rem' }}>
            <input
              id="custom-plant-name"
              type="text"
              className="text-input"
              placeholder="e.g. Cherokee Purple Tomato"
              value={customName}
              onChange={(e) => setCustomName(e.target.value)}
            />
            <input
              id="custom-plant-days"
              type="text"
              className="text-input"
              aria-label="Days to harvest"
              placeholder="Days (e.g. 75d)"
              value={customDaysInput}
              onChange={(e) => setCustomDaysInput(e.target.value)}
            />
          </div>
          <span className="field-label" style={{ marginTop: '0.35rem' }}>
            Pick an Icon
          </span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
            {CUSTOM_EMOJIS.map((em) => (
              <button
                key={em}
                type="button"
                className="icon-btn"
                style={{
                  minWidth: 40,
                  minHeight: 40,
                  padding: 0,
                  borderWidth: customEmoji === em ? 2 : 1,
                  borderColor: customEmoji === em ? 'var(--accent)' : 'var(--border)',
                  background: customEmoji === em ? '#edf5ef' : 'var(--surface)',
                }}
                onClick={() => setCustomEmoji(em)}
              >
                {em}
              </button>
            ))}
          </div>
        </div>
      ) : isSearching ? (
        <div className="field-group" style={{ gap: '0.65rem' }}>
          {searchResults.varieties.length > 0 && (
            <>
              <span className="field-label">Seed Varieties ({searchResults.varieties.length})</span>
              <div className="plant-grid" role="group" aria-label="Matching seed varieties">
                {searchResults.varieties.map(({ plant, variety }) => {
                  const isSelected =
                    selectedPlantId === plant.id && selectedVarietyId === variety.id;
                  return (
                    <button
                      key={`${plant.id}-${variety.id}`}
                      type="button"
                      className="plant-option-btn"
                      aria-pressed={isSelected}
                      onClick={() => selectVariety(plant, variety)}
                    >
                      <span style={{ fontSize: '1.45rem', lineHeight: 1 }} aria-hidden="true">
                        {plant.emoji}
                      </span>
                      <span style={{ fontWeight: 700, fontSize: '0.84rem' }}>{variety.name}</span>
                      <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                        {plant.name} {variety.daysToHarvest ? `· ${variety.daysToHarvest}` : ''}
                      </span>
                    </button>
                  );
                })}
              </div>
            </>
          )}

          {searchResults.plants.length > 0 && (
            <>
              <span className="field-label">Plant Types</span>
              <div className="plant-grid" role="group" aria-label="Matching plant types">
                {searchResults.plants.map((plant) => (
                  <button
                    key={plant.id}
                    type="button"
                    className="plant-option-btn"
                    aria-pressed={selectedPlantId === plant.id && !selectedVarietyId}
                    onClick={() => {
                      setSearch('');
                      setDrilledPlantId(plant.id);
                      selectVariety(plant, undefined);
                    }}
                  >
                    <span style={{ fontSize: '1.45rem', lineHeight: 1 }} aria-hidden="true">
                      {plant.emoji}
                    </span>
                    <span style={{ fontWeight: 700, fontSize: '0.84rem' }}>{plant.name}</span>
                    <span style={{ fontSize: '0.7rem', color: 'var(--accent)', fontWeight: 600 }}>
                      {plant.varieties.length} varieties →
                    </span>
                  </button>
                ))}
              </div>
            </>
          )}

          {searchResults.varieties.length === 0 && searchResults.plants.length === 0 && (
            <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', margin: '0.25rem 0' }}>
              No matching varieties found. Try switching to the <strong>Custom</strong> tab to add "{search}".
            </p>
          )}
        </div>
      ) : drilledPlant ? (
        <div className="field-group" style={{ gap: '0.6rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
            <button
              type="button"
              className="icon-btn"
              style={{ minHeight: 34, padding: '0.25rem 0.7rem', fontSize: '0.8rem' }}
              onClick={() => setDrilledPlantId(null)}
            >
              <ArrowLeft size={15} />
              <span>All Plants</span>
            </button>
            <span style={{ fontWeight: 700, fontSize: '0.92rem' }}>
              {drilledPlant.emoji} {drilledPlant.name} Varieties
            </span>
          </div>

          <div className="variety-list" role="group" aria-label={`${drilledPlant.name} varieties`}>
            <button
              type="button"
              className="variety-row-btn"
              aria-pressed={
                selectedPlantId === drilledPlant.id && !selectedVarietyId && !customVarietyInput.trim()
              }
              onClick={() => selectVariety(drilledPlant, undefined)}
            >
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>
                  General {drilledPlant.name}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  Any variety · {drilledPlant.daysToHarvest}
                </div>
              </div>
            </button>

            {drilledPlant.varieties.map((v) => {
              const isSelected =
                selectedPlantId === drilledPlant.id &&
                selectedVarietyId === v.id &&
                !customVarietyInput.trim();
              return (
                <button
                  key={v.id}
                  type="button"
                  className="variety-row-btn"
                  aria-pressed={isSelected}
                  onClick={() => selectVariety(drilledPlant, v)}
                >
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>{v.name}</div>
                    {v.notes && (
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                        {v.notes}
                      </div>
                    )}
                  </div>
                  {v.daysToHarvest && (
                    <span className="tier-tag">{v.daysToHarvest}</span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="field-group">
            <label htmlFor="custom-variety-input" className="field-label">
              Or enter another {drilledPlant.name} variety:
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '0.5rem' }}>
              <input
                id="custom-variety-input"
                type="text"
                className="text-input"
                placeholder={`e.g. Custom ${drilledPlant.name}`}
                value={customVarietyInput}
                onChange={(e) => {
                  setCustomVarietyInput(e.target.value);
                  setSelectedPlantId(drilledPlant.id);
                  setSelectedVarietyId(undefined);
                  setSelectedVarietyName(undefined);
                }}
              />
              <input
                id="custom-variety-days"
                type="text"
                className="text-input"
                aria-label="Days to harvest"
                placeholder="Days (e.g. 75d)"
                value={customDaysInput}
                onChange={(e) => setCustomDaysInput(e.target.value)}
              />
            </div>
          </div>
        </div>
      ) : (
        <div className="plant-grid" role="group" aria-label="Select a plant type to see varieties">
          {browsedPlants.map((plant) => {
            const isSelected = selectedPlantId === plant.id;
            return (
              <button
                key={plant.id}
                type="button"
                className="plant-option-btn"
                aria-pressed={isSelected}
                onClick={() => {
                  setDrilledPlantId(plant.id);
                  if (selectedPlantId !== plant.id) {
                    selectVariety(plant, plant.varieties[0]);
                  }
                }}
              >
                <span style={{ fontSize: '1.55rem', lineHeight: 1 }} aria-hidden="true">
                  {plant.emoji}
                </span>
                <span style={{ fontWeight: 700, fontSize: '0.85rem' }}>{plant.name}</span>
                <span
                  style={{
                    fontSize: '0.72rem',
                    color: 'var(--text-muted)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.15rem',
                  }}
                >
                  {plant.varieties.length} varieties <ChevronRight size={12} />
                </span>
              </button>
            );
          })}
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.65rem' }}>
        <div className="field-group">
          <label htmlFor="pocket-date" className="field-label">
            Planted Date
          </label>
          <input
            id="pocket-date"
            type="date"
            className="text-input"
            value={plantedDate}
            onChange={(e) => setPlantedDate(e.target.value)}
          />
        </div>
        <div className="field-group">
          <label htmlFor="pocket-notes" className="field-label">
            Notes (optional)
          </label>
          <input
            id="pocket-notes"
            type="text"
            className="text-input"
            placeholder="e.g. From seed"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </div>
      </div>

      {(() => {
        const previewHarvest = getHarvestStatus({
          pocketIndex: pocket.pocketIndex,
          plantId: isCustomMode ? null : selectedPlantId,
          varietyId: selectedVarietyId,
          varietyName: customVarietyInput.trim() || selectedVarietyName,
          customDays: customDaysInput.trim() || undefined,
          customName: isCustomMode ? customName : undefined,
          plantedDate: plantedDate || undefined,
        });
        const placementWarn = !isCustomMode
          ? getPlacementWarning(getPlantById(selectedPlantId), tierNumber - 1, totalTiers)
          : null;
        const frostNote = !isCustomMode
          ? getFrostAdvice(getPlantById(selectedPlantId), settings)
          : null;

        return (
          <>
            {previewHarvest && (
              <div className="tier-tip-banner" style={{ background: '#edf5ef', borderColor: '#c3dec9' }}>
                <Clock size={15} style={{ flexShrink: 0, color: '#2D5A3C' }} />
                <span>
                  Harvest progress: <strong>{previewHarvest.label}</strong> ({previewHarvest.elapsedDays} of ~{previewHarvest.targetDays} days · {previewHarvest.progressPct}%)
                </span>
              </div>
            )}
            {frostNote && (
              <div className="tier-tip-banner" style={{ background: '#eef7fb', borderColor: '#bddbe8' }}>
                <Snowflake size={15} style={{ flexShrink: 0, color: '#2B6E8C' }} />
                <span>{frostNote}</span>
              </div>
            )}
            {placementWarn && (
              <div className="tier-tip-banner" style={{ background: '#fff8e8', borderColor: '#edd498' }}>
                <AlertTriangle size={15} style={{ flexShrink: 0, color: '#B8760A' }} />
                <span>{placementWarn}</span>
              </div>
            )}
          </>
        );
      })()}

      <div className="field-group">
        <span className="field-label">Growth Photo (optional)</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
          <label className="btn" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', cursor: 'pointer' }}>
            <Camera size={16} />
            <span>{photoDataUrl ? 'Replace Photo' : 'Add Photo'}</span>
            <input
              type="file"
              accept="image/*"
              capture="environment"
              style={{ display: 'none' }}
              onChange={async (e) => {
                const file = e.target.files?.[0];
                e.target.value = '';
                if (!file) return;
                try {
                  const dataUrl = await compressImageFile(file);
                  setPhotoDataUrl(dataUrl);
                  setPhotoId((prev) => prev ?? `photo-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`);
                } catch {
                  // Ignore unreadable image
                }
              }}
            />
          </label>
          {photoDataUrl && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <img
                src={photoDataUrl}
                alt="Pocket growth"
                style={{ width: 52, height: 52, objectFit: 'cover', borderRadius: 8, border: '1px solid var(--border)' }}
              />
              <button
                type="button"
                className="btn danger"
                style={{ minHeight: 36, padding: '0.25rem 0.6rem' }}
                onClick={() => {
                  setPhotoDataUrl(undefined);
                  setPhotoId(undefined);
                }}
                aria-label="Remove photo"
              >
                <Trash2 size={14} />
              </button>
            </div>
          )}
        </div>
      </div>
    </AppDialog>
  );
};
