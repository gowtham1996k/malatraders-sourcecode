import { useEffect, useRef, useState } from "react";
import { X, Send, Loader2, CheckCircle2, AlertCircle, MessageCircle } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { whatsappEnquiryLink } from "@/lib/site";
import type { Product } from "@/data/products";
import MachineArt from "@/components/MachineArt";

function SpecTable({ product }: { product: Product }) {
  if (!product.specs || product.specs.length === 0) return null;
  const showMaterials = product.specs.some((s) => s.materials);
  return (
    <div className="mt-6">
      <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-[#D97736]">Technical Data</h4>
      <div className="mt-3 overflow-x-auto rounded-lg border border-white/10">
        <table className="w-full min-w-[420px] text-left text-xs text-white/80">
          <thead>
            <tr className="bg-white/5 text-[10px] uppercase tracking-wider text-white/50">
              <th className="px-3 py-2.5 font-semibold">Model</th>
              <th className="px-3 py-2.5 font-semibold">Diameter</th>
              <th className="px-3 py-2.5 font-semibold">Gauge</th>
              <th className="px-3 py-2.5 font-semibold">Feeder</th>
              {showMaterials && <th className="px-3 py-2.5 font-semibold">Raw Materials</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-white/8">
            {product.specs.map((row, i) => (
              <tr key={i}>
                <td className="px-3 py-2.5 font-semibold text-white">{row.model}</td>
                <td className="px-3 py-2.5">{row.diameter}</td>
                <td className="px-3 py-2.5">{row.gauge}</td>
                <td className="px-3 py-2.5">{row.feeder}</td>
                {showMaterials && <td className="px-3 py-2.5">{row.materials ?? "—"}</td>}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Variants({ product }: { product: Product }) {
  if (!product.variants || product.variants.length === 0) return null;
  return (
    <div className="mt-6">
      <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-[#D97736]">Available Variants</h4>
      <ul className="mt-3 flex flex-wrap gap-2">
        {product.variants.map((v) => (
          <li key={v} className="rounded-full border border-white/15 px-3 py-1.5 text-[11px] font-medium text-white/70">
            {v}
          </li>
        ))}
      </ul>
    </div>
  );
}

type Props = {
  product: Product | null;
  open: boolean;
  mode: "details" | "enquiry";
  onClose: () => void;
};

type Status = "idle" | "submitting" | "success" | "error";

export default function ProductModal({ product, open, mode, onClose }: Props) {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const panelRef = useRef<HTMLDivElement>(null);

  // Reset the form state whenever the modal is opened fresh
  useEffect(() => {
    if (open) {
      setStatus("idle");
      setErrorMsg("");
    }
  }, [open, mode, product?.id]);

  // Close on Escape and lock body scroll while open
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    panelRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open || !product) return null;

  const prefillMachinery = mode === "enquiry" ? product.name : "";
  const productPhoto: Record<string, string> = {
    "poly-cover-fleece": "/assets/machines/poly-cover-fleece.jpg",
    "single-jersey": "/assets/machines/single-jersey.jpg",
    "open-width-single-jersey": "/assets/machines/open-width-single-jersey.jpg",
    "open-width-double-jersey": "/assets/machines/open-width-double-jersey.jpg",
    "single-jersey-jacquard": "/assets/machines/single-jersey-jacquard.jpg",
    "double-jersey-jacquard": "/assets/machines/double-jersey-jacquard.jpg",
    "supreme-double-jersey": "/assets/machines/supreme-double-jersey.jpg",
    "unt-s-series": "/assets/machines/unt-s-series.jpg",
  };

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
    <div
      className="modal-overlay fixed inset-0 z-50 flex items-end justify-center bg-[#101D2C]/70 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={mode === "details" ? `${product.name} details` : `Enquire about ${product.name}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={panelRef}
        tabIndex={-1}
        className="modal-panel relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-t-2xl bg-white shadow-2xl outline-none sm:rounded-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-white/90 text-[#101D2C] shadow-md transition-colors hover:bg-white"
        >
          <X className="h-5 w-5" />
        </button>

        {status === "success" ? (
          <div className="flex flex-col items-center px-6 py-16 text-center sm:px-16">
            <span className="grid h-16 w-16 place-items-center rounded-full bg-emerald-50">
              <CheckCircle2 className="h-9 w-9 text-emerald-500" />
            </span>
            <h3 className="mt-6 text-2xl font-extrabold text-[#101D2C]">Enquiry Sent</h3>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#101D2C]/60">
              Thank you for reaching out. The Mala Traders team has received your enquiry and will
              get back to you shortly. For a faster response, message us on WhatsApp.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsappEnquiryLink(product.name)}
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
              >
                <MessageCircle className="h-4 w-4" />
                Continue on WhatsApp
              </a>
              <button type="button" onClick={onClose} className="btn-outline">
                Close
              </button>
            </div>
          </div>
        ) : (
          <div className="grid flex-1 overflow-y-auto md:grid-cols-[5fr_6fr]">
            {/* Left: product panel */}
            <div className="relative flex flex-col bg-[#101D2C]">
              <div className="aspect-[4/3] w-full shrink-0 overflow-hidden bg-white">
                {productPhoto[product.id] ? (
                  <img src={productPhoto[product.id]} alt={product.name} className="h-full w-full object-contain p-5" />
                ) : (
                  <MachineArt kind={product.art} className="h-full w-full" />
                )}
              </div>
              <div className="p-7 sm:p-8">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D97736]">
                  {product.category}
                </span>
                <h3 className="mt-2 text-xl font-bold leading-snug text-white sm:text-2xl">
                  {product.name}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-white/65">{product.detail}</p>
                <SpecTable product={product} />
                <Variants product={product} />
                <p className="mt-5 border-t border-white/10 pt-4 text-xs text-white/40">
                  Specifications as published in the Mala Traders catalogue. Contact us to confirm
                  current configurations and availability.
                </p>
              </div>
            </div>

            {/* Right: enquiry form */}
            <div className="p-7 sm:p-8">
              <h4 className="text-lg font-bold text-[#101D2C]">
                {mode === "details" ? "Enquire About This Machine" : "Enquire Now"}
              </h4>
              <p className="mt-1 text-sm text-[#101D2C]/55">
                Share your requirement and our team will respond with details.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate={false}>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="pm-name" className="label-field">Full Name *</label>
                    <input id="pm-name" name="full_name" required className="input-field" placeholder="Your name" />
                  </div>
                  <div>
                    <label htmlFor="pm-company" className="label-field">Company Name</label>
                    <input id="pm-company" name="company_name" className="input-field" placeholder="Company" />
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="pm-email" className="label-field">Email *</label>
                    <input id="pm-email" name="email" type="email" required className="input-field" placeholder="you@company.com" />
                  </div>
                  <div>
                    <label htmlFor="pm-phone" className="label-field">Phone Number *</label>
                    <input id="pm-phone" name="phone" type="tel" required className="input-field" placeholder="+91 ..." />
                  </div>
                </div>
                <div>
                  <label htmlFor="pm-machine" className="label-field">Interested Machinery *</label>
                  <input
                    id="pm-machine"
                    name="machinery_interest"
                    required
                    className="input-field"
                    defaultValue={prefillMachinery}
                    key={prefillMachinery}
                    placeholder="Machine or category"
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="pm-qty" className="label-field">Quantity</label>
                    <input id="pm-qty" name="quantity" className="input-field" placeholder="e.g. 2 units" />
                  </div>
                  <div>
                    <label htmlFor="pm-loc" className="label-field">Delivery Location</label>
                    <input id="pm-loc" name="delivery_location" className="input-field" placeholder="City, Country" />
                  </div>
                </div>
                <div>
                  <label htmlFor="pm-msg" className="label-field">Message</label>
                  <textarea id="pm-msg" name="message" rows={3} className="input-field resize-none" placeholder="Tell us about your fabric program or requirement" />
                </div>

                {status === "error" && (
                  <p role="alert" className="flex items-start gap-2 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    {errorMsg}
                  </p>
                )}

                <div className="flex flex-col gap-3 pt-1 sm:flex-row">
                  <button type="submit" disabled={status === "submitting"} className="btn-primary flex-1">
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
                  <a
                    href={whatsappEnquiryLink(product.name)}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-outline flex-1 !border-emerald-600/40 !text-emerald-700 hover:!border-emerald-600 hover:!text-emerald-800"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp
                  </a>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
