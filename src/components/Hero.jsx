import React from "react";
import { motion } from "framer-motion";
import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";

const Hero = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="flex flex-col items-center justify-center text-center py-20 bg-gradient-to-b from-blue-100 to-white dark:from-gray-800 dark:to-gray-900"
    >
      <h1 className="text-4xl font-bold">Hi, I'm Aysha P S 👋</h1>
      <p className="text-xl mt-2">B.Tech CSE Student | Flutter Developer | AI Enthusiast</p>
      <p className="text-sm mt-1 text-gray-600 dark:text-gray-400">Kochi, Kerala, India</p>
      <div className="flex space-x-6 mt-6 text-2xl">
        <a href="https://www.linkedin.com/in/aysha-p-s-13968b295" target="_blank" rel="noopener noreferrer"><FaLinkedin /></a>
        <a href="https://github.com/AyshaPS" target="_blank" rel="noopener noreferrer"><FaGithub /></a>
        <a href="mailto:ayshaps786@gmail.com"><FaEnvelope /></a>
      </div>
    </motion.section>
  );
};

export default Hero;
