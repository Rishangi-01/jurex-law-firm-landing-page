
"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Gavel } from "lucide-react";

import {
  FaFacebookF,
  FaXTwitter,
  FaLinkedinIn,
  FaInstagram,
} from "react-icons/fa6";

import { SwiperSlide } from "swiper/react";
import { Autoplay, A11y } from "swiper/modules";
import type { Swiper as SwiperInstance } from "swiper";

import "swiper/css";

import { teamContent } from "@/data";

const Swiper = dynamic(
  () => import("swiper/react").then((module) => module.Swiper),
  { ssr: false }
);

const teamMembers = teamContent.members;

const socialKeys = [
  "facebook",
  "twitter",
  "linkedin",
  "instagram",
] as const;

const socialIcons = [
  FaFacebookF,
  FaXTwitter,
  FaLinkedinIn,
  FaInstagram,
];

const socialLinks = teamContent.socials.map((social, index) => ({
  ...social,
  key: socialKeys[index],
  Icon: socialIcons[index],
}));

export default function TeamSection() {
  const swiperRef = useRef<SwiperInstance | null>(null);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const nextSlide = () => {
    swiperRef.current?.slideNext();
  };

  const prevSlide = () => {
    swiperRef.current?.slidePrev();
  };

  return (
    <section
      id="teams"
      className="relative w-full overflow-hidden bg-[#f5f2ef] py-8 sm:py-12 lg:py-16"
    >
      <div className="mx-auto max-w-[1600px] px-5 sm:px-12 xl:px-16">

        {/* ================= HEADER ================= */}

        <div className="mb-12 flex flex-col items-start justify-between gap-7 sm:mb-14 lg:flex-row lg:items-center">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="max-w-[850px]"
          >

            {/* Eyebrow */}

            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#b86c54]/25 px-3 py-1.5">

              <span className="h-2 w-2 rounded-full bg-[#b86c54]" />

              <span className="font-serif text-[15px] tracking-wide text-[#172c3b]">
                {teamContent.eyebrow}
              </span>

            </div>

            {/* Heading */}

            <h2 className="font-serif text-[35px] font-normal leading-[1.16] tracking-[-1px] text-[#10283d] sm:text-[44px] lg:text-[46px] xl:text-[48px]">

              {teamContent.title}

              <br className="hidden sm:block" />

              {teamContent.titleLine2}{" "}

              <span className="text-[#b86c54]">
                {teamContent.highlight}
              </span>

            </h2>

          </motion.div>

          {/* ================= NAVIGATION BUTTONS ================= */}

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex shrink-0 items-center gap-2.5"
          >

            <motion.button
              type="button"
              onClick={prevSlide}
              whileHover={{
                backgroundColor: "#b86c54",
                color: "#ffffff",
                y: -3,
              }}
              whileTap={{ scale: 0.9 }}
              aria-label={teamContent.previousLabel}
              className="flex h-14 w-14 items-center justify-center rounded-xl bg-white text-[#10283d] shadow-sm transition-colors duration-300"
            >
              <ArrowLeft size={21} strokeWidth={1.8} />
            </motion.button>

            <motion.button
              type="button"
              onClick={nextSlide}
              whileHover={{
                backgroundColor: "#b86c54",
                color: "#ffffff",
                y: -3,
              }}
              whileTap={{ scale: 0.9 }}
              aria-label={teamContent.nextLabel}
              className="flex h-14 w-14 items-center justify-center rounded-xl bg-white text-[#10283d] shadow-sm transition-colors duration-300"
            >
              <ArrowRight size={21} strokeWidth={1.8} />
            </motion.button>

          </motion.div>

        </div>

        {/* ================= TEAM SWIPER ================= */}

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.8 }}
          className="w-full min-w-0"
        >

          <Swiper
            modules={[Autoplay, A11y]}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            loop={true}
            speed={850}
            grabCursor={true}
            watchOverflow={true}
            slidesPerView={1}
            spaceBetween={16}
            autoplay={{
              delay: 3500,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            breakpoints={{
              480: {
                slidesPerView: 1.2,
                spaceBetween: 18,
              },

              640: {
                slidesPerView: 2,
                spaceBetween: 20,
              },

              1024: {
                slidesPerView: 3,
                spaceBetween: 22,
              },

              1280: {
                slidesPerView: 4,
                spaceBetween: 24,
              },

              1440: {
                slidesPerView: 4,
                spaceBetween: 24,
              },
            }}
            style={{
              width: "100%",
              overflow: "hidden",
            }}
          >

            {teamMembers.map((member, index) => {

              const isHovered = hoveredCard === member.id;

              return (

                <SwiperSlide
                  key={`${member.id}-${index}`}
                  style={{
                    height: "auto",
                  }}
                >

                  <motion.article
                    initial={{ opacity: 0, y: 35 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.65,
                      delay: (index % 4) * 0.12,
                    }}
                    onMouseEnter={() => setHoveredCard(member.id)}
                    onMouseLeave={() => setHoveredCard(null)}
                    onFocus={() => setHoveredCard(member.id)}
                    onBlur={(event) => {
                      if (
                        !event.currentTarget.contains(
                          event.relatedTarget as Node | null
                        )
                      ) {
                        setHoveredCard(null);
                      }
                    }}
                    className="group relative isolate h-[380px] w-full cursor-pointer overflow-hidden rounded-[21px] bg-[#e5ddd5] sm:h-[400px] lg:h-[360px] xl:h-[390px]"
                  >

                    {/* Attorney Image */}

                    <motion.div
                      className="absolute inset-0"
                      animate={{
                        scale: isHovered ? 1.07 : 1,
                      }}
                      transition={{
                        duration: 0.8,
                        ease: "easeOut",
                      }}
                    >

                      <Image
                        src={member.image}
                        alt={member.name}
                        fill
                        sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, (max-width: 1439px) 33vw, 25vw"
                        className="object-cover object-center"
                      />

                    </motion.div>

                    {/* Dark Bottom Gradient */}

                    <div className="absolute inset-0 z-[1] bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-0" />

                    {/* ================= HOVER OVERLAY ================= */}

                    <motion.div
                      initial={false}
                      animate={{
                        opacity: isHovered ? 1 : 0,
                        y: isHovered ? 0 : 35,
                      }}
                      transition={{
                        duration: 0.5,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="absolute inset-0 z-[2] flex flex-col justify-between bg-[#a65f4b]/90 p-5 sm:p-6"
                      style={{
                        pointerEvents: isHovered ? "auto" : "none",
                      }}
                    >

                      {/* Social Media Links */}

                      <div className="flex justify-end">

                        <div className="flex flex-col gap-2.5">

                          {socialLinks.map(({ key, Icon, label }, i) => (

                            <motion.a
                              key={key}
                              href={member[key]}
                              aria-label={`${member.name} ${label}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              initial={{ opacity: 0, x: 20 }}
                              animate={{
                                opacity: isHovered ? 1 : 0,
                                x: isHovered ? 0 : 20,
                              }}
                              transition={{
                                duration: 0.3,
                                delay: isHovered ? i * 0.08 : 0,
                              }}
                              tabIndex={isHovered ? 0 : -1}
                              whileHover={{
                                scale: 1.12,
                                backgroundColor: "#172c3b",
                                color: "#ffffff",
                              }}
                              className="flex h-[42px] w-[42px] items-center justify-center rounded-full bg-white text-[#b86c54] shadow-sm transition-colors duration-300"
                            >

                              <Icon size={17} />

                            </motion.a>

                          ))}

                        </div>

                      </div>

                      {/* Name and Designation */}

                      <div className="pb-1 text-center">

                        <motion.h3
                          initial={{ opacity: 0, y: 15 }}
                          animate={{
                            opacity: isHovered ? 1 : 0,
                            y: isHovered ? 0 : 15,
                          }}
                          transition={{
                            duration: 0.4,
                            delay: 0.12,
                          }}
                          className="font-serif text-[25px] font-normal leading-tight text-white sm:text-[28px]"
                        >
                          {member.name}
                        </motion.h3>

                        <motion.p
                          initial={{ opacity: 0, y: 12 }}
                          animate={{
                            opacity: isHovered ? 1 : 0,
                            y: isHovered ? 0 : 12,
                          }}
                          transition={{
                            duration: 0.4,
                            delay: 0.2,
                          }}
                          className="mt-2 text-[15px] font-medium text-white"
                        >
                          {member.role}
                        </motion.p>

                      </div>

                    </motion.div>

                    {/* Bottom Right Legal Icon */}

                    <motion.div
                      animate={{
                        opacity: isHovered ? 0 : 1,
                        scale: isHovered ? 0.7 : 1,
                        rotate: isHovered ? -20 : 0,
                      }}
                      transition={{
                        duration: 0.3,
                      }}
                      className="absolute bottom-4 right-4 z-[3] flex h-12 w-12 items-center justify-center rounded-full bg-[#a65f4b] text-white shadow-lg sm:bottom-5 sm:right-5"
                    >
                      <Gavel size={21} strokeWidth={1.7} />
                    </motion.div>

                  </motion.article>

                </SwiperSlide>

              );

            })}

          </Swiper>

        </motion.div>

      </div>
    </section>
  );
}
