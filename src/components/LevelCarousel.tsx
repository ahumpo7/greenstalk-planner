import React, { useEffect, useRef } from 'react';
import { AlertTriangle, Camera, ChevronLeft, ChevronRight, Compass, Plus, Sparkles, Sun } from 'lucide-react';
import { PocketSlot, Tower, TowerColorPreset } from '../types';
import { getPlantById, getPocketDisplayName, getVarietyById } from '../data/plants';
import { getHarvestStatus, getPlacementWarning, getTierCompanionNotes } from '../utils/gardenHelpers';

interface LevelCarouselProps {
  tower: Tower;
  color: TowerColorPreset;
  activeTierIndex: number;
  onTierChange: (index: number) => void;
  onSelectPocket: (tierIndex: number, pocketIndex: number) => void;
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
  onTierChange,
  onSelectPocket,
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
        {pocket.photoDataUrl && (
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
            {tower.tiers.map((tier, idx) => (
              <button
                key={tier.tierNumber}
                type="button"
                className="tier-pill-btn"
                aria-current={idx === activeTierIndex ? 'true' : undefined}
                aria-label={`Go to Tier ${tier.tierNumber}`}
                onClick={() => scrollToSlide(idx)}
              >
                T{tier.tierNumber}
              </button>
            ))}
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
                    <span className="tier-tag">{getTierSunLabel(idx, totalTiers)}</span>
                  </h2>
                  <span className="tier-count">{plantedCount} / 6 pockets planted</span>
                </div>

                <div
                  className="planter-ring-stage"
                  style={
                    {
                      '--tower-color': color.hex,
                      '--tower-shade': color.shadeHex,
                      '--tower-highlight': color.highlightHex,
                      '--tower-text': color.textOnColor === 'dark' ? '#1E2920' : '#FFFFFF',
                    } as React.CSSProperties
                  }
                >
                  <div className="topdown-ring" aria-label={`Top-down view of Tier ${tier.tierNumber}`}>
                    {/* Sun/Rotation Compass */}
                    <div
                      className="topdown-compass"
                      style={{ transform: `rotate(${tower.rotationDeg ?? 0}deg)` }}
                      aria-hidden="true"
                      title="Tower orientation (rotates 90° when you log a rotation)"
                    >
                      <span className="compass-dir compass-n">
                        <Compass size={11} /> N
                      </span>
                      <span className="compass-dir compass-e">E</span>
                      <span className="compass-dir compass-s">S</span>
                      <span className="compass-dir compass-w">W</span>
                    </div>

                    {/* Outer planter shell */}
                    <div className="topdown-shell" aria-hidden="true" />
                    {/* Center watering column */}
                    <div className="topdown-center-hub" aria-hidden="true">
                      <span className="topdown-hub-tier">Tier {tier.tierNumber}</span>
                      <span className="topdown-hub-sub">
                        {idx % 2 === 1 ? '30° offset' : 'Top-down'}
                      </span>
                    </div>

                    {tier.pockets.map((pocket, pIdx) => {
                      const isEmpty = !pocket.plantId && !pocket.customName;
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
                          className={`topdown-pocket ${isEmpty ? 'empty' : ''}`}
                          style={{
                            left: `${leftPct}%`,
                            top: `${topPct}%`,
                          }}
                          onClick={() => onSelectPocket(idx, pocket.pocketIndex)}
                          aria-label={`Tier ${tier.tierNumber}, Pocket ${pocket.pocketIndex + 1}: ${
                            getPocketDisplayName(pocket) || 'Empty'
                          }`}
                        >
                          <span className="pocket-num">#{pocket.pocketIndex + 1}</span>
                          {renderPocketLabel(pocket)}
                        </button>
                      );
                    })}
                  </div>

                  <div className="tier-tip-banner">
                    <Sun size={16} style={{ flexShrink: 0, color: '#C98A1C' }} />
                    <span>{getTierTip(idx, totalTiers)}</span>
                  </div>

                  {(() => {
                    const companionNotes = getTierCompanionNotes(tier);
                    const warnings = tier.pockets
                      .map((p) => getPlacementWarning(getPlantById(p.plantId), idx, totalTiers))
                      .filter(Boolean) as string[];
                    const uniqueWarnings = Array.from(new Set(warnings));
                    return (
                      <>
                        {companionNotes.slice(0, 2).map((note, i) => (
                          <div key={i} className="tier-tip-banner" style={{ background: '#edf5ef', borderColor: '#c3dec9' }}>
                            <Sparkles size={15} style={{ flexShrink: 0, color: '#2D5A3C' }} />
                            <span>{note}</span>
                          </div>
                        ))}
                        {uniqueWarnings.slice(0, 1).map((warn, i) => (
                          <div key={i} className="tier-tip-banner" style={{ background: '#fff8e8', borderColor: '#edd498' }}>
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
