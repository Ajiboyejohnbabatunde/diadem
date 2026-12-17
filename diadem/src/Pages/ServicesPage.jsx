import { Link } from "react-router-dom";
import {
  ShieldCheck,
  BadgeCheck,
  Video,
  FileCheck2,
  Building2,
  Lock,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

export default function ServicesPage() {
  const services = [
    {
      icon: Lock,
      title: "100% Company-Held Escrow Payments",
      desc: "Buyers and renters never transfer Naira directly to unverified strangers. Diadem holds your payment securely in escrow and only releases funds to the vendor after property inspection and title confirmation.",
      points: [
        "Supports Nigerian Bank Transfers, Paystack/Verve/Visa & USSD",
        "Full refund protection if documents fail verification",
      ],
    },
    {
      icon: BadgeCheck,
      title: "Mandatory Nigerian Vendor KYC Verification",
      desc: "Every property owner or agent on Diadem undergoes strict identity screening before listing houses or lands across Nigeria.",
      points: [
        "Live selfie/passport photo & 18+ age verification",
        "State of origin & valid Nigerian ID (NIN, Passport, Driver's License, or PVC)",
      ],
    },
    {
      icon: Video,
      title: "In-App Chat, Voice & Live Video Calls",
      desc: "Connect directly with verified Nigerian vendors inside Diadem without exposing your personal phone number until you are ready.",
      points: [
        "Encrypted real-time text messaging & voice calls",
        "Live video walkthroughs for diaspora & out-of-state buyers",
      ],
    },
    {
      icon: FileCheck2,
      title: "Nigerian Land & House Title Verification",
      desc: "We display clear title documentation upfront on every listing so you know the exact legal status before committing a kobo.",
      points: [
        "Certificate of Occupancy (C of O) & Right of Occupancy (R of O)",
        "Governor's Consent, Deed of Assignment & Excision/Gazette checks",
      ],
    },
  ];

  return (
    <section className="bg-slate-50 min-h-screen">
      {/* Hero Banner */}
      <header className="bg-[#0d3b2e] text-white py-14 sm:py-20 px-4 sm:px-6 lg:px-8">
        <main className="max-w-4xl mx-auto text-center">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-[#d4a843]/40 text-[#d4a843] text-xs font-bold uppercase tracking-wider mb-4">
            <ShieldCheck className="w-4 h-4" />
            Built for Safe Nigerian Real Estate
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Our Services &amp;{" "}
            <span className="text-[#d4a843]">Buyer Protection</span>
          </h1>
          <p className="mt-4 text-sm sm:text-base text-slate-200 max-w-2xl mx-auto leading-relaxed">
            Diadem eliminates real estate fraud across all 36 states and FCT by combining verified Nigerian vendors, live in-app video inspections, and escrow-backed Naira payments.
          </p>
        </main>
      </header>

      {/* Services Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-14">
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {services.map((srv) => {
            const Icon = srv.icon;
            return (
              <article
                key={srv.title}
                className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm hover:shadow-md transition flex flex-col justify-between"
              >
                <span>
                  <span className="w-12 h-12 rounded-2xl bg-[#0d3b2e] text-[#d4a843] flex items-center justify-center mb-5">
                    <Icon className="w-6 h-6" />
                  </span>
                  <h2 className="text-xl font-extrabold text-slate-900">
                    {srv.title}
                  </h2>
                  <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">
                    {srv.desc}
                  </p>
                </span>

                <ul className="mt-5 pt-5 border-t border-slate-100 space-y-2">
                  {srv.points.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2 text-xs sm:text-sm font-medium text-slate-700"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </section>

        {/* Bottom CTA Banner */}
        <article className="bg-[#0d3b2e] rounded-3xl p-8 sm:p-12 text-white flex flex-col lg:flex-row items-center justify-between gap-6 text-center lg:text-left">
          <span className="max-w-xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold">
              Ready to Buy, Rent, or List a Verified Property?
            </h2>
            <p className="text-sm sm:text-base text-slate-200 mt-2">
              Browse verified houses and lands across Nigeria or register as a KYC-verified vendor today.
            </p>
          </span>

          <nav className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto shrink-0">
            <Link
              to="/listings"
              className="px-6 py-3.5 rounded-xl bg-[#d4a843] hover:bg-[#c29735] text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition"
            >
              <Building2 className="w-4 h-4" />
              Browse Properties
            </Link>
            <Link
              to="/signup"
              className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition"
            >
              Become a Vendor
              <ArrowRight className="w-4 h-4 text-[#d4a843]" />
            </Link>
          </nav>
        </article>
      </main>
    </section>
  );
}
import { io } from "socket.io-client";

const BACKEND_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export const API_BASE = `${BACKEND_URL}/api`;
export const SOCKET_URL = BACKEND_URL;

export const socket = io(SOCKET_URL, { autoConnect: false });

export function getAuthHeaders(isFormData = false) {
  const token = localStorage.getItem("diadem_token");
  const headers = {};
  if (token) headers.Authorization = `Bearer ${token}`;
  if (!isFormData) headers["Content-Type"] = "application/json";
  return headers;
}

export async function apiRequest(endpoint, options = {}) {
  const isFormData = options.body instanceof FormData;
  const res = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers: {
      ...getAuthHeaders(isFormData),
      ...(options.headers || {}),
    },
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Request failed");
  return data;
}
