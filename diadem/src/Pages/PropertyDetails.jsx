import { Link, useParams } from "react-router-dom";
import {
  MapPin,
  BedDouble,
  Bath,
  Maximize2,
  FileCheck2,
  ArrowLeft,
  CheckCircle2,
} from "lucide-react";
import { MOCK_PROPERTIES } from "../data/mockData";
import VendorActionCard from "../components/VendorActionCard";

export default function PropertyDetails() {
  const { id } = useParams();
  const property =
    MOCK_PROPERTIES.find((item) => String(item.id) === String(id)) ||
    MOCK_PROPERTIES[0];

  const formattedPrice = new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(property.price);

  const features = [
    "24/7 Estate Security & Access Control",
    "Interlocked Paved Roads & Streetlights",
    "Verified Nigerian Title Documentation",
    "100% Protected by Diadem Escrow",
  ];

  return (
    <section className="bg-slate-50 min-h-screen py-8 sm:py-12">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="mb-6">
          <Link
            to="/listings"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0d3b2e] hover:text-[#d4a843] transition"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to All Properties
          </Link>
        </nav>

        <article className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <section className="lg:col-span-2 space-y-6">
            <figure className="relative rounded-3xl overflow-hidden bg-slate-200 border border-slate-200 shadow-sm h-72 sm:h-[420px]">
              <img
                src={property.image}
                alt={property.title}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase bg-[#0d3b2e] text-white">
                For {property.listingType}
              </span>
              <span className="absolute top-4 right-4 px-3 py-1.5 rounded-xl text-xs font-bold bg-[#0d3b2e] text-[#d4a843] border border-[#d4a843]/50 shadow-md">
                {property.category} • {property.state}
              </span>
            </figure>

            <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm">
              <header className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-slate-100 pb-6">
                <span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200 mb-3">
                    <FileCheck2 className="w-3.5 h-3.5 text-emerald-600" />
                    Title Document: {property.titleDoc}
                  </span>
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                    {property.title}
                  </h1>
                  <p className="flex items-center gap-1.5 text-sm text-slate-500 mt-1.5">
                    <MapPin className="w-4 h-4 text-[#d4a843] shrink-0" />
                    {property.location}
                  </p>
                </span>

                <span className="sm:text-right shrink-0">
                  <small className="block text-xs uppercase font-bold text-slate-400">
                    Asking Price
                  </small>
                  <strong className="text-2xl sm:text-3xl font-extrabold text-[#0d3b2e]">
                    {formattedPrice}
                  </strong>
                </span>
              </header>

              <ul className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-6 border-b border-slate-100 text-sm">
                {property.category === "House" && (
                  <>
                    <li className="p-3.5 rounded-2xl bg-slate-50">
                      <span className="text-xs text-slate-500 block">Bedrooms</span>
                      <strong className="font-bold flex items-center gap-1.5 mt-1">
                        <BedDouble className="w-4 h-4 text-[#0d3b2e]" />
                        {property.beds} Beds
                      </strong>
                    </li>
                    <li className="p-3.5 rounded-2xl bg-slate-50">
                      <span className="text-xs text-slate-500 block">Bathrooms</span>
                      <strong className="font-bold flex items-center gap-1.5 mt-1">
                        <Bath className="w-4 h-4 text-[#0d3b2e]" />
                        {property.baths} Baths
                      </strong>
                    </li>
                  </>
                )}
                <li className="p-3.5 rounded-2xl bg-slate-50">
                  <span className="text-xs text-slate-500 block">Size</span>
                  <strong className="font-bold flex items-center gap-1.5 mt-1">
                    <Maximize2 className="w-4 h-4 text-[#0d3b2e]" />
                    {property.sqm} sqm
                  </strong>
                </li>
                <li className="p-3.5 rounded-2xl bg-slate-50">
                  <span className="text-xs text-slate-500 block">State</span>
                  <strong className="font-bold block mt-1">{property.state}</strong>
                </li>
              </ul>

              <section className="pt-6 space-y-4">
                <h2 className="text-lg font-extrabold text-[#0d3b2e]">
                  Property Overview
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Located in {property.location}, this verified {property.category.toLowerCase()} is listed by a KYC-verified Nigerian vendor. Inspect via live video call or physical tour before paying into Diadem Escrow.
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {features.map((feat) => (
                    <li key={feat} className="flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      {feat}
                    </li>
                  ))}
                </ul>
              </section>
            </section>
          </section>

          <VendorActionCard property={property} />
        </article>
      </main>
    </section>
  );
}
