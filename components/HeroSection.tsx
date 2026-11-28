"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowDown } from "lucide-react";
import { heroContent } from "@/data";

export default function HeroSection() {
  const hero = heroContent.slides[0];

  return (
    <section id="home" className="relative isolate flex min-h-[650px] w-full items-center overflow-hidden bg-[#0d1019] text-white sm:min-h-[700px] lg:min-h-[600px] xl:min-h-[600px]">
      {/* ================= BACKGROUND IMAGE ================= */}
      <div className="absolute inset-0 -z-30">
        <Image
          src={hero.image}
          alt={hero.imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[62%_center] lg:object-center"
        />
      </div>

      {/* ================= DARK OVERLAY ================= */}

      <div className="absolute inset-0 -z-20 bg-gradient-to-r from-[#0b0e17] via-[#0b0e17]/95 via-[38%] to-transparent" />

      <div className="absolute inset-0 -z-20 bg-gradient-to-t from-[#0b0e17]/35 via-transparent to-[#0b0e17]/15" />

      {/* ================= DECORATIVE BACKGROUND SHAPE ================= */}
      <div className="absolute -left-10 top-14 -z-10 h-40 w-40 rounded-full bg-[#b86c54]/[0.06] blur-3xl" />

      <div className="relative mx-auto flex w-full max-w-[1600px] items-center py-20 px-5 sm:px-12 xl:px-16">
        {/* ================= LEFT EXPERIENCE SIDEBAR ================= */}
        <motion.div
          initial={{ opacity: 0, x: -35 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="absolute left-6 top-1/2 z-10 hidden -translate-y-1/2 flex-col items-center md:flex lg:left-7"
        >
          {/* Experience Circle */}
          <div className="flex h-[94px] w-[94px] flex-col items-center justify-center rounded-full border border-dashed border-[#b86c54]/70">
            <span className="font-serif text-[37px] leading-none text-[#b86c54]">
              {hero.experienceValue}
            </span>

            <span className="mt-1 text-[13px] tracking-wide text-white">
              {hero.experienceLabel}
            </span>
          </div>

          {/* Vertical Arrow */}
          <motion.div
            animate={{ y: [0, 9, 0] }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="mt-3"
          >
            <ArrowDown size={31} strokeWidth={1.3} />
          </motion.div>

          {/* Vertical Label */}
          <span
            className="mt-5 text-[12px] font-semibold tracking-[0.32em] text-white/50"
            style={{ writingMode: "vertical-rl" }}
          >
            {hero.firmLabel}
          </span>
        </motion.div>

        {/* ================= HERO CONTENT ================= */}
        <div className="relative z-10 w-full md:ml-[155px] lg:ml-[16%]">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mb-3 flex items-center gap-2"
          >
            <span className="text-[11px] font-bold tracking-[0.09em] text-[#b86c54] sm:text-[12px]">
              {hero.eyebrow}
            </span>
          </motion.div>

          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 45 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1,
              delay: 0.35,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <h1 className="max-w-[750px] font-serif text-[43px] font-normal leading-[1.12] tracking-[-0.035em] text-[#faf9fb] sm:text-[58px] md:text-[62px] lg:text-[62px] xl:text-[70px]">
              <span className="block">{hero.title[0]}</span>

              <span className="block">{hero.title[1]}</span>

              {/* Last Heading + Description */}
              <span className="mt-1 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-5">
                <span className="shrink-0">{hero.title[2]}</span>

                <span className="hidden h-[48px] w-[2px] shrink-0 bg-[#b86c54] sm:block" />

                <span className="max-w-[330px] font-sans text-[12px] font-normal leading-[1.8] tracking-normal text-white/75 sm:text-[13px] md:text-[13px]">
                  {hero.text}
                </span>
              </span>
            </h1>
          </motion.div>

          {/* Mobile Description */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-4 max-w-[350px] text-[13px] leading-7 text-white/70 sm:hidden"
          >
            {hero.mobileText}
          </motion.p>

        </div>

        {/* ================= DECORATIVE CURVED ARROW ================= */}
        <motion.div
          initial={{ opacity: 0, x: 20, rotate: 15 }}
          animate={{
            opacity: 1,
            x: [0, 8, 0],
            rotate: [0, -4, 0],
          }}
          transition={{
            opacity: { duration: 1, delay: 1.1 },
            x: { duration: 3, repeat: Infinity },
            rotate: { duration: 3, repeat: Infinity },
          }}
          className="absolute bottom-[22%] left-[40%] hidden text-[#b86c54] lg:block"
        >
          <Image
            src={hero.decorativeArrow}
            alt={hero.decorativeArrowAlt}
            fill
            sizes="130px"
            className="object-contain object-bottom"
          />
        </motion.div>

        {/* ================= BOTTOM LEAF IMAGE ================= */}
        <motion.div
          initial={{ opacity: 0, y: 25, rotate: -10 }}
          animate={{ opacity: 0.5, y: 0, rotate: 0 }}
          transition={{ duration: 1.2, delay: 1 }}
          className="pointer-events-none absolute bottom-0 left-[7%] hidden h-[105px] w-[130px] md:block"
        >
          <Image
            src={hero.decorativeLeaf}
            alt=""
            fill
            sizes="130px"
            className="object-contain object-bottom"
          />
        </motion.div>

        {/* ================= SLIDE INDICATORS ================= */}
        <div className="absolute bottom-7 left-1/2 flex -translate-x-1/2 items-center gap-2 md:bottom-6 md:left-[17%]">
          <span className="h-[11px] w-[11px] rounded-full bg-[#b86c54]" />
          <span className="h-[11px] w-[11px] rounded-full border border-[#b86c54] bg-transparent" />
        </div>

        {/* ================= MOBILE EXPERIENCE BADGE ================= */}
        <div className="absolute right-6 top-7 flex items-center gap-2 rounded-full border border-white/20 bg-black/20 px-3 py-2 backdrop-blur-sm md:hidden">
          <span className="font-serif text-[22px] text-[#b86c54]">{hero.experienceValue}</span>
          <span className="text-[10px] text-white/80">{hero.experienceBadgeLabel}</span>
        </div>
      </div>
    </section>
  );
}
