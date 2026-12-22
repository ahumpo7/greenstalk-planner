import React, { useEffect, useMemo, useState } from 'react';
import { AppDialog } from './AppDialog';
import { CATEGORY_LABELS, PLANTS } from '../data/plants';
import { PlantCategory, PocketSlot } from '../types';

interface PlantPickerDialogProps {
  open: boolean;
  tierNumber: number;
  pocket: PocketSlot | null;
  onClose: () => void;
  onSavePocket: (updated: PocketSlot, applyToWholeTier?: boolean) => void;
}

const CUSTOM_EMOJIS = ['🌱', '🌿', '🍓', '🍅', '🥬', '🌶️', '🫑', '🥕', '🌸', '🌼', '🫛', '🧅'];

export const PlantPickerDialog: React.FC<PlantPickerDialogProps> = ({
  open,
  tierNumber,
  pocket,
  onClose,
  onSavePocket,
}) => {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<PlantCategory | 'all'>('all');
  const [selectedPlantId, setSelectedPlantId] = useState<string | null>(null);
  const [customName, setCustomName] = useState('');
  const [customEmoji, setCustomEmoji] = useState('🌱');
  const [notes, setNotes] = useState('');
  const [plantedDate, setPlantedDate] = useState('');

  useEffect(() => {
    if (open && pocket) {
      setSearch('');
      setCategory(pocket.customName ? 'custom' : 'all');
      setSelectedPlantId(pocket.plantId);
      setCustomName(pocket.customName || '');
      setCustomEmoji(pocket.customEmoji || '🌱');
      setNotes(pocket.notes || '');
      setPlantedDate(pocket.plantedDate || '');
    }
  }, [open, pocket]);

  const filteredPlants = useMemo(() => {
    const q = search.trim().toLowerCase();
    return PLANTS.filter((p) => {
      if (category !== 'all' && category !== 'custom' && p.category !== category) return false;
      if (q && !p.name.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [search, category]);

  if (!pocket) return null;

  const isCustomMode = category === 'custom';

  function handleSave(applyToWholeTier = false) {
    if (!pocket) return;
    if (isCustomMode) {
      const trimmed = customName.trim();
      onSavePocket(
        {
          pocketIndex: pocket.pocketIndex,
          plantId: null,
          customName: trimmed || undefined,
          customEmoji: trimmed ? customEmoji : undefined,
          notes: notes.trim() || undefined,
          plantedDate: plantedDate || undefined,
        },
        applyToWholeTier
      );
      return;
    }

    onSavePocket(
      {
        pocketIndex: pocket.pocketIndex,
        plantId: selectedPlantId,
        customName: undefined,
        customEmoji: undefined,
        notes: notes.trim() || undefined,
        plantedDate: plantedDate || undefined,
      },
      applyToWholeTier
    );
  }

  function handleClear() {
    if (!pocket) return;
    onSavePocket({
      pocketIndex: pocket.pocketIndex,
      plantId: null,
    });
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
          Search plants
        </label>
        <input
          id="plant-search"
          type="search"
          className="text-input"
          placeholder="Search plants (e.g. strawberry, basil, lettuce)..."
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
          onClick={() => setCategory('all')}
        >
          All
        </button>
        {(Object.keys(CATEGORY_LABELS) as PlantCategory[]).map((cat) => (
          <button
            key={cat}
            type="button"
            className="cat-pill"
            aria-pressed={category === cat}
            onClick={() => setCategory(cat)}
          >
            {CATEGORY_LABELS[cat]}
          </button>
        ))}
      </div>

      {isCustomMode ? (
        <div className="field-group">
          <label htmlFor="custom-plant-name" className="field-label">
            Custom Plant Name
          </label>
          <input
            id="custom-plant-name"
            type="text"
            className="text-input"
            placeholder="e.g. Alpine Strawberry, Lemon Verbena"
            value={customName}
            onChange={(e) => setCustomName(e.target.value)}
          />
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
      ) : (
        <div className="plant-grid" role="group" aria-label="Select a plant">
          {filteredPlants.map((plant) => {
            const isSelected = selectedPlantId === plant.id;
            return (
              <button
                key={plant.id}
                type="button"
                className="plant-option-btn"
                aria-pressed={isSelected}
                onClick={() => setSelectedPlantId(plant.id)}
              >
                <span style={{ fontSize: '1.55rem', lineHeight: 1 }} aria-hidden="true">
                  {plant.emoji}
                </span>
                <span style={{ fontWeight: 700, fontSize: '0.85rem' }}>{plant.name}</span>
                {plant.daysToHarvest && (
                  <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                    {plant.daysToHarvest}
                  </span>
                )}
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
    </AppDialog>
  );
};
