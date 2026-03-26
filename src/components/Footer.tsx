import React from "react";
import Link from "next/link";

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
        <div>
          <h3 className="text-white font-bold text-lg mb-2">
            City Central Library
          </h3>
          <p>123 Knowledge Lane, Booktown</p>
          <p>Contact: support@library.org</p>
        </div>
        <div>
          <h3 className="text-white font-bold text-lg mb-2">Quick Links</h3>
          <ul className="space-y-1">
            <li>
              <Link href="/" className="hover:text-white">
                Contact Us
              </Link>
            </li>
            <li>
              <Link href="/" className="hover:text-white">
                My Account
              </Link>
            </li>
            <li>
              <Link href="/" className="hover:text-white">
                Nothing Exist
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-bold text-lg mb-2">Policies</h3>
          <ul className="space-y-1">
            <li>
              <Link href="/" className="hover:text-white">
                Terms of Service
              </Link>
            </li>
            <li>
              <Link href="/" className="hover:text-white">
                Privacy Policy
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="text-center py-4 border-t border-gray-700 text-xs">
        &copy; {currentYear} My Own Library. All rights not come here reserved.
      </div>
    </footer>
  );
};

export default Footer;
