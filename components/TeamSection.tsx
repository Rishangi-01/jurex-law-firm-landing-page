
"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Gavel,
} from "lucide-react";

import {
  FaFacebookF,
  FaXTwitter,
  FaLinkedinIn,
  FaInstagram,
} from "react-icons/fa6";
import { teamContent } from "@/data";

const teamMembers = teamContent.members;
const socialKeys = ["facebook", "twitter", "linkedin", "instagram"] as const;
const socialIcons = [FaFacebookF, FaXTwitter, FaLinkedinIn, FaInstagram];
const socialLinks = teamContent.socials.map((social, index) => ({
  ...social,
  key: socialKeys[index],
  Icon: socialIcons[index],
}));


// =========================================
// INFINITE SLIDER LOGIC
// =========================================

// Duplicate cards 3 times for seamless looping
const loopedMembers = [
  ...teamMembers,
  ...teamMembers,
  ...teamMembers,
];

export default function TeamSection() {
  // Start from the middle copy
  const [currentIndex, setCurrentIndex] = useState(
    teamMembers.length
  );

  const [visibleCards, setVisibleCards] = useState(4);
  const [isPaused, setIsPaused] = useState(false);
  const [isJumping, setIsJumping] = useState(false);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const totalCards = teamMembers.length;

  const maxIndex = Math.max(
    0,
    totalCards - visibleCards
  );

  // =========================================
  // RESPONSIVE CARDS
  // =========================================

  useEffect(() => {
    const updateCards = () => {
      const width = window.innerWidth;

      if (width < 640) {
        setVisibleCards(1);
      } else if (width < 1024) {
        setVisibleCards(2);
      } else if (width < 1280) {
        setVisibleCards(3);
      } else {
        setVisibleCards(4);
      }
    };

    updateCards();

    window.addEventListener("resize", updateCards);

    return () => {
      window.removeEventListener("resize", updateCards);
    };
  }, []);

  // Reset to middle duplicate after responsive changes
  useEffect(() => {
    setCurrentIndex(totalCards);
  }, [visibleCards, totalCards]);

  // =========================================
  // NEXT SLIDE
  // =========================================

  const nextSlide = useCallback(() => {
    if (isJumping) return;

    setCurrentIndex((prev) => prev + 1);
  }, [isJumping]);

  // =========================================
  // PREVIOUS SLIDE
  // =========================================

  const prevSlide = useCallback(() => {
    if (isJumping) return;

    setCurrentIndex((prev) => Math.max(0, prev - 1));
  }, [isJumping]);

  // =========================================
  // SEAMLESS LOOP RESET
  // =========================================

  const handleAnimationComplete = useCallback(() => {
    if (isJumping) return;

    // Reached the end of the middle copy
    // Jump to the identical first card in middle copy
    if (
      currentIndex === 0 ||
      currentIndex === totalCards * 2
    ) {
      setIsJumping(true);
      setCurrentIndex(totalCards);

      // Disable transition only during invisible reset
      window.setTimeout(() => {
        setIsJumping(false);
      }, 50);
    }
  }, [currentIndex, totalCards, isJumping]);

  // =========================================
  // AUTO PLAY
  // =========================================

  useEffect(() => {
    if (
      isPaused ||
      isJumping ||
      totalCards <= visibleCards
    ) {
      return;
    }

    const interval = window.setInterval(() => {
      setCurrentIndex((prev) => prev + 1);
    }, 3500);

    return () => window.clearInterval(interval);
  }, [
    isPaused,
    isJumping,
    visibleCards,
    totalCards,
  ]);


  const activeIndex =
    ((currentIndex - totalCards) % totalCards + totalCards) %
    totalCards;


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
            <div className="
              mb-4 inline-flex items-center gap-2
              rounded-full border border-[#b86c54]/25
              px-3 py-1.5
            ">
              <span className="h-2 w-2 rounded-full bg-[#b86c54]" />

              <span className="
                font-serif text-[15px]
                tracking-wide text-[#172c3b]
              ">
                {teamContent.eyebrow}
              </span>
            </div>

            {/* Heading */}
            <h2 className="
              font-serif text-[35px] font-normal
              leading-[1.16] tracking-[-1px]
              text-[#10283d]
              sm:text-[44px]
              lg:text-[46px]
              xl:text-[48px]
            ">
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
              className="
                flex h-14 w-14 items-center justify-center
                rounded-xl bg-white text-[#10283d]
                shadow-sm transition-colors duration-300
              "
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
              className="
                flex h-14 w-14 items-center justify-center
                rounded-xl bg-white text-[#10283d]
                shadow-sm transition-colors duration-300
              "
            >
              <ArrowRight size={21} strokeWidth={1.8} />
            </motion.button>
          </motion.div>
        </div>

        {/* ================= TEAM SLIDER ================= */}
        <div
  className="relative"
  onMouseEnter={() => setIsPaused(true)}
  onMouseLeave={() => {
    setIsPaused(false);
    setHoveredCard(null);
  }}
>
          
<div className="overflow-hidden">
  <motion.div
    className="flex"
    animate={{
      x: `-${currentIndex * (100 / loopedMembers.length)}%`,
    }}
    transition={{
      duration: isJumping ? 0 : 0.85,
      ease: [0.22, 1, 0.36, 1],
    }}
    onAnimationComplete={handleAnimationComplete}
    style={{
      width: `${
        (loopedMembers.length / visibleCards) * 100
      }%`,
    }}
  >
    {loopedMembers.map((member, index) => {
      const isHovered = hoveredCard === member.id;

      return (
        <div
          key={`${member.id}-${index}`}
          className="px-1.5 sm:px-2.5"
          style={{
            flex: `0 0 ${
              100 / loopedMembers.length
            }%`,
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
                      className="
                        group relative isolate
                        h-[380px] w-full cursor-pointer
                        overflow-hidden rounded-[21px]
                        bg-[#e5ddd5]
                        sm:h-[400px]
                        lg:h-[360px]
                        xl:h-[390px]
                      "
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
                          sizes="
                            (max-width: 639px) 100vw,
                            (max-width: 1023px) 50vw,
                            (max-width: 1279px) 33vw,
                            25vw
                          "
                          className="object-cover object-center"
                        />
                      </motion.div>

                      {/* Dark bottom gradient */}
                      <div
                        className="
                          absolute inset-0 z-[1]
                          bg-gradient-to-t
                          from-black/25 via-transparent to-transparent
                          opacity-70 transition-opacity duration-500
                          group-hover:opacity-0
                        "
                      />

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
                        className="
                          absolute inset-0 z-[2]
                          flex flex-col justify-between
                          bg-[#a65f4b]/90 p-5
                          sm:p-6
                        "
                        style={{
                          pointerEvents: isHovered ? "auto" : "none",
                        }}
                      >
                        {/* Social Media Icons */}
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
                                className="
                                  flex h-[42px] w-[42px]
                                  items-center justify-center
                                  rounded-full bg-white
                                  text-[#b86c54]
                                  shadow-sm transition-colors duration-300
                                "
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
                            transition={{ duration: 0.4, delay: 0.12 }}
                            className="
                              font-serif text-[25px]
                              font-normal leading-tight text-white
                              sm:text-[28px]
                            "
                          >
                            {member.name}
                          </motion.h3>

                          <motion.p
                            initial={{ opacity: 0, y: 12 }}
                            animate={{
                              opacity: isHovered ? 1 : 0,
                              y: isHovered ? 0 : 12,
                            }}
                            transition={{ duration: 0.4, delay: 0.2 }}
                            className="
                              mt-2 text-[15px] font-medium
                              text-white
                            "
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
                        transition={{ duration: 0.3 }}
                        className="
                          absolute bottom-4 right-4 z-[3]
                          flex h-12 w-12 items-center
                          justify-center rounded-full
                          bg-[#a65f4b] text-white
                          shadow-lg sm:bottom-5 sm:right-5
                        "
                      >
                        <Gavel size={21} strokeWidth={1.7} />
                      </motion.div>
                    </motion.article>

        </div>
      );
    })}
  </motion.div>
</div>

        </div>

        {/* ================= PAGINATION ================= */}
        <div className="mt-9 flex items-center justify-center gap-2">
          {Array.from({ length: maxIndex + 1 }).map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setCurrentIndex(totalCards + index)}
              aria-label={teamContent.slideLabelTemplate.replace(
                "{number}",
                String(index + 1)
              )}
              aria-current={activeIndex === index ? "true" : undefined}
              className={`
                h-2 rounded-full transition-all duration-500
                ${
                  activeIndex === index
                    ? "w-9 bg-[#b86c54]"
                    : "w-2 bg-[#b86c54]/25 hover:bg-[#b86c54]/60"
                }
              `}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
