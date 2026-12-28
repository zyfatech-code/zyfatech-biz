import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-[#071521] py-14 sm:py-20 lg:py-28 border-t border-slate-800/80">
      {/* Fine Architectural Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-navy hero-grid-mask"
      />

      {/* Subtle Animated Tosca Network Topology */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 440"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
      >
        <g stroke="#00BFA6" strokeOpacity="0.16" strokeWidth="1.1">
          <path d="M-60 320 L220 320 L340 200 L640 200 L760 110 L1140 110 L1260 230 L1500 230" />
          <path d="M40 410 L360 410 L510 270 L890 270 L1060 340 L1460 340" />
          <path d="M180 60 L480 60 L580 160 L960 160 L1120 70 L1420 70" />
        </g>
        <g stroke="#5EEAD4" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.55">
          <path
            d="M-60 320 L220 320 L340 200 L640 200 L760 110 L1140 110 L1260 230 L1500 230"
            className="animate-dash-flow-slow"
          />
          <path
            d="M40 410 L360 410 L510 270 L890 270 L1060 340 L1460 340"
            className="animate-dash-flow-reverse"
          />
        </g>
        <g fill="#5EEAD4">
          <circle cx="340" cy="200" r="3" className="animate-pulse-soft" />
          <circle cx="760" cy="110" r="2.8" />
          <circle cx="1140" cy="110" r="3" className="animate-pulse-soft" />
          <circle cx="510" cy="270" r="2.6" />
          <circle cx="890" cy="270" r="2.6" />
          <circle cx="1260" cy="230" r="2.8" />
        </g>
      </svg>

      {/* Subtle Ambient Radial Tosca Illumination */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-[380px] w-[820px] rounded-full opacity-22 blur-3xl"
        style={{
          background: 'radial-gradient(circle, #00BFA6 0%, rgba(7, 21, 33, 0) 70%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-8 text-center">
        <p className="font-mono text-xs font-medium tracking-[0.16em] uppercase text-[#5EEAD4]">
          Konsultasi Awal Gratis
        </p>
        <h2 className="text-section mt-4 font-heading font-extrabold text-white max-w-2xl mx-auto">
          Siap Mengembangkan Teknologi Bisnis Anda?
        </h2>
        <p className="mt-5 text-base sm:text-lg text-slate-300 max-w-xl mx-auto leading-relaxed">
          Mulai dari konsultasi sederhana hingga implementasi infrastruktur dan aplikasi.
        </p>
        <div className="mt-6 flex flex-col sm:mt-10 sm:flex-row items-center justify-center gap-2.5 sm:gap-3.5">
          <Link
            to="/kontak"
            className="inline-flex h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#00BFA6] px-7 text-base font-semibold text-[#071521] whitespace-nowrap transition-all duration-150 hover:bg-[#5EEAD4] active:scale-[0.98]"
          >
            <span>Hubungi Kami</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/kontak?kebutuhan=penawaran"
            className="inline-flex h-12 w-full sm:w-auto items-center justify-center rounded-xl border border-white/25 bg-white/[0.04] px-7 text-base font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:border-[#5EEAD4]/60 hover:bg-white/10"
          >
            Minta Penawaran
          </Link>
        </div>
      </div>
    </section>
  );
}
