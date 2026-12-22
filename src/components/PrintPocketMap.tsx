import React from 'react';
import { Tower } from '../types';
import { getPlantById, getPocketDisplayName } from '../data/plants';
import { resolveTierColor, resolveTowerColor } from '../data/towerColors';
import { TOWER_MODELS } from '../utils/storage';

interface PrintPocketMapProps {
  towers: Tower[];
}

export const PrintPocketMap: React.FC<PrintPocketMapProps> = ({ towers }) => {
  return (
    <div className="print-sheet" aria-hidden="true">
      {towers.map((tower) => {
        const towerColor = resolveTowerColor(tower.colorId, tower.customColor);
        return (
          <section key={tower.id} className="print-tower">
            <div className="print-header">
              <div>
                <h1 style={{ margin: 0, fontSize: '1.3rem' }}>{tower.name}</h1>
                <div style={{ fontSize: '0.82rem', color: '#444' }}>
                  {TOWER_MODELS[tower.model]?.label ?? 'Custom'} · {tower.tiers.length} tiers · Base color: {towerColor.name}
                </div>
              </div>
              <div style={{ fontSize: '0.78rem', color: '#555' }}>
                Printed {new Date().toLocaleDateString()}
              </div>
            </div>

            {tower.tiers.map((tier) => {
              const tierColor = resolveTierColor(tier, towerColor);
              return (
                <div key={tier.tierNumber} className="print-tier">
                  <div className="print-tier-title">
                    <span className="print-color-dot" style={{ backgroundColor: tierColor.hex }} />
                    <span>
                      Tier {tier.tierNumber}
                      {tier.label ? ` — ${tier.label}` : ''}
                    </span>
                    <span style={{ fontWeight: 400, fontSize: '0.78rem', color: '#555' }}>
                      ({tierColor.name})
                    </span>
                  </div>
                  <div className="print-pocket-grid">
                    {tier.pockets.map((pocket) => {
                      const plant = getPlantById(pocket.plantId);
                      const name = getPocketDisplayName(pocket);
                      const emoji = pocket.customEmoji || plant?.emoji || '';
                      return (
                        <div key={pocket.pocketIndex} className="print-pocket">
                          <strong>#{pocket.pocketIndex + 1}</strong>{' '}
                          {name ? (
                            <>
                              {emoji} {name}
                              {pocket.plantedDate && (
                                <div style={{ fontSize: '0.68rem', color: '#555' }}>
                                  Planted: {pocket.plantedDate}
                                </div>
                              )}
                              {pocket.notes && (
                                <div style={{ fontSize: '0.68rem', color: '#555' }}>{pocket.notes}</div>
                              )}
                            </>
                          ) : (
                            <span style={{ color: '#888' }}>Empty</span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </section>
        );
      })}
    </div>
  );
};
