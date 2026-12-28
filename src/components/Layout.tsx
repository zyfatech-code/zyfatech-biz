import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Footer } from './Footer';
import { Navbar } from './Navbar';

interface LayoutProps {
  children: React.ReactNode;
  hasDarkHero?: boolean;
}

export function Layout({ children, hasDarkHero = false }: LayoutProps) {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#334155] dark:bg-[#071521] dark:text-slate-300">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-[#00BFA6] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#071521]"
      >
        Lewati ke konten utama
      </a>
      <Navbar hasDarkHero={hasDarkHero} />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
}
