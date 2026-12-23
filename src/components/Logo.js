export default function Logo({ className = "h-8 w-8" }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="mf-logo-chrome" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".45" stopColor="#e7e7ea" />
          <stop offset="1" stopColor="#8c8c95" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill="#0a0a0a" />
      <rect x=".5" y=".5" width="63" height="63" rx="15.5" fill="none" stroke="#ffffff" strokeOpacity=".12" />
      <path d="M19 15h27v9H29v6h13v8.5H29V49H19z" fill="url(#mf-logo-chrome)" />
      <rect x="38" y="41" width="8" height="8" rx="1" fill="#c6ff00" />
    </svg>
  );
}
