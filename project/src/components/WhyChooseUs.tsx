import { Globe2, Wrench, Handshake } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";

const STRENGTHS = [
  {
    number: "01",
    icon: Globe2,
    title: "International Sourcing",
    text: "Established import and export connections across key textile markets — helping customers reach machinery and components from trusted suppliers worldwide.",
  },
  {
    number: "02",
    icon: Wrench,
    title: "Machinery Expertise",
    text: "A product range covering different circular knitting applications — from plain jersey production to full computerized jacquard and specialty fabrics.",
  },
  {
    number: "03",
    icon: Handshake,
    title: "Long-term Relationships",
    text: "A service-minded approach focused on dependable support and lasting partnerships — we stay involved long after a machine is installed.",
  },
];

export default function WhyChooseUs() {
  const ref = useReveal();

  return (
    <section id="why" className="relative overflow-hidden bg-[#101D2C]" aria-label="Why choose Mala Traders">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-[0.13]"
        style={{ backgroundImage: 'url("https://picottex.com/wp-content/webpc-passthru.php?nocache=1&src=https%3A%2F%2Fpicottex.com%2Fwp-content%2Fuploads%2F2024%2F05%2FUntitled-design-18.png")' }}
        aria-hidden="true"
      />
      <div className="texture-grid absolute inset-0 opacity-40" aria-hidden="true" />
      <div className="section-pad relative z-10">
        <div ref={ref} className="container-wide">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow reveal">Why Mala Traders</p>
            <h2 className="reveal mt-4 text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl" data-delay="80">
              A Partner Who Understands
              <span className="text-[#D97736]"> Both Sides of the Machine.</span>
            </h2>
            <p className="reveal mt-5 text-lg leading-relaxed text-white/60" data-delay="160">
              We sit between international suppliers and local manufacturers — and we understand
              what each side needs.
            </p>
          </div>

          <div className="mt-14 grid gap-7 md:grid-cols-3">
            {STRENGTHS.map(({ number, icon: Icon, title, text }, i) => (
              <article
                key={number}
                className="reveal group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur transition-all duration-300 hover:-translate-y-2 hover:border-[#D97736]/50 hover:bg-white/[0.07]"
                data-delay={i * 120}
              >
                <span className="absolute -right-3 -top-5 text-[92px] font-extrabold leading-none text-white/[0.06] transition-colors duration-300 group-hover:text-[#D97736]/15" aria-hidden="true">
                  {number}
                </span>
                <span className="grid h-14 w-14 place-items-center rounded-xl bg-[#D97736]/15 text-[#D97736] transition-transform duration-300 group-hover:scale-110">
                  <Icon className="h-7 w-7" />
                </span>
                <h3 className="mt-6 text-xl font-bold text-white">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/60">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
