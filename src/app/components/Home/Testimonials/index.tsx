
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
    <section id="learning-journey" className="bg-deep-slate">
      <div className="container">
        <div className="mb-12">
          <h2 className="max-w-2xl text-[#0B2345]">
            Your Journey Starts Here
          </h2>

          <p className="mt-4 max-w-2xl text-base leading-7 text-gray-600">
            Taking the first step towards a brighter future begins with
            the right learning opportunity. Here is how to get started
            with Eagle&apos;s Height Institute.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {steps.map((step) => (
            <div
              key={step.number}
              className="rounded-2xl border border-black/5 bg-white p-7 shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mb-7 flex items-center justify-between">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#0B2345]/10">
                  <Icon
                    icon={step.icon}
                    className="text-3xl text-[#DDA72D]"
                  />
                </div>

                <span className="text-3xl font-bold text-[#DDA72D]/50">
                  {step.number}
                </span>
              </div>

              <h3 className="mb-3 text-xl font-semibold text-[#0B2345]">
                {step.title}
              </h3>

              <p className="mb-7 min-h-20 text-sm leading-7 text-gray-500">
                {step.description}
              </p>

              <Link
                href={step.link}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B2345] transition hover:text-[#DDA72D]"
              >
                {step.linkText}
                <Icon
                  icon="solar:arrow-right-linear"
                  className="text-lg"
                />
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <h3 className="text-2xl font-semibold text-[#0B2345]">
            Ready to Take the First Step?
          </h3>

          <p className="mt-3 text-gray-600">
            Explore our programmes and find the right learning path for you.
          </p>

          <Link
            href="/admissions"
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#DDA72D] bg-[#DDA72D] px-8 py-4 font-semibold text-[#0B2345] transition duration-300 hover:bg-transparent"
          >
            Apply for Admission
            <Icon
              icon="solar:arrow-right-linear"
              className="text-xl"
            />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
