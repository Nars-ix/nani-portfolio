import { lazy, Suspense, useEffect, useState } from 'react';
import Lenis from 'lenis';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MarqueeBand } from './components/MarqueeBand';
import { FolderArchiveSection } from './components/FolderArchiveSection';
import { MotionShowcaseSection } from './components/MotionShowcaseSection';
import { LogosShowcaseSection } from './components/LogosShowcaseSection';
import { CaseStudiesProofSection } from './components/CaseStudiesProofSection';
import { AboutSection } from './components/AboutSection';
import { ExpertiseSection } from './components/ExpertiseSection';
import { ContactFooter } from './components/ContactFooter';
import { ProjectModal } from './components/ProjectModal';
import { usePortfolioData } from './hooks/usePortfolioData';
import type { ProjectFolder } from './types/portfolio';

const AdminDashboard = lazy(() =>
  import('./components/AdminDashboard').then((m) => ({ default: m.AdminDashboard }))
);

export function App() {
  const { projects, logos, refresh } = usePortfolioData();
  const [selectedProject, setSelectedProject] = useState<ProjectFolder | null>(null);
  const [isAdmin, setIsAdmin] = useState<boolean>(
    () => window.location.hash === '#admin' || window.location.pathname === '/admin'
  );

  useEffect(() => {
    const onRouteChange = () => {
      setIsAdmin(window.location.hash === '#admin' || window.location.pathname === '/admin');
    };
    window.addEventListener('hashchange', onRouteChange);
    window.addEventListener('popstate', onRouteChange);
    return () => {
      window.removeEventListener('hashchange', onRouteChange);
      window.removeEventListener('popstate', onRouteChange);
    };
  }, []);

  useEffect(() => {
    if (isAdmin) return;
    // Skip heavy smooth-scroll hijacking on touch/mobile devices for native 60fps scrolling
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (isTouch) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [isAdmin]);

  if (isAdmin) {
    return (
      <Suspense
        fallback={
          <div className="flex min-h-screen items-center justify-center bg-[#080808] font-mono text-xs uppercase tracking-widest text-white/60">
            Chargement Studio Admin...
          </div>
        }
      >
        <AdminDashboard
          projects={projects}
          logos={logos}
          onRefresh={refresh}
          onClose={() => {
            window.history.replaceState(null, '', '/');
            setIsAdmin(false);
          }}
        />
      </Suspense>
    );
  }

  const motionProjects = projects.filter((p) => p.category === 'motion');
  const showLogos = logos.length >= 2;

  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-[#080808] text-[#F5F5F5]">
      <Navbar showLogos={showLogos} />

      <main>
        <HeroSection />
        <MarqueeBand />
        <FolderArchiveSection
          projects={projects}
          onOpenProject={setSelectedProject}
        />
        <MotionShowcaseSection
          motionProjects={motionProjects}
          onOpenProject={setSelectedProject}
        />
        <LogosShowcaseSection logos={logos} />
        <CaseStudiesProofSection logos={logos} />
        <AboutSection />
        <ExpertiseSection />
      </main>

      <ContactFooter />

      <ProjectModal
        key={selectedProject?.id ?? 'closed'}
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}

export default App;
