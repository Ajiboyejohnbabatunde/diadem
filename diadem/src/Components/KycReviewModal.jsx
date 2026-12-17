import { X, CheckCircle2, Trash2, ShieldCheck, Camera, FileCheck2 } from "lucide-react";

export default function KycReviewModal({ vendor, onClose, onApprove, onReject }) {
  if (!vendor) return null;

  return (
    <dialog
      open
      className="fixed inset-0 z-50 w-full h-full bg-black/75 flex items-center justify-center p-4 overflow-y-auto"
    >
      <article className="bg-white w-full max-w-3xl rounded-3xl border border-slate-200 shadow-2xl overflow-hidden my-8">
        {/* Header */}
        <header className="bg-[#0d3b2e] text-white px-6 py-5 flex items-center justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#d4a843]">
              <ShieldCheck className="w-4 h-4" /> Side-by-Side KYC Correlation Audit
            </span>
            <h3 className="text-xl font-extrabold mt-0.5">{vendor.name}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </header>

        {/* Body */}
        <div className="p-6 space-y-6">
          {/* Metadata Grid */}
          <dl className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs">
            <div>
              <dt className="text-slate-500 font-semibold">Registered Full Name</dt>
              <dd className="font-bold text-slate-900 mt-0.5">{vendor.name}</dd>
            </div>
            <div>
              <dt className="text-slate-500 font-semibold">Date of Birth &amp; Age</dt>
              <dd className="font-bold text-slate-900 mt-0.5">
                {vendor.dateOfBirth} ({vendor.age} yrs)
              </dd>
            </div>
            <div>
              <dt className="text-slate-500 font-semibold">State of Origin</dt>
              <dd className="font-bold text-slate-900 mt-0.5">{vendor.stateOfOrigin}</dd>
            </div>
            <div>
              <dt className="text-slate-500 font-semibold">{vendor.idType}</dt>
              <dd className="font-bold text-[#0d3b2e] mt-0.5">{vendor.idNumber}</dd>
            </div>
          </dl>

          {/* Side-by-Side Photo Comparison */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Left: Live Camera Selfie */}
            <figure className="border border-slate-200 rounded-2xl p-4 bg-slate-50 space-y-2.5">
              <figcaption className="text-xs font-bold text-[#0d3b2e] flex items-center gap-1.5">
                <Camera className="w-4 h-4 text-[#d4a843]" />
                1. Live Camera Selfie Capture
              </figcaption>
              {vendor.photoUrl ? (
                <img
                  src={vendor.photoUrl}
                  alt="Vendor Live Selfie"
                  className="w-full h-60 object-cover rounded-xl border border-slate-300 bg-white"
                />
              ) : (
                <div className="w-full h-60 rounded-xl bg-white border border-dashed border-slate-300 flex items-center justify-center text-xs text-slate-400">
                  No live selfie uploaded yet
                </div>
              )}
            </figure>

            {/* Right: Snapped / Uploaded Nigerian ID Card */}
            <figure className="border border-slate-200 rounded-2xl p-4 bg-slate-50 space-y-2.5">
              <figcaption className="text-xs font-bold text-[#0d3b2e] flex items-center gap-1.5">
                <FileCheck2 className="w-4 h-4 text-[#d4a843]" />
                2. Nigerian ID ({vendor.idType})
              </figcaption>
              {vendor.idDocumentUrl ? (
                <a
                  href={vendor.idDocumentUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="block group"
                  title="Click to open full resolution ID"
                >
                  <img
                    src={vendor.idDocumentUrl}
                    alt="Vendor Nigerian ID"
                    className="w-full h-60 object-cover rounded-xl border border-slate-300 bg-white group-hover:opacity-90 transition"
                  />
                </a>
              ) : (
                <div className="w-full h-60 rounded-xl bg-white border border-dashed border-slate-300 flex items-center justify-center text-xs text-slate-400">
                  No ID document uploaded yet
                </div>
              )}
            </figure>
          </section>

          <p className="text-xs text-slate-600 bg-amber-50 border border-amber-200 p-3.5 rounded-xl">
            <strong>Correlation Checklist:</strong> Confirm that (1) the face in the Live Selfie matches the face on the Nigerian ID, (2) the Full Name matches <strong>{vendor.name}</strong>, and (3) the Date of Birth matches <strong>{vendor.dateOfBirth}</strong>.
          </p>
        </div>

        {/* Footer Actions */}
        <footer className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              onReject(vendor.id);
              onClose();
            }}
            className="px-4 py-2.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
            Reject &amp; Remove Account
          </button>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-700 text-xs font-bold cursor-pointer"
            >
              Close
            </button>
            {vendor.status !== "Verified" && (
              <button
                type="button"
                onClick={() => {
                  onApprove(vendor.id);
                  onClose();
                }}
                className="px-5 py-2.5 rounded-xl bg-[#0d3b2e] hover:bg-[#145240] text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-sm cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4 text-[#d4a843]" />
                Approve &amp; Verify Vendor
              </button>
            )}
          </div>
        </footer>
      </article>
    </dialog>
  );
}
