import React, { useState } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";

// Import your project images
import portfolioImg from "../assets/portfolio.png";
import ecommerceImg from "../assets/ecommerce.png";
import taskManagerImg from "../assets/repire.png";

export default function Projects() {
  const [filter, setFilter] = useState("All");

  const projects = [
    { title: "Portfolio Website", image: portfolioImg, link: "#", category: "Web" },
    { title: "E-commerce Store", image: ecommerceImg, link: "#", category: "Web" },
    { title: "Frontend Project", image: taskManagerImg, link: "#", category: "Web" },
  ];

  const categories = ["All", "Web", "Mobile", "Laravel"];

  const filteredProjects =
    filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-20 bg-gray-100">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-gray-800 mb-8">Projects</h2>

        {/* Filter Tabs */}
        <div className="flex justify-center gap-4 mb-10 flex-wrap">
          {categories.map((cat, index) => (
            <button
              key={index}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full font-semibold transition ${
                filter === cat
                  ? "bg-indigo-500 text-white"
                  : "bg-white text-gray-800 shadow hover:bg-indigo-100"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => {
            // Motion values for tilt effect
            const x = useMotionValue(0);
            const y = useMotionValue(0);
            const rotateX = useTransform(y, [-100, 100], [15, -15]);
            const rotateY = useTransform(x, [-100, 100], [-15, 15]);

            return (
              <motion.a
                key={index}
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="relative group block overflow-hidden rounded-xl shadow-lg bg-white"
                style={{ rotateX, rotateY, perspective: 1000 }}
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  x.set(e.clientX - rect.left - rect.width / 2);
                  y.set(e.clientY - rect.top - rect.height / 2);
                }}
                onMouseLeave={() => {
                  x.set(0);
                  y.set(0);
                }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                {/* Project Image */}
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300">
                  <span className="text-white font-bold text-lg px-4 py-2 bg-indigo-500 rounded-lg hover:bg-indigo-600">
                    View Project
                  </span>
                </div>

                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-800">{project.title}</h3>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
