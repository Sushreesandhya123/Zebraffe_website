"use client";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { Search, X, ArrowRight, ChevronDown, Phone, Mail, MapPin } from "lucide-react";

/* ─── Social SVGs (no brand icons in lucide) ────────────── */
const FacebookIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);
const InstagramIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);
const XIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);
const LinkedInIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

/* ─── Data ──────────────────────────────────────────────── */
const homePages = [
  { title: "Homepage - 01", href: "/", color: "from-brand-teal to-brand-tealDark" },
  { title: "Homepage - 02", href: "/", color: "from-slate-600 to-slate-800" },
  { title: "Homepage - 03", href: "/", color: "from-violet-500 to-violet-700" },
  { title: "Homepage - 04", href: "/", color: "from-amber-500 to-amber-700" },
  { title: "Homepage - 05", href: "/", color: "from-rose-500 to-rose-700" },
  { title: "Homepage - 06", href: "/", color: "from-sky-500 to-sky-700" },
  { title: "Homepage - 07", href: "/", color: "from-emerald-500 to-emerald-700" },
  { title: "Homepage - 08", href: "/", color: "from-indigo-500 to-indigo-700", badge: "New" },
  { title: "Homepage - 09", href: "/", color: "from-pink-500 to-pink-700", badge: "New" },
  { title: "Homepage - 10", href: "/", color: "from-orange-500 to-orange-700", badge: "New" },
];

type NavItem = { label: string; href: string; badge?: string; hot?: boolean };

