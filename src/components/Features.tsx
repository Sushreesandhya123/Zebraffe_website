import { Lightbulb, Trophy, Headphones, LayoutGrid } from "lucide-react";

const features = [
  {
    icon: Lightbulb,
    title: "Innovative Solutions",
    description:
      "We stay ahead of the curve, leveraging cutting-edge technologies and strategies to keep you competitive in a marketplace.",
  },
  {
    icon: Trophy,
    title: "Award-Winning Expertise",
    description:
      "Recognized by industry leaders, our award-winning team has a proven record of delivering excellence across projects.",
  },
  {
    icon: Headphones,
    title: "Dedicated Support",
    description:
      "Our team is always available to address your concerns, providing quick and effective solution to keep your business.",
  },
];

const brands = [
  "Google",
  "Microsoft",
  "Salesforce",
  "HubSpot",
  "Stripe",
  "Notion",
  "Figma",
  "Shopify",
];

export default function Features() {
  const marqueeItems = [...brands, ...brands];

  return (
    <>
      {/* ── Choose the Best Section ─────────────────────── */}
      <section id="choose" className="bg-white py-24 px-6 md:px-10 overflow-hidden">
        <div className="max-w-7xl mx-auto">

          {/* Heading */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2.5 mb-5 bg-brand-light px-5 py-2.5 rounded-full">
              <LayoutGrid size={13} className="text-brand-teal" />
              <span className="text-[11px] font-bold tracking-[0.22em] text-brand-text uppercase">
                Choose the Best
              </span>
            </div>
            <h2 className="font-heading font-extrabold text-4xl md:text-[2.8rem] text-brand-text leading-tight">
              Empowering Business
              <br />
              with{" "}
              <span className="text-brand-teal">Expertise.</span>
            </h2>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((f) => (
              <div
                key={f.title}
                className="group relative bg-brand-light rounded-3xl p-9 hover:bg-brand-dark transition-colors duration-500 overflow-hidden cursor-pointer"
              >
                {/* Decorative arc */}
                <div className="absolute -top-8 -right-8 w-36 h-36 rounded-full border border-brand-teal/10 group-hover:border-brand-teal/20 transition-colors duration-500" />
                <div className="absolute -top-4 -right-4 w-20 h-20 rounded-full border border-brand-teal/10 group-hover:border-brand-teal/20 transition-colors duration-500" />

                <div className="relative z-10">
                  {/* Icon box */}
                  <div className="w-14 h-14 mb-7 bg-white group-hover:bg-brand-teal rounded-2xl flex items-center justify-center shadow-sm transition-colors duration-500">
                    <f.icon
                      size={24}
                      strokeWidth={1.5}
                      className="text-brand-teal group-hover:text-white transition-colors duration-500"
                    />
                  </div>

                  <h3 className="font-heading font-bold text-xl text-brand-text group-hover:text-white transition-colors duration-500 mb-3">
                    {f.title}
                  </h3>
                  <p className="text-brand-muted group-hover:text-gray-400 transition-colors duration-500 text-sm leading-relaxed">
                    {f.description}
                  </p>
                </div>

                {/* Bottom teal bar on hover */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-brand-teal scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left rounded-b-3xl" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Client Marquee Section ──────────────────────── */}
      <section className="py-14 bg-brand-light border-y border-gray-100 overflow-hidden">

        {/* Heading */}
        <div className="text-center mb-10 px-6">
          <h5 className="text-xl md:text-2xl font-heading font-bold text-brand-text">
            Join Over{" "}
            <span className="inline-block bg-brand-teal text-white px-3 py-0.5 rounded-full text-base mx-1">
              1000+
            </span>
            {" "}Companies with{" "}
            <span className="text-brand-teal">Zebraffe</span> Here
          </h5>
        </div>

        {/* Marquee track */}
        <div className="relative overflow-hidden">
          {/* Fade edges */}
          <div className="absolute left-0 top-0 bottom-0 w-28 bg-gradient-to-r from-brand-light to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-28 bg-gradient-to-l from-brand-light to-transparent z-10 pointer-events-none" />

          {/* Scrolling row */}
          <div
            className="flex items-center w-max"
            style={{ animation: "marquee 22s linear infinite" }}
          >
            {marqueeItems.map((brand, i) => (
              <div
                key={i}
                className="flex-shrink-0 mx-4 bg-white rounded-2xl px-8 py-5 shadow-sm hover:shadow-md hover:border-brand-teal border border-transparent transition-all duration-300 flex items-center justify-center min-w-[150px]"
              >
                <span className="font-heading font-bold text-brand-muted hover:text-brand-teal transition-colors text-[15px] tracking-wide select-none">
                  {brand}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
