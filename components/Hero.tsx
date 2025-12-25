"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center text-center px-6">

      {/* Background */}
      <div className="absolute inset-0">
        <img 
          src="/hero.jpg" 
          alt="Ozey Artist Background" 
          className="w-full h-full object-cover" 
        />
        <div className="absolute inset-0 bg-black/65" />
      </div>

      {/* Main Content */}
      <motion.div
        className="relative z-10 max-w-3xl"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >

        {/* Artist Name */}
        <h1 className="font-[var(--font-bebas)] text-white text-7xl md:text-9xl tracking-wide drop-shadow-2xl">
          OZEY
        </h1>

        <p className="font-[var(--font-inter)] text-gray-300 text-lg md:text-xl mt-4">
          The new wave. The new voice. The sound of tomorrow.
        </p>

        {/* CTA Buttons */}
        <motion.div 
          className="flex flex-col sm:flex-row gap-4 justify-center mt-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          <a href="#music" className="bg-white text-black px-8 py-4 font-semibold rounded-full hover:scale-105 transition">
            ▶ Listen Now
          </a>

          <a href="#tour" className="border border-white px-8 py-4 font-semibold rounded-full hover:bg-white hover:text-black transition">
            Tour Dates
          </a>
        </motion.div>

        {/* Streaming Buttons */}
        <motion.div
          className="flex gap-4 justify-center mt-6 flex-wrap"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          <a href="https://open.spotify.com" target="_blank" className="px-6 py-3 rounded-full bg-[#1DB954] font-semibold hover:opacity-90 transition">Spotify</a>
          <a href="https://music.apple.com" target="_blank" className="px-6 py-3 rounded-full bg-[#FA233B] font-semibold hover:opacity-90 transition">Apple Music</a>
          <a href="https://youtube.com" target="_blank" className="px-6 py-3 rounded-full bg-[#FF0000] font-semibold hover:opacity-90 transition">YouTube</a>
        </motion.div>

        {/* Scroll Arrow */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="mt-12 flex justify-center"
        >
          <a href="#about" className="cursor-pointer">
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              className="text-white text-4xl"
            >
              ↓
            </motion.div>
          </a>
        </motion.div>

      </motion.div>
    </section>
  );
}