const mainPages: NavItem[] = [
  { label: "About us", href: "/about" },
  { label: "Our history", href: "/history", badge: "HOT", hot: true },
  { label: "Team", href: "/team" },
  { label: "Team details", href: "/team-details" },
  { label: "Careers", href: "/careers", badge: "NEW" },
  { label: "Careers details", href: "/careers-details" },
  { label: "Pricing plan", href: "/pricing" },
  { label: "Feedbacks", href: "#" },
  { label: "Faq", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

const otherPages: NavItem[] = [
  { label: "Services", href: "/services" },
  { label: "Service details", href: "/service-details" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Portfolio details", href: "/portfolio-details" },
  { label: "Error 404", href: "/error" },
  { label: "Blog grid", href: "/blog-grid", badge: "NEW" },
  { label: "Blog standard", href: "/blog" },
  { label: "Blog details", href: "/blog-details" },
  { label: "Term & conditions", href: "/terms" },
  { label: "Recognition", href: "#", badge: "NEW" },
];

const shopPages: NavItem[] = [
  { label: "Shop", href: "/shop", badge: "HOT", hot: true },
  { label: "Shop details", href: "/shop-details" },
  { label: "Cart", href: "/cart" },
  { label: "Checkout", href: "/checkout" },
  { label: "Wishlist", href: "/wishlist", badge: "NEW" },
  { label: "Login", href: "/login" },
  { label: "Tracking", href: "#" },
  { label: "Order confirm", href: "#" },
  { label: "Registration", href: "/login" },
  { label: "Coming soon", href: "#" },
];

const services: NavItem[] = [
  { label: "Business Strategy Development", href: "/services" },
  { label: "Customer Experience Solutions", href: "/services" },
  { label: "Sustainability and ESG Consulting", href: "/services" },
  { label: "Training and Development Programs", href: "/services" },
  { label: "IT Support & Maintenance", href: "/services" },
  { label: "Marketing Strategy & Campaigns", href: "/services" },
];

const portfolioLinks: NavItem[] = [
  { label: "Portfolio", href: "/portfolio" },
  { label: "Portfolio Details", href: "/portfolio-details" },
];

const blogLinks: NavItem[] = [
  { label: "Blog", href: "/blog" },
  { label: "Blog Grid", href: "/blog-grid" },
  { label: "Blog Right Sidebar", href: "/blog-right-sidebar" },
  { label: "Blog Details", href: "/blog-details" },
];

/* ─── Helpers ────────────────────────────────────────────── */
function Badge({ text, hot }: { text: string; hot?: boolean }) {
  return (
    <span
      className={`text-[9px] font-bold px-1.5 py-0.5 rounded-sm uppercase leading-none ${
        hot ? "bg-red-500 text-white" : "bg-brand-teal text-white"
      }`}
    >
      {text}
    </span>
  );
}

const SERVICE_SVG = [
  <svg key="0" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2" /></svg>,
  <svg key="1" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></svg>,
  <svg key="2" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" /><path d="M2 12h20" /></svg>,
  <svg key="3" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z" /><path d="M6 12v5c3 3 9 3 12 0v-5" /></svg>,
  <svg key="4" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" /></svg>,
  <svg key="5" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /><polyline points="17 6 23 6 23 12" /></svg>,
];

/* ─── Component ──────────────────────────────────────────── */
export default function Navbar() {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [offcanvasOpen, setOffcanvasOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Lock body scroll when offcanvas is open
  useEffect(() => {
    document.body.style.overflow = offcanvasOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [offcanvasOpen]);

  const openMenu = (menu: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setActiveMenu(menu);
  };
  const scheduleClose = () => {
    closeTimer.current = setTimeout(() => setActiveMenu(null), 90);
  };
  const keepOpen = (menu: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setActiveMenu(menu);
  };

  const linkCls = (key: string) =>
    `flex items-center gap-1 px-3 py-2 text-sm font-medium transition-colors select-none ${
      activeMenu === key ? "text-brand-teal" : "text-brand-text hover:text-brand-teal"
    }`;

  const chevronCls = (key: string) =>
    `transition-transform duration-200 flex-shrink-0 ${activeMenu === key ? "rotate-180" : ""}`;

  return (
    <>
    <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm border-b border-gray-100">

      {/* ── Main Bar ──────────────────────────────────────── */}
      <div className="px-4 lg:px-10">
        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="w-9 h-9 bg-brand-teal rounded flex items-center justify-center">
              <svg viewBox="0 0 24 24" fill="white" width="20" height="20">
                <path d="M12 2L4 7v10l8 5 8-5V7L12 2zm0 2.5L18 8v8l-6 3.5L6 16V8l6-3.5z" />
              </svg>
            </div>
            <span className="font-heading font-bold text-xl text-brand-text">Zebraffe</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center h-full">

            {/* Home */}
            <div className="flex items-center h-full" onMouseEnter={() => openMenu("home")} onMouseLeave={scheduleClose}>
              <Link href="/" className={linkCls("home")}>
                Home <ChevronDown size={13} className={chevronCls("home")} />
              </Link>
            </div>

            {/* Pages */}
            <div className="flex items-center h-full" onMouseEnter={() => openMenu("pages")} onMouseLeave={scheduleClose}>
              <button className={linkCls("pages")}>
                Pages <ChevronDown size={13} className={chevronCls("pages")} />
              </button>
            </div>

            {/* Services */}
            <div className="relative flex items-center h-full" onMouseEnter={() => openMenu("services")} onMouseLeave={scheduleClose}>
              <Link href="/services" className={linkCls("services")}>
                Services <ChevronDown size={13} className={chevronCls("services")} />
              </Link>
              {activeMenu === "services" && (
                <div
                  className="absolute top-full left-0 bg-white shadow-2xl border border-gray-100 py-2 w-80 z-50"
                  onMouseEnter={() => keepOpen("services")}
                  onMouseLeave={scheduleClose}
                >
                  {services.map((s, i) => (
                    <Link
                      key={s.label}
                      href={s.href}
                      className="flex items-center gap-3 px-4 py-3 hover:bg-brand-light group transition-colors"
                    >
                      <div className="w-9 h-9 bg-brand-light group-hover:bg-brand-teal rounded-lg flex items-center justify-center flex-shrink-0 transition-colors text-brand-teal group-hover:text-white">
                        {SERVICE_SVG[i]}
                      </div>
                      <span className="text-sm text-brand-text group-hover:text-brand-teal transition-colors flex-1 leading-tight">
                        {s.label}
                      </span>
                      <span className="flex items-center text-brand-teal opacity-0 group-hover:opacity-100 transition-opacity">
                        <ArrowRight size={12} />
                        <ArrowRight size={12} className="-ml-2.5" />
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Portfolio */}
            <div className="relative flex items-center h-full" onMouseEnter={() => openMenu("portfolio")} onMouseLeave={scheduleClose}>
              <Link href="/portfolio" className={linkCls("portfolio")}>
                Portfolio <ChevronDown size={13} className={chevronCls("portfolio")} />
              </Link>
              {activeMenu === "portfolio" && (
                <div
                  className="absolute top-full left-0 bg-white shadow-2xl border border-gray-100 py-2 w-52 z-50"
                  onMouseEnter={() => keepOpen("portfolio")}
                  onMouseLeave={scheduleClose}
                >
                  {portfolioLinks.map((p) => (
                    <Link key={p.label} href={p.href} className="block px-5 py-2.5 text-sm text-brand-text hover:text-brand-teal hover:bg-brand-light transition-colors">
                      {p.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Blog */}
            <div className="relative flex items-center h-full" onMouseEnter={() => openMenu("blog")} onMouseLeave={scheduleClose}>
              <Link href="/blog" className={linkCls("blog")}>
                Blog <ChevronDown size={13} className={chevronCls("blog")} />
              </Link>
              {activeMenu === "blog" && (
                <div
                  className="absolute top-full left-0 bg-white shadow-2xl border border-gray-100 py-2 w-56 z-50"
                  onMouseEnter={() => keepOpen("blog")}
                  onMouseLeave={scheduleClose}
                >
                  {blogLinks.map((b) => (
                    <Link key={b.label} href={b.href} className="block px-5 py-2.5 text-sm text-brand-text hover:text-brand-teal hover:bg-brand-light transition-colors">
                      {b.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Contact */}
            <Link href="/contact" className="px-3 py-2 text-sm font-medium text-brand-text hover:text-brand-teal transition-colors">
              Contact
            </Link>
          </nav>

          {/* Desktop Right */}
          <div className="hidden lg:flex items-center gap-1">
            <button
              className="p-2.5 text-brand-text hover:text-brand-teal transition-colors"
              onClick={() => setSearchOpen(!searchOpen)}
            >
              {searchOpen ? <X size={18} /> : <Search size={18} />}
            </button>

            <Link
              href="/contact"
              className="flex items-center gap-2 bg-brand-teal text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-brand-tealDark transition-colors ml-1"
            >
              Let&apos;s Talk
              <ArrowRight size={14} />
            </Link>

            <button
              onClick={() => setOffcanvasOpen(true)}
              className="flex flex-col gap-[5px] p-2.5 ml-1 hover:opacity-60 transition-opacity"
            >
              <span className="w-5 h-[2px] bg-brand-text block rounded-full" />
              <span className="w-5 h-[2px] bg-brand-text block rounded-full" />
              <span className="w-5 h-[2px] bg-brand-text block rounded-full" />
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden p-2 flex flex-col gap-[5px]"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? (
              <X size={22} className="text-brand-text" />
            ) : (
              <>
                <span className="w-6 h-[2px] bg-brand-text block rounded-full" />
                <span className="w-6 h-[2px] bg-brand-text block rounded-full" />
                <span className="w-6 h-[2px] bg-brand-text block rounded-full" />
              </>
            )}
          </button>
        </div>
      </div>

      {/* ── Mega Menu: Home ───────────────────────────────── */}
      {activeMenu === "home" && (
        <div
          className="absolute top-20 left-0 right-0 bg-white shadow-2xl border-t border-gray-100 py-8 px-8 z-40"
          onMouseEnter={() => keepOpen("home")}
          onMouseLeave={scheduleClose}
        >
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-5 gap-4">
              {homePages.map((page) => (
                <div key={page.title} className="group cursor-pointer">
                  <div className="relative rounded-xl overflow-hidden mb-2.5">
                    {/* Colored placeholder instead of image */}
                    <div className={`w-full h-28 bg-gradient-to-br ${page.color} transition-transform duration-300 group-hover:scale-105`} />
                    {page.badge && (
                      <span className="absolute top-2 right-2 bg-white text-brand-teal text-[9px] font-bold px-2 py-0.5 rounded-full">
                        {page.badge}
                      </span>
                    )}
                    <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <Link
                        href={page.href}
                        className="bg-white text-brand-teal text-xs font-semibold px-3 py-1.5 rounded-full flex items-center gap-1 hover:bg-brand-teal hover:text-white transition-colors"
                      >
                        View demo <ArrowRight size={11} />
                      </Link>
                    </div>
                  </div>
                  <p className="text-xs font-medium text-brand-text text-center group-hover:text-brand-teal transition-colors">
                    <Link href={page.href}>{page.title}</Link>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── Mega Menu: Pages ──────────────────────────────── */}
      {activeMenu === "pages" && (
        <div
          className="absolute top-20 left-0 right-0 bg-white shadow-2xl border-t border-gray-100 py-8 px-8 z-40"
          onMouseEnter={() => keepOpen("pages")}
          onMouseLeave={scheduleClose}
        >
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-4 gap-8">

              {/* Main Pages */}
              <div>
                <h6 className="text-[11px] font-bold text-brand-text uppercase tracking-widest mb-4 pb-2 border-b border-gray-100">
                  Main Pages
                </h6>
                <div className="flex flex-col gap-2.5">
                  {mainPages.map((p) => (
                    <Link key={p.label} href={p.href} className="text-sm text-brand-muted hover:text-brand-teal transition-colors flex items-center gap-2">
                      {p.label}
                      {p.badge && <Badge text={p.badge} hot={p.hot} />}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Other Pages */}
              <div>
                <h6 className="text-[11px] font-bold text-brand-text uppercase tracking-widest mb-4 pb-2 border-b border-gray-100">
                  Other Pages
                </h6>
                <div className="flex flex-col gap-2.5">
                  {otherPages.map((p) => (
                    <Link key={p.label} href={p.href} className="text-sm text-brand-muted hover:text-brand-teal transition-colors flex items-center gap-2">
                      {p.label}
                      {p.badge && <Badge text={p.badge} hot={p.hot} />}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Shop Pages */}
              <div>
                <h6 className="text-[11px] font-bold text-brand-text uppercase tracking-widest mb-4 pb-2 border-b border-gray-100">
                  Shop Pages
                </h6>
                <div className="flex flex-col gap-2.5">
                  {shopPages.map((p) => (
                    <Link key={p.label} href={p.href} className="text-sm text-brand-muted hover:text-brand-teal transition-colors flex items-center gap-2">
                      {p.label}
                      {p.badge && <Badge text={p.badge} hot={p.hot} />}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Feature box */}
              <div>
                <div className="bg-brand-light rounded-2xl p-5 h-full flex flex-col gap-1">
                  <h2 className="text-2xl font-bold text-brand-text leading-tight">Modern</h2>
                  <span className="text-sm text-brand-muted">Home Makeover</span>
                  <Link href="tel:8321890640" className="flex items-center gap-2 text-brand-teal text-sm font-medium mt-2">
                    <Phone size={14} />
                    +8 (321) 890-640
                  </Link>
                  {/* Decorative gradient block */}
                  <div className="flex-1 mt-3 rounded-xl bg-gradient-to-br from-brand-teal/20 to-brand-tealDark/40 min-h-24" />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Search Bar ────────────────────────────────────── */}
      {searchOpen && (
        <div className="absolute top-20 left-0 right-0 bg-white border-t border-gray-100 shadow-lg px-8 py-4 z-40">
          <div className="max-w-7xl mx-auto flex items-center gap-3 border-b-2 border-brand-teal pb-2">
            <Search size={18} className="text-brand-muted flex-shrink-0" />
            <input
              autoFocus
              type="text"
              placeholder="Search..."
              className="flex-1 text-sm text-brand-text outline-none placeholder:text-brand-muted bg-transparent"
            />
            <button onClick={() => setSearchOpen(false)}>
              <X size={18} className="text-brand-muted hover:text-brand-teal transition-colors" />
            </button>
          </div>
        </div>
      )}

      {/* ── Mobile Menu ───────────────────────────────────── */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 px-5 py-4 max-h-[80vh] overflow-y-auto">
          <nav className="flex flex-col">
            {[
              { label: "Home", key: "home", links: homePages.map((p) => ({ label: p.title, href: p.href })) },
              { label: "Pages", key: "pages", links: [...mainPages, ...otherPages] },
              { label: "Services", key: "services", links: services },
              { label: "Portfolio", key: "portfolio", links: portfolioLinks },
              { label: "Blog", key: "blog", links: blogLinks },
            ].map((item) => (
              <div key={item.key} className="border-b border-gray-100">
                <button
                  className="w-full flex items-center justify-between py-3.5 text-sm font-medium text-brand-text"
                  onClick={() => setMobileExpanded(mobileExpanded === item.key ? null : item.key)}
                >
                  {item.label}
                  <ChevronDown
                    size={14}
                    className={`transition-transform duration-200 ${
                      mobileExpanded === item.key ? "rotate-180 text-brand-teal" : ""
                    }`}
                  />
                </button>
                {mobileExpanded === item.key && (
                  <div className="pb-3 pl-3 flex flex-col gap-2.5">
                    {item.links.map((l) => (
                      <Link
                        key={l.label}
                        href={l.href}
                        className="text-sm text-brand-muted hover:text-brand-teal transition-colors"
                        onClick={() => setMobileOpen(false)}
                      >
                        {l.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}

            <div className="border-b border-gray-100">
              <Link href="/contact" className="block py-3.5 text-sm font-medium text-brand-text" onClick={() => setMobileOpen(false)}>
                Contact
              </Link>
            </div>

            <Link
              href="/contact"
              className="flex items-center justify-center gap-2 bg-brand-teal text-white px-5 py-2.5 rounded-full text-sm font-semibold mt-4"
              onClick={() => setMobileOpen(false)}
            >
              Let&apos;s Talk <ArrowRight size={15} />
            </Link>
          </nav>
        </div>
      )}
    </header>

      {/* ── Offcanvas Backdrop ────────────────────────────── */}
      <div
        onClick={() => setOffcanvasOpen(false)}
        className={`fixed inset-0 bg-black/50 z-[60] transition-opacity duration-300 ${
          offcanvasOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* ── Offcanvas Panel ───────────────────────────────── */}
      <div
        className={`fixed top-0 right-0 h-full w-[380px] max-w-[90vw] bg-white z-[70] shadow-2xl flex flex-col transition-transform duration-300 ease-in-out ${
          offcanvasOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Top: Logo + Close */}
        <div className="flex items-center justify-between px-7 py-5 border-b border-gray-100">
          <Link href="/" onClick={() => setOffcanvasOpen(false)} className="flex items-center gap-2">
            <div className="w-9 h-9 bg-brand-teal rounded flex items-center justify-center">
              <svg viewBox="0 0 24 24" fill="white" width="20" height="20">
                <path d="M12 2L4 7v10l8 5 8-5V7L12 2zm0 2.5L18 8v8l-6 3.5L6 16V8l6-3.5z" />
              </svg>
            </div>
            <span className="font-heading font-bold text-xl text-brand-text">Zebraffe</span>
          </Link>
          <button
            onClick={() => setOffcanvasOpen(false)}
            className="w-9 h-9 flex items-center justify-center rounded-full border border-gray-200 hover:bg-brand-light hover:border-brand-teal transition-colors text-brand-text hover:text-brand-teal"
          >
            <X size={16} />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-7 py-6 flex flex-col gap-7">

          {/* Description */}
          <p className="text-sm text-brand-muted leading-relaxed">
            Developing personalize our customer journeys to increase satisfaction &amp; loyalty of our
            expansion recognized by industry leaders.
          </p>

          {/* Search */}
          <div>
            <h5 className="text-sm font-bold text-brand-text uppercase tracking-widest mb-3">
              Search Now!
            </h5>
            <form className="flex items-center gap-2 border-b-2 border-brand-teal pb-2">
              <button type="submit" className="text-brand-muted hover:text-brand-teal transition-colors flex-shrink-0">
                <Search size={16} />
              </button>
              <input
                type="search"
                name="s"
                placeholder="Search here..."
                autoComplete="off"
                className="flex-1 text-sm text-brand-text outline-none placeholder:text-brand-muted bg-transparent"
              />
            </form>
          </div>

          {/* Contact Info */}
          <div>
            <h5 className="text-sm font-bold text-brand-text uppercase tracking-widest mb-4">
              Contact Info
            </h5>
            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-3">
                <Phone size={15} className="text-brand-teal mt-0.5 flex-shrink-0" />
                <div>
                  <span className="block text-[11px] font-semibold text-brand-muted uppercase tracking-wider mb-0.5">Phone</span>
                  <Link href="tel:10095447818" className="text-sm text-brand-text hover:text-brand-teal transition-colors font-medium">
                    +1 (009) 544-7818
                  </Link>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail size={15} className="text-brand-teal mt-0.5 flex-shrink-0" />
                <div>
                  <span className="block text-[11px] font-semibold text-brand-muted uppercase tracking-wider mb-0.5">Email</span>
                  <Link href="mailto:info@bexon.com" className="text-sm text-brand-text hover:text-brand-teal transition-colors font-medium">
                    info@bexon.com
                  </Link>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin size={15} className="text-brand-teal mt-0.5 flex-shrink-0" />
                <div>
                  <span className="block text-[11px] font-semibold text-brand-muted uppercase tracking-wider mb-0.5">Location</span>
                  <span className="text-sm text-brand-text font-medium leading-snug">
                    993 Renner Burg, West Rond, MT 94251-030
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="px-7 py-5 border-t border-gray-100">
          <h5 className="text-sm font-bold text-brand-text uppercase tracking-widest mb-3">
            Follow Us
          </h5>
          <div className="flex items-center gap-2">
            {[
              { href: "https://www.facebook.com/", icon: <FacebookIcon />, label: "Facebook" },
              { href: "https://www.instagram.com/", icon: <InstagramIcon />, label: "Instagram" },
              { href: "https://x.com/", icon: <XIcon />, label: "X" },
              { href: "https://www.linkedin.com/", icon: <LinkedInIcon />, label: "LinkedIn" },
            ].map((s) => (
              <Link
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="w-9 h-9 flex items-center justify-center rounded-full border border-gray-200 text-brand-muted hover:bg-brand-teal hover:border-brand-teal hover:text-white transition-colors"
              >
                {s.icon}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
