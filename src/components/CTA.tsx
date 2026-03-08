import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

export default function CTA() {
  return (
    <section className="bg-brand-light py-8 px-6 md:px-10 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="bg-brand-teal rounded-2xl overflow-hidden relative flex flex-col md:flex-row items-center justify-between px-10 py-12 min-h-[220px]">
          <div className="relative z-10 max-w-md mb-8 md:mb-0">
            <h2 className="font-heading font-bold text-white text-3xl md:text-4xl lg:text-5xl leading-tight">
              Let&apos;s Build Future
              <br />
              Together.
            </h2>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 bg-brand-dark text-white px-7 py-3.5 rounded-full text-sm font-semibold mt-6 hover:bg-black transition-colors"
            >
              Get Started Now
              <ArrowUpRight size={15} />
            </a>
          </div>

          {/* Right image */}
          <div className="relative w-full md:w-[380px] h-[200px] md:h-[220px] flex-shrink-0">
            <Image
              src="/images/cta-people.jpg"
              alt="Build Future Together"
              fill
              className="object-contain object-right"
            />
          </div>

          {/* Decorative circles */}
          <div className="absolute -right-8 top-1/2 -translate-y-1/2 w-72 h-72 border border-white/20 rounded-full" />
          <div className="absolute -right-16 top-1/2 -translate-y-1/2 w-96 h-96 border border-white/10 rounded-full" />
        </div>
      </div>
    </section>
  );
}