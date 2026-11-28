import { MapPin, Building2, ArrowUpRight } from "lucide-react";
import { MARKETS, BASE } from "@/data/geo";
import { useReveal } from "@/hooks/useReveal";

// Hub-and-spoke layout: Tiruppur at the centre, markets arranged around it.
const HUB = { x: 450, y: 265 };

function layout(): { name: string; x: number; y: number; note: string }[] {
  const n = MARKETS.length;
  return MARKETS.map((m, i) => {
    const angle = (-Math.PI / 2) + (i * 2 * Math.PI) / n;
    return {
      ...m,
      x: 450 + 330 * Math.cos(angle),
      y: 235 + 175 * Math.sin(angle),
    };
  });
}

export default function GlobalPresence() {
  const ref = useReveal();
  const nodes = layout();

  return (
    <section id="global" className="section-pad bg-[#F7F8F6]" aria-label="Global presence">
      <div ref={ref} className="container-wide">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow reveal">Global Presence</p>
          <h2 className="reveal mt-4 text-4xl font-extrabold leading-[1.1] tracking-tight text-[#101D2C] sm:text-5xl" data-delay="80">
            Local Understanding.
            <br />
            International Perspective.
          </h2>
          <p className="reveal mt-5 text-lg leading-relaxed text-[#101D2C]/60" data-delay="160">
            From our base in Tiruppur, we trade with established textile markets across Asia,
            Europe, Africa and the Americas — connecting suppliers and manufacturers across borders.
          </p>
        </div>

        {/* Network map */}
        <div className="reveal relative mx-auto mt-14 max-w-5xl overflow-hidden rounded-2xl border border-[#101D2C]/8 bg-[#101D2C] shadow-xl shadow-[#101D2C]/10" data-delay="200">
          <div className="texture-grid absolute inset-0 opacity-40" aria-hidden="true" />
          <svg viewBox="0 0 900 530" className="relative block h-auto w-full" role="img" aria-label="Network diagram showing Mala Traders' Tiruppur base connected to seven international markets">
            <defs>
              <radialGradient id="gp-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#D97736" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#D97736" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* faint latitude arcs for a globe feel */}
            <g fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5">
              <ellipse cx="450" cy="265" rx="420" ry="150" />
              <ellipse cx="450" cy="265" rx="420" ry="230" />
              <ellipse cx="450" cy="265" rx="330" ry="235" />
              <ellipse cx="450" cy="265" rx="210" ry="235" />
              <line x1="30" y1="265" x2="870" y2="265" />
            </g>

            <circle cx="450" cy="265" r="190" fill="url(#gp-glow)" />

            {/* connection curves */}
            {nodes.map((m) => {
              const mx = (HUB.x + m.x) / 2;
              const my = (HUB.y + m.y) / 2 - 34;
              return (
                <path
                  key={`line-${m.name}`}
                  d={`M ${HUB.x} ${HUB.y} Q ${mx} ${my} ${m.x} ${m.y}`}
                  fill="none"
                  stroke="#D97736"
                  strokeWidth="1.6"
                  strokeDasharray="5 7"
                  className="gp-flow"
                  opacity="0.55"
                />
              );
            })}

            {/* market nodes */}
            {nodes.map((m) => (
              <g key={m.name} className="gp-node">
                <circle cx={m.x} cy={m.y} r="26" fill="#192735" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" />
                <circle cx={m.x} cy={m.y} r="7" fill="#7E95AB" />
                <text x={m.x} y={m.y + 48} textAnchor="middle" className="fill-white/85" fontSize="15" fontWeight="600" fontFamily="inherit">
                  {m.name}
                </text>
              </g>
            ))}

            {/* Tiruppur hub */}
            <g>
              <circle cx={HUB.x} cy={HUB.y} r="40" fill="#D97736" opacity="0.18">
                <animate attributeName="r" values="34;46;34" dur="3s" repeatCount="indefinite" />
              </circle>
              <circle cx={HUB.x} cy={HUB.y} r="28" fill="#D97736" />
              <g transform={`translate(${HUB.x - 11}, ${HUB.y - 11})`} fill="#fff">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
              </g>
              <text x={HUB.x} y={HUB.y + 66} textAnchor="middle" fill="#fff" fontSize="16" fontWeight="800" fontFamily="inherit">
                Tiruppur, India
              </text>
              <text x={HUB.x} y={HUB.y + 86} textAnchor="middle" fill="rgba(255,255,255,0.55)" fontSize="12" fontWeight="600" fontFamily="inherit">
                Company Base
              </text>
            </g>
          </svg>
        </div>

        {/* Market cards */}
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          <div className="reveal col-span-2 flex items-center gap-4 rounded-xl border border-[#D97736]/40 bg-[#D97736]/10 p-5 sm:col-span-3 lg:col-span-4" data-delay="0">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-[#D97736] text-white">
              <Building2 className="h-5 w-5" />
            </span>
            <div>
              <p className="text-base font-bold text-[#101D2C]">{BASE.name} — Headquarters</p>
              <p className="text-sm text-[#101D2C]/60">Our offices, sourcing coordination and support operations are based in Tiruppur, Tamil Nadu.</p>
            </div>
          </div>
          {MARKETS.map((m, i) => (
            <div
              key={m.name}
              className="reveal group rounded-xl border border-[#101D2C]/8 bg-white p-5 transition-all duration-200 hover:-translate-y-1 hover:border-[#D97736]/50 hover:shadow-md"
              data-delay={(i % 4) * 80}
            >
              <div className="flex items-center justify-between">
                <MapPin className="h-5 w-5 text-[#D97736]" />
                <ArrowUpRight className="h-4 w-4 text-[#101D2C]/25 transition-colors group-hover:text-[#D97736]" />
              </div>
              <p className="mt-3 text-base font-bold text-[#101D2C]">{m.name}</p>
              <p className="mt-0.5 text-xs leading-relaxed text-[#101D2C]/55">{m.note}</p>
            </div>
          ))}
        </div>

        <p className="reveal mt-6 text-center text-xs text-[#101D2C]/45">
          Markets shown represent our trading relationships. Mala Traders operates from Tiruppur, India.
        </p>
      </div>
    </section>
  );
}
