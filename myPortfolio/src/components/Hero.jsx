import { motion } from "framer-motion";
import profilePic from "../assets/profile.jpg"; // <-- Your image path

export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col md:flex-row items-center justify-center bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white px-6"
    >
      {/* Left: Floating Profile Picture with Glow */}
      <motion.div
        className="flex-1 flex justify-start md:justify-end md:pr-20 relative"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Glow behind the image */}
        <div className="absolute w-72 h-72 md:w-96 md:h-96 rounded-full bg-yellow-300 opacity-30 blur-3xl animate-pulse -z-10" />

        <motion.img
          src={profilePic}
          alt="Profile"
          className="w-64 h-64 md:w-96 md:h-96 rounded-full shadow-2xl object-cover"
          animate={{ y: [0, -15, 0] }} // floating effect
          transition={{ duration: 3, repeat: Infinity, repeatType: "loop" }}
          whileHover={{ scale: 1.05, rotate: 3 }}
        />
      </motion.div>

      {/* Right: Text Details */}
      <motion.div
        className="flex-1 mt-8 md:mt-0 text-center md:text-left md:pl-24"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-5xl md:text-6xl font-extrabold drop-shadow-lg">
          Hi, I’m <span className="text-yellow-300">Abdul Qadir Nasrat</span>
        </h1>
        <p className="mt-4 text-lg md:text-xl max-w-lg">
          A passionate <span className="font-semibold">Web Developer</span> crafting modern, responsive, and beautiful web experiences.
        </p>
        <div className="mt-6 flex flex-col md:flex-row gap-4 justify-center md:justify-start">
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.1 }}
            className="bg-white text-indigo-600 px-6 py-3 rounded-full shadow-lg font-semibold hover:bg-gray-200 transition"
          >
            View My Work
          </motion.a>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.1 }}
            className="bg-white/30 text-white px-6 py-3 rounded-full shadow-lg font-semibold hover:bg-white/50 transition"
          >
            Contact Me
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
}
