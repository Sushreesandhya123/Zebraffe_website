"use client";
import { useState } from "react";
import Image from "next/image";
import { LayoutGrid, ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";

const testimonials = [
  {
    id: 1,
    quote:
      "Working with Zebraffe has been a game-changer for our business. Their team's professionalism, attention to detail, and innovative solutions have helped us streamline operations and achieve our goals faster than we imagined. We truly feel like a valued partner.",
    name: "Guy Hawkins",
    role: "Co. Founder",
    company: "TechVentures",
    image: "/images/testimonial-1.jpg",
  },
  {
    id: 2,
    quote:
      "The results we've seen after partnering with Zebraffe are beyond our expectations. They not only understood our vision but also brought new ideas to the table that have taken our business to the next level. Their expertise and commitment to success make them a trusted ally.",
    name: "Ralph Edwards",
    role: "Co. Founder",
    company: "GrowthLabs",
    image: "/images/testimonial-2.jpg",
  },
  {
    id: 3,
    quote:
      "We've been working with Zebraffe for years, and they continue to deliver outstanding results. Their team is proactive, responsive, and always goes the extra mile to ensure our needs are met. They've become a key contributor to our growth and success.",
    name: "Devon Lane",
    role: "Co. Founder",
    company: "Innovate Inc.",
    image: "/images/testimonial-3.jpg",
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(1);

  const prev = () => setActive((a) => (a - 1 + testimonials.length) % testimonials.length);
  const next = () => setActive((a) => (a + 1) % testimonials.length);

  return (
    <section className="bg-brand-light py-24 px-6 md:px-10 lg:px-16 overflow-hidden relative">

      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-brand-teal/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-teal/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* ── Header ───────────────────────────────────── */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">

          {/* Left */}
          <div>
            <div className="inline-flex items-center gap-2.5 mb-5 bg-white px-5 py-2.5 rounded-full shadow-sm">
              <LayoutGrid size={13} className="text-brand-teal" />
              <span className="text-[11px] font-bold tracking-[0.22em] text-brand-text uppercase">
                Clients Feedback
              </span>
            </div>
            <h2 className="font-heading font-extrabold text-[2.4rem] md:text-[3rem] text-brand-text leading-[1.15]">
              Success{" "}
              <span className="text-brand-teal">Stories</span> Fuel
              <br />
              our Innovation.
            </h2>
          </div>

          {/* Nav arrows */}
          <div className="flex gap-3">
            <button
              onClick={prev}
              className="w-12 h-12 rounded-full border-2 border-brand-text/20 hover:border-brand-teal hover:bg-brand-teal hover:text-white text-brand-text flex items-center justify-center transition-all duration-300 group"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={next}
              className="w-12 h-12 rounded-full border-2 border-brand-text/20 hover:border-brand-teal hover:bg-brand-teal hover:text-white text-brand-text flex items-center justify-center transition-all duration-300"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* ── Cards ────────────────────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {testimonials.map((t, i) => {
            const isActive = i === active;
            return (
              <div
                key={t.id}
                onClick={() => setActive(i)}
                className={`
                  relative rounded-3xl p-8 flex flex-col cursor-pointer transition-all duration-500 overflow-hidden
                  ${isActive
                    ? "bg-brand-dark shadow-2xl shadow-brand-dark/20 scale-[1.02]"
                    : "bg-white hover:shadow-lg hover:-translate-y-1"
                  }
                `}
              >
                {/* Quote icon */}
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 flex-shrink-0 transition-colors duration-500 ${isActive ? "bg-brand-teal" : "bg-brand-light"}`}>
                  <Quote size={20} className={isActive ? "text-white" : "text-brand-teal"} />
                </div>

                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, si) => (
                    <Star
                      key={si}
                      size={13}
                      fill={isActive ? "#1A9E8F" : "#1A9E8F"}
                      className="text-brand-teal"
                    />
                  ))}
                </div>

                {/* Quote text */}
                <p className={`text-sm leading-relaxed flex-1 mb-8 transition-colors duration-500 ${isActive ? "text-gray-300" : "text-brand-muted"}`}>
                  &ldquo;{t.quote}&rdquo;
                </p>

                {/* Divider */}
                <div className={`w-full h-px mb-6 transition-colors duration-500 ${isActive ? "bg-white/10" : "bg-gray-100"}`} />

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-full overflow-hidden flex-shrink-0 ring-2 transition-colors duration-500 ${isActive ? "ring-brand-teal" : "ring-gray-100"}`}>
                    <Image
                      src={t.image}
                      alt={t.name}
                      width={48}
                      height={48}
                      className="object-cover w-full h-full"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`font-heading font-bold text-sm transition-colors duration-500 ${isActive ? "text-white" : "text-brand-text"}`}>
                      {t.name}
                    </p>
                    <p className={`text-xs transition-colors duration-500 ${isActive ? "text-brand-teal" : "text-brand-muted"}`}>
                      {t.role} &mdash; {t.company}
                    </p>
                  </div>
                </div>

                {/* Active teal corner accent */}
                {isActive && (
                  <div className="absolute top-0 right-0 w-24 h-24 bg-brand-teal/10 rounded-bl-[80px]" />
                )}
              </div>
            );
          })}
        </div>

        {/* ── Dots ─────────────────────────────────────── */}
        <div className="flex justify-center gap-2 mt-10">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === active ? "w-8 bg-brand-teal" : "w-2 bg-gray-300 hover:bg-gray-400"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
