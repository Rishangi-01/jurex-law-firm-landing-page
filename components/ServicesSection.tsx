
"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  Scale,
  Landmark,
  Users,
  Gavel,
  BriefcaseBusiness,
  ShieldCheck,
} from "lucide-react";

import dynamic from "next/dynamic";
import { Autoplay, Pagination } from "swiper/modules";
import { servicesContent } from "@/data";

import "swiper/css";
import "swiper/css/pagination";

const Swiper = dynamic(
  () => import("swiper/react").then((module) => module.Swiper),
  { ssr: false }
);
const SwiperSlide = dynamic(
  () => import("swiper/react").then((module) => module.SwiperSlide),
  { ssr: false }
);

const serviceIcons = [
  Scale,
  Landmark,
  Users,
  Gavel,
  BriefcaseBusiness,
  ShieldCheck,
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: "easeOut" as const,
    },
  },
};

export default function ServicesSection() {
  const services = servicesContent.items.map((service, index) => ({
    ...service,
    icon: serviceIcons[index],
  }));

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
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={24}
            slidesPerView={1}
            loop={true}
            speed={850}
            grabCursor={true}
            watchSlidesProgress={true}
            autoplay={{
              delay: 2800,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            pagination={{
              clickable: true,
              el: ".services-pagination",
            }}
            breakpoints={{
              540: {
                slidesPerView: 1.5,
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
                spaceBetween: 26,
              },
            }}
            className="overflow-visible overflow-x-hidden"
          >
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <SwiperSlide key={service.title} className="!h-auto">
                  <motion.div
                    variants={cardVariants}
                    className="h-full"
                  >
                    <a
                      href={servicesContent.itemHref}
                      aria-label={servicesContent.ariaLabelTemplate.replace(
                        "{title}",
                        service.title
                      )}
                      className="
                        group relative flex h-full min-h-[300px]
                        flex-col overflow-hidden
                        rounded-[19px]
                        border border-white/[0.12]
                        bg-[#2d3c46]
                        p-7 sm:min-h-[310px]
                        transition-all duration-500 ease-out

                        hover:-translate-y-2
                        hover:border-[#b86c54]
                        hover:bg-[#b86c54]
                        hover:shadow-[0_20px_45px_rgba(203,163,75,0.18)]

                        focus-visible:outline-none
                        focus-visible:ring-2
                        focus-visible:ring-[#b86c54]
                      "
                    >

                      {/* Decorative Background Circle */}
                      <div className="
                        pointer-events-none absolute
                        -right-16 -top-16
                        h-40 w-40 rounded-full
                        bg-white/[0.04]
                        transition-all duration-700
                        group-hover:scale-[2.5]
                        group-hover:bg-white/[0.08]
                      "/>

                      {/* Card Heading + Arrow */}
                      <div className="
                        relative z-10 flex
                        items-start justify-between gap-3
                      ">
                        <h3 className="
                          max-w-[175px]
                          text-[18px] font-semibold
                          leading-[1.35] tracking-[-0.5px]
                          text-white
                          transition-colors duration-500
                          group-hover:text-white
                        ">
                          {service.title}
                        </h3>

                        {/* Arrow Circle */}
                        <span className="
                          flex h-[38px] w-[38px]
                          shrink-0 items-center justify-center
                          rounded-full border border-white/15
                          text-white
                          transition-all duration-500
                          group-hover:rotate-45
                          group-hover:border-white
                          group-hover:bg-white/10
                        ">
                          <ArrowUpRight
                            size={20}
                            strokeWidth={1.8}
                          />
                        </span>
                      </div>

                      {/* Service Icon */}
                      <div className="
                        relative z-10 mt-7 mb-7
                        flex h-[54px] w-[54px]
                        items-center justify-center
                      ">
                        <Icon
                          size={47}
                          strokeWidth={1.35}
                          className="
                            text-white
                            transition-all duration-500
                            group-hover:scale-110
                            group-hover:-rotate-3
                          "
                        />
                      </div>

                      {/* Description */}
                      <p className="
                        relative z-10 mt-auto
                        max-w-[235px]
                        text-[14px] leading-[1.75]
                        text-white/90
                        transition-colors duration-500
                        group-hover:text-white
                      ">
                        {service.description}
                      </p>

                      {/* Bottom Learn More */}
                      <div className="
                        relative z-10 mt-4
                        flex items-center gap-2
                        overflow-hidden
                        text-[12px] font-bold uppercase
                        tracking-[0.7px] text-white
                        opacity-0
                        -translate-y-2
                        transition-all duration-500
                        group-hover:translate-y-0
                        group-hover:opacity-100
                      ">
                        {servicesContent.learnMore}
                        <ArrowRight size={15} />
                      </div>

                    </a>
                  </motion.div>
                </SwiperSlide>
              );
            })}
          </Swiper>

        </motion.div>
      </div>
    </section>
  );
}
