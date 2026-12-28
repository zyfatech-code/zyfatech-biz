import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowRight, ChevronRight, Menu, Moon, Sun, X } from 'lucide-react';
import { primaryNavItems } from '../data/navigation';
import { useTheme } from '../lib/theme';
import { ZdnLogo } from './ZdnLogo';

interface NavbarProps {
  hasDarkHero?: boolean;
}

export function Navbar({ hasDarkHero = false }: NavbarProps) {
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const desktop = window.matchMedia('(min-width: 64rem)');
    const closeOnDesktop = () => {
      if (desktop.matches) setMobileOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    desktop.addEventListener('change', closeOnDesktop);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      desktop.removeEventListener('change', closeOnDesktop);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const overDarkTop = hasDarkHero && !scrolled && !mobileOpen;

  const headerClasses = overDarkTop
    ? 'bg-transparent border-b border-white/[0.06] text-white'
    : 'bg-white/95 dark:bg-[#071521]/95 backdrop-blur-md border-b border-[#E2E8F0] dark:border-slate-800/90 text-[#0F172A] dark:text-white shadow-[0_1px_16px_rgba(11,25,44,0.05)] dark:shadow-[0_1px_16px_rgba(0,0,0,0.32)]';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${headerClasses}`}
      onBlur={(event) => {
        if (mobileOpen && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
          setMobileOpen(false);
        }
      }}
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-3 lg:h-[72px] lg:gap-8">
          {/* Left: ZDN Monogram & Wordmark */}
          <Link
            to="/"
            className="inline-flex items-center whitespace-nowrap shrink-0 rounded-md"
            aria-label="Beranda Zyfatech Digital Nusantara"
            onClick={() => setMobileOpen(false)}
          >
            <ZdnLogo variant={overDarkTop ? 'light' : 'auto'} />
          </Link>

          {/* Center: Clean Typography Navigation */}
          <nav
            aria-label="Navigasi utama"
            className="hidden lg:flex items-center gap-7 xl:gap-8"
          >
            {primaryNavItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    overDarkTop
                      ? isActive
                        ? 'text-[#5EEAD4]'
                        : 'text-slate-200 hover:text-white'
                      : isActive
                        ? 'text-[#006B62] dark:text-[#5EEAD4]'
                        : 'text-[#334155] hover:text-[#0F172A] dark:text-slate-300 dark:hover:text-white'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 right-0 -bottom-[2px] h-[2px] rounded-full transition-transform duration-200 origin-left ${
                        isActive ? 'scale-x-100' : 'scale-x-0'
                      } ${overDarkTop ? 'bg-[#5EEAD4]' : 'bg-[#00BFA6]'}`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Right: Theme Toggle & CTA */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
              title={theme === 'dark' ? 'Mode Terang' : 'Mode Gelap'}
              className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border transition-colors duration-150 shrink-0 ${
                overDarkTop
                  ? 'border-white/20 text-slate-200 hover:border-white/45 hover:bg-white/10 hover:text-white'
                  : 'border-[#E2E8F0] text-[#334155] hover:border-[#00BFA6]/60 hover:bg-[#F5F9FA] hover:text-[#0F172A] dark:border-slate-700/90 dark:text-slate-300 dark:hover:border-[#00BFA6]/60 dark:hover:bg-slate-800/70 dark:hover:text-white'
              }`}
            >
              {theme === 'dark' ? (
                <Sun className="h-[17px] w-[17px]" strokeWidth={1.8} />
              ) : (
                <Moon className="h-[17px] w-[17px]" strokeWidth={1.8} />
              )}
            </button>
            <Link
              to="/kontak"
              className="inline-flex h-10 items-center justify-center rounded-lg bg-[#00BFA6] px-5 text-sm font-semibold text-[#071521] whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-[#5EEAD4] active:scale-[0.98]"
            >
              Konsultasi Gratis
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
              className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border transition-colors ${
                overDarkTop
                  ? 'border-white/20 text-white hover:bg-white/10'
                  : 'border-[#E2E8F0] text-[#0F172A] hover:bg-[#F5F9FA] dark:border-slate-700 dark:text-white dark:hover:bg-slate-800'
              }`}
            >
              {theme === 'dark' ? (
                <Sun className="h-[18px] w-[18px]" strokeWidth={1.8} />
              ) : (
                <Moon className="h-[18px] w-[18px]" strokeWidth={1.8} />
              )}
            </button>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              className={`inline-flex h-11 items-center justify-center gap-1.5 rounded-xl border px-2.5 text-sm font-bold transition-colors ${
                overDarkTop
                  ? 'border-white/20 text-white hover:bg-white/10'
                  : 'border-[#E2E8F0] text-[#0F172A] hover:bg-[#F5F9FA] dark:border-slate-700 dark:text-white dark:hover:bg-slate-800'
              }`}
            >
              {mobileOpen ? (
                <X className="h-5 w-5" strokeWidth={1.8} />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.8} />
              )}
              <span>{mobileOpen ? 'Tutup' : 'Menu'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          aria-hidden="true"
          onClick={() => {
            setMobileOpen(false);
            menuButtonRef.current?.focus();
          }}
          className="fixed inset-x-0 top-16 h-dvh bg-[#071521]/50 lg:hidden"
        />
      )}
      <div
        id="mobile-menu"
        hidden={!mobileOpen}
        className="absolute inset-x-3 top-full mt-1 max-h-[calc(100dvh-4.75rem)] overflow-y-auto overscroll-contain rounded-2xl border border-[#E2E8F0] bg-white p-3 shadow-xl dark:border-slate-700 dark:bg-[#0B192C] sm:inset-x-6 lg:hidden"
      >
        <nav aria-label="Navigasi seluler" className="flex flex-col gap-1">
          {primaryNavItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `flex min-h-12 items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-base font-semibold transition-colors ${
                  isActive
                    ? 'bg-[#CCFBF1]/60 text-[#006B62] dark:bg-[#006B62]/25 dark:text-[#5EEAD4]'
                    : 'text-[#334155] hover:bg-[#F5F9FA] hover:text-[#0F172A] dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white'
                }`
              }
            >
              {item.label}
              <ChevronRight aria-hidden="true" className="size-4 shrink-0 opacity-65" />
            </NavLink>
          ))}
        </nav>
        <div className="mt-3 border-t border-[#E2E8F0] pt-3 dark:border-slate-800">
          <Link
            to="/kontak"
            onClick={() => setMobileOpen(false)}
            className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#00BFA6] px-4 text-base font-bold text-[#071521] transition-colors hover:bg-[#5EEAD4]"
          >
            Konsultasi Gratis
            <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
          </Link>
        </div>
      </div>
    </header>
  );
}
