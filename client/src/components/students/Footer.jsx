import { assets } from "../../assets/assets";
import { Link } from "react-router-dom";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 md:px-36 text-left w-full mt-10">
      <div className="flex flex-col md:flex-row items-start px-8 md:px-0 justify-center gap-10 md:gap-32 py-10 border-b border-white/30">
        {/* Brand */}
        <div className="flex flex-col md:items-start items-center w-full">
          <Link to="/" className="hover:opacity-90 transition-opacity">
            <img src={assets.logo_dark} alt="FREELEARN logo" className="w-40" />
          </Link>

          <p className="mt-6 text-center md:text-left text-sm text-white/80 max-w-sm">
            FREELEARN is a free learning platform built to help students grow
            their skills through high-quality online courses.
          </p>
        </div>

        {/* Links */}
        <div className="flex flex-col md:items-start items-center w-full">
          <h2 className="font-semibold text-white mb-5">FREELEARN</h2>
          <ul className="flex md:flex-col w-full justify-between text-sm text-white/80 md:space-y-2">
            <li>
              <Link to="/" className="hover:text-white transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/course-list"
                className="hover:text-white transition-colors"
              >
                Courses
              </Link>
            </li>
            <li>
              <a
                href="mailto:support@freelearn.com"
                className="hover:text-white transition-colors"
              >
                Contact
              </a>
            </li>
            <li>
              <span className="text-white/60">Privacy Policy</span>
            </li>
          </ul>
        </div>

        {/* Newsletter (Optional) */}
        <div className="hidden md:flex flex-col items-start w-full">
          <h2 className="font-semibold text-white mb-5">
            Subscribe to FREELEARN updates
          </h2>
          <p className="text-sm text-white/80">
            Get free learning tips and new courses announcements.
          </p>

          <div className="flex items-center gap-2 pt-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="border border-gray-500/30 bg-gray-800 text-gray-200 placeholder-gray-500 outline-none w-64 h-9 rounded px-2 text-sm"
            />
            <button className="bg-blue-600 hover:bg-blue-700 transition-colors w-24 h-9 text-white rounded">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <p className="py-4 text-center text-xs md:text-sm text-white/60">
        © {currentYear} FREELEARN. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;
