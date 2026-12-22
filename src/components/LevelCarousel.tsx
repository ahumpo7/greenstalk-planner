import React, { useEffect, useRef } from 'react';
import {
  AlertTriangle,
  ArrowDown,
  ArrowLeftRight,
  ArrowUp,
  Camera,
  ChevronLeft,
  ChevronRight,
  Plus,
  RefreshCw,
  Snowflake,
  Sparkles,
  Sun,
} from 'lucide-react';
import { GardenSettings, PocketSlot, SeasonArchive, Tower, TowerColorPreset } from '../types';
import { getPlantById, getPocketDisplayName, getVarietyById } from '../data/plants';
import { TOWER_COLORS, resolveTierColor } from '../data/towerColors';
import {
  getCropRotationNotes,
  getFrostAdvice,
  getHarvestStatus,
  getPlacementWarning,
  getTierCompanionNotes,
} from '../utils/gardenHelpers';

interface LevelCarouselProps {
  tower: Tower;
  color: TowerColorPreset;
  activeTierIndex: number;
  seasons: SeasonArchive[];
  settings: GardenSettings;
  swapMode: boolean;
  swapSource: { tierIndex: number; pocketIndex: number } | null;
  quickPlantActive: boolean;
  onTierChange: (index: number) => void;
  onSelectPocket: (tierIndex: number, pocketIndex: number) => void;
  onTierColorChange: (tierIndex: number, colorId: string | undefined, customColor?: string) => void;
  onTierLabelChange: (tierIndex: number, label: string) => void;
  onMoveTier: (tierIndex: number, direction: -1 | 1) => void;
  onToggleSwapMode: () => void;
}

function getTierSunLabel(tierIndex: number, totalTiers: number): string {
  if (tierIndex === 0) return 'Top Tier · Most Sun';
  if (tierIndex === totalTiers - 1) return 'Bottom Tier · Cooler & Shadier';
  return 'Middle Tier · Balanced';
}

function getTierTip(tierIndex: number, totalTiers: number): string {
  if (tierIndex === 0) {
    return 'Top tier gets maximum sun and drains fastest — ideal for strawberries, basil, rosemary, and dwarf tomatoes.';
  }
  if (tierIndex === totalTiers - 1) {
    return 'Bottom tier stays cooler and holds moisture longer — great for lettuce, spinach, cilantro, and trailing vines.';
  }
  return 'Middle tiers get balanced light and airflow — great for kale, bush beans, chives, parsley, and radishes.';
}

