import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import type { PageRoute } from '../utils/router';
import { ARCHITECTURAL_EASE } from './ArchitecturalMotion';

interface TopBarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  onOpenInquiry: () => void;
}

const NAV_ITEMS: { route: PageRoute; label: string }[] = [
  { route: { page: 'spaces' }, label: 'Spaces' },
  { route: { page: 'materials' }, label: 'Materials' },
  { route: { page: 'studio' }, label: 'Studio' },
  { route: { page: 'journal' }, label: 'Journal' },
];

export function TopBar({ currentRoute, onNavigate, onOpenInquiry }: TopBarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (route: PageRoute) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  const isNavActive = (itemRoute: PageRoute) => {
    if (itemRoute.page === 'spaces') {
      return currentRoute.page === 'spaces' || currentRoute.page === 'project';
    }
    return currentRoute.page === itemRoute.page;
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          scrolled
            ? 'border-b border-white/[0.07] bg-[#090A0B]/82 backdrop-blur-md'
            : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between gap-8 px-6 md:px-14">
          {/* Zone 1: Ultra-short minimal wordmark */}
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick({ page: 'home' });
            }}
            className="font-serif text-2xl font-medium tracking-[0.14em] text-[#F7F7F5] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9FC2BA]"
          >
            SØLV
          </a>

          {/* Zone 2: 4 clean single-line multi-page links */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
            {NAV_ITEMS.map((item) => {
              const active = isNavActive(item.route);
              return (
                <a
                  key={item.label}
                  href={`#/${item.route.page}`}
                  aria-current={active ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.route);
                  }}
                  className={`group relative py-1 text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9FC2BA] ${
                    active ? 'text-[#9FC2BA]' : 'text-[#E4E4DF] hover:text-[#F7F7F5]'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute bottom-0 left-0 h-px w-full origin-left bg-[#9FC2BA] transition-transform duration-300 ease-out ${
                      active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action + mobile menu trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenInquiry}
              className="hidden sm:inline-flex items-center justify-center rounded-sm border border-white/35 bg-black/25 px-5 py-2 text-xs font-semibold tracking-wide text-[#F7F7F5] backdrop-blur-md transition-colors duration-200 hover:border-[#9FC2BA] hover:bg-[#1B3B36] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9FC2BA]"
            >
              Inquire
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center text-[#F7F7F5] md:hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9FC2BA]"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#090A0B] px-6 py-6 text-[#F7F7F5] md:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <span className="font-serif text-2xl font-medium tracking-[0.14em]">
                SØLV
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center text-[#F7F7F5] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex flex-col gap-6 py-10">
              <motion.a
                href="#/"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: ARCHITECTURAL_EASE }}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick({ page: 'home' });
                }}
                className="font-serif text-4xl font-normal tracking-tight text-[#F7F7F5] hover:text-[#9FC2BA]"
              >
                Home
              </motion.a>
              {NAV_ITEMS.map((item, idx) => (
                <motion.a
                  key={item.label}
                  href={`#/${item.route.page}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.05 * (idx + 1),
                    duration: 0.4,
                    ease: ARCHITECTURAL_EASE,
                  }}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.route);
                  }}
                  className={`font-serif text-4xl font-normal tracking-tight transition-colors ${
                    isNavActive(item.route)
                      ? 'italic text-[#9FC2BA]'
                      : 'text-[#F7F7F5] hover:text-[#9FC2BA]'
                  }`}
                >
                  {item.label}
                </motion.a>
              ))}
            </nav>

            <div className="border-t border-white/10 pt-6">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenInquiry();
                }}
                className="w-full rounded-sm bg-[#1B3B36] px-6 py-3.5 text-sm font-semibold text-[#F7F7F5] cursor-pointer"
              >
                Inquire
              </button>
              <p className="mt-4 text-xs text-[#9C9D97]">Copenhagen · Kyoto</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
