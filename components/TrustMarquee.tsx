
"use client";

import { motion, useReducedMotion } from "framer-motion";
import { trustMarqueeContent } from "@/data";

export default function TrustMarquee() {
  const shouldReduceMotion = useReducedMotion();
  const items = trustMarqueeContent.items.map(
    (item) => `${item.title} ${item.text}`
  );

  return (
    <section className="relative w-full overflow-hidden border-y border-white/[0.06] bg-[#303d47] py-5 sm:py-6">

     
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,173,81,0.09),transparent_65%)]" />

     
      <div className="relative flex overflow-hidden">

        <motion.div
          className="flex w-max shrink-0 items-center"
          animate={
            shouldReduceMotion
              ? { x: 0 }
              : { x: ["0%", "-50%"] }
          }
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : {
                  duration: 28,
                  ease: "linear",
                  repeat: Infinity,
                }
          }
        >
        
          {[0, 1].map((group) => (
            <div
              key={group}
              className="flex shrink-0 items-center"
              aria-hidden={group === 1}
            >
              {items.map((item) => (
                <div
                  key={`${group}-${item}`}
                  className="flex shrink-0 items-center gap-7 sm:gap-9 lg:gap-10 px-5 sm:px-12 xl:px-16"
                >
                  <span className="whitespace-nowrap text-[18px] font-bold tracking-tight text-white sm:text-[22px] md:text-[25px] lg:text-[27px]">
                    {item}
                  </span>

               
                  <span className="select-none text-[25px] font-black leading-none text-white sm:text-[29px] lg:text-[32px]">
                    {trustMarqueeContent.separator}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </motion.div>
      </div>

    </section>
  );
}
