import { useState } from 'react';
import { DESIGNER } from '../data/portfolioData';
import { X, FileDown, Sparkles, Award, BookOpen } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'neel-meen', label: '01 Neel Meen' },
  { id: 'damura', label: '02 Damura' },
  { id: 'enchanted', label: '03 Enchanted' },
  { id: 'roots', label: '04 Roots' },
  { id: 'research', label: 'Research & CV' },
  { id: 'contact', label: 'Atelier' },
];

export default function Navbar({ activeId, isDarkSection }) {
  const [briefOpen, setBriefOpen] = useState(false);

  return (
    <>
      <header className={`site-header ${isDarkSection ? 'is-dark' : 'is-light'}`}>
        <a
  href="#hero"
  className="wordmark"
  data-cursor="home"
  style={{ display: 'inline-flex', alignItems: 'center', gap: '0rem' }}
>
  <svg
    className="monogram-mark"
    width="28"
    height="28"
    viewBox="0 0 36 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    style={{ flexShrink: 0 }}
  >
    {/* Subtle stitched outer ring */}
    <circle
      className="monogram-ring"
      cx="18"
      cy="18"
      r="16"
      stroke="currentColor"
      strokeWidth="0.85"
      strokeDasharray="2.2 2.8"
      opacity="0.45"
    />

    {/* Cursive A: continuous sweep */}
    <path
      d="M7.5 26C11.5 20.5 15.5 13 19.5 7C20.7 13 21.8 19.8 22.9 25C23.5 26.8 25.5 26.3 27.8 24"
      stroke="currentColor"
      strokeWidth="2.35"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    {/* Calligraphic weight on the downstroke */}
    <path
      d="M19.5 7C20.5 12.6 21.6 19.4 22.7 24.7"
      stroke="currentColor"
      strokeWidth="3.2"
      strokeLinecap="round"
    />

    {/* Sweeping S-curve crossbar */}
    <path
      d="M9.8 20.4C14.8 21.3 20.8 17.6 27.2 16.7"
      stroke="currentColor"
      strokeWidth="2.25"
      strokeLinecap="round"
    />

    {/* 4-point couture sparkle in upper-left negative space */}
    <path
      d="M11 9.2L11.5 11L13.3 11.5L11.5 12L11 13.8L10.5 12L8.7 11.5L10.5 11L11 9.2Z"
      fill="currentColor"
    />

    {/* Atelier micro-dots */}
    <circle cx="26.5" cy="11.5" r="1" fill="currentColor" opacity="0.8" />
    <circle cx="14.2" cy="26.2" r="0.85" fill="currentColor" opacity="0.65" />
    <circle cx="17.2" cy="26.2" r="0.6" fill="currentColor" opacity="0.45" />
  </svg>

  <span>nurag Kumar</span>
  <span
    className="font-mono"
    style={{
      fontSize: '0.68rem',
      opacity: 0.65,
      letterSpacing: '0.08em',
      marginLeft: '0.55rem',
      marginTop: '0.2rem',
    }}
  >
    NIFT DAMAN
  </span>
</a>

        <nav className="nav-links" aria-label="Portfolio sections">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={activeId === item.id ? 'is-active' : ''}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <button
            type="button"
            className="nav-cta-btn"
            onClick={() => setBriefOpen(true)}
            data-cursor="brief"
          >
            60s Brief
          </button>
          <a
            href="/downloads/Anurag-Kumar-CV.pdf"
            target="_blank"
            rel="noreferrer"
            className="nav-cta-btn"
            style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
            data-cursor="CV"
          >
            <span>CV</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </header>

      {/* 60-Second Portfolio Brief Modal */}
      {briefOpen && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="brief-modal-title"
          onClick={() => setBriefOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: '#FAF6EE',
              color: '#112642',
              maxWidth: '820px',
              width: '100%',
              maxHeight: '88vh',
              overflowY: 'auto',
              borderRadius: '22px',
              padding: 'clamp(1.5rem, 3.5vw, 2.5rem)',
              border: '1px solid rgba(17,38,66,0.16)',
              boxShadow: '0 32px 90px rgba(0,0,0,0.45)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem' }}>
              <div>
                <span className="kicker" style={{ color: '#B82026' }}>
                  Atelier Overview · 60 Seconds
                </span>
                <h2 id="brief-modal-title" className="font-serif" style={{ fontSize: '2.4rem', margin: '0.4rem 0 0.25rem' }}>
                  {DESIGNER.name}
                </h2>
                <p style={{ margin: 0, color: '#4B5D76', fontSize: '0.95rem' }}>
                  {DESIGNER.degree} · {DESIGNER.institution} · Batch {DESIGNER.batch}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setBriefOpen(false)}
                aria-label="Close brief"
                style={{
                  background: '#112642',
                  color: '#FAF6EE',
                  border: 'none',
                  width: '38px',
                  height: '38px',
                  borderRadius: '999px',
                  cursor: 'pointer',
                  display: 'grid',
                  placeItems: 'center',
                }}
              >
                <X size={18} />
              </button>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
                gap: '0.85rem',
                marginTop: '1.5rem',
              }}
            >
              {[
                { num: '01', name: 'Neel Meen', desc: 'Shibori koi & split indigo kimono', id: '#neel-meen' },
                { num: '02', name: 'Damura', desc: 'SS27 Daruma & Sushi kidswear prints', id: '#damura' },
                { num: '03', name: 'Enchanted', desc: '6-look Beauty & the Beast runway', id: '#enchanted' },
                { num: '04', name: 'Roots', desc: 'Tangaliya extra-weft weave bag', id: '#roots' },
              ].map((proj) => (
                <a
                  key={proj.num}
                  href={proj.id}
                  onClick={() => setBriefOpen(false)}
                  style={{
                    padding: '0.95rem',
                    borderRadius: '14px',
                    background: '#FFFFFF',
                    border: '1px solid rgba(17,38,66,0.12)',
                    textDecoration: 'none',
                    color: 'inherit',
                  }}
                >
                  <div className="font-mono" style={{ fontSize: '0.72rem', color: '#B82026' }}>PROJECT {proj.num}</div>
                  <div className="font-serif" style={{ fontSize: '1.35rem', fontWeight: 600, margin: '0.15rem 0' }}>
                    {proj.name}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: '#4B5D76', lineHeight: 1.4 }}>{proj.desc}</div>
                </a>
              ))}
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '1.25rem',
                marginTop: '1.5rem',
                paddingTop: '1.25rem',
                borderTop: '1px solid rgba(17,38,66,0.12)',
              }}
            >
              <div>
                <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                  <Award size={15} color="#B82026" /> Key Honours & SPI
                </h3>
                <ul style={{ paddingLeft: '1.1rem', margin: '0.5rem 0 0', fontSize: '0.86rem', lineHeight: 1.65, color: '#2E4059' }}>
                  <li><strong>SPI Record:</strong> Sem 1 (9.28) · Sem 2 (9.20) · Sem 3 (8.97)</li>
                  <li><strong>2026:</strong> 2nd Position Best Collection, Spectrum NIFT</li>
                  <li><strong>2025:</strong> 2nd Prize, UID Fashion Show (DUne)</li>
                  <li><strong>2024:</strong> Presidential Commendation — Portrait of President Droupadi Murmu</li>
                </ul>
              </div>
              <div>
                <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                  <BookOpen size={15} color="#14539E" /> Latest Publication (2026)
                </h3>
                <p style={{ margin: '0.5rem 0 0', fontSize: '0.86rem', lineHeight: 1.55, color: '#2E4059' }}>
                  <strong>"Algorithmic Taste: The Decentralisation of Cultural Influence in South Asian Popular Culture"</strong> — Co-authored & published in{' '}
                  <em>SAARC Cultural Currents: Journal of South Asian Culture</em>, Issue No. 2, 2026.
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1.5rem' }}>
              <a
                href="/downloads/Anurag-Kumar-CV.pdf"
                download
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  padding: '0.7rem 1.25rem',
                  borderRadius: '999px',
                  background: '#112642',
                  color: '#FAF6EE',
                  textDecoration: 'none',
                  fontSize: '0.84rem',
                  fontWeight: 600,
                }}
              >
                <FileDown size={16} /> Download CV (PDF)
              </a>
              <a
                href="/downloads/Anurag-Kumar-Portfolio.pdf"
                download
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  padding: '0.7rem 1.25rem',
                  borderRadius: '999px',
                  border: '1.5px solid #112642',
                  color: '#112642',
                  textDecoration: 'none',
                  fontSize: '0.84rem',
                  fontWeight: 600,
                }}
              >
                <Sparkles size={16} /> Full Document Portfolio (PDF)
              </a>
              <a
                href="/downloads/Algorithmic-Taste-SAARC-2026.pdf"
                download="Algorithmic-Taste-SAARC-2026.pdf"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  padding: '0.7rem 1.25rem',
                  borderRadius: '999px',
                  background: '#B82026',
                  color: '#FAF6EE',
                  textDecoration: 'none',
                  fontSize: '0.84rem',
                  fontWeight: 600,
                }}
              >
                <BookOpen size={16} /> 2026 SAARC Paper (PDF)
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
