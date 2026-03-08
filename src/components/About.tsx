import Image from "next/image";
import Link from "next/link";
import { LayoutGrid, ArrowRight, Star, Play, Quote } from "lucide-react";

export default function About() {
  return (
    <section className="bg-white py-24 px-6 md:px-10 lg:px-16 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

        {/* ── Left: Image ─────────────────────────────────── */}
        <div className="relative order-2 lg:order-1">

          {/* Decorative bg blob */}
          <div className="absolute -top-8 -left-8 w-72 h-72 bg-brand-teal/8 rounded-full blur-3xl" />

          {/* Main image */}
          <div className="relative rounded-3xl overflow-hidden aspect-[4/5] max-w-[500px] shadow-2xl">
            <Image
              src="/images/about-1.webp"
              alt="About Zebraffe"
              fill
              className="object-cover object-center"
            />
            {/* Gradient overlay at bottom */}
            <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/50 to-transparent" />
          </div>

          {/* Experience badge — overlapping bottom-right of image */}
          <div className="absolute bottom-6 -right-4 lg:-right-8 bg-white rounded-2xl px-6 py-5 shadow-2xl border border-gray-50 min-w-[190px]">
            <span className="block text-[11px] font-bold text-brand-teal uppercase tracking-widest mb-1">
              Experiences
            </span>
            <div className="text-[2.4rem] font-heading font-extrabold text-brand-text leading-none mb-1">
              13+
            </div>
            <p className="text-brand-muted text-xs leading-snug">
              Decades of Experience,<br />Endless Innovation
            </p>
            {/* Small teal accent line */}
            <div className="absolute top-0 left-6 right-6 h-[3px] bg-brand-teal rounded-b-full" />
          </div>

          {/* Floating dot pattern decoration */}
          <div className="absolute -bottom-6 -left-6 w-28 h-28 opacity-20 [background-image:radial-gradient(#1A9E8F_1.5px,transparent_1.5px)] [background-size:12px_12px]" />
        </div>

        {/* ── Right: Content ──────────────────────────────── */}
        <div className="order-1 lg:order-2">

          {/* Badge */}
          <div className="inline-flex items-center gap-2.5 mb-6 bg-brand-light px-5 py-2.5 rounded-full">
            <LayoutGrid size={13} className="text-brand-teal" />
            <span className="text-[11px] font-bold tracking-[0.22em] text-brand-text uppercase">
              Get to Know Us
            </span>
          </div>

          {/* Heading */}
          <h2 className="font-heading font-extrabold text-[2.2rem] md:text-[2.8rem] text-brand-text leading-[1.2] mb-6">
            Empowering Businesses
            <br />
            with Innovation,
            <br />
            Expertise, and for{" "}
            <span className="text-brand-teal">Success.</span>
          </h2>

          {/* Learn More button */}
          <Link
            href="/about"
            className="inline-flex items-center gap-3 text-brand-text font-semibold text-sm hover:text-brand-teal transition-colors mb-10 group"
          >
            <span className="w-10 h-10 rounded-full border-2 border-brand-text group-hover:border-brand-teal group-hover:bg-brand-teal flex items-center justify-center transition-colors">
              <ArrowRight size={15} className="text-brand-text group-hover:text-white transition-colors" />
            </span>
            Learn More
          </Link>

          {/* Bottom area: Review + Video */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            {/* Testimonial card */}
            <div className="bg-brand-light rounded-2xl p-6 relative overflow-hidden">
              {/* Stars */}
              <div className="flex gap-0.5 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} fill="#1A9E8F" className="text-brand-teal" />
                ))}
              </div>

              <p className="text-sm text-brand-muted leading-relaxed mb-5">
                We believe in building lasting relationships with our clients through trust,
                innovation, and exceptional service.
              </p>

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-heading font-bold text-sm text-brand-text">Esther Howard</p>
                  <p className="text-brand-muted text-xs">Co.Founder</p>
                </div>
                <div className="w-9 h-9 rounded-full bg-brand-teal flex items-center justify-center flex-shrink-0">
                  <Quote size={14} className="text-white" />
                </div>
              </div>

              {/* Decorative teal bar */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-brand-teal rounded-b-2xl" />
            </div>

            {/* Video card */}
            <div className="relative rounded-2xl overflow-hidden min-h-[200px] group cursor-pointer">
              <Image
                src="/images/about-video.jpg"
                alt="Watch our story"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors" />

              {/* Play button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <a
                  href="https://www.youtube.com/watch?v=MLpWrANjFbI"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform duration-300 group/btn"
                >
                  <Play
                    size={22}
                    fill="#1A9E8F"
                    className="text-brand-teal ml-1"
                  />
                </a>
              </div>

              {/* Ripple ring */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-24 h-24 rounded-full border-2 border-white/30 animate-ping" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
