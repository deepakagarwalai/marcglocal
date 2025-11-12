"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { Heart, Target, Lightbulb, Award } from "lucide-react";

const values = [
  {
    icon: Heart,
    title: "Client-Centric",
    description: "We put our clients at the heart of everything we do, ensuring personalized solutions."
  },
  {
    icon: Target,
    title: "Result-Oriented",
    description: "Focused on delivering measurable outcomes that drive real business growth."
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "Leveraging cutting-edge analytics and methodologies for competitive advantage."
  },
  {
    icon: Award,
    title: "Excellence",
    description: "Committed to the highest standards of quality and professionalism in all we do."
  }
];

export default function Values() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section ref={ref} className="section-padding bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <p className="text-primary-600 font-semibold mb-4 tracking-wide uppercase text-sm">
              our values
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Why work <span className="gradient-text">with us</span>
            </h2>
            <div className="space-y-6">
              {values.map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  className="flex gap-4 items-start bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center flex-shrink-0">
                    <value.icon className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{value.title}</h3>
                    <p className="text-gray-600">{value.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative h-[600px]"
          >
            <Image
              src="https://www.marcglocal.com/wp-content/uploads/2022/08/our-values-side-img-1.jpg"
              alt="Team collaboration"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="rounded-2xl shadow-2xl object-cover"
            />
            <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-green-500 rounded-full blur-3xl opacity-30"></div>
            <div className="absolute -top-8 -right-8 w-32 h-32 bg-green-700 rounded-full blur-3xl opacity-30"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}