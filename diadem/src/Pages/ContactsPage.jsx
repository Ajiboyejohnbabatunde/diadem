import { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

export default function ContactsPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    topic: "Escrow & Payment Support",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="bg-slate-50 min-h-screen">
      {/* Header Banner */}
      <header className="bg-[#0d3b2e] text-white py-14 sm:py-20 px-4 sm:px-6 lg:px-8">
        <main className="max-w-4xl mx-auto text-center">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-[#d4a843]/40 text-[#d4a843] text-xs font-bold uppercase tracking-wider mb-4">
            <ShieldCheck className="w-4 h-4" />
            Diadem Nigeria Support Desk
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Contact <span className="text-[#d4a843]">Diadem Nigeria</span>
          </h1>
          <p className="mt-4 text-sm sm:text-base text-slate-200 max-w-2xl mx-auto leading-relaxed">
            Have questions about Nigerian vendor KYC verification, property title checks, or Diadem Escrow protection? Reach our Lagos &amp; Abuja teams directly.
          </p>
        </main>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <article className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* LEFT COLUMN: Nigerian Offices & Direct Links */}
          <aside className="space-y-6">
            <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-7 shadow-sm space-y-5">
              <h2 className="text-lg font-extrabold text-[#0d3b2e] border-b border-slate-100 pb-3">
                Nigerian Offices &amp; Helpdesk
              </h2>

              <ul className="space-y-4 text-sm text-slate-600">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#d4a843] shrink-0 mt-0.5" />
                  <span>
                    <strong className="block text-slate-900">Lagos Head Office</strong>
                    14 Admiralty Way, Lekki Phase 1, Lagos, Nigeria
                  </span>
                </li>

                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#d4a843] shrink-0 mt-0.5" />
                  <span>
                    <strong className="block text-slate-900">Abuja Regional Hub</strong>
                    Plot 42 Adetokunbo Ademola Crescent, Wuse 2, Abuja FCT
                  </span>
                </li>

                <li>
                  <a
                    href="tel:+2348003423360"
                    className="flex items-center gap-3 text-slate-700 hover:text-[#0d3b2e] font-medium transition"
                  >
                    <Phone className="w-5 h-5 text-[#d4a843] shrink-0" />
                    +234 800 342 3360
                  </a>
                </li>

                <li>
                  <a
                    href="mailto:support@diadem.com.ng"
                    className="flex items-center gap-3 text-slate-700 hover:text-[#0d3b2e] font-medium transition"
                  >
                    <Mail className="w-5 h-5 text-[#d4a843] shrink-0" />
                    support@diadem.com.ng
                  </a>
                </li>

                <li className="flex items-start gap-3 pt-2 border-t border-slate-100">
                  <Clock className="w-5 h-5 text-[#0d3b2e] shrink-0 mt-0.5" />
                  <span>
                    <strong className="block text-slate-900">Support Hours (WAT)</strong>
                    Monday – Saturday: 8:00 AM – 6:00 PM
                  </span>
                </li>
              </ul>
            </section>
          </aside>

          {/* RIGHT 2 COLUMNS: Message Form */}
          <section className="lg:col-span-2 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm">
            {submitted ? (
              <article className="py-12 text-center space-y-4">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h2 className="text-2xl font-extrabold text-[#0d3b2e]">
                  Message Received!
                </h2>
                <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                  Thank you, <strong>{form.name}</strong>. Our Diadem Nigeria support team will reply to{" "}
                  <strong>{form.email}</strong> shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({
                      name: "",
                      email: "",
                      phone: "",
                      topic: "Escrow & Payment Support",
                      message: "",
                    });
                  }}
                  className="px-6 py-2.5 rounded-xl bg-[#0d3b2e] text-white text-xs font-bold cursor-pointer"
                >
                  Send Another Message
                </button>
              </article>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <header className="mb-4">
                  <h2 className="text-xl font-extrabold text-[#0d3b2e]">
                    Send Us a Message
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1">
                    Fill out the form below and an advisor in Lagos or Abuja will assist you.
                  </p>
                </header>

                <fieldset className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block">
                    <span className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                      Full Name
                    </span>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Amina Bello"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#0d3b2e]"
                    />
                  </label>

                  <label className="block">
                    <span className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                      Email Address
                    </span>
                    <input
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#0d3b2e]"
                    />
                  </label>
                </fieldset>

                <fieldset className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block">
                    <span className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                      Nigerian Phone Number
                    </span>
                    <input
                      type="tel"
                      required
                      placeholder="+234 803 000 0000"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#0d3b2e]"
                    />
                  </label>

                  <label className="block">
                    <span className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                      Inquiry Topic
                    </span>
                    <select
                      value={form.topic}
                      onChange={(e) => setForm({ ...form, topic: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:border-[#0d3b2e]"
                    >
                      <option>Escrow &amp; Payment Support</option>
                      <option>Vendor KYC Verification</option>
                      <option>Property Title Document Check</option>
                      <option>Report Suspicious Activity</option>
                    </select>
                  </label>
                </fieldset>

                <label className="block">
                  <span className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                    Message
                  </span>
                  <textarea
                    rows="4"
                    required
                    placeholder="How can Diadem help you today?"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#0d3b2e]"
                  />
                </label>

                                <button
                  type="submit"
                  className="px-7 py-3.5 rounded-xl bg-[#d4a843] hover:bg-[#c29735] text-white font-bold text-sm inline-flex items-center gap-2 shadow-md transition cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  Send Message
                </button>
              </form>
            )}
          </section>
        </article>
      </main>
    </section>
  );
}
