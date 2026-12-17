import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { MapPin, BadgeCheck, BedDouble, Bath, Maximize2, FileCheck2 } from "lucide-react";

export default function PropertyCard({ property, index = 0 }) {
  const cardRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const formattedPrice = new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(property.price);

  const entranceClass = visible
    ? index % 2 === 0
      ? "animate-drop-down"
      : "animate-rise-up"
    : "opacity-0";

  return (
    <article
      ref={cardRef}
      style={{ animationDelay: `${(index % 3) * 140}ms` }}
      className={`${entranceClass} group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-2 hover:border-[#d4a843]/60 transition-all duration-300 flex flex-col`}
    >
      <figure className="relative h-56 overflow-hidden bg-slate-200 m-0">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
        />

        <span
          className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide shadow-md ${
            property.listingType === "Sale"
              ? "bg-[#0d3b2e] text-white"
              : "bg-[#d4a843] text-white"
          }`}
        >
          For {property.listingType}
        </span>

        <span className="absolute top-3 right-3 px-3.5 py-1 rounded-full text-xs font-bold tracking-wide bg-[#0d3b2e] text-[#d4a843] border border-[#d4a843]/60 shadow-md">
          {property.category}
        </span>
      </figure>

      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200 mb-3">
            <BadgeCheck className="w-3.5 h-3.5 text-emerald-600" />
            Verified Nigerian Vendor
          </span>

          <h3 className="text-lg font-bold text-slate-900 line-clamp-1 group-hover:text-[#0d3b2e] transition-colors">
            {property.title}
          </h3>

          <p className="flex items-center gap-1.5 text-sm text-slate-500 mt-1">
            <MapPin className="w-4 h-4 text-[#d4a843] shrink-0" />
            <span className="truncate">{property.location}</span>
          </p>

          <div className="flex items-center gap-4 text-xs text-slate-600 mt-4 pt-3 border-t border-slate-100">
            {property.category === "House" && (
              <>
                <span className="flex items-center gap-1">
                  <BedDouble className="w-4 h-4 text-[#0d3b2e]" />
                  {property.beds} Beds
                </span>
                <span className="flex items-center gap-1">
                  <Bath className="w-4 h-4 text-[#0d3b2e]" />
                  {property.baths} Baths
                </span>
              </>
            )}
            <span className="flex items-center gap-1">
              <Maximize2 className="w-4 h-4 text-[#0d3b2e]" />
              {property.sqm} sqm
            </span>
          </div>

          <p className="flex items-center gap-1.5 text-xs text-slate-500 mt-2.5">
            <FileCheck2 className="w-3.5 h-3.5 text-emerald-600" />
            Title: <strong className="text-slate-700">{property.titleDoc}</strong>
          </p>
        </div>

        <footer className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
          <div>
            <strong className="text-lg font-extrabold text-[#0d3b2e]">
              {formattedPrice}
            </strong>
            {property.listingType === "Rent" && (
              <span className="text-xs text-slate-500 font-normal"> / yr</span>
            )}
          </div>

          <Link
            to={`/property/${property.id}`}
            className="px-4 py-2 rounded-xl bg-[#0d3b2e] group-hover:bg-[#d4a843] text-white text-xs font-semibold transition-colors duration-300"
          >
            View Details
          </Link>
        </footer>
      </div>
    </article>
  );
}
