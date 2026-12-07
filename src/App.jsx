import { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AmbientStage from './components/AmbientStage';
import Navbar from './components/Navbar';
import HeroIntro from './components/HeroIntro';
import NeelMeenSection from './components/NeelMeenSection';
import DamuraSection from './components/DamuraSection';
import EnchantedSection from './components/EnchantedSection';
import RootsSection from './components/RootsSection';
import ResearchAndCVSection from './components/ResearchAndCVSection';
import ContactExit from './components/ContactExit';
import LightboxModal from './components/LightboxModal';

gsap.registerPlugin(ScrollTrigger);

const SECTIONS = [
  { id: 'hero', tone: '#FAF6EE', dark: false, label: '00 · Entrance' },
  { id: 'neel-meen', tone: '#0E2440', dark: true, label: '01 · Neel Meen' },
  { id: 'damura', tone: '#FFF6ED', dark: false, label: '02 · Damura' },
  { id: 'enchanted', tone: '#170B12', dark: true, label: '03 · Enchanted' },
  { id: 'roots', tone: '#3D0F15', dark: true, label: '04 · Roots' },
  { id: 'research', tone: '#FAF6EE', dark: false, label: '05 · Research & CV' },
  { id: 'contact', tone: '#0D1E36', dark: true, label: '06 · Atelier' },
];

export default function App() {
  const [activeSection, setActiveSection] = useState(SECTIONS[0]);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [visitedSections, setVisitedSections] = useState(() => new Set(['hero']));
  const [lightboxItem, setLightboxItem] = useState(null);

  useEffect(() => {
    const triggers = SECTIONS.map((sec) =>
      ScrollTrigger.create({
        trigger: `#${sec.id}`,
        start: 'top 46%',
        end: 'bottom 46%',
        onEnter: () => {
          setActiveSection(sec);
          setVisitedSections((prev) => new Set(prev).add(sec.id));
        },
        onEnterBack: () => {
          setActiveSection(sec);
          setVisitedSections((prev) => new Set(prev).add(sec.id));
        },
      })
    );

    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setScrollProgress(window.scrollY / docHeight);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      triggers.forEach((t) => t.kill());
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <>
      <AmbientStage
        activeSection={activeSection}
        scrollProgress={scrollProgress}
        isDarkSection={activeSection.dark}
      />

      <Navbar activeId={activeSection.id} isDarkSection={activeSection.dark} />

      <main>
        <HeroIntro />
        <NeelMeenSection onOpenLightbox={setLightboxItem} />
        <DamuraSection onOpenLightbox={setLightboxItem} />
        <EnchantedSection onOpenLightbox={setLightboxItem} />
        <RootsSection onOpenLightbox={setLightboxItem} />
        <ResearchAndCVSection />
      </main>

      <ContactExit visitedSections={visitedSections} />

      <LightboxModal item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </>
  );
}
