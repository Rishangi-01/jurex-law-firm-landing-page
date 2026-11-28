
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Gavel,
  BriefcaseBusiness,
  Landmark,
  Scale,
} from "lucide-react";
import { whyChooseUsContent } from "@/data";

const featureIcons = [Gavel, BriefcaseBusiness, Scale, Landmark];
const features = whyChooseUsContent.items.map((item, index) => ({
  icon: featureIcons[index],
  title: item.title.join(" "),
  description: item.text.join(" "),
}));
const leftFeatures = features.slice(0, 2);
const rightFeatures = features.slice(2);
type Feature = (typeof features)[number];

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut" as const,
    },
  },
};

function FeatureCard({
  feature,
  index,
}: {
  feature: Feature;
  index: number;
}) {
  const Icon = feature.icon;

  return (
    <motion.div
      variants={fadeUp}
      custom={index}
      className="
        group relative flex flex-col items-start
        rounded-2xl border border-transparent
        px-0 py-5
        transition-all duration-500 ease-out
        hover:-translate-y-2
        hover:border-[#b86c54]/20
        hover:bg-[#b86c54]/[0.045]
        hover:px-4
        sm:py-7
        lg:py-6
      "
    >
      {/* Icon */}
      <motion.div
        whileHover={{ scale: 1.12, rotate: -5 }}
        transition={{ duration: 0.35 }}
        className="
          mb-5 flex h-[55px] w-[60px]
          items-center justify-start
          text-[#b86c54]
          transition-colors duration-300
          group-hover:text-[#b38c35]
        "
      >
        <Icon
          size={49}
          strokeWidth={1.45}
        />
      </motion.div>

      {/* Title */}
      <h3
        className="
          text-[16px] font-semibold
          leading-snug tracking-[-0.35px]
          text-[#172c3b]
          transition-colors duration-300
          group-hover:text-[#b38c35]
          sm:text-[17px]
        "
      >
        {feature.title}
      </h3>

      {/* Description */}
      <p
        className="
          mt-2 max-w-[280px]
          text-[13px] leading-[1.8]
          text-gray-600
          transition-colors duration-300
          group-hover:text-gray-700
          sm:text-[14px]
        "
      >
        {feature.description}
      </p>

      {/* Gold Hover Accent */}
      <motion.span
        className="
          mt-4 h-[2px] w-0
          rounded-full bg-[#b86c54]
          transition-all duration-500
          group-hover:w-14
        "
      />
    </motion.div>
  );
}

export default function WhyChooseUs() {
  return (
    <section
      id="why-choose-us"
      className="
        relative w-full overflow-hidden
        bg-white py-8 sm:py-12 lg:py-16
      "
    >
      {/* Soft Background Decoration */}
      <div
        className="
          pointer-events-none absolute
          -left-40 top-1/3
          h-[350px] w-[350px]
          rounded-full bg-[#b86c54]/[0.035]
          blur-[100px]
        "
      />

      <div className="
        relative z-10 mx-auto
        max-w-[1600px] px-5 sm:px-12 xl:px-16
      ">

        {/* ================= HEADER ================= */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          className="
            mx-auto mb-12
            max-w-[650px] text-center
            sm:mb-14 lg:mb-16
          "
        >
          {/* Eyebrow */}
          <div className="
            mb-4 flex items-center
            justify-center gap-2.5
          ">
            <Gavel
              size={19}
              strokeWidth={1.5}
              className="text-[#b86c54]"
            />

            <span className="
              text-[12px] font-bold
              uppercase tracking-[1px]
              text-[#172c3b]
            ">
              {whyChooseUsContent.eyebrow}
            </span>
          </div>

          {/* Main Heading */}
          <h2 className="
            text-[32px] font-semibold
            leading-tight tracking-[-1.2px]
            text-[#172c3b]
            sm:text-[40px]
            lg:text-[44px]
          ">
            {whyChooseUsContent.title}
          </h2>

          {/* Description */}
          <p className="
            mx-auto mt-4 max-w-[590px]
            text-[13px] leading-[1.8]
            text-gray-600
            sm:text-[14px]
          ">
            {whyChooseUsContent.text}
          </p>
        </motion.div>

        {/* ================= MAIN CONTENT ================= */}
        <div className="
          grid grid-cols-1 items-center
          gap-8
          lg:grid-cols-[1fr_1.65fr_1fr]
          lg:gap-7 xl:gap-10
        ">

          {/* MOBILE CENTER IMAGE */}
          <div className="
            relative order-1 mx-auto
            block w-full max-w-[450px]
            lg:hidden
          ">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              className="
                relative h-[390px] w-full
                sm:h-[480px]
              "
            >
              <Image
                src={whyChooseUsContent.image}
                alt={whyChooseUsContent.imageAlt}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 450px"
                className="
                  object-contain object-bottom
                  transition-transform duration-700
                  hover:scale-[1.035]
                "
              />
            </motion.div>
          </div>

          {/* LEFT FEATURES */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.2,
                },
              },
            }}
            className="
              order-2 flex flex-col
              divide-y divide-gray-200
              lg:order-1
            "
          >
            {leftFeatures.map((feature, index) => (
              <FeatureCard
                key={index}
                feature={feature}
                index={index}
              />
            ))}
          </motion.div>

          {/* DESKTOP CENTER IMAGE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 35 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 1,
              ease: "easeOut",
            }}
            className="
              relative order-1 hidden
              h-[440px] w-full
              lg:order-2 lg:block
              lg:h-[470px]
              xl:h-[510px]
            "
          >
            {/* Soft Center Glow */}
            <div className="
              absolute inset-x-[10%] bottom-[5%]
              h-[70%] rounded-full
              bg-[#b86c54]/[0.055]
              blur-[65px]
            "/>

            {/* Lady Justice Image */}
            <motion.div
              animate={{
                y: [0, -7, 0],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute inset-0"
            >
              <Image
                src={whyChooseUsContent.image}
                alt={whyChooseUsContent.desktopImageAlt}
                fill
                priority
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="
                  object-contain object-center
                  transition-transform duration-700
                  hover:scale-[1.035]
                "
              />
            </motion.div>
          </motion.div>

          {/* RIGHT FEATURES */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.2,
                },
              },
            }}
            className="
              order-3 flex flex-col
              divide-y divide-gray-200
            "
          >
            {rightFeatures.map((feature, index) => (
              <FeatureCard
                key={index}
                feature={feature}
                index={index}
              />
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
