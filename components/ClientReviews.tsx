
"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Gavel,
  ArrowLeft,
  ArrowRight,
  Quote,
  ShieldCheck,
} from "lucide-react";
import { FaStar } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { testimonialsContent } from "@/data";

export default function ClientReviews() {
  const reviews = testimonialsContent.items.map((review, index) => ({
    id: index + 1,
    name: review.name,
    role: review.role,
    image: review.image,
    review: review.quote,
    rating: review.rating,
  }));
  const reviewCount = reviews.length;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const currentReview = reviews[currentIndex];

  const nextReview = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % reviewCount);
  }, [reviewCount]);

  const previousReview = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + reviews.length) % reviews.length
    );
  };

  // Automatic testimonial slider
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      nextReview();
    }, 5000);

    return () => clearInterval(interval);
  }, [isPaused, nextReview]);

  return (
    <section
      id="testimonials"
      className="relative w-full overflow-hidden bg-[#192a35] py-8 sm:py-12 lg:py-16"
      style={{
        backgroundImage: `
          radial-gradient(circle, rgba(255,255,255,0.075) 1px, transparent 1.2px),
          linear-gradient(120deg, #192a35 0%, #20313c 50%, #172833 100%)
        `,
        backgroundSize: "8px 8px, 100% 100%",
        backgroundPosition: "center, center",
      }}
    >
      {/* Background Decorative Glow */}
      <div
        className="pointer-events-none absolute -left-40 top-20 h-[400px] w-[400px] rounded-full opacity-[0.08] blur-[120px]"
        style={{ background: "#b86c54" }}
      />

      <div className="relative z-10 mx-auto max-w-[1600px] px-5 sm:px-12 xl:px-16">

        {/* ================= HEADER ================= */}
        <div className="mb-10 grid grid-cols-1 gap-7 lg:mb-12 lg:grid-cols-2 lg:gap-12">

          {/* Left Heading */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
          >
            {/* Eyebrow */}
            <div className="mb-3 flex items-center gap-2.5">
              <Gavel
                size={19}
                strokeWidth={1.5}
                className="text-[#b86c54]"
              />

              <span className="text-[12px] font-bold uppercase tracking-[1px] text-white">
                {testimonialsContent.eyebrow}
              </span>
            </div>

            {/* Heading */}
            <h2 className="
              max-w-[550px] text-[34px]
              font-semibold leading-[1.2]
              tracking-[-1px] text-white
              sm:text-[40px] lg:text-[42px]
            ">
              {testimonialsContent.title} {testimonialsContent.highlight}
            </h2>
          </motion.div>

          {/* Right Description + Google Rating */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="flex flex-col justify-between"
          >
            <p className="
              max-w-[440px] text-[13px]
              leading-[1.8] text-white/90
              lg:ml-auto
            ">
              {testimonialsContent.text}
            </p>

            <div className="mt-5 border-t border-white/10 pt-5">
              <div className="flex flex-wrap items-center gap-3">
                <FcGoogle size={21} />

                <span className="text-[13px] font-bold text-white">
                  {testimonialsContent.googleRating}
                </span>

                <div className="flex items-center gap-0.5">
                  {Array.from(
                    { length: testimonialsContent.ratingStars },
                    (_, star) => (
                    <FaStar
                      key={star}
                      className="text-[14px] text-[#b86c54]"
                    />
                    )
                  )}
                </div>

                <span className="text-[12px] font-semibold text-white">
                  {testimonialsContent.googleReviewCount}
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ================= TESTIMONIAL CONTENT ================= */}
        <div
          className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-[0.85fr_1.15fr] xl:gap-6"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={(event) => {
            if (
              !event.currentTarget.contains(
                event.relatedTarget as Node | null
              )
            ) {
              setIsPaused(false);
            }
          }}
        >

          {/* LEFT ATTORNEY IMAGE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, x: -25 }}
            whileInView={{ opacity: 1, scale: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="
              group relative min-h-[320px]
              overflow-hidden rounded-[18px]
              sm:min-h-[400px] lg:min-h-[355px]
              xl:min-h-[390px]
            "
          >
            <Image
              src={testimonialsContent.image}
              alt={testimonialsContent.imageAlt}
              fill
              priority
              sizes="(max-width: 1023px) 100vw, 40vw"
              className="
                object-cover object-center
                transition-transform duration-1000
                group-hover:scale-105
              "
            />

            {/* Image Overlay */}
            <div className="
              absolute inset-0
              bg-gradient-to-t
              from-[#101f2a]/40 via-transparent to-transparent
            "/>

            {/* Image Bottom Label */}
            <div className="absolute bottom-5 left-5 flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-white/10 backdrop-blur-md">
                <ShieldCheck size={19} className="text-[#e3bd69]" />
              </span>

              <span className="text-[12px] font-semibold tracking-wide text-white">
                {testimonialsContent.trustLabel}
              </span>
            </div>
          </motion.div>

          {/* RIGHT REVIEW CARD */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="
              relative flex min-h-[320px]
              flex-col overflow-hidden
              rounded-[18px] bg-[#2c3c47]
              p-6 sm:min-h-[400px] sm:p-8
              lg:min-h-[355px] lg:p-8
              xl:min-h-[390px] xl:p-9
            "
          >
            {/* Large Quote Watermark */}
            <Quote
              size={150}
              strokeWidth={0}
              fill="rgba(255,255,255,0.045)"
              className="
                pointer-events-none absolute
                right-5 top-7 rotate-180
                text-white/5 sm:right-8
              "
            />

            <AnimatePresence mode="popLayout">
              <motion.div
                key={currentReview.id}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.45, ease: "easeInOut" }}
                className="relative z-10 flex flex-1 flex-col"
              >

                {/* Stars */}
                <div className="mb-4 flex items-center gap-1">
                  {Array.from({ length: currentReview.rating }, (_, star) => (
                    <FaStar
                      key={star}
                      className="text-[19px] text-[#b86c54]"
                    />
                  ))}
                </div>

                {/* Review Text */}
                <blockquote className="
                  max-w-[620px] text-[16px]
                  font-semibold leading-[1.7]
                  tracking-[-0.3px] text-white
                  sm:text-[17px] lg:text-[16px]
                  xl:text-[17px]
                ">
                  {"\""}
                  {currentReview.review}
                  {"\""}
                </blockquote>

                {/* Divider */}
                <div className="mb-6 mt-auto border-t border-white/10 pt-6 sm:mb-0 sm:mt-8"/>

                {/* Reviewer Information + Controls */}
                <div className="
                  mt-auto flex flex-wrap
                  items-center justify-between gap-4
                ">
                  {/* Profile */}
                  <div className="flex items-center gap-3">
                    <div className="
                      relative h-10 w-10 shrink-0
                      overflow-hidden rounded-full
                      border border-[#b86c54]/40
                    ">
                      <Image
                        src={currentReview.image}
                        alt={currentReview.name}
                        fill
                        sizes="40px"
                        className="object-cover"
                      />
                    </div>

                    <div>
                      <h3 className="text-[14px] font-bold text-white">
                        {currentReview.name}
                      </h3>

                      <p className="mt-0.5 text-[12px] text-white/75">
                        {currentReview.role}
                      </p>
                    </div>
                  </div>

                  {/* Navigation Controls */}
                  <div className="flex items-center gap-2.5">
                    <motion.button
                      type="button"
                      onClick={previousReview}
                      whileHover={{
                        backgroundColor: "#b86c54",
                        borderColor: "#b86c54",
                        color: "#172c3b",
                      }}
                      whileTap={{ scale: 0.9 }}
                      aria-label={testimonialsContent.previousLabel}
                      className="
                        flex h-9 w-9 items-center
                        justify-center rounded-full
                        border border-white/15
                        text-white transition-colors
                      "
                    >
                      <ArrowLeft size={17} />
                    </motion.button>

                    <motion.button
                      type="button"
                      onClick={nextReview}
                      whileHover={{
                        backgroundColor: "#b86c54",
                        borderColor: "#b86c54",
                        color: "#172c3b",
                      }}
                      whileTap={{ scale: 0.9 }}
                      aria-label={testimonialsContent.nextLabel}
                      className="
                        flex h-9 w-9 items-center
                        justify-center rounded-full
                        border border-white/15
                        text-white transition-colors
                      "
                    >
                      <ArrowRight size={17} />
                    </motion.button>
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>


        {/* Review Pagination */}
        <div className="mt-8 flex justify-center gap-2">
          {reviews.map((review, index) => (
            <button
              key={review.id}
              type="button"
              onClick={() => setCurrentIndex(index)}
              aria-label={testimonialsContent.paginationLabelTemplate.replace(
                "{number}",
                String(index + 1)
              )}
              aria-current={currentIndex === index ? "true" : undefined}
              className={`
                h-1.5 rounded-full transition-all duration-500
                ${
                  currentIndex === index
                    ? "w-8 bg-[#b86c54]"
                    : "w-2 bg-white/30 hover:bg-white/60"
                }
              `}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
