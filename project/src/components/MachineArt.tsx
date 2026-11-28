import type { ArtKind } from "@/data/products";

type Palette = {
  body: string;
  bodyDark: string;
  accent: string;
  fabric: string;
};

const PALETTES: Record<ArtKind, Palette> = {
  fleece: { body: "#334F68", bodyDark: "#22364A", accent: "#D97736", fabric: "#8FA3B5" },
  jersey: { body: "#2E4A64", bodyDark: "#1F3346", accent: "#D97736", fabric: "#7E95AB" },
  "jersey-open": { body: "#3A5470", bodyDark: "#26394E", accent: "#D97736", fabric: "#93A8BC" },
  "double-open": { body: "#2C425C", bodyDark: "#1D2F41", accent: "#D97736", fabric: "#748CA3" },
  jacquard: { body: "#31496A", bodyDark: "#20304A", accent: "#D97736", fabric: "#6E88A4" },
  "jacquard-double": { body: "#29405C", bodyDark: "#1B2C40", accent: "#D97736", fabric: "#68809B" },
  supreme: { body: "#374E6A", bodyDark: "#243648", accent: "#D97736", fabric: "#8AA0B5" },
  unt: { body: "#30475F", bodyDark: "#20334A", accent: "#D97736", fabric: "#7A91A8" },
  spares: { body: "#2E4258", bodyDark: "#1E2E3F", accent: "#D97736", fabric: "#8499AE" },
};

