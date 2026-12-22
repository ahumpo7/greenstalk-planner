import React, { useEffect, useState } from 'react';
import { AppDialog } from './AppDialog';
import { TOWER_COLORS, resolveTowerColor } from '../data/towerColors';
import { TOWER_MODELS } from '../utils/storage';
import { Tower, TowerModel } from '../types';

interface TowerModalDialogProps {
  open: boolean;
  mode: 'create' | 'edit';
  initialTower?: Tower;
  canDelete: boolean;
  onClose: () => void;
  onSubmit: (data: {
    name: string;
    model: TowerModel;
    colorId: string;
    customColor?: string;
    tierCount: number;
  }) => void;
  onDelete?: () => void;
}

export const TowerModalDialog: React.FC<TowerModalDialogProps> = ({
  open,
  mode,
  initialTower,
  canDelete,
  onClose,
  onSubmit,
  onDelete,
}) => {
  const [name, setName] = useState('');
  const [model, setModel] = useState<TowerModel>('original-5');
  const [tierCount, setTierCount] = useState(5);
  const [colorId, setColorId] = useState('evergreen');
  const [customColor, setCustomColor] = useState('#3B8282');

  useEffect(() => {
    if (!open) return;
    if (mode === 'edit' && initialTower) {
      setName(initialTower.name);
      setModel(initialTower.model);
      setTierCount(initialTower.tiers.length);
      setColorId(initialTower.colorId);
      setCustomColor(initialTower.customColor || '#3B8282');
    } else {
      setName('');
      setModel('original-5');
      setTierCount(5);
      setColorId('terracotta');
      setCustomColor('#3B8282');
    }
  }, [open, mode, initialTower]);

  function handleModelChange(nextModel: TowerModel) {
    setModel(nextModel);
    if (nextModel !== 'custom') {
      setTierCount(TOWER_MODELS[nextModel].defaultTiers);
    }
  }

  const activeColor = resolveTowerColor(colorId, customColor);

  return (
    <AppDialog
      open={open}
      titleId="tower-modal-title"
      title={mode === 'create' ? 'Add GreenStalk Tower' : 'Tower Settings'}
      onClose={onClose}
      footer={
        <>
          {mode === 'edit' && canDelete && onDelete && (
            <button type="button" className="btn danger" onClick={onDelete}>
              Delete Tower
            </button>
          )}
          <button type="button" className="btn" onClick={onClose}>
            Cancel
          </button>
          <button
            type="button"
            className="btn primary"
            onClick={() =>
              onSubmit({
                name: name.trim() || 'My GreenStalk',
                model,
                colorId,
                customColor: colorId === 'custom' ? customColor : undefined,
                tierCount,
              })
            }
          >
            {mode === 'create' ? 'Create Tower' : 'Save Changes'}
          </button>
        </>
      }
    >
      <div className="field-group">
        <label htmlFor="tower-name-input" className="field-label">
          Tower Name
        </label>
        <input
          id="tower-name-input"
          type="text"
          className="text-input"
          placeholder="e.g. Deck Strawberry Tower"
          value={name}
          onChange={(e) => setName(e.target.value)}
          autoFocus
        />
      </div>

      <div className="field-group">
        <label htmlFor="tower-model-select" className="field-label">
          Tower Model
        </label>
        <select
          id="tower-model-select"
          className="select-input"
          value={model}
          onChange={(e) => handleModelChange(e.target.value as TowerModel)}
        >
          {(Object.keys(TOWER_MODELS) as TowerModel[]).map((m) => (
            <option key={m} value={m}>
              {TOWER_MODELS[m].label}
            </option>
          ))}
        </select>
        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
          {TOWER_MODELS[model].description}
        </span>
      </div>

      <div className="field-group">
        <label htmlFor="tower-tier-count" className="field-label">
          Number of Tiers ({tierCount} tiers · {tierCount * 6} pockets)
        </label>
        <input
          id="tower-tier-count"
          type="range"
          min={2}
          max={7}
          value={tierCount}
          onChange={(e) => {
            setTierCount(Number(e.target.value));
            setModel('custom');
          }}
        />
      </div>

      <div className="field-group">
        <span className="field-label">Tower Color — {activeColor.name}</span>
        <div className="color-strip" role="group" aria-label="Select tower color">
          {TOWER_COLORS.map((c) => (
            <button
              key={c.id}
              type="button"
              className="color-swatch"
              style={{ backgroundColor: c.hex }}
              aria-label={c.name}
              aria-pressed={colorId === c.id}
              onClick={() => setColorId(c.id)}
              title={c.name}
            />
          ))}
          <label className="custom-color-wrap" title="Pick custom color">
            +
            <input
              type="color"
              className="custom-color-input"
              aria-label="Custom tower color"
              value={customColor}
              onChange={(e) => {
                setCustomColor(e.target.value);
                setColorId('custom');
              }}
            />
          </label>
        </div>
      </div>
    </AppDialog>
  );
};
