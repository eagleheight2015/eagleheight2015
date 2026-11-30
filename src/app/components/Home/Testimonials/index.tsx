
"use client";

import Link from "next/link";
import { Icon } from "@iconify/react";

const steps = [
  {
    number: "01",
    icon: "solar:book-2-bold",
    title: "Explore Our Courses",
    description:
      "Discover courses in computer skills, languages, academic coaching, accounting and audio editing.",
    link: "/courses",
    linkText: "Explore Courses",
  },
  {
    number: "02",
    icon: "solar:document-add-bold",
    title: "Apply for Admission",
    description:
      "Choose the programme that matches your interests and submit your admission application.",
    link: "/admissions",
    linkText: "Apply Now",
  },
  {
    number: "03",
    icon: "solar:square-academic-cap-bold",
    title: "Start Your Journey",
    description:
      "Take the next step towards developing your knowledge and building useful skills for the future.",
    link: "/admissions",
    linkText: "Apply Now",
  },
];

const Testimonial = () => {
  return (
    <section
      id="learning-journey"
      className="bg-deep-slate py-8 sm:py-10 lg:py-12"
    >
      <div className="container">
        <div className="mb-7 sm:mb-8">
          <h2 className="max-w-2xl text-xl font-bold text-[#0B2345] sm:text-2xl lg:text-3xl">
            Your Journey Starts Here
          </h2>

          <p className="mt-2 max-w-2xl text-xs leading-6 text-gray-600 sm:text-sm sm:leading-6">
            Taking the first step towards a brighter future begins with
            the right learning opportunity. Here is how to get started
            with Eagle&apos;s Height Institute.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 lg:gap-5">
          {steps.map((step) => (
            <div
              key={step.number}
              className="rounded-xl border border-black/5 bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md sm:p-5 lg:p-5"
            >
              <div className="mb-4 flex items-center justify-between sm:mb-5">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0B2345]/10 sm:h-12 sm:w-12">
                  <Icon
                    icon={step.icon}
                    className="text-xl text-[#DDA72D] sm:text-2xl"
                  />
                </div>

                <span className="text-2xl font-bold text-[#DDA72D]/50 sm:text-3xl">
                  {step.number}
                </span>
              </div>

              <h3 className="mb-2 text-base font-semibold text-[#0B2345] sm:text-lg">
                {step.title}
              </h3>

              <p className="mb-4 text-xs leading-6 text-gray-500 sm:text-sm sm:leading-6">
                {step.description}
              </p>

              <Link
                href={step.link}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B2345] transition hover:text-[#DDA72D] sm:text-sm"
              >
                {step.linkText}
                <Icon
                  icon="solar:arrow-right-linear"
                  className="text-base"
                />
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center sm:mt-10">
          <h3 className="text-lg font-semibold text-[#0B2345] sm:text-xl lg:text-2xl">
            Ready to Take the First Step?
          </h3>

          <p className="mt-2 text-xs text-gray-600 sm:text-sm">
            Explore our programmes and find the right learning path for you.
          </p>

          <Link
            href="/admissions"
            className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#DDA72D] bg-[#DDA72D] px-5 py-2.5 text-xs font-semibold text-[#0B2345] transition duration-300 hover:bg-transparent sm:px-6 sm:py-3 sm:text-sm"
          >
            Apply for Admission
            <Icon
              icon="solar:arrow-right-linear"
              className="text-base"
            />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
