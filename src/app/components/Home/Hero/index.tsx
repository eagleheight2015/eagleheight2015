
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
      <div className="container pt-16">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-1">
          {/* Hero content */}
          <div className="col-span-6 flex flex-col gap-8">
            <div className="mx-auto flex gap-2 lg:mx-0">
              <Icon
                icon="solar:verified-check-bold"
                className="me-2 inline-block text-xl text-[#C28D20]"
              />

              <p className="text-center text-sm font-semibold uppercase tracking-widest text-[#B17D16] lg:text-start">
                Welcome to Eagle&apos;s Height Institute
              </p>
            </div>

            <h1 className="text-center font-semibold leading-tight capitalize text-[#0B2345] lg:text-start">
              Build Your Skills. Shape Your Future.
            </h1>

            <p className="max-w-xl text-center text-lg text-gray-600 lg:text-start">
              Learn computer skills, improve your language abilities and
              strengthen your academic performance with practical,
              guided learning at Eagle&apos;s Height Institute.
            </p>

            {/* Typing animation */}
            <div className="min-h-[64px]">
              <p className="text-center text-lg font-medium text-[#0B2345] lg:text-start">
                Start learning{" "}
                <span className="font-bold text-[#C28D20]">
                  {displayText}
                  <span className="ml-0.5 inline-block h-6 w-[2px] animate-pulse bg-[#DDA72D] align-middle" />
                </span>
              </p>
            </div>

            {/* Register button */}
            <div className="flex justify-center lg:justify-start">
              <Link
                href="/admissions"
                className="group inline-flex items-center justify-center gap-3 rounded-full border-2 border-[#DDA72D] bg-[#DDA72D] px-9 py-4 text-base font-semibold text-[#0B2345] shadow-md transition duration-300 hover:-translate-y-1 hover:border-[#0B2345] hover:bg-[#0B2345] hover:text-white hover:shadow-lg"
              >
                Register Now
                <Icon
                  icon="solar:arrow-right-linear"
                  className="text-xl transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </div>

            {/* Learning benefits */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-6 lg:pt-4">
              {[
                "Practical Learning",
                "Experienced Instructors",
                "Supportive Learning",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <Image
                    src="/images/banner/check-circle.svg"
                    alt="Check"
                    width={30}
                    height={30}
                    className="smallImage"
                  />

                  <p className="text-sm font-normal text-[#0B2345] sm:text-lg">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Hero image */}
          <div className="col-span-6 flex justify-center">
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
