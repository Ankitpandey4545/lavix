"use client";

import { motion } from "framer-motion";

const clients = [
  { name: "Amazon", src: "/assests/amazon.png" },
  { name: "Netflix", src: "/assests/netflix.png" },
  { name: "Spotify", src: "/assests/spotify.png" },
  { name: "Airbnb", src: "/assests/airbnb.png" },
  { name: "Uber", src: "/assests/uber.png" },
  { name: "Stripe", src: "/assests/stripe.png" },
  { name: "Google", src: "/assests/google.png" },
  { name: "Microsoft", src: "/assests/microsoft.png" },
];

const marqueeItems = [...clients, ...clients];

export default function TrustedBy() {
  return (
    <section className="relative py-16 md:py-20 overflow-hidden bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-center mb-5">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
            <span className="text-xs font-medium text-slate-600">Our clients</span>
          </span>
        </div>

        <h2 className="text-center text-xl md:text-2xl lg:text-3xl font-bold text-slate-900 tracking-tight mb-10">
          Trusted by industry leaders worldwide
        </h2>
      </div>

      <div className="relative">
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-r from-slate-50 to-transparent z-10" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-l from-slate-50 to-transparent z-10" />

        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
          className="flex w-max items-center gap-4 pr-4"
        >
          {marqueeItems.map((client, i) => (
            <div
              key={`${client.name}-${i}`}
              className="flex h-16 md:h-[72px] w-[170px] md:w-[200px] shrink-0 items-center justify-center rounded-2xl bg-white border border-slate-200/80 shadow-[0_8px_24px_rgba(15,23,42,0.06)] px-6"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={client.src}
                alt={client.name}
                className="max-h-8 md:max-h-9 w-auto max-w-[140px] object-contain"
              />
            </div>
          ))}
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-14">
          {[
            { number: "50+", label: "Projects Delivered" },
            { number: "30+", label: "Happy Clients" },
            { number: "4.9", label: "Average Rating" },
            { number: "24/7", label: "Support" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl md:text-4xl font-bold gradient-text mb-1">
                {stat.number}
              </p>
              <p className="text-xs md:text-sm text-slate-500 uppercase tracking-wider">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
