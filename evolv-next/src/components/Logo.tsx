export function LogoMark({ size = 32 }: { size?: number }) {
  return (
    <svg
      className="logo__mark"
      width={size}
      height={size}
      viewBox="0 0 100 100"
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M70.7 25.3 L95 50 L70.7 74.7 A35 35 0 1 1 70.7 25.3 Z M29 31 V69 H63 V61 H38 V54 H60 V46 H38 V39 H63 V31 Z"
      />
    </svg>
  );
}
