import Image from "next/image";
import { ArrowUpRight, Settings2 } from "lucide-react";

export default function Hero() {
  return (
    <section className="pt-[70px] min-h-screen grid grid-cols-1 lg:grid-cols-2">
      {/* Left: Dark Panel */}
      <div className="bg-brand-dark relative overflow-hidden flex flex-col justify-center px-10 md:px-16 lg:px-20 py-20">
        {/* Subtle diagonal lines background */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: "repeating-linear-gradient(135deg, #1A9E8F 0px, transparent 1px, transparent 60px, #1A9E8F 61px)",
          }} />
        </div>

        <div className="relative z-10 max-w-lg">
          {/* Badge */}
          {/* <div className="flex items-center gap-2 mb-6">
            <Settings2 size={16} className="text-brand-teal" />
            <span className="text-xs font-bold tracking-[0.18em] text-white uppercase">
              Recognized for Excellence
            </span>
          </div> */}

          {/* Heading */}
          <h1 className="font-heading font-bold text-white text-4xl md:text-5xl lg:text-[3.5rem] leading-[1.1] mb-8">
           Digital Solutions That Drive
            
            and{" "}
            <span className="text-brand-teal">Growth.</span>
          </h1>
          <p className="text-white">At Zebraffe Limited, we develop innovative digital products in-house, engineered to streamline workflows, improve productivity, and deliver measurable business impact.
</p>

          {/* Divider */}
          <div className="w-full max-w-sm h-px bg-gray-700 mb-8" />

          {/* Description Row */}
          <div className="flex items-start gap-6">
            <div className="flex-shrink-0 w-14 h-14 border border-gray-600 rounded flex items-center justify-center">
              <ArrowUpRight size={24} className="text-white" />
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Represents growth, expansion, and modern business solution present
              growth, expansion.
            </p>
          </div>
        </div>
      </div>

      {/* Right: Image Panel */}
      <div className="relative min-h-[500px] lg:min-h-0">
        <Image
          src="/images/hero-img.webp"
          alt="Professional"
          fill
          className="object-cover object-center"
          priority
        />

        {/* Floating stat card */}
        <div className="absolute bottom-8 left-1 bg-white rounded-2xl shadow-2xl px-8 pt-8 pb-12 min-w-[180px]">
          <div className="flex items-center gap-2 mb-3">
            <div className="flex -space-x-2">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="w-9 h-9 rounded-full border-2 border-white bg-gray-300 overflow-hidden"
                >
                  <Image
                    src={`/images/avatar-${i}.jpg`}
                    alt="Avatar"
                    width={36}
                    height={36}
                    className="object-cover"
                  />
                </div>
              ))}
              <div className="w-9 h-9 rounded-full border-2 border-white bg-brand-teal flex items-center justify-center text-white text-xs font-bold">
                +
              </div>
            </div>
          </div>
          <div className="text-4xl font-heading font-bold text-brand-text">30K</div>
          <p className="text-sm text-brand-muted mt-1">Happy Customers</p>
        </div>
      </div>
    </section>
  );
}