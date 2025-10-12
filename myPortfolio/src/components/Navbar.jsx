import { useTranslation } from "react-i18next";
import { useState, useEffect } from "react";
import { Link } from "react-scroll";
import { FaGlobe } from "react-icons/fa";

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const [language, setLanguage] = useState(i18n.language || "en");

  useEffect(() => {
    // Change document direction based on language
    document.documentElement.dir = language === "fa" ? "rtl" : "ltr";
  }, [language]);

  const toggleLanguage = () => {
    const newLang = language === "en" ? "fa" : "en";
    i18n.changeLanguage(newLang);
    setLanguage(newLang);
  };

  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-md bg-white/60 shadow-md transition-all duration-300">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">
          {t("navbar.title")}
        </h1>

        {/* Navigation Links */}
        <ul className="hidden md:flex gap-8 text-gray-700 font-medium">
          <li>
            <Link to="about" smooth duration={600} className="cursor-pointer hover:text-indigo-500">
              {t("navbar.about")}
            </Link>
          </li>
          <li>
            <Link to="skills" smooth duration={600} className="cursor-pointer hover:text-indigo-500">
              {t("navbar.skills")}
            </Link>
          </li>
          <li>
            <Link to="projects" smooth duration={600} className="cursor-pointer hover:text-indigo-500">
              {t("navbar.projects")}
            </Link>
          </li>
          <li>
            <Link to="contact" smooth duration={600} className="cursor-pointer hover:text-indigo-500">
              {t("navbar.contact")}
            </Link>
          </li>
        </ul>

        {/* Language Toggle */}
        <button
          onClick={toggleLanguage}
          className="flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-4 py-2 rounded-full shadow-md hover:scale-105 transition-transform duration-300"
        >
          <FaGlobe />
          <span>{language === "en" ? "فارسی" : "English"}</span>
        </button>
      </div>
    </nav>
  );
}
