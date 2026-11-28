import { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
  MessageCircle,
  ExternalLink,
} from "lucide-react";
import { COMPANY, whatsappLink } from "@/lib/site";
import { PRODUCTS } from "@/data/products";
import { supabase } from "@/lib/supabase";
import { useReveal } from "@/hooks/useReveal";

type Status = "idle" | "submitting" | "success" | "error";

const MACHINERY_OPTIONS = [
  ...PRODUCTS.filter((p) => p.category !== "Components").map((p) => p.name),
  "Circular Knitting Machine Spares",
  "Other / Not Sure Yet",
];

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const ref = useReveal();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    setStatus("submitting");
    setErrorMsg("");

    if (!supabase) {
      setStatus("error");
      setErrorMsg("Enquiry submission is not configured yet. Please contact us by phone, email or WhatsApp.");
      return;
    }

    const { error } = await supabase.from("enquiries").insert({
      full_name: String(data.get("full_name") ?? "").trim(),
      company_name: String(data.get("company_name") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      phone: String(data.get("phone") ?? "").trim(),
      machinery_interest: String(data.get("machinery_interest") ?? "").trim(),
      quantity: String(data.get("quantity") ?? "").trim(),
      delivery_location: String(data.get("delivery_location") ?? "").trim(),
      message: String(data.get("message") ?? "").trim(),
    });

    if (error) {
      setStatus("error");
      setErrorMsg("Your enquiry could not be sent. Please try again, or reach us directly by phone, email or WhatsApp.");
      return;
    }

    setStatus("success");
    form.reset();
  }

  return (
    <section id="contact" className="section-pad bg-[#E9EDF0] contact-textile-bg" aria-label="Contact and enquiry">
      <div ref={ref} className="container-wide">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow reveal">Contact Us</p>
          <h2 className="reveal mt-4 text-4xl font-extrabold leading-[1.1] tracking-tight text-[#101D2C] sm:text-5xl" data-delay="80">
            Tell Us What You're Looking For.
          </h2>
          <p className="reveal mt-5 text-lg leading-relaxed text-[#101D2C]/60" data-delay="160">
            Machinery enquiry, spare parts question or sourcing challenge — send it across and our
            team will respond.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-[5fr_7fr]">
          {/* Contact details */}
          <div className="reveal space-y-4" data-delay="120">
            <div className="rounded-2xl bg-[#101D2C] p-8 text-white shadow-xl shadow-[#101D2C]/10">
              <h3 className="text-xl font-bold">Get in Touch</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60">
                Reach us directly, or send an enquiry and we will come back to you.
              </p>

              <ul className="mt-7 space-y-5">
                <li>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D97736]">Phone</p>
                  <a href={`tel:${COMPANY.phone1.replace(/\s/g, "")}`} className="mt-1.5 flex items-center gap-2.5 text-sm font-semibold text-white transition-colors hover:text-[#D97736]">
                    <Phone className="h-4 w-4 shrink-0 text-[#D97736]" />
                    {COMPANY.phone1}
                  </a>
                  <a href={`tel:${COMPANY.phone2.replace(/\s/g, "")}`} className="mt-1.5 flex items-center gap-2.5 text-sm font-semibold text-white transition-colors hover:text-[#D97736]">
                    <Phone className="h-4 w-4 shrink-0 text-[#D97736]" />
                    {COMPANY.phone2}
                  </a>
                </li>
                <li>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D97736]">Email</p>
                  <a href={`mailto:${COMPANY.email}`} className="mt-1.5 flex items-center gap-2.5 break-all text-sm font-semibold text-white transition-colors hover:text-[#D97736]">
                    <Mail className="h-4 w-4 shrink-0 text-[#D97736]" />
                    {COMPANY.email}
                  </a>
                </li>
                <li>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D97736]">Address</p>
                  <p className="mt-1.5 flex items-start gap-2.5 text-sm leading-relaxed text-white/80">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D97736]" />
                    {COMPANY.address}
                  </p>
                  <a
                    href={COMPANY.mapsDirections}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#D97736] hover:underline"
                  >
                    Get Directions
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
                <li>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D97736]">Hours</p>
                  <p className="mt-1.5 flex items-center gap-2.5 text-sm text-white/80">
                    <Clock className="h-4 w-4 shrink-0 text-[#D97736]" />
                    {COMPANY.hours}
                  </p>
                </li>
              </ul>

              <a
                href={whatsappLink("Hello Mala Traders, I would like to make a machinery enquiry.")}
                target="_blank"
                rel="noreferrer"
                className="mt-8 flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-700"
              >
                <MessageCircle className="h-4 w-4" />
                Enquire via WhatsApp
              </a>
            </div>

            {/* Map */}
            <div className="overflow-hidden rounded-2xl border border-[#101D2C]/8 shadow-md">
              <iframe
                title="Mala Traders location on Google Maps"
                src={COMPANY.mapsEmbed}
                className="h-64 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>

          {/* Enquiry form */}
          <div className="reveal rounded-2xl border border-[#101D2C]/8 bg-white p-8 shadow-xl shadow-[#101D2C]/5 sm:p-10" data-delay="200">
            {status === "success" ? (
              <div className="flex h-full flex-col items-center justify-center py-16 text-center">
                <span className="grid h-16 w-16 place-items-center rounded-full bg-emerald-50">
                  <CheckCircle2 className="h-9 w-9 text-emerald-500" />
                </span>
                <h3 className="mt-6 text-2xl font-extrabold text-[#101D2C]">Enquiry Received</h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-[#101D2C]/60">
                  Thank you for contacting Mala Traders. Our team will review your requirement and
                  respond shortly. For anything urgent, message us on WhatsApp.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={whatsappLink("Hello Mala Traders, I have just submitted an enquiry on your website.")}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-primary"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Message on WhatsApp
                  </a>
                  <button type="button" onClick={() => setStatus("idle")} className="btn-outline">
                    Send Another Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <>
                <h3 className="text-xl font-bold text-[#101D2C]">Business Enquiry Form</h3>
                <p className="mt-1 text-sm text-[#101D2C]/55">
                  Fields marked * are required. We typically respond within one business day.
                </p>

                <form onSubmit={handleSubmit} className="mt-7 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="ct-name" className="label-field">Full Name *</label>
                      <input id="ct-name" name="full_name" required className="input-field" placeholder="Your name" autoComplete="name" />
                    </div>
                    <div>
                      <label htmlFor="ct-company" className="label-field">Company Name</label>
                      <input id="ct-company" name="company_name" className="input-field" placeholder="Company" autoComplete="organization" />
                    </div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="ct-email" className="label-field">Email *</label>
                      <input id="ct-email" name="email" type="email" required className="input-field" placeholder="you@company.com" autoComplete="email" />
                    </div>
                    <div>
                      <label htmlFor="ct-phone" className="label-field">Phone Number *</label>
                      <input id="ct-phone" name="phone" type="tel" required className="input-field" placeholder="+91 ..." autoComplete="tel" />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="ct-machine" className="label-field">Interested Machinery *</label>
                    <select id="ct-machine" name="machinery_interest" required className="input-field" defaultValue="">
                      <option value="" disabled>
                        Select a machine or category
                      </option>
                      {MACHINERY_OPTIONS.map((name) => (
                        <option key={name} value={name}>
                          {name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="ct-qty" className="label-field">Quantity</label>
                      <input id="ct-qty" name="quantity" className="input-field" placeholder="e.g. 2 units" />
                    </div>
                    <div>
                      <label htmlFor="ct-loc" className="label-field">Delivery Location</label>
                      <input id="ct-loc" name="delivery_location" className="input-field" placeholder="City, Country" />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="ct-msg" className="label-field">Message</label>
                    <textarea id="ct-msg" name="message" rows={4} className="input-field resize-none" placeholder="Tell us about your fabric program, machine gauge, diameter or any other requirement" />
                  </div>

                  {status === "error" && (
                    <p role="alert" className="flex items-start gap-2 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                      {errorMsg}
                    </p>
                  )}

                  <button type="submit" disabled={status === "submitting"} className="btn-primary w-full sm:w-auto">
                    {status === "submitting" ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        Submit Enquiry
                      </>
                    )}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
