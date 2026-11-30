
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";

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

const categories = [
  "All Courses",
  "Computer Skills",
  "Language Studies",
  "Academic Coaching",
  "Creative Skills",
  "Professional Skills",
];

export default function CoursesPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All Courses");

  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      const matchesSearch =
        course.name.toLowerCase().includes(search.toLowerCase()) ||
        course.category.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        activeCategory === "All Courses" ||
        course.category === activeCategory;

      return matchesSearch && matchesCategory;
    });
  }, [search, activeCategory]);

  return (
    <main className="min-h-screen bg-[#F8FAFC]">
      {/* Page heading */}
      <section className="bg-[#0B2345] px-4 py-12 text-white sm:py-16">
        <div className="container mx-auto max-w-6xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#DDA72D] sm:text-sm">
            Eagle&apos;s Height Institute
          </p>

          <h1 className="text-3xl font-bold sm:text-4xl lg:text-5xl">
            Explore Our Courses
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-gray-300 sm:text-base">
            Discover practical learning programmes designed to build
            your knowledge, develop your skills and prepare you for the future.
          </p>

          <div className="mt-7 flex flex-wrap gap-5 text-xs text-gray-200 sm:text-sm">
            <span className="flex items-center gap-2">
              <Icon icon="solar:book-open-linear" className="text-[#DDA72D] text-lg" />
              10 Learning Programmes
            </span>
            <span className="flex items-center gap-2">
              <Icon icon="solar:clock-circle-linear" className="text-[#DDA72D] text-lg" />
              2–3 Months Duration
            </span>
          </div>
        </div>
      </section>

      {/* Courses section */}
      <section className="px-4 py-10 sm:py-14">
        <div className="container mx-auto max-w-6xl">
          {/* Search */}
          <div className="mb-7">
            <div className="flex max-w-xl items-center gap-3 rounded-lg border border-gray-200 bg-white px-4 py-3 shadow-sm focus-within:border-[#C28D20]">
              <Icon icon="solar:magnifer-linear" className="shrink-0 text-xl text-gray-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search for a course..."
                className="w-full bg-transparent text-sm text-[#0B2345] outline-none placeholder:text-gray-400"
              />
              {search && (
                <button
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                  className="text-gray-400 hover:text-gray-700"
                >
                  <Icon icon="solar:close-circle-linear" className="text-lg" />
                </button>
              )}
            </div>
          </div>

          {/* Category filters */}
          <div className="mb-8 flex gap-2 overflow-x-auto pb-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`shrink-0 rounded-md border px-3 py-2 text-xs font-semibold transition sm:px-4 sm:text-sm ${
                  activeCategory === category
                    ? "border-[#0B2345] bg-[#0B2345] text-white"
                    : "border-gray-200 bg-white text-gray-600 hover:border-[#C28D20] hover:text-[#0B2345]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Results heading */}
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-lg font-bold text-[#0B2345] sm:text-xl">
              {activeCategory === "All Courses" ? "All Programmes" : activeCategory}
            </h2>
            <span className="text-xs text-gray-500 sm:text-sm">
              {filteredCourses.length} programmes
            </span>
          </div>

          {/* Course grid */}
          {filteredCourses.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
              {filteredCourses.map((course, index) => (
                <article
                  key={course.name}
                  className="group overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#DDA72D] hover:shadow-lg"
                >
                  <div className="relative flex h-28 items-center justify-center overflow-hidden bg-[#0B2345] sm:h-36">
                    <div className="absolute -right-8 -top-12 h-36 w-36 rounded-full border border-white/10" />
                    <div className="absolute -bottom-16 -left-10 h-40 w-40 rounded-full border border-white/10" />

                    <Icon
                      icon={course.icon}
                      className="relative text-5xl text-[#DDA72D] transition duration-300 group-hover:scale-110"
                    />

                    <span className="absolute bottom-3 right-3 text-[10px] font-semibold tracking-wider text-white/60">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="p-4 sm:p-5">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-[#C28D20] sm:text-xs">
                      {course.category}
                    </p>

                    <h3 className="mt-2 min-h-10 text-base font-bold leading-snug text-[#0B2345] sm:text-lg">
                      {course.name}
                    </h3>

                    <p className="mt-2 text-xs text-gray-500 sm:text-sm">
                      Practical training at Eagle&apos;s Height Institute.
                    </p>

                    <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-4">
                      <div>
                        <p className="text-[10px] text-gray-500 sm:text-xs">
                          Course Fee
                        </p>
                        <p className="mt-1 text-lg font-bold text-[#0B2345]">
                          {course.fee}
                          <span className="ml-1 text-[10px] font-semibold text-[#C28D20]">
                            SSP
                          </span>
                        </p>
                      </div>

                      <div className="text-right">
                        <p className="text-[10px] text-gray-500 sm:text-xs">
                          Duration
                        </p>
                        <p className="mt-1 text-sm font-semibold text-[#0B2345]">
                          {course.duration}
                        </p>
                      </div>
                    </div>

                    <Link
                      href="/admissions"
                      className="mt-4 flex items-center justify-center gap-2 rounded-md bg-[#0B2345] px-3 py-3 text-xs font-semibold text-white transition hover:bg-[#153A68] sm:text-sm"
                    >
                      Apply for Admission
                      <Icon icon="solar:arrow-right-linear" className="text-lg text-[#DDA72D]" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-gray-200 bg-white px-4 py-12 text-center">
              <Icon icon="solar:search-zoom-out-linear" className="mx-auto text-4xl text-gray-400" />
              <h3 className="mt-3 font-semibold text-[#0B2345]">
                No courses found
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                Try another course name or category.
              </p>
              <button
                onClick={() => {
                  setSearch("");
                  setActiveCategory("All Courses");
                }}
                className="mt-4 text-sm font-semibold text-[#C28D20] hover:underline"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Admission call to action */}
      <section className="px-4 pb-12 sm:pb-16">
        <div className="container mx-auto max-w-6xl rounded-xl bg-[#0B2345] px-5 py-8 text-center text-white sm:px-10 sm:py-10">
          <h2 className="text-xl font-bold sm:text-2xl">
            Ready to Start Learning?
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-xs leading-relaxed text-gray-300 sm:text-sm">
            Take the next step towards your goals. Apply today and begin
            your learning journey with us.
          </p>
          <Link
            href="/admissions"
            className="mt-5 inline-flex items-center gap-2 rounded-md bg-[#DDA72D] px-5 py-3 text-xs font-bold text-[#0B2345] transition hover:bg-[#C28D20] sm:text-sm"
          >
            Apply Now
            <Icon icon="solar:arrow-right-linear" className="text-lg" />
          </Link>
        </div>
      </section>
    </main>
  );
}