export const LevelCarousel: React.FC<LevelCarouselProps> = ({
  tower,
  color,
  activeTierIndex,
  seasons,
  settings,
  swapMode,
  swapSource,
  quickPlantActive,
  onTierChange,
  onSelectPocket,
  onTierColorChange,
  onTierLabelChange,
  onMoveTier,
  onToggleSwapMode,
}) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const prevBtnRef = useRef<HTMLButtonElement>(null);
  const nextBtnRef = useRef<HTMLButtonElement>(null);
  const statusRef = useRef<HTMLParagraphElement>(null);

  const pendingTargetRef = useRef<number | null>(null);
  const settledIndexRef = useRef<number>(activeTierIndex);
  const scrollRafRef = useRef<number | null>(null);
  const fallbackTimerRef = useRef<number | null>(null);

  const totalTiers = tower.tiers.length;

  // Scroll to activeTierIndex when changed externally (e.g., clicking tower SVG or switching towers)
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const slide = track.children[activeTierIndex] as HTMLElement | undefined;
    if (!slide) return;

    const currentNearest = getNearestSlideIndex(track);
    if (currentNearest !== activeTierIndex) {
      pendingTargetRef.current = activeTierIndex;
      const targetLeft = slide.offsetLeft - (track.clientWidth - slide.offsetWidth) / 2;
      track.scrollTo({ left: targetLeft });
    }
    settledIndexRef.current = activeTierIndex;
  }, [activeTierIndex, tower.id]);

  function getNearestSlideIndex(track: HTMLDivElement): number {
    const children = Array.from(track.children) as HTMLElement[];
    if (children.length === 0) return 0;
    const trackCenter = track.scrollLeft + track.clientWidth / 2;
    let bestIdx = 0;
    let bestDist = Infinity;
    for (let i = 0; i < children.length; i++) {
      const el = children[i];
      const center = el.offsetLeft + el.offsetWidth / 2;
      const dist = Math.abs(center - trackCenter);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = i;
      }
    }
    return bestIdx;
  }

  function scrollToSlide(targetIdx: number) {
    const track = trackRef.current;
    if (!track) return;
    const clamped = Math.max(0, Math.min(totalTiers - 1, targetIdx));
    const slide = track.children[clamped] as HTMLElement | undefined;
    if (!slide) return;

    pendingTargetRef.current = clamped;
    onTierChange(clamped);

    const targetLeft = slide.offsetLeft - (track.clientWidth - slide.offsetWidth) / 2;
    track.scrollTo({ left: targetLeft });
  }

  function handleSettle() {
    const track = trackRef.current;
    if (!track) return;
    const nearest = getNearestSlideIndex(track);

    if (pendingTargetRef.current !== null && nearest !== pendingTargetRef.current) {
      // Ignore settle from an earlier scroll before the requested one finishes
      return;
    }

    pendingTargetRef.current = null;
    if (nearest !== settledIndexRef.current) {
      settledIndexRef.current = nearest;
      onTierChange(nearest);
      if (statusRef.current) {
        statusRef.current.textContent = `Tier ${nearest + 1} of ${totalTiers}`;
      }
    }
  }

  // Attach native scrollend listener when supported
  useEffect(() => {
    const track = trackRef.current;
    if (!track || !('onscrollend' in window)) return;
    const onScrollEnd = () => handleSettle();
    track.addEventListener('scrollend', onScrollEnd);
    return () => track.removeEventListener('scrollend', onScrollEnd);
  });

  function handleScroll() {
    if (pendingTargetRef.current !== null) return;
    if (scrollRafRef.current !== null) return;

    scrollRafRef.current = requestAnimationFrame(() => {
      scrollRafRef.current = null;
      const track = trackRef.current;
      if (!track) return;
      const nearest = getNearestSlideIndex(track);
      if (nearest !== activeTierIndex) {
        onTierChange(nearest);
      }
    });

    if (!('onscrollend' in window)) {
      if (fallbackTimerRef.current !== null) {
        globalThis.clearTimeout(fallbackTimerRef.current);
      }
      fallbackTimerRef.current = globalThis.setTimeout(handleSettle, 140);
    }
  }

  function handlePrev() {
    if (activeTierIndex <= 0) return;
    const nextIdx = activeTierIndex - 1;
    if (nextIdx === 0 && document.activeElement === prevBtnRef.current) {
      nextBtnRef.current?.focus();
    }
    scrollToSlide(nextIdx);
  }

  function handleNext() {
    if (activeTierIndex >= totalTiers - 1) return;
    const nextIdx = activeTierIndex + 1;
    if (nextIdx === totalTiers - 1 && document.activeElement === nextBtnRef.current) {
      prevBtnRef.current?.focus();
    }
    scrollToSlide(nextIdx);
  }

  function renderPocketLabel(pocket: PocketSlot) {
    const plant = getPlantById(pocket.plantId);
    const variety = getVarietyById(pocket.plantId, pocket.varietyId);
    const name = getPocketDisplayName(pocket);
    const emoji = pocket.customEmoji || plant?.emoji;
    const days = pocket.customDays || variety?.daysToHarvest || plant?.daysToHarvest;
    const harvest = getHarvestStatus(pocket);

    if (!name) {
      return (
        <>
          <Plus size={20} style={{ color: 'var(--text-muted)', marginTop: '0.4rem' }} />
          <span className="pocket-empty-label">Tap to plant</span>
        </>
      );
    }

    return (
      <>
        {(pocket.photoDataUrl || pocket.photoId) && (
          <span className="pocket-photo-badge" title="Has growth photo" aria-hidden="true">
            <Camera size={10} />
          </span>
        )}
        <span className="pocket-emoji" aria-hidden="true">
          {emoji || '🌱'}
        </span>
        <span className="pocket-plant-name">{name}</span>
        {harvest ? (
          <span className={`pocket-harvest-pill ${harvest.isReady ? 'ready' : ''}`}>
            {harvest.label}
          </span>
        ) : (
          days && <span className="pocket-note-dot">{days}</span>
        )}
      </>
    );
  }

  return (
    <section
      className="card carousel-card"
      aria-roledescription="carousel"
      aria-label={`${tower.name} levels`}
    >
      <div className="carousel">
        <div className="carousel-top-bar">
          <div className="carousel-controls">
            <button
              ref={prevBtnRef}
              type="button"
              className="nav-circle-btn"
              onClick={handlePrev}
              disabled={activeTierIndex === 0}
              aria-label="Previous tier"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              ref={nextBtnRef}
              type="button"
              className="nav-circle-btn"
              onClick={handleNext}
              disabled={activeTierIndex === totalTiers - 1}
              aria-label="Next tier"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          <nav className="carousel-markers" aria-label="Choose a tier">
            {tower.tiers.map((tier, idx) => {
              const tierColor = resolveTierColor(tier, color);
              return (
                <button
                  key={tier.tierNumber}
                  type="button"
                  className="tier-pill-btn"
                  aria-current={idx === activeTierIndex ? 'true' : undefined}
                  aria-label={`Go to Tier ${tier.tierNumber}${tier.label ? ` — ${tier.label}` : ''} (${tierColor.name})`}
                  title={tier.label ? `Tier ${tier.tierNumber}: ${tier.label}` : `Tier ${tier.tierNumber}`}
                  onClick={() => scrollToSlide(idx)}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: '50%',
                      backgroundColor: tierColor.hex,
                      border: '1px solid rgba(255,255,255,0.65)',
                      flexShrink: 0,
                    }}
                  />
                  <span>T{tier.tierNumber}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div
          ref={trackRef}
          className="carousel-track"
          tabIndex={0}
          role="group"
          aria-label="Tower tiers — swipe left or right"
          onScroll={handleScroll}
        >
          {tower.tiers.map((tier, idx) => {
            const plantedCount = tier.pockets.filter((p) => p.plantId !== null || p.customName).length;
            const tierColor = resolveTierColor(tier, color);
            const hasOverride = tier.colorId !== undefined;
            return (
              <div
                key={tier.tierNumber}
                className="carousel-slide"
                role="group"
                aria-roledescription="slide"
                aria-label={`Tier ${tier.tierNumber} of ${totalTiers}`}
              >
                <div className="tier-slide-header">
                  <h2 className="tier-title">
                    Tier {tier.tierNumber}
                    {tier.label && (
                      <span style={{ fontWeight: 600, color: 'var(--accent)', marginLeft: 6 }}>
                        · {tier.label}
                      </span>
                    )}
                    <span className="tier-tag">{getTierSunLabel(idx, totalTiers)}</span>
                  </h2>
                  <span className="tier-count">{plantedCount} / 6 pockets planted</span>
                </div>

                <div className="tier-action-row" style={{ marginBottom: '0.5rem' }}>
                  <input
                    type="text"
                    className="tier-label-input"
                    aria-label={`Custom label for Tier ${tier.tierNumber}`}
                    placeholder="Add tier label (e.g. Salad Bar)"
                    value={tier.label ?? ''}
                    onChange={(e) => onTierLabelChange(idx, e.target.value)}
                  />
                  <button
                    type="button"
                    className="tier-mini-btn"
                    disabled={idx === 0}
                    onClick={() => onMoveTier(idx, -1)}
                    aria-label={`Move Tier ${tier.tierNumber} up`}
                    title="Move tier up"
                  >
                    <ArrowUp size={13} />
                    <span>Up</span>
                  </button>
                  <button
                    type="button"
                    className="tier-mini-btn"
                    disabled={idx === totalTiers - 1}
                    onClick={() => onMoveTier(idx, 1)}
                    aria-label={`Move Tier ${tier.tierNumber} down`}
                    title="Move tier down"
                  >
                    <ArrowDown size={13} />
                    <span>Down</span>
                  </button>
                  <button
                    type="button"
                    className="tier-mini-btn"
                    aria-pressed={swapMode}
                    onClick={onToggleSwapMode}
                    title="Swap any two pockets"
                  >
                    <ArrowLeftRight size={13} />
                    <span>{swapMode ? 'Swapping…' : 'Swap'}</span>
                  </button>
                </div>

                <div
                  className="planter-ring-stage"
                  style={
                    {
                      '--tower-color': tierColor.hex,
                      '--tower-shade': tierColor.shadeHex,
                      '--tower-highlight': tierColor.highlightHex,
                      '--tower-text': tierColor.textOnColor === 'dark' ? '#1E2920' : '#FFFFFF',
                    } as React.CSSProperties
                  }
                >
                  <div className="topdown-ring" aria-label={`Top-down view of Tier ${tier.tierNumber}`}>
                    {/* Outer planter shell */}
                    <div className="topdown-shell" aria-hidden="true" />
                    {/* Center watering column */}
                    <div className="topdown-center-hub" aria-hidden="true">
                      <span className="topdown-hub-tier">Tier {tier.tierNumber}</span>
                      <span className="topdown-hub-sub">
                        {tier.label || (idx % 2 === 1 ? '30° offset' : 'Top-down')}
                      </span>
                    </div>

                    {tier.pockets.map((pocket, pIdx) => {
                      const isEmpty = !pocket.plantId && !pocket.customName;
                      const isSwapSource =
                        swapMode &&
                        swapSource?.tierIndex === idx &&
                        swapSource?.pocketIndex === pocket.pocketIndex;
                      // Stagger alternating tiers by 30° just like a real GreenStalk tower
                      const angleDeg = -90 + pIdx * 60 + (idx % 2) * 30;
                      const angleRad = (angleDeg * Math.PI) / 180;
                      const radiusPct = 34.5;
                      const leftPct = 50 + radiusPct * Math.cos(angleRad);
                      const topPct = 50 + radiusPct * Math.sin(angleRad);

                      return (
                        <button
                          key={pocket.pocketIndex}
                          type="button"
                          className={`topdown-pocket ${isEmpty ? 'empty' : ''} ${
                            isSwapSource ? 'swap-source' : ''
                          }`}
                          style={{
                            left: `${leftPct}%`,
                            top: `${topPct}%`,
                            cursor: quickPlantActive || swapMode ? 'crosshair' : undefined,
                          }}
                          onClick={() => onSelectPocket(idx, pocket.pocketIndex)}
                          aria-label={`Tier ${tier.tierNumber}, Pocket ${pocket.pocketIndex + 1}: ${
                            getPocketDisplayName(pocket) || 'Empty'
                          }${isSwapSource ? ' (selected to swap)' : ''}`}
                        >
                          <span className="pocket-num">#{pocket.pocketIndex + 1}</span>
                          {renderPocketLabel(pocket)}
                        </button>
                      );
                    })}
                  </div>

                  <div className="field-group" style={{ width: '100%' }}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '0.5rem',
                      }}
                    >
                      <span className="field-label">
                        Tier {tier.tierNumber} Color ({tierColor.name}
                        {!hasOverride ? ' · Tower default' : ''})
                      </span>
                      {hasOverride && (
                        <button
                          type="button"
                          className="btn"
                          style={{ minHeight: 26, padding: '0.1rem 0.5rem', fontSize: '0.72rem' }}
                          onClick={() => onTierColorChange(idx, undefined)}
                        >
                          Match Tower
                        </button>
                      )}
                    </div>
                    <div
                      className="color-strip"
                      role="group"
                      aria-label={`Color for Tier ${tier.tierNumber}`}
                    >
                      {TOWER_COLORS.map((c) => (
                        <button
                          key={c.id}
                          type="button"
                          className="color-swatch"
                          style={{ backgroundColor: c.hex }}
                          aria-label={`Set Tier ${tier.tierNumber} color to ${c.name}`}
                          aria-pressed={tierColor.id === c.id}
                          onClick={() => onTierColorChange(idx, c.id)}
                          title={c.name}
                        />
                      ))}
                      <label className="custom-color-wrap" title={`Pick custom color for Tier ${tier.tierNumber}`}>
                        +
                        <input
                          type="color"
                          className="custom-color-input"
                          aria-label={`Pick custom color for Tier ${tier.tierNumber}`}
                          value={tierColor.hex}
                          onChange={(e) => onTierColorChange(idx, 'custom', e.target.value)}
                        />
                      </label>
                    </div>
                  </div>

                  <div className="tier-tip-banner">
                    <Sun size={16} style={{ flexShrink: 0, color: '#C98A1C' }} />
                    <span>{getTierTip(idx, totalTiers)}</span>
                  </div>

                  {(() => {
                    const companionNotes = getTierCompanionNotes(tier);
                    const rotationNotes = getCropRotationNotes(tower.name, tier, seasons);
                    const warnings = tier.pockets
                      .map((p) => getPlacementWarning(getPlantById(p.plantId), idx, totalTiers))
                      .filter(Boolean) as string[];
                    const frostNotes = tier.pockets
                      .map((p) => getFrostAdvice(getPlantById(p.plantId), settings))
                      .filter(Boolean) as string[];
                    const uniqueWarnings = Array.from(new Set(warnings));
                    const uniqueFrost = Array.from(new Set(frostNotes));
                    return (
                      <>
                        {companionNotes.slice(0, 2).map((note, i) => (
                          <div key={`c-${i}`} className="tier-tip-banner" style={{ background: '#edf5ef', borderColor: '#c3dec9' }}>
                            <Sparkles size={15} style={{ flexShrink: 0, color: '#2D5A3C' }} />
                            <span>{note}</span>
                          </div>
                        ))}
                        {rotationNotes.slice(0, 1).map((note, i) => (
                          <div key={`r-${i}`} className="tier-tip-banner" style={{ background: '#eef3f9', borderColor: '#c3d3e8' }}>
                            <RefreshCw size={15} style={{ flexShrink: 0, color: '#3B608C' }} />
                            <span>{note}</span>
                          </div>
                        ))}
                        {uniqueFrost.slice(0, 1).map((note, i) => (
                          <div key={`f-${i}`} className="tier-tip-banner" style={{ background: '#eef7fb', borderColor: '#bddbe8' }}>
                            <Snowflake size={15} style={{ flexShrink: 0, color: '#2B6E8C' }} />
                            <span>{note}</span>
                          </div>
                        ))}
                        {uniqueWarnings.slice(0, 1).map((warn, i) => (
                          <div key={`w-${i}`} className="tier-tip-banner" style={{ background: '#fff8e8', borderColor: '#edd498' }}>
                            <AlertTriangle size={15} style={{ flexShrink: 0, color: '#B8760A' }} />
                            <span>{warn}</span>
                          </div>
                        ))}
                      </>
                    );
                  })()}
                </div>
              </div>
            );
          })}
        </div>

        <p ref={statusRef} className="visually-hidden" role="status" aria-live="polite" />
      </div>
    </section>
  );
};
