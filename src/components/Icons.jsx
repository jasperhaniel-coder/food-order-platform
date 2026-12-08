const paths = {
  arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
  arrowUp: <><path d="M7 17 17 7" /><path d="M7 7h10v10" /></>,
  bag: <><path d="M5 8h14l1 13H4L5 8Z" /><path d="M9 9V6a3 3 0 0 1 6 0v3" /></>,
  search: <><circle cx="10.8" cy="10.8" r="6.7" /><path d="m16 16 4.5 4.5" /></>,
  menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
  close: <><path d="m6 6 12 12M18 6 6 18" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 2" /></>,
  leaf: <><path d="M20 4c-8 0-14 3.2-14 9a6 6 0 0 0 6 6c5.8 0 8-7 8-15Z" /><path d="M4 21c2.5-4.4 6.3-7.9 11-10" /></>,
  star: <path d="m12 3 2.8 5.8 6.4.9-4.6 4.5 1.1 6.3-5.7-3-5.7 3 1.1-6.3-4.6-4.5 6.4-.9L12 3Z" fill="currentColor" stroke="none" />,
  plus: <><path d="M12 5v14M5 12h14" /></>,
  minus: <path d="M5 12h14" />,
  check: <path d="m5 12 4 4L19 6" />,
  play: <path d="m9 6 10 6-10 6V6Z" fill="currentColor" stroke="none" />,
  chevronLeft: <path d="m15 18-6-6 6-6" />,
  chevronRight: <path d="m9 18 6-6-6-6" />,
  eye: <><path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6-10-6-10-6Z" /><circle cx="12" cy="12" r="2.5" /></>,
  eyeOff: <><path d="m3 3 18 18" /><path d="M10.6 6.1A11.4 11.4 0 0 1 12 6c6.4 0 10 6 10 6a17.5 17.5 0 0 1-3.2 3.8M6.3 6.8C3.5 8.7 2 12 2 12s3.6 6 10 6c1 0 2-.2 2.9-.5" /><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" /></>,
  google: <><path d="M20 12.2c0-.7-.1-1.4-.2-2H12v3.8h4.5a3.9 3.9 0 0 1-1.7 2.6v2.2h2.8c1.6-1.5 2.4-3.8 2.4-6.6Z" fill="#4285F4" stroke="none" /><path d="M12 20.4c2.3 0 4.3-.8 5.7-2.1l-2.8-2.2c-.8.5-1.7.8-2.9.8-2.2 0-4.1-1.5-4.8-3.5H4.3v2.3a8.6 8.6 0 0 0 7.7 4.7Z" fill="#34A853" stroke="none" /><path d="M7.2 13.4a5.2 5.2 0 0 1 0-3.3V7.8H4.3a8.6 8.6 0 0 0 0 7.9l2.9-2.3Z" fill="#FBBC05" stroke="none" /><path d="M12 6.6c1.3 0 2.5.4 3.4 1.3L18 5.3A8.5 8.5 0 0 0 12 2.9a8.6 8.6 0 0 0-7.7 4.8l2.9 2.3c.7-2 2.6-3.4 4.8-3.4Z" fill="#EA4335" stroke="none" /></>,
  facebook: <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V8c0-.9.3-1.5 1.6-1.5h1.6V3.7c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2h-2.8V13H10v8h3.5Z" fill="currentColor" stroke="none" />,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></>,
};

export function Icon({ name, size = 20, className = '', strokeWidth = 1.8 }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {paths[name] || paths.arrow}
    </svg>
  );
}
