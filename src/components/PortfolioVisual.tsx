import { useState } from 'react';
import { Check, FileSpreadsheet, FileText, Monitor, Printer, ScanLine, Server } from 'lucide-react';
import { PortfolioVisualType } from '../data/portfolio';

interface PortfolioVisualProps {
  visual: PortfolioVisualType;
  title: string;
  aspectClass?: string;
}

export function PortfolioVisual({
  visual,
  title,
  aspectClass = 'aspect-[16/10]',
}: PortfolioVisualProps) {
  const [imgError, setImgError] = useState(false);

  if (visual.kind === 'image' && !imgError) {
    return (
      <div className={`relative w-full ${aspectClass} overflow-hidden bg-[#0B192C]`}>
        <img
          src={visual.src}
          alt={visual.alt}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071521]/45 via-transparent to-transparent transition-opacity duration-300 group-hover:opacity-80"
        />
      </div>
    );
  }

  if (visual.kind === 'demo-ocr-mobile') {
    return (
      <div
        className={`relative w-full ${aspectClass} overflow-hidden bg-[#071521] p-6 sm:p-8 flex items-center justify-center`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-grid-navy hero-grid-mask"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 -right-10 h-56 w-56 rounded-full blur-3xl opacity-25"
          style={{ background: 'radial-gradient(circle, #00BFA6 0%, transparent 70%)' }}
        />

        <div className="relative z-10 flex w-full max-w-[440px] items-center gap-4 sm:gap-5 transition-transform duration-500 ease-out group-hover:-translate-y-1">
          {/* Handwritten Note Sample */}
          <div className="w-[44%] rounded-xl border border-slate-700/80 bg-[#0D2136] p-4 shadow-2xl">
            <div className="flex items-center justify-between mb-3">
              <ScanLine className="h-4 w-4 text-[#5EEAD4]" />
              <span className="font-mono text-[10px] text-slate-400">PINDAI</span>
            </div>
            <div className="space-y-2">
              <div className="h-2 w-4/5 rounded-sm bg-slate-500/50" />
              <div className="h-2 w-full rounded-sm bg-slate-500/35" />
              <div className="h-2 w-3/4 rounded-sm bg-slate-500/50" />
              <div className="h-2 w-5/6 rounded-sm bg-slate-500/30" />
              <div className="my-2.5 h-[1.5px] w-full bg-[#00BFA6]" />
              <div className="h-2 w-3/5 rounded-sm bg-[#00BFA6]/35" />
            </div>
            <p className="mt-3 font-mono text-[10px] text-slate-400">Sampel Catatan</p>
          </div>

          {/* Connector */}
          <div className="hidden sm:flex shrink-0 flex-col items-center gap-1" aria-hidden="true">
            <span className="h-px w-5 bg-[#00BFA6]/70" />
          </div>

          {/* Extracted Table Preview */}
          <div className="flex-1 rounded-xl border border-[#00BFA6]/40 bg-[#091827] p-4 shadow-2xl">
            <div className="mb-3 flex items-center justify-between">
              <span className="font-mono text-[10px] font-medium text-[#5EEAD4]">
                Ekstraksi Sintetis
              </span>
              <span className="font-mono text-[10px] text-slate-400">DEMO</span>
            </div>
            <div className="space-y-2 text-[11px] text-slate-300">
              <div className="flex items-center justify-between border-b border-slate-800 pb-1.5">
                <span>Baris 01</span>
                <span className="font-mono text-slate-400 tabular-nums">12 unit</span>
              </div>
              <div className="flex items-center justify-between border-b border-slate-800 pb-1.5">
                <span>Baris 02</span>
                <span className="font-mono text-slate-400 tabular-nums">04 unit</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Baris 03</span>
                <span className="font-mono text-slate-400 tabular-nums">08 unit</span>
              </div>
            </div>
            <div className="mt-3.5 flex items-center gap-3 border-t border-slate-800 pt-2.5 text-[10px] font-mono text-slate-300">
              <span className="inline-flex items-center gap-1">
                <FileText className="h-3.5 w-3.5 text-[#5EEAD4]" />
                PDF
              </span>
              <span className="text-slate-600">·</span>
              <span className="inline-flex items-center gap-1">
                <FileSpreadsheet className="h-3.5 w-3.5 text-[#00BFA6]" />
                XLSX
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (visual.kind === 'demo-monitoring') {
    return (
      <div
        className={`relative w-full ${aspectClass} overflow-hidden bg-[#071521] p-6 sm:p-8 flex items-center justify-center`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-grid-navy hero-grid-mask"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 left-1/3 h-48 w-64 rounded-full blur-3xl opacity-25"
          style={{ background: 'radial-gradient(circle, #00BFA6 0%, transparent 72%)' }}
        />

        <div className="relative z-10 w-full max-w-[460px] rounded-2xl border border-slate-700/75 bg-[#0B1E33] p-5 shadow-2xl transition-transform duration-500 ease-out group-hover:-translate-y-1">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
            <span className="font-heading text-xs font-semibold text-white">
              Antarmuka Pemantauan (Data Sintetis)
            </span>
            <span className="font-mono text-[10px] text-[#5EEAD4]">DEMO</span>
          </div>

          <div className="grid grid-cols-3 gap-2.5 mb-4">
            {[
              { label: 'Node Uji A', value: 'Aktif' },
              { label: 'Beban CPU', value: '28%' },
              { label: 'Memori', value: '44%' },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-lg bg-[#071521] px-3 py-2.5 border border-slate-800/90"
              >
                <p className="text-[10px] text-slate-400">{item.label}</p>
                <p className="font-mono text-sm font-semibold text-white tabular-nums mt-0.5">
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          {/* Crisp Telemetry Style Vector Bars */}
          <div className="rounded-lg bg-[#071521] border border-slate-800/90 p-3.5">
            <div className="flex items-end justify-between gap-2 h-16">
              {[28, 42, 36, 58, 48, 72, 54, 40, 66, 50, 62, 46, 56, 38].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t-[2px] transition-opacity duration-200"
                  style={{
                    height: `${h}%`,
                    backgroundColor: i === 5 || i === 8 ? '#00BFA6' : 'rgba(94, 234, 212, 0.28)',
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (visual.kind === 'demo-it-support') {
    return (
      <div
        className={`relative w-full ${aspectClass} overflow-hidden bg-[#0E2238] p-6 sm:p-8 flex items-center justify-center`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-grid-navy hero-grid-mask"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-12 left-10 h-52 w-52 rounded-full blur-3xl opacity-22"
          style={{ background: 'radial-gradient(circle, #5EEAD4 0%, transparent 70%)' }}
        />

        <div className="relative z-10 w-full max-w-[420px] rounded-2xl border border-slate-700/75 bg-[#091827] p-5 shadow-2xl transition-transform duration-500 ease-out group-hover:-translate-y-1">
          <div className="flex items-center justify-between mb-4 border-b border-slate-800 pb-3">
            <div className="inline-flex items-center gap-2.5 text-xs font-semibold text-white">
              <Monitor className="h-4 w-4 text-[#5EEAD4]" />
              <span>Standar Checklist Pemeliharaan</span>
            </div>
            <Printer className="h-4 w-4 text-slate-400" />
          </div>
          <ul className="space-y-2.5 text-xs text-slate-300">
            {[
              'Pemeriksaan sistem operasi & pembaruan driver',
              'Pengaturan & uji sharing printer jaringan lokal',
              'Konfigurasi perangkat scanner multi-pengguna',
              'Penyusunan catatan preventive maintenance',
            ].map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 border-b border-slate-800/80 pb-2 last:border-0 last:pb-0"
              >
                <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded bg-[#00BFA6]/20">
                  <Check className="h-2.5 w-2.5 text-[#5EEAD4]" strokeWidth={2.5} />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full ${aspectClass} overflow-hidden bg-[#0B192C] bg-grid-navy p-6 flex flex-col items-center justify-center text-center`}
    >
      <Server className="h-8 w-8 text-[#00BFA6] mb-3" strokeWidth={1.6} />
      <p className="font-heading text-sm font-semibold text-white max-w-[220px]">{title}</p>
    </div>
  );
}
