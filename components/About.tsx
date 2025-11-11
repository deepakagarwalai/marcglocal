"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function About() {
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
            Our Business <span className="gradient-text">Consulting Services</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            MARC Provides Actionable Answers
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-4xl mx-auto text-center"
        >
          <p className="text-lg text-gray-700 leading-relaxed mb-8">
            Our professional strategy management consulting and business consulting services are tailored to meet our clients' specific requirements. We navigate their growth with our dynamic skills and expertise in the domains of strategy, compliance, operations, systems, financial analytics, and due diligence.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mt-12">
            <div className="bg-gradient-to-br from-primary-50 to-primary-100 p-8 rounded-2xl card-hover">
              <div className="text-5xl mb-4">📊</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Market Research</h3>
              <p className="text-gray-700">
                In-depth market analysis and consumer insights to drive informed business decisions.
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-2xl card-hover">
              <div className="text-5xl mb-4">🎯</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Growth Strategy</h3>
              <p className="text-gray-700">
                Strategic planning to overcome challenges and achieve sustainable expansion goals.
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-8 rounded-2xl card-hover">
              <div className="text-5xl mb-4">🤝</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">M&A Advisory</h3>
              <p className="text-gray-700">
                Expert guidance through mergers, acquisitions, and strategic partnerships.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
