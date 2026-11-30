
"use client";

import Link from "next/link";
import { Icon } from "@iconify/react";

const footerLinks = [
  {
    section: "Quick Links",
    links: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about" },
      { label: "Our Courses", href: "/courses" },
      { label: "Admissions", href: "/admissions" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    section: "Our Programmes",
    links: [
      { label: "Computer Skills", href: "/courses" },
      { label: "English & Arabic", href: "/courses" },
      { label: "Academic Coaching", href: "/courses" },
      { label: "Audio Editing", href: "/courses" },
      { label: "Accounting", href: "/courses" },
    ],
  },
];

const Footer = () => {
  return (
    <footer className="bg-[#0B2345] pt-7 text-white sm:pt-9 lg:pt-10">
      <div className="container">
        <div className="grid grid-cols-1 gap-7 pb-7 sm:grid-cols-2 sm:gap-8 lg:grid-cols-12 lg:gap-8 lg:pb-9">

          {/* Institute information */}
          <div className="sm:col-span-2 lg:col-span-4">
            <div className="mb-4">
              <Link href="/" className="inline-block">
                <span className="block text-lg font-bold leading-tight text-[#DDA72D] sm:text-xl">
                  Eagle&apos;s Height
                </span>
                <span className="mt-1 block text-[9px] font-medium tracking-wide text-white sm:text-[10px]">
                  INSTITUTE FOR SCIENCE & ADVANCED TECHNOLOGY
                </span>
              </Link>
            </div>

            <p className="mb-4 max-w-sm text-xs leading-6 text-slate-300 sm:text-sm">
              Eagle&apos;s Height Institute for Science & Advanced
              Technology is committed to helping students develop
              practical skills, improve their knowledge and prepare
              for a brighter future.
            </p>

            {/* Social media */}
            <div className="flex items-center gap-4">
              <Link
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="text-xl text-slate-300 transition hover:text-[#DDA72D]"
              >
                <Icon icon="tabler:brand-facebook" />
              </Link>

              <Link
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-xl text-slate-300 transition hover:text-[#DDA72D]"
              >
                <Icon icon="tabler:brand-instagram" />
              </Link>
            </div>
          </div>

          {/* Footer navigation */}
          <div className="sm:col-span-2 lg:col-span-5">
            <div className="grid grid-cols-2 gap-5 sm:gap-8">
              {footerLinks.map((group) => (
                <div key={group.section}>
                  <p className="mb-4 text-sm font-semibold text-white sm:text-base">
                    {group.section}
                  </p>

                  <ul className="space-y-2.5">
                    {group.links.map((item) => (
                      <li key={item.label}>
                        <Link
                          href={item.href}
                          className="text-xs text-slate-300 transition hover:text-[#DDA72D] sm:text-sm"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Contact information */}
          <div className="sm:col-span-2 lg:col-span-3">
            <p className="mb-4 text-sm font-semibold text-white sm:text-base">
              Contact Information
            </p>

            <div className="flex flex-col gap-4">
              <div className="flex items-start">
                <Icon
                  icon="solar:point-on-map-perspective-bold"
                  className="me-2 mt-0.5 shrink-0 text-lg text-[#DDA72D]"
                />
                <p className="text-xs leading-6 text-slate-300 sm:text-sm">
                  Gurei South Block (2), Along Red Cross Road,
                  Afri-sale, Juba, South Sudan.
                </p>
              </div>

              <Link
                href="tel:+211911967874"
                className="flex w-fit items-center"
              >
                <Icon
                  icon="solar:phone-bold"
                  className="me-2 shrink-0 text-lg text-[#DDA72D]"
                />
                <p className="text-xs text-slate-300 transition hover:text-[#DDA72D] sm:text-sm">
                  +211 911 967 874
                </p>
              </Link>

              <Link
                href="mailto:contact@eagleheighttech.com"
                className="flex w-fit items-center"
              >
                <Icon
                  icon="solar:mailbox-bold"
                  className="me-2 shrink-0 text-lg text-[#DDA72D]"
                />
                <p className="break-all text-xs text-slate-300 transition hover:text-[#DDA72D] sm:text-sm">
                  contact@eagleheighttech.com
                </p>
              </Link>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/15 py-4 sm:flex sm:items-center sm:justify-between">
          <p className="text-center text-[11px] text-slate-400 sm:text-left sm:text-xs">
            © {new Date().getFullYear()} Eagle&apos;s Height Institute.
            All Rights Reserved.
          </p>

          <div className="mt-3 flex justify-center gap-3 sm:mt-0 sm:gap-4">
            <Link
              href="/privacy-policy"
              className="border-r border-white/20 pr-3 text-[11px] text-slate-400 transition hover:text-[#DDA72D] sm:pr-4 sm:text-xs"
            >
              Privacy Policy
            </Link>

            <Link
              href="/terms"
              className="text-[11px] text-slate-400 transition hover:text-[#DDA72D] sm:text-xs"
            >
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
