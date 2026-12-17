import { Link } from "react-router-dom";
import { Crown, MapPin, Phone, Mail, ShieldCheck } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0d3b2e] text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Brand Info */}
        <div>
          <Link to="/" className="flex items-center gap-2.5 mb-4">
            <Crown className="w-6 h-6 text-[#d4a843]" />
            <span className="text-2xl font-bold text-white">Diadem</span>
          </Link>
          <p className="text-sm text-slate-300 leading-relaxed mb-4">
            Nigeria's trusted real estate marketplace connecting verified local vendors with buyers and renters through 100% escrow-protected transactions.
          </p>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#d4a843] bg-white/10 px-3 py-1.5 rounded-full">
            <ShieldCheck className="w-4 h-4" />
            Exclusively for Nigerians
          </span>
        </div>

        {/* Platform Links */}
        <div>
          <h4 className="text-white font-semibold mb-4">Platform</h4>
          <ul className="space-y-2.5 text-sm">
            <li><Link to="/" className="hover:text-[#d4a843] transition">Home</Link></li>
            <li><Link to="/services" className="hover:text-[#d4a843] transition">Services</Link></li>
            <li><Link to="/contacts" className="hover:text-[#d4a843] transition">Contacts</Link></li>
            <li><Link to="/listings" className="hover:text-[#d4a843] transition">Browse Properties</Link></li>
          </ul>
        </div>

        {/* Top Nigerian Locations */}
        <div>
          <h4 className="text-white font-semibold mb-4">Top Locations</h4>
          <ul className="space-y-2.5 text-sm">
            <li><Link to="/listings?state=Lagos" className="hover:text-[#d4a843] transition">Lagos (Lekki, Ikeja, VI)</Link></li>
            <li><Link to="/listings?state=FCT - Abuja" className="hover:text-[#d4a843] transition">Abuja FCT (Maitama, Gwarinpa)</Link></li>
            <li><Link to="/listings?state=Rivers" className="hover:text-[#d4a843] transition">Rivers (Port Harcourt)</Link></li>
            <li><Link to="/listings?state=Oyo" className="hover:text-[#d4a843] transition">Oyo (Ibadan)</Link></li>
          </ul>
        </div>

        {/* Contact Us Links */}
        <div>
          <h4 className="text-white font-semibold mb-4">
            <Link to="/contacts" className="hover:text-[#d4a843] transition">
              Contact Us
            </Link>
          </h4>
          <ul className="space-y-3 text-sm">
            <li>
              <Link
                to="/contacts"
                className="flex items-start gap-2.5 text-slate-300 hover:text-[#d4a843] hover:underline transition cursor-pointer"
              >
                <MapPin className="w-4 h-4 text-[#d4a843] shrink-0 mt-1" />
                <span>14 Admiralty Way, Lekki Phase 1, Lagos, Nigeria</span>
              </Link>
            </li>
            <li>
              <a
                href="tel:+2348003423360"
                className="flex items-center gap-2.5 text-slate-300 hover:text-[#d4a843] hover:underline transition cursor-pointer"
              >
                <Phone className="w-4 h-4 text-[#d4a843] shrink-0" />
                <span>+234 800 342 3360</span>
              </a>
            </li>
            <li>
              <a
                href="mailto:support@diadem.com.ng"
                className="flex items-center gap-2.5 text-slate-300 hover:text-[#d4a843] hover:underline transition cursor-pointer"
              >
                <Mail className="w-4 h-4 text-[#d4a843] shrink-0" />
                <span>support@diadem.com.ng</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 text-center text-xs text-slate-400">
        &copy; {new Date().getFullYear()} Diadem Real Estate Nigeria Ltd. All rights reserved.
      </div>
    </footer>
  );
}
