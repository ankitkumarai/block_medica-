import { Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-200">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <h3 className="mb-4 text-xl font-bold text-white">
            Block Health Support
          </h3>
          <p className="text-sm text-slate-400">
            Supporting local communities through transparent medicine donation,
            verification, and distribution.
          </p>
        </div>

        <div>
          <h4 className="mb-4 font-semibold text-white">Quick Links</h4>
          <ul className="space-y-2 text-sm text-slate-400">
            <li>About</li>
            <li>How it works</li>
            <li>Donate medicine</li>
            <li>Medical camps</li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-semibold text-white">Services</h4>
          <ul className="space-y-2 text-sm text-slate-400">
            <li>Donation review</li>
            <li>Inventory tracking</li>
            <li>Patient requests</li>
            <li>Distribution reports</li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-semibold text-white">Contact</h4>
          <ul className="space-y-3 text-sm text-slate-400">
            <li className="flex items-center gap-2">
              <MapPin className="h-4 w-4" /> Block HQ, Odisha
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4" /> +91 98765 43210
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4" /> support@blockhealth.org
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-800 py-4 text-center text-sm text-slate-400">
        © 2026 Block Health Support Portal. All rights reserved.
      </div>
    </footer>
  );
}
