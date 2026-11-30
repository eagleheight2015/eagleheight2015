
"use client";

import Link from "next/link";
import { Icon } from "@iconify/react";
import Slider from "react-slick";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const courses = [
  { name: "Basic Computer", fee: "400,000", duration: "2 Months", icon: "solar:laptop-minimalistic-linear", category: "Computer Skills" },
  { name: "Advance Computer", fee: "600,000", duration: "2 Months", icon: "solar:monitor-smartphone-linear", category: "Computer Skills" },
  { name: "Basic English", fee: "400,000", duration: "2 Months", icon: "solar:chat-round-line-linear", category: "Language Studies" },
  { name: "Advance English", fee: "600,000", duration: "2 Months", icon: "solar:chat-round-dots-linear", category: "Language Studies" },
  { name: "Basic Arabic Language", fee: "400,000", duration: "2 Months", icon: "solar:book-2-linear", category: "Language Studies" },
  { name: "Advance Arabic Language", fee: "500,000", duration: "2 Months", icon: "solar:book-bookmark-linear", category: "Language Studies" },
  { name: "Coaching P1–P8", fee: "350,000", duration: "2 Months", icon: "solar:backpack-linear", category: "Academic Coaching" },
  { name: "Coaching S1–S4", fee: "400,000", duration: "2 Months", icon: "solar:graduation-cap-linear", category: "Academic Coaching" },
  { name: "Audio Editing", fee: "500,000", duration: "2 Months", icon: "solar:music-note-linear", category: "Creative Skills" },
  { name: "Basic & Financial Accounting", fee: "600,000", duration: "3 Months", icon: "solar:calculator-linear", category: "Professional Skills" },
];

const Courses = () => {
  const settings = {
    dots: true,
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 3500,
    speed: 700,
    pauseOnHover: true,
    pauseOnFocus: true,
    cssEase: "ease-in-out",
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 2, slidesToScroll: 1 },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          dots: true,
        },
      },
    ],
  };

  return (
    <section
      id="courses"
      className="scroll-mt-12 bg-[#F8FAFC] py-12 sm:py-16 lg:py-20"
    >
      <div className="container">
        {/* Section heading */}
        <div className="mb-7 flex flex-col justify-between gap-3 sm:mb-10 sm:flex-row sm:items-end">
          <div>
            <h2 className="mb-2 text-2xl font-bold text-[#0B2345] sm:mb-3 sm:text-3xl">
              Our Popular Programmes
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-gray-600 sm:text-base">
              Develop practical skills and prepare for a brighter future
              with our professional learning programmes.
            </p>
          </div>

          <Link
            href="/courses"
            className="w-fit text-sm font-semibold text-[#0B2345] transition hover:text-[#C28D20] sm:text-base"
          >
            Browse All Courses <span className="ml-1">→</span>
          </Link>
        </div>

        {/* Courses slider */}
        <Slider {...settings}>
          {courses.map((course, index) => (
            <div key={course.name}>
              <div className="px-2 py-3 sm:px-3">
                <article className="group overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#DDA72D] hover:shadow-lg">
                  
                  {/* Course header */}
                  <div className="relative flex h-32 items-center justify-center overflow-hidden bg-[#0B2345] sm:h-44">
                    <div className="absolute -right-8 -top-12 h-36 w-36 rounded-full border border-white/10 sm:h-48 sm:w-48" />
                    <div className="absolute -bottom-16 -left-10 h-40 w-40 rounded-full border border-white/10 sm:h-52 sm:w-52" />

                    <Icon
                      icon={course.icon}
                      className="relative text-5xl text-[#DDA72D] transition duration-300 group-hover:scale-110 sm:text-6xl"
                    />

                    <span className="absolute bottom-3 right-3 text-[10px] font-semibold tracking-wider text-white/60 sm:text-xs">
                      PROGRAMME {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Course details */}
                  <div className="p-4 sm:p-5">
                    <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-[#C28D20] sm:text-xs">
                      {course.category}
                    </p>

                    <h3 className="min-h-10 text-base font-bold leading-snug text-[#0B2345] transition group-hover:text-[#C28D20] sm:min-h-12 sm:text-lg">
                      {course.name}
                    </h3>

                    <p className="mt-2 text-xs text-gray-500 sm:text-sm">
                      Practical training at Eagle&apos;s Height Institute.
                    </p>

                    {/* Fee and duration */}
                    <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-3 sm:mt-5 sm:pt-4">
                      <div>
                        <p className="text-[10px] text-gray-500 sm:text-xs">
                          Course Fee
                        </p>
                        <p className="mt-1 text-lg font-bold text-[#0B2345] sm:text-xl">
                          {course.fee}
                          <span className="ml-1 text-[10px] font-semibold text-[#C28D20] sm:text-xs">
                            SSP
                          </span>
                        </p>
                      </div>

                      <div className="text-right">
                        <p className="text-[10px] text-gray-500 sm:text-xs">
                          Duration
                        </p>
                        <p className="mt-1 text-sm font-semibold text-[#0B2345] sm:text-base">
                          {course.duration}
                        </p>
                      </div>
                    </div>

                    {/* Admission link */}
                    <Link
                      href="/admissions"
                      className="mt-4 flex items-center justify-center gap-2 rounded-md bg-[#0B2345] px-3 py-2.5 text-xs font-semibold text-white transition hover:bg-[#153A68] sm:mt-5 sm:py-3 sm:text-sm"
                    >
                      Apply for Admission
                      <Icon
                        icon="solar:arrow-right-linear"
                        className="text-base text-[#DDA72D]"
                      />
                    </Link>
                  </div>
                </article>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default Courses;
