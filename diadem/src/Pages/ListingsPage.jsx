import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, SlidersHorizontal, RotateCcw, Building2 } from "lucide-react";
import { NIGERIAN_STATES, MOCK_PROPERTIES } from "../data/mockData";
import PropertyCard from "../components/PropertyCard";
import { apiRequest } from "../Services/api";

export default function ListingsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [liveProperties, setLiveProperties] = useState([]);

  const [filters, setFilters] = useState({
    keyword: "",
    state: searchParams.get("state") || "",
    category: searchParams.get("category") || "",
    listingType: searchParams.get("type") || "",
    maxPrice: searchParams.get("maxPrice") || "",
  });

  // Fetch newly published properties from MongoDB + Cloudinary
  useEffect(() => {
    apiRequest("/properties")
      .then((data) => {
        const mapped = data.map((p) => ({
          id: p._id,
          title: p.title,
          category: p.category,
          listingType: p.listingType,
          state: p.state,
          location: p.location,
          price: p.price,
          beds: p.beds || 0,
          baths: p.baths || 0,
          sqm: p.sqm,
          titleDoc: p.titleDoc,
          vendorName: p.vendor?.fullName || "Verified Nigerian Vendor",
          vendorVerified: p.vendor?.kyc?.status === "verified",
          image: p.image || "/images/house1.jpg",
        }));
        setLiveProperties(mapped);
      })
      .catch(() => {
        // Fallback silently to mock properties if backend is offline
      });
  }, []);

  const allProperties = useMemo(
    () => [...liveProperties, ...MOCK_PROPERTIES],
    [liveProperties]
  );

  const filteredProperties = useMemo(() => {
    return allProperties.filter((item) => {
      if (
        filters.keyword &&
        !item.title.toLowerCase().includes(filters.keyword.toLowerCase()) &&
        !item.location.toLowerCase().includes(filters.keyword.toLowerCase())
      ) {
        return false;
      }
      if (filters.state && item.state !== filters.state) return false;
      if (filters.category && item.category !== filters.category) return false;
      if (filters.listingType && item.listingType !== filters.listingType) return false;
      if (filters.maxPrice && item.price > Number(filters.maxPrice)) return false;
      return true;
    });
  }, [allProperties, filters]);

  const handleReset = () => {
    setFilters({
      keyword: "",
      state: "",
      category: "",
      listingType: "",
      maxPrice: "",
    });
    setSearchParams({});
  };

  return (
    <section className="bg-slate-50 min-h-[85vh] py-10 sm:py-14">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-8">
          <span className="text-xs font-bold uppercase tracking-wider text-[#d4a843]">
            100% Verified Nigerian Vendors • Escrow Protected
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-[#0d3b2e] mt-1">
            Browse Properties Across Nigeria
          </h1>
          <p className="text-sm text-slate-600 mt-1.5">
            Filter houses and lands for sale or rent across all 36 Nigerian states and FCT.
          </p>
        </header>

        <form
          onSubmit={(e) => e.preventDefault()}
          className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-sm mb-8 space-y-4"
        >
          <header className="flex items-center justify-between border-b border-slate-100 pb-3">
            <span className="inline-flex items-center gap-2 text-sm font-bold text-[#0d3b2e]">
              <SlidersHorizontal className="w-4 h-4 text-[#d4a843]" />
              Filter Properties
            </span>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-[#0d3b2e] transition cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Filters
            </button>
          </header>

          <fieldset className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <label className="block">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                Area / Keyword
              </span>
              <span className="relative block">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="e.g. Lekki, Maitama..."
                  value={filters.keyword}
                  onChange={(e) =>
                    setFilters({ ...filters, keyword: e.target.value })
                  }
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#0d3b2e]"
                />
              </span>
            </label>

            <label className="block">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                Nigerian State
              </span>
              <select
                value={filters.state}
                onChange={(e) => setFilters({ ...filters, state: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:border-[#0d3b2e]"
              >
                <option value="">All 36 States &amp; FCT</option>
                {NIGERIAN_STATES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                Category
              </span>
              <select
                value={filters.category}
                onChange={(e) =>
                  setFilters({ ...filters, category: e.target.value })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:border-[#0d3b2e]"
              >
                <option value="">Houses &amp; Lands</option>
                <option value="House">Houses</option>
                <option value="Land">Lands</option>
              </select>
            </label>

            <label className="block">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                Listing Type
              </span>
              <select
                value={filters.listingType}
                onChange={(e) =>
                  setFilters({ ...filters, listingType: e.target.value })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:border-[#0d3b2e]"
              >
                <option value="">For Sale or Rent</option>
                <option value="Sale">For Sale</option>
                <option value="Rent">For Rent</option>
              </select>
            </label>

            <label className="block">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                Max Budget (₦)
              </span>
              <select
                value={filters.maxPrice}
                onChange={(e) =>
                  setFilters({ ...filters, maxPrice: e.target.value })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:border-[#0d3b2e]"
              >
                <option value="">Any Price (₦)</option>
                <option value="10000000">Up to ₦10,000,000</option>
                <option value="50000000">Up to ₦50,000,000</option>
                <option value="150000000">Up to ₦150,000,000</option>
                <option value="500000000">Up to ₦500,000,000+</option>
              </select>
            </label>
          </fieldset>
        </form>

        <p className="text-sm font-semibold text-slate-700 mb-5">
          Showing{" "}
          <strong className="text-[#0d3b2e]">{filteredProperties.length}</strong>{" "}
          verified {filteredProperties.length === 1 ? "property" : "properties"}
          {filters.state ? ` in ${filters.state}` : " across Nigeria"}
        </p>

        {filteredProperties.length > 0 ? (
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {filteredProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </section>
        ) : (
          <article className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
            <Building2 className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-slate-900">
              No properties match those exact filters
            </h3>
            <p className="text-sm text-slate-500 mt-1 mb-5">
              Try clearing your filters or selecting another Nigerian state.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="px-6 py-2.5 rounded-xl bg-[#0d3b2e] text-white text-sm font-semibold cursor-pointer"
            >
              Show All Properties
            </button>
          </article>
        )}
      </main>
    </section>
  );
}
