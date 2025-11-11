"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { TrendingUp, Search, Globe, BarChart3, Shield, Users } from "lucide-react";

const services = [
  {
    icon: TrendingUp,
    title: "Growth Strategy",
    description: "Organization's plan for overcoming current and future challenges to realize goals for expansion."
  },
  {
    icon: Search,
    title: "Market Research",
    description: "Determining the viability of new services or products through research with potential customers."
  },
  {
    icon: BarChart3,
    title: "Financial Analytics",
    description: "In-depth financial analysis, modelling, and performance evaluation for informed decisions."
  },
  {
    icon: Globe,
    title: "Internationalization",
    description: "Designing strategies for products and services to be readily consumed across multiple countries."
  },
  {
    icon: Shield,
    title: "Due Diligence",
    description: "Comprehensive investigation and analysis for M&A transactions and strategic investments."
  },
  {
    icon: Users,
    title: "Business Advisory",
    description: "Strategic guidance across operations, compliance, systems, and organizational development."
  }
];

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section ref={ref} className="section-padding bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Our <span className="gradient-text">Services</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Protect your reputation and supply chain with Prompt and Satisfactory services
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-lg card-hover group"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <service.icon className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
