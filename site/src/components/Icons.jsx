export function ChevronDown({ className = '' }) {
  return (
    <svg
      className={className}
      width="9"
      height="6"
      viewBox="0 0 9 6"
      fill="none"
      aria-hidden="true"
    >
      <path d="M1 1l3.5 3.5L8 1" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

export function ChevronLeft({ className = '' }) {
  return (
    <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M15 4l-8 8 8 8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ChevronRight({ className = '' }) {
  return (
    <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M9 4l8 8-8 8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CheckIcon({ className = '' }) {
  return (
    <svg className={className} width="14" height="12" viewBox="0 0 14 12" fill="none" aria-hidden="true">
      <path d="M1 6.2l3.7 3.8L13 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function PhoneIcon({ className = '' }) {
  return (
    <svg className={className} width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6.6 3.5c.5-.5 1.3-.4 1.7.2l2 3c.4.6.3 1.4-.2 1.9L8.7 9.9c1 2 2.5 3.5 4.5 4.5l1.3-1.4c.5-.5 1.3-.6 1.9-.2l3 2c.6.4.7 1.2.2 1.7l-1.7 1.7c-.6.6-1.5.9-2.4.7-6-1.2-10.6-5.8-11.8-11.8-.2-.9.1-1.8.7-2.4l1.2-1.2z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function MailIcon({ className = '' }) {
  return (
    <svg className={className} width="19" height="15" viewBox="0 0 20 16" fill="none" aria-hidden="true">
      <rect x="1" y="1" width="18" height="14" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M1.8 2.2l8.2 6.3 8.2-6.3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function BurgerIcon() {
  return (
    <svg width="24" height="18" viewBox="0 0 24 18" fill="none" aria-hidden="true">
      <path d="M1 2h22M1 9h22M1 16h22" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

export function CloseIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M3 3l14 14M17 3L3 17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function LockIcon() {
  return (
    <svg width="15" height="17" viewBox="0 0 15 17" fill="none" aria-hidden="true">
      <rect x="1.5" y="7" width="12" height="8.5" rx="1.2" stroke="currentColor" strokeWidth="1.4" />
      <path d="M4.2 7V5a3.3 3.3 0 016.6 0v2" stroke="currentColor" strokeWidth="1.4" />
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
      <path
        d="M44 24a20 20 0 00-1.8-8.4L36.5 18A13.5 13.5 0 0124 37.5V44a20 20 0 0020-20z"
        fill="#4285f4"
      />
      <path
        d="M4 24a20 20 0 001.8 8.4l5.7-2.4A13.5 13.5 0 0124 10.5V4A20 20 0 004 24z"
        fill="#ababab"
      />
      <path
        d="M24 44a20 20 0 0014.1-5.9L42 42V29H29l5.2 5.2A13.5 13.5 0 0124 37.5V44z"
        fill="#1c3aa9"
      />
    </svg>
  );
}
