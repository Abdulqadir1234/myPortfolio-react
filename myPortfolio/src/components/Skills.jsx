import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { FaHtml5, FaCss3Alt, FaJsSquare, FaBootstrap, FaPhp } from "react-icons/fa";
import { SiTailwindcss, SiLaravel, SiMysql } from "react-icons/si";

export default function Skills() {
  const { t, i18n } = useTranslation();
  const isFa = i18n.language === "fa";

  const skills = [
    { name: t("skills.html"), level: 95, icon: <FaHtml5 className="text-orange-600 text-4xl" /> },
    { name: t("skills.css"), level: 90, icon: <FaCss3Alt className="text-blue-600 text-4xl" /> },
    { name: t("skills.js"), level: 85, icon: <FaJsSquare className="text-yellow-500 text-4xl" /> },
    { name: t("skills.bootstrap"), level: 80, icon: <FaBootstrap className="text-purple-600 text-4xl" /> },
    { name: t("skills.tailwind"), level: 85, icon: <SiTailwindcss className="text-sky-400 text-4xl" /> },
    { name: t("skills.php"), level: 75, icon: <FaPhp className="text-indigo-700 text-4xl" /> },
    { name: t("skills.laravel"), level: 80, icon: <SiLaravel className="text-red-600 text-4xl" /> },
    { name: t("skills.mysql"), level: 85, icon: <SiMysql className="text-blue-700 text-4xl" /> },
  ];

  return (
    <section
      id="skills"
      className="py-20 bg-gray-100 transition-all duration-500"
      dir={isFa ? "rtl" : "ltr"}
    >
      <div className="max-w-6xl mx-auto px-6 text-center">
        <motion.h2
          className="text-4xl font-bold text-gray-800"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {t("skills.title")}
        </motion.h2>

        <motion.p
          className={`mt-4 text-gray-600 max-w-2xl mx-auto ${isFa ? "text-right" : "text-center"}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {t("skills.description")}
        </motion.p>

        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-8">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              className="flex flex-col items-center gap-3 p-6 rounded-xl shadow-lg bg-white hover:shadow-2xl transform hover:-translate-y-2 transition relative overflow-hidden"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              {skill.icon}
              <p className="font-semibold text-gray-800">{skill.name}</p>

              {/* Skill level bar */}
              <div className="w-full bg-gray-200 h-2 rounded-full mt-2 overflow-hidden">
                <motion.div
                  className="h-full bg-indigo-500 rounded-full"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  transition={{ duration: 1 }}
                ></motion.div>
              </div>

              {/* Floating background effect */}
              <motion.div
                className="absolute inset-0 bg-indigo-100 opacity-0 hover:opacity-30 rounded-xl transition"
                whileHover={{ scale: 1.1 }}
              ></motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
