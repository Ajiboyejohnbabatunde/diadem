import { useState } from "react";
import { BadgeCheck, Clock, Trash2, Eye } from "lucide-react";
import KycReviewModal from "./KycReviewModal";

export default function AdminAccountTable({
  accounts,
  onApproveKyc,
  onRemoveAccount,
}) {
  const [selectedVendor, setSelectedVendor] = useState(null);

  return (
    <section className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
      <header className="p-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <span>
          <h2 className="text-lg font-extrabold text-[#0d3b2e]">
            Registered Users &amp; Nigerian Vendors ({accounts.length})
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Click &quot;Inspect KYC&quot; to compare Live Selfie vs. Nigerian ID card, Name, and DOB before approving.
          </p>
        </span>
      </header>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500">
              <th className="py-3.5 px-5">Full Name &amp; Email</th>
              <th className="py-3.5 px-4">Role</th>
              <th className="py-3.5 px-4">Nigerian KYC Info</th>
              <th className="py-3.5 px-4">Status</th>
              <th className="py-3.5 px-5 text-right">Admin Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {accounts.map((acc) => (
              <tr key={acc.id} className="hover:bg-slate-50/70 transition">
                <td className="py-4 px-5 flex items-center gap-3">
                  {acc.photoUrl ? (
                    <img
                      src={acc.photoUrl}
                      alt={acc.name}
                      className="w-10 h-10 rounded-full object-cover border border-slate-200 shrink-0"
                    />
                  ) : (
                    <span className="w-10 h-10 rounded-full bg-[#0d3b2e] text-[#d4a843] font-bold flex items-center justify-center shrink-0">
                      {acc.name.charAt(0)}
                    </span>
                  )}
                  <span>
                    <strong className="block font-bold text-slate-900">
                      {acc.name}
                    </strong>
                    <small className="text-xs text-slate-500">{acc.email}</small>
                  </span>
                </td>

                <td className="py-4 px-4">
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                      acc.role === "Vendor"
                        ? "bg-amber-50 text-amber-800 border border-amber-200"
                        : "bg-slate-100 text-slate-700"
                    }`}
                  >
                    {acc.role}
                  </span>
                </td>

                <td className="py-4 px-4 text-xs text-slate-600">
                  {acc.role === "Vendor" ? (
                    <span>
                      <strong>{acc.stateOfOrigin}</strong> • DOB: {acc.dateOfBirth} •{" "}
                      {acc.idType}
                    </span>
                  ) : (
                    <span className="text-slate-400">Buyer / Renter Account</span>
                  )}
                </td>

                <td className="py-4 px-4">
                  {acc.status === "Verified" ? (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                      <BadgeCheck className="w-4 h-4 text-emerald-600" />
                      Verified
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-700">
                      <Clock className="w-4 h-4 text-amber-600" />
                      Pending KYC
                    </span>
                  )}
                </td>

                <td className="py-4 px-5 text-right">
                  <span className="inline-flex items-center justify-end gap-2">
                    {acc.role === "Vendor" && (
                      <button
                        type="button"
                        onClick={() => setSelectedVendor(acc)}
                        className="px-3 py-1.5 rounded-lg bg-[#0d3b2e] hover:bg-[#145240] text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5 text-[#d4a843]" />
                        Inspect KYC
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => onRemoveAccount(acc.id)}
                      className="px-3 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Remove
                    </button>
                  </span>
                </td>
              </tr>
            ))}

            {accounts.length === 0 && (
              <tr>
                <td colSpan="5" className="py-10 text-center text-sm text-slate-400">
                  No registered accounts remaining.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <KycReviewModal
        vendor={selectedVendor}
        onClose={() => setSelectedVendor(null)}
        onApprove={onApproveKyc}
        onReject={onRemoveAccount}
      />
    </section>
  );
}
