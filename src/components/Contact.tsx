import { Settings2, ArrowUpRight } from "lucide-react";

export default function Contact() {
  return (
    <section className="relative bg-brand-dark py-20 px-6 md:px-10 lg:px-16 overflow-hidden min-h-[600px] flex items-center">
      {/* World map background */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: "url('/images/world-map.png')",
          backgroundSize: "60% auto",
          backgroundPosition: "left center",
          backgroundRepeat: "no-repeat",
        }}
      />

      {/* Location dots */}
      {[
        { top: "45%", left: "22%" },
        { top: "35%", left: "38%" },
        { top: "60%", left: "28%" },
      ].map((pos, i) => (
        <div
          key={i}
          className="absolute w-3 h-3 bg-white rounded-full"
          style={{ top: pos.top, left: pos.left }}
        />
      ))}

      {/* Form Card */}
      <div className="relative z-10 ml-auto bg-brand-darkCard rounded-2xl p-8 md:p-10 w-full max-w-[520px]">
        <div className="flex items-center gap-2 mb-3">
          <Settings2 size={16} className="text-brand-teal" />
          <span className="text-xs font-bold tracking-[0.18em] text-white uppercase">
            Get in Touch
          </span>
        </div>
        <h2 className="font-heading font-bold text-3xl md:text-4xl text-white mb-8">
          Drop Us a{" "}
          <span className="text-brand-teal">Line.</span>
        </h2>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <input
                type="text"
                placeholder="Full Name *"
                className="w-full bg-transparent border-b border-gray-600 text-white placeholder-gray-500 text-sm py-3 outline-none focus:border-brand-teal transition-colors"
              />
            </div>
            <div>
              <input
                type="email"
                placeholder="Email Address *"
                className="w-full bg-transparent border-b border-gray-600 text-white placeholder-gray-500 text-sm py-3 outline-none focus:border-brand-teal transition-colors"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <input
              type="tel"
              placeholder="Phone number *"
              className="w-full bg-transparent border-b border-gray-600 text-white placeholder-gray-500 text-sm py-3 outline-none focus:border-brand-teal transition-colors"
            />
            <select className="w-full bg-transparent border-b border-gray-600 text-gray-500 text-sm py-3 outline-none focus:border-brand-teal transition-colors">
              <option value="">Choose a option</option>
              <option>Business Strategy</option>
              <option>Marketing</option>
              <option>Technology</option>
              <option>Other</option>
            </select>
          </div>
          <div>
            <textarea
              placeholder="Type message *"
              rows={4}
              className="w-full bg-transparent border-b border-gray-600 text-white placeholder-gray-500 text-sm py-3 outline-none focus:border-brand-teal transition-colors resize-none"
            />
          </div>

          <div className="pt-4">
            <button className="flex items-center gap-3 bg-brand-teal text-white px-8 py-4 rounded-full text-sm font-semibold hover:bg-brand-tealDark transition-colors">
              Send Message
              <ArrowUpRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}