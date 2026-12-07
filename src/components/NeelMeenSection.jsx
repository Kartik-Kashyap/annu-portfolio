import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { NEEL_MEEN } from '../data/portfolioData';
import { Layers, Sparkles, Maximize2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function NeelMeenSection({ onOpenLightbox }) {
  const sectionRef = useRef(null);
  const pinStageRef = useRef(null);
  const layerRefs = useRef([]);
  const dotRefs = useRef([]);
  const stitchLineRef = useRef(null);
  const tlRef = useRef(null);

  const [assemblyPct, setAssemblyPct] = useState(0); // 0 = exploded apart, 100 = brought together
  const [activeLayerIdx, setActiveLayerIdx] = useState(null);
  const [manualOverride, setManualOverride] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Stitch rule draw-in on section header
      if (stitchLineRef.current) {
        gsap.from(stitchLineRef.current, {
          strokeDashoffset: 700,
          duration: 1.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          },
        });
      }

      // Main 4-layer Kimono Assembly Timeline:
      // Starts separated / exploded apart (t = 0) -> snaps into unified kimono (t = 1) as user scrolls!
      const tl = gsap.timeline({
        paused: true,
        defaults: { ease: 'power2.inOut', duration: 1 },
      });

      NEEL_MEEN.layers.forEach((layer, idx) => {
        const el = layerRefs.current[idx];
        const dot = dotRefs.current[idx];
        if (!el) return;

        // Initial exploded pose -> converged [0,0,0] unified kimono pose
        tl.fromTo(
          el,
          {
            x: layer.tx,
            y: layer.ty,
            z: layer.tz,
            rotateY: layer.ry,
            rotateX: 12,
            scale: 0.94,
          },
          {
            x: 0,
            y: 0,
            z: 0,
            rotateY: 0,
            rotateX: 0,
            scale: 1,
          },
          0
        );

        if (dot) {
          tl.fromTo(
            dot,
            { opacity: 1, scale: 1 },
            { opacity: 0.25, scale: 0.8 },
            0
          );
        }
      });

      tlRef.current = tl;

      // ScrollTrigger pinning the kimono assembly stage smoothly
      ScrollTrigger.create({
        trigger: pinStageRef.current,
        start: 'top 10%',
        end: '+=130%',
        pin: true,
        scrub: 0.65,
        anticipatePin: 1,
        onUpdate: (self) => {
          if (!manualOverride) {
            // Reach 100% assembled by 85% of pin distance so viewer enjoys unified garment briefly before unpinning
            const p = Math.min(1, self.progress / 0.85);
            tl.progress(p);
            setAssemblyPct(Math.round(p * 100));
          }
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [manualOverride]);

  const handleManualScrub = (val) => {
    const p = val / 100;
    setManualOverride(true);
    setAssemblyPct(val);
    if (tlRef.current) {
      gsap.to(tlRef.current, {
        progress: p,
        duration: 0.3,
        ease: 'power2.out',
      });
    }
  };

  const toggleSplitState = () => {
    const target = assemblyPct > 50 ? 0 : 100;
    setManualOverride(true);
    setAssemblyPct(target);
    if (tlRef.current) {
      gsap.to(tlRef.current, {
        progress: target / 100,
        duration: 0.95,
        ease: 'power3.inOut',
      });
    }
  };

  return (
    <section
      id="neel-meen"
      ref={sectionRef}
      className="section-wrap neel-meen-section"
      style={{ position: 'relative' }}
    >
      {/* Subtle Seigaiha Header Strip */}
      <div
        className="seigaiha-band"
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '12px',
          opacity: 0.75,
        }}
      />

      <div className="container">
        {/* Project Header with Stitch Reveal */}
        <header style={{ maxWidth: '920px' }}>
          <span className="kicker" style={{ color: '#8CC8FA' }}>
            Project {NEEL_MEEN.num} · {NEEL_MEEN.kanji}
          </span>
          <div className="stitch-title-wrap">
            <h2 className="stitch-title-text" style={{ color: '#F5FAFF' }}>
              {NEEL_MEEN.title}
            </h2>
            <svg className="sashiko-rule" viewBox="0 0 600 18" fill="none" aria-hidden="true">
              <path
                ref={stitchLineRef}
                d="M2 10 Q 150 2, 300 10 T 598 10"
                stroke="#8CC8FA"
                strokeWidth="2"
                strokeDasharray="12 8"
                strokeDashoffset="0"
              />
            </svg>
          </div>
          <p className="font-serif" style={{ fontSize: 'clamp(1.35rem, 2.3vw, 1.9rem)', fontStyle: 'italic', margin: '0.2rem 0 1rem', color: '#C5DCEB' }}>
            {NEEL_MEEN.subtitle}
          </p>
          <p style={{ fontSize: '1.04rem', lineHeight: 1.7, color: 'rgba(240,245,250,0.86)', maxWidth: '68ch' }}>
            {NEEL_MEEN.concept}
          </p>

          {/* Palette Chips */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem', marginTop: '1.5rem' }}>
            {NEEL_MEEN.palette.map((c) => (
              <div
                key={c.hex}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.55rem',
                  padding: '0.4rem 0.85rem 0.4rem 0.45rem',
                  borderRadius: '999px',
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(197,220,235,0.2)',
                }}
              >
                <span
                  style={{
                    width: '22px',
                    height: '22px',
                    borderRadius: '50%',
                    background: c.hex,
                    border: '1.5px solid rgba(255,255,255,0.45)',
                  }}
                />
                <span style={{ fontSize: '0.82rem', fontWeight: 500 }}>{c.name}</span>
                <span className="font-mono" style={{ fontSize: '0.72rem', opacity: 0.72 }}>{c.hex}</span>
              </div>
            ))}
          </div>
        </header>

        {/* PINNED 4-LAYER KIMONO SCROLL-SPLIT ASSEMBLY STAGE */}
        <div ref={pinStageRef} className="explode-stage-outer">
          <div className="explode-pin-box">
            {/* Left Info & Layer Controls */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
              <div>
                <div className="font-mono" style={{ fontSize: '0.72rem', letterSpacing: '0.12em', color: '#8CC8FA', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                  <Layers size={14} /> SCROLL-DRIVEN CONSTRUCTION · 4 LAYERS
                </div>
                <h3 className="font-serif" style={{ fontSize: 'clamp(1.7rem, 2.7vw, 2.35rem)', margin: '0.35rem 0', lineHeight: 1.1 }}>
                  {assemblyPct >= 92 ? 'Garment Assembled in Full Register' : 'Scroll to Assemble the Kimono'}
                </h3>
                <p style={{ margin: 0, fontSize: '0.9rem', color: 'rgba(240,245,250,0.78)', lineHeight: 1.55 }}>
                  Four equal-canvas layers — ivory cotton half, indigo vat half, Shibori koi resist, and zigzag Obi belt — lock into one position as you scroll.
                </p>
              </div>

              {/* Manual Scrub & Toggle Controls */}
              <div
                style={{
                  padding: '0.95rem 1.1rem',
                  borderRadius: '14px',
                  background: 'rgba(6, 14, 28, 0.65)',
                  border: '1px solid rgba(197,220,235,0.18)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.55rem' }}>
                  <span className="font-mono" style={{ fontSize: '0.74rem', color: '#C5DCEB' }}>
                    {assemblyPct === 100 ? 'UNIFIED GARMENT (100%)' : `ASSEMBLY PROGRESS · ${assemblyPct}%`}
                  </span>
                  <button
                    type="button"
                    onClick={toggleSplitState}
                    data-cursor="toggle"
                    style={{
                      background: assemblyPct > 50 ? 'rgba(255,255,255,0.12)' : '#14539E',
                      color: '#fff',
                      border: '1px solid rgba(197,220,235,0.32)',
                      padding: '0.35rem 0.85rem',
                      borderRadius: '999px',
                      fontSize: '0.74rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                    }}
                  >
                    {assemblyPct > 50 ? 'Split Layers Apart' : 'Assemble Kimono'}
                  </button>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={assemblyPct}
                  onChange={(e) => handleManualScrub(Number(e.target.value))}
                  className="scrub-range"
                  aria-label="Scrub kimono assembly layers"
                  data-cursor="scrub"
                />
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.68rem', opacity: 0.6, marginTop: '0.35rem', fontFamily: 'var(--font-mono)' }}>
                  <span>0% · Exploded Construction</span>
                  <span>100% · Unified Garment</span>
                </div>
              </div>

              {/* Interactive Layer Inspector List */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                {NEEL_MEEN.layers.map((layer, idx) => (
                  <div
                    key={layer.id}
                    className={`layer-spec-card ${activeLayerIdx === idx ? 'is-highlighted' : ''}`}
                    onMouseEnter={() => setActiveLayerIdx(idx)}
                    onMouseLeave={() => setActiveLayerIdx(null)}
                    onClick={() => setActiveLayerIdx(activeLayerIdx === idx ? null : idx)}
                    data-cursor="layer"
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <strong style={{ fontSize: '0.9rem', color: '#F5FAFF' }}>
                        <span className="font-mono" style={{ color: '#8CC8FA', marginRight: '0.45rem' }}>{layer.num}</span>
                        {layer.name}
                      </strong>
                      <span className="font-mono" style={{ fontSize: '0.68rem', color: '#C5DCEB', opacity: 0.85 }}>
                        {layer.technique}
                      </span>
                    </div>
                    <p style={{ margin: '0.28rem 0 0', fontSize: '0.78rem', color: 'rgba(240,245,250,0.72)', lineHeight: 1.45 }}>
                      {layer.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Interactive 4-Layer Canvas Stage */}
            <div className="kimono-canvas-stage" aria-label="4-layer interactive Neel Meen kimono assembly">
              {/* Background radial shimmer aura when assembled */}
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  inset: '8%',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle, rgba(140,200,250,0.22) 0%, transparent 70%)',
                  opacity: assemblyPct / 100,
                  transition: 'opacity 0.25s ease',
                  pointerEvents: 'none',
                }}
              />

              {NEEL_MEEN.layers.map((layer, idx) => {
                const isDimmed = activeLayerIdx !== null && activeLayerIdx !== idx;
                return (
                  <div
                    key={layer.id}
                    ref={(el) => (layerRefs.current[idx] = el)}
                    className="kimono-layer-wrap"
                    style={{
                      zIndex: idx + 1,
                      opacity: isDimmed ? 0.22 : 1,
                      transition: 'opacity 0.25s ease',
                    }}
                  >
                    <img
                      src={layer.src}
                      alt={`${layer.name} — ${layer.technique}`}
                      className="kimono-layer-img"
                      draggable={false}
                    />
                    {/* Anchor point & floating leader label during exploded state */}
                    <div
                      ref={(el) => (dotRefs.current[idx] = el)}
                      className="layer-callout-dot"
                      style={{ left: `${layer.x}%`, top: `${layer.y}%` }}
                    />
                    {assemblyPct < 75 && (
                      <div
                        className="layer-callout-tag"
                        style={{
                          left: layer.side === 'left' ? `${Math.max(4, layer.x - 16)}%` : `${Math.min(72, layer.x + 3)}%`,
                          top: `${layer.y - 6}%`,
                          opacity: Math.max(0, 1 - assemblyPct / 75),
                        }}
                      >
                        <span className="font-mono" style={{ color: '#8CC8FA', marginRight: '0.35rem' }}>{layer.num}</span>
                        {layer.name}
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Status badge inside stage */}
              <div
                className="font-mono"
                style={{
                  position: 'absolute',
                  bottom: '0.4rem',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  fontSize: '0.7rem',
                  padding: '0.32rem 0.8rem',
                  borderRadius: '999px',
                  background: assemblyPct >= 92 ? 'rgba(20, 83, 158, 0.9)' : 'rgba(7, 17, 34, 0.78)',
                  border: '1px solid rgba(197,220,235,0.28)',
                  color: '#F5FAFF',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  whiteSpace: 'nowrap',
                }}
              >
                <Sparkles size={12} />
                {assemblyPct >= 92 ? 'NEEL MEEN · ALL 4 LAYERS LOCKED' : '4 ALIGNED LAYERS · 840×840 PNG'}
              </div>
            </div>
          </div>
        </div>

        {/* Indigo Vat Craft & Spec Strip */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1.25rem',
            marginTop: '3.5rem',
          }}
        >
          <figure
            style={{ margin: 0, borderRadius: '18px', overflow: 'hidden', border: '1px solid rgba(197,220,235,0.16)', cursor: 'zoom-in' }}
            onClick={() => onOpenLightbox({ src: '/images/neel-meen/craft-dyeing-hands.webp', caption: 'Hand-dipping cotton fabric in natural fermented indigo vat' })}
            data-cursor="zoom"
          >
            <img src="/images/neel-meen/craft-dyeing-hands.webp" alt="Hands dyeing fabric in indigo vat" style={{ width: '100%', height: '240px', objectFit: 'cover', display: 'block' }} loading="lazy" />
            <figcaption style={{ padding: '0.85rem 1rem', fontSize: '0.82rem', background: 'rgba(9,20,38,0.8)', color: '#C5DCEB' }}>
              <strong>Fermented Indigo Dip</strong> · Multiple oxidation rounds yield deep coastal cobalt.
            </figcaption>
          </figure>

          <figure
            style={{ margin: 0, borderRadius: '18px', overflow: 'hidden', border: '1px solid rgba(197,220,235,0.16)', cursor: 'zoom-in' }}
            onClick={() => onOpenLightbox({ src: '/images/neel-meen/craft-indigo-pots.webp', caption: 'Natural indigo pots prepared for resist dyeing' })}
            data-cursor="zoom"
          >
            <img src="/images/neel-meen/craft-indigo-pots.webp" alt="Earthen indigo dye vats" style={{ width: '100%', height: '240px', objectFit: 'cover', display: 'block' }} loading="lazy" />
            <figcaption style={{ padding: '0.85rem 1rem', fontSize: '0.82rem', background: 'rgba(9,20,38,0.8)', color: '#C5DCEB' }}>
              <strong>Indigo Dye Vats</strong> · Botanical resist process anchored by earthenware fermentation.
            </figcaption>
          </figure>

          <div
            style={{
              padding: '1.25rem 1.4rem',
              borderRadius: '18px',
              background: 'rgba(13, 30, 56, 0.72)',
              border: '1px solid rgba(197,220,235,0.18)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: '0.75rem',
            }}
          >
            <div className="font-mono" style={{ fontSize: '0.7rem', color: '#8CC8FA', letterSpacing: '0.1em' }}>GARMENT SPECIFICATION</div>
            {NEEL_MEEN.specs.map((sp) => (
              <div key={sp.k} style={{ borderBottom: '1px dashed rgba(197,220,235,0.18)', paddingBottom: '0.45rem' }}>
                <div className="font-mono" style={{ fontSize: '0.68rem', opacity: 0.65 }}>{sp.k}</div>
                <div style={{ fontSize: '0.88rem', fontWeight: 500 }}>{sp.v}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Shibori Surface Swatches Exploration */}
        <div style={{ marginTop: '4.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
            <div>
              <span className="kicker" style={{ color: '#8CC8FA' }}>Surface Study</span>
              <h3 className="font-serif" style={{ fontSize: 'clamp(1.9rem, 3.2vw, 2.75rem)', margin: '0.35rem 0 0' }}>
                Shibori Swatches · Marine Fluidity
              </h3>
            </div>
            <span className="font-mono" style={{ fontSize: '0.78rem', opacity: 0.75 }}>Click any swatch to inspect stitch & resist grain</span>
          </div>

          <div className="swatch-grid">
            {NEEL_MEEN.swatches.map((sw) => (
              <article
                key={sw.title}
                className="swatch-card"
                onClick={() => onOpenLightbox({ src: sw.src, caption: `${sw.title} — ${sw.technique}. ${sw.note}` })}
                data-cursor="zoom"
              >
                <div className="swatch-img-box">
                  <img src={sw.src} alt={sw.title} loading="lazy" />
                </div>
                <div style={{ padding: '1rem 1.15rem' }}>
                  <div className="font-mono" style={{ fontSize: '0.68rem', color: '#8CC8FA' }}>{sw.technique}</div>
                  <h4 className="font-serif" style={{ fontSize: '1.35rem', margin: '0.25rem 0 0.3rem' }}>{sw.title}</h4>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'rgba(240,245,250,0.72)', lineHeight: 1.45 }}>{sw.note}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Fashion Illustration & Technical Board Pair */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1.5rem',
            marginTop: '4.5rem',
            alignItems: 'stretch',
          }}
        >
          <div
            onClick={() => onOpenLightbox({ src: '/images/neel-meen/illustration-hero.webp', caption: 'Neel Meen Editorial Fashion Illustration — Hand-painted drape, geometric borders & Japanese clouds' })}
            style={{
              background: '#FAF6EE',
              borderRadius: '20px',
              padding: '1.25rem',
              cursor: 'zoom-in',
              color: '#112642',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
            data-cursor="zoom"
          >
            <img
              src="/images/neel-meen/illustration-hero.webp"
              alt="Neel Meen full-body fashion illustration"
              style={{ width: '100%', height: '380px', objectFit: 'contain', display: 'block' }}
              loading="lazy"
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.75rem', borderTop: '1px solid rgba(17,38,66,0.12)', paddingTop: '0.65rem' }}>
              <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>Look 01 · Editorial Illustration</span>
              <Maximize2 size={15} />
            </div>
          </div>

          <div
            onClick={() => onOpenLightbox({ src: '/images/neel-meen/tech-board.webp', caption: 'Complete Technical Sheet — Sleeve Geometry, Obi Wrap Belt, Trouser Flat & Construction Breakdown' })}
            style={{
              background: '#FAF6EE',
              borderRadius: '20px',
              padding: '1.25rem',
              cursor: 'zoom-in',
              color: '#112642',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
            data-cursor="zoom"
          >
            <img
              src="/images/neel-meen/tech-board.webp"
              alt="Neel Meen technical flat sheet and construction steps"
              style={{ width: '100%', height: '380px', objectFit: 'contain', display: 'block' }}
              loading="lazy"
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.75rem', borderTop: '1px solid rgba(17,38,66,0.12)', paddingTop: '0.65rem' }}>
              <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>Technical Flats & Construction Breakdown</span>
              <Maximize2 size={15} />
            </div>
          </div>
        </div>

        {/* Coastal Editorial Lookbook */}
        <div style={{ marginTop: '4.5rem' }}>
          <span className="kicker" style={{ color: '#8CC8FA' }}>Daman Harbour Lookbook</span>
          <h3 className="font-serif" style={{ fontSize: 'clamp(1.9rem, 3.2vw, 2.75rem)', margin: '0.35rem 0 1.5rem' }}>
            Photographed Along the Daman Coast
          </h3>
          <div className="shoot-masonry">
            {NEEL_MEEN.shoot.map((shot) => (
              <figure
                key={shot.src}
                className="shoot-card"
                style={{ margin: 0 }}
                onClick={() => onOpenLightbox(shot)}
                data-cursor="zoom"
              >
                <img src={shot.src} alt={shot.caption} loading="lazy" />
                <figcaption
                  style={{
                    position: 'absolute',
                    left: 0,
                    right: 0,
                    bottom: 0,
                    padding: '1.75rem 1rem 0.9rem',
                    background: 'linear-gradient(to top, rgba(6,14,28,0.92), transparent)',
                  }}
                >
                  <div className="font-mono" style={{ fontSize: '0.68rem', color: '#8CC8FA' }}>{shot.piece}</div>
                  <div style={{ fontSize: '0.82rem', color: '#F5FAFF', marginTop: '0.15rem' }}>{shot.caption}</div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
