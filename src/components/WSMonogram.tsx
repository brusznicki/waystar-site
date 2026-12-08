interface WSMonogramProps {
  size?: number;
  color?: string;
}

export function WSMonogram({ size = 32, color = 'currentColor' }: WSMonogramProps) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} xmlns="http://www.w3.org/2000/svg" aria-label="Waystar Services" aria-hidden={false} data-testid="ws-monogram">
      <g fill="none" stroke={color} strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter">
        <path d="M10 18 L18 46 L26 28 L34 46 L42 18" />
        <path d="M50 22 C50 18, 46 16, 42 16 C38 16, 34 18, 34 22 C34 26, 38 28, 42 30 C46 32, 50 34, 50 38 C50 42, 46 44, 42 44 C38 44, 34 42, 34 38" />
      </g>
    </svg>
  );
}
