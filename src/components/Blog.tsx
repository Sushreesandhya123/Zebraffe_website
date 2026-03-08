import Image from "next/image";
import { ArrowUpRight, Settings2 } from "lucide-react";

const posts = [
  {
    id: 1,
    date: { day: "28", month: "FEB" },
    category: "Business",
    author: "By Ellinien Loma",
    title: "Innovative Solutions for every Business Success.",
    image: "/images/blog-1.jpg",
  },
  {
    id: 2,
    date: { day: "28", month: "FEB" },
    category: "Business",
    author: "By Ellinien Loma",
    title: "Harnessing Digital Transform a Roadmap Businesses.",
    image: "/images/blog-2.jpg",
  },
  {
    id: 3,
    date: { day: "28", month: "FEB" },
    category: "Business",
    author: "By Ellinien Loma",
    title: "Mastering Change Management Lessons for Businesses.",
    image: "/images/blog-3.jpg",
  },
];

export default function Blog() {
  return (
    <section className="bg-brand-light py-20 px-6 md:px-10 lg:px-16">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Settings2 size={16} className="text-brand-teal" />
            <span className="text-xs font-bold tracking-[0.18em] text-brand-text uppercase">
              Insights & Ideas
            </span>
          </div>
          <h2 className="font-heading font-bold text-4xl md:text-5xl text-brand-text">
            The Ultimate{" "}
            <span className="text-brand-teal">Resource.</span>
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {posts.map((p) => (
            <div key={p.id} className="bg-white rounded-2xl overflow-hidden group">
              <div className="relative h-56">
                <Image
                  src={p.image}
                  alt={p.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* Date badge */}
                <div className="absolute top-4 left-4 bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2 text-white text-center">
                  <div className="font-heading font-bold text-2xl leading-none">{p.date.day}</div>
                  <div className="text-xs tracking-widest">{p.date.month}</div>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xs font-semibold text-brand-text border border-gray-200 rounded px-2 py-1">
                    {p.category}
                  </span>
                  <span className="text-xs text-brand-muted">{p.author}</span>
                </div>
                <h3 className="font-heading font-semibold text-base text-brand-text mb-4 leading-snug">
                  {p.title}
                </h3>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-brand-text hover:text-brand-teal transition-colors"
                >
                  Read More
                  <span className="w-7 h-7 bg-brand-text rounded-full flex items-center justify-center">
                    <ArrowUpRight size={13} className="text-white" />
                  </span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}