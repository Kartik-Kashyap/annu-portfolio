import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ENCHANTED } from '../data/portfolioData';
import { Crown, Ruler, Maximize2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function EnchantedSection({ onOpenLightbox }) {
  const secRef = useRef(null);
  const [lookIdx, setLookIdx] = useState(2); // Default spotlight on Belle Golden Gown (Look 03)
  const [specTab, setSpecTab] = useState('gown');
  const activeLook = ENCHANTED.looks[lookIdx];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.enchanted-reveal', {
        y: 32,
        opacity: 0,
        duration: 0.9,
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

  return (
    <section id="enchanted" ref={secRef} className="section-wrap" style={{ color: '#F6EFE2' }}>
      <div className="container">
        <header className="enchanted-reveal" style={{ maxWidth: '900px' }}>
          <span className="kicker" style={{ color: '#F3B61F' }}>
            Project {ENCHANTED.num} · Runway Collection
          </span>
          <div className="stitch-title-wrap">
            <h2 className="stitch-title-text" style={{ color: '#FCEBD1' }}>
              {ENCHANTED.title}
            </h2>
          </div>
          <p className="font-serif" style={{ fontSize: 'clamp(1.35rem, 2.2vw, 1.85rem)', fontStyle: 'italic', margin: '0 0 0.85rem', color: '#F3B61F' }}>
            {ENCHANTED.subtitle}
          </p>
          <p style={{ fontSize: '1.02rem', lineHeight: 1.7, color: 'rgba(246,239,226,0.84)', maxWidth: '68ch' }}>
            {ENCHANTED.concept}
          </p>

          {/* Pantone Colourways */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1.4rem' }}>
            {ENCHANTED.palette.map((c) => (
              <div
                key={c.pantone}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.55rem',
                  padding: '0.4rem 0.85rem 0.4rem 0.45rem',
                  borderRadius: '999px',
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(243,182,31,0.28)',
                }}
              >
                <span style={{ width: 20, height: 20, borderRadius: '50%', background: c.hex, border: '1.5px solid rgba(255,255,255,0.4)' }} />
                <span style={{ fontSize: '0.8rem', fontWeight: 500 }}>{c.name}</span>
                <span className="font-mono" style={{ fontSize: '0.7rem', color: '#F3B61F' }}>{c.pantone}</span>
              </div>
            ))}
          </div>
        </header>

        {/* Interactive 6-Look Selector + Live Runway Stage Pairing */}
        <div
          className="enchanted-reveal"
          style={{
            marginTop: '2.75rem',
            borderRadius: '24px',
            background: 'linear-gradient(155deg, rgba(48, 18, 30, 0.86) 0%, rgba(18, 9, 15, 0.94) 100%)',
            border: '1px solid rgba(243, 182, 31, 0.25)',
            padding: 'clamp(1.25rem, 3vw, 2.25rem)',
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <div className="font-mono" style={{ fontSize: '0.75rem', color: '#F3B61F', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
              <Crown size={15} /> INTERACTIVE SIX-LOOK RUNWAY LINEUP
            </div>
            <button
              type="button"
              onClick={() =>
                onOpenLightbox({
                  src: '/images/enchanted/illustrations-lineup.webp',
                  caption: 'All 6 Enchanted Looks — Front & Back Fashion Illustrations',
                })
              }
              style={{
                background: 'rgba(243,182,31,0.14)',
                border: '1px solid rgba(243,182,31,0.4)',
                color: '#F6EFE2',
                padding: '0.42rem 0.9rem',
                borderRadius: '999px',
                fontSize: '0.76rem',
                cursor: 'pointer',
              }}
            >
              View Full 6-Look Lineup ↗
            </button>
          </div>

          {/* 6 Look Buttons */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))',
              gap: '0.65rem',
              marginBottom: '1.75rem',
            }}
          >
            {ENCHANTED.looks.map((lk, idx) => (
              <button
                key={lk.num}
                type="button"
                className={`look-btn ${lookIdx === idx ? 'is-on' : ''}`}
                onClick={() => setLookIdx(idx)}
                data-cursor="look"
              >
                <div className="font-mono" style={{ fontSize: '0.68rem', color: '#F3B61F' }}>{lk.num}</div>
                <div style={{ fontSize: '0.88rem', fontWeight: 600, marginTop: '0.15rem' }}>{lk.name}</div>
              </button>
            ))}
          </div>

          {/* Active Look Spotlight Pair */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))', gap: '1.5rem', alignItems: 'center' }}>
            <div
              onClick={() => onOpenLightbox({ src: activeLook.photo, caption: `${activeLook.num}: ${activeLook.name} — Live Runway Presentation` })}
              style={{
                borderRadius: '18px',
                overflow: 'hidden',
                border: '1px solid rgba(243,182,31,0.28)',
                cursor: 'zoom-in',
                position: 'relative',
              }}
              data-cursor="zoom"
            >
              <img
                src={activeLook.photo}
                alt={activeLook.name}
                style={{ width: '100%', height: '420px', objectFit: 'cover', objectPosition: 'center top', display: 'block' }}
              />
              <div
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  padding: '1.4rem 1.1rem 0.9rem',
                  background: 'linear-gradient(to top, rgba(16,8,12,0.92), transparent)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <span className="font-mono" style={{ fontSize: '0.72rem', color: '#F3B61F' }}>LIVE STAGE CAPTURE</span>
                <Maximize2 size={14} color="#F3B61F" />
              </div>
            </div>

            <div>
              <div className="font-mono" style={{ fontSize: '0.74rem', color: '#F3B61F' }}>
                {activeLook.num} · {activeLook.character}
              </div>
              <h3 className="font-serif" style={{ fontSize: 'clamp(1.85rem, 3vw, 2.5rem)', margin: '0.3rem 0 0.75rem' }}>
                {activeLook.name}
              </h3>
              <p style={{ fontSize: '0.98rem', lineHeight: 1.65, color: 'rgba(246,239,226,0.84)', marginBottom: '1.5rem' }}>
                {activeLook.desc}
              </p>

              {/* Companion Stage Highlights Strip */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.6rem' }}>
                {[
                  { src: '/images/enchanted/cover-belle-beast.webp', cap: 'Hero Duet · Belle & Prince' },
                  { src: '/images/enchanted/runway-06-duet.webp', cap: 'Stage Choreography & Lighting' },
                  { src: '/images/enchanted/concept-belle.webp', cap: 'Ballroom Skirt Motion Study' },
                ].map((thumb) => (
                  <div
                    key={thumb.src}
                    onClick={() => onOpenLightbox({ src: thumb.src, caption: thumb.cap })}
                    style={{ borderRadius: '10px', overflow: 'hidden', cursor: 'zoom-in', border: '1px solid rgba(255,255,255,0.12)' }}
                    data-cursor="zoom"
                  >
                    <img src={thumb.src} alt={thumb.cap} style={{ width: '100%', height: '95px', objectFit: 'cover', display: 'block' }} loading="lazy" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Pattern Layout & Technical Construction Sheet */}
        <div
          className="enchanted-reveal"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1.5rem',
            marginTop: '2.5rem',
            alignItems: 'center',
          }}
        >
          <div
            onClick={() =>
              onOpenLightbox({
                src: '/images/enchanted/tech-spec-sheet.webp',
                caption: 'Enchanted Construction Blueprints — Bodice, 8-Gore Skirt & Prince Tailoring (Size M)',
              })
            }
            style={{
              borderRadius: '20px',
              overflow: 'hidden',
              border: '1px solid rgba(243,182,31,0.28)',
              cursor: 'zoom-in',
            }}
            data-cursor="zoom"
          >
            <img src="/images/enchanted/tech-spec-sheet.webp" alt="Enchanted pattern layout and measurements" style={{ width: '100%', height: 'auto', display: 'block' }} loading="lazy" />
          </div>

          <div
            style={{
              padding: '1.5rem',
              borderRadius: '20px',
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(243,182,31,0.22)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '1rem' }}>
              <span className="font-mono" style={{ fontSize: '0.74rem', color: '#F3B61F', display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                <Ruler size={15} /> PATTERN MEASUREMENTS (SIZE M)
              </span>
              <div style={{ display: 'flex', gap: '0.4rem' }}>
                <button
                  type="button"
                  onClick={() => setSpecTab('gown')}
                  style={{
                    padding: '0.32rem 0.75rem',
                    borderRadius: '999px',
                    border: '1px solid rgba(243,182,31,0.38)',
                    background: specTab === 'gown' ? '#F3B61F' : 'transparent',
                    color: specTab === 'gown' ? '#170B12' : '#F6EFE2',
                    fontSize: '0.74rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  Ballroom Gown
                </button>
                <button
                  type="button"
                  onClick={() => setSpecTab('jacket')}
                  style={{
                    padding: '0.32rem 0.75rem',
                    borderRadius: '999px',
                    border: '1px solid rgba(243,182,31,0.38)',
                    background: specTab === 'jacket' ? '#F3B61F' : 'transparent',
                    color: specTab === 'jacket' ? '#170B12' : '#F6EFE2',
                    fontSize: '0.74rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  Prince Coat & Suit
                </button>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.75rem' }}>
              {ENCHANTED.specs[specTab].map((row) => (
                <div
                  key={row.label}
                  style={{
                    padding: '0.7rem 0.85rem',
                    borderRadius: '10px',
                    background: 'rgba(0,0,0,0.28)',
                    border: '1px solid rgba(255,255,255,0.08)',
                  }}
                >
                  <div style={{ fontSize: '0.74rem', opacity: 0.7 }}>{row.label}</div>
                  <div className="font-mono" style={{ fontSize: '1.15rem', color: '#F3B61F', fontWeight: 600 }}>{row.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
