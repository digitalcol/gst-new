"use client";
import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiMenu,
  FiX,
  FiChevronDown,
  FiChevronUp,
  FiArrowRight,
} from "react-icons/fi";
import { IoLogoWhatsapp } from "react-icons/io";

export default function Navbar() {
  const [open, setOpen] = useState(null);
  const [hovered, setHovered] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openAccordion, setOpenAccordion] = useState(null);

  return (
    <header className="w-full bg-[#fcfcf6] shadow-sm fixed top-0 z-20">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 md:px-12 py-4 relative">
        {/* Left: Logo + Nav */}
        <div className="flex items-center gap-12">
          <Link href="/" className="flex items-center">
            <img
              src="images/UNIGST.png"
              alt="Techspeed Logo"
              className="w-[100px] h-auto"
            />
          </Link>
          <Link href="/aboutUs">About Us</Link>
          <Link href="/jobs">Careers</Link>
        </div>

        {/* Right: CTA */}
        <div className="flex items-center gap-6">
          <button
            onClick={() => {
              const phone = "919980511980";
              const text = encodeURIComponent(
                "Hello UNIGST,\n\n" +
                  "I’d like to know more about your compliance services.\n\n" +
                  "Company Name:\n" +
                  "No. of Employees:\n" +
                  "My Role:\n" +
                  "Areas of Interest:"
              );
              window.open(`https://wa.me/${phone}?text=${text}`, "_blank");
            }}
            className="group hidden md:flex relative px-7 py-2 cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#c7e410] sm:px-4 text-black shadow-lg transition"
          >
            <IoLogoWhatsapp className="size-4 sm:size-5 transition-transform sm:group-hover:scale-0" />
            <span className="hidden sm:inline transition-opacity sm:group-hover:opacity-0">
              WhatsApp
            </span>
            <span className="absolute hidden w-full sm:inline opacity-0 transition-opacity sm:group-hover:opacity-100">
              +91 99805 11980
            </span>
          </button>
          {/* Call link with hover animation */}

          <motion.a
            href="tel:+919980511980"
            onHoverStart={() => setHovered(true)}
            onHoverEnd={() => setHovered(false)}
            className="relative hidden md:flex items-center rounded-full overflow-hidden px-4 py-2 cursor-pointer"
          >
            <motion.span
              className="absolute inset-0 bg-[#c7e410]"
              initial={{ x: "100%" }}
              animate={{ x: hovered ? "0%" : "100%" }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
            />
            <span className="relative flex items-center justify-between w-full gap-2 text-black font-medium">
              <motion.span
                key={hovered ? "number" : "text"}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                {hovered ? "+919980511980" : "Give us a Call"}
              </motion.span>
              <motion.span
                className="flex items-center justify-center w-6 h-6 rounded-full text-white"
                animate={{ backgroundColor: hovered ? "#460021" : "#c7e410" }}
                transition={{ duration: 0.3 }}
              >
                <FiArrowRight size={16} />
              </motion.span>
            </span>
          </motion.a>

          {/* Get Started */}
          <Link
            href={`mailto:hello@unigst.com?subject=GST%20Consultation&body=Hi%20Team,%0A%0AI%20would%20like%20to%20get%20started%20with%20your%20GST%20services.%0A%0AThanks.`}
            className="hidden md:flex items-center gap-2 px-5 py-2 rounded-lg bg-[#460021] text-white text-sm font-semibold hover:bg-[#5d002d] transition"
          >
            <span>Email Us</span>
            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#c7e410] text-black">
              <FiArrowRight />
            </span>
          </Link>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-2xl"
            onClick={() => setMobileOpen(true)}
          >
            <FiMenu />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="fixed inset-0 bg-[#4a004a] text-white z-50 flex flex-col"
          >
            {/* Top Row */}
            <div className="flex justify-between items-center px-6 py-4 bg-purple-400">
              <img
                src="images/UNIGST.png"
                alt="Techspeed Logo"
                className="h-auto w-[100px]"
              />
              <button
                className="text-2xl p-2 rounded-full bg-[#4a004a] text-lime-300"
                onClick={() => setMobileOpen(false)}
              >
                <FiX />
              </button>
            </div>

            {/* Buttons */}
            <div className="flex gap-4 px-6 py-6 flex-col">
              <Link
                href="mailto:hello@unigst.com?subject=GST%20Consultation&body=Hi%20Team,%0A%0AI%20would%20like%20to%20get%20started%20with%20your%20GST%20services.%0A%0AThanks."
                className="bg-white text-[#4a004a] px-6 py-2 rounded-xl font-medium flex items-center gap-2"
              >
                Email Us <FiArrowRight />
              </Link>
              <a
                href="tel:+919980511980"
                className="bg-lime-400 text-[#4a004a] px-6 py-2 rounded-xl font-medium flex items-center gap-2"
              >
                Call Us <FiArrowRight />
              </a>
              <button
                onClick={() => {
                  const phone = "919980511980";
                  const text = encodeURIComponent(
                    "Hello UNIGST,\n\n" +
                      "I’d like to know more about your compliance services.\n\n" +
                      "Company Name:\n" +
                      "No. of Employees:\n" +
                      "My Role:\n" +
                      "Areas of Interest:"
                  );
                  window.open(`https://wa.me/${phone}?text=${text}`, "_blank");
                }}
                className="group relative px-5 py-2 flex px cursor-pointer items-center gap-2 rounded-[16px] bg-lime-400 sm:px-4 text-black shadow-lg transition"
              >
                <IoLogoWhatsapp className="size-5 sm:size-6 transition-transform sm:group-hover:scale-0" />
                <span className=" transition-opacity sm:group-hover:opacity-0">
                  WhatsApp
                </span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
