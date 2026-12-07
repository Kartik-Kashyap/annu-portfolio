import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DAMURA } from '../data/portfolioData';
import { Palette, Sparkles, Maximize2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function DamuraSection({ onOpenLightbox }) {
  const secRef = useRef(null);
  const stageRef = useRef(null);
  const [capsuleKey, setCapsuleKey] = useState('daruma');
  const active = DAMURA.capsules[capsuleKey];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.damura-reveal', {
        y: 30,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: secRef.current,
          start: 'top 72%',
        },
      });
    }, secRef);
    return () => ctx.revert();
  }, []);

  const switchCapsule = (key) => {
    if (key === capsuleKey) return;
    setCapsuleKey(key);
    if (stageRef.current) {
      gsap.fromTo(
        stageRef.current,
        { opacity: 0.4, scale: 0.985 },
        { opacity: 1, scale: 1, duration: 0.45, ease: 'power2.out' }
      );
    }
  };

  return (
    <section id="damura" ref={secRef} className="section-wrap" style={{ color: '#2B1B17' }}>
      <div className="container">
        <header className="damura-reveal" style={{ maxWidth: '880px' }}>
          <span className="kicker" style={{ color: '#E60012' }}>
            Project {DAMURA.num} · {DAMURA.kanji}
          </span>
          <div className="stitch-title-wrap">
            <h2 className="stitch-title-text" style={{ color: '#B81D24' }}>
              {DAMURA.title}
            </h2>
          </div>
          <p className="font-serif" style={{ fontSize: 'clamp(1.35rem, 2.2vw, 1.85rem)', fontStyle: 'italic', margin: '0 0 0.85rem', color: '#6B3F2F' }}>
            {DAMURA.subtitle}
          </p>
          <p style={{ fontSize: '1.02rem', lineHeight: 1.7, color: '#4B3630', maxWidth: '66ch' }}>
            {DAMURA.concept}
          </p>
        </header>

        {/* Interactive Capsule Switcher */}
        <div className="damura-reveal" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center', marginTop: '2rem', marginBottom: '1.5rem' }}>
          <button
            type="button"
            className={`capsule-pill ${capsuleKey === 'daruma' ? 'is-on' : ''}`}
            onClick={() => switchCapsule('daruma')}
            data-cursor="switch"
          >
            Capsule A · Lucky Daruma
          </button>
          <button
            type="button"
            className={`capsule-pill is-sushi ${capsuleKey === 'sushi' ? 'is-on' : ''}`}
            onClick={() => switchCapsule('sushi')}
            data-cursor="switch"
          >
            Capsule B · Little Sushi Club
          </button>
          <span className="font-mono" style={{ fontSize: '0.74rem', color: '#6B3F2F', marginLeft: 'auto' }}>
            SS27 PRINT & PRODUCT DEVELOPMENT
          </span>
        </div>

        {/* Active Capsule Interactive Stage */}
        <div ref={stageRef} className="damura-stage">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <div>
              <div className="font-mono" style={{ fontSize: '0.72rem', color: capsuleKey === 'daruma' ? '#E60012' : '#4E82C5' }}>
                {active.label.toUpperCase()}
              </div>
              <p style={{ margin: '0.25rem 0 0', fontSize: '1.05rem', fontWeight: 600, color: '#1F1B1A' }}>
                {active.tagline}
              </p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {active.swatches.map((sw) => (
                <div
                  key={sw.name}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    padding: '0.32rem 0.7rem 0.32rem 0.38rem',
                    borderRadius: '999px',
                    background: '#FAF6EE',
                    border: '1px solid rgba(0,0,0,0.08)',
                  }}
                >
                  <span style={{ width: 16, height: 16, borderRadius: '50%', background: sw.hex, border: '1px solid rgba(0,0,0,0.12)' }} />
                  <span style={{ fontSize: '0.75rem', fontWeight: 600 }}>{sw.name}</span>
                  <span className="font-mono" style={{ fontSize: '0.68rem', opacity: 0.65 }}>{sw.hex}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Seamless Repeat + 4-Colorway Variations */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem' }}>
            <div
              onClick={() => onOpenLightbox({ src: active.heroPattern, caption: `${active.label} — Primary Hero Seamless Repeat` })}
              style={{ borderRadius: '18px', overflow: 'hidden', border: '1px solid rgba(0,0,0,0.08)', cursor: 'zoom-in', position: 'relative' }}
              data-cursor="zoom"
            >
              <img src={active.heroPattern} alt={`${active.label} repeat pattern`} style={{ width: '100%', aspectRatio: '1 / 1', objectFit: 'cover', display: 'block' }} loading="lazy" />
              <div style={{ padding: '0.75rem 1rem', background: '#FAF6EE', fontSize: '0.82rem', fontWeight: 600, display: 'flex', justifyContent: 'space-between' }}>
                <span>Primary Seamless Repeat Tile</span>
                <Maximize2 size={14} />
              </div>
            </div>

            <div
              onClick={() => onOpenLightbox({ src: active.colorwaysSheet, caption: `${active.label} — 4 Colourway Variations` })}
              style={{ borderRadius: '18px', overflow: 'hidden', border: '1px solid rgba(0,0,0,0.08)', cursor: 'zoom-in', position: 'relative' }}
              data-cursor="zoom"
            >
              <img src={active.colorwaysSheet} alt={`${active.label} 4 colorways`} style={{ width: '100%', aspectRatio: '1 / 1', objectFit: 'cover', display: 'block' }} loading="lazy" />
              <div style={{ padding: '0.75rem 1rem', background: '#FAF6EE', fontSize: '0.82rem', fontWeight: 600, display: 'flex', justifyContent: 'space-between' }}>
                <span>Four Commercial Colourways</span>
                <Palette size={14} />
              </div>
            </div>
          </div>

          {/* Full 9-SKU Kidswear Merchandise Lineup */}
          <div style={{ marginTop: '1.5rem' }}>
            <div
              onClick={() => onOpenLightbox({ src: active.kidswearMockup, caption: `${active.label} — Complete 9-Piece Kidswear & Accessories Capsule` })}
              style={{ borderRadius: '18px', overflow: 'hidden', border: '1px solid rgba(0,0,0,0.09)', cursor: 'zoom-in' }}
              data-cursor="zoom"
            >
              <img src={active.kidswearMockup} alt={`${active.label} kidswear collection`} style={{ width: '100%', height: 'auto', display: 'block' }} loading="lazy" />
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginTop: '1rem', alignItems: 'center' }}>
              <span className="font-mono" style={{ fontSize: '0.72rem', color: '#6B3F2F', marginRight: '0.35rem', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                <Sparkles size={13} /> CAPSULE SKUS:
              </span>
              {active.items.map((sku) => (
                <span
                  key={sku}
                  style={{
                    fontSize: '0.76rem',
                    padding: '0.28rem 0.65rem',
                    borderRadius: '999px',
                    background: '#FAF6EE',
                    border: '1px solid rgba(0,0,0,0.08)',
                    fontWeight: 500,
                  }}
                >
                  {sku}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Supporting Theme & Motif Boards */}
        <div
          className="damura-reveal"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.25rem',
            marginTop: '1.75rem',
          }}
        >
          <figure
            onClick={() => onOpenLightbox({ src: '/images/damura/moodboard.webp', caption: 'Damura Theme & Material Moodboard — Everyday Joy & Kawaii Surface Direction' })}
            style={{ margin: 0, borderRadius: '18px', overflow: 'hidden', background: '#fff', border: '1px solid rgba(0,0,0,0.08)', cursor: 'zoom-in' }}
            data-cursor="zoom"
          >
            <img src="/images/damura/moodboard.webp" alt="Damura theme board" style={{ width: '100%', height: '250px', objectFit: 'cover', display: 'block' }} loading="lazy" />
            <figcaption style={{ padding: '0.85rem 1rem', fontSize: '0.84rem', fontWeight: 600 }}>Theme & Swatch Direction Board</figcaption>
          </figure>

          <figure
            onClick={() => onOpenLightbox({ src: '/images/damura/motif-board.webp', caption: 'Original Motif Development — Daruma Expressions, Nigiri, Maki, Wasabi & Soy Characters' })}
            style={{ margin: 0, borderRadius: '18px', overflow: 'hidden', background: '#fff', border: '1px solid rgba(0,0,0,0.08)', cursor: 'zoom-in' }}
            data-cursor="zoom"
          >
            <img src="/images/damura/motif-board.webp" alt="Damura motif illustration board" style={{ width: '100%', height: '250px', objectFit: 'cover', display: 'block' }} loading="lazy" />
            <figcaption style={{ padding: '0.85rem 1rem', fontSize: '0.84rem', fontWeight: 600 }}>Illustrated Character & Motif System</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
