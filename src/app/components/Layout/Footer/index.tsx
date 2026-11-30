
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
    <footer className="bg-[#0B2345] pt-10 text-white">
      <div className="container">
        <div className="grid grid-cols-1 gap-12 pb-10 sm:grid-cols-6 sm:gap-12 md:gap-16 lg:gap-20">

          {/* Institute information */}
          <div className="col-span-2">
            <div className="mb-8">
              <Link href="/" className="inline-block">
                <span className="block text-xl font-bold leading-tight text-[#DDA72D]">
                  Eagle&apos;s Height
                </span>
                <span className="mt-1 block text-xs font-medium tracking-wide text-white">
                  INSTITUTE FOR SCIENCE & ADVANCED TECHNOLOGY
                </span>
              </Link>
            </div>

            <p className="mb-7 max-w-sm text-sm leading-7 text-slate-300">
              Eagle&apos;s Height Institute for Science & Advanced
              Technology is committed to helping students develop
              practical skills, improve their knowledge and prepare
              for a brighter future.
            </p>

            {/* Social media */}
            <div className="flex items-center gap-5">
              <Link
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="text-2xl text-slate-300 transition hover:text-[#DDA72D]"
              >
                <Icon icon="tabler:brand-facebook" />
              </Link>

              <Link
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-2xl text-slate-300 transition hover:text-[#DDA72D]"
              >
                <Icon icon="tabler:brand-instagram" />
              </Link>
            </div>
          </div>

          {/* Footer navigation */}
          <div className="col-span-2">
            <div className="flex flex-wrap gap-12 lg:gap-16">
              {footerLinks.map((group) => (
                <div key={group.section}>
                  <p className="mb-7 text-lg font-semibold text-white">
                    {group.section}
                  </p>

                  <ul>
                    {group.links.map((item) => (
                      <li key={item.label} className="mb-4">
                        <Link
                          href={item.href}
                          className="text-sm font-normal text-slate-300 transition hover:text-[#DDA72D]"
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
          <div className="col-span-2 sm:col-span-6 md:col-span-2">
            <p className="mb-8 text-lg font-semibold text-white">
              Contact Information
            </p>

            <div className="flex flex-col gap-7">
              <div className="flex items-start">
                <Icon
                  icon="solar:point-on-map-perspective-bold"
                  className="me-3 inline-block shrink-0 text-2xl text-[#DDA72D]"
                />
                <p className="text-sm leading-7 text-slate-300">
                  Gurei South Block (2), Along Red Cross Road,
                  Afri-sale, Juba, South Sudan.
                </p>
              </div>

              <Link href="tel:+211922436922" className="flex w-fit items-center">
                <Icon
                  icon="solar:phone-bold"
                  className="me-3 inline-block shrink-0 text-2xl text-[#DDA72D]"
                />
                <p className="text-sm text-slate-300 transition hover:text-[#DDA72D]">
                  +211 922 436 922
                </p>
              </Link>

              <Link href="tel:+211914841385" className="flex w-fit items-center">
                <Icon
                  icon="solar:phone-bold"
                  className="me-3 inline-block shrink-0 text-2xl text-[#DDA72D]"
                />
                <p className="text-sm text-slate-300 transition hover:text-[#DDA72D]">
                  +211 914 841 385
                </p>
              </Link>

              <Link
                href="mailto:eagleheight2015@gmail.com"
                className="flex w-fit items-center"
              >
                <Icon
                  icon="solar:mailbox-bold"
                  className="me-3 inline-block shrink-0 text-2xl text-[#DDA72D]"
                />
                <p className="break-all text-sm text-slate-300 transition hover:text-[#DDA72D]">
                  eagleheight2015@gmail.com
                </p>
              </Link>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-10 border-t border-white/15 py-5 lg:flex lg:items-center lg:justify-between">
          <p className="text-center text-sm font-normal text-slate-400 lg:text-start">
            © {new Date().getFullYear()} Eagle&apos;s Height Institute.
            All Rights Reserved.
          </p>

          <div className="mt-5 flex justify-center gap-5 lg:mt-0">
            <Link
              href="/privacy-policy"
              className="border-r border-white/20 pr-5 text-sm text-slate-400 transition hover:text-[#DDA72D]"
            >
              Privacy Policy
            </Link>

            <Link
              href="/terms"
              className="text-sm text-slate-400 transition hover:text-[#DDA72D]"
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
