import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DESIGNER } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const TOC_PROJECTS = [
  {
    num: '01',
    name: 'Neel Meen',
    sub: 'Shibori Indigo & Kimono Split',
    img: '/images/neel-meen/cover-koi.webp',
    href: '#neel-meen',
  },
  {
    num: '02',
    name: 'Damura',
    sub: 'SS27 Kawaii Kidswear Prints',
    img: '/images/damura/pattern-daruma-cream.webp',
    href: '#damura',
  },
  {
    num: '03',
    name: 'Enchanted',
    sub: 'Fairytale Runway Couture',
    img: '/images/enchanted/cover-belle-beast.webp',
    href: '#enchanted',
  },
  {
    num: '04',
    name: 'Roots',
    sub: 'Tangaliya Loom to Bag',
    img: '/images/roots/bag-worn.webp',
    href: '#roots',
  },
];

export default function HeroIntro() {
  const heroRef = useRef(null);
  const portraitRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 34,
        opacity: 0,
        duration: 0.95,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      gsap.from('.sakura-branch-path', {
        strokeDashoffset: 900,
        duration: 1.8,
        ease: 'power2.inOut',
      });

      gsap.from('.spi-bar-fill', {
        scaleX: 0,
        transformOrigin: 'left center',
        duration: 1.1,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.intro-bento',
          start: 'top 80%',
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handlePortraitTilt = (e) => {
    const el = portraitRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    gsap.to(el, {
      rotateY: x * 9,
      rotateX: -y * 7,
      duration: 0.45,
      ease: 'power2.out',
    });
  };

  const resetPortraitTilt = () => {
    if (!portraitRef.current) return;
    gsap.to(portraitRef.current, { rotateY: 0, rotateX: 0, duration: 0.6, ease: 'power3.out' });
  };

  return (
    <section id="hero" ref={heroRef} className="section-wrap hero-section">
      <div className="container">
        {/* Signature Indigo Patterned PORTFOLIO Banner + Animated Sakura Linework */}
        <div className="hero-banner-wrap hero-stagger" style={{ textAlign: 'center', marginBottom: '2.2rem' }}>
          <img
            src={DESIGNER.portraits.banner}
            alt="PORTFOLIO — Seigaiha wave and Asanoha geometric indigo display lettering"
            style={{
              width: '100%',
              maxWidth: '820px',
              height: 'auto',
              display: 'block',
              margin: '0 auto',
              filter: 'drop-shadow(0 12px 26px rgba(17,38,66,0.12))',
            }}
          />
          {/* Subtle animated sashiko stitch thread rule beneath banner */}
          <svg className="sashiko-rule" viewBox="0 0 800 16" fill="none" aria-hidden="true" style={{ maxWidth: '580px', margin: '0.2rem auto 0', display: 'block' }}>
            <path
              className="sakura-branch-path"
              d="M10 8 Q 200 2, 400 8 T 790 8"
              stroke="#B82026"
              strokeWidth="1.6"
              strokeDasharray="10 7"
              strokeDashoffset="0"
            />
          </svg>
        </div>

        {/* Main Introduction Split */}
        <div className="hero-grid">
          <div>
            <span className="kicker hero-stagger" style={{ color: '#B82026' }}>
              Textile Design · NIFT Daman · Batch of 2028
            </span>
            <h1 className="hero-title hero-stagger">
              {DESIGNER.name}
              <span
                style={{
                  display: 'block',
                  fontSize: 'clamp(1.25rem, 2.5vw, 2rem)',
                  fontWeight: 400,
                  fontStyle: 'italic',
                  color: '#14539E',
                  marginTop: '0.35rem',
                }}
              >
                {DESIGNER.tagline}
              </span>
            </h1>

            <p className="hero-lead hero-stagger">{DESIGNER.bio}</p>

            <blockquote
              className="hero-stagger font-serif"
              style={{
                margin: '1.6rem 0',
                padding: '0.9rem 1.25rem',
                borderLeft: '3px solid #B82026',
                background: 'rgba(255,255,255,0.55)',
                borderRadius: '0 12px 12px 0',
                fontSize: '1.35rem',
                fontStyle: 'italic',
                color: '#112642',
              }}
            >
              “{DESIGNER.quote}”
            </blockquote>

            <div className="hero-stagger" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', marginTop: '1.4rem' }}>
              <a
                href="#neel-meen"
                data-cursor="explore"
                style={{
                  padding: '0.85rem 1.65rem',
                  borderRadius: '999px',
                  background: '#112642',
                  color: '#FAF6EE',
                  textDecoration: 'none',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  boxShadow: '0 14px 30px rgba(17,38,66,0.18)',
                }}
              >
                Explore 01 · Neel Meen ↓
              </a>
              <a
                href="#research"
                style={{
                  padding: '0.85rem 1.4rem',
                  borderRadius: '999px',
                  border: '1.5px solid rgba(17,38,66,0.28)',
                  color: '#112642',
                  textDecoration: 'none',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                }}
              >
                2026 SAARC Paper & CV
              </a>
            </div>
          </div>

          {/* Interactive 3D Tilting Cutout Portrait wearing Neel Meen Kimono */}
          <div
            ref={portraitRef}
            onMouseMove={handlePortraitTilt}
            onMouseLeave={resetPortraitTilt}
            className="hero-portrait-card hero-stagger"
            data-cursor="tilt"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <div
              style={{
                position: 'absolute',
                top: '1.15rem',
                left: '1.25rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.35rem 0.75rem',
                borderRadius: '999px',
                background: 'rgba(255,255,255,0.82)',
                fontSize: '0.72rem',
                fontFamily: 'var(--font-mono)',
                color: '#112642',
              }}
            >
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#B82026' }} />
              WEARING · NEEL MEEN
            </div>
            <img
              src={DESIGNER.portraits.kimono}
              alt="Anurag Kumar wearing his hand-dyed split indigo and white Neel Meen kimono"
              className="hero-portrait-img"
            />
          </div>
        </div>

        {/* Academic Journey & Craft Overview Bento (from Page 2 Introduction) */}
        <div
          className="intro-bento"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1.15rem',
            marginTop: '3.25rem',
          }}
        >
          {/* SPI Academic Card */}
          <div
            style={{
              padding: '1.4rem',
              borderRadius: '18px',
              background: 'rgba(255,255,255,0.72)',
              border: '1px solid rgba(17,38,66,0.1)',
            }}
          >
            <div className="font-mono" style={{ fontSize: '0.72rem', color: '#B82026', letterSpacing: '0.1em' }}>
              ACADEMIC JOURNEY · B.DES TEXTILE
            </div>
            <h2 className="font-serif" style={{ fontSize: '1.65rem', margin: '0.3rem 0 1rem' }}>
              Consistent Merit at NIFT Daman
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              {DESIGNER.spi.map((row) => (
                <div key={row.sem}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', fontWeight: 600 }}>
                    <span>{row.sem}</span>
                    <span className="font-mono" style={{ color: '#14539E' }}>SPI {row.score}</span>
                  </div>
                  <div
                    style={{
                      height: '6px',
                      borderRadius: '999px',
                      background: 'rgba(17,38,66,0.1)',
                      overflow: 'hidden',
                      margin: '0.3rem 0 0.2rem',
                    }}
                  >
                    <div
                      className="spi-bar-fill"
                      style={{
                        width: `${row.pct}%`,
                        height: '100%',
                        background: 'linear-gradient(90deg, #13315C, #14539E)',
                        borderRadius: '999px',
                      }}
                    />
                  </div>
                  <div style={{ fontSize: '0.74rem', color: '#4B5D76' }}>{row.note}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Experience & Craft Card */}
          <div
            style={{
              padding: '1.4rem',
              borderRadius: '18px',
              background: 'rgba(255,255,255,0.72)',
              border: '1px solid rgba(17,38,66,0.1)',
            }}
          >
            <div className="font-mono" style={{ fontSize: '0.72rem', color: '#B82026', letterSpacing: '0.1em' }}>
              HANDCRAFT & FIELDWORK
            </div>
            <h2 className="font-serif" style={{ fontSize: '1.65rem', margin: '0.3rem 0 0.9rem' }}>
              Weaving, Dyeing & Surface Crafts
            </h2>
            <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.86rem', lineHeight: 1.7, color: '#2B3D56' }}>
              <li><strong>Summer Internship:</strong> Dailywas, Surat (2nd Year)</li>
              <li><strong>Weaving:</strong> Bhujodi Extra-Weft & Tangaliya (Gujarat CRD)</li>
              <li><strong>Surface Resist & Print:</strong> Shibori, Batik, Woodblock</li>
              <li><strong>Painting & Embroidery:</strong> Kalamkari, Madhubani, Chikankari, Phulkari, Mukesh, Zari, Zardozi, Mirror Work</li>
            </ul>
          </div>

          {/* Software & Recognition Highlight */}
          <div
            style={{
              padding: '1.4rem',
              borderRadius: '18px',
              background: '#112642',
              color: '#FAF6EE',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div className="font-mono" style={{ fontSize: '0.72rem', color: '#F3B61F', letterSpacing: '0.1em' }}>
                DISTINCTION & DIGITAL STUDIO
              </div>
              <h2 className="font-serif" style={{ fontSize: '1.65rem', margin: '0.3rem 0 0.7rem' }}>
                Presidential Commendation & Co-Authored 2026 Journal Paper
              </h2>
              <p style={{ margin: 0, fontSize: '0.84rem', opacity: 0.85, lineHeight: 1.55 }}>
                Awarded at UPMOR for a hyper-realistic portrait presented to Hon’ble President Droupadi Murmu, and recently published in <em>SAARC Cultural Currents (Issue No. 2, 2026)</em>.
              </p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginTop: '1rem' }}>
              {DESIGNER.skills.tools.map((t) => (
                <span
                  key={t.name}
                  title={t.name}
                  className="font-mono"
                  style={{
                    fontSize: '0.74rem',
                    padding: '0.32rem 0.6rem',
                    borderRadius: '6px',
                    background: 'rgba(255,255,255,0.12)',
                    border: '1px solid rgba(255,255,255,0.18)',
                  }}
                >
                  {t.code} · {t.name.replace('Adobe ', '')}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Indigo Seigaiha Contents Strip (Page 3 Contents inspired) */}
        <div className="toc-strip" aria-label="Projects table of contents">
          {TOC_PROJECTS.map((item) => (
            <a key={item.num} href={item.href} className="toc-card" data-cursor="open">
              <img src={item.img} alt={item.name} className="toc-thumb" loading="lazy" />
              <div>
                <div className="font-mono" style={{ fontSize: '0.68rem', color: '#B82026' }}>
                  PROJECT {item.num}
                </div>
                <div className="font-serif" style={{ fontSize: '1.35rem', fontWeight: 600, lineHeight: 1.1 }}>
                  {item.name}
                </div>
                <div style={{ fontSize: '0.76rem', color: '#4B5D76', marginTop: '0.15rem' }}>{item.sub}</div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
