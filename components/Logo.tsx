export function LogoIcon({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <path
        d="M16 77 L34 23 L42 35"
        fill="none"
        stroke="#06663F"
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M58 35 L66 23 L84 77"
        fill="none"
        stroke="#0B7A4B"
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M50 52 L38 76 L62 76 Z"
        fill="#00C26F"
        stroke="#00C26F"
        strokeWidth="7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Logo({
  className = "",
  iconClassName = "h-8 w-8",
  wordmarkClassName = "text-[1.375rem]",
}: {
  className?: string;
  iconClassName?: string;
  wordmarkClassName?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <LogoIcon className={iconClassName} />
      <span
        className={`font-wordmark font-extrabold leading-none tracking-[-0.03em] text-foreground ${wordmarkClassName}`}
      >
        Majma
      </span>
    </span>
  );
}
