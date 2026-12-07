import { DESIGNER } from '../data/portfolioData';
import { Mail, Phone, MapPin, Instagram, ArrowUpRight } from 'lucide-react';

const LOOM_NODES = [
  { id: 'hero', label: '00 · Entrance', x: 35 },
  { id: 'neel-meen', label: '01 · Neel Meen', x: 95 },
  { id: 'damura', label: '02 · Damura', x: 155 },
  { id: 'enchanted', label: '03 · Enchanted', x: 215 },
  { id: 'roots', label: '04 · Roots', x: 275 },
  { id: 'research', label: '05 · Research', x: 335 },
  { id: 'contact', label: '06 · Atelier', x: 395 },
];

export default function ContactExit({ visitedSections }) {
  const visitedCount = visitedSections.size;

  return (
    <footer
      id="contact"
      className="section-wrap"
      style={{
        color: '#FAF6EE',
        paddingBottom: '3.5rem',
        borderTop: '1px solid rgba(197,220,235,0.14)',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
            gap: '2.5rem',
            alignItems: 'center',
          }}
        >
          <div>
            <span className="kicker" style={{ color: '#F3B61F' }}>
              NIFT Daman · Textile Atelier Exit
            </span>
            <h2 className="font-serif" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.2rem)', margin: '0.5rem 0 0.75rem', lineHeight: 0.98 }}>
              Let’s Weave Something Together
            </h2>
            <p style={{ fontSize: '1rem', lineHeight: 1.65, color: 'rgba(250,246,238,0.8)', maxWidth: '52ch', marginBottom: '1.6rem' }}>
              Available for textile design internships, custom surface & garment projects, print collaborations, and cultural research.
            </p>

            <div style={{ display: 'grid', gap: '0.75rem' }}>
              <a
                href={`mailto:${DESIGNER.collegeEmail}`}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0.85rem 1.1rem',
                  borderRadius: '14px',
                  background: 'rgba(255,255,255,0.07)',
                  border: '1px solid rgba(197,220,235,0.2)',
                  color: '#FAF6EE',
                  textDecoration: 'none',
                }}
                data-cursor="email"
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.65rem', fontSize: '0.92rem' }}>
                  <Mail size={16} color="#8CC8FA" /> {DESIGNER.collegeEmail}
                </span>
                <ArrowUpRight size={16} opacity={0.7} />
              </a>

              <a
                href={`mailto:${DESIGNER.personalEmail}`}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0.85rem 1.1rem',
                  borderRadius: '14px',
                  background: 'rgba(255,255,255,0.07)',
                  border: '1px solid rgba(197,220,235,0.2)',
                  color: '#FAF6EE',
                  textDecoration: 'none',
                }}
                data-cursor="email"
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.65rem', fontSize: '0.92rem' }}>
                  <Mail size={16} color="#F3B61F" /> {DESIGNER.personalEmail}
                </span>
                <ArrowUpRight size={16} opacity={0.7} />
              </a>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.75rem' }}>
                <a
                  href={`tel:${DESIGNER.phone.replace(/\s+/g, '')}`}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.55rem',
                    padding: '0.85rem 1rem',
                    borderRadius: '14px',
                    background: 'rgba(255,255,255,0.06)',
                    border: '1px solid rgba(197,220,235,0.16)',
                    color: '#FAF6EE',
                    textDecoration: 'none',
                    fontSize: '0.88rem',
                  }}
                >
                  <Phone size={15} color="#8CC8FA" /> {DESIGNER.phone}
                </a>
                <a
                  href={DESIGNER.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.55rem',
                    padding: '0.85rem 1rem',
                    borderRadius: '14px',
                    background: 'rgba(255,255,255,0.06)',
                    border: '1px solid rgba(197,220,235,0.16)',
                    color: '#FAF6EE',
                    textDecoration: 'none',
                    fontSize: '0.88rem',
                  }}
                >
                  <Instagram size={15} color="#F7B6C1" /> {DESIGNER.handle}
                </a>
              </div>

              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.84rem', color: 'rgba(250,246,238,0.68)', marginTop: '0.25rem' }}>
                <MapPin size={15} /> {DESIGNER.location}
              </div>
            </div>
          </div>

          {/* Interactive Woven Loom Warp Route Map */}
          <div
            style={{
              padding: '1.6rem',
              borderRadius: '22px',
              background: 'rgba(7, 17, 32, 0.72)',
              border: '1px solid rgba(197,220,235,0.2)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
              <span className="font-mono" style={{ fontSize: '0.72rem', color: '#8CC8FA' }}>
                WOVEN JOURNEY MAP
              </span>
              <span className="font-mono" style={{ fontSize: '0.72rem', color: '#F3B61F' }}>
                {visitedCount}/{LOOM_NODES.length} THREADS EXPLORED
              </span>
            </div>

            <svg viewBox="0 0 430 140" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Loom journey route across portfolio sections">
              {/* Warp vertical threads */}
              {LOOM_NODES.map((node) => (
                <line key={node.id} x1={node.x} y1="16" x2={node.x} y2="112" stroke="rgba(197,220,235,0.2)" strokeWidth="1.5" strokeDasharray="3 3" />
              ))}
              {/* Horizontal shuttle weft connecting thread */}
              <path
                d="M35 64 Q 65 36, 95 64 T 155 64 T 215 64 T 275 64 T 335 64 T 395 64"
                fill="none"
                stroke="#B82026"
                strokeWidth="2.4"
              />
              {LOOM_NODES.map((node, i) => {
                const seen = visitedSections.has(node.id);
                return (
                  <g key={node.id}>
                    <circle
                      cx={node.x}
                      cy={64}
                      r={seen ? 7 : 5}
                      fill={seen ? '#F3B61F' : '#0F233F'}
                      stroke={seen ? '#FAF6EE' : 'rgba(197,220,235,0.5)'}
                      strokeWidth="2"
                    />
                    <text
                      x={node.x}
                      y={i % 2 === 0 ? 128 : 16}
                      textAnchor="middle"
                      fill={seen ? '#FAF6EE' : 'rgba(250,246,238,0.5)'}
                      fontSize="9.5"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {node.label.split(' · ')[1]}
                    </text>
                  </g>
                );
              })}
            </svg>

            <div style={{ marginTop: '1rem', fontSize: '0.8rem', color: 'rgba(250,246,238,0.72)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span>“{DESIGNER.motto}”</span>
              <a href="#hero" style={{ color: '#8CC8FA', textDecoration: 'none', fontWeight: 600 }}>
                Back to Top ↑
              </a>
            </div>
          </div>
        </div>

        <div
          style={{
            marginTop: '3rem',
            paddingTop: '1.25rem',
            borderTop: '1px solid rgba(197,220,235,0.12)',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: '0.75rem',
            fontSize: '0.78rem',
            color: 'rgba(250,246,238,0.6)',
            fontFamily: 'var(--font-mono)',
          }}
        >
          <span>© 2026 ANURAG KUMAR · B.DES. TEXTILE DESIGN, NIFT DAMAN</span>
          <span>SHIBORI · TANGALIYA · SURFACE PRINT · COUTURE</span>
        </div>
      </div>
    </footer>
  );
}
