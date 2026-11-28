
"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import { motion, useReducedMotion } from "motion/react";

import {
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  Gavel,
  CheckCircle2,
} from "lucide-react";

import {
  FaPinterestP,
  FaXTwitter,
  FaFacebookF,
  FaInstagram,
} from "react-icons/fa6";
import { contactContent, siteContent } from "@/data";

function getContactValue(field: string) {
  switch (field) {
    case "phones":
      return siteContent.phones[0];
    case "emails":
      return siteContent.emails[0];
    case "address":
      return siteContent.addressLines.join(" ");
    default:
      throw new Error(`Unknown contact field: ${field}`);
  }
}
const contactIcons = [Phone, Mail, MapPin];
const contactInfo = contactContent.cards.map((item, index) => ({
  ...item,
  icon: contactIcons[index],
  value: getContactValue(item.field),
}));
function getSocialIcon(icon: string) {
  switch (icon) {
    case "pinterest":
      return FaPinterestP;
    case "x":
      return FaXTwitter;
    case "facebook":
      return FaFacebookF;
    case "instagram":
      return FaInstagram;
    default:
      throw new Error(`Unknown contact social icon: ${icon}`);
  }
}
const socialLinks = contactContent.socials.map((social) => ({
  ...social,
  icon: getSocialIcon(social.icon),
}));

const inputClass =
  "w-full rounded-xl border border-transparent bg-white px-4 py-3.5 text-sm text-[#182d3c] placeholder:text-[#92969a] outline-none transition-all duration-300 hover:border-[#d6b35b]/40 focus:border-[#b86c54] focus:ring-4 focus:ring-[#b86c54]/10";

const labelClass =
  "mb-2.5 block text-sm font-semibold text-[#182d3c]";