export default function MachineArt({ kind, className }: { kind: ArtKind; className?: string }) {
  const p = PALETTES[kind];
  const uid = `ma-${kind}`;

  return (
    <svg
      viewBox="0 0 480 360"
      className={className}
      role="img"
      aria-label="Illustrative rendering of a circular knitting machine"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#182634" />
          <stop offset="100%" stopColor="#0D1621" />
        </linearGradient>
        <linearGradient id={`${uid}-body`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={p.body} />
          <stop offset="100%" stopColor={p.bodyDark} />
        </linearGradient>
        <linearGradient id={`${uid}-fabric`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={p.fabric} />
          <stop offset="100%" stopColor="#4C6076" />
        </linearGradient>
        <pattern id={`${uid}-mesh`} width="10" height="10" patternUnits="userSpaceOnUse">
          <path d="M0 10 L10 0" stroke="rgba(255,255,255,0.22)" strokeWidth="1.1" fill="none" />
        </pattern>
        <pattern id={`${uid}-grid`} width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="8" cy="8" r="1.2" fill="rgba(255,255,255,0.09)" />
        </pattern>
      </defs>

      {/* backdrop */}
      <rect width="480" height="360" fill={`url(#${uid}-bg)`} />
      <rect width="480" height="360" fill={`url(#${uid}-grid)`} />
      <circle cx="420" cy="48" r="110" fill="rgba(217,119,54,0.08)" />
      <circle cx="40" cy="330" r="90" fill="rgba(255,255,255,0.04)" />

      {/* yarn creel threads feeding the machine */}
      {kind !== "spares" && (
        <g stroke={p.accent} strokeWidth="1.6" opacity="0.65">
          <path d="M18 84 C 90 92, 130 96, 176 118" fill="none" />
          <path d="M18 120 C 90 122, 130 122, 172 132" fill="none" />
          <path d="M18 156 C 90 150, 130 144, 168 146" fill="none" />
        </g>
      )}
      {kind !== "spares" && (
        <g fill={p.accent}>
          <circle cx="18" cy="84" r="4.5" />
          <circle cx="18" cy="120" r="4.5" />
          <circle cx="18" cy="156" r="4.5" />
        </g>
      )}

      {kind === "spares" ? (
        /* Spare parts: cylinders, needles, sinkers on a palette */
        <g>
          <ellipse cx="240" cy="292" rx="168" ry="18" fill="rgba(0,0,0,0.35)" />
          {/* large cylinder */}
          <g>
            <rect x="70" y="182" width="104" height="96" rx="10" fill={`url(#${uid}-body)`} />
            <ellipse cx="122" cy="182" rx="52" ry="16" fill={p.body} stroke="rgba(255,255,255,0.35)" strokeWidth="2" />
            <ellipse cx="122" cy="182" rx="34" ry="10" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" />
            {Array.from({ length: 9 }).map((_, i) => (
              <line key={i} x1={78 + i * 11} y1="200" x2={78 + i * 11} y2="268" stroke="rgba(255,255,255,0.18)" strokeWidth="2" />
            ))}
          </g>
          {/* needle bar */}
          <g>
            <rect x="196" y="236" width="140" height="40" rx="8" fill={`url(#${uid}-body)`} />
            {Array.from({ length: 11 }).map((_, i) => (
              <line key={i} x1={204 + i * 12.5} y1="244" x2={204 + i * 12.5} y2="268" stroke={p.accent} strokeWidth="2.4" strokeLinecap="round" />
            ))}
          </g>
          {/* sinkers */}
          <g fill={p.fabric}>
            {[356, 376, 396].map((x, i) => (
              <path key={i} d={`M${x} 244 q10 -22 20 0 q-4 26 -10 30 q-6 -4 -10 -30z`} />
            ))}
          </g>
          {/* small cam piece */}
          <ellipse cx="266" cy="200" rx="40" ry="22" fill={p.bodyDark} stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
          <ellipse cx="266" cy="196" rx="40" ry="22" fill={p.body} stroke="rgba(255,255,255,0.35)" strokeWidth="2" />
          <circle cx="266" cy="196" r="7" fill="none" stroke={p.accent} strokeWidth="3" />
        </g>
      ) : (
        /* Circular knitting machine */
        <g>
          {/* floor shadow */}
          <ellipse cx="250" cy="308" rx="170" ry="20" fill="rgba(0,0,0,0.35)" />

          {/* machine base column */}
          <rect x="212" y="216" width="64" height="86" rx="8" fill={`url(#${uid}-body)`} />
          <rect x="196" y="292" width="96" height="14" rx="7" fill={p.bodyDark} />

          {/* main round knitting head */}
          <g>
            <ellipse cx="244" cy="212" rx="96" ry="26" fill={p.bodyDark} />
            <rect x="148" y="130" width="192" height="82" fill={`url(#${uid}-body)`} />
            <ellipse cx="244" cy="212" rx="96" ry="26" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="2.5" />
            <ellipse cx="244" cy="130" rx="96" ry="26" fill={p.body} stroke="rgba(255,255,255,0.4)" strokeWidth="2.5" />
            <ellipse cx="244" cy="130" rx="66" ry="17" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="1.6" />
            <ellipse cx="244" cy="130" rx="38" ry="10" fill="#0E1B28" />
            {/* needle bar around the top rim */}
            {Array.from({ length: 26 }).map((_, i) => {
              const x = 152 + i * 7.4;
              return <line key={i} x1={x} y1={130 - Math.sqrt(Math.max(0, 1 - ((x - 244) / 96) ** 2)) * 26 + 4} x2={x} y2={150} stroke={p.accent} strokeWidth="1.7" opacity="0.9" />;
            })}
          </g>

          {/* control panel */}
          <g>
            <rect x="330" y="176" width="76" height="88" rx="10" fill={`url(#${uid}-body)`} stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" />
            <rect x="340" y="188" width="56" height="34" rx="5" fill="#0E1B28" />
            {["#3DD68C", p.accent, "#4C8DD6"].map((c, i) => (
              <circle key={c} cx={352 + i * 17} cy="205" r="4" fill={c} />
            ))}
            {Array.from({ length: 3 }).map((_, i) => (
              <rect key={i} x="340" y={230 + i * 11} width={56 - i * 12} height="5" rx="2.5" fill="rgba(255,255,255,0.3)" />
            ))}
          </g>

          {/* fabric take-up: knit fabric emerging from the head */}
          <g>
            <path d="M120 216 C 112 250, 116 268, 124 286 L 204 286 C 196 262, 198 240, 204 222 Z" fill={`url(#${uid}-fabric)`} />
            <path d="M120 216 C 112 250, 116 268, 124 286 L 204 286 C 196 262, 198 240, 204 222 Z" fill={`url(#${uid}-mesh)`} opacity="0.5" />
            {/* rolled fabric at the bottom */}
            <rect x="112" y="278" width="102" height="26" rx="13" fill={p.fabric} stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" />
            {kind.endsWith("open") && (
              /* open width variant: spread flat fabric */
              <path d="M96 296 L 340 296 L 356 316 L 84 316 Z" fill={`url(#${uid}-fabric)`} opacity="0.85" />
            )}
          </g>

          {/* jacquard variants: pattern screen on the head */}
          {kind.startsWith("jacquard") && (
            <g>
              <rect x="188" y="158" width="112" height="44" rx="6" fill="#0E1B28" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />
              {Array.from({ length: 6 }).map((_, r) =>
                Array.from({ length: 10 }).map((_, c) => (
                  <rect
                    key={`${r}-${c}`}
                    x={194 + c * 10.6}
                    y={163 + r * 6.6}
                    width="6.5"
                    height="4.6"
                    rx="1"
                    fill={(r + c) % 3 === 0 ? p.accent : (r + c) % 3 === 1 ? p.fabric : "rgba(255,255,255,0.25)"}
                  />
                ))
              )}
            </g>
          )}

          {/* fleece variant: pile loops on the fabric */}
          {kind === "fleece" && (
            <g stroke={p.fabric} strokeWidth="2.2" fill="none" opacity="0.9">
              {Array.from({ length: 6 }).map((_, i) => (
                <path key={i} d={`M${130 + i * 12} 262 q6 -16 12 0`} />
              ))}
            </g>
          )}

          {/* fly-knit yarns above the head */}
          <g stroke={p.accent} strokeWidth="1.4" opacity="0.5" fill="none">
            <path d="M244 104 L 244 118" />
            <path d="M212 108 L 220 122" />
            <path d="M276 108 L 268 122" />
          </g>
        </g>
      )}

      {/* subtle sheen */}
      <rect width="480" height="360" fill="url(#none)" />
      <path d="M0 0 H480 V90 C 320 130, 160 60, 0 110 Z" fill="rgba(255,255,255,0.04)" />
    </svg>
  );
}
