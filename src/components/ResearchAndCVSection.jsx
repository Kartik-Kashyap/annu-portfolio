import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DESIGNER } from '../data/portfolioData';
import { BookOpen, Award, Check, Copy, Briefcase, FileDown } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function ResearchAndCVSection() {
  const secRef = useRef(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.cv-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: secRef.current,
          start: 'top 74%',
        },
      });
    }, secRef);
    return () => ctx.revert();
  }, []);

  const copyCitation = () => {
    const cit =
      'Kumar, A., et al. (2026). "Algorithmic Taste: The Decentralisation of Cultural Influence in South Asian Popular Culture." SAARC Cultural Currents: Journal of South Asian Culture, Issue No. 2.';
    navigator.clipboard?.writeText(cit).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  return (
    <section id="research" ref={secRef} className="section-wrap" style={{ color: '#112642' }}>
      <div className="container">
        <header className="cv-reveal" style={{ maxWidth: '900px' }}>
          <span className="kicker" style={{ color: '#B82026' }}>
            Publications · Recognition · Curriculum Vitae
          </span>
          <h2 className="stitch-title-text" style={{ color: '#b3c1d4', marginTop: '0.4rem' }}>
            Research & Practice
          </h2>
          <p style={{ fontSize: '1.05rem', lineHeight: 1.7, color: '#4B5D76', maxWidth: '64ch', marginTop: '0.75rem' }}>
            Bridging studio craft with critical cultural inquiry — examining how South Asian design narratives evolve across looms, runways, and algorithmic media.
          </p>
        </header>

        {/* Featured 2026 Journal Publication Folio */}
        <div
          className="cv-reveal"
          style={{
            marginTop: '2.5rem',
            borderRadius: '24px',
            background: '#112642',
            color: '#FAF6EE',
            padding: 'clamp(1.5rem, 3.5vw, 2.75rem)',
            boxShadow: '0 26px 70px rgba(17, 38, 66, 0.16)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '2rem',
            alignItems: 'center',
          }}
        >
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', padding: '0.32rem 0.78rem', borderRadius: '999px', background: '#B82026', color: '#fff', fontSize: '0.72rem', fontFamily: 'var(--font-mono)' }}>
              <BookOpen size={13} /> NEW PUBLICATION · ISSUE NO. 2, 2026
            </div>
            <h3 className="font-serif" style={{ fontSize: 'clamp(1.75rem, 2.8vw, 2.45rem)', lineHeight: 1.15, margin: '0.9rem 0 0.6rem' }}>
              “{DESIGNER.publications[0].title}”
            </h3>
            <p className="font-mono" style={{ fontSize: '0.82rem', color: '#8CC8FA', margin: '0 0 1rem' }}>
              {DESIGNER.publications[0].journal} · Issue No. 2, 2026 · {DESIGNER.publications[0].role}
            </p>
            <p style={{ fontSize: '0.95rem', lineHeight: 1.65, color: 'rgba(250,246,238,0.84)', margin: 0 }}>
              {DESIGNER.publications[0].summary}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginTop: '1.15rem' }}>
              {DESIGNER.publications[0].tags.map((tag) => (
                <span
                  key={tag}
                  className="font-mono"
                  style={{
                    fontSize: '0.7rem',
                    padding: '0.26rem 0.65rem',
                    borderRadius: '999px',
                    border: '1px solid rgba(255,255,255,0.2)',
                    color: '#C5DCEB',
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Second Paper & Citation Card */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div
              style={{
                padding: '1.25rem',
                borderRadius: '16px',
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.14)',
              }}
            >
              <div className="font-mono" style={{ fontSize: '0.7rem', color: '#F3B61F' }}>CONFERENCE PRESENTATION · SAARC</div>
              <h4 className="font-serif" style={{ fontSize: '1.35rem', margin: '0.3rem 0 0.45rem' }}>
                {DESIGNER.publications[1].title}
              </h4>
              <p style={{ margin: 0, fontSize: '0.84rem', color: 'rgba(250,246,238,0.78)', lineHeight: 1.55 }}>
                {DESIGNER.publications[1].summary}
              </p>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              <a
                href="/downloads/Algorithmic-Taste-SAARC-2026.pdf"
                download="Algorithmic-Taste-SAARC-2026.pdf"
                data-cursor="PDF"
                style={{
                  flex: '1 1 180px',
                  padding: '0.85rem 1.25rem',
                  borderRadius: '12px',
                  background: '#B82026',
                  color: '#FAF6EE',
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem',
                  fontWeight: 600,
                  fontSize: '0.85rem',
                }}
              >
                <FileDown size={16} />
                Download Paper (PDF)
              </a>

              <button
                type="button"
                onClick={copyCitation}
                data-cursor="copy"
                style={{
                  flex: '1 1 180px',
                  padding: '0.85rem 1.25rem',
                  borderRadius: '12px',
                  border: '1px solid rgba(140,200,250,0.35)',
                  background: copied ? 'rgba(42, 157, 143, 0.25)' : 'rgba(255,255,255,0.08)',
                  color: '#FAF6EE',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem',
                  fontWeight: 600,
                  fontSize: '0.85rem',
                  cursor: 'pointer',
                }}
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
                {copied ? 'Citation Copied' : 'Copy Citation'}
              </button>
            </div>
          </div>
        </div>

        {/* Awards & Experience Two-Column CV Breakdown */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1.5rem',
            marginTop: '2.5rem',
          }}
        >
          {/* Awards Column */}
          <div
            className="cv-reveal"
            style={{
              padding: '1.65rem',
              borderRadius: '20px',
              background: '#FFFFFF',
              border: '1px solid rgba(17,38,66,0.1)',
            }}
          >
            <div className="font-mono" style={{ fontSize: '0.74rem', color: '#B82026', display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '1rem' }}>
              <Award size={15} /> AWARDS & COMMENDATIONS
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
              {DESIGNER.awards.map((aw) => (
                <div key={aw.title} style={{ paddingBottom: '0.9rem', borderBottom: '1px dashed rgba(17,38,66,0.12)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '0.5rem' }}>
                    <strong style={{ fontSize: '0.96rem', color: '#112642' }}>{aw.title}</strong>
                    <span className="font-mono" style={{ fontSize: '0.75rem', color: '#B82026', flexShrink: 0 }}>{aw.year}</span>
                  </div>
                  <div style={{ fontSize: '0.84rem', fontWeight: 600, color: '#14539E', marginTop: '0.2rem' }}>{aw.subtitle}</div>
                  <p style={{ margin: '0.25rem 0 0', fontSize: '0.82rem', color: '#4B5D76', lineHeight: 1.5 }}>{aw.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Experience & Skills Column */}
          <div
            className="cv-reveal"
            style={{
              padding: '1.65rem',
              borderRadius: '20px',
              background: '#FFFFFF',
              border: '1px solid rgba(17,38,66,0.1)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '1.25rem',
            }}
          >
            <div>
              <div className="font-mono" style={{ fontSize: '0.74rem', color: '#B82026', display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '1rem' }}>
                <Briefcase size={15} /> EXPERIENCE & CRAFT PRACTICE
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {DESIGNER.experience.map((exp) => (
                  <div key={exp.role} style={{ paddingBottom: '0.85rem', borderBottom: '1px dashed rgba(17,38,66,0.12)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem' }}>
                      <strong style={{ fontSize: '0.94rem' }}>{exp.role}</strong>
                      <span className="font-mono" style={{ fontSize: '0.72rem', color: '#4B5D76' }}>{exp.period}</span>
                    </div>
                    <div style={{ fontSize: '0.82rem', color: '#14539E', fontWeight: 600, marginTop: '0.15rem' }}>{exp.place}</div>
                    <p style={{ margin: '0.25rem 0 0', fontSize: '0.82rem', color: '#4B5D76', lineHeight: 1.5 }}>{exp.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Design & Process Skills Chips */}
            <div>
              <div className="font-mono" style={{ fontSize: '0.72rem', color: '#4B5D76', marginBottom: '0.5rem' }}>
                CORE COMPETENCIES & LANGUAGES
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                {[...DESIGNER.skills.design, ...DESIGNER.skills.process].map((sk) => (
                  <span
                    key={sk}
                    style={{
                      fontSize: '0.75rem',
                      padding: '0.26rem 0.65rem',
                      borderRadius: '999px',
                      background: '#FAF6EE',
                      border: '1px solid rgba(17,38,66,0.12)',
                      fontWeight: 500,
                    }}
                  >
                    {sk}
                  </span>
                ))}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginTop: '0.9rem', fontSize: '0.8rem', color: '#4B5D76' }}>
                {DESIGNER.skills.languages.map((l) => (
                  <span key={l.lang}>
                    <strong style={{ color: '#112642' }}>{l.lang}</strong> ({l.level})
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Downloadable Document Strip */}
        <div
          className="cv-reveal"
          style={{
            marginTop: '1.75rem',
            padding: '1.25rem 1.5rem',
            borderRadius: '18px',
            background: '#EFE9DB',
            border: '1px solid rgba(17,38,66,0.12)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
            <img
              src={DESIGNER.portraits.cv}
              alt="Anurag Kumar"
              style={{ width: 54, height: 54, borderRadius: '50%', objectFit: 'cover', border: '2px solid #B82026' }}
            />
            <div>
              <strong style={{ fontSize: '1rem' }}>Full Archival Documents Ready for Review</strong>
              <div style={{ fontSize: '0.82rem', color: '#4B5D76' }}>
                One-page NIFT CV & complete 27-page Canva Textile Design portfolio PDF.
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.7rem' }}>
            <a
              href="/downloads/Anurag-Kumar-CV.pdf"
              download
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.7rem 1.2rem',
                borderRadius: '999px',
                background: '#112642',
                color: '#FAF6EE',
                textDecoration: 'none',
                fontSize: '0.84rem',
                fontWeight: 600,
              }}
            >
              <FileDown size={15} /> Download CV
            </a>
            <a
              href="/downloads/Anurag-Kumar-Portfolio.pdf"
              download
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.7rem 1.2rem',
                borderRadius: '999px',
                border: '1.5px solid #112642',
                color: '#112642',
                textDecoration: 'none',
                fontSize: '0.84rem',
                fontWeight: 600,
              }}
            >
              <FileDown size={15} /> Full Portfolio PDF
            </a>
            <a
              href="/downloads/Algorithmic-Taste-SAARC-2026.pdf"
              download="Algorithmic-Taste-SAARC-2026.pdf"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.7rem 1.2rem',
                borderRadius: '999px',
                background: '#B82026',
                color: '#FAF6EE',
                textDecoration: 'none',
                fontSize: '0.84rem',
                fontWeight: 600,
              }}
            >
              <FileDown size={15} /> 2026 SAARC Paper
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