export default function ContactUs() {
  const reduceMotion = useReducedMotion();

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const fadeUp = {
    hidden: {
      opacity: 0,
      y: reduceMotion ? 0 : 25,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduceMotion ? 0 : 0.7,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setIsLoading(true);

    // Connect your API / backend here.
    // This currently demonstrates the frontend form interaction.
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
    }, reduceMotion ? 0 : 800);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden bg-white w-full py-8 sm:py-12 lg:py-16"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-40 top-0 h-[400px] w-[400px] rounded-full bg-[#b86c54]/[0.06] blur-[120px]" />

      <div className="relative mx-auto max-w-[1600px] px-5 sm:px-12 xl:px-16">

        <div className="grid grid-cols-1 items-stretch gap-0 overflow-hidden rounded-[22px] bg-[#f4f5ef] p-2 shadow-[0_15px_55px_rgba(25,35,35,0.06)] lg:grid-cols-2 lg:gap-3 lg:rounded-[25px] lg:p-2">

          {/* =====================================
              LEFT SIDE - CONTACT INFORMATION
          ===================================== */}
          <motion.div
            initial={{
              opacity: 0,
              x: reduceMotion ? 0 : -35,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
              amount: 0.15,
            }}
            transition={{
              duration: reduceMotion ? 0 : 0.9,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="group relative flex min-h-[490px] flex-col overflow-hidden rounded-[16px] bg-[#17242c] px-6 py-8 text-white sm:min-h-[510px] sm:px-8 sm:py-9 lg:min-h-[525px] lg:px-8 xl:px-9"
          >
            {/* Background image */}
            <Image
              src={contactContent.hero.image.src}
              alt={contactContent.hero.image.alt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center transition-transform duration-[1500ms] ease-out group-hover:scale-[1.04]"
            />

            {/* Dark overlay */}
            <div className="absolute inset-0 bg-[#111c24]/75" />

            <div className="absolute inset-0 bg-gradient-to-b from-[#111c24]/70 via-[#111c24]/55 to-[#111c24]/85" />

            {/* Left content */}
            <div className="relative z-10 flex h-full flex-1 flex-col">

              {/* Heading */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
              >
                <h2 className="text-2xl font-bold tracking-tight text-white sm:text-[27px]">
                  {contactContent.sectionHeading}
                </h2>

                <p className="mt-2 max-w-[440px] text-sm leading-[1.8] text-white/90">
                  {contactContent.text}
                </p>
              </motion.div>

              {/* Contact details */}
              <div className="mt-8 flex flex-1 flex-col justify-center">

                {contactInfo.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <motion.a
                      key={item.title}
                      href={item.href}
                      target={
                        index === 2 ? "_blank" : undefined
                      }
                      rel={
                        index === 2 ? "noreferrer" : undefined
                      }
                      initial={{
                        opacity: 0,
                        x: reduceMotion ? 0 : -20,
                      }}
                      whileInView={{
                        opacity: 1,
                        x: 0,
                      }}
                      viewport={{ once: true }}
                      transition={{
                        duration: reduceMotion ? 0 : 0.6,
                        delay: reduceMotion ? 0 : 0.15 * index,
                      }}
                      className={`group/item flex items-start gap-4 py-6 transition-colors duration-300 ${
                        index !== 0
                          ? "border-t border-white/15"
                          : ""
                      }`}
                    >
                      {/* Icon */}
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center text-[#b86c54] transition-transform duration-300 group-hover/item:-translate-y-1">
                        <Icon
                          size={23}
                          strokeWidth={1.6}
                        />
                      </div>

                      {/* Text */}
                      <div className="min-w-0">
                        <h3 className="text-base font-bold text-white">
                          {item.title}
                        </h3>

                        <p className="mt-1.5 break-words text-sm leading-relaxed text-white/90 transition-colors duration-300 group-hover/item:text-[#e7c66f]">
                          {item.value}
                        </p>
                      </div>
                    </motion.a>
                  );
                })}
              </div>

              {/* Social media */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="mt-2 flex items-center gap-3"
              >
                {socialLinks.map((social) => {
                  const Icon = social.icon;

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
                      whileTap={
                        reduceMotion
                          ? undefined
                          : { scale: 0.92 }
                      }
                      transition={{
                        duration: 0.25,
                      }}
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm transition-colors duration-300 hover:bg-[#b86c54] hover:text-[#17242c]"
                    >
                      <Icon size={15} />
                    </motion.a>
                  );
                })}
              </motion.div>

            </div>
          </motion.div>

          {/* =====================================
              RIGHT SIDE - CONTACT FORM
          ===================================== */}
          <motion.div
            initial={{
              opacity: 0,
              x: reduceMotion ? 0 : 35,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
              amount: 0.15,
            }}
            transition={{
              duration: reduceMotion ? 0 : 0.9,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="flex min-w-0 flex-col justify-center px-5 py-10 sm:px-8 sm:py-12 lg:px-6 lg:py-8 xl:px-7 2xl:px-9"
          >

            {/* Form heading */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="mb-8"
            >
              <div className="mb-3 flex items-center gap-3">
                <Gavel
                  size={17}
                  strokeWidth={1.5}
                  className="text-[#b86c54]"
                />

                <span className="text-[11px] font-bold uppercase tracking-[0.13em] text-[#182d3c]">
                  {contactContent.form.eyebrow}
                </span>
              </div>

              <h2
                id="contact-heading"
                className="text-[36px] font-medium leading-tight tracking-[-0.04em] text-[#182d3c] sm:text-[42px] lg:text-[38px] xl:text-[42px]"
              >
                {contactContent.form.heading}
              </h2>

              <div className="mt-3 h-[2px] w-14 rounded-full bg-[#b86c54]" />
            </motion.div>

            {/* Success message */}
            {isSubmitted ? (
              <motion.div
                initial={{
                  opacity: 0,
                  y: reduceMotion ? 0 : 15,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                className="flex min-h-[300px] flex-col items-center justify-center text-center"
              >
                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#b86c54]/15 text-[#b86c54]">
                  <CheckCircle2 size={34} />
                </div>

                <h3 className="text-2xl font-bold text-[#182d3c]">
                  {contactContent.form.successTitle}
                </h3>

                <p className="mt-3 max-w-sm text-sm leading-7 text-gray-500">
                  {contactContent.form.successText}
                </p>

                <button
                  type="button"
                  onClick={() => setIsSubmitted(false)}
                  className="mt-6 font-semibold text-[#b86c54] underline underline-offset-4"
                >
                  {contactContent.form.resetLabel}
                </button>
              </motion.div>
            ) : (

              /* Contact form */
              <form
                onSubmit={handleSubmit}
                className="w-full"
              >

                <div className="grid grid-cols-1 gap-x-5 gap-y-5 sm:grid-cols-2 sm:gap-y-6">

                  {/* First name */}
                  <motion.div
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                  >
                    <label
                      htmlFor="firstName"
                      className={labelClass}
                    >
                      {contactContent.form.fields.firstName.label}
                    </label>

                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      placeholder={contactContent.form.fields.firstName.placeholder}
                      autoComplete="given-name"
                      required
                      className={inputClass}
                    />
                  </motion.div>

                  {/* Last name */}
                  <motion.div
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                  >
                    <label
                      htmlFor="lastName"
                      className={labelClass}
                    >
                      {contactContent.form.fields.lastName.label}
                    </label>

                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      placeholder={contactContent.form.fields.lastName.placeholder}
                      autoComplete="family-name"
                      required
                      className={inputClass}
                    />
                  </motion.div>

                  {/* Email */}
                  <motion.div
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                  >
                    <label
                      htmlFor="email"
                      className={labelClass}
                    >
                      {contactContent.form.fields.email.label}
                    </label>

                    <input
                      type="email"
                      id="email"
                      name="email"
                      placeholder={contactContent.form.fields.email.placeholder}
                      autoComplete="email"
                      required
                      className={inputClass}
                    />
                  </motion.div>

                  {/* Phone */}
                  <motion.div
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                  >
                    <label
                      htmlFor="phone"
                      className={labelClass}
                    >
                      {contactContent.form.fields.phone.label}
                    </label>

                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      placeholder={contactContent.form.fields.phone.placeholder}
                      autoComplete="tel"
                      required
                      className={inputClass}
                    />
                  </motion.div>

                  {/* Message */}
                  <motion.div
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="sm:col-span-2"
                  >
                    <label
                      htmlFor="message"
                      className={labelClass}
                    >
                      {contactContent.form.fields.message.label}
                    </label>

                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      placeholder={contactContent.form.fields.message.placeholder}
                      required
                      className={`${inputClass} min-h-[125px] resize-y`}
                    />
                  </motion.div>

                </div>

                {/* Submit button */}
                <motion.div
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="mt-7"
                >
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="group inline-flex items-center gap-3 rounded-full bg-[#b86c54] py-1.5 pl-5 pr-1.5 text-sm font-bold text-white shadow-sm transition-all duration-300 hover:bg-[#b18e3d] hover:shadow-[0_8px_25px_rgba(203,166,78,0.25)] disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    <span>
                      {isLoading
                        ? contactContent.form.submittingLabel
                        : contactContent.form.submitLabel}
                    </span>

                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#182d3c] text-white transition-transform duration-300 group-hover:rotate-[-35deg]">
                      <ArrowRight size={19} />
                    </span>
                  </button>
                </motion.div>

              </form>
            )}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
