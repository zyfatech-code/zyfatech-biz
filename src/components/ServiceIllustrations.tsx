import {
  Compass,
  Globe,
  Headset,
  Network,
  Server,
  ShieldCheck,
  Smartphone,
  Workflow,
} from 'lucide-react';
import { ServiceIconKey } from '../data/services';

export function ServiceIcon({
  icon,
  className = 'h-5 w-5',
}: {
  icon: ServiceIconKey;
  className?: string;
}) {
  const props = { className, strokeWidth: 1.7 };
  switch (icon) {
    case 'headset':
      return <Headset {...props} />;
    case 'network':
      return <Network {...props} />;
    case 'server':
      return <Server {...props} />;
    case 'globe':
      return <Globe {...props} />;
    case 'smartphone':
      return <Smartphone {...props} />;
    case 'shield':
      return <ShieldCheck {...props} />;
    case 'workflow':
      return <Workflow {...props} />;
    case 'compass':
      return <Compass {...props} />;
  }
}

export function ServiceMiniIllustration({ icon }: { icon: ServiceIconKey }) {
  switch (icon) {
    case 'headset':
      return (
        <svg viewBox="0 0 180 72" fill="none" className="w-full h-[64px]" aria-hidden="true">
          <rect x="10" y="12" width="70" height="44" rx="6" className="stroke-slate-300 dark:stroke-slate-700 fill-[#F5F9FA] dark:fill-[#0B192C]" strokeWidth="1.2" />
          <line x1="28" y1="62" x2="62" y2="62" className="stroke-slate-300 dark:stroke-slate-600" strokeWidth="2" strokeLinecap="round" />
          <line x1="45" y1="56" x2="45" y2="62" className="stroke-slate-300 dark:stroke-slate-600" strokeWidth="2" />
          <rect x="20" y="22" width="32" height="4" rx="2" fill="#00BFA6" fillOpacity="0.65" />
          <rect x="20" y="32" width="48" height="3" rx="1.5" className="fill-slate-300 dark:fill-slate-700" />
          <rect x="20" y="40" width="36" height="3" rx="1.5" className="fill-slate-300 dark:fill-slate-700" />
          <path d="M84 34 H108" stroke="#00BFA6" strokeWidth="1.4" strokeDasharray="3 3" />
          <rect x="112" y="18" width="56" height="36" rx="5" className="stroke-slate-300 dark:stroke-slate-700 fill-white dark:fill-[#0B192C]" strokeWidth="1.2" />
          <path d="M126 18 V12 H154 V18" className="stroke-slate-300 dark:stroke-slate-600" strokeWidth="1.2" />
          <rect x="122" y="40" width="36" height="18" rx="2" className="fill-[#CCFBF1] dark:fill-[#006B62]/40" />
          <line x1="128" y1="48" x2="152" y2="48" stroke="#008F83" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'network':
      return (
        <svg viewBox="0 0 260 72" fill="none" className="w-full h-[64px]" aria-hidden="true">
          <g stroke="#00BFA6" strokeOpacity="0.55" strokeWidth="1.3">
            <path d="M130 22 L48 52" />
            <path d="M130 22 L102 52" />
            <path d="M130 22 L158 52" />
            <path d="M130 22 L212 52" />
          </g>
          <rect x="104" y="8" width="52" height="22" rx="5" className="fill-[#0B192C] dark:fill-[#132A45]" stroke="#00BFA6" strokeWidth="1.3" />
          <circle cx="115" cy="19" r="2.2" fill="#5EEAD4" />
          <circle cx="124" cy="19" r="2.2" fill="#00BFA6" />
          <line x1="133" y1="19" x2="147" y2="19" stroke="#5EEAD4" strokeWidth="1.6" strokeLinecap="round" />
          {[32, 86, 142, 196].map((x, idx) => (
            <g key={x}>
              <rect
                x={x}
                y="46"
                width="32"
                height="18"
                rx="4"
                className="stroke-slate-300 dark:stroke-slate-700 fill-[#F5F9FA] dark:fill-[#0B192C]"
                strokeWidth="1.2"
              />
              <circle cx={x + 16} cy="55" r="3" fill={idx === 1 || idx === 2 ? '#00BFA6' : '#64748B'} />
            </g>
          ))}
        </svg>
      );
    case 'server':
      return (
        <svg viewBox="0 0 260 72" fill="none" className="w-full h-[64px]" aria-hidden="true">
          {[10, 30, 50].map((y, idx) => (
            <g key={y}>
              <rect
                x="14"
                y={y}
                width="126"
                height="15"
                rx="3.5"
                className="fill-[#F5F9FA] dark:fill-[#0B192C] stroke-slate-300 dark:stroke-slate-700"
                strokeWidth="1.2"
              />
              <circle cx="25" cy={y + 7.5} r="2.2" fill={idx === 0 ? '#00BFA6' : '#5EEAD4'} />
              <line x1="36" y1={y + 7.5} x2="96" y2={y + 7.5} className="stroke-slate-300 dark:stroke-slate-600" strokeWidth="1.8" strokeLinecap="round" />
              <rect x="112" y={y + 5} width="18" height="5" rx="1.5" fill="#00BFA6" fillOpacity={idx === 1 ? 0.8 : 0.45} />
            </g>
          ))}
          <path d="M144 37 H176" stroke="#00BFA6" strokeWidth="1.4" strokeDasharray="3 3" />
          <path
            d="M196 52 H234 C242 52 248 46 248 38 C248 31 242 25 235 24 C231 16 222 12 213 14 C205 15 199 21 197 28 C188 29 182 35 182 42 C182 48 188 52 196 52 Z"
            className="fill-[#CCFBF1]/70 dark:fill-[#006B62]/30"
            stroke="#00BFA6"
            strokeWidth="1.3"
          />
        </svg>
      );
    case 'globe':
      return (
        <svg viewBox="0 0 180 72" fill="none" className="w-full h-[64px]" aria-hidden="true">
          <rect x="12" y="10" width="156" height="52" rx="6" className="fill-[#F5F9FA] dark:fill-[#0B192C] stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.2" />
          <line x1="12" y1="22" x2="168" y2="22" className="stroke-slate-200 dark:stroke-slate-800" strokeWidth="1.2" />
          <circle cx="22" cy="16" r="2" className="fill-slate-300 dark:fill-slate-600" />
          <circle cx="30" cy="16" r="2" className="fill-slate-300 dark:fill-slate-600" />
          <rect x="24" y="31" width="54" height="22" rx="3" className="fill-[#CCFBF1]/80 dark:fill-[#006B62]/35" />
          <rect x="86" y="31" width="70" height="8" rx="2" className="fill-slate-200 dark:fill-slate-700" />
          <rect x="86" y="44" width="46" height="8" rx="2" fill="#00BFA6" fillOpacity="0.65" />
        </svg>
      );
    case 'smartphone':
      return (
        <svg viewBox="0 0 180 72" fill="none" className="w-full h-[64px]" aria-hidden="true">
          <rect x="64" y="6" width="52" height="60" rx="8" className="fill-[#F5F9FA] dark:fill-[#0B192C] stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.3" />
          <line x1="82" y1="12" x2="98" y2="12" className="stroke-slate-300 dark:stroke-slate-600" strokeWidth="1.8" strokeLinecap="round" />
          <rect x="72" y="20" width="36" height="14" rx="3" fill="#00BFA6" fillOpacity="0.3" />
          <rect x="72" y="39" width="24" height="4" rx="1.5" className="fill-slate-300 dark:fill-slate-600" />
          <rect x="72" y="47" width="34" height="4" rx="1.5" className="fill-slate-200 dark:fill-slate-700" />
          <rect x="24" y="22" width="28" height="22" rx="4" className="stroke-slate-300 dark:stroke-slate-700 fill-white dark:fill-[#0B192C]" strokeWidth="1.2" />
          <path d="M52 33 H64" stroke="#00BFA6" strokeWidth="1.3" strokeDasharray="3 3" />
          <path d="M116 33 H128" stroke="#00BFA6" strokeWidth="1.3" strokeDasharray="3 3" />
          <rect x="128" y="22" width="28" height="22" rx="4" className="stroke-slate-300 dark:stroke-slate-700 fill-white dark:fill-[#0B192C]" strokeWidth="1.2" />
        </svg>
      );
    case 'shield':
      return (
        <svg viewBox="0 0 180 72" fill="none" className="w-full h-[64px]" aria-hidden="true">
          <path d="M30 36 H66" className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.4" strokeDasharray="3 3" />
          <path d="M114 36 H150" className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.4" strokeDasharray="3 3" />
          <path
            d="M90 10 L114 19 V36 C114 49 104 59 90 64 C76 59 66 49 66 36 V19 L90 10 Z"
            className="fill-[#CCFBF1]/70 dark:fill-[#006B62]/30"
            stroke="#00BFA6"
            strokeWidth="1.4"
          />
          <path d="M81 36 L87 42 L100 29" stroke="#008F83" className="dark:stroke-[#5EEAD4]" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'workflow':
      return (
        <svg viewBox="0 0 260 72" fill="none" className="w-full h-[64px]" aria-hidden="true">
          <rect x="14" y="18" width="52" height="36" rx="5" className="fill-[#F5F9FA] dark:fill-[#0B192C] stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.2" />
          <line x1="23" y1="30" x2="54" y2="30" className="stroke-slate-300 dark:stroke-slate-600" strokeWidth="2" strokeLinecap="round" />
          <line x1="23" y1="39" x2="46" y2="39" stroke="#00BFA6" strokeWidth="2" strokeLinecap="round" />
          <path d="M68 36 H102" stroke="#00BFA6" strokeWidth="1.5" strokeDasharray="3 3" />
          <rect x="104" y="14" width="54" height="44" rx="6" className="fill-[#CCFBF1]/70 dark:fill-[#006B62]/35" stroke="#00BFA6" strokeWidth="1.3" />
          <rect x="115" y="25" width="32" height="6" rx="2" fill="#008F83" fillOpacity="0.8" />
          <rect x="115" y="37" width="22" height="6" rx="2" fill="#00BFA6" />
          <path d="M160 36 H194" stroke="#00BFA6" strokeWidth="1.5" strokeDasharray="3 3" />
          <rect x="196" y="18" width="52" height="36" rx="5" className="fill-[#F5F9FA] dark:fill-[#0B192C] stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.2" />
          <path d="M210 36 L218 44 L234 28" stroke="#008F83" className="dark:stroke-[#5EEAD4]" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'compass':
      return (
        <svg viewBox="0 0 180 72" fill="none" className="w-full h-[64px]" aria-hidden="true">
          <line x1="22" y1="54" x2="158" y2="54" className="stroke-slate-200 dark:stroke-slate-800" strokeWidth="1.2" />
          <rect x="30" y="36" width="20" height="18" rx="3" className="fill-slate-200 dark:fill-slate-700" />
          <rect x="64" y="28" width="20" height="26" rx="3" className="fill-[#CCFBF1] dark:fill-[#006B62]/50" />
          <rect x="98" y="20" width="20" height="34" rx="3" fill="#00BFA6" fillOpacity="0.6" />
          <rect x="132" y="12" width="20" height="42" rx="3" fill="#008F83" />
        </svg>
      );
  }
}
