import Link from "next/link";
import { Send } from "lucide-react";

const services = [
  "Customer Experience",
  "Training Programs",
  "Business Strategy",
  "Training Program",
  "ESG Consulting",
  "Development Hub",
];

const resources = [
  { label: "Contact us", href: "/contact" },
  { label: "Team Member", href: "/team" },
  { label: "Recognitions", href: "/recognitions" },
  { label: "Careers", href: "/careers", badge: "NEW" },
  { label: "News", href: "/news" },
  { label: "Feedback", href: "/feedback" },
];

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 py-16 px-6 md:px-10 lg:px-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-5">
            <div className="w-8 h-8 bg-brand-teal rounded-sm flex items-center justify-center">
              <svg viewBox="0 0 24 24" fill="white" width="18" height="18">
                <path d="M12 2L4 7v10l8 5 8-5V7L12 2zm0 2.5L18 8v8l-6 3.5L6 16V8l6-3.5z" />
              </svg>
            </div>
            <span className="font-heading font-bold text-xl text-brand-text">Zebraffe</span>
          </div>
          <p className="text-brand-muted text-sm leading-relaxed mb-6 max-w-[220px]">
            Developing personalize our customer journeys to increase satisfaction &amp; loyalty of
            our expansion.
          </p>
          {/* Award badges */}
          <div className="flex gap-4">
            {[{ n: "18", org: "CLUTCH\nAWARDS" }, { n: "5", org: "AWWWARDS" }].map((a) => (
              <div key={a.org} className="flex items-center gap-1">
                <span className="text-xl">🏆</span>
                <div>
                  <div className="font-heading font-bold text-brand-text text-sm">{a.n}</div>
                  <div className="text-brand-muted text-[10px] whitespace-pre">{a.org}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Services */}
        <div>
          <h4 className="font-heading font-semibold text-brand-text mb-5">Services</h4>
          <ul className="space-y-3">
            {services.map((s) => (
              <li key={s}>
                <Link
                  href="/services"
                  className="text-brand-muted text-sm hover:text-brand-teal transition-colors"
                >
                  {s}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h4 className="font-heading font-semibold text-brand-text mb-5">Resources</h4>
          <ul className="space-y-3">
            {resources.map((r) => (
              <li key={r.label}>
                <Link
                  href={r.href}
                  className="text-brand-muted text-sm hover:text-brand-teal transition-colors flex items-center gap-2"
                >
                  {r.label}
                  {r.badge && (
                    <span className="text-[10px] bg-brand-teal text-white px-2 py-0.5 rounded-full font-semibold">
                      {r.badge}
                    </span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="font-heading font-semibold text-brand-text mb-5 text-xl leading-snug">
            Subscribe to Our
            <br />
            Newsletter.
          </h4>
          <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden mb-3">
            <input
              type="email"
              placeholder="Enter email"
              className="flex-1 px-4 py-3 text-sm outline-none text-brand-text placeholder-gray-400"
            />
            <button className="p-3 bg-white hover:bg-brand-teal hover:text-white transition-colors">
              <Send size={16} className="text-brand-teal group-hover:text-white" />
            </button>
          </div>
          <label className="flex items-start gap-2 cursor-pointer">
            <input type="checkbox" className="mt-1 accent-brand-teal" />
            <span className="text-xs text-brand-muted">
              Agree to our{" "}
              <Link href="/terms" className="font-semibold text-brand-text hover:text-brand-teal">
                Terms &amp; Condition?
              </Link>
            </span>
          </label>
        </div>
      </div>
    </footer>
  );
}