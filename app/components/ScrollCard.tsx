type ScrollCardProps = {
  children: React.ReactNode;
  variant?: "hero" | "form";
};

const configs = {
  hero: {
    viewBox: "0 0 680 820",
    svgClass: "relative w-full drop-shadow-[0_20px_60px_rgba(0,0,0,0.8)]",
    contentClass:
      "absolute inset-0 flex flex-col items-center justify-center px-8 pt-6 pb-10 sm:px-16",
    maxWidth: "max-w-[680px]",
  },
  form: {
    viewBox: "0 0 680 1040",
    svgClass: "relative w-full drop-shadow-[0_20px_60px_rgba(0,0,0,0.8)]",
    contentClass:
      "absolute inset-x-0 top-[9%] bottom-[9%] flex flex-col px-8 py-4 sm:px-14 sm:py-6",
    maxWidth: "max-w-[720px]",
  },
} as const;

export default function ScrollCard({
  children,
  variant = "hero",
}: ScrollCardProps) {
  const config = configs[variant];
  const isForm = variant === "form";

  return (
    <div className={`relative mx-auto w-full ${config.maxWidth} px-4`}>
      <div className="absolute -inset-8 rounded-full bg-[radial-gradient(ellipse,rgba(139,0,0,0.35)_0%,transparent_70%)] blur-2xl" />

      <svg
        viewBox={config.viewBox}
        className={config.svgClass}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`parchment-${variant}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f5e6c8" />
            <stop offset="35%" stopColor="#e8d4a8" />
            <stop offset="70%" stopColor="#d4bc82" />
            <stop offset="100%" stopColor="#c4a66a" />
          </linearGradient>
          <linearGradient id={`rod-${variant}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#3d2010" />
            <stop offset="50%" stopColor="#2a1508" />
            <stop offset="100%" stopColor="#1a0d05" />
          </linearGradient>
          <linearGradient id={`rodHighlight-${variant}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8b6914" stopOpacity="0" />
            <stop offset="50%" stopColor="#d4af37" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#8b6914" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`goldBorder-${variant}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8b6914" />
            <stop offset="50%" stopColor="#f0d060" />
            <stop offset="100%" stopColor="#8b6914" />
          </linearGradient>
        </defs>

        {/* Top rod */}
        <rect x="30" y="40" width="620" height="28" rx="14" fill={`url(#rod-${variant})`} />
        <rect x="30" y="44" width="620" height="8" rx="4" fill={`url(#rodHighlight-${variant})`} opacity="0.5" />
        <ellipse cx="30" cy="54" rx="18" ry="22" fill={`url(#rod-${variant})`} />
        <ellipse cx="650" cy="54" rx="18" ry="22" fill={`url(#rod-${variant})`} />

        {/* Bottom rod */}
        <rect
          x="30"
          y={isForm ? 972 : 752}
          width="620"
          height="28"
          rx="14"
          fill={`url(#rod-${variant})`}
        />
        <rect
          x="30"
          y={isForm ? 976 : 756}
          width="620"
          height="8"
          rx="4"
          fill={`url(#rodHighlight-${variant})`}
          opacity="0.5"
        />
        <ellipse cx="30" cy={isForm ? 986 : 766} rx="18" ry="22" fill={`url(#rod-${variant})`} />
        <ellipse cx="650" cy={isForm ? 986 : 766} rx="18" ry="22" fill={`url(#rod-${variant})`} />

        {/* Parchment body */}
        <path
          d={
            isForm
              ? "M 48 68 Q 340 62 632 68 L 632 972 Q 340 978 48 972 Z"
              : "M 48 68 Q 340 62 632 68 L 632 752 Q 340 758 48 752 Z"
          }
          fill={`url(#parchment-${variant})`}
        />
        <path
          d={
            isForm
              ? "M 48 68 Q 340 62 632 68 L 632 972 Q 340 978 48 972 Z"
              : "M 48 68 Q 340 62 632 68 L 632 752 Q 340 758 48 752 Z"
          }
          fill="none"
          stroke="#a08050"
          strokeWidth="1"
          opacity="0.4"
        />

        {/* Inner border */}
        <rect
          x="72"
          y="100"
          width="536"
          height={isForm ? 840 : 620}
          rx="2"
          fill="none"
          stroke={`url(#goldBorder-${variant})`}
          strokeWidth="1.5"
          opacity="0.7"
        />
        <rect
          x="82"
          y="110"
          width="516"
          height={isForm ? 820 : 600}
          rx="1"
          fill="none"
          stroke="#8b6914"
          strokeWidth="0.5"
          opacity="0.4"
        />

        {/* Corner ornaments */}
        {(
          isForm
            ? [
                [82, 110],
                [598, 110],
                [82, 930],
                [598, 930],
              ]
            : [
                [82, 110],
                [598, 110],
                [82, 710],
                [598, 710],
              ]
        ).map(([cx, cy], i) => (
          <g key={i} transform={`translate(${cx}, ${cy})`}>
            <circle r="6" fill="none" stroke="#b8942e" strokeWidth="1" opacity="0.6" />
            <circle r="2" fill="#b8942e" opacity="0.5" />
          </g>
        ))}

        <line
          x1="340"
          y1="130"
          x2="340"
          y2={isForm ? 910 : 690}
          stroke="#8b6914"
          strokeWidth="0.5"
          opacity="0.15"
          strokeDasharray="4 8"
        />
      </svg>

      <div className={`${config.contentClass} overflow-y-auto`}>{children}</div>
    </div>
  );
}
