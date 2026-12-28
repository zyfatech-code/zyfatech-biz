interface ZdnLogoProps {
  variant?: 'light' | 'dark' | 'auto';
  className?: string;
}

export function ZdnLogo({ variant = 'auto', className = '' }: ZdnLogoProps) {
  const textColor =
    variant === 'light'
      ? 'text-white'
      : variant === 'dark'
        ? 'text-[#0F172A]'
        : 'text-[#0F172A] dark:text-white';

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none ${className}`}>
      <svg
        width="30"
        height="30"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="36" height="36" rx="8" fill="#0B192C" className="dark:fill-[#10263D]" />
        <rect
          x="0.75"
          y="0.75"
          width="34.5"
          height="34.5"
          rx="7.25"
          stroke="#00BFA6"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
        <path
          d="M8.5 10.5H23L13 25.5H27.5"
          stroke="#00BFA6"
          strokeWidth="3.2"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <path d="M23 10.5H27.5V15" stroke="#5EEAD4" strokeWidth="2.2" strokeLinecap="square" />
        <rect x="7.5" y="23.2" width="3.2" height="3.2" fill="#5EEAD4" />
      </svg>
      <span
        className={`font-heading text-[1.125rem] font-extrabold tracking-[-0.03em] leading-none ${textColor}`}
      >
        ZDN
      </span>
    </span>
  );
}
