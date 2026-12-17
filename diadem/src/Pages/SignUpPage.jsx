import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Crown, UserCheck, Building2, ShieldCheck, Eye, EyeOff, ArrowRight, CheckCircle2 } from "lucide-react";
import { apiRequest } from "../Services/api";

export default function SignUpPage() {
  const navigate = useNavigate();
  const [role, setRole] = useState("user");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ fullName: "", email: "", phone: "", password: "", agree: false });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await apiRequest("/auth/signup", {
        method: "POST",
        body: JSON.stringify({ ...form, role }),
      });
      localStorage.setItem("diadem_token", data.token);
      localStorage.setItem("diadem_user", JSON.stringify(data.user));
      navigate(data.user.role === "vendor" ? "/vendor/dashboard" : "/listings");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[85vh] bg-slate-50 py-10 px-4 flex items-center justify-center">
      <div className="max-w-2xl w-full bg-white rounded-3xl shadow-xl border border-slate-200 p-6 sm:p-10">
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-2xl bg-[#0d3b2e] flex items-center justify-center mx-auto mb-3">
            <Crown className="w-6 h-6 text-[#d4a843]" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0d3b2e]">Create Your Diadem Account</h1>
          <p className="text-sm text-slate-500 mt-1">Exclusively for Nigerians • Choose your role</p>
        </div>

        {error && <p className="mb-5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700">{error}</p>}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-7">
          <button type="button" onClick={() => setRole("user")} className={`text-left p-5 rounded-2xl border-2 transition cursor-pointer relative ${role === "user" ? "border-[#0d3b2e] bg-emerald-50/50" : "border-slate-200"}`}>
            {role === "user" && <CheckCircle2 className="w-5 h-5 text-[#0d3b2e] absolute top-4 right-4" />}
            <UserCheck className="w-6 h-6 text-[#0d3b2e] mb-2" />
            <h3 className="font-bold text-slate-900">I&apos;m a Buyer / Renter</h3>
            <p className="text-xs text-slate-500 mt-1">Browse verified houses &amp; lands and pay safely via escrow.</p>
          </button>

          <button type="button" onClick={() => setRole("vendor")} className={`text-left p-5 rounded-2xl border-2 transition cursor-pointer relative ${role === "vendor" ? "border-[#d4a843] bg-amber-50/40" : "border-slate-200"}`}>
            {role === "vendor" && <CheckCircle2 className="w-5 h-5 text-[#d4a843] absolute top-4 right-4" />}
            <Building2 className="w-6 h-6 text-[#b38720] mb-2" />
            <h3 className="font-bold text-slate-900">I&apos;m a Property Vendor</h3>
            <p className="text-xs text-slate-500 mt-1">List houses or lands and complete Nigerian KYC on your dashboard.</p>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="text" required placeholder="Full Name (as on Nigerian ID)" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input type="email" required placeholder="Email Address" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm" />
            <input type="tel" required placeholder="Nigerian Phone (+234...)" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm" />
          </div>
          <div className="relative">
            <input type={showPassword ? "text" : "password"} required placeholder="Create Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm pr-11" />
            <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400">
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          <label className="flex items-center gap-2 text-xs text-slate-600 cursor-pointer">
            <input type="checkbox" required checked={form.agree} onChange={(e) => setForm({ ...form, agree: e.target.checked })} />
            <span>I confirm I am Nigerian and agree to Diadem&apos;s Escrow Terms.</span>
          </label>
          <button type="submit" disabled={loading} className="w-full py-3.5 rounded-xl bg-[#0d3b2e] text-white font-bold text-sm flex items-center justify-center gap-2 cursor-pointer">
            {loading ? "Creating Account..." : "Create Account"} <ArrowRight className="w-4 h-4 text-[#d4a843]" />
          </button>
        </form>
        <p className="text-center text-sm text-slate-600 mt-6">Already have an account? <Link to="/signin" className="font-bold text-[#0d3b2e]">Sign In</Link></p>
      </div>
    </div>
  );
}
