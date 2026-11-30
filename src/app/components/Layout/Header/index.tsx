
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";

const links = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Courses", href: "/courses" },
  { name: "Admissions", href: "/admissions" },
  { name: "Contact", href: "/contact" },
];

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-20 sm:px-6 lg:px-8">

        {/* Logo */}
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="flex items-center gap-2 sm:gap-3"
        >
          <Image
            src="/images/logo.png"
            alt="Eagle's Height Institute"
            width={64}
            height={64}
            priority
            className="h-11 w-11 object-contain sm:h-14 sm:w-14"
          />

          <div>
            <p className="text-xs font-extrabold tracking-tight text-[#0B2345] sm:text-base">
              EAGLE&apos;S HEIGHT
            </p>
            <p className="text-[8px] font-bold tracking-[0.18em] text-[#C58B18] sm:text-[9px] sm:tracking-[0.2em]">
              INSTITUTE
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-6 text-sm font-semibold text-slate-600 lg:flex xl:gap-8">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="transition hover:text-[#C58B18]"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            href="/admissions"
            className="hidden items-center rounded-full bg-[#DDA72D] px-4 py-2.5 text-xs font-bold text-[#102440] transition hover:bg-[#c28d19] sm:inline-flex sm:px-6 sm:py-3 sm:text-sm"
          >
            Apply Now
            <ArrowRight className="ml-2 size-4" />
          </Link>

          {/* Mobile Menu Button */}
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg border border-slate-200 p-2 text-[#0B2345] transition hover:bg-slate-50 lg:hidden"
          >
            {menuOpen ? (
              <X className="size-5" />
            ) : (
              <Menu className="size-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div
        className={`overflow-hidden border-t border-slate-100 bg-white transition-all duration-300 lg:hidden ${
          menuOpen
            ? "max-h-96 opacity-100"
            : "max-h-0 border-t-transparent opacity-0"
        }`}
      >
        <nav className="mx-auto flex max-w-7xl flex-col px-4 py-3 sm:px-6">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="border-b border-slate-100 py-3.5 text-sm font-semibold text-slate-700 transition hover:text-[#C58B18]"
            >
              {link.name}
            </Link>
          ))}

          <Link
            href="/admissions"
            onClick={() => setMenuOpen(false)}
            className="mt-4 flex items-center justify-center gap-2 rounded-lg bg-[#DDA72D] px-5 py-3 text-sm font-bold text-[#102440] transition hover:bg-[#c28d19]"
          >
            Apply for Admission
            <ArrowRight className="size-4" />
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
