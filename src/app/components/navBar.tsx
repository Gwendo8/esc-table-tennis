"use client";

import Link from "next/link";
import Image from "next/image";
import React from "react";

const NavBar: React.FC = () => {
  return (
    <header className="fixed top-0 z-50 w-full bg-gradient-to-br from-white/70 to-white/40 backdrop-blur supports-[backdrop-filter]:bg-gradient-to-br/30 border-b border-gray-200 shadow-md">
      <div className="container mx-auto p-5">
        <nav className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-14 h-14 rounded-full flex items-center justify-center overflow-hidden">
              <Image
                src="/img/logo-rouge.png"
                alt="Logo Club TT"
                width={56}
                height={56}
                className="object-cover scale-125"
              />
            </div>
            <span className="font-bold text-lg md:text-2xl text-gray-900">
              Club TT Faulquemont
            </span>
          </div>

          <div className="hidden md:flex items-center space-x-2">
            <Link
              href="/"
              className="text-lg px-3 py-2 rounded-md font-medium hover:bg-red-50 transition-colors"
            >
              Accueil
            </Link>
            <Link
              href="/equipes"
              className="text-lg px-3 py-2 rounded-md font-medium hover:bg-red-50 transition-colors"
            >
              Équipes
            </Link>
            <Link
              href="/club"
              className="text-lg px-3 py-2 rounded-md font-medium hover:bg-red-50 transition-colors"
            >
              Club
            </Link>
            <Link
              href="/evenements"
              className="text-lg px-3 py-2 rounded-md font-medium hover:bg-red-50 transition-colors"
            >
              Évènements
            </Link>
            <Link
              href="/contact"
              className="text-lg px-3 py-2 rounded-md font-medium hover:bg-red-50 transition-colors"
            >
              Contact
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default NavBar;
