import { Wallet, CheckCircle2, ArrowUpRight } from "lucide-react";

export default function AdminEscrowTable({ escrows, onReleaseEscrow }) {
  const formatNaira = (amount) =>
    new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      maximumFractionDigits: 0,
    }).format(amount || 0);

  return (
    <section className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
      <header className="p-6 border-b border-slate-100 flex items-center justify-between">
        <span>
          <h2 className="text-lg font-extrabold text-[#0d3b2e] flex items-center gap-2">
            <Wallet className="w-5 h-5 text-[#d4a843]" />
            Diadem Escrow Ledger ({escrows.length})
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Verify buyer deposits and disburse Naira payouts to verified Nigerian vendors.
          </p>
        </span>
      </header>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500">
              <th className="py-3.5 px-5">Property &amp; Reference</th>
              <th className="py-3.5 px-4">Buyer</th>
              <th className="py-3.5 px-4">Amount (₦)</th>
              <th className="py-3.5 px-4">Method</th>
              <th className="py-3.5 px-4">Status</th>
              <th className="py-3.5 px-5 text-right">Payout Action</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {escrows.map((item) => (
              <tr key={item._id} className="hover:bg-slate-50/70 transition">
                <td className="py-4 px-5">
                  <strong className="block font-bold text-slate-900">
                    {item.propertyTitle}
                  </strong>
                  <small className="text-xs text-slate-400">
                    Ref: {item.reference}
                  </small>
                </td>

                <td className="py-4 px-4 text-xs font-semibold text-slate-700">
                  {item.buyerName}
                </td>

                <td className="py-4 px-4 font-extrabold text-[#0d3b2e]">
                  {formatNaira(item.amountNaira)}
                </td>

                <td className="py-4 px-4 text-xs text-slate-600">
                  {item.paymentMethod}
                </td>

                <td className="py-4 px-4">
                  {item.escrowStatus === "RELEASED_TO_VENDOR" ? (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      Released to Vendor
                    </span>
                  ) : (
                    <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200">
                      Held in Escrow
                    </span>
                  )}
                </td>

                <td className="py-4 px-5 text-right">
                  {item.escrowStatus !== "RELEASED_TO_VENDOR" ? (
                    <button
                      type="button"
                      onClick={() => onReleaseEscrow(item._id)}
                      className="px-3.5 py-1.5 rounded-lg bg-[#d4a843] hover:bg-[#c29735] text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer transition"
                    >
                      Release Escrow
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <span className="text-xs text-slate-400 font-medium">
                      Disbursed
                    </span>
                  )}
                </td>
              </tr>
            ))}

            {escrows.length === 0 && (
              <tr>
                <td colSpan="6" className="py-10 text-center text-sm text-slate-400">
                  No escrow deposits recorded yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
