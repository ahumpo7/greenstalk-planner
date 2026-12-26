import React, { useEffect, useState } from 'react';
import { Copy, Share2 } from 'lucide-react';
import { AppDialog } from './AppDialog';
import { TOWER_COLORS, resolveTowerColor } from '../data/towerColors';
import { TOWER_TEMPLATES } from '../data/templates';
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
    templateId?: string;
  }) => void;
  onShare?: () => void;
  onDuplicate?: () => void;
  onDelete?: () => void;
}

export const TowerModalDialog: React.FC<TowerModalDialogProps> = ({
  open,
  mode,
  initialTower,
  canDelete,
  onClose,
  onSubmit,
  onShare,
  onDuplicate,
  onDelete,
}) => {
  const [name, setName] = useState('');
  const [model, setModel] = useState<TowerModel>('original-5');
  const [tierCount, setTierCount] = useState(5);
  const [colorId, setColorId] = useState('evergreen');
  const [customColor, setCustomColor] = useState('#3B8282');
  const [templateId, setTemplateId] = useState('blank');

  useEffect(() => {
    if (!open) return;
    if (mode === 'edit' && initialTower) {
      setName(initialTower.name);
      setModel(initialTower.model);
      setTierCount(initialTower.tiers.length);
      setColorId(initialTower.colorId);
      setCustomColor(initialTower.customColor || '#3B8282');
      setTemplateId('blank');
    } else {
      setName('');
      setModel('original-5');
      setTierCount(5);
      setColorId('terracotta');
      setCustomColor('#3B8282');
      setTemplateId('blank');
    }
  }, [open, mode, initialTower]);

  function handleModelChange(nextModel: TowerModel) {
    setModel(nextModel);
    if (nextModel !== 'custom') {
      setTierCount(TOWER_MODELS[nextModel].defaultTiers);
    }
  }

  function handleTemplateChange(nextId: string) {
    setTemplateId(nextId);
    const tpl = TOWER_TEMPLATES.find((t) => t.id === nextId);
    if (!tpl || tpl.id === 'blank') return;
    setModel(tpl.model);
    setTierCount(tpl.tierCount);
    setColorId(tpl.colorId);
    if (!name.trim()) {
      setName(tpl.name);
    }
  }

  const activeColor = resolveTowerColor(colorId, customColor);

  return (
    <AppDialog
      open={open}
      titleId="tower-modal-title"
      title={mode === 'create' ? 'Add Vertical Tower' : 'Tower Settings'}
      onClose={onClose}
      footer={
        <>
          {mode === 'edit' && onShare && (
            <button
              type="button"
              className="btn"
              onClick={onShare}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}
            >
              <Share2 size={14} />
              <span>Share</span>
            </button>
          )}
          {mode === 'edit' && onDuplicate && (
            <button
              type="button"
              className="btn"
              onClick={onDuplicate}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}
            >
              <Copy size={14} />
              <span>Duplicate</span>
            </button>
          )}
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
                name: name.trim() || 'My Tower',
                model,
                colorId,
                customColor: colorId === 'custom' ? customColor : undefined,
                tierCount,
                templateId: mode === 'create' ? templateId : undefined,
              })
            }
          >
            {mode === 'create' ? 'Create Tower' : 'Save Changes'}
          </button>
        </>
      }
    >
      {mode === 'create' && (
        <div className="field-group">
          <span className="field-label">Starter Layout Template</span>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: '0.45rem' }}>
            {TOWER_TEMPLATES.map((tpl) => {
              const selected = templateId === tpl.id;
              return (
                <button
                  key={tpl.id}
                  type="button"
                  onClick={() => handleTemplateChange(tpl.id)}
                  aria-pressed={selected}
                  style={{
                    textAlign: 'left',
                    padding: '0.5rem 0.6rem',
                    borderRadius: 'var(--radius-sm)',
                    border: selected ? '2px solid var(--accent)' : '1px solid var(--border)',
                    background: selected ? 'var(--surface-alt)' : 'var(--surface)',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.15rem',
                  }}
                >
                  <span style={{ fontWeight: 700, fontSize: '0.82rem' }}>
                    {tpl.emoji} {tpl.name}
                  </span>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                    {tpl.description}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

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
