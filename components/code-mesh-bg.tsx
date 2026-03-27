export function CodeMeshBg({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 800 600"
      fill="none"
      aria-hidden
    >
      <defs>
        <linearGradient id="cmg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6366F1" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#6366F1" stopOpacity="0.05" />
        </linearGradient>
      </defs>
      <rect width="800" height="600" fill="url(#cmg)" opacity="0.15" />
      <g stroke="#6366F1" strokeWidth="0.6" strokeOpacity="0.25">
        <path d="M40 80h180l40 40H760M40 200h220l-30 40H760M40 320h160l50 50H760M40 440h200l-40 60H760" />
        <path d="M60 100l24 14-24 14M120 100l24 14-24 14M200 340l-18 10v-20l18 10M320 460l18-10v20l-18-10" />
      </g>
      <g fill="#6366F1" fillOpacity="0.12" fontFamily="monospace" fontSize="11">
        <text x="48" y="140">{`{`}</text>
        <text x="48" y="160">{`  "ui": "tailwind"`}</text>
        <text x="48" y="180">{`}`}</text>
        <text x="520" y="120">{`<Card />`}</text>
        <text x="520" y="260">{`useTheme()`}</text>
        <text x="480" y="400">{`export const tokens`}</text>
      </g>
      <rect
        x="380"
        y="240"
        width="200"
        height="120"
        rx="8"
        stroke="#6366F1"
        strokeOpacity="0.2"
        fill="#0B0E14"
        fillOpacity="0.6"
      />
      <rect x="396" y="256" width="88" height="8" rx="2" fill="#6366F1" fillOpacity="0.25" />
      <rect x="396" y="272" width="168" height="6" rx="2" fill="#fff" fillOpacity="0.08" />
      <rect x="396" y="286" width="140" height="6" rx="2" fill="#fff" fillOpacity="0.06" />
      <rect x="396" y="308" width="72" height="24" rx="4" fill="#6366F1" fillOpacity="0.35" />
    </svg>
  );
}
