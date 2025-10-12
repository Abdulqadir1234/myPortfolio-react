import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import {
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaReact,
  FaNodeJs,
  FaPhp,
  FaDatabase,
  FaLaravel,
  FaBootstrap,
} from "react-icons/fa";

export default function About() {
  const { t, i18n } = useTranslation();
  const isFa = i18n.language === "fa";

  const skills = [
    { name: t("about.skills.html"), level: 95, icon: <FaHtml5 className="text-orange-500 w-6 h-6" /> },
    { name: t("about.skills.css"), level: 90, icon: <FaCss3Alt className="text-blue-500 w-6 h-6" /> },
    { name: t("about.skills.javascript"), level: 85, icon: <FaJsSquare className="text-yellow-400 w-6 h-6" /> },
    { name: t("about.skills.react"), level: 80, icon: <FaReact className="text-sky-400 w-6 h-6" /> },
    { name: t("about.skills.node"), level: 70, icon: <FaNodeJs className="text-green-600 w-6 h-6" /> },
    { name: t("about.skills.php"), level: 75, icon: <FaPhp className="text-purple-600 w-6 h-6" /> },
    { name: t("about.skills.mysql"), level: 80, icon: <FaDatabase className="text-indigo-500 w-6 h-6" /> },
    { name: t("about.skills.laravel"), level: 80, icon: <FaLaravel className="text-red-600 w-6 h-6" /> },
    { name: t("about.skills.bootstrap"), level: 85, icon: <FaBootstrap className="text-purple-500 w-6 h-6" /> },
  ];

  const experiences = [
    { year: "2024", title: t("about.experience.webDeveloper"), company: "Ministry of Communications and Technology" },
    { year: "2023", title: t("about.experience.frontendCourse"), company: "Upskill Course" },
  ];

  const stats = [
    { title: t("about.stats.projects"), value: 25 },
    { title: t("about.stats.experience"), value: 1 },
    { title: t("about.stats.clients"), value: 15 },
  ];

  return (
    <section
      id="about"
      className={`py-20 bg-white text-gray-800 transition-all duration-500 ${
        isFa ? "text-right" : "text-left"
      }`}
      dir={isFa ? "rtl" : "ltr"}
    >
      <div className="max-w-6xl mx-auto px-6">
        <motion.h2
          className="text-4xl font-bold mb-8 text-center md:text-left"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {t("about.title")}
        </motion.h2>

        {/* Description */}
        <motion.p
          className={`mb-10 text-lg max-w-3xl ${isFa ? "ml-auto" : ""}`}
          initial={{ opacity: 0, x: isFa ? 30 : -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {t("about.description")}
        </motion.p>

        {/* Stats */}
        <div className={`flex justify-center md:justify-start gap-8 mb-10 ${isFa ? "flex-row-reverse" : ""}`}>
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <p className="text-3xl font-bold text-indigo-500">{stat.value}+</p>
              <p className="text-gray-700">{stat.title}</p>
            </motion.div>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              className="flex flex-col items-center gap-4 bg-gray-50 p-6 rounded-xl shadow-lg hover:shadow-2xl transition-transform transform hover:-translate-y-2 hover:scale-105"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div>{skill.icon}</div>
              <h3 className="text-lg font-semibold">{skill.name}</h3>
              <div className="w-full bg-gray-300 h-2 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-indigo-500 rounded-full"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  transition={{ duration: 1 }}
                ></motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Experience Timeline */}
        <div className={`relative border-${isFa ? "r" : "l"}-2 border-indigo-500 ${isFa ? "pr-6 mr-4" : "pl-6 ml-4"}`}>
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              className="mb-6 relative"
              initial={{ opacity: 0, x: isFa ? 30 : -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <div
                className={`absolute ${isFa ? "-right-4" : "-left-4"} w-3 h-3 bg-indigo-500 rounded-full mt-1`}
              ></div>
              <p className="font-semibold">{exp.title}</p>
              <p className="text-gray-500">
                {exp.company} – {exp.year}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
