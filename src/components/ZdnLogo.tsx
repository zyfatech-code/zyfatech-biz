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
      <span className="zdn-logo-mark flex h-10 w-16 shrink-0 overflow-hidden rounded-lg bg-[#050913] ring-1 ring-inset ring-sky-400/25">
        <img
          src="/logo.png"
          alt=""
          width="1536"
          height="1024"
          decoding="async"
          className="zdn-logo-image size-full object-cover"
        />
      </span>
      <span
        className={`font-heading text-[1.125rem] font-extrabold tracking-[-0.03em] leading-none ${textColor}`}
      >
        ZDN
      </span>
    </span>
  );
}
