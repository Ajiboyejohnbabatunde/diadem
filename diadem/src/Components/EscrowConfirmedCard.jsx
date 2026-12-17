import { Link } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";

export default function EscrowConfirmedCard({
  escrowRef,
  escrowStep,
  setEscrowStep,
  formattedExactAmount,
  property,
}) {
  return (
    <article className="p-6 sm:p-8 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-4">
      <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
      <span className="inline-block px-3 py-1 rounded-full bg-white border border-emerald-200 text-xs font-bold text-[#0d3b2e]">
        Auto-Verified Ref: {escrowRef}
      </span>
      <h2 className="text-xl font-extrabold text-[#0d3b2e]">
        {escrowStep === 3
          ? "Funds Released to Verified Vendor!"
          : "Exact Payment Approved & Confirmed Automatically!"}
      </h2>
      <p className="text-sm text-slate-700 max-w-md mx-auto leading-relaxed">
        {escrowStep === 1 &&
          `Your exact ${formattedExactAmount} deposit for ${property.title} has been debited and locked in Diadem Escrow.`}
        {escrowStep === 2 &&
          "Inspection & title documents verified! Click below to authorize Diadem to release payout to the vendor."}
        {escrowStep === 3 &&
          `Transaction complete! Diadem has disbursed funds to ${property.vendorName}.`}
      </p>

      <nav className="pt-2 flex flex-wrap justify-center gap-3">
        {escrowStep === 1 && (
          <button
            type="button"
            onClick={() => setEscrowStep(2)}
            className="px-5 py-2.5 rounded-xl bg-[#0d3b2e] text-white text-xs font-bold cursor-pointer"
          >
            Confirm Inspection &amp; Title Verified
          </button>
        )}
        {escrowStep === 2 && (
          <button
            type="button"
            onClick={() => setEscrowStep(3)}
            className="px-5 py-2.5 rounded-xl bg-[#d4a843] text-white text-xs font-bold cursor-pointer"
          >
            Authorize Payout to Vendor
          </button>
        )}
        <Link
          to="/messages"
          className="px-5 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-800 text-xs font-bold"
        >
          Message Vendor in Chat
        </Link>
      </nav>
    </article>
  );
}
