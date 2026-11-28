import { useMemo, useState } from "react";
import { CATEGORIES, PRODUCTS, type Product } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import ProductModal from "@/components/ProductModal";
import { useReveal } from "@/hooks/useReveal";

export default function ProductCatalogue() {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>("All Products");
  const [selected, setSelected] = useState<Product | null>(null);
  const [modalMode, setModalMode] = useState<"details" | "enquiry">("details");
  const [modalOpen, setModalOpen] = useState(false);
  const ref = useReveal();

  const visible = useMemo(
    () => (filter === "All Products" ? PRODUCTS : PRODUCTS.filter((product) => product.category === filter)),
    [filter]
  );

  function openDetails(product: Product) {
    setSelected(product);
    setModalMode("details");
    setModalOpen(true);
  }

  function openEnquiry(product: Product) {
    setSelected(product);
    setModalMode("enquiry");
    setModalOpen(true);
  }

  return (
    <section id="machinery" className="section-pad bg-[#E9EDF0] textile-section" aria-label="Machinery catalogue">
      <div ref={ref} className="container-wide">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow reveal">Our Machinery</p>
          <h2 className="reveal mt-4 text-4xl font-extrabold leading-[1.1] tracking-tight text-[#101D2C] sm:text-5xl" data-delay="80">
            Circular Knitting Machinery &amp; Components
          </h2>
          <p className="reveal mt-5 text-lg leading-relaxed text-[#101D2C]/60" data-delay="160">
            A curated range of circular knitting machines and supporting components for mills
            producing jersey, double jersey, jacquard and specialty fabrics.
          </p>
        </div>

        <div className="reveal mt-10 flex flex-wrap justify-center gap-2.5" data-delay="220" role="group" aria-label="Filter products by category">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              aria-pressed={filter === cat}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97736] ${
                filter === cat
                  ? "bg-[#101D2C] text-white shadow-md"
                  : "border border-[#101D2C]/15 bg-white text-[#101D2C]/70 hover:border-[#D97736] hover:text-[#D97736]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mb-4 mt-8 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.16em] text-[#101D2C]/45" aria-live="polite">
          <span>{filter}</span>
          <span>{visible.length} {visible.length === 1 ? "product" : "products"}</span>
        </div>

        {visible.length > 0 ? (
          <div key={filter} className="grid grid-cols-1 gap-7 sm:grid-cols-2 xl:grid-cols-3">
            {visible.map((product, i) => (
              <div
                key={product.id}
                className="product-card-enter"
                style={{ animationDelay: `${i * 70}ms` }}
              >
                <ProductCard product={product} onView={openDetails} onEnquire={openEnquiry} />
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-[#101D2C]/20 bg-white/70 px-6 py-16 text-center">
            <p className="text-lg font-bold text-[#101D2C]">More machines coming soon</p>
            <p className="mt-2 text-sm text-[#101D2C]/60">Please contact our team for this category.</p>
            <button type="button" onClick={() => setFilter("All Products")} className="btn-primary mt-6">
              View all products
            </button>
          </div>
        )}

        <p className="reveal mt-10 text-center text-xs text-[#101D2C]/45">
          Product photographs are for demonstration and reference. Confirm exact model, specifications and availability with Mala Traders.
        </p>
      </div>

      <ProductModal
        product={selected}
        open={modalOpen}
        mode={modalMode}
        onClose={() => setModalOpen(false)}
      />
    </section>
  );
}
