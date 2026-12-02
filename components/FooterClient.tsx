"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";

import { Phone, Mail, MapPin, ChevronRight } from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";

import type { ReactNode } from "react";
import Image from "next/image";
import { footerContent, navigationContent, siteContent } from "@/data";

const socialIcons = [FaFacebookF, FaInstagram, FaLinkedinIn, FaXTwitter];
const socialLinks = siteContent.socials.map((social, index) => ({
  ...social,
  iconComponent: socialIcons[index],
}));
const contactIcons = [Phone, Mail, MapPin];
const contactInfo = footerContent.contactDetails.map((item, index) => ({
  ...item,
  iconComponent: contactIcons[index],
}));
const quickLinks = footerContent.columns[0].links;
const services = footerContent.columns[1].links;

/* =========================================
   ANIMATION VARIANTS
========================================= */

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.13,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

/* =========================================
   MAIN FOOTER
========================================= */

export default function FooterClient({ currentYear }: { currentYear: number }) {
  const reduceMotion = useReducedMotion();

  const animationVariants = reduceMotion
    ? {
        hidden: { opacity: 1, y: 0 },
        visible: { opacity: 1, y: 0 },
      }
    : itemVariants;

  return (
    <footer className="relative isolate overflow-hidden bg-[#14232d] text-white">
      {/* Dotted background texture */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.17]"
        style={{
          backgroundImage: "radial-gradient(#8a9ba5 0.8px, transparent 0.8px)",
          backgroundSize: "7px 7px",
          maskImage: "linear-gradient(to left, black, transparent 75%)",
          WebkitMaskImage: "linear-gradient(to left, black, transparent 75%)",
        }}
      />

      
      <div className="pointer-events-none absolute -left-32 -top-40 -z-10 h-[400px] w-[400px] rounded-full bg-[#b86c54]/[0.07] blur-[120px]" />

      <div className="mx-auto max-w-[1600px] pt-14 sm:pt-16 lg:pt-[65px] px-5 sm:px-12 xl:px-16">
      

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.15,
          }}
          className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.35fr_0.65fr_0.85fr_1.2fr] lg:gap-9 xl:gap-12"
        >
          

          <motion.div
            variants={animationVariants}
            className="flex flex-col items-start"
          >
            
            <a
              href={navigationContent.links[0].href}
              className="relative z-10 flex shrink-0 items-center"
              aria-label={siteContent.homeLinkLabel}
            >
              <Image
                src={siteContent.logo}
                alt={siteContent.alt}
                width={160}
                height={55}
                priority
                className="h-10 w-auto object-contain sm:h-12 lg:h-[52px]"
              />
            </a>

      
            <p className="mt-6 max-w-[340px] text-[13px] leading-[1.9] text-[#d0d8dd] sm:text-sm">
              {siteContent.description}
            </p>

      
            <div className="mt-7">
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/50">
                {footerContent.followUsLabel}
              </p>

              <div className="flex items-center gap-2.5">
                {socialLinks.map((social) => {
                  const Icon = social.iconComponent;

                  return (
                    <motion.a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      whileHover={
                        reduceMotion
                          ? undefined
                          : {
                              y: -5,
                              scale: 1.08,
                            }
                      }
                      whileTap={reduceMotion ? undefined : { scale: 0.92 }}
                      transition={{
                        duration: 0.25,
                      }}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/80 transition-all duration-300 hover:border-[#b86c54] hover:bg-[#b86c54] hover:text-[#14232d]"
                    >
                      <Icon size={15} />
                    </motion.a>
                  );
                })}
              </div>
            </div>
          </motion.div>

      

          <motion.div variants={animationVariants}>
            <FooterHeading>{footerContent.columns[0].title}</FooterHeading>

            <ul className="mt-5 space-y-3">
              {quickLinks.map((link) => (
                <FooterLink key={link.label} href={link.href}>
                  {link.label}
                </FooterLink>
              ))}
            </ul>
          </motion.div>

          {/* ===================================
              COLUMN 3 - SERVICES
          =================================== */}

          <motion.div variants={animationVariants}>
            <FooterHeading>{footerContent.columns[1].title}</FooterHeading>

            <ul className="mt-5 space-y-3">
              {services.map((service) => (
                <FooterLink key={service.label} href={service.href}>
                  {service.label}
                </FooterLink>
              ))}
            </ul>
          </motion.div>

          {/* ===================================
              COLUMN 4 - CONTACT INFORMATION
          =================================== */}

          <motion.div variants={animationVariants}>
            <FooterHeading>{footerContent.contactTitle}</FooterHeading>

            <div className="mt-5 space-y-5">
              {contactInfo.map((item, index) => {
                const Icon = item.iconComponent;

                return (
                  <motion.a
                    key={item.value}
                    href={item.href}
                    target={index === 2 ? "_blank" : undefined}
                    rel={index === 2 ? "noreferrer" : undefined}
                    whileHover={reduceMotion ? undefined : { x: 5 }}
                    className="group flex items-start gap-3 text-[13px] font-semibold leading-[1.7] text-[#e1e6e9] transition-colors duration-300 hover:text-[#b86c54] sm:text-sm"
                  >
                    <Icon
                      size={19}
                      strokeWidth={1.8}
                      className="mt-0.5 shrink-0 text-white transition-colors duration-300 group-hover:text-[#b86c54]"
                    />

                    <span className="min-w-0 break-words">{item.value}</span>
                  </motion.a>
                );
              })}
            </div>

            {/* Small decorative accent */}
            <div className="mt-10 flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#b86c54]" />
              <span className="h-px w-12 bg-gradient-to-r from-[#b86c54]/60 to-transparent" />
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* =====================================
          COPYRIGHT BAR
      ===================================== */}

      <motion.div
        initial={{
          opacity: 0,
          y: reduceMotion ? 0 : 15,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{ once: true }}
        transition={{
          duration: reduceMotion ? 0 : 0.7,
        }}
        className="mt-12 border-t border-white/10 sm:mt-14"
      >
        <div className="mx-auto flex max-w-[1600px] flex-col items-center justify-center gap-3 px-5 py-6 text-center sm:px-8 sm:py-7 lg:px-10">
          <p className="text-xs text-[#e0e5e8] sm:text-[13px]">
            {footerContent.copyright.replace("{year}", String(currentYear))} <a href="https://lestow.com" target="_blank">{footerContent.designedBy}</a>
          </p>
        </div>
      </motion.div>
    </footer>
  );
}

/* =========================================
   REUSABLE FOOTER HEADING
========================================= */

function FooterHeading({ children }: { children: ReactNode }) {
  return (
    <div>
      <h3 className="text-[15px] font-bold tracking-tight text-white sm:text-base">
        {children}
      </h3>

      <div className="mt-2 h-[2px] w-9 rounded-full bg-[#b86c54] transition-all duration-500 hover:w-16" />
    </div>
  );
}

/* =========================================
   REUSABLE FOOTER LINK
========================================= */

function FooterLink({ href, children }: { href: string; children: ReactNode }) {
  const reduceMotion = useReducedMotion();

  return (
    <li>
      <Link
        href={href}
        className="group inline-flex items-center gap-2 text-[13px] text-[#d5dce0] transition-colors duration-300 hover:text-[#b86c54] sm:text-sm"
      >
        <ChevronRight
          size={14}
          strokeWidth={2.5}
          className={`shrink-0 text-[#b86c54] transition-transform duration-300 ${
            reduceMotion ? "" : "group-hover:translate-x-1"
          }`}
        />

        <span>{children}</span>
      </Link>
    </li>
  );
}
