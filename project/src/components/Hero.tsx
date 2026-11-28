import { ArrowRight, Phone, ChevronDown, ShieldCheck, Globe2, Wrench } from "lucide-react";
import { COMPANY, whatsappLink } from "@/lib/site";

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-[92svh] items-center overflow-hidden bg-[#101D2C]">
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_18%_55%,rgba(217,119,54,0.20),transparent_42%),radial-gradient(ellipse_at_72%_28%,rgba(43,105,151,0.22),transparent_38%)]" />
        <div className="absolute inset-y-0 left-0 w-[48%] opacity-25" style={{ backgroundImage: "repeating-linear-gradient(135deg, transparent 0 26px, rgba(255,255,255,.08) 27px 29px, transparent 30px 54px)" }} />
        <img
          src="/assets/machines/rib-circular-knitting-machine-cutout.png"
          alt=""
          fetchPriority="high"
          className="absolute right-[-2%] top-[12%] h-[78%] w-[59%] object-contain opacity-100 drop-shadow-[0_28px_45px_rgba(0,0,0,0.38)]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b1725]/96 via-[#101d2c]/88 to-[#101d2c]/48" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b1725] via-transparent to-[#101d2c]/35" />
        <div className="texture-grid absolute inset-0 opacity-30" />
        <div className="absolute -left-40 top-1/4 h-[32rem] w-[32rem] rounded-full bg-[#D97736]/10 blur-3xl" />
      </div>

      <div className="container-wide relative z-10 px-5 pb-24 pt-32 sm:px-8 lg:px-16 lg:pt-36">
        <div className="max-w-3xl">
          <p className="reveal is-visible inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/80 backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D97736]" />
            Circular Knitting Machinery · Since {COMPANY.established}
          </p>

          <h1 className="reveal is-visible mt-7 text-5xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl" style={{ animationDelay: "80ms" }}>
            Engineering Better
            <br />
            <span className="text-[#D97736]">Fabric Production.</span>
          </h1>

          <p className="reveal is-visible mt-7 max-w-xl text-lg leading-relaxed text-white/75" style={{ animationDelay: "160ms" }}>
            Connecting textile manufacturers with reliable circular knitting machinery, carefully
            sourced components and dependable industry support.
          </p>

          <div className="reveal is-visible mt-10 flex flex-col gap-4 sm:flex-row" style={{ animationDelay: "240ms" }}>
            <a href="#machinery" className="btn-primary text-base">
              Explore Our Machinery <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={whatsappLink("Hello Mala Traders, I would like to speak with your team about a machinery enquiry.")}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary text-base"
            >
              <Phone className="h-4 w-4" /> Talk to Our Team
            </a>
          </div>

          <div className="reveal is-visible mt-9 inline-flex items-center gap-3 rounded-xl border border-white/15 bg-white/95 px-4 py-2.5 shadow-lg" style={{ animationDelay: "280ms" }}>
            <img src="/assets/brand/royal-trust-logo.png" alt="Royal-Trust knitting machine brand" className="h-10 w-10 object-contain" />
            <span className="text-xs font-bold uppercase tracking-wider text-[#101D2C]">Featured machine brand</span>
          </div>

          <dl className="reveal is-visible mt-10 grid max-w-xl grid-cols-1 gap-6 border-t border-white/10 pt-8 sm:grid-cols-3" style={{ animationDelay: "320ms" }}>
            {[
              { icon: ShieldCheck, label: "Trusted since 2012" },
              { icon: Globe2, label: "Global sourcing network" },
              { icon: Wrench, label: "After-sales support" },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-white/5 text-[#D97736]">
                  <Icon className="h-5 w-5" />
                </span>
                <dt className="text-sm font-semibold text-white/75">{label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <a href="#about" aria-label="Scroll to about section" className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-white/50 transition-colors hover:text-white">
        <ChevronDown className="h-7 w-7 animate-bounce" />
      </a>
    </section>
  );
}
