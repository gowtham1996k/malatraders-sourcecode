import { Eye, Send } from "lucide-react";
import type { Product } from "@/data/products";
import MachineArt from "@/components/MachineArt";

type Props = {
  product: Product;
  onView: (product: Product) => void;
  onEnquire: (product: Product) => void;
};

const PRODUCT_IMAGES: Record<string, { src: string; alt: string }> = {
  "poly-cover-fleece": {
    src: "/assets/machines/poly-cover-fleece.jpg",
    alt: "Circular knitting machine configured for fleece production",
  },
  "single-jersey": {
    src: "/assets/machines/single-jersey-user-photo.webp",
    alt: "Single jersey circular knitting machine",
  },
  "open-width-single-jersey": {
    src: "/assets/machines/open-width-single-jersey.jpg",
    alt: "Open width single jersey circular knitting machine",
  },
  "open-width-double-jersey": {
    src: "/assets/machines/double-jersey-user-photo.webp",
    alt: "Open width double jersey circular knitting machine",
  },
  "single-jersey-jacquard": {
    src: "/assets/machines/single-jersey-jacquard.jpg",
    alt: "Single jersey computerized jacquard knitting machine",
  },
  "double-jersey-jacquard": {
    src: "/assets/machines/double-jersey-jacquard.jpg",
    alt: "Double jersey computerized jacquard knitting machine",
  },
  "supreme-double-jersey": {
    src: "/assets/machines/supreme-double-jersey.jpg",
    alt: "Supreme double jersey circular knitting machine",
  },
  "unt-s-series": {
    src: "/assets/machines/unt-s-series.jpg",
    alt: "UNT-S series single jersey circular knitting machine",
  },
  spares: {
    src: "/assets/machines/circular-knitting-machine-spares.webp",
    alt: "Circular knitting machine spare parts including cylinder, cams, needles and metal components",
  },
};

export default function ProductCard({ product, onView, onEnquire }: Props) {
  const image = PRODUCT_IMAGES[product.id];

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#101D2C]/8 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-[#101D2C]/10">
      <div className="relative aspect-[4/3] overflow-hidden bg-[#edf1f3]">
        {image ? (
          <img
            src={image.src}
            alt={image.alt}
            loading="lazy"
            className="h-full w-full object-contain p-4 transition-transform duration-500 group-hover:scale-[1.04]"
          />
        ) : (
          <MachineArt kind={product.art} className="h-full w-full" />
        )}
        <span className="absolute left-4 top-4 rounded-full bg-[#101D2C]/85 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur">
          {product.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-bold leading-snug text-[#101D2C]">{product.name}</h3>
        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#101D2C]/60">{product.summary}</p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => onView(product)}
            className="btn-outline flex-1 !px-4 !py-2.5 text-sm"
            aria-label={`View details of ${product.name}`}
          >
            <Eye className="h-4 w-4" />
            View Details
          </button>
          <button
            type="button"
            onClick={() => onEnquire(product)}
            className="btn-primary flex-1 !px-4 !py-2.5 text-sm"
            aria-label={`Enquire now about ${product.name}`}
          >
            <Send className="h-4 w-4" />
            Enquire Now
          </button>
        </div>
      </div>
    </article>
  );
}
