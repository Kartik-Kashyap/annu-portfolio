import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ROOTS } from '../data/portfolioData';
import { Compass, Maximize2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function RootsSection({ onOpenLightbox }) {
  const secRef = useRef(null);
  const [activePin, setActivePin] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.roots-reveal', {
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

  return (
    <section id="roots" ref={secRef} className="section-wrap" style={{ color: '#FAF2ED' }}>
      <div className="container">
        <header className="roots-reveal" style={{ maxWidth: '900px' }}>
          <span className="kicker" style={{ color: '#FFDE59' }}>
            Project {ROOTS.num} · Surendranagar, Gujarat CRD
          </span>
          <div className="stitch-title-wrap">
            <h2 className="stitch-title-text" style={{ color: '#FFEBEB' }}>
              {ROOTS.title}
            </h2>
          </div>
          <p className="font-serif" style={{ fontSize: 'clamp(1.35rem, 2.2vw, 1.85rem)', fontStyle: 'italic', margin: '0 0 0.85rem', color: '#FFDE59' }}>
            {ROOTS.subtitle}
          </p>
          <p style={{ fontSize: '1.02rem', lineHeight: 1.7, color: 'rgba(250,242,237,0.88)', maxWidth: '68ch' }}>
            {ROOTS.concept}
          </p>

          {/* Tangaliya Extra-Weft Dotted Bead Signature Divider */}
          <div className="tangaliya-dots" style={{ marginTop: '1.5rem' }} aria-hidden="true">
            {['#FAF2ED', '#FFDE59', '#E63946', '#FAF2ED', '#2A9D8F', '#FFDE59', '#FAF2ED', '#E63946', '#FAF2ED'].map((col, idx) => (
              <span key={idx} style={{ background: col }} />
            ))}
          </div>
        </header>

        {/* 4-Stage Loom-to-Product Story Grid */}
        <div
          className="roots-reveal"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '1.15rem',
            marginTop: '2.75rem',
          }}
        >
          {ROOTS.stages.map((st) => (
            <article
              key={st.step}
              onClick={() => onOpenLightbox({ src: st.src, caption: `${st.step}: ${st.title} — ${st.desc}` })}
              style={{
                borderRadius: '18px',
                overflow: 'hidden',
                background: 'rgba(20, 6, 8, 0.56)',
                border: '1px solid rgba(255, 222, 89, 0.2)',
                cursor: 'zoom-in',
                display: 'flex',
                flexDirection: 'column',
              }}
              data-cursor="zoom"
            >
              <img src={st.src} alt={st.title} style={{ width: '100%', height: '240px', objectFit: 'cover', display: 'block' }} loading="lazy" />
              <div style={{ padding: '1rem 1.15rem' }}>
                <div className="font-mono" style={{ fontSize: '0.68rem', color: '#FFDE59' }}>{st.step}</div>
                <h3 className="font-serif" style={{ fontSize: '1.35rem', margin: '0.25rem 0 0.35rem' }}>{st.title}</h3>
                <p style={{ margin: 0, fontSize: '0.82rem', color: 'rgba(250,242,237,0.78)', lineHeight: 1.5 }}>{st.desc}</p>
              </div>
            </article>
          ))}
        </div>

        {/* Interactive Hotspot Technical Blueprint of Tangaliya Shoulder Bag */}
        <div
          className="roots-reveal"
          style={{
            marginTop: '3.25rem',
            borderRadius: '24px',
            background: '#FAF6EE',
            color: '#112642',
            padding: 'clamp(1.25rem, 3vw, 2.25rem)',
            boxShadow: '0 28px 70px rgba(0,0,0,0.32)',
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', marginBottom: '1.25rem' }}>
            <div>
              <div className="font-mono" style={{ fontSize: '0.72rem', color: '#B82026', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Compass size={14} /> INTERACTIVE BAG SPECIFICATION BLUEPRINT
              </div>
              <h3 className="font-serif" style={{ fontSize: 'clamp(1.6rem, 2.5vw, 2.2rem)', margin: '0.25rem 0 0' }}>
                Tangaliya Side Bag · Tap Any Pin to Inspect Construction
              </h3>
            </div>
            <div
              className="font-mono"
              style={{
                padding: '0.5rem 0.9rem',
                borderRadius: '10px',
                background: '#112642',
                color: '#FAF6EE',
                fontSize: '0.76rem',
                maxWidth: '420px',
              }}
            >
              {ROOTS.hotspots[activePin].label}
            </div>
          </div>

          <div style={{ position: 'relative', borderRadius: '16px', overflow: 'hidden', border: '1px solid rgba(17,38,66,0.12)' }}>
            <img
              src="/images/roots/tech-bag-sheet.webp"
              alt="Tangaliya side bag technical drawing and interior dimensions"
              style={{ width: '100%', height: 'auto', display: 'block' }}
              loading="lazy"
            />
            {ROOTS.hotspots.map((pin, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={pin.label}
                className={`hotspot-pin ${activePin === idx ? 'is-active' : ''}`}
                style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                onClick={() => setActivePin(idx)}
                data-cursor="pin"
              />
            ))}
          </div>
        </div>

        {/* Final Studio, Maker & Collage Showcase */}
        <div
          className="roots-reveal"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1.25rem',
            marginTop: '2rem',
          }}
        >
          <figure
            onClick={() => onOpenLightbox({ src: '/images/roots/bag-worn.webp', caption: 'Tangaliya Bag Worn — Handwoven indigo dotted flap over raw ecru canvas' })}
            style={{ margin: 0, borderRadius: '18px', overflow: 'hidden', cursor: 'zoom-in', border: '1px solid rgba(255,222,89,0.2)', position: 'relative' }}
            data-cursor="zoom"
          >
            <img src="/images/roots/bag-worn.webp" alt="Model carrying the finished Tangaliya bag" style={{ width: '100%', height: '300px', objectFit: 'cover', display: 'block' }} loading="lazy" />
            <figcaption style={{ padding: '0.85rem 1rem', background: 'rgba(18,5,7,0.82)', fontSize: '0.84rem', display: 'flex', justifyContent: 'space-between' }}>
              <span>Finished Crossbody Fit & Drape</span>
              <Maximize2 size={14} />
            </figcaption>
          </figure>

          <figure
            onClick={() => onOpenLightbox({ src: '/images/roots/anurag-loom.webp', caption: 'Anurag Kumar weaving extra-weft Tangaliya swatches at the timber loom' })}
            style={{ margin: 0, borderRadius: '18px', overflow: 'hidden', cursor: 'zoom-in', border: '1px solid rgba(255,222,89,0.2)', position: 'relative' }}
            data-cursor="zoom"
          >
            <img src="/images/roots/anurag-loom.webp" alt="Anurag weaving Tangaliya fabric on handloom" style={{ width: '100%', height: '300px', objectFit: 'cover', display: 'block' }} loading="lazy" />
            <figcaption style={{ padding: '0.85rem 1rem', background: 'rgba(18,5,7,0.82)', fontSize: '0.84rem', display: 'flex', justifyContent: 'space-between' }}>
              <span>Behind the Loom · Process Self-Portrait</span>
              <Maximize2 size={14} />
            </figcaption>
          </figure>

          <figure
            onClick={() => onOpenLightbox({ src: '/images/roots/collage-board.webp', caption: 'Roots Final Tactile Scrapbook — Loom Sketches, Fringe & Bead Sampling' })}
            style={{ margin: 0, borderRadius: '18px', overflow: 'hidden', cursor: 'zoom-in', border: '1px solid rgba(255,222,89,0.2)', position: 'relative' }}
            data-cursor="zoom"
          >
            <img src="/images/roots/collage-board.webp" alt="Tangaliya craft collage board" style={{ width: '100%', height: '300px', objectFit: 'cover', display: 'block' }} loading="lazy" />
            <figcaption style={{ padding: '0.85rem 1rem', background: 'rgba(18,5,7,0.82)', fontSize: '0.84rem', display: 'flex', justifyContent: 'space-between' }}>
              <span>Tactile Craft Collage Board</span>
              <Maximize2 size={14} />
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
