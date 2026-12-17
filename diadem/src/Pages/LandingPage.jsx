import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ShieldCheck,
  BadgeCheck,
  Video,
  Lock,
  Search,
  ArrowRight,
  Building2,
} from "lucide-react";
import { NIGERIAN_STATES, MOCK_PROPERTIES } from "../Data/mockData";
import PropertyCard from "../Components/PropertyCard";

export default function LandingPage() {
  const navigate = useNavigate();
  const [searchState, setSearchState] = useState("");
  const [searchCategory, setSearchCategory] = useState("");
  const [searchType, setSearchType] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchState) params.set("state", searchState);
    if (searchCategory) params.set("category", searchCategory);
    if (searchType) params.set("type", searchType);
    navigate(`/listings?${params.toString()}`);
  };

  return (
    <div className="bg-slate-50">
      {/* HERO SECTION WITH ANIMATED TEXT */}
      <section className="relative bg-[#0d3b2e] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="max-w-3xl">
            <span className="animate-fade-up inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-[#d4a843]/40 text-[#d4a843] text-xs font-bold uppercase tracking-wider mb-5">
              <ShieldCheck className="w-4 h-4" />
              Nigeria&apos;s Trusted Real Estate &amp; Escrow Marketplace
            </span>

            <h1 className="animate-fade-up animate-delay-100 text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
              Buy &amp; Rent Verified Nigerian{" "}
              <span className="text-[#d4a843]">Houses &amp; Lands</span> Safely.
            </h1>

            <p className="animate-fade-up animate-delay-200 mt-5 text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
              Every vendor is KYC-verified with live camera identity and Nigerian NIN checks. Chat, inspect via live video call, and pay into Diadem Escrow—never directly to strangers.
            </p>

            {/* Quick Property Search Bar */}
            <form
              onSubmit={handleSearch}
              className="animate-fade-up animate-delay-300 mt-8 bg-white p-3 rounded-2xl shadow-xl grid grid-cols-1 sm:grid-cols-4 gap-2.5 text-slate-900"
            >
              <select
                value={searchState}
                onChange={(e) => setSearchState(e.target.value)}
                className="px-3.5 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm font-medium focus:outline-none focus:border-[#0d3b2e]"
              >
                <option value="">All 36 States &amp; FCT</option>
                {NIGERIAN_STATES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>

              <select
                value={searchCategory}
                onChange={(e) => setSearchCategory(e.target.value)}
                className="px-3.5 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm font-medium focus:outline-none focus:border-[#0d3b2e]"
              >
                <option value="">House or Land</option>
                <option value="House">Houses</option>
                <option value="Land">Lands</option>
              </select>

              <select
                value={searchType}
                onChange={(e) => setSearchType(e.target.value)}
                className="px-3.5 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm font-medium focus:outline-none focus:border-[#0d3b2e]"
              >
                <option value="">Buy or Rent</option>
                <option value="Sale">For Sale</option>
                <option value="Rent">For Rent</option>
              </select>

              <button
                type="submit"
                className="px-5 py-3 rounded-xl bg-[#d4a843] hover:bg-[#c29735] text-white font-bold text-sm flex items-center justify-center gap-2 transition cursor-pointer"
              >
                <Search className="w-4 h-4" />
                Search
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* TRUST PILLARS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              icon: BadgeCheck,
              title: "Mandatory Vendor KYC",
              desc: "Live selfie, age, state of origin, and NIMC-verified Nigerian ID required before listing.",
            },
            {
              icon: Video,
              title: "In-App Chat, Voice & Video",
              desc: "Inspect properties live via video call inside Diadem before committing a single Naira.",
            },
            {
              icon: Lock,
              title: "100% Company Escrow",
              desc: "Buyers pay Diadem directly. Funds are released to vendors only after verified confirmation.",
            },
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                style={{ animationDelay: `${idx * 120}ms` }}
                className="animate-fade-up bg-white p-6 rounded-2xl border border-slate-200 shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex items-start gap-4"
              >
                <span className="w-11 h-11 rounded-xl bg-[#0d3b2e] text-[#d4a843] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="font-bold text-slate-900 text-base">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* FEATURED VERIFIED PROPERTIES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div className="animate-fade-up">
            <span className="text-xs font-bold uppercase tracking-wider text-[#d4a843]">
              Handpicked &amp; Verified
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0d3b2e] mt-1">
              Featured Properties Across Nigeria
            </h2>
          </div>

          <Link
            to="/listings"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0d3b2e] hover:text-[#d4a843] transition"
          >
            View All Properties
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {MOCK_PROPERTIES.slice(0, 6).map((property, idx) => (
            <PropertyCard key={property.id} property={property} index={idx} />
          ))}
        </div>
      </section>

      {/* VENDOR CTA BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <article className="animate-fade-up bg-[#0d3b2e] rounded-3xl p-8 sm:p-12 text-white flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="max-w-xl text-center lg:text-left">
            <h2 className="text-2xl sm:text-3xl font-extrabold">
              Are You a Nigerian Property Owner or Verified Agent?
            </h2>
            <p className="text-slate-200 text-sm sm:text-base mt-2">
              Complete your Nigerian KYC verification in minutes and list houses or lands for sale or rent across all 36 states and FCT.
            </p>
          </div>

          <Link
            to="/signup"
            className="px-7 py-3.5 rounded-xl bg-[#d4a843] hover:bg-[#c29735] text-white font-bold text-sm inline-flex items-center gap-2 shadow-lg transition shrink-0"
          >
            <Building2 className="w-4 h-4" />
            Register as a Vendor
          </Link>
        </article>
      </section>
    </div>
  );
}
