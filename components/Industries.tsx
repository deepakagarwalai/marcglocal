"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const industries = [
  "Healthcare & Pharma",
  "Hospitality & Tourism",
  "Manufacturing",
  "Information Technology",
  "Education",
  "F&B (Food & Beverage)",
  "Retail & E-commerce",
  "Real Estate",
  "Financial Services",
  "FMCG",
  "Logistics & Supply Chain",
  "Automotive"
];

export default function Industries() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section ref={ref} className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            <span className="gradient-text">Industries</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Shaping Better Business Decisions
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {industries.map((industry, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="bg-gradient-to-br from-blue-50 to-primary-50 p-6 rounded-xl text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer"
            >
              <p className="text-gray-800 font-semibold">{industry}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
