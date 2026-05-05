"use client";

import Image from "next/image";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-sm shadow-lg"
          : "bg-white/90 backdrop-blur-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center h-28">
          {/* Logo - Left Side */}
          <div className="flex-shrink-0">
            <Image
              src="/images/thinkfwd-logo-one.png"
              alt="Think FWD Consulting Services"
              width={1000}
              height={1000}
              className="h-28 w-auto"
            />
          </div>

          {/* Navigation Links - Center */}
          <div className="hidden lg:flex flex-1 justify-center">
            <div className="flex items-center space-x-8">
              <button
                onClick={() => (window.location.href = "/")}
                className="text-primary hover:text-accent transition-colors duration-200 font-medium"
              >
                Home
              </button>
              <button
                onClick={() => (window.location.href = "/about")}
                className="text-primary hover:text-accent transition-colors duration-200 font-medium"
              >
                About Us
              </button>
              <button
                onClick={() => (window.location.href = "/contact")}
                className="text-primary hover:text-accent transition-colors duration-200 font-medium"
              >
                Contact Us
              </button>
            </div>
          </div>

          {/* CTA Buttons - Right Side */}
          <div className="hidden lg:flex items-center space-x-4">
            <button
              onClick={() => (window.location.href = "/contact")}
              className="text-primary hover:text-accent transition-colors duration-200 font-medium px-4 py-2 border border-primary rounded-lg hover:bg-primary hover:text-white"
            >
              Submit Resume
            </button>
            <button
              onClick={() => (window.location.href = "/contact")}
              className="bg-accent text-white px-4 py-2 rounded-lg font-medium hover:bg-cyan-600 transition-colors duration-200"
            >
              Hire Talent
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button className="text-primary hover:text-accent transition-colors duration-200">
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
