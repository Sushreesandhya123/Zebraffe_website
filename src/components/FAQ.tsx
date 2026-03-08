"use client";
import { useState } from "react";
import Image from "next/image";
import { Plus, Minus, Phone } from "lucide-react";

const faqs = [
  {
    q: "What services does Zebraffe offer to clients?",
    a: "Getting started is easy! Simply reach out to us through our contact form or give us a call, and we'll schedule a consultation to discuss your project and how we can best assist you. Our team keeps you informed throughout the process, ensuring quality control and timely delivery.",
    open: true,
  },
  { q: "How do I get started with Corporate Business?", a: "", open: false },
  { q: "How do you ensure the success of a project?", a: "", open: false },
  { q: "How long will it take to complete my project?", a: "", open: false },
  { q: "Can I track the progress of my project?", a: "", open: false },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="bg-white py-20 px-6 md:px-10 lg:px-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        {/* Left: Image + Phone Card */}
        <div className="relative">
          <div className="relative rounded-2xl overflow-hidden min-h-[420px]">
            <Image
              src="/images/faq-person.jpg"
              alt="FAQ"
              fill
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <h3 className="font-heading font-bold text-white text-2xl md:text-3xl leading-tight">
                Need Help? Start
                <br />
                Here...
              </h3>
            </div>
          </div>

          {/* Phone CTA card */}
          <div className="absolute bottom-8 right-0 translate-x-4 bg-brand-teal rounded-2xl px-6 py-5 shadow-xl max-w-[200px]">
            <p className="font-heading font-bold text-white text-sm mb-3">
              Get Started Free Call?
            </p>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-brand-dark rounded-full flex items-center justify-center">
                <Phone size={14} className="text-white" />
              </div>
            </div>
            <a
              href="tel:18884521505"
              className="text-white font-semibold text-sm mt-2 block"
            >
              1-888-452-1505
            </a>
          </div>
        </div>

        {/* Right: Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="border border-gray-200 rounded-xl overflow-hidden"
            >
              <button
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-gray-50 transition-colors"
                onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
              >
                <span className="font-heading font-semibold text-sm text-brand-text">
                  {faq.q}
                </span>
                {openIndex === i ? (
                  <div className="w-7 h-7 rounded-full border-2 border-brand-teal flex items-center justify-center flex-shrink-0">
                    <Minus size={14} className="text-brand-teal" />
                  </div>
                ) : (
                  <div className="w-7 h-7 rounded-full border-2 border-gray-300 flex items-center justify-center flex-shrink-0">
                    <Plus size={14} className="text-gray-400" />
                  </div>
                )}
              </button>
              {openIndex === i && faq.a && (
                <div className="px-6 pb-5">
                  <p className="text-brand-muted text-sm leading-relaxed">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}