import { BadgeCheck, MapPin, ShieldCheck, CheckCircle2, Clock } from "lucide-react";

export default function EscrowSummaryCard({ property, escrowStep }) {
  const formatNaira = (amount) =>
    new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      maximumFractionDigits: 0,
    }).format(amount);

  const serviceFee = Math.round(property.price * 0.015);
  const totalAmount = property.price + serviceFee;

  const steps = [
    { id: 1, title: "Buyer Pays Diadem Escrow", desc: "Funds secured in Diadem holding account" },
    { id: 2, title: "Inspection & Title Verification", desc: "Physical/virtual check & C of O verification" },
    { id: 3, title: "Diadem Pays Verified Vendor", desc: "Released to vendor after buyer approval" },
  ];

  return (
    <aside className="space-y-6">
      <section className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-5">
        <figure className="flex items-center gap-4 border-b border-slate-100 pb-5">
          <img
            src={property.image}
            alt={property.title}
            className="w-20 h-20 rounded-2xl object-cover shrink-0"
          />
          <span>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700">
              <BadgeCheck className="w-3.5 h-3.5 text-emerald-600" />
              Verified Nigerian Vendor
            </span>
            <h3 className="font-bold text-sm text-slate-900 line-clamp-1 mt-0.5">
              {property.title}
            </h3>
            <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
              <MapPin className="w-3.5 h-3.5 text-[#d4a843]" />
              {property.location}
            </p>
          </span>
        </figure>

        {/* Naira Breakdown */}
        <ul className="space-y-2.5 text-sm border-b border-slate-100 pb-5">
          <li className="flex justify-between text-slate-600">
            <span>Property Price ({property.listingType})</span>
            <strong className="text-slate-900">{formatNaira(property.price)}</strong>
          </li>
          <li className="flex justify-between text-slate-600">
            <span>Diadem Escrow Protection (1.5%)</span>
            <strong className="text-slate-900">{formatNaira(serviceFee)}</strong>
          </li>
          <li className="flex justify-between text-base font-extrabold text-[#0d3b2e] pt-2 border-t border-slate-100">
            <span>Total Escrow Deposit</span>
            <span>{formatNaira(totalAmount)}</span>
          </li>
        </ul>

        {/* 3-Step Escrow Release Tracker */}
        <section className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Escrow Protection Status
          </h4>
          <ul className="space-y-3">
            {steps.map((step) => {
              const completed = escrowStep >= step.id;
              return (
                <li key={step.id} className="flex items-start gap-2.5">
                  {completed ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <Clock className="w-4 h-4 text-slate-300 shrink-0 mt-0.5" />
                  )}
                  <span>
                    <strong className={`block text-xs font-bold ${completed ? "text-slate-900" : "text-slate-400"}`}>
                      {step.id}. {step.title}
                    </strong>
                    <small className="block text-[11px] text-slate-500">
                      {step.desc}
                    </small>
                  </span>
                </li>
              );
            })}
          </ul>
        </section>

        <p className="p-3 rounded-xl bg-emerald-50 border border-emerald-100 text-[11px] text-emerald-900 flex items-start gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
          100% Refund Guarantee if property documents fail verification.
        </p>
      </section>
    </aside>
  );
}
