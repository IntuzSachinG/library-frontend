import React from "react";
import Link from "next/link";

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-gray-400 mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-10 text-sm">
        <div>
          <h3 className="text-white font-semibold text-lg mb-3">
            City Central Library
          </h3>
          <p>123 Knowledge Lane, Booktown</p>
          <p>support@library.org</p>
        </div>

        <div>
          <h3 className="text-white font-semibold text-lg mb-3">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <Link href="/" className="hover:text-white transition">
                Contact Us
              </Link>
            </li>
            <li>
              <Link href="/" className="hover:text-white transition">
                My Account
              </Link>
            </li>
            <li>
              <Link href="/" className="hover:text-white transition">
                Help
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold text-lg mb-3">Policies</h3>
          <ul className="space-y-2">
            <li>
              <Link href="/" className="hover:text-white transition">
                Terms
              </Link>
            </li>
            <li>
              <Link href="/" className="hover:text-white transition">
                Privacy
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="text-center py-4 border-t border-slate-700 text-xs text-gray-500">
        &copy; {currentYear} LibManage. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
