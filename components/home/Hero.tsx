"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative h-[85vh] flex items-center justify-center bg-gradient-to-r from-[#0A1633] to-[#111827] text-white overflow-hidden">

      {/* Floating candy effects */}
      <motion.div
        className="absolute w-40 h-40 bg-pink-400 rounded-full blur-3xl opacity-30 top-10 left-10"
        animate={{ y: [0, 30, 0] }}
        transition={{ repeat: Infinity, duration: 6 }}
      />

      <motion.div
        className="absolute w-32 h-32 bg-yellow-300 rounded-full blur-2xl opacity-20 bottom-10 right-10"
        animate={{ y: [0, -20, 0] }}
        transition={{ repeat: Infinity, duration: 5 }}
      />

      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center z-10"
      >

        <h1 className="text-6xl font-bold tracking-wide">
          Freeze Dry
        </h1>

        <p className="mt-4 text-gray-300 text-lg">
          Luxury Freeze-Dried Candy Experience
        </p>

        <motion.button
          whileHover={{ scale: 1.1 }}
          className="mt-6 bg-[#FFD54A] text-black px-8 py-3 rounded-xl font-bold shadow-lg"
        >
          Order Now
        </motion.button>

      </motion.div>

    </section>
  );
}