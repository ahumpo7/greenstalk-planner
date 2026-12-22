import React from 'react';
import { Tower, TowerColorPreset } from '../types';
import { getPlantById } from '../data/plants';
import { resolveTierColor } from '../data/towerColors';

interface TowerStackVisualProps {
  tower: Tower;
  color: TowerColorPreset;
  activeTierIndex: number;
  onSelectTier: (index: number) => void;
}

export const TowerStackVisual: React.FC<TowerStackVisualProps> = ({
  tower,
  color,
  activeTierIndex,
  onSelectTier,
}) => {
  const tierCount = tower.tiers.length;
  const tierHeight = 36;
  const topOffset = 28;
  const baseHeight = 24;
  const svgHeight = topOffset + tierCount * tierHeight + baseHeight + 10;

  return (
    <div className="stack-visual-wrap">
      <svg
        viewBox={`0 0 220 ${svgHeight}`}
        width="100%"
        style={{ maxWidth: 220, height: 'auto', display: 'block' }}
        role="img"
        aria-label={`${tower.name} (${color.name}, ${tierCount} tiers)`}
      >
        {/* Top Water Reservoir */}
        <g>
          <ellipse cx="110" cy="18" rx="46" ry="8" fill={color.highlightHex} stroke={color.shadeHex} strokeWidth="1.5" />
          <path
            d="M64 18 L68 28 Q110 34 152 28 L156 18 Q110 24 64 18 Z"
            fill={color.hex}
            stroke={color.shadeHex}
            strokeWidth="1.5"
          />
          <ellipse cx="110" cy="17" rx="22" ry="3.5" fill={color.shadeHex} opacity="0.35" />
        </g>

        {/* Tiers from Top (0) to Bottom (N-1) */}
        {tower.tiers.map((tier, idx) => {
          const y = topOffset + idx * tierHeight;
          const isActive = idx === activeTierIndex;
          const plantedCount = tier.pockets.filter((p) => p.plantId !== null || p.customName).length;
          const tierColor = resolveTierColor(tier, color);

          return (
            <g
              key={tier.tierNumber}
              onClick={() => onSelectTier(idx)}
              style={{ cursor: 'pointer' }}
              role="button"
              tabIndex={0}
              aria-label={`Jump to Tier ${tier.tierNumber}${tier.label ? ` — ${tier.label}` : ''} (${tierColor.name}, ${plantedCount} of 6 planted)`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectTier(idx);
                }
              }}
            >
              {/* Active highlight halo */}
              {isActive && (
                <rect
                  x="28"
                  y={y - 2}
                  width="164"
                  height={tierHeight + 2}
                  rx="10"
                  fill="none"
                  stroke="#1E2920"
                  strokeWidth="2.5"
                  strokeDasharray="4 2"
                />
              )}

              {/* Tier planter body */}
              <path
                d={`M40 ${y + 4} L180 ${y + 4} L172 ${y + tierHeight - 2} Q110 ${y + tierHeight + 4} 48 ${y + tierHeight - 2} Z`}
                fill={isActive ? tierColor.highlightHex : tierColor.hex}
                stroke={tierColor.shadeHex}
                strokeWidth="1.5"
              />

              {/* Rim */}
              <ellipse
                cx="110"
                cy={y + 4}
                rx="70"
                ry="6"
                fill={tierColor.highlightHex}
                stroke={tierColor.shadeHex}
                strokeWidth="1.2"
              />

              {/* Pocket indicators along front arc */}
              {tier.pockets.map((pocket, pIdx) => {
                const px = 58 + pIdx * 20.8;
                const py = y + 18;
                const plant = getPlantById(pocket.plantId);
                return (
                  <g key={pocket.pocketIndex}>
                    <circle
                      cx={px}
                      cy={py}
                      r="6.5"
                      fill={plant || pocket.customName ? '#ffffff' : tierColor.shadeHex}
                      opacity={plant || pocket.customName ? 0.95 : 0.45}
                    />
                    {(plant || pocket.customEmoji) && (
                      <text
                        x={px}
                        y={py + 3.5}
                        textAnchor="middle"
                        fontSize="9"
                      >
                        {pocket.customEmoji || plant?.emoji}
                      </text>
                    )}
                  </g>
                );
              })}

              {/* Tier number badge */}
              <text
                x="20"
                y={y + 22}
                textAnchor="middle"
                fontSize="11"
                fontWeight={isActive ? '800' : '600'}
                fill={isActive ? '#1E2920' : '#5A665C'}
              >
                T{tier.tierNumber}
              </text>
            </g>
          );
        })}

        {/* Base / Mover */}
        <g transform={`translate(0, ${topOffset + tierCount * tierHeight})`}>
          <ellipse cx="110" cy="8" rx="64" ry="7" fill={color.shadeHex} />
          <rect x="54" y="8" width="112" height="10" rx="4" fill="#3E4246" />
          <circle cx="68" cy="20" r="4" fill="#292C2F" />
          <circle cx="152" cy="20" r="4" fill="#292C2F" />
        </g>
      </svg>
      <span className="stack-hint">Tap any tier on the tower to jump to it</span>
    </div>
  );
};
