import { assets } from "../../assets/assets";
import { Link } from "react-router-dom";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="flex md:flex-row flex-col-reverse items-center justify-between text-left w-full px-8 border-t bg-white">
      <div className="flex items-center gap-4">
        <Link to="/" className="hidden md:block hover:opacity-90 transition-opacity">
          <img src={assets.logo} alt="FREELEARN logo" className="w-20" />
        </Link>

        <div className="hidden md:block h-7 w-px bg-gray-500/60"></div>

        <p className="py-4 text-center text-xs md:text-sm text-gray-500">
          © {currentYear} FREELEARN. All rights reserved.
        </p>
      </div>

      <div className="flex items-center gap-3 max-md:mt-4">
        {/* Social icons - you can add real links later */}
        <button type="button" className="hover:opacity-80 transition-opacity">
          <img src={assets.facebook_icon} alt="Facebook" />
        </button>
        <button type="button" className="hover:opacity-80 transition-opacity">
          <img src={assets.twitter_icon} alt="Twitter" />
        </button>
        <button type="button" className="hover:opacity-80 transition-opacity">
          <img src={assets.instagram_icon} alt="Instagram" />
        </button>
      </div>
    </footer>
  );
}

export default Footer;
