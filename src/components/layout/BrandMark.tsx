type BrandMarkProps = {
  className?: string;
};

export default function BrandMark({ className = "" }: BrandMarkProps) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 40 40"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="brand-mark-gradient" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8B5CF6" />
          <stop offset="1" stopColor="#6D28D9" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="38" height="38" rx="12" fill="url(#brand-mark-gradient)" />
      <path
        d="M11 29V11h8.1c4.1 0 6.7 2.3 6.7 6s-2.6 6-6.7 6h-3.4v6H11Zm4.7-10h3.1c1.5 0 2.3-.7 2.3-2s-.8-2-2.3-2h-3.1v4Z"
        fill="#fff"
      />
      <path d="M28.8 11h-4.3v4.2h4.3v8.2c0 1.4-.7 2.1-2 2.1-.8 0-1.5-.2-2.2-.6l-1.5 3.6c1.1.7 2.5 1 4 1 4 0 6.4-2.2 6.4-6.2V11h-4.7Z" fill="#EDE9FE" />
    </svg>
  );
}
