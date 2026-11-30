
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Icon } from "@iconify/react";

const typingWords = [
  "Computer Skills",
  "English & Arabic",
  "Academic Coaching",
  "Audio Editing",
  "Financial Accounting",
];

const Hero = () => {
  const [displayText, setDisplayText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = typingWords[wordIndex];
    const typingSpeed = isDeleting ? 55 : 100;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(currentWord.substring(0, displayText.length + 1));

        if (displayText.length + 1 === currentWord.length) {
          setTimeout(() => setIsDeleting(true), 1400);
        }
      } else {
        setDisplayText(currentWord.substring(0, displayText.length - 1));

        if (displayText.length === 0) {
          setIsDeleting(false);
          setWordIndex((prev) => (prev + 1) % typingWords.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, wordIndex]);

  return (
    <section id="home-section" className="bg-[#F8FAFC]">
      <div className="container px-4 pt-5 pb-5 sm:px-6 sm:pt-10 lg:pt-16">
        <div className="grid grid-cols-1 items-center gap-3 sm:gap-8 lg:grid-cols-12 lg:gap-1">

          {/* Hero content */}
          <div className="order-1 col-span-6 flex flex-col gap-3 sm:gap-6 lg:gap-8">

            <div className="mx-auto flex items-center gap-2 lg:mx-0">
              <Icon
                icon="solar:verified-check-bold"
                className="shrink-0 text-base text-[#C28D20] sm:text-xl"
              />

              <p className="text-center text-[10px] font-semibold uppercase tracking-wider text-[#B17D16] sm:text-sm sm:tracking-widest lg:text-start">
                Welcome to Eagle&apos;s Height Institute
              </p>
            </div>

            <h1 className="text-center text-3xl font-semibold leading-tight capitalize text-[#0B2345] sm:text-4xl lg:text-start lg:text-5xl">
              Build Your Skills. Shape Your Future.
            </h1>

            <p className="mx-auto max-w-xl text-center text-xs leading-relaxed text-gray-600 sm:text-base lg:mx-0 lg:text-start lg:text-lg">
              Learn computer skills, improve your language abilities and
              strengthen your academic performance with practical,
              guided learning at Eagle&apos;s Height Institute.
            </p>

            {/* Hero image - visible earlier on mobile */}
            <div className="order-2 flex justify-center lg:hidden">
              <Image
                src="/images/banner/mahila.webp"
                alt="Eagle's Height Institute"
                width={1000}
                height={805}
                priority
                className="h-auto w-full max-w-[260px] object-contain sm:max-w-[360px]"
              />
            </div>

            {/* Typing animation */}
            <div className="min-h-[30px] sm:min-h-[48px]">
              <p className="text-center text-sm font-medium text-[#0B2345] sm:text-lg lg:text-start">
                Start learning{" "}
                <span className="font-bold text-[#C28D20]">
                  {displayText}
                  <span className="ml-0.5 inline-block h-4 w-[2px] animate-pulse bg-[#DDA72D] align-middle sm:h-6" />
                </span>
              </p>
            </div>

            {/* Register button */}
            <div className="flex justify-center lg:justify-start">
              <Link
                href="/admissions"
                className="group inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#DDA72D] bg-[#DDA72D] px-6 py-2.5 text-xs font-semibold text-[#0B2345] shadow-md transition duration-300 hover:-translate-y-1 hover:border-[#0B2345] hover:bg-[#0B2345] hover:text-white hover:shadow-lg sm:gap-3 sm:px-9 sm:py-4 sm:text-base"
              >
                Register Now
                <Icon
                  icon="solar:arrow-right-linear"
                  className="text-base transition-transform duration-300 group-hover:translate-x-1 sm:text-xl"
                />
              </Link>
            </div>

            {/* Learning benefits */}
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 pt-2 sm:justify-between sm:gap-4 sm:pt-5 lg:justify-start lg:pt-4">
              {[
                "Practical Learning",
                "Experienced Instructors",
                "Supportive Learning",
              ].map((item) => (
                <div key={item} className="flex items-center gap-1.5">
                  <Image
                    src="/images/banner/check-circle.svg"
                    alt="Check"
                    width={20}
                    height={20}
                    className="h-4 w-4 sm:h-[22px] sm:w-[22px]"
                  />

                  <p className="text-[10px] font-normal text-[#0B2345] sm:text-sm">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Hero image - desktop */}
          <div className="col-span-6 hidden justify-center lg:flex">
            <Image
              src="/images/banner/mahila.webp"
              alt="Students learning at Eagle's Height Institute"
              width={1000}
              height={805}
              priority
              className="h-auto w-full object-contain"
            />
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
