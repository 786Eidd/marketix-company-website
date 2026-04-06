// components/Footer.tsx
"use client";

import Link from "next/link";
import Image from "next/image";
import {
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTiktok,
} from "react-icons/fa";
import Logo from "@/app/assets/footerLogo.png";  

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-12">

        {/* Column 1 — Logo + Description + Socials */}
        <div className="flex flex-col gap-6">
          {/* Logo */}
          <div>
            <Image
              src={Logo}
              alt="BeConnect Logo"
              width={180}
              height={50}
              className="object-contain"
            />
          </div>

          {/* Description */}
          <p className="text-gray-300 text-sm leading-relaxed">
            Marketix International is a dynamic tech start-up based in Gilgit,
            dedicated to equipping individuals and businesses with essential
            freelancing skills. We offer short courses and diplomas in areas
            like bookkeeping and graphic design, empowering professionals to
            thrive in the digital economy.
          </p>

          {/* Social Icons */}
          <div className="flex items-center gap-3">
            {[
              { icon: <FaEnvelope />, href: "mailto:info@beconnect.com" },
              { icon: <FaFacebookF />, href: "https://facebook.com" },
              { icon: <FaInstagram />, href: "https://instagram.com" },
              { icon: <FaLinkedinIn />, href: "https://linkedin.com" },
              { icon: <FaTiktok />, href: "https://tiktok.com" },
            ].map((social, idx) => (
              <Link
                key={idx}
                href={social.href}
                target="_blank"
                className="w-10 h-10 border border-gray-500 rounded-md flex items-center justify-center text-gray-300 hover:border-blue-500 hover:text-blue-500 transition-all duration-300"
              >
                {social.icon}
              </Link>
            ))}
          </div>
        </div>

        {/* Column 2 — Discover Links */}
        <div className="flex flex-col gap-4 md:pl-16">
          <h3 className="text-white font-bold text-lg mb-2">Discover</h3>
          {[
            { label: "About us", href: "/about" },
            { label: "Our Services", href: "/services" },
            { label: "Meet Our team", href: "/team" },
            { label: "Clients Testimonials", href: "/testimonials" },
            { label: "Our Courses", href: "/courses" },
            { label: "Contact us", href: "/contact" },
          ].map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-gray-300 text-sm hover:text-blue-500 transition-colors duration-300 w-fit"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Column 3 — Working Hours + Need Help */}
        <div className="flex flex-col gap-6">
          {/* Working Hours */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Working Hours</h3>
            <div className="flex flex-col gap-2 text-sm text-gray-300">
              <div className="flex gap-6">
                <span className="w-24 text-gray-400">Mon - Fri:</span>
                <span>09:00 - 06:00</span>
              </div>
              <div className="flex gap-6">
                <span className="w-24 text-gray-400">Saturday:</span>
                <span>09:00 - 12:00</span>
              </div>
              <div className="flex gap-6">
                <span className="w-24 text-gray-400">Sunday</span>
                <span>Closed</span>
              </div>
            </div>
          </div>

          {/* Need Help */}
          <div>
            <h3 className="text-white font-bold text-lg mb-2">Need Help?</h3>
            <p className="text-gray-300 text-sm">0943 413871</p>
          </div>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="border-t border-dashed border-gray-600">
        <div className="max-w-7xl mx-auto px-6 py-5 text-center text-gray-400 text-sm">
          2025 © HUB BE CONNECT SMC (PVT) LTD. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;