import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import { ScrollProgressRail } from './components/ArchitecturalMotion';
import { AtelierCursor } from './components/AtelierCursor';
import { ChapterDirectoryBand } from './components/ChapterDirectoryBand';
import { ClosingMonolith } from './components/ClosingMonolith';
import { ConsultationDrawer } from './components/ConsultationDrawer';
import { HeroStage } from './components/HeroStage';
import { PageTransition } from './components/PageTransition';
import { RoomStackShowcase } from './components/RoomStackShowcase';
import { SpatialCraftShowcase } from './components/SpatialCraftShowcase';
import { SplitApertureCompare } from './components/SplitApertureCompare';
import { TopBar } from './components/TopBar';
import { PROJECTS } from './data/studioData';
import { JournalPage } from './pages/JournalPage';
import { MaterialsPage } from './pages/MaterialsPage';
import { ProjectMonographPage } from './pages/ProjectMonographPage';
import { SpacesPage } from './pages/SpacesPage';
import { StudioPage } from './pages/StudioPage';
import {
  getRouteTitle,
  parseRouteHash,
  routeToHash,
  type PageRoute,
} from './utils/router';
import type { ProjectItem } from './utils/studioLogic';

export default function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const transitionTimerRef = useRef<number[]>([]);
  const [route, setRoute] = useState<PageRoute>(() =>
    parseRouteHash(window.location.hash)
  );
  const [transitionVisible, setTransitionVisible] = useState(false);
  const [transitionLabel, setTransitionLabel] = useState('SØLV');
  const [inquiryOpen, setInquiryOpen] = useState<boolean>(false);
  const [spatialModalOpen, setSpatialModalOpen] = useState<boolean>(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (inquiryOpen || transitionVisible || spatialModalOpen) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [inquiryOpen, transitionVisible, spatialModalOpen]);

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseRouteHash(window.location.hash));
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo(0, 0);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    return () => {
      transitionTimerRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const clearTransitionTimers = () => {
    transitionTimerRef.current.forEach((id) => window.clearTimeout(id));
    transitionTimerRef.current = [];
  };

  const handleNavigate = useCallback((nextRoute: PageRoute) => {
    const nextHash = routeToHash(nextRoute);
    const projectMatch =
      nextRoute.page === 'project'
        ? PROJECTS.find((p) => p.id === nextRoute.projectId)
        : undefined;
    const label = getRouteTitle(nextRoute, projectMatch?.title);

    // Same-page quick scroll to top
    if (window.location.hash === nextHash || (nextRoute.page === 'home' && !window.location.hash)) {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { duration: 1.0 });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    clearTransitionTimers();
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      window.location.hash = nextHash;
      setRoute(nextRoute);
      window.scrollTo(0, 0);
      return;
    }

    setTransitionLabel(label);
    setTransitionVisible(true);

    const swapTimer = window.setTimeout(() => {
      window.location.hash = nextHash;
      setRoute(nextRoute);
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo(0, 0);
      }
    }, 340);

    const hideTimer = window.setTimeout(() => {
      setTransitionVisible(false);
    }, 640);

    transitionTimerRef.current = [swapTimer, hideTimer];
  }, []);

  useEffect(() => {
    const projectMatch =
      route.page === 'project'
        ? PROJECTS.find((p) => p.id === route.projectId)
        : undefined;
    const label = getRouteTitle(route, projectMatch?.title);
    document.title =
      route.page === 'home'
        ? 'SØLV — Architectural Interior Design Studio'
        : `${label} — SØLV`;
  }, [route]);

  const handleSelectHomeProject = useCallback(
    (project: ProjectItem) => {
      handleNavigate({ page: 'project', projectId: project.id });
    },
    [handleNavigate]
  );

  const handleExploreWorks = useCallback(() => {
    const target = document.getElementById('spaces');
    if (target) {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, { offset: 0, duration: 1.1 });
      } else {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else {
      handleNavigate({ page: 'spaces' });
    }
  }, [handleNavigate]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="atelier-grain min-h-screen bg-[#090A0B] text-[#F7F7F5]">
        <AtelierCursor />
        <ScrollProgressRail />
        <TopBar
          currentRoute={route}
          onNavigate={handleNavigate}
          onOpenInquiry={() => setInquiryOpen(true)}
        />

        <main>
          {route.page === 'home' && (
            <>
              <HeroStage onExploreWorks={handleExploreWorks} />
              <RoomStackShowcase onSelectProject={handleSelectHomeProject} />
              <SplitApertureCompare />
              <SpatialCraftShowcase />
              <ChapterDirectoryBand onNavigate={handleNavigate} />
              <ClosingMonolith
                onOpenInquiry={() => setInquiryOpen(true)}
                onNavigate={handleNavigate}
                nextPage={{
                  route: { page: 'spaces' },
                  kicker: 'Enter the Archive',
                  label: 'All Selected Spaces',
                }}
              />
            </>
          )}

          {route.page === 'spaces' && (
            <SpacesPage
              onNavigate={handleNavigate}
              onOpenInquiry={() => setInquiryOpen(true)}
            />
          )}

          {route.page === 'project' && (
            <ProjectMonographPage
              projectId={route.projectId}
              onNavigate={handleNavigate}
              onOpenInquiry={() => setInquiryOpen(true)}
              onModalOpenChange={setSpatialModalOpen}
            />
          )}

          {route.page === 'materials' && (
            <MaterialsPage
              onNavigate={handleNavigate}
              onOpenInquiry={() => setInquiryOpen(true)}
            />
          )}

          {route.page === 'studio' && (
            <StudioPage
              onNavigate={handleNavigate}
              onOpenInquiry={() => setInquiryOpen(true)}
            />
          )}

          {route.page === 'journal' && (
            <JournalPage
              onNavigate={handleNavigate}
              onOpenInquiry={() => setInquiryOpen(true)}
            />
          )}
        </main>

        <PageTransition visible={transitionVisible} label={transitionLabel} />

        <ConsultationDrawer
          open={inquiryOpen}
          onClose={() => setInquiryOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
