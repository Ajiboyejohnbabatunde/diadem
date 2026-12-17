import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Crown, Eye, EyeOff, Lock, ShieldCheck } from "lucide-react";
import { apiRequest } from "../Services/api";

export default function SignInPage() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await apiRequest("/auth/signin", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });
      localStorage.setItem("diadem_token", data.token);
      localStorage.setItem("diadem_user", JSON.stringify(data.user));
      if (data.user.role === "admin") navigate("/admin");
      else if (data.user.role === "vendor") navigate("/vendor/dashboard");
      else navigate("/listings");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[82vh] bg-slate-50 py-12 px-4 flex items-center justify-center">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl border border-slate-200 p-8">
        <div className="text-center mb-7">
          <div className="w-12 h-12 rounded-2xl bg-[#0d3b2e] flex items-center justify-center mx-auto mb-3">
            <Crown className="w-6 h-6 text-[#d4a843]" />
          </div>
          <h1 className="text-2xl font-extrabold text-[#0d3b2e]">Welcome Back</h1>
          <p className="text-sm text-slate-500 mt-1">Sign in to Diadem Nigeria</p>
        </div>

        {error && <p className="mb-4 p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700">{error}</p>}

        <form onSubmit={handleLogin} className="space-y-4">
          <input type="email" required placeholder="Email Address" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm" />
          <div className="relative">
            <input type={showPassword ? "text" : "password"} required placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm pr-11" />
            <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400">
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          <button type="submit" disabled={loading} className="w-full py-3.5 rounded-xl bg-[#d4a843] text-white font-bold text-sm flex items-center justify-center gap-2 cursor-pointer">
            <Lock className="w-4 h-4" /> {loading ? "Signing In..." : "Sign In to Diadem"}
          </button>
        </form>

        <div className="mt-6 pt-5 border-t border-slate-100 text-center space-y-2">
          <p className="text-sm text-slate-600">New to Diadem? <Link to="/signup" className="font-bold text-[#0d3b2e]">Create an Account</Link></p>
          <p className="inline-flex items-center gap-1.5 text-xs text-slate-400"><ShieldCheck className="w-4 h-4 text-emerald-600" /> Protected by Diadem Escrow</p>
        </div>
      </div>
    </div>
  );
}
