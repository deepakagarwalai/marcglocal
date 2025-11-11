"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Quote } from "lucide-react";

const testimonials = [
  {
    content: "MARC's strategic insights and market research capabilities have been instrumental in our international expansion. Their team's professionalism and attention to detail exceeded our expectations.",
    author: "CEO, Manufacturing Company",
    company: "Leading Manufacturing Firm"
  },
  {
    content: "The due diligence and financial analysis provided by MARC helped us make informed decisions during our M&A process. Their expertise saved us time and resources.",
    author: "CFO, Tech Startup",
    company: "Technology Sector"
  },
  {
    content: "Working with MARC has transformed our approach to growth strategy. Their customized solutions and hands-on support have been invaluable to our success.",
    author: "Managing Director",
    company: "Hospitality Group"
  }
];

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section ref={ref} className="section-padding bg-gradient-to-br from-primary-600 to-primary-800 text-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-primary-100 font-semibold mb-4 tracking-wide uppercase text-sm">
            TESTIMONIALS
          </p>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Let our clients speak for<br />Our Business consulting services
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl hover:bg-white/20 transition-all duration-300"
            >
              <Quote className="text-primary-200 mb-4" size={40} />
              <p className="text-white/90 text-lg mb-6 leading-relaxed">
                {testimonial.content}
              </p>
              <div className="border-t border-white/20 pt-4">
                <p className="font-semibold text-white">{testimonial.author}</p>
                <p className="text-primary-100 text-sm">{testimonial.company}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
