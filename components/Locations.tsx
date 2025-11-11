"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin } from "lucide-react";

const locations = [
  { city: "Mumbai", country: "India", region: "Asia" },
  { city: "Bangalore", country: "India", region: "Asia" },
  { city: "Dubai", country: "UAE", region: "Middle East" },
  { city: "Singapore", country: "Singapore", region: "Asia" },
  { city: "London", country: "UK", region: "Europe" },
  { city: "New York", country: "USA", region: "Americas" }
];

export default function Locations() {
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
            Our <span className="gradient-text">Locations</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A powerful, global presence
          </p>
          <p className="text-lg text-gray-700 mt-4">
            Providing information and insights to businesses and consumers in over 30 countries.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="relative mb-16"
        >
          <img 
            src="https://www.marcglocal.com/wp-content/uploads/2022/08/Marc-Glocal-Map-12.gif" 
            alt="Global map"
            className="w-full h-96 object-cover rounded-2xl shadow-2xl"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-2xl"></div>
          <div className="absolute bottom-8 left-8 text-white">
            <p className="text-3xl font-bold">30+ Countries</p>
            <p className="text-xl">Global Consulting Network</p>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {locations.map((location, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-gradient-to-br from-primary-50 to-blue-50 p-6 rounded-xl hover:shadow-xl transition-all card-hover"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{location.city}</h3>
                  <p className="text-gray-600">{location.country}</p>
                  <p className="text-sm text-primary-600 font-semibold mt-1">{location.region}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
