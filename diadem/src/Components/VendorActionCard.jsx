import { useState } from "react";
import { Link } from "react-router-dom";
import {
  BadgeCheck,
  ShieldCheck,
  MessageSquare,
  Phone,
  Video,
  Lock,
} from "lucide-react";

export default function VendorActionCard({ property }) {
  const [activeCall, setActiveCall] = useState(null);

  return (
    <aside className="space-y-6">
      <section className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-5">
        <header className="flex items-center gap-3.5 border-b border-slate-100 pb-5">
          <span className="w-14 h-14 rounded-2xl bg-[#0d3b2e] text-[#d4a843] text-xl font-extrabold flex items-center justify-center shrink-0">
            {property.vendorName.charAt(0)}
          </span>
          <span>
            <strong className="block text-base font-bold text-slate-900">
              {property.vendorName}
            </strong>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 mt-0.5">
              <BadgeCheck className="w-4 h-4 text-emerald-600" />
              NIN &amp; Age Verified Vendor
            </span>
          </span>
        </header>

        <nav className="space-y-2.5">
          <Link
            to="/messages"
            className="w-full py-3 px-4 rounded-xl bg-[#0d3b2e] hover:bg-[#145240] text-white font-bold text-sm flex items-center justify-center gap-2 transition"
          >
            <MessageSquare className="w-4 h-4 text-[#d4a843]" />
            Chat with Vendor
          </Link>

          <span className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => setActiveCall("voice")}
              className="py-2.5 px-3 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-800 font-semibold text-xs flex items-center justify-center gap-1.5 transition cursor-pointer"
            >
              <Phone className="w-4 h-4 text-[#0d3b2e]" />
              Voice Call
            </button>
            <button
              type="button"
              onClick={() => setActiveCall("video")}
              className="py-2.5 px-3 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-800 font-semibold text-xs flex items-center justify-center gap-1.5 transition cursor-pointer"
            >
              <Video className="w-4 h-4 text-[#0d3b2e]" />
              Video Call
            </button>
          </span>
        </nav>

        <footer className="pt-4 border-t border-slate-100 space-y-3">
          <Link
            to={`/escrow/${property.id}`}
            className="w-full py-3.5 px-4 rounded-xl bg-[#d4a843] hover:bg-[#c29735] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md transition"
          >
            <Lock className="w-4 h-4" />
            Pay Safely via Diadem Escrow
          </Link>
          <p className="text-[11px] text-slate-500 leading-relaxed flex items-start gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            Funds stay protected in Diadem Escrow until inspection &amp; title verification are complete.
          </p>
        </footer>
      </section>

      {activeCall && (
        <dialog
          open
          className="fixed inset-0 z-50 w-full h-full bg-black/75 flex items-center justify-center p-4"
        >
          <article className="bg-slate-900 text-white w-full max-w-md rounded-3xl p-6 text-center space-y-5 border border-white/10 shadow-2xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-xs text-[#d4a843] font-semibold">
              <ShieldCheck className="w-4 h-4" />
              Encrypted Diadem {activeCall === "video" ? "Video" : "Voice"} Call
            </span>
            <span className="w-20 h-20 rounded-full bg-[#0d3b2e] text-[#d4a843] text-2xl font-bold flex items-center justify-center mx-auto border-2 border-[#d4a843]">
              {property.vendorName.charAt(0)}
            </span>
            <h3 className="text-xl font-bold">{property.vendorName}</h3>
            <p className="text-xs text-slate-300">
              Calling verified Nigerian vendor about {property.title}...
            </p>
            <button
              type="button"
              onClick={() => setActiveCall(null)}
              className="px-6 py-2.5 rounded-full bg-red-600 hover:bg-red-700 text-white text-sm font-bold cursor-pointer"
            >
              End Call
            </button>
          </article>
        </dialog>
      )}
    </aside>
  );
}
