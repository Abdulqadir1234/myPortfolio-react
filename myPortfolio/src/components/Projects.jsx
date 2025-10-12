import React, { useState } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { useTranslation } from "react-i18next";

// Import your project images
import portfolioImg from "../assets/portfolio.png";
import ecommerceImg from "../assets/ecommerce.png";
import taskManagerImg from "../assets/repire.png";

export default function Projects() {
  const { t } = useTranslation();
  const [filter, setFilter] = useState("All");

  const projects = [
    { title: t("projects.portfolio"), image: portfolioImg, link: "#", category: "Web" },
    { title: t("projects.ecommerce"), image: ecommerceImg, link: "#", category: "Web" },
    { title: t("projects.taskManager"), image: taskManagerImg, link: "#", category: "Web" },
  ];

  const categories = [
    { key: "All", label: t("projects.filterAll") },
    { key: "Web", label: t("projects.filterWeb") },
    { key: "Mobile", label: t("projects.filterMobile") },
    { key: "Laravel", label: t("projects.filterLaravel") },
  ];

  const filteredProjects =
    filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-20 bg-gray-100">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-gray-800 mb-8">
          {t("projects.title")}
        </h2>

        {/* Filter Tabs */}
        <div className="flex justify-center gap-4 mb-10 flex-wrap">
          {categories.map((cat, index) => (
            <button
              key={index}
              onClick={() => setFilter(cat.key)}
              className={`px-4 py-2 rounded-full font-semibold transition ${
                filter === cat.key
                  ? "bg-indigo-500 text-white"
                  : "bg-white text-gray-800 shadow hover:bg-indigo-100"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => {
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
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300">
                  <span className="text-white font-bold text-lg px-4 py-2 bg-indigo-500 rounded-lg hover:bg-indigo-600">
                    {t("projects.viewButton")}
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
