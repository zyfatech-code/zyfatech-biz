import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Moon, Sun, X } from 'lucide-react';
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
    if (!mobileOpen) {
      document.body.style.overflow = '';
      return;
    }
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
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
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-8">
        <div className="flex h-[72px] items-center justify-between gap-8">
          {/* Left: ZDN Monogram & Wordmark */}
          <Link
            to="/"
            className="inline-flex items-center whitespace-nowrap shrink-0 rounded-md"
            aria-label="Beranda Zyfatech Digital Nusantara"
          >
            <ZdnLogo variant={overDarkTop ? 'light' : 'auto'} />
          </Link>

          {/* Center: Clean Typography Navigation */}
          <nav
            aria-label="Navigasi utama"
            className="hidden md:flex items-center gap-7 lg:gap-8"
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
          <div className="hidden md:flex items-center gap-3 shrink-0">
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
          <div className="flex md:hidden items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
              className={`inline-flex h-11 w-11 items-center justify-center rounded-lg border transition-colors ${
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
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              className={`inline-flex h-11 w-11 items-center justify-center rounded-lg border transition-colors ${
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
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="md:hidden border-t border-[#E2E8F0] bg-white px-5 pb-6 pt-4 shadow-xl dark:border-slate-800 dark:bg-[#071521]"
        >
          <nav aria-label="Navigasi seluler" className="flex flex-col gap-1">
            {primaryNavItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `rounded-lg px-3.5 py-3.5 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#CCFBF1]/60 text-[#006B62] dark:bg-[#006B62]/25 dark:text-[#5EEAD4]'
                      : 'text-[#334155] hover:bg-[#F5F9FA] hover:text-[#0F172A] dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="mt-4 border-t border-[#E2E8F0] pt-4 dark:border-slate-800">
            <Link
              to="/kontak"
              className="flex h-12 w-full items-center justify-center rounded-lg bg-[#00BFA6] px-5 text-sm font-semibold text-[#071521] transition-colors hover:bg-[#5EEAD4]"
            >
              Konsultasi Gratis
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
