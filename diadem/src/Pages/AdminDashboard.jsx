import { useState, useEffect } from "react";
import { ShieldCheck, Users, Building2, Wallet, Clock } from "lucide-react";
import AdminAccountTable from "../Components/AdminAccountTable";
import AdminEscrowTable from "../Components/AdminEscrowTable";
import { apiRequest } from "../Services/api";

export default function AdminDashboard() {
  const [accounts, setAccounts] = useState([]);
  const [escrows, setEscrows] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([apiRequest("/admin/users"), apiRequest("/escrow")])
      .then(([users, escrowRecords]) => {
        setAccounts(
          users.map((u) => ({
            id: u._id,
            name: u.fullName,
            email: u.email,
            phone: u.phone,
            role: u.role === "vendor" ? "Vendor" : u.role === "admin" ? "Admin" : "User",
            dateOfBirth: u.kyc?.dateOfBirth || "Not provided",
            age: u.kyc?.age || "—",
            stateOfOrigin: u.kyc?.stateOfOrigin || "—",
            idType: u.kyc?.idType || "—",
            idNumber: u.kyc?.idNumber || "—",
            photoUrl: u.kyc?.photoUrl || "",
            idDocumentUrl: u.kyc?.idDocumentUrl || "",
            status: u.kyc?.status === "verified" ? "Verified" : "Pending",
          }))
        );
        setEscrows(escrowRecords);
      })
      .catch((err) => setError(err.message));
  }, []);

  const handleApproveKyc = async (id) => {
    try {
      await apiRequest(`/admin/users/${id}/approve-kyc`, { method: "PATCH" });
      setAccounts(
        accounts.map((acc) => (acc.id === id ? { ...acc, status: "Verified" } : acc))
      );
    } catch (err) {
      setError(err.message);
    }
  };

  const handleRemoveAccount = async (id) => {
    try {
      await apiRequest(`/admin/users/${id}`, { method: "DELETE" });
      setAccounts(accounts.filter((acc) => acc.id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  const handleReleaseEscrow = async (escrowId) => {
    try {
      const res = await apiRequest(`/escrow/${escrowId}/release`, {
        method: "PATCH",
      });
      setEscrows(
        escrows.map((item) => (item._id === escrowId ? res.escrow : item))
      );
    } catch (err) {
      setError(err.message);
    }
  };

  const vendorCount = accounts.filter((a) => a.role === "Vendor").length;
  const userCount = accounts.filter((a) => a.role === "User").length;
  const pendingKycCount = accounts.filter(
    (a) => a.role === "Vendor" && a.status !== "Verified"
  ).length;

  const heldTotalNaira = escrows
    .filter((e) => e.escrowStatus !== "RELEASED_TO_VENDOR")
    .reduce((sum, e) => sum + (e.amountNaira || 0), 0);

  const formattedHeldTotal = new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(heldTotalNaira);

  return (
    <section className="bg-slate-100 min-h-screen py-8 sm:py-12">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <header className="bg-[#0d3b2e] text-white rounded-3xl p-6 sm:p-8 shadow-md">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#d4a843]">
            <ShieldCheck className="w-4 h-4" /> Super Admin Governance
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold mt-1">
            Diadem Control Center
          </h1>
          <p className="text-xs sm:text-sm text-slate-200 mt-1">
            Compare vendor Live Selfies against Nigerian ID cards, manage escrow payouts, and remove accounts.
          </p>
        </header>

        {error && (
          <p className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs font-semibold text-amber-900">
            {error}
          </p>
        )}

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <li className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <Building2 className="w-6 h-6 text-[#0d3b2e] mb-2" />
            <small className="text-xs text-slate-500 block">Active Vendors</small>
            <strong className="text-2xl font-extrabold text-slate-900">
              {vendorCount}
            </strong>
          </li>

          <li className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <Users className="w-6 h-6 text-[#0d3b2e] mb-2" />
            <small className="text-xs text-slate-500 block">Buyers &amp; Renters</small>
            <strong className="text-2xl font-extrabold text-slate-900">
              {userCount}
            </strong>
          </li>

          <li className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <Clock className="w-6 h-6 text-amber-600 mb-2" />
            <small className="text-xs text-slate-500 block">Pending Vendor KYC</small>
            <strong className="text-2xl font-extrabold text-slate-900">
              {pendingKycCount}
            </strong>
          </li>

          <li className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <Wallet className="w-6 h-6 text-[#d4a843] mb-2" />
            <small className="text-xs text-slate-500 block">
              Held in Diadem Escrow
            </small>
            <strong className="text-xl sm:text-2xl font-extrabold text-[#0d3b2e]">
              {formattedHeldTotal}
            </strong>
          </li>
        </ul>

        <AdminEscrowTable
          escrows={escrows}
          onReleaseEscrow={handleReleaseEscrow}
        />

        <AdminAccountTable
          accounts={accounts}
          onApproveKyc={handleApproveKyc}
          onRemoveAccount={handleRemoveAccount}
        />
      </main>
    </section>
  );
}
