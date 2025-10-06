import { FaHtml5, FaCss3Alt, FaJsSquare, FaBootstrap, FaPhp } from "react-icons/fa";
import { SiTailwindcss, SiLaravel, SiMysql } from "react-icons/si";

export default function Skills() {
  const skills = [
    { name: "HTML5", icon: <FaHtml5 className="text-orange-600 text-4xl" /> },
    { name: "CSS3", icon: <FaCss3Alt className="text-blue-600 text-4xl" /> },
    { name: "JavaScript", icon: <FaJsSquare className="text-yellow-500 text-4xl" /> },
    { name: "Bootstrap", icon: <FaBootstrap className="text-purple-600 text-4xl" /> },
    { name: "TailwindCSS", icon: <SiTailwindcss className="text-sky-400 text-4xl" /> },
    { name: "PHP", icon: <FaPhp className="text-indigo-700 text-4xl" /> },
    { name: "Laravel", icon: <SiLaravel className="text-red-600 text-4xl" /> },
    { name: "MySQL", icon: <SiMysql className="text-blue-700 text-4xl" /> },
    

    

  ];

  return (
    <section id="skills" className="py-20 bg-gray-100">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-gray-800">My Skills</h2>
        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          These are the technologies and tools I use to build modern web applications.
        </p>
        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-8">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="flex flex-col items-center gap-2 p-6 rounded-xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition bg-white"
            >
              {skill.icon}
              <p className="font-semibold text-gray-800">{skill.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
