import { Phone, Mail, MapPin, Linkedin, Facebook, Twitter, ArrowUpRight } from "lucide-react";
import { COMPANY, NAV_LINKS } from "@/lib/site";
import { CATEGORIES, PRODUCTS } from "@/data/products";

const CATEGORY_LINKS = CATEGORIES.filter((c) => c !== "All Products");

export default function Footer() {
  return (
    <footer className="bg-[#0C1621] text-white">
      <div className="container-wide px-5 py-16 sm:px-8 lg:px-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1.2fr_1.4fr]">
          {/* Brand */}
          <div>
            <a href="#home" className="flex items-center gap-3">
              <img
                src="/assets/brand/mala-traders-logo.png"
                alt="Mala Traders — imported circular knitting machines and spares"
                className="h-14 w-auto max-w-[260px] rounded-md bg-white px-2 py-1 object-contain"
              />
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/55">
              Textile machinery import and export company based in Tiruppur, Tamil Nadu —
              supplying circular knitting machines, spares and dependable support to
              manufacturers since {COMPANY.established}.
            </p>
            <div className="mt-6 flex gap-3">
              {[
                { icon: Linkedin, label: "LinkedIn" },
                { icon: Facebook, label: "Facebook" },
                { icon: Twitter, label: "Twitter" },
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#home"
                  aria-label={`${label} (coming soon)`}
                  className="grid h-10 w-10 place-items-center rounded-lg border border-white/15 text-white/60 transition-all duration-200 hover:border-[#D97736] hover:bg-[#D97736] hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer navigation">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#D97736]">Company</h3>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-1.5 text-sm text-white/60 transition-colors hover:text-white"
                  >
                    {link.label}
                    <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Machinery categories */}
          <nav aria-label="Machinery categories">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#D97736]">Machinery</h3>
            <ul className="mt-5 space-y-3">
              {CATEGORY_LINKS.map((cat) => (
                <li key={cat}>
                  <a
                    href="#machinery"
                    className="group inline-flex items-center gap-1.5 text-sm text-white/60 transition-colors hover:text-white"
                  >
                    {cat}
                    <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
                  </a>
                </li>
              ))}
              <li>
                <span className="text-xs text-white/35">
                  {PRODUCTS.length} products across the range
                </span>
              </li>
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#D97736]">Contact</h3>
            <ul className="mt-5 space-y-4 text-sm text-white/60">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D97736]" />
                <span className="leading-relaxed">{COMPANY.address}</span>
              </li>
              <li>
                <a href={`tel:${COMPANY.phone1.replace(/\s/g, "")}`} className="flex items-center gap-2.5 transition-colors hover:text-white">
                  <Phone className="h-4 w-4 shrink-0 text-[#D97736]" />
                  {COMPANY.phone1}
                </a>
              </li>
              <li>
                <a href={`tel:${COMPANY.phone2.replace(/\s/g, "")}`} className="flex items-center gap-2.5 transition-colors hover:text-white">
                  <Phone className="h-4 w-4 shrink-0 text-[#D97736]" />
                  {COMPANY.phone2}
                </a>
              </li>
              <li>
                <a href={`mailto:${COMPANY.email}`} className="flex items-center gap-2.5 break-all transition-colors hover:text-white">
                  <Mail className="h-4 w-4 shrink-0 text-[#D97736]" />
                  {COMPANY.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-wide flex flex-col items-center justify-between gap-3 px-5 py-6 text-center sm:flex-row sm:px-8 sm:text-left lg:px-16">
          <p className="text-xs text-white/45">
            © {new Date().getFullYear()} Mala Traders. All rights reserved.
          </p>
          <p className="text-xs text-white/45">
            Circular Knitting Machinery · Import &amp; Export · Tiruppur, India
          </p>
        </div>
      </div>
    </footer>
  );
}
