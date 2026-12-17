import { Loader2, Copy } from "lucide-react";

export default function VirtualTransferBox({
  loading,
  virtualAccount,
  formattedExactAmount,
  copied,
  onCopy,
}) {
  if (loading || !virtualAccount) {
    return (
      <article className="p-5 sm:p-6 rounded-2xl bg-slate-50 border border-slate-200 flex items-center gap-2 text-sm text-slate-600">
        <Loader2 className="w-4 h-4 animate-spin text-[#0d3b2e]" />
        Generating unique escrow bank account...
      </article>
    );
  }

  return (
    <article className="p-5 sm:p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
        <div>
          <span className="text-[11px] font-bold uppercase text-slate-500 block">
            Transfer Exact Amount
          </span>
          <strong className="text-xl font-extrabold text-[#0d3b2e]">
            {formattedExactAmount}
          </strong>
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold">
          <Loader2 className="w-3.5 h-3.5 animate-spin" />
          Listening for Transfer...
        </span>
      </div>

      <div className="space-y-2 text-sm">
        <p>
          <span className="text-slate-500">Bank Name:</span>{" "}
          <strong>{virtualAccount.bankName}</strong>
        </p>
        <p className="flex items-center gap-2">
          <span className="text-slate-500">Account Number:</span>{" "}
          <strong className="text-base tracking-wider text-slate-900">
            {virtualAccount.accountNumber}
          </strong>
          <button
            type="button"
            onClick={onCopy}
            className="px-2.5 py-1 rounded-lg bg-white border border-slate-300 text-xs font-bold text-[#0d3b2e] inline-flex items-center gap-1 cursor-pointer"
          >
            <Copy className="w-3 h-3" />
            {copied ? "Copied!" : "Copy"}
          </button>
        </p>
        <p>
          <span className="text-slate-500">Account Name:</span>{" "}
          <strong>{virtualAccount.accountName}</strong>
        </p>
      </div>

      <p className="text-xs text-slate-600 bg-white p-3 rounded-xl border border-slate-200">
        Transfer <strong>exactly {formattedExactAmount}</strong> from any Nigerian bank app. This screen confirms automatically within seconds once received.
      </p>
    </article>
  );
}
