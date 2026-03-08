import Image from "next/image";
import { Settings2, ArrowUpRight, Star, Play } from "lucide-react";

export default function About() {
  return (
    <section className="bg-white py-20 px-6 md:px-10 lg:px-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left: Image with overlays */}
        <div className="relative">
          <div className="relative rounded-2xl overflow-hidden aspect-[4/5] max-w-[500px]">
            <Image
              src="/images/about-team.jpg"
              alt="About Zebraffe"
              fill
              className="object-cover object-center"
            />

            {/* Experience badge */}
            <div className="absolute bottom-6 left-6 bg-white rounded-2xl px-6 py-4 shadow-xl">
              <p className="text-brand-teal text-sm font-semibold mb-1">Experiences</p>
              <p className="font-heading font-bold text-4xl text-brand-text">13+</p>
              <p className="text-brand-muted text-xs mt-1">Decades of Experience,<br />Endless Innovation</p>
            </div>
          </div>
        </div>

        {/* Right: Content */}
        <div>
          {/* Badge */}
          <div className="flex items-center gap-2 mb-5">
            <Settings2 size={16} className="text-brand-teal" />
            <span className="text-xs font-bold tracking-[0.18em] text-brand-text uppercase">
              Get to Know Us
            </span>
          </div>

          <h2 className="font-heading font-bold text-4xl md:text-5xl text-brand-text leading-tight mb-6">
            Empowering Businesses
            with Innovation, Expertise,
            and for{" "}
            <span className="text-brand-teal">Success.</span>
          </h2>

          <a
            href="/about"
            className="inline-flex items-center gap-2 text-brand-text font-semibold text-sm hover:text-brand-teal transition-colors mb-10"
          >
            Learn More
            <span className="w-8 h-8 rounded-full bg-brand-text flex items-center justify-center">
              <ArrowUpRight size={15} className="text-white" />
            </span>
          </a>

          {/* Testimonial card */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Star review */}
            <div className="bg-brand-teal rounded-2xl p-6 text-white">
              <div className="flex gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="white" className="text-white" />
                ))}
              </div>
              <p className="text-sm leading-relaxed mb-4">
                We believe in building lasting relationships with our clients through trust,
                innovation, and exceptional service.
              </p>
              <div>
                <p className="font-semibold text-sm">Esther Howard</p>
                <p className="text-white/70 text-xs">Co.Founder</p>
              </div>
            </div>

            {/* Video thumbnail */}
            <div className="relative rounded-2xl overflow-hidden min-h-[180px]">
              <Image
                src="/images/about-video.jpg"
                alt="Video"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                <button className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-xl hover:scale-105 transition-transform">
                  <Play size={20} fill="#1A2E2C" className="text-brand-text ml-1" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}