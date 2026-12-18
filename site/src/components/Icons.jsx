export function Logo({ onClick, className = '' }) {
  return (
    <a className={`logo ${className}`} href="#top" aria-label="ПАР — кофейная обжарка, на главную" onClick={onClick}>
      <span className="logo__mark" aria-hidden="true">
        <svg viewBox="0 0 40 40" fill="none">
          <rect width="40" height="40" rx="13" fill="#E4572E" />
          <path
            d="M11 19h15v5.2c0 4.6-3.2 7.8-7.5 7.8S11 28.8 11 24.2V19Z"
            fill="#FFF8EE"
          />
          <path
            d="M26 21h2.6c2 0 3.4 1.4 3.4 3.2 0 1.9-1.4 3.1-3.4 3.1H26"
            stroke="#FFF8EE"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M15.5 14.5c-1.6-2 1.6-3.2.2-5.5M20.5 14.5c-1.6-2 1.6-3.2.2-5.5M25 14.5c-1.6-2 1.6-3.2.2-5.5"
            stroke="#FFD9A0"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="logo__text">
        <span className="logo__name">ПАР</span>
        <span className="logo__sub">кофейная обжарка</span>
      </span>
    </a>
  );
}

export function ChevronDown({ className = '' }) {
  return (
    <svg className={className} width="10" height="7" viewBox="0 0 10 7" fill="none" aria-hidden="true">
      <path d="M1 1.2l4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ChevronLeft({ className = '' }) {
  return (
    <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M15 4l-8 8 8 8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ChevronRight({ className = '' }) {
  return (
    <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M9 4l8 8-8 8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function PlusIcon({ className = '' }) {
  return (
    <svg className={className} width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M8 1.5v13M1.5 8h13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function ArrowRightIcon({ className = '' }) {
  return (
    <svg className={className} width="18" height="14" viewBox="0 0 18 14" fill="none" aria-hidden="true">
      <path d="M1 7h15M10.5 1.5L16 7l-5.5 5.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function PhoneIcon({ className = '' }) {
  return (
    <svg className={className} width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6.6 3.5c.5-.5 1.3-.4 1.7.2l2 3c.4.6.3 1.4-.2 1.9L8.7 9.9c1 2 2.5 3.5 4.5 4.5l1.3-1.4c.5-.5 1.3-.6 1.9-.2l3 2c.6.4.7 1.2.2 1.7l-1.7 1.7c-.6.6-1.5.9-2.4.7-6-1.2-10.6-5.8-11.8-11.8-.2-.9.1-1.8.7-2.4l1.2-1.2z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function MailIcon({ className = '' }) {
  return (
    <svg className={className} width="19" height="15" viewBox="0 0 20 16" fill="none" aria-hidden="true">
      <rect x="1" y="1" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M1.8 2.2l8.2 6.3 8.2-6.3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function PinIcon({ className = '' }) {
  return (
    <svg className={className} width="16" height="18" viewBox="0 0 16 18" fill="none" aria-hidden="true">
      <path
        d="M8 17s6-5.2 6-10A6 6 0 002 7c0 4.8 6 10 6 10z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="8" cy="7" r="2.2" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function ClockIcon({ className = '' }) {
  return (
    <svg className={className} width="17" height="17" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <circle cx="9" cy="9" r="7.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M9 4.8V9l2.8 1.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function BurgerIcon() {
  return (
    <svg width="24" height="18" viewBox="0 0 24 18" fill="none" aria-hidden="true">
      <path d="M1 2h22M1 9h22M1 16h15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function CloseIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M3 3l14 14M17 3L3 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function SpinnerIcon({ className = '' }) {
  return (
    <svg className={className} width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2.4" strokeOpacity="0.3" />
      <path d="M21 12a9 9 0 00-9-9" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export function StarIcon({ filled = true, className = '' }) {
  return (
    <svg className={className} width="17" height="17" viewBox="0 0 20 20" aria-hidden="true">
      <path
        d="M10 1.8l2.5 5.1 5.7.8-4.1 4 1 5.7L10 14.7l-5.1 2.7 1-5.7-4.1-4 5.7-.8L10 1.8z"
        fill={filled ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function FacebookIcon() {
  return (
    <svg width="9" height="16" viewBox="0 0 9 16" fill="currentColor" aria-hidden="true">
      <path d="M5.7 16V8.7h2.4l.4-2.8H5.7V4.1c0-.8.2-1.4 1.4-1.4h1.5V.2C8.3.1 7.5 0 6.5 0 4.4 0 3 1.3 3 3.7v2.2H.6v2.8H3V16h2.7z" />
    </svg>
  );
}

export function VkIcon() {
  return (
    <svg width="18" height="11" viewBox="0 0 18 11" fill="currentColor" aria-hidden="true">
      <path d="M9.6 10.9c-5.8 0-9.1-4-9.2-10.6h2.9c.1 4.9 2.2 6.9 3.9 7.3V.3h2.7v4.2c1.7-.2 3.4-2 4-4.2h2.7c-.5 2.7-2.4 4.5-3.7 5.3 1.3.7 3.5 2.3 4.3 5.3h-3c-.6-2-2.2-3.6-4.3-3.8v3.8H9.6z" />
    </svg>
  );
}

export function TelegramIcon() {
  return (
    <svg width="16" height="14" viewBox="0 0 16 14" fill="currentColor" aria-hidden="true">
      <path d="M15.9.6L13.5 13c-.2.8-.7 1-1.4.6l-3.8-2.8-1.8 1.8c-.2.2-.4.4-.8.4l.3-4 7-6.4c.3-.3-.1-.5-.5-.2L4.9 7.4.8 6.1c-.9-.3-.9-.9.2-1.3L14.6.2c.7-.3 1.4.2 1.3.4z" />
    </svg>
  );
}

export function YoutubeIcon() {
  return (
    <svg width="17" height="13" viewBox="0 0 17 13" fill="currentColor" aria-hidden="true">
      <path d="M16.6 2.1A2.1 2.1 0 0015.1.6C13.8.2 8.5.2 8.5.2S3.2.2 1.9.6A2.1 2.1 0 00.4 2.1 22 22 0 000 6.5a22 22 0 00.4 4.4 2.1 2.1 0 001.5 1.5c1.3.4 6.6.4 6.6.4s5.3 0 6.6-.4a2.1 2.1 0 001.5-1.5 22 22 0 00.4-4.4 22 22 0 00-.4-4.4zM6.8 9.3V3.7l4.4 2.8-4.4 2.8z" />
    </svg>
  );
}

export function RecaptchaLogo() {
  return (
    <svg width="34" height="34" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path
        d="M24 4a20 20 0 00-14.1 5.9L6 6v13h13l-5.2-5.2A13.5 13.5 0 0124 10.5c5.6 0 10.4 3.4 12.5 8.3l5.7-2.4A20 20 0 0024 4z"
        fill="#1c3aa9"
      />
      <path d="M44 24a20 20 0 00-1.8-8.4L36.5 18A13.5 13.5 0 0124 37.5V44a20 20 0 0020-20z" fill="#4285f4" />
      <path d="M4 24a20 20 0 001.8 8.4l5.7-2.4A13.5 13.5 0 0124 10.5V4A20 20 0 004 24z" fill="#ababab" />
      <path
        d="M24 44a20 20 0 0014.1-5.9L42 42V29H29l5.2 5.2A13.5 13.5 0 0124 37.5V44z"
        fill="#1c3aa9"
      />
    </svg>
  );
}

const FEATURE_PATHS = {
  bean: (
    <>
      <ellipse cx="24" cy="24" rx="13" ry="17" transform="rotate(38 24 24)" stroke="currentColor" strokeWidth="2.2" />
      <path d="M17 31c5-2 8-6 10-11 1-2 3-4 5-5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </>
  ),
  flame: (
    <>
      <path
        d="M25 6c1 7-7 10-7 17a9 9 0 0018 0c0-4-2-7-5-10-1 3-2 5-4 6 1-5-1-9-2-13z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path d="M24 36c-2-2-4-4-4-6a4 4 0 018 0c0 2-2 4-4 6z" fill="currentColor" opacity=".35" />
    </>
  ),
  calendar: (
    <>
      <rect x="7" y="10" width="34" height="31" rx="5" stroke="currentColor" strokeWidth="2.2" />
      <path d="M7 19h34M16 6v8M32 6v8" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M16 27h5M27 27h5M16 33h5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </>
  ),
  truck: (
    <>
      <path d="M5 12h25v20H5zM30 19h7l6 7v6H30" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
      <circle cx="14" cy="34" r="4" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="35" cy="34" r="4" stroke="currentColor" strokeWidth="2.2" />
    </>
  ),
  repeat: (
    <>
      <path d="M9 18a9 9 0 019-9h17" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M30 4l5 5-5 5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M39 30a9 9 0 01-9 9H13" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M18 44l-5-5 5-5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M20 24h8M24 20v8" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </>
  ),
  graduation: (
    <>
      <path d="M4 19L24 10l20 9-20 9L4 19z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M12 23v9c0 4 24 4 24 0v-9" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M40 21v11" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </>
  ),
  cup: (
    <>
      <path d="M9 17h26v10c0 8-5 13-13 13S9 35 9 27V17z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M35 20h4c4 0 6 2 6 6s-2 6-6 6h-4" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M17 12c-2-3 2-4 0-7M25 12c-2-3 2-4 0-7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </>
  ),
  leaf: (
    <>
      <path d="M39 8C22 8 10 16 10 29c0 5 4 9 9 9 13 0 20-13 20-30z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M9 41c7-11 15-18 25-24" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </>
  ),
  filter: (
    <>
      <path d="M8 12h32L27 27v12l-6 3V27L8 12z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M15 17h18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </>
  ),
  milk: (
    <>
      <path d="M11 15h18l4 11-4 14H11L7 26l4-11z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M7 26h26" stroke="currentColor" strokeWidth="2.2" />
      <path d="M33 28c6-1 8 4 4 8-2 2-4 2-5 0" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="20" cy="33" r="4" stroke="currentColor" strokeWidth="2" />
    </>
  ),
};

export function FeatureIcon({ name, className = '' }) {
  return (
    <svg className={className} width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      {FEATURE_PATHS[name] || FEATURE_PATHS.bean}
    </svg>
  );
}
