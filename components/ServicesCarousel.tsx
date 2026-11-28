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
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import { servicesContent } from "@/data";

import "swiper/css";
import "swiper/css/pagination";

const serviceIcons = [
  Scale,
  Landmark,
  Users,
  Gavel,
  BriefcaseBusiness,
  ShieldCheck,
];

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

export default function ServicesCarousel() {
  const services = servicesContent.items.map((service, index) => ({
    ...service,
    icon: serviceIcons[index],
  }));

  return (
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
            <motion.div variants={cardVariants} className="h-full">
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
                <div
                  className="
                    pointer-events-none absolute
                    -right-16 -top-16
                    h-40 w-40 rounded-full
                    bg-white/[0.04]
                    transition-all duration-700
                    group-hover:scale-[2.5]
                    group-hover:bg-white/[0.08]
                  "
                />

                <div
                  className="
                    relative z-10 flex
                    items-start justify-between gap-3
                  "
                >
                  <h3
                    className="
                      max-w-[175px]
                      text-[18px] font-semibold
                      leading-[1.35] tracking-[-0.5px]
                      text-white
                      transition-colors duration-500
                      group-hover:text-white
                    "
                  >
                    {service.title}
                  </h3>

                  <span
                    className="
                      flex h-[38px] w-[38px]
                      shrink-0 items-center justify-center
                      rounded-full border border-white/15
                      text-white
                      transition-all duration-500
                      group-hover:rotate-45
                      group-hover:border-white
                      group-hover:bg-white/10
                    "
                  >
                    <ArrowUpRight size={20} strokeWidth={1.8} />
                  </span>
                </div>

                <div
                  className="
                    relative z-10 mt-7 mb-7
                    flex h-[54px] w-[54px]
                    items-center justify-center
                  "
                >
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

                <p
                  className="
                    relative z-10 mt-auto
                    max-w-[235px]
                    text-[14px] leading-[1.75]
                    text-white/90
                    transition-colors duration-500
                    group-hover:text-white
                  "
                >
                  {service.description}
                </p>

                <div
                  className="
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
                  "
                >
                  {servicesContent.learnMore}
                  <ArrowRight size={15} />
                </div>
              </a>
            </motion.div>
          </SwiperSlide>
        );
      })}
    </Swiper>
  );
}
