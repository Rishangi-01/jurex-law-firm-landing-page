
"use client";

import { motion } from "framer-motion";
import { Gavel } from "lucide-react";

import dynamic from "next/dynamic";
import { servicesContent } from "@/data";

const ServicesCarousel = dynamic(
  () => import("@/components/ServicesCarousel"),
  { ssr: false }
);

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="
        relative w-full overflow-hidden
        bg-[#fff] py-8 sm:py-12 lg:py-16
      "
    >
      {/* Background Dotted Pattern */}
      <div
        className="
          pointer-events-none absolute inset-0
          opacity-[0.15]
        "
        style={{
          backgroundImage:
            "radial-gradient(circle, #8c9ba3 1px, transparent 1px)",
          backgroundSize: "9px 9px",
          maskImage:
            "linear-gradient(to left, black, transparent 75%)",
          WebkitMaskImage:
            "linear-gradient(to left, black, transparent 75%)",
        }}
      />

      {/* Background Glow */}
      <div
        className="
          pointer-events-none absolute -right-40 -top-40
          h-[450px] w-[450px] rounded-full
          bg-[#b86c54]/[0.06] blur-[120px]
        "
      />

      <div className="relative z-10 mx-auto max-w-[1600px] px-5 sm:px-12 xl:px-16">

        {/* ================= SECTION HEADER ================= */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-14 max-w-[650px] text-center sm:mb-16"
        >
          {/* Eyebrow */}
          <div className="
            mb-4 flex items-center justify-center gap-2.5
          ">
            <Gavel
              size={20}
              strokeWidth={1.5}
              className="text-[#b86c54]"
            />

            <span className="
              text-[12px] font-bold uppercase
              tracking-[1px] text-black/70
            ">
              {servicesContent.eyebrow}
            </span>
          </div>

          {/* Heading */}
          <h2 className="
            text-[34px] font-semibold
            leading-tight tracking-[-1px]
            text-black/90
            sm:text-[42px] lg:text-[46px]
          ">
            {servicesContent.title}
          </h2>

          {/* Description */}
          <p className="
            mx-auto mt-4 max-w-[600px]
            text-[14px] leading-[1.8]
            text-black/80
            sm:text-[15px]
          ">
            {servicesContent.description}
          </p>
        </motion.div>

        {/* ================= SERVICES SLIDER ================= */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          <ServicesCarousel />

        </motion.div>
      </div>
    </section>
  );
}
