import { useState } from "react";
import { Clock, ShieldCheck, UserCheck } from "lucide-react";
import { NIGERIAN_STATES } from "../Data/mockData";
import { apiRequest } from "../Services/api";
import LiveSelfieCapture from "../Components/LiveSelfieCapture";
import IdDocumentCapture from "../Components/IdDocumentCapture";

export default function VendorKycForm({ kycStatus, setKycStatus, kycForm, setKycForm, onGoToUpload }) {
  const [photoFile, setPhotoFile] = useState(null);
  const [idFile, setIdFile] = useState(null);
  const [idPreview, setIdPreview] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [attestedMatch, setAttestedMatch] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const registeredUser = (() => {
    try {
      return JSON.parse(localStorage.getItem("diadem_user")) || {};
    } catch {
      return {};
    }
  })();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!photoFile) {
      setError("Please capture a live camera selfie before submitting.");
      return;
    }
    if (!idFile) {
      setError("Please snap or upload a clear photo of your Nigerian ID.");
      return;
    }
    if (kycForm.idType === "NIN Slip / Card" && !/^\d{11}$/.test(kycForm.idNumber.trim())) {
      setError("Your Nigerian NIN must be exactly 11 digits.");
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("photo", photoFile);
      formData.append("idDocument", idFile);
      formData.append("dateOfBirth", dateOfBirth);
      formData.append("stateOfOrigin", kycForm.stateOfOrigin);
      formData.append("idType", kycForm.idType);
      formData.append("idNumber", kycForm.idNumber.trim());
      formData.append("attestedMatch", String(attestedMatch));

      const data = await apiRequest("/kyc/submit", { method: "POST", body: formData });
      localStorage.setItem("diadem_user", JSON.stringify(data.user));
      setKycStatus("pending");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
      <header className="border-b border-slate-100 pb-5 mb-6">
        <span className="text-xs font-bold uppercase tracking-wider text-[#d4a843]">
          Mandatory Nigerian Identity &amp; NIN Correlation Check
        </span>
        <h2 className="text-xl sm:text-2xl font-extrabold text-[#0d3b2e] mt-1">
          Complete Vendor KYC Verification
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          Your Full Name, Date of Birth, and Live Selfie must match the details printed on your Nigerian NIN or Government ID.
        </p>
      </header>

      {/* Registered Vendor Name Banner for Correlation */}
      <div className="mb-6 p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 flex items-center gap-3">
        <UserCheck className="w-5 h-5 text-[#0d3b2e] shrink-0" />
        <div className="text-xs sm:text-sm text-slate-700">
          Verifying Identity For:{" "}
          <strong className="text-[#0d3b2e] font-extrabold">
            {registeredUser.fullName || "Registered Vendor"}
          </strong>{" "}
          <span className="text-slate-500">(Must match the full name on your NIN / ID)</span>
        </div>
      </div>

      {error && (
        <p className="mb-4 p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
          {error}
        </p>
      )}

      {kycStatus === "pending" ? (
        <article className="p-6 rounded-2xl bg-amber-50 border border-amber-200 text-center space-y-3">
          <Clock className="w-10 h-10 text-amber-600 mx-auto" />
          <h3 className="text-lg font-bold text-slate-900">
            Your Nigerian KYC &amp; NIN Correlation Are Under Review
          </h3>
          <p className="text-sm text-slate-600 max-w-md mx-auto">
            Diadem compliance is verifying that <strong>{registeredUser.fullName}</strong>, DOB (<strong>{dateOfBirth}</strong>), and your live selfie match your {kycForm.idType}.
          </p>
          <button
            type="button"
            onClick={onGoToUpload}
            className="px-5 py-2.5 rounded-xl bg-[#d4a843] text-white text-xs font-bold cursor-pointer"
          >
            Proceed to Upload Property
          </button>
        </article>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* 1. Live Camera Selfie */}
          <LiveSelfieCapture
            photoPreview={kycForm.photoPreview}
            onCapture={(file, previewUrl) => {
              setPhotoFile(file);
              setKycForm({ ...kycForm, photoName: file.name, photoPreview: previewUrl });
            }}
          />

          {/* 2. Date of Birth & Nigerian State of Origin */}
          <fieldset className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block">
              <span className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                2. Date of Birth (Must Match NIN / ID, 18+)
              </span>
              <input
                type="date"
                required
                value={dateOfBirth}
                onChange={(e) => setDateOfBirth(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm"
              />
            </label>

            <label className="block">
              <span className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                3. Nigerian State of Origin
              </span>
              <select
                required
                value={kycForm.stateOfOrigin}
                onChange={(e) => setKycForm({ ...kycForm, stateOfOrigin: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm bg-white"
              >
                <option value="">Select State of Origin</option>
                {NIGERIAN_STATES.map((st) => (
                  <option key={st} value={st}>{st}</option>
                ))}
              </select>
            </label>
          </fieldset>

          {/* 4. Nigerian ID Type & 11-Digit NIN / ID Number */}
          <fieldset className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block">
              <span className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                4. Nigerian ID Type
              </span>
              <select
                value={kycForm.idType}
                onChange={(e) => setKycForm({ ...kycForm, idType: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm bg-white"
              >
                <option value="NIN Slip / Card">National Identity Number (NIN)</option>
                <option value="Nigerian International Passport">Nigerian International Passport</option>
                <option value="Nigerian Driver's License">Nigerian Driver&apos;s License</option>
                <option value="INEC Voter's Card (PVC)">INEC Voter&apos;s Card (PVC)</option>
              </select>
            </label>

            <label className="block">
              <span className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                {kycForm.idType === "NIN Slip / Card" ? "11-Digit NIN Number" : "ID Document Number"}
              </span>
              <input
                type="text"
                required
                maxLength={kycForm.idType === "NIN Slip / Card" ? 11 : 25}
                placeholder={kycForm.idType === "NIN Slip / Card" ? "Enter 11-digit NIN" : "Enter ID number"}
                value={kycForm.idNumber}
                onChange={(e) => setKycForm({ ...kycForm, idNumber: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm"
              />
            </label>
          </fieldset>

          {/* 5. Snap Live Photo OR Upload Nigerian ID */}
          <IdDocumentCapture
            idType={kycForm.idType}
            idPreview={idPreview}
            idFileName={kycForm.idFileName}
            onSelectId={(file, preview) => {
              setIdFile(file);
              setIdPreview(preview);
              setKycForm({ ...kycForm, idFileName: file.name });
            }}
          />

          {/* Identity Correlation Attestation */}
          <label className="flex items-start gap-2.5 p-3.5 rounded-xl bg-amber-50/70 border border-amber-200 text-xs text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              required
              checked={attestedMatch}
              onChange={(e) => setAttestedMatch(e.target.checked)}
              className="mt-0.5"
            />
            <span>
              <ShieldCheck className="w-4 h-4 text-[#0d3b2e] inline mr-1" />
              I confirm that my <strong>Full Name ({registeredUser.fullName || "Vendor"})</strong>, <strong>Date of Birth</strong>, and <strong>Live Selfie</strong> match the face and details on the Nigerian ID submitted above.
            </span>
          </label>

          <button
            type="submit"
            disabled={loading}
            className="px-8 py-3.5 rounded-xl bg-[#d4a843] hover:bg-[#c29735] text-white font-bold text-sm shadow-md cursor-pointer"
          >
            {loading ? "Uploading & Verifying Correlation..." : "Submit Nigerian KYC for Verification"}
          </button>
        </form>
      )}
    </section>
  );
}
