import { ArrowRight } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";

export default function About() {
  const ref = useReveal();

  return (
    <section id="about" className="section-pad bg-[#F7F8F6]" aria-label="About Mala Traders">
      <div ref={ref} className="container-wide grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        {/* Left: company introduction */}
        <div>
          <p className="eyebrow reveal">About Mala Traders</p>
          <h2 className="reveal mt-4 text-4xl font-extrabold leading-[1.1] tracking-tight text-[#101D2C] sm:text-5xl" data-delay="80">
            Industry Knowledge.
            <br />
            International Reach.
          </h2>
          <p className="reveal mt-7 text-lg leading-relaxed text-[#101D2C]/70" data-delay="160">
            Mala Traders is a textile machinery import and export company based in Tiruppur, Tamil
            Nadu — one of India's most active knitting and garment manufacturing regions. Since
            2012, we have connected local manufacturers with circular knitting machinery and
            components sourced from established suppliers around the world.
          </p>
          <p className="reveal mt-5 text-lg leading-relaxed text-[#101D2C]/70" data-delay="220">
            Our work goes beyond the sale. We assist customers in identifying the right machine
            for their fabric program, coordinate international sourcing and shipping, and provide
            technical assistance and after-sales support long after an installation is running.
          </p>

          <div className="reveal mt-9 grid gap-4 sm:grid-cols-2" data-delay="280">
            {[
              { title: "Machinery import & export", text: "Circular knitting machines traded across borders." },
              { title: "Spares & components", text: "Carefully sourced parts for working machines." },
              { title: "International sourcing", text: "Supply lines across key textile markets." },
              { title: "After-sales support", text: "Technical help when machines must keep running." },
            ].map((item) => (
              <div key={item.title} className="rounded-xl border border-[#101D2C]/8 bg-white p-5 transition-shadow duration-200 hover:shadow-md">
                <h3 className="text-sm font-bold text-[#101D2C]">{item.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-[#101D2C]/60">{item.text}</p>
              </div>
            ))}
          </div>

          <div className="reveal mt-10" data-delay="340">
            <a href="#why" className="btn-primary">
              Discover Our Story
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Right: real machine and knitted-fabric photography */}
        <div className="reveal relative" data-delay="160">
          <div className="relative overflow-hidden rounded-2xl bg-[#101D2C] shadow-2xl shadow-[#101D2C]/20">
            <img
              src="/assets/machines/rib-circular-knitting-machine-real.webp"
              alt="Rib circular knitting machine"
              loading="lazy"
              className="h-[440px] w-full object-contain bg-white p-5"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#101D2C] via-[#101D2C]/80 to-transparent px-7 pb-7 pt-24">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F2A36B]">Textile machinery expertise</p>
              <p className="mt-2 text-2xl font-bold text-white">The right machine. The right fabric. The right support.</p>
            </div>
          </div>
          <div className="absolute -bottom-7 -left-4 w-40 overflow-hidden rounded-xl border-4 border-[#F7F8F6] shadow-xl sm:-left-8 sm:w-52">
            <img
              src="https://static.fibre2fashion.com/Newsresource/images/300/adobestock-1104595401_311917.jpg"
              alt="Colourful knitted fabric rolls"
              loading="lazy"
              className="h-28 w-full object-cover sm:h-36"
            />
            <div className="bg-white px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-[#101D2C]">Jersey fabric textures</div>
          </div>
          <div className="absolute -right-3 top-7 rounded-xl bg-[#D97736] px-5 py-4 text-white shadow-xl">
            <p className="text-2xl font-extrabold">2012</p>
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/85">Established · Tiruppur</p>
          </div>
        </div>
      </div>
    </section>
  );
}
