
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Gavel,
  ArrowRight,
  Star,
} from "lucide-react";
import { aboutContent } from "@/data";

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" as const },
  },
};

export default function AboutSection() {
  const progressData = aboutContent.points;

  return (
    <section
      id="about"
      className="relative w-full overflow-hidden bg-white py-8 sm:py-12 lg:py-16"
    >
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 items-center gap-16 lg:grid-cols-2 lg:gap-16 xl:gap-20 px-5 sm:px-12 xl:px-16">

        {/* ================= LEFT IMAGE SECTION ================= */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="relative mx-auto w-full max-w-[560px] lg:mx-0"
        >
          {/* Gold Background Shape */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="
              absolute -left-4 -top-6
              h-[42%] w-[48%]
              rounded-tl-[25px] rounded-br-[18px]
              bg-[#b86c54]
              sm:-left-6 sm:-top-7
            "
          />

          {/* Main Attorney Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, x: -25 }}
            whileInView={{ opacity: 1, scale: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="
              relative z-10
              h-[390px] w-full
              overflow-hidden rounded-[20px]
              sm:h-[480px] lg:h-[500px]
              xl:h-[520px]
            "
          >
            <Image
              src={aboutContent.mainImage}
              alt={aboutContent.mainImageAlt}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="
                object-cover object-center
                transition-transform duration-1000
                hover:scale-105
              "
            />

            {/* Subtle Image Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent" />
          </motion.div>

          {/* Experience Floating Card */}
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.85 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{
              delay: 0.45,
              duration: 0.7,
              ease: "easeOut",
            }}
            whileHover={{ y: -8 }}
            className="
              absolute -bottom-9 right-0 z-20
              flex h-[215px] w-[185px]
              flex-col items-center justify-center
              rounded-[22px] bg-white
              shadow-[0_12px_35px_rgba(0,0,0,0.12)]
              sm:-right-5 sm:h-[230px] sm:w-[195px]
              lg:-right-8
            "
          >
            {/* Award Icon */}
            <div className="relative mb-3 flex items-center justify-center">
              <Image
                src={aboutContent.awardIcon}
                alt={aboutContent.awardIconAlt}
                width={94}
                height={94}
                className="mt-3 text-[#172c3b]"
              />
            </div>

            <motion.h3
              initial={{ opacity: 0, scale: 0.7 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7, duration: 0.5 }}
              className="text-[42px] font-bold leading-none tracking-tight text-[#172c3b] sm:text-[46px]"
            >
              {aboutContent.experience.value}
            </motion.h3>

            <p className="mt-2 text-center text-[14px] text-gray-500">
              {aboutContent.experience.label.join(" ")}
            </p>
          </motion.div>
        </motion.div>

        {/* ================= RIGHT CONTENT SECTION ================= */}
        <div className="flex w-full flex-col pt-3 lg:pt-0">

          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            variants={fadeUp}
            className="mb-4 flex items-center gap-2.5"
          >
            <Gavel
              size={20}
              strokeWidth={1.5}
              className="text-[#b86c54]"
            />

            <span className="
              text-[12px] font-bold uppercase
              tracking-[1.2px] text-[#172c3b]
            ">
              {aboutContent.eyebrow}
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="
              max-w-[600px]
              text-[34px] font-semibold
              leading-[1.15] tracking-[-1.2px]
              text-[#172c3b]
              sm:text-[42px]
              xl:text-[46px]
            "
          >
            {aboutContent.title} {aboutContent.highlight}
          </motion.h2>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15, duration: 0.7 }}
            className="
              mt-5 max-w-[570px]
              text-[14px] leading-[1.8]
              text-gray-500 sm:text-[15px]
            "
          >
            {aboutContent.homeText}
          </motion.p>

          {/* Progress / Features */}
          <div className="mt-9 flex flex-col gap-8">

            {progressData.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: 35 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.2,
                }}
                className="flex items-center gap-4 sm:gap-5"
              >
                {/* Circular Progress */}
                <div
                  className="relative flex h-[49px] w-[49px] shrink-0 items-center justify-center rounded-full"
                  style={{
                    background: `conic-gradient(#b86c54 ${item.percentage}%, #e8e8e8 ${item.percentage}%)`,
                  }}
                >
                  <div className="
                    flex h-[40px] w-[40px]
                    items-center justify-center
                    rounded-full bg-white
                  ">
                    <span className="text-[13px] font-bold text-[#172c3b]">
                      {item.percentage}%
                    </span>
                  </div>
                </div>

                {/* Feature Text */}
                <div className="flex-1">
                  <h3 className="
                    text-[16px] font-semibold
                    tracking-[-0.3px] text-[#172c3b]
                    sm:text-[17px]
                  ">
                    {item.title}
                  </h3>

                  <p className="
                    mt-1 text-[13px] leading-[1.7]
                    text-gray-500 sm:text-[14px]
                  ">
                    {item.text}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Divider */}
          <div className="my-8 h-px w-full bg-gray-200" />

          {/* Bottom CTA + Reviews */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="
              flex flex-col items-start gap-7
              sm:flex-row sm:items-center
              sm:gap-8
            "
          >

            {/* About Us Button */}
            <motion.a
              href={aboutContent.button.href}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              className="
                group flex shrink-0 items-center
                gap-3 rounded-full
                bg-[#b86c54] py-1.5 pl-5 pr-1.5
                text-[14px] font-bold text-white
                transition-colors duration-300
                hover:bg-[#b99137]
              "
            >
              {aboutContent.button.label}

              <span className="
                flex h-9 w-9 items-center justify-center
                rounded-full bg-[#172c3b] text-white
                transition-transform duration-300
                group-hover:rotate-[-45deg]
              ">
                <ArrowRight size={20} />
              </span>
            </motion.a>

            {/* Trusted Attorney Reviews */}
            <div className="flex items-center gap-3">

              {/* Avatars */}
              <div className="flex shrink-0 items-center -space-x-3">
                {aboutContent.attorneys.map((attorney, index) => (
                  <motion.div
                    key={attorney.image}
                    initial={{ opacity: 0, scale: 0.5 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      delay: 0.3 + index * 0.15,
                    }}
                    className="
                      relative h-9 w-9 overflow-hidden
                      rounded-full border-[2px] border-white
                      bg-gray-200
                    "
                  >
                    <Image
                      src={attorney.image}
                      alt={attorney.alt}
                      fill
                      sizes="36px"
                      className="object-cover"
                    />
                  </motion.div>
                ))}
              </div>

              {/* Review Details */}
              <div className="min-w-0">
                <h4 className="
                  whitespace-nowrap text-[13px]
                  font-bold text-[#172c3b]
                ">
                  {aboutContent.reviewTitle}
                </h4>

                <div className="mt-0.5 flex flex-wrap items-center gap-2">
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: aboutContent.rating }, (_, star) => (
                      <Star
                        key={star}
                        size={15}
                        strokeWidth={1.5}
                        className="
                          fill-[#b86c54]
                          text-[#b86c54]
                        "
                      />
                    ))}
                  </div>

                  <span className="whitespace-nowrap text-[13px] font-medium text-gray-600">
                    {aboutContent.reviewCount}
                  </span>
                </div>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
