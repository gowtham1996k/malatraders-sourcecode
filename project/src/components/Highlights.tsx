import { CalendarDays, MapPin, Globe2 } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";

const HIGHLIGHTS = [
  {
    icon: CalendarDays,
    title: "Established in 2012",
    text: "Over a decade serving the circular knitting industry from Tiruppur.",
  },
  {
    icon: MapPin,
    title: "Based in Tiruppur, India",
    text: "Located in one of India's most active textile manufacturing regions.",
  },
  {
    icon: Globe2,
    title: "International Sourcing Network",
    text: "Import and export connections across key global textile markets.",
  },
];

export default function Highlights() {
  const ref = useReveal();

  return (
    <section className="relative z-10 bg-[#F7F8F6]" aria-label="Company highlights">
      <div className="container-wide px-5 sm:px-8 lg:px-16">
        <div
          ref={ref}
          className="-mt-14 grid grid-cols-1 gap-6 rounded-2xl border border-[#101D2C]/8 bg-white p-8 shadow-xl shadow-[#101D2C]/5 sm:grid-cols-3 sm:gap-8 lg:p-12"
        >
          {HIGHLIGHTS.map(({ icon: Icon, title, text }, i) => (
            <div key={title} className="reveal flex items-start gap-4" data-delay={i * 120}>
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#D97736]/10 text-[#D97736]">
                <Icon className="h-6 w-6" />
              </span>
              <div>
                <dt className="text-base font-bold text-[#101D2C]">{title}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-[#101D2C]/60">{text}</dd>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
