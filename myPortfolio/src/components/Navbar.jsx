import { Link } from "react-scroll";
import { FaUser, FaCode, FaProjectDiagram, FaEnvelope } from "react-icons/fa";

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-md bg-white/60 shadow-md">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">
          MyPortfolio
        </h1>
        <ul className="hidden md:flex gap-8 text-gray-700 font-medium">
          <li><Link to="about" smooth duration={600} className="cursor-pointer hover:text-indigo-500">About</Link></li>
          <li><Link to="skills" smooth duration={600} className="cursor-pointer hover:text-indigo-500">Skills</Link></li>
          <li><Link to="projects" smooth duration={600} className="cursor-pointer hover:text-indigo-500">Projects</Link></li>
          <li><Link to="contact" smooth duration={600} className="cursor-pointer hover:text-indigo-500">Contact</Link></li>
        </ul>
      </div>
    </nav>
  );
}
