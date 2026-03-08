import Image from "next/image";
import Link from "next/link";
import { LayoutGrid, ArrowRight, Lightbulb, Users, Leaf, GraduationCap } from "lucide-react";

const services = [
  {
    id: 1,
    icon: Lightbulb,
    title: "Business Strategy Development",
    description:
      "We craft data-driven strategies that align with your vision, helping you navigate complexity and unlock sustainable competitive advantage.",
    image: "/images/service-1.webp",
    href: "/services/business-strategy",
  },
  {
    id: 2,
    icon: Users,
    title: "Customer Experience Solutions",
    description:
      "Transform every touchpoint into a meaningful interaction. We design journeys that delight customers and drive long-term loyalty.",
    image: "/images/service-5.webp",
    href: "/services/customer-experience",
  },
  {
    id: 3,
    icon: Leaf,
    title: "Sustainability and ESG Consulting",
    description:
      "Embed responsible practices into your core business model. We guide your ESG roadmap to meet regulations and stakeholder expectations.",
    image: "/images/about-1.webp",
    href: "/services/sustainability",
  },
  {
    id: 4,
    icon: GraduationCap,
    title: "Training and Development Programs",
    description:
      "Empower your workforce with the skills and mindset needed for tomorrow. Custom learning programmes built around your goals.",
    image: "/images/solution-training.jpg",
    href: "/services/training",
  },
];

export default function Solutions() {
  return (
    <section className="bg-brand-dark py-24 px-6 md:px-10 lg:px-16 overflow-hidden relative">

      {/* Decorative blobs */}
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-brand-teal/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-brand-teal/5 rounded-full blur-3xl pointer-events-none" />

      {/* Dot grid */}
      <div className="absolute inset-0 opacity-[0.04] [background-image:radial-gradient(#1A9E8F_1px,transparent_1px)] [background-size:32px_32px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Heading */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2.5 mb-5 bg-white/5 border border-white/10 px-5 py-2.5 rounded-full">
            <LayoutGrid size={13} className="text-brand-teal" />
            <span className="text-[11px] font-bold tracking-[0.22em] text-white uppercase">
              Our Solutions
            </span>
          </div>
          <h2 className="font-heading font-extrabold text-4xl md:text-[2.8rem] text-white leading-tight">
            Solutions to Transform
            <br />
            Your{" "}
            <span className="text-brand-teal">Business.</span>
          </h2>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s) => (
            <div
              key={s.id}
              className="group relative bg-brand-darkCard rounded-3xl overflow-hidden flex flex-col hover:-translate-y-1 transition-transform duration-300"
            >
              {/* Image */}
              <div className="relative h-52 overflow-hidden flex-shrink-0">
                <Image
                  src={s.image}
                  alt={s.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-brand-dark/40 group-hover:bg-brand-dark/20 transition-colors duration-300" />

                {/* Icon bubble */}
                <div className="absolute bottom-0 left-6 translate-y-1/2 w-14 h-14 bg-brand-teal rounded-2xl flex items-center justify-center shadow-lg z-10">
                  <s.icon size={22} strokeWidth={1.8} className="text-white" />
                </div>
              </div>

              {/* Content */}
              <div className="flex flex-col flex-1 pt-10 px-6 pb-7">
                <h3 className="font-heading font-bold text-lg text-white leading-snug mb-3 group-hover:text-brand-teal transition-colors duration-300">
                  {s.title}
                </h3>
                <p className="text-brand-muted text-sm leading-relaxed flex-1 mb-6">
                  {s.description}
                </p>
                <Link
                  href={s.href}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-brand-teal group-hover:text-white transition-colors duration-300"
                >
                  Learn More
                  <span className="w-7 h-7 rounded-full border border-brand-teal group-hover:bg-brand-teal flex items-center justify-center transition-colors duration-300">
                    <ArrowRight size={13} />
                  </span>
                </Link>
              </div>

              {/* Bottom teal accent */}
              <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-brand-teal scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
