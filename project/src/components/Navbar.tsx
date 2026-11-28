import { useEffect, useState } from "react";
import { Menu, X, ArrowRight, Phone } from "lucide-react";
import { COMPANY, NAV_LINKS } from "@/lib/site";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently in view
  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.href.slice(1));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(`#${visible.target.id}`);
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: [0, 0.25, 0.5] }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled ? "bg-[#101D2C]/95 shadow-lg shadow-black/10 backdrop-blur" : "bg-transparent"
      }`}
    >
      <nav className="container-wide flex h-16 items-center justify-between gap-4 px-5 sm:px-8 lg:h-20 lg:px-10 2xl:px-14" aria-label="Main navigation">
        <a href="#home" className="flex items-center gap-3" aria-label="Mala Traders home">
          <img
            src="/assets/brand/mala-traders-logo.png"
            alt="Mala Traders — authorised dealer for imported circular knitting machines and spares"
            className="h-11 w-auto max-w-[245px] shrink-0 rounded-sm bg-white px-1.5 py-1 object-contain sm:h-12 lg:max-w-[250px]"
          />
        </a>

        <ul className="hidden shrink-0 items-center gap-5 2xl:gap-7 xl:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`relative whitespace-nowrap text-[13px] font-semibold transition-colors duration-200 after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:rounded-full after:bg-[#D97736] after:transition-all after:duration-200 ${
                  active === link.href
                    ? "text-white after:w-full"
                    : "text-white/70 after:w-0 hover:text-white hover:after:w-full"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden shrink-0 items-center gap-3 2xl:flex">
          <a
            href={`tel:${COMPANY.phone1.replace(/\s/g, "")}`}
            className="flex items-center gap-2 text-sm font-semibold text-white/80 transition-colors hover:text-white"
          >
            <Phone className="h-4 w-4 text-[#D97736]" />
            {COMPANY.phone1}
          </a>
          <a
            href="#contact"
            className="btn-primary !px-5 !py-2.5 text-sm"
          >
            Request a Quote
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-lg text-white transition-colors hover:bg-white/10 xl:hidden"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-white/10 bg-[#101D2C]/98 backdrop-blur-xl 2xl:hidden">
          <ul className="space-y-1 px-5 py-4">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`block rounded-lg px-4 py-3 text-base font-semibold transition-colors ${
                    active === link.href
                      ? "bg-white/10 text-white"
                      : "text-white/75 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="space-y-3 border-t border-white/10 px-5 py-5">
            <a href="#contact" onClick={() => setOpen(false)} className="btn-primary w-full">
              Request a Quote
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={`tel:${COMPANY.phone1.replace(/\s/g, "")}`}
              className="flex items-center justify-center gap-2 text-sm font-semibold text-white/80"
            >
              <Phone className="h-4 w-4 text-[#D97736]" />
              {COMPANY.phone1}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
