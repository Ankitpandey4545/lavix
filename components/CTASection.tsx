"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  CalendarDays,
  Check,
  Clock,
  MessageSquareText,
  Shield,
  Sparkles,
} from "lucide-react";

const trustPoints = [
  "Reply within 24 hours",
  "Free project estimate",
  "NDA on request",
];

const quickInfo = [
  {
    title: "Free discovery call",
    text: "Tell us what you need and we'll map the right solution.",
    icon: CalendarDays,
  },
  {
    title: "Practical guidance",
    text: "We help you reduce friction and move faster with less confusion.",
    icon: MessageSquareText,
  },
  {
    title: "No commitment",
    text: "A straightforward conversation with zero sales pressure.",
    icon: Shield,
  },
];

export default function CTASection() {
  return (
    <section className="relative overflow-hidden bg-[#f6f7fb] px-6 py-24">
      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-[2rem] bg-[#0b1020] p-8 md:p-12 lg:p-14 shadow-[0_30px_80px_rgba(15,23,42,0.18)]"
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.18]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
              backgroundSize: "42px 42px",
            }}
          />
          <div className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-violet-600/25 blur-3xl" />
          <div className="pointer-events-none absolute -left-16 top-0 h-56 w-56 rounded-full bg-indigo-600/20 blur-3xl" />

          <div className="relative grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border-[rgba(255,255,255,0.12)] border bg-[rgba(255,255,255,0.06)] px-3.5 py-1.5 text-xs font-medium text-violet-200">
                <Sparkles size={13} className="text-violet-300" />
                Let&apos;s get together
              </div>

              <h2 className="max-w-xl text-4xl font-bold leading-[1.1] tracking-tight text-[#ffffff] md:text-5xl">
                Ready to build what&apos;s next for{" "}
                <span className="gradient-text">your</span> business?
              </h2>

              <p className="mt-5 max-w-lg text-[15px] leading-7 text-[#94a3b8] md:text-base">
                Let&apos;s talk about your website, app, automation or marketing goals.
                We&apos;ll help you map the right solution with a clear plan and clear
                direction.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="https://calendly.com/ankitpandey-ap8787/30min"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#6d5efc] px-6 py-3 text-sm font-semibold text-[#ffffff] shadow-lg shadow-indigo-500/30 transition hover:-translate-y-0.5 hover:bg-[#7b6cff]"
                >
                  Book a strategy call
                  <ArrowRight size={16} />
                </a>
                <a
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-[rgba(255,255,255,0.15)] bg-[rgba(255,255,255,0.06)] px-6 py-3 text-sm font-semibold text-[#ffffff] transition hover:bg-[rgba(255,255,255,0.12)]"
                >
                  Share your project
                </a>
              </div>

              <div className="mt-8 grid max-w-md grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
                {trustPoints.map((point) => (
                  <div key={point} className="flex items-center gap-2.5 text-sm text-[#cbd5e1]">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
                      <Check size={12} strokeWidth={3} />
                    </span>
                    {point}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[1.6rem] bg-white p-6 md:p-7 shadow-xl">
              <p className="mb-6 flex items-center gap-2 text-sm font-medium text-indigo-500">
                <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
                What happens next
              </p>

              <div className="relative space-y-7 pl-1">
                <div className="absolute left-[19px] top-5 bottom-5 w-px bg-indigo-100" />
                {quickInfo.map(({ title, text, icon: Icon }) => (
                  <div key={title} className="relative flex gap-4">
                    <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-500">
                      <Icon size={18} />
                    </div>
                    <div className="pt-0.5">
                      <p className="font-semibold text-slate-900">{title}</p>
                      <p className="mt-1 text-sm leading-6 text-slate-500">{text}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex items-center gap-2 rounded-2xl bg-indigo-50 px-4 py-3 text-sm font-medium text-indigo-600">
                <Clock size={16} />
                Most clients hear back from us the same day.
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
