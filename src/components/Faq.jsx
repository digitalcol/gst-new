"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { FiChevronDown, FiArrowLeft } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import Fuse from "fuse.js";
import { faqs } from "@/utils/data"; // your FAQ array

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState(null);
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [filteredFaqs, setFilteredFaqs] = useState(faqs);

  const inputRef = useRef(null);
  const faqRefs = useRef([]); // refs for scrolling

  // Initialize Fuse for fuzzy search
  const fuse = new Fuse(faqs, {
    keys: ["question", "answer"],
    threshold: 0.3,
  });

  // Debounced search
  useEffect(() => {
    const handler = setTimeout(() => {
      if (!query.trim()) {
        setFilteredFaqs(faqs);
        setSuggestions([]);
        return;
      }
      const results = fuse.search(query);
      const matched = results.map((r) => r.item);
      setFilteredFaqs(matched);
      setSuggestions(matched.slice(0, 5)); // top 5 suggestions
    }, 300);

    return () => clearTimeout(handler);
  }, [query]);

  // Click suggestion: set query, open accordion, scroll
  const handleSuggestionClick = (faq) => {
    setQuery(faq.question);
    const index = faqs.findIndex((f) => f.question === faq.question);
    setFilteredFaqs([faq]);        // show only the selected FAQ
    setOpenIndex(0);               // open it (since filteredFaqs is now [faq])
    setSuggestions([]);
    // Scroll smoothly to the accordion item
    setTimeout(() => {
      if (faqRefs.current[0]) {
        faqRefs.current[0].scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 100);
  };

  const toggle = (i) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <main className="min-h-screen bg-gray-50 p-6 flex flex-col items-center">
      {/* Header */}
      <div className="w-full max-w-2xl mb-6 flex items-center justify-center relative">
        <Link
          href="/"
          className="absolute left-0 flex items-center justify-center w-10 h-10 rounded-full bg-gray-200 hover:bg-gray-300"
          aria-label="Back to Home"
        >
          <FiArrowLeft className="text-xl" />
        </Link>
        <h1 className="text-4xl font-bold text-gray-900">FAQ</h1>
      </div>

      {/* Search Input */}
      <div className="w-full max-w-2xl relative mb-4">
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search FAQs..."
          className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        {suggestions.length > 0 && (
          <ul className="absolute w-full bg-white border border-gray-200 rounded-md mt-1 shadow z-10">
            {suggestions.map((s, idx) => (
              <li
                key={idx}
                onClick={() => handleSuggestionClick(s)}
                className="cursor-pointer px-3 py-2 hover:bg-gray-100"
              >
                {s.question}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Results Count */}
      <p className="mb-4 text-gray-600 text-sm w-full max-w-2xl">
        {filteredFaqs.length} results
      </p>

      {/* Accordion */}
      <section className="w-full divide-y max-w-2xl divide-gray-200 rounded-xl bg-white shadow">
        {filteredFaqs.length > 0 ? (
          filteredFaqs.map((faq, i) => (
            <div
              key={i}
              ref={(el) => (faqRefs.current[i] = el)}
              className="py-4 px-4"
            >
              <button
                onClick={() => toggle(i)}
                className="flex w-full items-center justify-between text-left text-lg font-medium text-gray-800 focus:outline-none"
                aria-expanded={openIndex === i}
              >
                {faq.question}
                <FiChevronDown
                  className={`ml-2 h-5 w-5 transform transition-transform duration-300 ${
                    openIndex === i ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence initial={false}>
                {openIndex === i && (
                  <motion.div
                    key="content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden mt-2"
                  >
                    <p className="text-gray-600 leading-relaxed px-1">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))
        ) : (
          <div className="p-8 text-center text-gray-500">
            No results. Try different keywords or clear filters.
          </div>
        )}
      </section>
    </main>
  );
}
