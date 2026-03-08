import Image from "next/image";
import Link from "next/link";
import { LayoutGrid, ArrowRight, ArrowUpRight } from "lucide-react";

const projects = [
  {
    id: 1,
    tag: "Connect",
    title: "Event Management Platform",
    image: "/images/project-1.jpg",
    href: "/portfolio/event-management",
  },
  {
    id: 2,
    tag: "Empower",
    title: "Digital Marketing Campaign",
    image: "/images/project-2.jpg",
    href: "/portfolio/digital-marketing",
  },
  {
    id: 3,
    tag: "Support",
    title: "Interactive Learning Platform",
    image: "/images/project-3.jpg",
    href: "/portfolio/learning-platform",
  },
  {
    id: 4,
    tag: "Business",
    title: "Environmental Impact Dashboard",
    image: "/images/project-4.jpg",
    href: "/portfolio/impact-dashboard",
  },
];

export default function Projects() {
  return (
    <section className="bg-white py-24 px-6 md:px-10 lg:px-16 overflow-hidden">
      <div className="max-w-7xl mx-auto">

        {/* ── Header ─────────────────────────────────────── */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-14">

          {/* Left */}
          <div>
            <div className="inline-flex items-center gap-2.5 mb-5 bg-brand-light px-5 py-2.5 rounded-full">
              <LayoutGrid size={13} className="text-brand-teal" />
              <span className="text-[11px] font-bold tracking-[0.22em] text-brand-text uppercase">
                Proud Projects
              </span>
            </div>
            <h2 className="font-heading font-extrabold text-[2.4rem] md:text-[3rem] text-brand-text leading-[1.15]">
              Breaking Boundaries,
              <br />
              Building{" "}
              <span className="text-brand-teal">Dreams.</span>
            </h2>
          </div>

          {/* Right */}
          <div className="lg:max-w-sm flex flex-col gap-5 lg:items-end">
            <p className="text-brand-muted text-sm leading-relaxed lg:text-right">
              We work closely with our clients to understand their unique needs
              and craft tailored solutions that address challenges.
            </p>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-3 bg-brand-teal text-white pl-6 pr-4 py-3 rounded-full text-sm font-semibold hover:bg-brand-tealDark transition-colors group w-fit"
            >
              More Projects
              <span className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-white/30 transition-colors">
                <ArrowUpRight size={14} />
              </span>
            </Link>
          </div>
        </div>

        {/* ── Bento Grid ─────────────────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">

          {/* Card 1 — tall left */}
          <ProjectCard project={projects[0]} className="md:col-span-7 min-h-[420px]" />

          {/* Card 2 — short right-top */}
          <ProjectCard project={projects[1]} className="md:col-span-5 min-h-[260px]" />

          {/* Card 3 — short left-bottom */}
          <ProjectCard project={projects[2]} className="md:col-span-5 min-h-[260px]" />

          {/* Card 4 — tall right */}
          <ProjectCard project={projects[3]} className="md:col-span-7 min-h-[420px]" />
        </div>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  className,
}: {
  project: (typeof projects)[number];
  className?: string;
}) {
  return (
    <Link
      href={project.href}
      className={`relative rounded-3xl overflow-hidden group block ${className}`}
    >
      {/* Image */}
      <Image
        src={project.image}
        alt={project.title}
        fill
        className="object-cover transition-transform duration-700 group-hover:scale-110"
      />

      {/* Base gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

      {/* Hover overlay */}
      <div className="absolute inset-0 bg-brand-teal/0 group-hover:bg-brand-teal/15 transition-colors duration-500" />

      {/* Top-right arrow button */}
      <div className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/0 group-hover:bg-white border-2 border-white/0 group-hover:border-white flex items-center justify-center transition-all duration-300 translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100">
        <ArrowRight size={16} className="text-brand-teal" />
      </div>

      {/* Bottom content */}
      <div className="absolute bottom-0 left-0 right-0 p-7 translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
        {/* Tag */}
        <span className="inline-block text-[10px] font-bold tracking-[0.2em] uppercase bg-brand-teal text-white px-3 py-1 rounded-full mb-3">
          {project.tag}
        </span>

        {/* Title */}
        <div className="flex items-end justify-between gap-4">
          <h3 className="font-heading font-bold text-white text-xl leading-snug">
            {project.title}
          </h3>
          {/* Bottom arrow */}
          <div className="flex-shrink-0 w-10 h-10 rounded-full border-2 border-white/50 group-hover:border-brand-teal group-hover:bg-brand-teal flex items-center justify-center transition-all duration-300">
            <ArrowRight size={15} className="text-white" />
          </div>
        </div>
      </div>
    </Link>
  );
}
