import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Crown,
  ShieldCheck,
  Building2,
  PlusCircle,
  MessageSquare,
  Wallet,
  CheckCircle2,
  Clock,
  MapPin,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { MOCK_PROPERTIES } from "../data/mockData";
import VendorKycForm from "./VendorKycForm";
import VendorPropertiesForm from "./VendorPropertiesForm";

export default function VendorDashboard() {
  const [activeTab, setActiveTab] = useState("kyc");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [kycStatus, setKycStatus] = useState("unverified");
  const [kycForm, setKycForm] = useState({
    photoPreview: "",
    photoName: "",
    age: "",
    stateOfOrigin: "",
    idType: "NIN Slip / Card",
    idNumber: "",
    idFileName: "",
  });
  const [myProperties, setMyProperties] = useState(MOCK_PROPERTIES.slice(0, 2));

  const formatNaira = (amount) =>
    new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      maximumFractionDigits: 0,
    }).format(amount);

  const navItems = [
    { id: "kyc", label: "KYC Verification", icon: ShieldCheck },
    { id: "listings", label: "My Properties", icon: Building2 },
    { id: "new-property", label: "Upload Property", icon: PlusCircle },
  ];

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col lg:flex-row">
      {/* MOBILE TOP BAR */}
      <header className="lg:hidden bg-[#0d3b2e] text-white px-4 py-3.5 flex items-center justify-between sticky top-0 z-40">
        <Link to="/" className="flex items-center gap-2">
          <Crown className="w-6 h-6 text-[#d4a843]" />
          <span className="font-bold text-lg">Diadem Vendor</span>
        </Link>
        <button
          type="button"
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 rounded-lg bg-white/10"
        >
          {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </header>

      {/* EMERALD SIDEBAR */}
      <aside
        className={`${
          sidebarOpen ? "block" : "hidden"
        } lg:flex lg:w-64 bg-[#0d3b2e] text-white flex-col justify-between shrink-0`}
      >
        <section>
          <Link
            to="/"
            className="hidden lg:flex items-center gap-2.5 px-6 py-6 border-b border-white/10"
          >
            <Crown className="w-7 h-7 text-[#d4a843]" />
            <span>
              <strong className="text-xl font-bold block leading-none">Diadem</strong>
              <small className="text-[11px] text-[#d4a843] uppercase tracking-wider font-semibold">
                Vendor Portal
              </small>
            </span>
          </Link>

          <nav className="p-4 space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.id);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition cursor-pointer ${
                    active
                      ? "bg-[#d4a843] text-[#0d3b2e] shadow-sm"
                      : "text-slate-200 hover:bg-white/10"
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  {item.label}
                </button>
              );
            })}

            <Link
              to="/messages"
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-200 hover:bg-white/10 transition"
            >
              <MessageSquare className="w-4 h-4 shrink-0" />
              Buyer Chats &amp; Calls
            </Link>

            <Link
              to="/escrow/1"
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-200 hover:bg-white/10 transition"
            >
              <Wallet className="w-4 h-4 shrink-0" />
              Escrow Payouts
            </Link>
          </nav>
        </section>

        <footer className="p-4 border-t border-white/10">
          <Link
            to="/signin"
            className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm text-slate-300 hover:bg-white/10 transition"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </Link>
        </footer>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 p-4 sm:p-8 lg:p-10 max-w-5xl">
        {/* TOP HEADER */}
        <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 mb-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
          <span>
            <h1 className="text-xl sm:text-2xl font-extrabold text-[#0d3b2e]">
              Welcome, Chinedu Okafor
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Manage your Nigerian identity verification, property listings, and escrow payouts.
            </p>
          </span>

          <span>
            {kycStatus === "verified" && (
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                Verified Nigerian Vendor
              </span>
            )}
            {kycStatus === "pending" && (
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200">
                <Clock className="w-4 h-4 text-amber-600" />
                KYC Under Admin Review
              </span>
            )}
            {kycStatus === "unverified" && (
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-red-50 text-red-700 border border-red-200">
                <ShieldCheck className="w-4 h-4 text-red-600" />
                KYC Verification Required
              </span>
            )}
          </span>
        </section>

        {activeTab === "kyc" && (
          <VendorKycForm
            kycStatus={kycStatus}
            setKycStatus={setKycStatus}
            kycForm={kycForm}
            setKycForm={setKycForm}
            onGoToUpload={() => setActiveTab("new-property")}
          />
        )}

        {activeTab === "listings" && (
          <section className="space-y-5">
            <header className="flex items-center justify-between">
              <h2 className="text-xl font-extrabold text-[#0d3b2e]">
                My Listed Properties ({myProperties.length})
              </h2>
              <button
                type="button"
                onClick={() => setActiveTab("new-property")}
                className="px-4 py-2.5 rounded-xl bg-[#0d3b2e] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <PlusCircle className="w-4 h-4 text-[#d4a843]" />
                Add New Property
              </button>
            </header>

            <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {myProperties.map((prop) => (
                <article
                  key={prop.id}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm"
                >
                  <img
                    src={prop.image}
                    alt={prop.title}
                    className="w-full h-44 object-cover"
                  />
                  <span className="block p-5">
                    <span className="flex items-center justify-between text-xs mb-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#0d3b2e] text-white font-bold">
                        For {prop.listingType} • {prop.category}
                      </span>
                      <span className="text-emerald-700 font-semibold">
                        Title: {prop.titleDoc}
                      </span>
                    </span>
                    <h3 className="font-bold text-slate-900">{prop.title}</h3>
                    <p className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                      <MapPin className="w-3.5 h-3.5 text-[#d4a843]" />
                      {prop.location}
                    </p>
                    <p className="text-lg font-extrabold text-[#0d3b2e] mt-3">
                      {formatNaira(prop.price)}
                    </p>
                  </span>
                </article>
              ))}
            </section>
          </section>
        )}

        {activeTab === "new-property" && (
          <VendorPropertiesForm
            kycStatus={kycStatus}
            onPublish={(created) => {
              setMyProperties([created, ...myProperties]);
              setActiveTab("listings");
            }}
          />
        )}
      </main>
    </div>
  );
}
