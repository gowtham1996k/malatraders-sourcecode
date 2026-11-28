import { Quote, Star } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";

// Reviews shown on the legacy Mala Traders website.
const TESTIMONIALS = [
  {
    quote:
      "Hi, I purchased a circular knitting machine here, and the machine's performance is really excellent. Not only is the machine I purchased fantastic, but all the other accessories here are branded and good to buy.",
    name: "Mani",
    company: "JKR Fabric",
  },
  {
    quote:
      "Purchased an awesome product. The after-sale service is extraordinary and the product operates with a flow.",
    name: "Uthaya Kumar",
    company: "SSR Knit",
  },
  {
    quote:
      "Both the machine's functionality and the fabric's quality are excellent. Worth purchasing.",
    name: "C. P. Shanmugam",
    company: "Shanmugavel Knit",
  },
  {
    quote:
      "Good and very effective productive machine.",
    name: "Krishnan",
    company: "Friends Knit",
  },
  {
    quote:
      "Branded accessories, smooth functioning, less time-consuming — and it maintains the quality of the fabrics. Worrying about the output can easily be put aside.",
    name: "Murugan",
    company: "Athitya Knit",
  },
];

export default function Testimonials() {
  const ref = useReveal();

  return (
    <section className="section-pad bg-[#F7F8F6]" aria-label="Customer testimonials">
      <div ref={ref} className="container-wide">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow reveal">Testimonials</p>
          <h2 className="reveal mt-4 text-4xl font-extrabold leading-[1.1] tracking-tight text-[#101D2C] sm:text-5xl" data-delay="80">
            Trusted by Knitting Mills.
          </h2>
          <p className="reveal mt-5 text-lg leading-relaxed text-[#101D2C]/60" data-delay="160">
            Reviews from customers who run our machines every day.
          </p>
        </div>

        <div className="mt-12 columns-1 gap-6 sm:columns-2 lg:columns-3 [&>*]:mb-6">
          {TESTIMONIALS.map((t, i) => (
            <figure
              key={t.name}
              className="reveal break-inside-avoid rounded-2xl border border-[#101D2C]/8 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              data-delay={(i % 3) * 90}
            >
              <div className="flex items-center justify-between">
                <Quote className="h-7 w-7 text-[#D97736]/30" />
                <div className="flex gap-0.5" aria-label="Five star review">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className="h-3.5 w-3.5 fill-[#D97736] text-[#D97736]" />
                  ))}
                </div>
              </div>
              <blockquote className="mt-4 text-sm leading-relaxed text-[#101D2C]/75">
                {t.quote}
              </blockquote>
              <figcaption className="mt-5 border-t border-[#101D2C]/8 pt-4">
                <p className="text-sm font-bold text-[#101D2C]">{t.name}</p>
                <p className="text-xs text-[#101D2C]/50">{t.company}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
